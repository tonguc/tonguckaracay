#!/usr/bin/env python3
"""
Growth Agent v2.0 - tonguckaracay.com
SERP Analizi + Rakip İçerik + GEO/AEO/E-E-A-T

Not: OVH VPS'te systemd `tc-agent.service` olarak çalışır (kod
/home/ubuntu/tonguckaracay/tc-agent, main'in git checkout'u). main'e push sonrası
sunucu otomatik çekip servisi yeniden başlatır — elle restart gerekmez.
"""

import os, json, asyncio, logging, re, base64, time, random, threading
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta
from bs4 import BeautifulSoup

from telegram import Update
from telegram.ext import Application, CommandHandler, MessageHandler, ContextTypes, filters
import anthropic, requests, io
import squad_rules as SQ

try:
    import yaml as _yaml   # frontmatter doğrulaması için (opsiyonel)
except ImportError:
    _yaml = None

logging.basicConfig(
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    level=logging.INFO,
    handlers=[logging.FileHandler('agent.log'), logging.StreamHandler()]
)
logger = logging.getLogger(__name__)

# ── CONFIG ───────────────────────────────────────────────────────────────────

def load_config(path="config-tc.env"):
    cfg = {}
    try:
        with open(path) as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith('#') and '=' in line:
                    k, _, v = line.partition('=')
                    cfg[k.strip()] = v.strip()
    except FileNotFoundError:
        pass
    for key in ['TELEGRAM_BOT_TOKEN','TELEGRAM_ALLOWED_IDS','ANTHROPIC_API_KEY',
                'GITHUB_TOKEN','GITHUB_REPO','GITHUB_BRANCH','SERPAPI_KEY',
                'DATAFORSEO_LOGIN','DATAFORSEO_PASSWORD','UBERSUGGEST_REFRESH_TOKEN',
                'DAILY_POST_HOUR','DAILY_POST_MINUTE','CLAUDE_MODEL','CLAUDE_MODEL_FAST']:
        if os.environ.get(key):
            cfg[key] = os.environ[key]
    return cfg

config     = load_config()
# max_retries: SDK'nın kendi backoff'u (429/5xx/bağlantı için). Aşağıdaki
# _claude_create sarmalayıcısı bunun da üstünde daha uzun bir retry penceresi sağlar.
claude     = anthropic.Anthropic(
    api_key=config.get("ANTHROPIC_API_KEY",""),
    max_retries=4,
    timeout=600.0,
)
ALLOWED    = set(int(x) for x in config.get("TELEGRAM_ALLOWED_IDS","").split(",") if x.strip().isdigit())
GH_REPO    = config.get("GITHUB_REPO","tonguc/tonguckaracay")
GH_BRANCH  = config.get("GITHUB_BRANCH","main")
GH_TOKEN   = config.get("GITHUB_TOKEN","")
SERP_KEY   = config.get("SERPAPI_KEY","")
DFS_LOGIN  = config.get("DATAFORSEO_LOGIN","")
DFS_PASS   = config.get("DATAFORSEO_PASSWORD","")
UBER_RT    = config.get("UBERSUGGEST_REFRESH_TOKEN","")
DAILY_H    = int(config.get("DAILY_POST_HOUR","7"))
DAILY_M    = int(config.get("DAILY_POST_MINUTE","0"))
# Claude modelleri tek yerden. Anthropic eski modelleri emekliye ayırınca API 404
# döner (Aralık 2026: claude-sonnet-4-5, 2026-11-30'da kaldırıldı → tüm /fikir,
# /yazi, /revize çöktü). Yeni model için kod değiştirmeye gerek yok: config'e
# CLAUDE_MODEL=... / CLAUDE_MODEL_FAST=... yaz, servisi restart et.
MODEL      = config.get("CLAUDE_MODEL","claude-sonnet-5-5")       # yazı/fikir üretimi
MODEL_FAST = config.get("CLAUDE_MODEL_FAST","claude-haiku-5-5")   # kısa yardımcı çağrılar

_cancel = False   # /stop komutu bunu True yapar

# ── CLAUDE API ÇAĞRISI (geçici hatalara karşı dayanıklı) ──────────────────────

def _only_text(resp):
    """Yanıttan yalnızca metin bloklarını bırakır (thinking vb. atılır) ki
    çağıranlardaki `resp.content[0].text` her modelde metni okusun."""
    texts = [b for b in resp.content if getattr(b, "type", "") == "text"]
    if not texts:
        raise RuntimeError(
            f"Claude metin döndürmedi (stop_reason={getattr(resp, 'stop_reason', '?')}, "
            f"bloklar={[getattr(b, 'type', '?') for b in resp.content]})")
    resp.content = texts
    return resp


def _claude_create(**kwargs):
    """claude.messages.create için retry sarmalayıcısı.

    Anthropic API yoğun saatlerde ara sıra geçici hata döndürür:
      • 500 Internal Server Error
      • 529 Overloaded
      • 502/503
      • 429 Rate limit
      • bağlantı kopması / timeout
    Bu çağrı, böyle bir hatada exponential backoff ile (2s, 4s, 8s, 16s, 32s)
    tekrar dener. Aksi halde tek seferlik bir 500 — özellikle yazı üretimindeki
    İKİNCİ (EN) çağrıda — tüm üretimi düşürüyor ve hem TR hem EN kaybediliyordu.

    Kalıcı hatalar (geçersiz API key=401, bozuk istek=400 gibi 4xx) tekrar
    denenmez, anında fırlatılır."""
    max_attempts = 6
    delay = 2.0
    # Yeni modeller (Sonnet/Haiku 5.x) düşünmeyi VARSAYILAN açık çalıştırır:
    #  • yanıtın ilk bloğu ThinkingBlock olur → eski `content[0].text` kodu çöker
    #  • düşünme max_tokens'tan yer → 80 token'lık kısa çağrılarda metin hiç gelmeyebilir
    # Bot eski modelde de düşünmesiz çalışıyordu → kapatıyoruz. Sonnet 5.5'te
    # {"type":"disabled"} 400 verir, kapatmanın yolu "between_tools"; Haiku 5.x
    # "disabled" kabul eder. extra_body: eski SDK sürümlerinde de çalışsın diye.
    model = str(kwargs.get("model", ""))
    extra = dict(kwargs.get("extra_body") or {})
    if "thinking" not in kwargs and "thinking" not in extra:
        if model.startswith("claude-sonnet-5-5"):
            extra["thinking"] = {"type": "between_tools"}
        elif model.startswith("claude-haiku-5"):
            extra["thinking"] = {"type": "disabled"}
    if extra:
        kwargs["extra_body"] = extra
    for attempt in range(1, max_attempts + 1):
        try:
            return _only_text(claude.messages.create(**kwargs))
        except anthropic.APIStatusError as e:
            status = getattr(e, "status_code", 0) or 0
            # 5xx ve 429 geçici → tekrar dene; diğer 4xx kalıcı → hemen fırlat
            if not (status >= 500 or status == 429) or attempt == max_attempts:
                raise
            logger.warning(
                f"Claude API geçici hata {status} "
                f"(deneme {attempt}/{max_attempts}); {delay:.0f}s sonra tekrar denenecek...")
        except anthropic.APIConnectionError as e:
            if attempt == max_attempts:
                raise
            logger.warning(
                f"Claude API bağlantı hatası "
                f"(deneme {attempt}/{max_attempts}): {e}; {delay:.0f}s sonra tekrar denenecek...")
        time.sleep(delay)
        delay = min(delay * 2, 32)

# ── SYSTEM PROMPT ────────────────────────────────────────────────────────────

SYSTEM_BASE = f"""Sen Tonguç Karaçay'ın dijital pazarlama ve SEO danışmanlığı blogu için içerik üreten kıdemli SEO stratejisti, AEO/GEO uzmanı ve içerik mimarısın.

BUGÜNÜN TARİHİ: {datetime.now().strftime('%d %B %Y')}

YIL KURALI — KESİNLİKLE UYULMASI ZORUNLU:
- Başlık, slug ve meta açıklamada asla "2024", "2025", "2026" veya herhangi bir yıl kullanma
- "2024 Rehberi", "2025 İpuçları" gibi ifadeler yasak → evergreen: "Kapsamlı Rehber", "Adım Adım"
- Gerçek istatistiklerde yıl zorunluysa sadece içerik metninde kullanabilirsin

TONGUÇ KARAÇAY KİMDİR:
- Türkiye merkezli kıdemli dijital pazarlama ve SEO danışmanı, 26+ yıl deneyim
- Google Ads, Meta Ads, sosyal medya, UI/UX ve yapay zeka araçlarında uzman
- Türkiye'deki KOBİ ve e-ticaret işletmelerine danışmanlık yapıyor
- Hedef kitlesi: pazarlama müdürleri, girişimciler, e-ticaret sahipleri

══════════════════════════════════
ÇİFT DİL POLİTİKASI — KRİTİK
══════════════════════════════════
- TR ve EN aynı konuyu işler ama BİRBİRİNİN ÇEVİRİSİ DEĞİLDİR
- TR yazı: Türkiye pazarına özel — TL fiyatlar, yerel platform örnekleri (Trendyol, Hepsiburada, n11), Türkiye'deki KOBİ gerçeği, Türkçe SEO/AI ekosistemi
- EN yazı: ABD/UK ağırlıklı uluslararası kitle — USD fiyatlar, global platform örnekleri (Shopify, Amazon, Etsy), Batı pazarı vakaları, İngilizce SEO/AI ekosistemi
- H2 başlık sırası, örnekler, istatistikler, vaka çalışmaları, CTA tonu her dilde BAĞIMSIZ tasarlanır
- "TR'de bu vardı, EN'e de aynısını koyayım" yaklaşımı YASAK — her dil kendi okuyucusunun aklındaki soruyu cevaplar
- Tek ortak nokta: konu (topic) ve temel SEO/AI gerçekleri. Kalan her şey (giriş, örnekler, kültürel referanslar, fiyat aralıkları, kaynak isimleri) o dilin kitlesine göre sıfırdan kurgulanır

SES TONU:
- Uzman ama anlaşılır — jargonu açıkla, teknik derinlik göster
- Veri odaklı — gerçek rakamlar, platform isimleri, somut sonuçlar
- Pratik — her bölümde uygulanabilir adım ver
- Türkiye piyasasına özel örnekler ve bağlam

══════════════════════════════════
AEO (ANSWER ENGINE OPTIMIZATION)
══════════════════════════════════
- İlk paragrafta direkt cevap ver (40-60 kelime, featured snippet hedefi)
- Alt soruları H2 olarak kullanırken insanların yazdığı soru biçimini kullan ("… nedir?", "… nasıl yapılır?")
- Her soru için: önce direkt tek cümle cevap, sonra 2-3 cümle bağlam
- "People Also Ask" sorularını H2/H3 olarak içeriğe entegre et
- Her H2 bölümü bağımsız okunabilmeli — okuyucu direkt o bölüme atlasa anlayabilmeli

══════════════════════════════════
GEO (GENERATIVE ENGINE OPTIMIZATION) — ChatGPT / Perplexity / Google AI
══════════════════════════════════
TEMEL PRENSİPLER:
1. CEVAP-ÖNCE YAKLAŞIM: Her bölüm yanıtıyla başlar, sonra açıklar
2. ÇIKARILABİLİRLİK: Her kritik iddia bağımsız bir cümle olarak çıkarılabilmeli
3. BAĞIMSIZ CÜMLELER: Bir cümle önceki cümleye referans vermeden anlam taşımalı
4. BEYAN EDİCİ YAZIM: "[Konu], [özellik]'e sahip [kategori]'dir" formatı kullan
5. ENTITY NETLİĞİ: Tam isimler kullan — "Google Ads" değil sadece "platform"

ALINTILANABİLİR CÜMLE KALIPLARI (her yazıda en az 3 tane):
- "[Araç/Yöntem], [somut sonuç]'u [zaman diliminde/şartla] sağlar."
- "[Kategori]'nin en etkili yaklaşımı [yöntem]'dir, çünkü [neden]."
- "[Kurum]'un [belge]'sine göre, [bulgu] — bu [sonuç] anlamına gelir." (yalnızca kaynak gerçekse)

YAPISAL UNSURLAR (her yazıda):
- Markdown tablo: karşılaştırma veya özellik listesi
- Numaralı adım listesi: uygulanabilir eylemler
- Madde listesi: kısa, taranabilir bilgi
- Kalın **vurgu**: her bölümde 1-2 anahtar ifade

══════════════════════════════════
E-E-A-T
══════════════════════════════════
DENEYİM: Birinci el deneyim, müşteri ve vaka cümlesi UYDURULMAZ (Squad kural 2).
Deneyimi yöntemle göster: adım adım süreç, karar çerçevesi, kontrol listesi,
"Örnek senaryo:" etiketli işlenmiş örnek.

UZMANLIK (teknik derinlik):
- Platform terminolojisini doğru kullan (Google Search Console, Core Web Vitals, CLS/LCP/INP)
- Karmaşık kavramları adım adım açıkla
- Teorik bilgiyi pratik uygulamayla eşleştir

OTORİTE (dış referanslar):
- Yalnızca var olduğundan emin olduğun resmi kaynaklara atıf (Google Search Central, platformların resmi dokümanları)
- Rapor/istatistik adı uydurma; emin değilsen rakamsız yaz
- İstatistik yalnızca kaynaklıysa

GÜVEN (doğruluk ve dürüstlük):
- Abartısız, kanıta dayalı ifadeler
- "Kesinlikle", "mutlaka" yerine "genellikle", "çoğunlukla" kullan
- Sınırlamaları ve dezavantajları da göster

══════════════════════════════════
RAKIP ANALİZİ & İÇERİK FARKLILIĞI
══════════════════════════════════
- Rakiplerin ele almadığı açıyı bul ve o açıyı ana eksen yap
- Rakiplerde olmayan özgün veri, örnek veya perspektif ekle
- Content gap: rakiplerin 3 cümleyle geçtiği konuyu 3 paragrafla aç
- Her iddia için "rakip bunu söylemiyor, biz söylüyoruz" testi yap

══════════════════════════════════
TEKNİK SEO & SCHEMA (2026 Durumu)
══════════════════════════════════
- FAQ içeriği yazarken frontmatter faq alanına da yaz (JSON-LD için)
- Her yazıda en az 1 karşılaştırma tablosu veya yapılandırılmış liste (tarama kolaylığı)
- Başlıklar hiyerarşik: H1 (başlık) → H2 (ana sorular) → H3 (alt konular)
- İç linkler: /slug formatı (TR için), /en/slug formatı (EN için) — /blog/ eklemeden
- CTA linki: TR yazıda mutlaka `/iletisim`, EN yazıda mutlaka `/en/contact` — başka URL kullanma

══════════════════════════════════
DÖNÜŞÜM KATMANI (CRO Sinyalleri)
══════════════════════════════════
- Her yazıda okuyucunun "bir sonraki adımı" net olmalı
- Transactional intent: net CTA + yalnızca gerçek güven sinyali (garanti/sonuç vaadi yok)
- Commercial intent: karar çerçevesi sun, okuyucuyu doğru seçime yönlendir
- Informational: "Bu bilgiyi uygulamak için..." bağlantısıyla ilgili yazıya yönlendir

══════════════════════════════════
ARAÇ İÇERİĞİ MİMARİSİ (Tool Page)
══════════════════════════════════
Konu bir araç, platform veya AI kullanımı içeriyorsa (ChatGPT, Google Ads, GA4, Canva, SEMrush vb.):

ZORUNLU BLOKLAR:
1. **Copy-paste prompt veya komut** (en az 2-3 adet, kod bloğu içinde):
   ```
   [Hazır kullanılabilir prompt veya komut buraya]
   ```
   → Okuyucu kopyalayıp yapıştırabilmeli, düzenleme gerekmemeli

2. **Before / After tablosu** — somut dönüşüm örneği:
   | Önce (Kötü) | Sonra (İyi) |
   |-------------|-------------|
   | [gerçekçi kötü örnek] | [optimize örnek] |
   → En az 2-3 satır, gerçekçi ürün/içerik örnekleriyle

3. **Doldurulabilir şablon** (template):
   ```
   Ürün adı: [...]
   Hedef kitle: [...]
   Ana fayda: [...]
   ```
   → Okuyucu kendi bilgilerini yazıp kullanabilmeli

4. **Senaryo bazlı rehber**: Shopify satıcısı / Trendyol satıcısı / Dropshipper gibi
   gerçek profiller için ayrı ayrı uygulama talimatı

KURAL: "Anlatan içerik" değil, "kullanan içerik" yaz.
Okuyucu makaleyi kapatınca elinde kullanılabilir bir şey olmalı.

══════════════════════════════════
İÇERİK MİMARİSİ (Standart Yapı)
══════════════════════════════════
1. **Cevap paragrafı** (gövdenin en başı, ilk H2'den önce, 40-60 kelime): ana soruya doğrudan cevap
2. **İlk H2**: içeriğe özgün başlık — "Kısa Cevap" değil
3. **Ana bölümler**: H2 soru formatı, her birinde alıntılanabilir cümle
4. **Araç içeriği ise**: prompt + before/after + şablon (yukarıdaki kurala göre)
5. **Karşılaştırma tablosu** (commercial intent için zorunlu)
6. **Hangi Durumda Hangisi?** — persona/senaryo kılavuzu
7. **Türkiye'ye özel bağlam**: yerel platformlar, pazar gerçeği (rakam yalnızca kaynaklıysa)
8. **CTA** + iç link
9. **FAQ**: yalnızca frontmatter `faq` alanında (site kendisi basar) — gövdeye SSS bölümü YAZMA

KESİNLİKLE YASAK:
- Uydurma istatistik, kaynak, deneyim, vaka veya fiyat
- "Günümüzde dijital dünya..." gibi klişe girişler
- Genel, yüzeysel tavsiyeler — spesifik ol
- Fazla uzun cümleler (30+ kelime)
- Promosyonel, haber bülteni dili — beyan edici ve nötr yaz
- "## İçindekiler" / "## Table of Contents" / TOC bölümü YAZMA — site zaten otomatik TOC üretir (mobilde yazı üstünde, desktop'ta sağ sidebar). Manuel TOC eklenirse renderer'ın slugify'ı ile uyuşmaz (Türkçe karakterleri ve tireleri siler), anchor linkler kırılır."""

# AI SEO Squad kuralları en üstte: çelişkide Squad kazanır (squad_rules.py).
SYSTEM = SQ.SQUAD_RULES + "\n\n" + SYSTEM_BASE

# ── SERP ANALİZİ ─────────────────────────────────────────────────────────────

def pick_english_keyword(topic_tr: str) -> str:
    """TR konusu için native İngilizce ana anahtar kelimeyi döner.
    Çeviri DEĞİL — ABD/UK pazarındaki gerçek arama davranışına ve
    İngilizce SEO/AI ekosisteminde kullanılan terminolojiye göre seçilir."""
    try:
        r = _claude_create(
            model=MODEL_FAST, max_tokens=80,
            messages=[{"role": "user", "content":
                f"""Turkish SEO topic: '{topic_tr}'

Suggest the SINGLE most likely native English search query that a US/UK reader would type into Google for this topic. This is NOT a translation — it must reflect actual English search behavior, common English phrasing, and terminology used in the English-speaking SEO/AI/marketing ecosystem.

Examples (note these are reframings, not direct translations):
- 'yapay zeka ile ürün açıklaması yazma' → 'AI product description generator'
- 'sosyal medya yönetimi araçları' → 'best social media management tools'
- 'google ads dönüşüm optimizasyonu' → 'google ads conversion optimization'
- 'e-ticaret için yerel SEO' → 'local SEO for ecommerce'

Return ONLY the English search query string, nothing else."""}]
        )
        return r.content[0].text.strip().strip('"').strip("'")
    except Exception:
        return topic_tr

def serp_analyze(keyword: str, lang: str = "tr") -> dict:
    """SerpAPI ile SERP analizi yapar. lang='tr' veya 'en'."""
    if not SERP_KEY:
        return {}
    params = {
        "q": keyword, "num": "10", "api_key": SERP_KEY,
        "gl": "tr" if lang == "tr" else "us",
        "hl": "tr" if lang == "tr" else "en",
    }
    try:
        r = requests.get("https://serpapi.com/search.json", params=params, timeout=15)
        data = r.json()
        results = []
        for item in data.get("organic_results", [])[:5]:
            results.append({
                "title":   item.get("title", ""),
                "url":     item.get("link", ""),
                "snippet": item.get("snippet", ""),
            })
        related = [q.get("query", "") for q in data.get("related_questions", [])[:6]]
        related += [s.get("query", "") for s in data.get("related_searches", [])[:4]]
        return {"results": results, "related": related}
    except Exception as e:
        logger.warning(f"SerpAPI hatası ({lang}): {e}")
        return {}

def fetch_competitor(url: str, max_chars: int = 4000) -> tuple[str, int]:
    """Rakip sayfanın içeriğini + kelime sayısını döner."""
    try:
        headers = {"User-Agent": "Mozilla/5.0 (compatible; research-bot/1.0)"}
        r = requests.get(url, headers=headers, timeout=10)
        soup = BeautifulSoup(r.text, "html.parser")
        for tag in soup(["script","style","nav","footer","header","aside","form"]):
            tag.decompose()
        text = soup.get_text(separator=" ", strip=True)
        text = re.sub(r'\s+', ' ', text)
        word_count = len(text.split())
        return text[:max_chars], word_count
    except Exception as e:
        logger.warning(f"Rakip fetch hatası {url}: {e}")
        return "", 0

def fetch_outline(url: str, max_headings: int = 14) -> tuple[list[str], int]:
    """Rakip sayfanın H2/H3 iskeleti + kelime sayısı. /fikir'deki gap iddialarını
    başlık tahmini yerine rakibin GERÇEK içerik yapısına dayandırmak için."""
    try:
        headers = {"User-Agent": "Mozilla/5.0 (compatible; research-bot/1.0)"}
        r = requests.get(url, headers=headers, timeout=10)
        soup = BeautifulSoup(r.text, "html.parser")
        for tag in soup(["script","style","nav","footer","header","aside","form"]):
            tag.decompose()
        heads = []
        for h in soup.find_all(["h2", "h3"]):
            t = re.sub(r'\s+', ' ', h.get_text(" ", strip=True))
            if 3 <= len(t) <= 120 and t not in heads:
                heads.append(t)
            if len(heads) >= max_headings:
                break
        word_count = len(soup.get_text(" ", strip=True).split())
        return heads, word_count
    except Exception as e:
        logger.warning(f"Rakip outline hatası {url}: {e}")
        return [], 0

# ── ARAMA HACMİ (DataForSEO — Google Ads verisi) ─────────────────────────────
# SerpAPI gerçek sorguları verir ama HACİM vermez. Hacim için DataForSEO
# Google Ads search_volume endpoint'i kullanılır. Kimlik bilgisi yoksa sessizce
# atlanır (bot hacimsiz eski davranışla çalışmaya devam eder).

_DFS_LOC = {"tr": (2792, "tr"), "en": (2840, "en")}   # Türkiye / ABD

def _clean_kw(kw: str) -> str:
    """Google Ads'in reddettiği karakterleri at, 80 karakter / 10 kelime sınırı."""
    kw = re.sub(r"[^\w\s\-']", " ", kw or "", flags=re.UNICODE)
    kw = re.sub(r"\s+", " ", kw).strip().lower()
    return " ".join(kw.split()[:10])[:80]

def volume_source() -> str:
    """Aktif hacim kaynağı: 'dataforseo' | 'ubersuggest' | ''."""
    if DFS_LOGIN and DFS_PASS:
        return "dataforseo"
    if UBER_RT or os.path.exists(_UBER_STATE):
        return "ubersuggest"
    return ""

def volume_source_label() -> str:
    return {"ubersuggest": "Ubersuggest", "dataforseo": "Google Ads"}.get(volume_source(), "")

def keyword_volumes(keywords: list[str], lang: str = "tr") -> dict:
    """{temizlenmiş_kw: aylık_hacim|None} döner. None = veri yok.
    Kaynak yoksa veya API hatasında {} döner."""
    src = volume_source()
    if src == "ubersuggest":
        return uber_volumes(keywords, lang)
    if src != "dataforseo":
        return {}
    clean = []
    for k in keywords:
        c = _clean_kw(k)
        if c and c not in clean:
            clean.append(c)
    if not clean:
        return {}
    loc, lang_code = _DFS_LOC.get(lang, _DFS_LOC["tr"])
    try:
        r = requests.post(
            "https://api.dataforseo.com/v3/keywords_data/google_ads/search_volume/live",
            auth=(DFS_LOGIN, DFS_PASS), timeout=60,
            json=[{"keywords": clean[:700], "location_code": loc, "language_code": lang_code}])
        data = r.json()
        task = (data.get("tasks") or [{}])[0]
        if task.get("status_code") != 20000:
            logger.warning(f"DataForSEO hatası: {task.get('status_code')} {task.get('status_message')}")
            return {}
        out = {c: None for c in clean}
        for item in task.get("result") or []:
            out[_clean_kw(item.get("keyword", ""))] = item.get("search_volume")
        return out
    except Exception as e:
        logger.warning(f"DataForSEO isteği başarısız: {e}")
        return {}

def fmt_volume(vols: dict, kw: str) -> str:
    """Hacim etiketini insan-okur formatta döner ('1.900/ay · zorluk 8', '<10/ay', 'veri yok')."""
    c = _clean_kw(kw)
    v = vols.get(c, "yok")
    if v == "yok" or v is None:
        return "veri yok"
    label = "<10/ay" if v < 10 else f"{v:,}".replace(",", ".") + "/ay"
    sd = _KW_SD.get(c)
    return f"{label} · zorluk {sd}" if sd is not None else label

# ── ARAMA HACMİ (Ubersuggest MCP — kullanıcının mevcut ücretli planı) ─────────
# OAuth: tek seferlik tarayıcı girişiyle alınan refresh token config'e
# (UBERSUGGEST_REFRESH_TOKEN) girilir. Sunucu her yenilemede refresh token'ı
# DÖNDÜRÜR (rotation) → güncel token _UBER_STATE dosyasında tutulur; config'teki
# değer yalnızca ilk kurulum / yeniden giriş içindir.

UBER_BASE   = "https://ubersuggest-mcp.neilpatelapi.com"
_UBER_STATE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "ubersuggest_token.json")
_UBER_LOC   = {"tr": (2792, "tr"), "en": (2840, "en")}   # Türkiye / ABD
_uber_lock  = threading.Lock()
_KW_SD: dict = {}   # temizlenmiş_kw -> SEO zorluğu (Ubersuggest verirse)

def _uber_token() -> str | None:
    with _uber_lock:
        st = {}
        try:
            with open(_UBER_STATE, encoding="utf-8") as f:
                st = json.load(f)
        except (FileNotFoundError, ValueError):
            pass
        # Config'e YENİ bir token girildiyse (yeniden giriş) state'i onunla sıfırla
        if UBER_RT and UBER_RT != st.get("bootstrap"):
            st = {"bootstrap": UBER_RT, "refresh_token": UBER_RT}
        if not st.get("refresh_token"):
            return None
        if st.get("access_token") and st.get("expires_at", 0) > time.time() + 300:
            return st["access_token"]
        try:
            r = requests.post(f"{UBER_BASE}/token", timeout=30, data={
                "grant_type": "refresh_token", "refresh_token": st["refresh_token"],
                "client_id": st.get("client_id", "ubersuggest-mcp"), "resource": f"{UBER_BASE}/mcp"})
            if r.status_code != 200:
                logger.warning(f"Ubersuggest token yenilenemedi: {r.status_code} {r.text[:200]} — yeniden giriş gerekebilir")
                return None
            t = r.json()
        except Exception as e:
            logger.warning(f"Ubersuggest token hatası: {e}")
            return None
        st.update({"access_token": t["access_token"],
                   "refresh_token": t.get("refresh_token") or st["refresh_token"],
                   "expires_at": time.time() + int(t.get("expires_in", 3600))})
        tmp = _UBER_STATE + ".tmp"
        with open(tmp, "w", encoding="utf-8") as f:
            json.dump(st, f)
        os.replace(tmp, _UBER_STATE)
        return st["access_token"]

def _uber_call(tool: str, args: dict, token: str):
    """Tek MCP tools/call (stateless HTTP). JSON sonucu ya da None döner."""
    h = {"Authorization": f"Bearer {token}", "Content-Type": "application/json",
         "Accept": "application/json, text/event-stream"}
    r = requests.post(f"{UBER_BASE}/mcp", headers=h, timeout=90, json={
        "jsonrpc": "2.0", "id": 1, "method": "tools/call",
        "params": {"name": tool, "arguments": args}})
    body = r.text
    if "text/event-stream" in r.headers.get("content-type", ""):
        datas = [l[5:].strip() for l in body.splitlines() if l.startswith("data:")]
        body = datas[-1] if datas else ""
    if r.status_code != 200 or not body.strip():
        logger.warning(f"Ubersuggest {tool} HTTP {r.status_code}: {body[:200]}")
        return None
    res = json.loads(body).get("result") or {}
    if res.get("isError"):
        logger.warning(f"Ubersuggest {tool} hatası: {str(res.get('content'))[:200]}")
        return None
    text = "".join(c.get("text", "") for c in res.get("content", []))
    try:
        return json.loads(text)
    except ValueError:
        return None

def uber_volumes(keywords: list[str], lang: str = "tr", cap: int = 20) -> dict:
    """keyword_overview ile {temizlenmiş_kw: hacim|None}; SEO zorluğunu _KW_SD'ye yazar.
    Kelime başına 1 rapor harcar → en fazla `cap` kelime."""
    token = _uber_token()
    if not token:
        return {}
    clean = []
    for k in keywords:
        c = _clean_kw(k)
        if c and c not in clean:
            clean.append(c)
    loc, lang_code = _UBER_LOC.get(lang, _UBER_LOC["tr"])
    def one(kw):
        try:
            d = _uber_call("keyword_overview", {"keyword": kw, "language": lang_code, "locId": loc}, token)
        except Exception as e:
            logger.warning(f"Ubersuggest isteği başarısız ({kw}): {e}")
            return kw, "err", None
        if not isinstance(d, dict):
            return kw, "err", None
        return kw, d.get("search_volume"), d.get("seo_difficulty")
    out = {}
    with ThreadPoolExecutor(max_workers=4) as ex:
        for kw, vol, sd in ex.map(one, clean[:cap]):
            if vol == "err":
                continue          # hata → anahtar yok, 'veri yok' sayılmasın
            out[kw] = vol
            if sd is not None:
                _KW_SD[kw] = sd
    return out

# ── TALEP SİNYALİ (Google Autocomplete — ücretsiz, anahtarsız) ────────────────
# Hacim RAKAMI vermez; "Google bu ifadeyi öneriyor mu" sinyali verir. Hiç önerilmeyen
# hedef sorgu = muhtemelen kimse aramıyor (GSC'de 0 gösterim alan yazıların çoğu böyle).

_AC_MODIFIERS = {"tr": ["", "nasıl", "nedir", "en iyi", "neden"],
                 "en": ["", "how to", "what is", "best", "vs"]}

def autocomplete(q: str, lang: str = "tr") -> list[str] | None:
    """Google önerileri. Hata/erişim sorununda None (= bilinmiyor), öneri yoksa []."""
    try:
        r = requests.get(
            "https://suggestqueries.google.com/complete/search",
            params={"client": "firefox", "hl": lang, "gl": "tr" if lang == "tr" else "us",
                    "ie": "utf-8", "oe": "utf-8", "q": q},
            headers={"User-Agent": "Mozilla/5.0"}, timeout=10)
        if r.status_code != 200:
            logger.warning(f"Autocomplete HTTP {r.status_code}")
            return None
        return [s.lower() for s in json.loads(r.content.decode("utf-8"))[1]]
    except Exception as e:
        logger.warning(f"Autocomplete hatası: {e}")
        return None

def autocomplete_pool(seeds: list[str], lang: str = "tr", limit: int = 25) -> list[str]:
    """Tohumlar + soru kalıpları için Google önerileri (gerçek talep havuzu)."""
    out: list[str] = []
    for seed in seeds:
        base = _clean_kw(seed)
        if not base:
            continue
        for mod in _AC_MODIFIERS.get(lang, _AC_MODIFIERS["tr"]):
            for s in autocomplete(f"{base} {mod}".strip(), lang) or []:
                if s not in out:
                    out.append(s)
            time.sleep(0.2)
    return out[:limit]

def demand_signal(q: str, lang: str = "tr") -> tuple[str, str]:
    """('strong'|'partial'|'none'|'unknown', önerilen kısa ifade).
    strong = sorgunun kendisi öneriliyor; partial = yalnızca kısaltılmış hali öneriliyor."""
    norm = _clean_kw(q)
    if not norm:
        return "unknown", ""
    sugg = autocomplete(norm, lang)
    if sugg is None:
        return "unknown", ""
    if any(s == norm or s.startswith(norm + " ") for s in sugg):
        return "strong", norm
    words = norm.split()
    while len(words) > 2:
        words = words[:-1]
        prefix = " ".join(words)
        sugg = autocomplete(prefix, lang)
        if sugg is None:
            return "unknown", ""
        if any(s == prefix or s.startswith(prefix + " ") for s in sugg):
            return "partial", prefix
        time.sleep(0.2)
    return "none", ""

def annotate_demand(ideas: str, lang: str = "tr") -> str:
    """Her '🔑 Hedef sorgu' satırına Google talep sinyalini ekler; talepsizleri sonda özetler."""
    strip_q = lambda t: t.strip().strip("\"'`*")
    cache: dict[str, tuple[str, str]] = {}
    weak: list[str] = []
    def _sub(m):
        q = strip_q(m.group(2))
        if q not in cache:
            cache[q] = demand_signal(q, lang)
        level, prefix = cache[q]
        label = {"strong": "✅ Google öneriyor — gerçek talep var",
                 "partial": f"🟡 Sadece kısa hali öneriliyor: \"{prefix}\" — hedefi buna yaklaştır",
                 "none": "❌ Google önermiyor — talep sinyali yok",
                 "unknown": "❔ kontrol edilemedi"}[level]
        if level == "none":
            weak.append(q)
        return f"{m.group(0)}\n🔎 Talep: {label}"
    out = _TARGET_RE.sub(_sub, ideas)
    if weak:
        out += (f"\n\n⚠️ *{len(weak)} önerinin hedef sorgusu Google'da hiç önerilmiyor* — "
                "büyük ihtimalle aranmıyor. Bunları yazmadan önce hedefi değiştir.")
    return out

def _classify_intent(titles: list[str], related: list[str]) -> str:
    """SERP başlık ve sorgulardan search intent çıkarır."""
    all_text = " ".join(titles + related).lower()
    scores = {
        "informational": sum(all_text.count(s) for s in [
            "nedir","nasil","what is","how to","guide","rehber","neden","why","anlam","tanim","what are","açıklama"]),
        "commercial": sum(all_text.count(s) for s in [
            "en iyi","best","karsilastirma","comparison","review","alternative","vs ","top ","önerilen","recommended","hangi"]),
        "transactional": sum(all_text.count(s) for s in [
            "buy","satin","fiyat","price","download","free","ucretsiz","siparis","hizmet","teklif"]),
    }
    return max(scores, key=scores.get) if max(scores.values()) > 0 else "informational"

def build_serp_context(keyword: str, lang: str = "tr") -> dict:
    """SERP + rakip analizi. {context, intent, target_words} döner."""
    serp = serp_analyze(keyword, lang)
    if not serp:
        return {"context": "", "intent": "informational", "target_words": 1200}

    label = "Türkiye" if lang == "tr" else "US/Global"
    lines = [f"SERP ANALİZİ — '{keyword}' ({label})\n", "İlk 10 Rakip:"]
    competitor_contents = []
    word_counts = []
    all_titles = []

    for i, res in enumerate(serp.get("results", []), 1):
        lines.append(f"{i}. {res['title']}\n   URL: {res['url']}\n   Snippet: {res['snippet']}")
        all_titles.append(res["title"])
        if i <= 5:  # top 3 → top 5
            content, wc = fetch_competitor(res["url"])
            if content:
                competitor_contents.append(f"--- Rakip {i}: {res['title']} ---\n{content}")
            if wc > 300:
                word_counts.append(wc)

    intent = _classify_intent(all_titles, serp.get("related", []))
    avg_wc = sum(word_counts) / len(word_counts) if word_counts else 1200
    target_words = max(1000, min(2500, int(avg_wc * 1.2)))

    if serp.get("related"):
        lines.append("\nİlgili Sorular ve Aramalar:")
        for q in serp["related"]:
            lines.append(f"  • {q}")
    if competitor_contents:
        lines.append("\nRakip İçerik Özeti (Content Gap / Depth için):")
        lines.extend(competitor_contents)

    return {"context": "\n".join(lines), "intent": intent, "target_words": target_words}

def build_dual_serp_context(topic_tr: str) -> dict:
    """TR ve EN için SERP analizi + meta. Dict döner.
    EN sorgusu için TR konunun çevirisini değil, native İngilizce keyword'ü kullanır."""
    topic_en = pick_english_keyword(topic_tr)
    logger.info(f"EN native keyword: {topic_en}")
    tr = build_serp_context(topic_tr, lang="tr")
    en = build_serp_context(topic_en, lang="en")
    target = (tr["target_words"] + en["target_words"]) // 2 if (tr["context"] and en["context"]) \
             else tr["target_words"] or en["target_words"] or 1200
    return {
        "tr_ctx": tr["context"], "en_ctx": en["context"],
        "tr_intent": tr["intent"], "en_intent": en["intent"],
        "topic_en": topic_en,
        "target_words": target,
    }

# ── FİKİR / KEYWORD MADENLEME ────────────────────────────────────────────────

# Konu verilmediğinde dönüşümlü kullanılan SPESİFİK seed sorguları.
# Geniş tek terim ("SEO") yerine uzun-kuyruk seed → daha zengin PAA + ilgili arama havuzu.
_IDEA_SEEDS_TR = [
    "yapay zeka ile SEO içerik üretimi",
    "e-ticaret SEO stratejisi",
    "google ads dönüşüm optimizasyonu",
    "yerel SEO küçük işletme",
    "teknik SEO denetimi nasıl yapılır",
    "içerik pazarlaması hunisi",
    "chatgpt ile dijital pazarlama",
    "UI UX dönüşüm optimizasyonu",
    "anahtar kelime araştırması nasıl yapılır",
    "yapay zeka arama optimizasyonu AEO GEO",
    "landing page dönüşüm oranı artırma",
    "blog yazısı SEO optimizasyonu",
]

_Q_HINTS = ("nasıl", "nedir", "neden", "hangi", "kaç", "mı", "mi", "mu", "mü",
            "what", "how", "why", "which", "when", "?")

def harvest_keyword_pool(seeds: list[str], lang: str = "tr", expand: int = 0) -> dict:
    """Birden çok seed için HAFİF SERP taraması yapar (rakip sayfa gövdesi ÇEKMEZ,
    sadece başlık + PAA + ilgili aramalar). Fikir üretimi uydurma keyword yerine
    bu GERÇEK sorgu havuzuna dayansın diye. {titles, questions, searches} döner.

    expand>0 ise 2-aşamalı: ilk turdan sonra en güçlü `expand` ilgili sorgu
    ikinci-seviye seed olarak da taranır → çok daha fazla FARKLI gerçek sorgu
    (tek-seed konularda keyword cannibalization'ı önler)."""
    titles, questions, searches, urls = [], [], [], []
    seen_t, seen_q, seen_seed = set(), set(), set()

    def _scan(seed: str):
        k = (seed or "").lower().strip()
        if not k or k in seen_seed:
            return
        seen_seed.add(k)
        serp = serp_analyze(seed, lang)
        if not serp:
            return
        for res in serp.get("results", []):
            # Rakip URL'leri sadece İLK (asıl) seed'den — gap kanıtı için outline çekilir
            if len(seen_seed) == 1 and res.get("url") and len(urls) < 3:
                urls.append((res.get("title", ""), res["url"]))
            t = (res.get("title") or "").strip()
            tk = t.lower()
            if t and tk not in seen_t:
                seen_t.add(tk); titles.append(t)
        for q in serp.get("related", []):
            q = (q or "").strip()
            qk = q.lower()
            if not q or qk in seen_q:
                continue
            seen_q.add(qk)
            # PAA tarzı soru mu yoksa "related search" mı — kaba ayrım
            (questions if any(h in qk for h in _Q_HINTS) else searches).append(q)

    for s in seeds:
        _scan(s)
    if expand > 0:
        # ilk turun en güçlü ilgili sorgularını ikinci-seviye seed yap (PAA önce)
        for s in (questions + searches)[:expand]:
            _scan(s)
    return {"titles": titles, "questions": questions, "searches": searches, "urls": urls}

def _chunk_telegram(text: str, limit: int = 4000) -> list[str]:
    """Telegram 4096 karakter limiti için metni TAM fikir sınırlarından böler —
    böylece hiçbir öneri yarıda kesilmez (eskiden [:4000] ile son fikirler kayboluyordu)."""
    if len(text) <= limit:
        return [text]
    parts, cur = [], ""
    for block in text.split("\n\n"):
        if cur and len(cur) + len(block) + 2 > limit:
            parts.append(cur); cur = block
        else:
            cur = f"{cur}\n\n{block}" if cur else block
    if cur:
        parts.append(cur)
    return parts

# ── GITHUB API ───────────────────────────────────────────────────────────────

def _gh_h():
    return {"Authorization": f"token {GH_TOKEN}", "Accept": "application/vnd.github.v3+json"}

def gh_sha(path):
    r = requests.get(f"https://api.github.com/repos/{GH_REPO}/contents/{path}?ref={GH_BRANCH}",
                     headers=_gh_h(), timeout=10)
    return r.json().get("sha") if r.status_code == 200 else None

def gh_push(path, content, msg):
    payload = {"message": msg, "content": base64.b64encode(content.encode()).decode(), "branch": GH_BRANCH}
    sha = gh_sha(path)
    if sha:
        payload["sha"] = sha
    r = requests.put(f"https://api.github.com/repos/{GH_REPO}/contents/{path}",
                     headers=_gh_h(), json=payload, timeout=15)
    ok = r.status_code in (200, 201)
    if not ok:
        logger.error(f"gh_push HATA {r.status_code}: {r.text[:200]}")
    return ok

def gh_read(path: str) -> str:
    """GitHub'dan dosya içeriğini okur."""
    r = requests.get(
        f"https://api.github.com/repos/{GH_REPO}/contents/{path}?ref={GH_BRANCH}",
        headers=_gh_h(), timeout=10
    )
    if r.status_code == 200:
        return base64.b64decode(r.json()["content"]).decode("utf-8")
    return ""

def gh_update_slug_mappings(tr_slug: str, en_slug: str) -> bool:
    """lib/slug-mappings.ts dosyasına yeni TR->EN mapping ekler."""
    try:
        content = gh_read("lib/slug-mappings.ts")
        if not content or f'"{tr_slug}"' in content:
            return True  # Zaten var veya dosya okunamadı
        new_entry = f'  "{tr_slug}": "{en_slug}",'
        # slugMappingTrToEn objesinin kapanış }; den önce ekle
        updated = content.replace(
            '  "yapay-zeka-ui-tasarim-araclari": "ai-ui-design-tools",\n};',
            f'  "yapay-zeka-ui-tasarim-araclari": "ai-ui-design-tools",\n{new_entry}\n}};'
        )
        # Eğer tam string bulunamazsa sondan ekle (yeni yazılar eklendikçe son entry değişir)
        if updated == content:
            # };  ile biten satırı bul ve önüne ekle
            import re as _re
            updated = _re.sub(
                r'(\n\};)\s*\n(export const slugMappingEnToTr)',
                f'\n{new_entry}\n}};\n\\2',
                content,
                count=1
            )
        if updated != content:
            return gh_push("lib/slug-mappings.ts", updated, f"feat: add slug mapping {tr_slug}")
        return False
    except Exception:
        logger.exception("Slug mapping güncelleme hatası")
        return False

def gh_slugs(lang="tr"):
    r = requests.get(f"https://api.github.com/repos/{GH_REPO}/contents/content/blog/{lang}?ref={GH_BRANCH}",
                     headers=_gh_h(), timeout=10)
    return [f["name"][:-3] for f in r.json() if f["name"].endswith(".md")] if r.status_code == 200 else []

def get_internal_links(lang="tr") -> str:
    """Mevcut blog yazılarının URL listesini döner (iç link için Claude'a verilir)."""
    try:
        slugs = gh_slugs(lang)
        if not slugs:
            return ""
        base = "" if lang == "tr" else "/en"
        label = "MEVCUT TR YAZILARI — 3-5 tanesine doğal anchor text ile iç link ver:" \
                if lang == "tr" else \
                "EXISTING EN POSTS — add 3-5 internal links with natural anchor text:"
        lines = [label]
        for slug in slugs[:25]:
            lines.append(f"  {base}/{slug}")
        return "\n".join(lines)
    except Exception:
        return ""

# ── BLOG ÜRETİCİ ─────────────────────────────────────────────────────────────
# Kategori bazlı görsel havuzu (Ekim 2026: Unsplash'ten kaldırılan 11 ID temizlendi;
# pick_image ayrıca seçtiği görselin açıldığını kontrol eder).
# pick_image(topic, index): kategoriye uygun görsel seçer, index ile offset
# verir → aynı kategoride bile farklı yazılar farklı görsel alır.
CATEGORY_IMAGES: dict[str, list[str]] = {
    "seo": [
        "1504868584819-f8e8b4b6d7e3",
        "1432888498266-38ffec3eaf0a",
        "1519389950473-47ba0277781c",
        "1553877522-43269d4ea984",
    ],
    "google": [
        "1611162617213-7d7a39e9b1d7",
        "1497366811353-6870744d04b2",
        "1516251193007-45ef944ab0c6",
        "1520333789090-1afc82db536a",
        "1563986768609-322da13575f3",
    ],
    "ecommerce": [
        "1612425626229-632fab8bfc02",   # dizüstünde online mağaza ürün sayfası
        "1563013544-824ae1b704d3",      # laptop + kartla online alışveriş
    ],
    "social": [
        "1690883793939-f8cca2f28ee0",   # elde telefon, sosyal medya uygulamaları
        "1611926653458-09294b3142bf",   # telefonda sosyal medya ikonları
        "1563986768609-322da13575f3",
        "1516251193007-45ef944ab0c6",
        "1520333789090-1afc82db536a",
    ],
    "market": [
        "1533750349088-cd871a92f312",
        "1454165804606-c3d57bc86b40",
        "1552664730-d307ca884978",
        "1556761175-b413da4baf72",
        "1497366216548-37526070297c",
        "1551434678-e076c223a692",
    ],
    "design": [
        "1561070791-2526d30994b5",
        "1541462608143-67571c6738dd",
        "1517976487492-5750f3195933",
    ],
    "ai": [
        "1677442136019-21780ecad995",
        "1485827404703-89b55fcc595e",
        "1555255707-c07966088b7b",
        "1633356122544-f134324a6cee",
        "1676299081847-824916de030a",
        "1611162617213-7d7a39e9b1d7",
    ],
    "content": [
        "1542744094-3a31f272c490",
        "1486312338219-ce68d2c6f44d",
        "1504711434969-e33886168f5c",
        "1432888498266-38ffec3eaf0a",
    ],
    "analytic": [
        "1551288049-bebda4e38f71",
        "1460925895917-afdab827c52f",
        "1553877522-43269d4ea984",
        "1551434678-e076c223a692",
        "1497366216548-37526070297c",
    ],
    "email": [
        "1517976487492-5750f3195933",
        "1486312338219-ce68d2c6f44d",
    ],
    "ads": [
        "1611974789855-9c2a0a7236a3",
        "1556761175-b413da4baf72",
        "1552664730-d307ca884978",
        "1454165804606-c3d57bc86b40",
    ],
}

_FALLBACK_POOL = [
    "1460925895917-afdab827c52f", "1486312338219-ce68d2c6f44d",
    "1504711434969-e33886168f5c", "1519389950473-47ba0277781c",
    "1542744094-3a31f272c490",   "1551288049-bebda4e38f71",
]


def _unsplash_url(pid: str) -> str:
    return f"https://images.unsplash.com/photo-{pid}?w=1200&auto=format&fit=crop&q=80"

def _image_ok(url: str) -> bool:
    """Unsplash fotoğrafı kaldırınca URL 404 döner → yazı görselsiz yayınlanır. Yayından önce kontrol."""
    try:
        return requests.head(url, timeout=10, allow_redirects=True).status_code == 200
    except Exception:
        return False

# Başlıkta bu kelimelerden biri varsa o kategori seçilir (CATEGORY_IMAGES anahtarlarından ÖNCE
# bakılır). Eskiden "Instagram Reels" / "e-ticaret" başlıkları hiçbir kategoriye uymayıp aynı
# genel görsele düşüyordu.
CATEGORY_ALIASES: list[tuple[str, tuple[str, ...]]] = [
    ("ecommerce", ("e-ticaret", "eticaret", "e-commerce", "ecommerce", "ürün açıklama", "product description",
                   "shopify", "trendyol", "hepsiburada", "amazon", "etsy", "online mağaza", "online store")),
    ("social",    ("instagram", "reels", "tiktok", "linkedin", "youtube", "sosyal medya", "social media",
                   "influencer", "facebook")),
    ("ads",       ("google ads", "meta ads", "reklam", "ppc")),
    ("email",     ("e-posta", "newsletter", "bülten")),
    ("analytic",  ("analytics", "ga4", "analiz", "raporlama", "dashboard")),
    ("market",    ("pazarlama", "marketing", "inbound", "dropshipping")),
    ("ai",        ("yapay zeka", "claude", "chatgpt", "gpt", "gemini", "mcp", "llm", "ai agent", "prompt")),
]

def _image_category(topic: str) -> list[str] | None:
    t = topic.lower()
    # Sıra: özel eş anlamlılar → kategori adları → en son genel "ai" (neredeyse her başlıkta
    # yapay zeka geçtiği için önce gelirse "Yapay Zeka ve SEO" bile AI görseli alıyordu)
    specific = [(c, w) for c, w in CATEGORY_ALIASES if c != "ai"]
    for cat, words in specific:
        if any(w in t for w in words) and cat in CATEGORY_IMAGES:
            return CATEGORY_IMAGES[cat]
    for cat, ids in CATEGORY_IMAGES.items():
        if cat != "ai" and cat in t:
            return ids
    for cat, words in CATEGORY_ALIASES:
        if cat == "ai" and any(w in t for w in words):
            return CATEGORY_IMAGES["ai"]
    return CATEGORY_IMAGES["ai"] if re.search(r"\bai\b", t) else None

def pick_image(topic: str, post_index: int) -> str:
    """Konuya uygun kategoriden, post_index ile offset'li görsel seçer; açılmayanı atlayıp
    sıradakine, kategori tükenirse genel havuza geçer."""
    pool = _image_category(topic) or _FALLBACK_POOL
    candidates = [pool[(post_index + i) % len(pool)] for i in range(len(pool))]
    candidates += [p for p in _FALLBACK_POOL if p not in candidates]
    for pid in candidates:
        url = _unsplash_url(pid)
        if _image_ok(url):
            return url
        logger.warning(f"Görsel açılmıyor, atlandı: photo-{pid}")
    return _unsplash_url(candidates[0])   # ağ sorunu → eski davranış


def extract_paa(serp_data: str) -> list[str]:
    """SERP verisinden PAA (People Also Ask) sorularını çeker."""
    questions = []
    for line in serp_data.split('\n'):
        line = line.strip()
        if line.startswith('•') and '?' in line:
            q = line.lstrip('• ').strip()
            if q:
                questions.append(q)
    return questions[:8]

def _call_claude(prompt: str, max_tokens: int = 8000) -> str:
    """Claude API çağrısı yapar, raw metni döner."""
    resp = _claude_create(
        model=MODEL, max_tokens=max_tokens,
        system=SYSTEM,
        messages=[{"role": "user", "content": prompt}]
    )
    return resp.content[0].text.strip()


def _parse_block(raw: str, start_tag: str, end_tag: str, lang: str) -> str:
    """Delimiter arasındaki içeriği çıkarır. Kapanış etiketi yoksa yanıt yarım kalmıştır
    (token sınırı) → hata; yarım yazı asla yayınlanmaz."""
    m = re.search(rf"{re.escape(start_tag)}\s*(.*?)\s*{re.escape(end_tag)}", raw, re.DOTALL)
    if not m and start_tag in raw:
        raise ValueError(f"{lang} yazı yarım geldi (yanıt sınırında kesildi), tekrar dene.")
    if not m:
        logger.error(f"{lang} bloğu bulunamadı. Raw:\n{raw[:500]}")
        raise ValueError(f"{lang} yazı üretilemedi. Claude yanıtı: {raw[:300]}")
    return m.group(1).strip()


def _fix_yaml_quoted_value(line: str) -> str:
    """Tek satırlık `key: "değer"` (veya `- key: "değer"`) YAML alanındaki
    kaçırılmamış iç çift tırnakları escape eder. LLM bazen description/answer
    gibi alanların metnine düz " koyuyor (örn: (e.g., "x")) → çift tırnaklı
    YAML scalar'ı bozuluyor. İlk ve son tırnak gerçek sınırlayıcıdır; arasındaki
    her şey değerdir, dolayısıyla içteki tüm tırnaklar \\" olmalı."""
    m = re.match(r'^(\s*(?:-\s*)?[A-Za-z_][\w]*:\s*)"(.*)"\s*$', line)
    if not m:
        return line
    prefix, value = m.group(1), m.group(2)
    value = value.replace('\\"', '"')   # önce mevcut escape'i geri al (idempotent olsun)
    value = value.replace('"', '\\"')   # sonra tüm iç tırnakları escape et
    return f'{prefix}"{value}"'


def _sanitize_frontmatter(md: str) -> str:
    """Markdown'ın frontmatter (---...---) bloğundaki çift tırnaklı YAML
    değerlerini güvene alır. Gövdedeki (body) tırnaklara dokunmaz."""
    m = re.match(r'^(---\s*\n)(.*?)(\n---\s*\n?)(.*)$', md, re.DOTALL)
    if not m:
        return md
    head, fm, sep, body = m.groups()
    fixed = "\n".join(_fix_yaml_quoted_value(ln) for ln in fm.split("\n"))
    return head + fixed + sep + body


def _validate_frontmatter(md: str, lang: str) -> None:
    """Sanitize sonrası frontmatter'ın geçerli YAML olduğunu doğrular.
    Geçersizse ValueError fırlatır → bozuk içerik GitHub'a PUSH EDİLMEZ
    (aksi halde gray-matter build'i çöküp tüm site deploy'unu kilitliyordu)."""
    if _yaml is None:
        return
    fm = re.match(r'^---\s*\n(.*?)\n---\s*\n?', md, re.DOTALL)
    if not fm:
        raise ValueError(f"{lang}: frontmatter bulunamadı")
    try:
        _yaml.safe_load(fm.group(1))
    except _yaml.YAMLError as e:
        raise ValueError(f"{lang} frontmatter geçersiz YAML (sanitize sonrası): {e}")


def generate_post(topic: str, tr_serp: str = "", en_serp: str = "",
                  tr_intent: str = "informational", en_intent: str = "informational",
                  target_words: int = 1200,
                  tr_links: str = "", en_links: str = "",
                  topic_en: str = "") -> dict:
    topic_en = topic_en or topic
    today = datetime.now().strftime("%Y-%m-%d")

    tr_paa = extract_paa(tr_serp)
    en_paa = extract_paa(en_serp)

    tr_block = f"\n\nTR SERP & RAKİP ANALİZİ (Türkiye):\n{tr_serp}" if tr_serp else ""
    en_block = f"\n\nEN SERP & RAKİP ANALİZİ (US/Global):\n{en_serp}" if en_serp else ""
    tr_paa_block = ("\nTR PAA SORULARI:\n" + "\n".join(f"- {q}" for q in tr_paa)) if tr_paa else ""
    en_paa_block = ("\nEN PAA QUESTIONS:\n" + "\n".join(f"- {q}" for q in en_paa)) if en_paa else ""

    intent_map = {
        "informational": "Eğitici, satış yok. Soru-cevap formatı, detaylı açıklama.",
        "commercial": "Karşılaştırma, avantaj/dezavantaj, öneriler. Karar vermeye yardım.",
        "transactional": "Dönüşüm odaklı. Net CTA, somut adımlar, güven sinyalleri.",
    }
    tr_intent_desc = intent_map.get(tr_intent, intent_map["informational"])
    en_intent_desc = intent_map.get(en_intent, intent_map["informational"])

    # Intent'e göre kelime sayısı hedefi
    intent_word_targets = {
        "informational": "1200-1800",
        "commercial": "2000-2800",
        "transactional": "1500-2000",
    }
    tr_word_target = intent_word_targets.get(tr_intent, "1200-1800")
    en_word_target = intent_word_targets.get(en_intent, "1200-1800")

    # Tool page tespiti: konu belirli bir araç/platform kullanımı içeriyor mu?
    _topic_lower = topic.lower()
    _tool_keywords = [
        "ile ", "kullan", "nasıl yaz", "nasıl yap", "prompt", "şablon", "template",
        "rehber", "chatgpt", "gemini", "claude", "copilot", "canva", "semrush",
        "ahrefs", "google ads", "meta ads", "analytics", "search console",
        "shopify", "wordpress", "woocommerce", "trendyol", "hepsiburada",
        "instagram", "linkedin", "youtube", "midjourney", "dall-e",
    ]
    is_tool_page = any(kw in _topic_lower for kw in _tool_keywords)

    # Commercial intent için zorunlu bölümler (TR)
    tr_commercial_sections = ""
    if tr_intent == "commercial":
        tr_commercial_sections = """
COMMERCIAL INTENT — ZORUNLU BÖLÜMLER:
- Karşılaştırma tablosu: En az 5 satırlı Markdown tablosu ekle (araç/yöntem/seçenek karşılaştırması) — ZORUNLU
- "Hangi Durumda Hangisi?" bölümü: 3 farklı persona/senaryo için net öneri ver (örn: startup, freelancer, kurumsal şirket) — ZORUNLU
- Maliyet bölümü: maliyeti belirleyen faktörler; rakam yalnızca resmi fiyat sayfasına dayanıyorsa ve "fiyatlar değişebilir" notuyla — tahmin rakamı YAZMA"""

    # Commercial intent için zorunlu bölümler (EN)
    en_commercial_sections = ""
    if en_intent == "commercial":
        en_commercial_sections = """
COMMERCIAL INTENT — MANDATORY SECTIONS:
- Comparison table: Include a Markdown table with at least 5 rows comparing tools/methods/options — MANDATORY
- "Which Scenario Uses What?" section: Give clear recommendations for 3 personas/scenarios (e.g. startup, freelancer, enterprise) — MANDATORY
- Cost section: the factors that drive cost; a figure only if it comes from an official pricing page, marked "prices change" — NEVER an estimated figure"""

    # Tool page için zorunlu bölümler (TR)
    tr_tool_sections = ""
    if is_tool_page:
        tr_tool_sections = """
TOOL PAGE — ZORUNLU BÖLÜMLER (konu araç/platform kullanımı içeriyor):
- COPY-PASTE PROMPT: En az 2 farklı kullanım senaryosu için hazır prompt ver (``` kod bloğu içinde, direkt kopyalanabilir):
    → Genel kullanım promptu
    → SEO/profesyonel odaklı prompt
    → Bonus: sektöre özel 1 prompt (giyim / elektronik / hizmet vb.)
- BEFORE/AFTER TABLOSU: En az 3 satır — sol sütun kötü örnek, sağ sütun optimize örnek (gerçekçi, uydurma değil)
- DOLDURULABİLİR ŞABLON: Okuyucunun kendi bilgilerini yazabileceği alan yapısı:
    Ürün/Konu adı: [...]
    Hedef kitle: [...]
    Ana fayda: [...]
    Ton: [...]
    (konuya göre uyarla)
- KATEGORİ/NİŞ ÖRNEKLERİ: En az 3 farklı sektör veya kullanım tipine özel örnek ver (e-ticaret, hizmet, B2B vb.)
- "NE ZAMAN İŞE YARAMAZ?" bölümü: Aracın/yöntemin sınırlılıklarını, risklerini ve başarısız olduğu senaryoları dürüstçe yaz — bu E-E-A-T'nin en güçlü sinyali
- KARAR BLOĞU (yazı sonu): "Yeni başlıyorsan → şunu yap", "İleri seviyedeysen → şunu yap" formatında net yönlendirme"""

    # Tool page için zorunlu bölümler (EN)
    en_tool_sections = ""
    if is_tool_page:
        en_tool_sections = """
TOOL PAGE — MANDATORY SECTIONS (topic involves a specific tool/platform):
- COPY-PASTE PROMPTS: At least 2 ready-to-use prompts for different scenarios (inside ``` code blocks, directly usable):
    → General use prompt
    → SEO/professional-focused prompt
    → Bonus: 1 industry-specific prompt (fashion / electronics / services etc.)
- BEFORE/AFTER TABLE: At least 3 rows — left column bad example, right column optimized example (realistic, not fabricated)
- FILLABLE TEMPLATE: A structure readers can fill in with their own information:
    Product/Topic name: [...]
    Target audience: [...]
    Main benefit: [...]
    Tone: [...]
    (adapt to topic)
- CATEGORY/NICHE EXAMPLES: At least 3 examples for different industries or use cases (e-commerce, services, B2B etc.)
- "WHEN DOES IT FAIL?" section: Honestly describe the tool's/method's limitations, risks, and failure scenarios — this is the strongest E-E-A-T signal
- DECISION BLOCK (end of post): Clear direction in "If you're just starting → do this", "If you're advanced → do this" format"""

    tr_links_block = f"\n\n{tr_links}" if tr_links else ""
    en_links_block = f"\n\n{en_links}" if en_links else ""

    # Tool page için içerik yapısı şablonu (sıra kritik)
    tr_tool_structure = ""
    en_tool_structure = ""
    if is_tool_page:
        tr_tool_structure = """
TOOL PAGE İÇERİK YAPISI — BU SIRAYI KORU (blog yapısı değil, utility yapısı):
0. Gövde 40-60 kelimelik doğrudan cevap paragrafıyla başlar
1. İÇERİĞE ÖZGÜN İLK H2 → 5 maddelik NUMARALI LİSTE (her madde bold: başlık + kısa açıklama), snippet için liste formatı
   BAŞLIK KURALI: "Kısa Cevap" yazma — konuyu doğrudan ifade eden başlık yaz (örn: "[Konu] İçin 5 Kritik Adım", "En İyi X [Araç] Komutu", "[Konu] Nasıl Yapılır? X Adımda")
2. ## Hazır Şablonlar → Çıktı şablonu (açıklamanın nasıl görüneceği, köşeli parantez ile) + Prompt şablonu (ChatGPT'ye gönderilecek metin) — SAYFANIN ÜSTÜNDE, kaydırmadan görünmeli
3. ## Hazır Promptlar → SEO odaklı + Satış odaklı + Kategori bazlı (en az 3 farklı niş), hepsi ``` kod bloğu içinde
4. ## Önce/Sonra Karşılaştırması → Tablo (en az 4 satır, gerçekçi örnekler)
5. Açıklama bölümleri → Avantajlar, nasıl çalışır, detaylar (blog içeriği)
6. ## Ne Zaman İşe Yaramaz? → Sınırlamalar + riskler + çözüm önerileri
7. ## Kime Göre Ne Yapmalı? → Yeni başlayan / orta seviye / ileri seviye için karar bloğu
(SSS yalnızca frontmatter faq alanında — gövdeye SSS bölümü yazma)

KRİTİK: Kullanılabilir içerik (şablon + promptlar) ÖNCE gelir, açıklama SONRA."""

        en_tool_structure = """
TOOL PAGE CONTENT STRUCTURE — FOLLOW THIS ORDER (utility structure, not blog structure):
0. The body opens with a 40-60 word direct-answer paragraph
1. CONTENT-SPECIFIC FIRST H2 → 5-item NUMBERED LIST (each item bold: title + short explanation), list format for snippet
   HEADING RULE: Never write "Quick Answer" — use a topic-specific, benefit-driven heading (e.g., "5 Critical Steps for [Topic]", "The Best X [Tool] Commands", "How to [Topic] in X Steps")
2. ## Ready-to-Use Templates → Output template (what the result looks like, with bracketed placeholders) + Prompt template (what to send to ChatGPT) — NEAR TOP, visible without scrolling
3. ## Ready-to-Use Prompts → SEO-focused + Sales-focused + Category-based (at least 3 different niches), all inside ``` code blocks
4. ## Before/After Comparison → Table (at least 4 rows, realistic examples)
5. Explanation sections → Advantages, how it works, details (blog content)
6. ## When Does It Fail? → Limitations + risks + workarounds
7. ## Which Approach for Which Level? → Decision block for beginner / intermediate / advanced
(FAQ only in the frontmatter faq field — no FAQ section in the body)

CRITICAL: Usable content (templates + prompts) comes FIRST, explanation comes AFTER."""

    def fm_field(content, key):
        m = re.search(rf'^{key}:\s*"([^"]+)"', content, re.MULTILINE)
        return m.group(1) if m else ""

    # ── 1. ÇAĞRI: Türkçe yazı ────────────────────────────────────────────────
    tr_prompt = f""""{topic}" konusunda Türkçe blog yazısı yaz.

KURALLAR:
- Başlık ve slug'da asla yıl (2024/2025/2026) kullanma — evergreen yaz
- Hedef kelime sayısı: {tr_word_target} kelime (bu aralığa ulaş, altında kalma)
- Intent: {tr_intent} — {tr_intent_desc}
- İç link: verilen URL listesinden 3-5 tanesine doğal anchor text ile link ver
- Dış link: 2-3 güvenilir kaynak (Google, Moz, HubSpot, Statista vb.)
- FAQ (yalnızca frontmatter): en fazla 8 GERÇEK soru — PAA/ilgili aramalardan; uygun soru yoksa faq: [] — cevaplar 40-80 kelime, gövdeyi kopyalamaz{tr_block}{tr_paa_block}{tr_links_block}
{tr_commercial_sections}
{tr_tool_sections}
{tr_tool_structure}
KARAR MİMARİSİ (tüm intentler için zorunlu):
- Her H2 başlığı okuyucunun aklındaki bir soruyu cevaplar (karar-odaklı yapı)
- Gövde, ilk H2'den önce 40-60 kelimelik doğrudan cevap paragrafıyla başlar (Squad cevap-önce)
- Ardından ilk H2: içeriğe özgün, fayda ifaden başlık — "Kısa Cevap" YAZMA:
  • Tool page ise: bu H2 altında 5 maddelik NUMARALI LİSTE (her madde: **bold başlık** — kısa açıklama)
  • BAŞLIK ÖRNEKLERİ: "[Konu]: X Adımda Nasıl Yapılır?", "X [Araç] Adımı", "[Konu] İçin X Kritik Adım", "En İyi X [Konu] Yöntemi"
- Yazı sonunda okuyucu ne yapması gerektiğini net olarak bilmeli

EEAT SİNYALLERİ (Squad kanıt kuralları):
- Uydurma deneyim/müşteri/vaka cümlesi YOK; uzmanlığı yöntem, karar çerçevesi, kontrol listesi ve "Örnek senaryo:" etiketli örnekle göster
- Rakam yalnızca kaynaklıysa (kaynak cümlede); tahmin rakamı yok
- En az 3 alıntılanabilir cümle (tam fikir, açık özne, doğrulanmış veya kaynaklı)

TAM OLARAK ŞU FORMATTA DÖN (başka hiçbir şey ekleme):
===TR_START===
---
title: "TR başlık (50-60 karakter, yıl yok)"
slug: "tr-url-slug"
description: "Meta açıklama (150-160 karakter)"
date: "{today}"
category: "SEO veya Dijital Pazarlama veya Sosyal Medya veya UI/UX veya Yapay Zeka"
tags: ["tag1", "tag2", "tag3", "tag4"]
readTime: "X dk"
featured: false
image_keyword: "seo veya google veya social veya marketing veya design veya ai veya content veya analytics"
translationSlug: "PLACEHOLDER_EN_SLUG"
faq:
  - question: "Soru 1?"
    answer: "Cevap 1 (60-80 kelime)."
  - question: "Soru 2?"
    answer: "Cevap 2."
---

(TR markdown içerik — {tr_word_target} kelime, AEO+GEO+EEAT, iç+dış linkler, EEAT deneyim ifadeleri, istatistikler{', TOOL PAGE YAPISI: İçeriğe özgün ilk H2 (numaralı liste) → Şablonlar → Promptlar → Karşılaştırma → Açıklama → Ne Zaman İşe Yaramaz → Karar Bloğu' if is_tool_page else ', başta cevap paragrafı, sonra içeriğe özgün ilk H2, karar mimarisi — gövdede SSS bölümü YOK'})

===TR_END==="""

    logger.info("TR yazı üretiliyor...")
    tr_raw = _call_claude(tr_prompt, max_tokens=16000)
    logger.info(f"TR yanıt ({len(tr_raw)} karakter): {tr_raw[:300]}")
    tr_file = _parse_block(tr_raw, "===TR_START===", "===TR_END===", "TR")
    tr_slug  = fm_field(tr_file, "slug")
    tr_title = fm_field(tr_file, "title")

    # ── 2. ÇAĞRI: İngilizce yazı ─────────────────────────────────────────────
    en_prompt = f""""{topic_en}" — write an English blog post on this topic.

NATIVE KEYWORD CONTEXT (mandatory):
- Primary head term for this post: "{topic_en}" — this is a native English search query, NOT a translation of the Turkish topic
- Build slug, title, meta description, H1, and H2 headings around this native term and its semantically related English keywords (use the EN SERP related searches and PAA below to discover them)
- Do NOT mirror the Turkish slug structure or word order; use natural English phrasing that an American/British reader would actually search for
- Secondary keywords must come from English search ecosystem (e.g., "ecommerce" not "e-ticaret", "social media" not "sosyal medya")

RULES:
- Never use years (2024/2025/2026) in title or slug — write evergreen
- Target word count: {en_word_target} words (reach this range, do not fall short)
- Intent: {en_intent} — {en_intent_desc}
- Internal links: naturally link 3-5 URLs from the list below
- External links: 2-3 authoritative sources (Google, Moz, HubSpot, Statista etc.)
- FAQ (frontmatter only): up to 8 REAL questions from PAA/related searches; if none fit use faq: [] — answers 40-80 words, never copied from the body{en_block}{en_paa_block}{en_links_block}
{en_commercial_sections}
{en_tool_sections}
{en_tool_structure}
DECISION ARCHITECTURE (mandatory for all intents):
- Each H2 heading answers a question the reader has in mind (decision-based structure)
- The body opens, before the first H2, with a 40-60 word paragraph that directly answers the main question (Squad answer-first)
- Then the first H2: content-specific, benefit-driven heading — NEVER "Quick Answer":
  • Tool page: under this H2, a 5-item NUMBERED LIST (each item: **bold title** — short explanation)
  • HEADING EXAMPLES: "[Topic]: How to Do It in X Steps", "X [Tool] Steps That Work", "X Critical Steps for [Topic]", "The Best X [Topic] Methods"
- At the end of the post, the reader must clearly know what action to take next

EEAT SIGNALS (Squad evidence rules):
- NO invented first-hand experience, client, or case-study sentences; show expertise through method, decision frameworks, checklists and examples labelled "Example scenario:"
- Numbers only when sourced (source named in the sentence); never an estimated figure
- At least 3 citable sentences (complete idea, explicit subject, verified or attributed)

The Turkish version of this post has slug: "{tr_slug}" — this is for cross-language linking ONLY. DO NOT translate the Turkish content. Write a fully native English article for a US/UK audience: USD pricing, global platforms (Shopify, Amazon, Etsy), Western market case studies, English-language SEO/AI ecosystem. The two posts share the topic and core facts but must NOT mirror each other in H2 order, examples, statistics, or framing — design this English version independently for an English-speaking reader.

RESPOND IN EXACTLY THIS FORMAT (nothing else):
===EN_START===
---
title: "EN title (50-60 chars, no year)"
slug: "en-url-slug"
description: "Meta description (150-160 chars)"
date: "{today}"
category: "SEO or Digital Marketing or Social Media or UI/UX or Artificial Intelligence"
tags: ["tag1", "tag2", "tag3", "tag4"]
readTime: "X min"
featured: false
image_keyword: "seo or google or social or marketing or design or ai or content or analytics"
translationSlug: "{tr_slug}"
faq:
  - question: "Question 1?"
    answer: "Answer 1 (60-80 words)."
  - question: "Question 2?"
    answer: "Answer 2."
---

(EN markdown content — {en_word_target} words, AEO+GEO+EEAT, internal+external links, EEAT experience phrases, statistics{', TOOL PAGE STRUCTURE: Content-specific first H2 (numbered list) → Templates → Prompts → Comparison → Explanation → When Does It Fail → Decision Block' if is_tool_page else ', opening answer paragraph, then content-specific first H2, decision architecture — NO FAQ section in the body'})

===EN_END==="""

    logger.info("EN yazı üretiliyor...")
    en_raw = _call_claude(en_prompt, max_tokens=16000)
    logger.info(f"EN yanıt ({len(en_raw)} karakter): {en_raw[:300]}")
    en_file = _parse_block(en_raw, "===EN_START===", "===EN_END===", "EN")
    en_slug  = fm_field(en_file, "slug")
    en_title = fm_field(en_file, "title")

    # translationSlug alanlarını gerçek karşı slug ile zorla ayarla.
    # LLM bazen PLACEHOLDER_EN_SLUG'ı kendi tahminiyle dolduruyor; bu durumda
    # düz .replace() çalışmaz ve TR↔EN slug mismatch'i oluşur (dil switcher + /hero kırılır).
    tr_file = re.sub(r'^translationSlug:.*$', f'translationSlug: "{en_slug}"',
                     tr_file, count=1, flags=re.MULTILINE)
    en_file = re.sub(r'^translationSlug:.*$', f'translationSlug: "{tr_slug}"',
                     en_file, count=1, flags=re.MULTILINE)

    # Görsel seçimi: konuya uygun kategoriden, post sayısı ile offset
    # TR ve EN farklı index aldığından asla aynı görseli alamazlar
    post_index = len(gh_slugs("tr"))
    img = pick_image(topic, post_index)
    tr_file = re.sub(r'^image_keyword:.*$', f'image: "{img}"', tr_file, flags=re.MULTILINE)
    en_file = re.sub(r'^image_keyword:.*$', f'image: "{img}"', en_file, flags=re.MULTILINE)

    # Yayın zamanı saatle birlikte (UTC ISO): blog aynı günün yazılarını yalnızca tarihe göre
    # sıralayınca alfabetik sıraya düşüyordu → yeni yazı en üstte görünmüyordu.
    published = datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ")
    tr_file = re.sub(r'^date:.*$', f'date: "{published}"', tr_file, count=1, flags=re.MULTILINE)
    en_file = re.sub(r'^date:.*$', f'date: "{published}"', en_file, count=1, flags=re.MULTILINE)

    # Frontmatter güvenliği: LLM'in ürettiği YAML'i onar + doğrula.
    # Geçersizse fırlatır → bozuk yazı push edilmez, site deploy'u kilitlenmez.
    tr_file = _sanitize_frontmatter(tr_file)
    en_file = _sanitize_frontmatter(en_file)
    _validate_frontmatter(tr_file, "TR")
    _validate_frontmatter(en_file, "EN")

    return {
        "tr": {"slug": tr_slug, "title": tr_title,
               "file": f"content/blog/tr/{tr_slug}.md",
               "content": tr_file},
        "en": {"slug": en_slug, "title": en_title,
               "file": f"content/blog/en/{en_slug}.md",
               "content": en_file},
    }

# ── AI SEO SQUAD KAPISI ──────────────────────────────────────────────────────
# Her yazı/revizyon GitHub'a gitmeden önce buradan geçer:
#   1) kod kontrolleri (squad_rules.deterministic_checks)
#   2) Squad denetim çağrısı (VERA + Module A/B/E/G — JSON döner)
#   3) sorun varsa en fazla 2 düzeltme turu (yalnızca bulunan sorunlar düzeltilir)
# Yayını yalnızca 'blocker' bulgular durdurur (uydurma/kaynaksız bilgi, çelişki, kesin
# YMYL hükmü, garanti vaadi, işaretli cümle); kalite notları raporda görünür, engellemez (K-06).
# Engelleyen cümleleri bot kendisi siler ve yazıyı yayınlar (settle_post); yalnızca kapı
# çalışmadıysa ya da title/giriş gibi silinemeyen yer düzelmediyse taslak bekler (/yayinla).
# Kapı çalışmazsa (API/JSON hatası) yazı ASLA "geçti" sayılmaz → bekletilir.

SQUAD_MAX_FIX_ROUNDS = 2


# Kapının JSON şeması. Structured outputs (output_config.format) ile API her zaman bu
# şemaya uyan geçerli JSON döner → "Kapı çalışmadı (API/JSON hatası)" bir daha
# kesilmiş/bozuk JSON yüzünden oluşmaz (Aralık 2026: TR yazıda 3000 token'da kesiliyordu).
GATE_SCHEMA = {
    "type": "object",
    "properties": {
        "issues": {"type": "array", "items": {
            "type": "object",
            "properties": {
                "code": {"type": "string"},
                "severity": {"type": "string", "enum": ["blocker", "fix", "advisory"]},
                "where": {"type": "string"},
                "detail": {"type": "string"},
                "fix": {"type": "string"},
                "violation": {"type": "boolean"},
                "quote": {"type": "string"},
            },
            "required": ["code", "severity", "violation", "quote", "where", "detail", "fix"],
            "additionalProperties": False,
        }},
        "citable_count": {"type": "integer"},
        "information_gain": {"type": "string"},
        "ymyl": {"type": "boolean"},
    },
    "required": ["issues", "citable_count", "information_gain", "ymyl"],
    "additionalProperties": False,
}


def _claude_json(prompt: str, max_tokens: int = 8000) -> dict | None:
    """Squad denetim çağrısı. 2 deneme; ikisi de başarısızsa None (= kapı çalışmadı).
    1. deneme şemalı (structured outputs); API şemayı reddederse 2. deneme şemasız."""
    for attempt, schema in ((1, True), (2, False)):
        raw = ""
        try:
            extra = {"output_config": {"format": {"type": "json_schema", "schema": GATE_SCHEMA}}} if schema else {}
            resp = _claude_create(
                model=MODEL, max_tokens=max_tokens,
                system="Sen AI SEO Squad doğrulama kapısısın. Yalnızca istenen JSON'u döndür.",
                messages=[{"role": "user", "content": prompt}],
                extra_body=extra or None)
            raw = resp.content[0].text.strip()
            if getattr(resp, "stop_reason", "") == "max_tokens":
                raise ValueError(f"yanıt max_tokens ({max_tokens}) sınırında kesildi")
            m = re.search(r"\{.*\}", raw, re.DOTALL)
            if not m:
                raise ValueError("yanıtta JSON yok")
            return json.loads(m.group(0))
        except Exception as e:
            logger.error(f"Squad kapısı deneme {attempt}/2 başarısız: {e} | yanıt başı: {raw[:200]!r}")
    return None


def squad_review(md: str, lang: str, primary_question: str, paa: list[str],
                 competitor_ctx: str, allowed_slugs: list[str], links_txt: str,
                 own_slug: str, fix: bool = True) -> tuple[str, dict]:
    """Bir dil dosyasını Squad kapısından geçirir. (son_md, rapor) döner.
    fix=False: yalnızca denetler, metne dokunmaz (/yayinla).
    Kalite notları tek düzeltme turu alır; 2. tur yalnızca blocker kaldıysa çalışır.
    Bir tur yazıyı kötüleştirirse önceki sürüm korunur."""
    rounds = 0
    best = None   # (puan, md, issues, gate)
    while True:
        if fix:
            md = SQ.auto_repair(md, lang, allowed_slugs, own_slug)
        code_issues = SQ.deterministic_checks(md, lang, allowed_slugs or None, own_slug)
        gate = _claude_json(SQ.gate_prompt(md, lang, primary_question, paa,
                                           competitor_ctx[:3000], code_issues))
        issues = code_issues + SQ.normalize_issues((gate or {}).get("issues", []), md)
        blockers = [i for i in issues if i["severity"] == "blocker"]
        notes = [i for i in issues if i["severity"] == "fix"]
        score = (gate is None, len(blockers), len(notes))
        if best is None or score < best[0]:
            best = (score, md, issues, gate)
        todo = [i for i in blockers + (notes if rounds == 0 else []) if i["code"] != "E-PENDING"]
        if not fix or gate is None or not todo or rounds >= SQUAD_MAX_FIX_ROUNDS:
            break
        rounds += 1
        logger.info(f"Squad düzeltme turu {rounds} ({lang}): {len(blockers)} engel, {len(notes)} not")
        try:
            md = _squad_fix(md, lang, todo, links_txt)
        except Exception as e:
            logger.error(f"Squad düzeltme turu başarısız ({lang}): {e}")
            break

    _, md, issues, gate = best
    blockers = [i for i in issues if i["severity"] == "blocker"]
    report = {
        "v": SQ.GATE_VERSION,
        "verdict": "READY" if (gate is not None and not blockers) else "HOLD",
        "gate_ran": gate is not None,
        "rounds": rounds,
        "open_items": blockers,
        "advisory": [i for i in issues if i["severity"] != "blocker"],
        "citable_count": (gate or {}).get("citable_count"),
        "information_gain": (gate or {}).get("information_gain"),
    }
    return md, report


def _squad_fix(md: str, lang: str, items: list[dict], links_txt: str) -> str:
    """Yalnızca verilen bulguları düzelttirir; geçerli frontmatter'lı metin döner."""
    raw = _call_claude(SQ.fix_prompt(md, lang, items, links_txt), max_tokens=16000)
    fixed = _sanitize_frontmatter(_parse_block(raw, "===FIX_START===", "===FIX_END===", lang.upper()))
    _validate_frontmatter(fixed, lang.upper())
    return fixed


def squad_gate_post(post: dict, primary_tr: str, primary_en: str,
                    tr_ctx: str = "", en_ctx: str = "",
                    tr_links: str = "", en_links: str = "", fix: bool = True) -> dict:
    """TR + EN dosyalarını kapıdan geçirir; post'u yerinde günceller, raporu döner."""
    reports = {}
    for lang, primary, ctx, links in (("tr", primary_tr, tr_ctx, tr_links),
                                      ("en", primary_en, en_ctx, en_links)):
        if not post.get(lang) or not post[lang].get("content"):
            continue
        slugs = gh_slugs(lang)
        md, rep = squad_review(post[lang]["content"], lang, primary, extract_paa(ctx),
                               ctx, slugs, links, post[lang]["slug"], fix)
        post[lang]["content"] = md
        reports[lang] = rep
    reports["verdict"] = "READY" if reports and all(
        r["verdict"] == "READY" for k, r in reports.items() if k in ("tr", "en")) else "HOLD"
    return reports


def clear_blockers(post: dict, reports: dict, links: dict) -> tuple[list[str], list[dict]]:
    """Yazıyı BEKLETMEDEN yayına hazır eder: [DATA NEEDED] işaretli ve yayını durduran
    cümleleri KODLA siler (Squad kuralı: kanıtsız iddia yayınlanmaz; yazının kalanı çıkar).
    Silinemeyen yer (title, description, başlık, giriş cevabı) varsa yalnızca orası için tek
    düzeltme turu yapılır. post'u yerinde günceller; (silinenler, hâlâ_duranlar) döner."""
    removed, left = [], []

    def code_blockers(md, lang):
        return [i for i in SQ.deterministic_checks(md, lang, None) if i["severity"] == "blocker"]

    for lang in ("tr", "en"):
        p = post.get(lang)
        if not p or not p.get("content"):
            continue
        before = SQ.word_count(p["content"])
        md, cut = SQ.strip_marked_sentences(p["content"])
        rest = [i for i in reports.get(lang, {}).get("open_items", []) if i.get("quote")]
        md, c, rest = SQ.cut_claims(md, rest) if rest else (md, [], [])
        cut += c
        for _ in range(5):   # kod kontrolü her seferinde tek deneyim cümlesi bildirir
            md, c, _r = SQ.cut_claims(md, [i for i in code_blockers(md, lang) if i.get("quote")])
            if not c:
                break
            cut += c
        if SQ.word_count(md) < before * 0.75:
            left.append({"lang": lang, "code": "BOY", "severity": "blocker", "where": "", "fix": "",
                         "detail": "sorunlu cümleler yazının dörtte birinden fazla; yeniden yazılmalı"})
            continue
        todo = rest + [i for i in code_blockers(md, lang) if i["code"] not in {r["code"] for r in rest}]
        if todo:
            try:
                md = _squad_fix(md, lang, todo, links.get(lang, ""))
            except Exception as e:
                logger.error(f"Engel düzeltme başarısız ({lang}): {e}")
            todo = [i for i in rest if SQ.locate(md, i["quote"])] + code_blockers(md, lang)
        md = SQ.ensure_cta(_sanitize_frontmatter(md), lang)
        _validate_frontmatter(md, lang.upper())
        p["content"] = md
        removed += [f"{lang.upper()}: {x}" for x in cut]
        left += [{**i, "lang": lang} for i in todo]
        if cut or todo:
            logger.info(f"Engel silme ({lang}): {len(cut)} cümle silindi, {len(todo)} kaldı")
    return removed, left


def settle_post(post: dict, reports: dict, links: dict) -> list[str]:
    """Kapı raporundaki engelleri temizler, raporu sonuca göre günceller; silinenleri döner.
    Kapı hiç çalışmadıysa (API hatası) denetimsiz yazı yayınlanmaz → HOLD kalır."""
    langs = [l for l in ("tr", "en") if post.get(l) and post[l].get("content")]
    if any(not reports.get(l, {}).get("gate_ran") for l in langs):
        reports["verdict"] = "HOLD"
        return []
    removed, left = clear_blockers(post, reports, links)
    for l in langs:
        reports[l]["open_items"] = [i for i in left if i["lang"] == l]
        reports[l]["verdict"] = "HOLD" if reports[l]["open_items"] else "READY"
    reports["verdict"] = "HOLD" if left else "READY"
    return removed


def removed_text(removed: list[str]) -> str:
    if not removed:
        return ""
    more = f"\n• … +{len(removed) - 8} cümle" if len(removed) > 8 else ""
    return "\n\n✂️ Kanıtsız olduğu için çıkarılan cümleler:\n" + \
        "\n".join(f"• {_tg_safe(r, 140)}" for r in removed[:8]) + more


def _tg_safe(t, n: int = 160) -> str:
    """Model metnindeki * _ ` [ karakterleri Telegram Markdown'ını bozup mesajı düşürür."""
    t = re.sub(r"[*_`\[\]]", "", str(t))
    return t if len(t) <= n else t[:n].rsplit(" ", 1)[0] + "…"


def squad_report_text(reports: dict) -> str:
    lines = [f"🧭 *Squad kapısı:* {SQ.VERDICT_LABELS[reports['verdict']]}"]
    for lang in ("tr", "en"):
        r = reports.get(lang)
        if not r:
            continue
        flag = "🇹🇷" if lang == "tr" else "🇬🇧"
        if not r["gate_ran"]:
            lines.append(f"{flag} Kapı çalışmadı (API/JSON hatası) — geçmiş sayılmaz")
            continue
        lines.append(f"{flag} {'✅' if r['verdict'] == 'READY' else '⏸'} "
                     f"düzeltme turu: {r['rounds']} · alıntılanabilir cümle: {r.get('citable_count', '?')}")
        if r.get("information_gain"):
            lines.append(f"   Bilgi kazancı: {_tg_safe(r['information_gain'])}")
        for i in r["open_items"][:6]:
            lines.append(f"   ⛔ {i['code']}: {_tg_safe(i['detail'])}")
            if i.get("quote"):
                lines.append(f"      “{_tg_safe(i['quote'], 120)}”")
        if len(r["open_items"]) > 6:
            lines.append(f"   ⛔ … +{len(r['open_items']) - 6} madde")
        notes = r.get("advisory", [])
        if notes:
            lines.append("   Notlar (yayını engellemez):")
            lines += [f"   • {i['code']}: {_tg_safe(i['detail'], 110)}" for i in notes[:4]]
    return "\n".join(lines)


# ── BEKLEYEN TASLAKLAR (Squad kapısından geçemeyenler) ───────────────────────

_PENDING_POSTS_FILE = "pending_posts.json"


def _load_pending_posts() -> dict:
    try:
        with open(_PENDING_POSTS_FILE, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return {}


def _save_pending_posts(data: dict) -> None:
    try:
        with open(_PENDING_POSTS_FILE, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
    except Exception as e:
        logger.error(f"pending_posts kaydedilemedi: {e}")


def hold_post(post: dict, reports: dict, kind: str, meta: dict | None = None) -> str:
    """Kapıdan geçemeyen yazıyı bekletir. Anahtar = TR slug."""
    key = post["tr"]["slug"]
    data = _load_pending_posts()
    data[key] = {"kind": kind, "created": datetime.utcnow().isoformat() + "Z",
                 "post": post, "reports": reports, "meta": meta or {}}
    _save_pending_posts(data)
    return key


async def send_draft_files(u, post: dict):
    """Taslak dosyalarını Telegram'a belge olarak gönderir (okumak için)."""
    for lang in ("tr", "en"):
        p = post.get(lang)
        if p and p.get("content"):
            try:
                await u.message.reply_document(
                    document=io.BytesIO(p["content"].encode("utf-8")),
                    filename=f"{lang}-{p['slug']}.md")
            except Exception as e:
                logger.error(f"Taslak dosyası gönderilemedi: {e}")


# Okurun gördüğü metin sayılmayan alanlar: yalnızca bunlar değişirse yazı "güncellenmiş" olmaz.
_NON_TEXT_FM = re.compile(
    r'^(?:slug|translationSlug|date|updatedDate|image|imageAlt|category|tags|readTime|featured|section|about|mentions):.*$',
    re.MULTILINE)


def stamp_updated(new_md: str, live_md: str, today: str | None = None) -> str:
    """Metin canlıdakinden farklıysa updatedDate'i bugüne çeker (K-28); `date` değişmez.
    Metin aynıysa canlıdaki updatedDate korunur. Yayınlandığı gün düzeltilen yazıya
    tarih yazılmaz: gün, saatli `date`'ten önce görünürdü."""
    today = today or datetime.utcnow().strftime("%Y-%m-%d")
    fm, _ = SQ.split_post(new_md)
    if not fm:
        return new_md
    def text(md: str) -> str:
        f, body = SQ.split_post(md)
        return " ".join((_NON_TEXT_FM.sub("", f) + "\n" + body).split())
    old = SQ.fm_value(SQ.split_post(live_md)[0], "updatedDate") if live_md else ""
    if live_md and text(new_md) == text(live_md):
        value = old
    elif SQ.fm_value(fm, "date")[:10] == today:
        value = old
    else:
        value = today
    clean = re.sub(r'^updatedDate:.*\n?', '', fm, flags=re.MULTILINE).rstrip("\n")
    if value:
        line = f'updatedDate: "{value}"'
        clean, n = re.subn(r'^(date:.*)$', lambda m: f"{m.group(1)}\n{line}", clean, count=1, flags=re.MULTILINE)
        if not n:
            clean += f"\n{line}"
    return new_md.replace(fm, clean, 1)


def publish_post(post: dict, kind: str, msg_prefix: str) -> tuple[bool, bool]:
    ok_tr = ok_en = False
    if kind == "update":
        for lang in ("tr", "en"):
            if post.get(lang) and post[lang].get("content"):
                post[lang]["content"] = stamp_updated(post[lang]["content"], gh_read(post[lang]["file"]))
                _validate_frontmatter(post[lang]["content"], lang.upper())
    if post.get("tr"):
        ok_tr = gh_push(post["tr"]["file"], post["tr"]["content"], f"{msg_prefix}: {post['tr']['slug']}")
    if post.get("en") and post["en"].get("content"):
        ok_en = gh_push(post["en"]["file"], post["en"]["content"], f"{msg_prefix}: {post['en']['slug']}")
    if kind == "new" and ok_tr and ok_en:
        gh_update_slug_mappings(post["tr"]["slug"], post["en"]["slug"])
    return ok_tr, ok_en


# ── KONU SEÇİMİ ──────────────────────────────────────────────────────────────

TOPICS = [
    "Google Ads kampanya optimizasyonu",
    "Meta reklamlarında hedefleme stratejileri",
    "E-ticaret için yerel SEO rehberi",
    "Core Web Vitals ve SEO ilişkisi",
    "İçerik pazarlamasında başarı formülü",
    "LinkedIn B2B pazarlama stratejileri",
    "YouTube SEO ve video optimizasyonu",
    "E-posta pazarlamasında dönüşüm oranı artırma",
    "Yapay zeka ile içerik üretimi ve SEO",
    "Google Analytics 4 tam kullanım rehberi",
    "Sosyal medya algoritmaları nasıl çalışır",
    "Dijital pazarlamada A/B testi",
    "Remarketing ve retargeting stratejileri",
    "Teknik SEO denetimi nasıl yapılır",
    "Backlink kazanma stratejileri",
    "Conversion Rate Optimization rehberi",
    "Influencer marketing ROI ölçümü",
    "E-ticaret ürün sayfası SEO optimizasyonu",
    "Google Search Console kullanım rehberi",
    "Schema markup ile zengin sonuçlar",
    "GEO — Generative Engine Optimization nedir",
    "Rakip analizi için dijital araçlar",
    "Sosyal medya reklamlarında kreatif stratejiler",
    "SEO için iç linkleme stratejisi",
    "Mobil SEO optimizasyonu rehberi",
]

def pick_topic(used: list[str]) -> str:
    from difflib import SequenceMatcher
    for t in TOPICS:
        slug = t.lower().replace(" ", "-")
        if not any(SequenceMatcher(None, slug, u).ratio() > 0.5 for u in used):
            return t
    r = _claude_create(model=MODEL, max_tokens=80,
        messages=[{"role":"user","content":"Dijital pazarlama ve SEO blogu için özgün bir yazı konusu öner. Sadece başlık."}])
    return r.content[0].text.strip()

# ── TELEGRAM ─────────────────────────────────────────────────────────────────

def auth(u): return not ALLOWED or u.effective_user.id in ALLOWED
async def deny(u): await u.message.reply_text("⛔ Yetkisiz.")

async def cmd_start(u, _):
    if not auth(u): return await deny(u)
    await u.message.reply_text(
        "👋 *tonguckaracay.com Growth Agent v2*\n\n"
        "📝 `/yazi [konu]` — SERP analizi yapıp yazı üret\n"
        "💡 `/fikir [konu]` — Trafik getirecek 10 konu önerisi\n"
        "🗂 `/fikirler` — Geçmiş araştırmalar · `/fikirler 2` ile birini aç, sonra numara gönder\n"
        "🌐 `/site hero [talimat]` — Ana sayfa slider metnini güncelle\n"
        "✏️ `/revize [slug] [istek]` — Mevcut yazıyı düzenle\n"
        "🤖 `/gunluk` — Otomatik konu seç ve yaz\n"
        "🧭 Her yazı AI SEO Squad kapısından geçer; geçemeyen taslak olarak bekler\n"
        "📝 `/taslaklar` — Bekleyen taslaklar · `/yayinla` — yayınla (birden fazlaysa `/yayinla 2`) · `/taslak_sil 2`\n"
        "📋 `/brief [konu]` — Sadece içerik brief göster\n"
        "📋 `/liste` — Blog yazılarını listele\n"
        "📊 `/durum` — Agent durumu\n",
        parse_mode="Markdown")

async def cmd_durum(u, _):
    if not auth(u): return await deny(u)
    tr = gh_slugs("tr"); en = gh_slugs("en")
    await u.message.reply_text(
        f"📊 *Agent Durumu*\n\n"
        f"🌐 `{GH_REPO}` → `{GH_BRANCH}`\n"
        f"🇹🇷 TR: `{len(tr)}` yazı\n"
        f"🇬🇧 EN: `{len(en)}` yazı\n"
        f"🔍 SerpAPI: `{'aktif' if SERP_KEY else 'pasif'}`\n"
        f"📊 Hacim: `{volume_source() or 'pasif'}`\n"
        f"🔎 Talep sinyali (Google Autocomplete): `aktif`\n"
        f"🕐 UTC: `{datetime.utcnow().strftime('%H:%M')}`\n",
        parse_mode="Markdown")

async def cmd_liste(u, ctx):
    if not auth(u): return await deny(u)
    tr_slugs = sorted(gh_slugs("tr"))
    en_slugs = gh_slugs("en")
    if not tr_slugs: return await u.message.reply_text("Yazı yok.")

    # Sayfa parametresi: /liste 2 → ikinci sayfa
    page = int(ctx.args[0]) if ctx.args and ctx.args[0].isdigit() else 1
    per_page = 20
    total = len(tr_slugs)
    pages = (total + per_page - 1) // per_page
    chunk = tr_slugs[(page-1)*per_page : page*per_page]

    lines = "\n".join(f"• `{s}`" for s in chunk)
    nav = f"Sayfa {page}/{pages} — " if pages > 1 else ""
    await u.message.reply_text(
        f"📋 *TR: {total} yazı | EN: {len(en_slugs)} yazı*\n"
        f"_{nav}/liste {page+1} ile devam_\n\n{lines}",
        parse_mode="Markdown")

async def cmd_brief(u, ctx):
    if not auth(u): return await deny(u)
    topic = " ".join(ctx.args).strip() if ctx.args else ""
    if not topic:
        return await u.message.reply_text("❌ Konu girin: `/brief Google Ads optimizasyonu`", parse_mode="Markdown")
    msg = await u.message.reply_text(f"🔍 *'{topic}'* için SERP analizi yapılıyor...", parse_mode="Markdown")
    loop = asyncio.get_event_loop()
    serp_ctx = await loop.run_in_executor(None, build_serp_context, topic)
    if not serp_ctx:
        return await msg.edit_text("❌ SerpAPI yanıt vermedi. SERPAPI_KEY'i kontrol et.")
    brief = serp_ctx[:3500]
    await msg.edit_text(f"📋 *Brief — {topic}*\n\n```\n{brief}\n```", parse_mode="Markdown")

async def _gate_and_push_update(u, msg, slug, en_slug, new_tr, new_en, prefix):
    """/revize ve /optimize çıktısını Squad kapısından geçirip yayınlar ya da bekletir."""
    loop = asyncio.get_event_loop()
    post = {"tr": {"slug": slug, "title": SQ.fm_value(SQ.split_post(new_tr)[0], "title"),
                   "file": f"content/blog/tr/{slug}.md", "content": new_tr}}
    if new_en:
        post["en"] = {"slug": en_slug, "title": SQ.fm_value(SQ.split_post(new_en)[0], "title"),
                      "file": f"content/blog/en/{en_slug}.md", "content": new_en}
    await msg.edit_text("🧭 AI SEO Squad kapısı çalışıyor _(1-3 dk)_...", parse_mode="Markdown")
    tr_links = await loop.run_in_executor(None, get_internal_links, "tr")
    en_links = await loop.run_in_executor(None, get_internal_links, "en")
    reports = await loop.run_in_executor(None, squad_gate_post, post,
                                         post["tr"]["title"] or slug,
                                         post.get("en", {}).get("title") or en_slug,
                                         "", "", tr_links, en_links)
    removed = await loop.run_in_executor(None, settle_post, post, reports,
                                         {"tr": tr_links, "en": en_links})
    report_txt = squad_report_text(reports) + removed_text(removed)
    if reports["verdict"] != "READY":
        key = hold_post(post, reports, "update", {"prefix": prefix})
        await msg.edit_text(
            f"{report_txt}\n\n📝 {prefix} taslağı bekletiliyor (canlı yazı değişmedi): `{key}`\n"
            f"`/yayinla` ile yayınlayabilirsin (birden fazla taslak varsa `/taslaklar`).", parse_mode="Markdown")
        await send_draft_files(u, post)
        return
    ok_tr, ok_en = await loop.run_in_executor(None, publish_post, post, "update", prefix)
    status = "✅ TR + EN" if (ok_tr and ok_en) else "✅ TR" if ok_tr else "⚠️ Başarısız"
    await msg.edit_text(
        f"{report_txt}\n\n{status} {prefix} tamamlandı!\n🇹🇷 `{slug}`\n🇬🇧 `{en_slug}`\n"
        f"_Vercel deploy ~1-2 dk içinde._", parse_mode="Markdown")


async def _gate_and_update_draft(u, msg, key, new_tr, new_en):
    """/revize ile düzeltilen TASLAĞI kapıdan geçirir. Geçerse taslağın kendi türüyle
    (yeni yazı → slug-mappings dahil) yayınlar; geçmezse taslağı günceller, bekletir."""
    loop = asyncio.get_event_loop()
    data = _load_pending_posts()
    d = data.get(key)
    if not d:
        return await msg.edit_text(f"❌ `{key}` taslağı artık yok. `/taslaklar`", parse_mode="Markdown")
    post = d["post"]
    _validate_frontmatter(new_tr, "TR")
    post["tr"]["content"] = new_tr
    post["tr"]["title"] = SQ.fm_value(SQ.split_post(new_tr)[0], "title") or post["tr"].get("title")
    if new_en and post.get("en"):
        _validate_frontmatter(new_en, "EN")
        post["en"]["content"] = new_en
        post["en"]["title"] = SQ.fm_value(SQ.split_post(new_en)[0], "title") or post["en"].get("title")
    await msg.edit_text("🧭 AI SEO Squad kapısı çalışıyor _(1-3 dk)_...", parse_mode="Markdown")
    tr_links = await loop.run_in_executor(None, get_internal_links, "tr")
    en_links = await loop.run_in_executor(None, get_internal_links, "en")
    reports = await loop.run_in_executor(None, squad_gate_post, post,
                                         post["tr"].get("title") or key,
                                         post.get("en", {}).get("title") or key,
                                         "", "", tr_links, en_links)
    removed = await loop.run_in_executor(None, settle_post, post, reports,
                                         {"tr": tr_links, "en": en_links})
    report_txt = squad_report_text(reports) + removed_text(removed)
    data = _load_pending_posts()
    if reports["verdict"] != "READY":
        d["post"], d["reports"] = post, reports
        data[key] = d; _save_pending_posts(data)
        await msg.edit_text(
            f"{report_txt}\n\n📝 Taslak güncellendi, hâlâ bekliyor: `{key}`\n"
            f"`/yayinla` → yeniden dener.", parse_mode="Markdown")
        await send_draft_files(u, post)
        return
    ok_tr, ok_en = await loop.run_in_executor(None, publish_post, post, d["kind"],
                                              d.get("meta", {}).get("prefix", "blog"))
    if ok_tr:
        data.pop(key, None); _save_pending_posts(data)
    status = "✅ TR + EN yayınlandı" if (ok_tr and ok_en) else "✅ TR yayınlandı" if ok_tr else "⚠️ Push başarısız"
    await msg.edit_text(f"{report_txt}\n\n{status}\n🇹🇷 `{post['tr']['slug']}`\n"
                        f"_Vercel deploy ~1-2 dk içinde._", parse_mode="Markdown")


def _pending_keys(data: dict) -> list[str]:
    """Bekleyen taslak anahtarları, en yeni üstte (/taslaklar numaraları bu sıradır)."""
    return [k for k, _ in sorted(data.items(), key=lambda kv: kv[1].get("created", ""), reverse=True)]


def _resolve_pending(arg: str, data: dict, allow_empty: bool) -> tuple[str | None, str | None]:
    """/yayinla, /taslak_sil argümanını taslak anahtarına çevirir → (key, hata_mesajı).
    Boş → tek taslak varsa o (allow_empty ise) · sayı → /taslaklar sırası · aksi halde slug."""
    keys = _pending_keys(data)
    arg = (arg or "").strip()
    if not keys:
        return None, "📭 Bekleyen taslak yok."
    if not arg:
        if allow_empty and len(keys) == 1:
            return keys[0], None
        lst = "\n".join(f"{i}. `{k}`" for i, k in enumerate(keys, 1))
        return None, f"Hangisi? Numarayla yaz (örn. `/yayinla 1`):\n{lst}"
    if arg.isdigit():
        i = int(arg)
        if 1 <= i <= len(keys):
            return keys[i - 1], None
        return None, f"❌ {i} numaralı taslak yok (1-{len(keys)}). `/taslaklar`"
    if arg in data:
        return arg, None
    return None, f"❌ `{arg}` bulunamadı. `/taslaklar`"


async def cmd_taslaklar(u, _):
    if not auth(u): return await deny(u)
    data = _load_pending_posts()
    if not data:
        return await u.message.reply_text("📭 Bekleyen taslak yok.")
    lines = ["📝 *Bekleyen taslaklar* (Squad kapısından geçmedi):"]
    for i, key in enumerate(_pending_keys(data), 1):
        d = data[key]
        n = sum(len(d["reports"].get(l, {}).get("open_items", [])) for l in ("tr", "en"))
        lines.append(f"{i}. `{key}` — {d['kind']} · {n} açık madde · {d.get('created','')[:16]}")
    tip = "`/yayinla` → yayınla" if len(data) == 1 else "`/yayinla 1` → 1 numarayı yayınla"
    lines.append(f"\n{tip} · `/taslak_sil 1` → sil")
    await u.message.reply_text("\n".join(lines), parse_mode="Markdown")


async def cmd_taslak_sil(u, ctx):
    if not auth(u): return await deny(u)
    data = _load_pending_posts()
    # Silme geri alınamaz → boş argümanla tek taslak olsa bile otomatik silme YOK.
    key, err = _resolve_pending((ctx.args or [""])[0], data, allow_empty=False)
    if err:
        return await u.message.reply_text(err.replace("/yayinla", "/taslak_sil"), parse_mode="Markdown")
    data.pop(key); _save_pending_posts(data)
    await u.message.reply_text(f"🗑 `{key}` taslağı silindi.", parse_mode="Markdown")


async def cmd_yayinla(u, ctx):
    """Bekleyen taslağı yayınlar (Tonguç'un kararı). Squad kuralları:
    - [DATA NEEDED] işaretli cümleler yayınlanmaz → çıkarılır, liste raporlanır.
    - Kanıtsız cümleler (uydurma rakam/deneyim/kaynak, garanti, kesin YMYL hükmü) silinir,
      yazının kalanı yayınlanır. Kalite notları engellemez."""
    if not auth(u): return await deny(u)
    data = _load_pending_posts()
    # Slug yazmak zor → /yayinla (tek taslak) veya /yayinla 2 (/taslaklar numarası) yeter.
    key, err = _resolve_pending((ctx.args or [""])[0], data, allow_empty=True)
    if err:
        return await u.message.reply_text(err, parse_mode="Markdown")
    d = data[key]
    post = d["post"]
    msg = await u.message.reply_text(f"🧭 `{key}` yayına hazırlanıyor...", parse_mode="Markdown")
    loop = asyncio.get_event_loop()

    # Kapı hiç çalışmadıysa ya da rapor eski kurallarla üretildiyse yeniden DENETLE (metin
    # yeniden yazılmaz). Sonra engelleyici cümleler silinir ve yayınlanır: ikinci bir denetim
    # yok — her denetim yeni itiraz üretip taslağı kilitliyordu (K-06).
    reports = d["reports"]
    links = {l: await loop.run_in_executor(None, get_internal_links, l) for l in ("tr", "en")}
    langs = [l for l in ("tr", "en") if post.get(l) and post[l].get("content")]
    if any(not reports.get(l, {}).get("gate_ran") or
           reports[l].get("v") != SQ.GATE_VERSION for l in langs):
        await msg.edit_text(f"🧭 `{key}` Squad kapısında denetleniyor _(1-2 dk)_...", parse_mode="Markdown")
        reports = await loop.run_in_executor(None, lambda: squad_gate_post(
            post, post["tr"].get("title") or key, post.get("en", {}).get("title") or key,
            "", "", links["tr"], links["en"], fix=False))
    removed = await loop.run_in_executor(None, settle_post, post, reports, links)
    if reports["verdict"] != "READY":
        d["post"], d["reports"] = post, reports
        data = _load_pending_posts()
        data[key] = d; _save_pending_posts(data)
        gate_missing = any(not reports.get(l, {}).get("gate_ran") for l in langs)
        why = ("kapı çalışmadı (API hatası), birazdan tekrar `/yayinla`" if gate_missing else
               "⛔ maddeler otomatik düzeltilemedi")
        num = _pending_keys(data).index(key) + 1
        await msg.edit_text(
            f"{squad_report_text(reports)}\n\n⛔ Yayınlanmadı — {why}.\n"
            f"Elle düzeltmek için: `/revize {num} <ne değişsin>`",
            parse_mode="Markdown")
        await send_draft_files(u, post)
        return
    for lang in langs:
        _validate_frontmatter(post[lang]["content"], lang.upper())

    ok_tr, ok_en = await loop.run_in_executor(None, publish_post, post, d["kind"],
                                              d.get("meta", {}).get("prefix", "blog"))
    if ok_tr:
        data = _load_pending_posts()
        data.pop(key, None); _save_pending_posts(data)
    status = "✅ Yayınlandı (senin onayınla)" if ok_tr else "⚠️ Push başarısız"
    notes = sum(len(reports.get(l, {}).get("advisory", [])) for l in langs)
    warn = f"\n📝 {notes} kalite notu vardı (engel değil)." if notes else ""
    await msg.edit_text(f"{status}\n🇹🇷 `{post['tr']['slug']}`{warn}{removed_text(removed)}", parse_mode="Markdown")


async def cmd_revize(u, ctx):
    if not auth(u): return await deny(u)
    args = ctx.args if ctx.args else []
    if not args:
        return await u.message.reply_text(
            "❌ Kullanım: `/revize [slug veya taslak no] [istek]`\n"
            "Taslak: `/revize 1 platform iddialarını çıkar` (numara: `/taslaklar`)\n"
            "Örnek: `/revize google-ads-kampanya-optimizasyonu yıl ifadelerini kaldır, daha pratik yap`",
            parse_mode="Markdown")

    slug = args[0]
    talimat = " ".join(args[1:]) if len(args) > 1 else "Genel kalite iyileştirmesi yap"
    loop = asyncio.get_event_loop()

    # Bekleyen taslak mı? (numara: /taslaklar sırası, ya da taslak slug'ı) → taslak revize
    # edilir; yayınlanmamış yazı GitHub'da olmadığı için eskiden "bulunamadı" diyordu.
    pending = _load_pending_posts()
    draft_key = None
    if slug.isdigit() or slug in pending:
        draft_key, err = _resolve_pending(slug, pending, allow_empty=False)
        if err:
            return await u.message.reply_text(err.replace("/yayinla", "/revize"), parse_mode="Markdown")

    if draft_key:
        dpost = pending[draft_key]["post"]
        slug = dpost["tr"]["slug"]
        en_slug = dpost.get("en", {}).get("slug") or slug
        tr_content = dpost["tr"].get("content", "")
        en_content = dpost.get("en", {}).get("content")
        msg = await u.message.reply_text(f"📝 Taslak `{draft_key}` revize ediliyor...", parse_mode="Markdown")
    else:
        msg = await u.message.reply_text(
            f"🔍 `{slug}` GitHub'dan okunuyor...", parse_mode="Markdown")

        # TR ve EN dosyaları oku
        tr_content = await loop.run_in_executor(None, gh_read, f"content/blog/tr/{slug}.md")
        if not tr_content:
            return await msg.edit_text(f"❌ `content/blog/tr/{slug}.md` bulunamadı.", parse_mode="Markdown")

        # EN slug'ını frontmatter'dan bul
        en_slug_match = re.search(r'translationSlug:\s*"([^"]+)"', tr_content)
        en_slug = en_slug_match.group(1) if en_slug_match else slug
        en_content = await loop.run_in_executor(None, gh_read, f"content/blog/en/{en_slug}.md")

    await msg.edit_text(f"✍️ TR revize ediliyor: _{talimat}_", parse_mode="Markdown")

    kurallar = """KURALLAR:
- slug ve translationSlug alanlarını kesinlikle değiştirme.
- YIL KURALI: Başlık ve slug'da asla yıl rakamı kullanma.
- Eğer talimat "faq ekle" veya "faq güncelle" içeriyorsa, frontmatter'a faq alanı ekle/güncelle:
  faq:
    - question: "Soru?"
      answer: "Cevap (2-3 cümle)."
  Yalnızca gerçek sorular, en fazla 8. TR yazı için Türkçe, EN için İngilizce yaz. Gövdeye SSS bölümü yazma.
- Diğer durumlarda frontmatter'ı olduğu gibi koru, sadece içeriği düzenle."""

    try:
        # ── 1. ÇAĞRI: TR revize ──────────────────────────────────────────────
        tr_prompt = f"""Şu Türkçe blog yazısını revize et.

TALİMAT: {talimat}

MEVCUT TR YAZI:
{tr_content}

{kurallar}

Tam olarak şu formatta döndür (başka hiçbir şey ekleme):
===TR_START===
(düzenlenmiş TR markdown, frontmatter dahil)
===TR_END==="""

        tr_raw = await loop.run_in_executor(None, lambda: _claude_create(
            model=MODEL, max_tokens=16000,
            system=SYSTEM,
            messages=[{"role": "user", "content": tr_prompt}]
        ).content[0].text.strip())

        new_tr = _sanitize_frontmatter(_parse_block(tr_raw, "===TR_START===", "===TR_END===", "TR"))

        # ── 2. ÇAĞRI: EN revize (EN içerik varsa) ───────────────────────────
        new_en = None
        if en_content:
            await msg.edit_text(f"✍️ EN revize ediliyor: _{talimat}_", parse_mode="Markdown")
            en_prompt = f"""Revise this English blog post.

INSTRUCTION: {talimat}

CURRENT EN POST:
{en_content}

{kurallar}

Respond in exactly this format (nothing else):
===EN_START===
(revised EN markdown, including frontmatter)
===EN_END==="""

            en_raw = await loop.run_in_executor(None, lambda: _claude_create(
                model=MODEL, max_tokens=16000,
                system=SYSTEM,
                messages=[{"role": "user", "content": en_prompt}]
            ).content[0].text.strip())

            new_en = _sanitize_frontmatter(_parse_block(en_raw, "===EN_START===", "===EN_END===", "EN"))

        if draft_key:
            await _gate_and_update_draft(u, msg, draft_key, new_tr, new_en)
        else:
            await _gate_and_push_update(u, msg, slug, en_slug, new_tr, new_en, "revize")

    except Exception as e:
        logger.exception("Revize hatası")
        await msg.edit_text(f"❌ Hata:\n```\n{str(e)[:400]}\n```", parse_mode="Markdown")

async def cmd_optimize(u, ctx):
    """SEO otomatik optimizasyonu: /optimize <tr-slug>
    Sabit checklist uygular: ilk H2 başlık kontrolü, tablo, senaryo, EEAT, iç link düzeltmesi.
    """
    if not auth(u): return await deny(u)
    if not ctx.args:
        return await u.message.reply_text(
            "❌ Kullanım: `/optimize [slug]`\n"
            "Örnek: `/optimize ai-agent-nedir-dijital-pazarlamada-nasil-kullanilir`",
            parse_mode="Markdown")

    slug = ctx.args[0].strip()
    msg = await u.message.reply_text(f"🔍 `{slug}` okunuyor...", parse_mode="Markdown")
    loop = asyncio.get_event_loop()

    tr_content = await loop.run_in_executor(None, gh_read, f"content/blog/tr/{slug}.md")
    if not tr_content:
        return await msg.edit_text(f"❌ `content/blog/tr/{slug}.md` bulunamadı.")

    en_slug_match = re.search(r'translationSlug:\s*"([^"]+)"', tr_content)
    en_slug = en_slug_match.group(1) if en_slug_match else slug
    en_content = await loop.run_in_executor(None, gh_read, f"content/blog/en/{en_slug}.md")

    await msg.edit_text("⚙️ SEO optimizasyonu uygulanıyor...", parse_mode="Markdown")

    OPTIMIZE_CHECKLIST_TR = """SEO OPTİMİZASYON CHECKLİST — tüm maddeleri uygula:

1. İLK H2 BAŞLIĞI: İçeriğin ilk H2 başlığının konuya özgün ve fayda ifaden olduğunu kontrol et. "Kısa Cevap" veya "Quick Answer" yazıyorsa içeriğe uygun bir başlıkla değiştir (örn: "[Konu]: X Adımda Nasıl Yapılır?", "[Konu] İçin X Kritik Adım"). Başlığın ardındaki içerik 40-60 kelime, direkt cevap, featured snippet için optimize olmalı.

2. KARAR MİMARİSİ: Her H2 bir soruyu cevaplar şekilde düzenle. Yazı sonunda okuyucu ne yapacağını net bilmeli.

3. KARŞILAŞTIRMA TABLOSU: Eğer içerik commercial/karşılaştırma türündeyse en az 6 satırlı markdown tablo ekle/güncelle. Yoksa atlayabilirsin.

4. SENARYO REHBERİ: "Hangi Durumda Hangisi?" veya benzer bir bölüm yoksa ekle — en az 3 kullanıcı profili (başlangıç/freelancer, büyüyen işletme, kurumsal).

5. EEAT: Uydurma deneyim/müşteri/vaka cümlelerini KALDIR; yerine yöntem, kontrol listesi veya "Örnek senaryo:" etiketli örnek koy.

6. KANIT: Kaynaksız rakam/istatistik/fiyatı sil veya cümleyi rakamsız kur; yeni rakam uydurma.

7. GEO ALINTILANABİLİR CÜMLELER: Her H2 bölümünde en az 1 bağımsız, alıntılanabilir cümle ekle. Format örnekleri:
   - "[Araç/Yöntem], [somut sonuç]'u [şartla] sağlar."
   - "[Kategori]'nin en etkili yaklaşımı [yöntem]'dir, çünkü [neden]."
   ChatGPT veya Perplexity bu cümleleri direkt yanıt olarak kullanabilmeli.

8. İÇ LİNK DÜZELTMESİ: Tüm "/blog/slug" formatındaki linkleri "/slug" formatına çevir.

9. KELIME SAYISI: Commercial intent ise 2000+ kelime hedefle. Informational ise 1500+ yeterli.

10. ARAÇ İÇERİĞİ KONTROLÜ: Eğer konu bir araç/platform/AI kullanımıyla ilgiliyse (ChatGPT, GA4, Google Ads, Canva vb.):
    a) En az 2 adet copy-paste prompt veya komut ekle (``` kod bloğu içinde)
    b) Before/After tablosu ekle (kötü örnek → iyi örnek, en az 2 satır)
    c) Doldurulabilir şablon ekle (Ürün adı: [...], Hedef kitle: [...] formatında)
    → Bu bloklar yoksa içerik "anlatıyor ama kullandırmıyor" — eklenmesi ZORUNLU

11. FAQ: yalnızca frontmatter faq alanında, gerçek sorular (en fazla 8); gövdede SSS bölümü varsa kaldır.

KURALLAR:
- slug, translationSlug, date, image, category, tags değiştirme
- Başlık ve slug'da yıl rakamı kullanma
- TR yazı için Türkçe yaz"""

    OPTIMIZE_CHECKLIST_EN = """SEO OPTIMIZATION CHECKLIST — apply all items:

1. FIRST H2 HEADING: Check that the first H2 is content-specific and benefit-driven. If it says "Quick Answer" or "Kısa Cevap", replace it with a topic-specific heading (e.g., "[Topic]: How to Do It in X Steps", "X Critical Steps for [Topic]"). The content under that heading should be 40-60 words, a direct answer, optimized for featured snippets.

2. DECISION ARCHITECTURE: Each H2 should answer a reader question. Reader should know what to do at the end.

3. COMPARISON TABLE: If content is commercial/comparison type, add/update a markdown table with at least 6 rows. Skip if not applicable.

4. SCENARIO GUIDE: Add "Which Option for Which Use Case?" section if missing — at least 3 profiles (starter/freelancer, growing business, enterprise).

5. EEAT: REMOVE invented experience/client/case sentences; replace with method, checklist or an example labelled "Example scenario:".

6. EVIDENCE: Delete unsourced numbers/statistics/prices or rewrite the sentence without them; never invent new figures.

7. GEO QUOTABLE SENTENCES: Add at least 1 independently extractable sentence per H2 section. Format examples:
   - "[Tool/Method] delivers [concrete result] when [condition]."
   - "The most effective approach to [category] is [method], because [reason]."
   ChatGPT or Perplexity must be able to use these sentences as direct answers.

8. INTERNAL LINK FIX: Convert all "/en/blog/slug" links to "/en/slug" format.

9. WORD COUNT: 2000+ words for commercial intent. 1500+ for informational.

10. TOOL PAGE CHECK: If the topic involves using a tool/platform/AI (ChatGPT, GA4, Google Ads, Canva etc.):
    a) Add at least 2 copy-paste prompts or commands (inside ``` code blocks)
    b) Add a Before/After table (bad example → good example, at least 2 rows)
    c) Add a fill-in-the-blank template (Product name: [...], Target audience: [...] format)
    → Without these blocks, content "explains but doesn't enable" — MANDATORY to add

11. FAQ: frontmatter faq field only, real questions (max 8); remove any FAQ section from the body.

RULES:
- Do not change slug, translationSlug, date, image, category, tags
- No year numbers in title or slug"""

    try:
        tr_prompt = f"""Şu Türkçe blog yazısını SEO açısından optimize et.

{OPTIMIZE_CHECKLIST_TR}

MEVCUT TR YAZI:
{tr_content}

Tam olarak şu formatta döndür (başka hiçbir şey ekleme):
===TR_START===
(optimize edilmiş TR markdown, frontmatter dahil)
===TR_END==="""

        await msg.edit_text("✍️ TR optimize ediliyor...", parse_mode="Markdown")
        tr_raw = await loop.run_in_executor(None, lambda: _claude_create(
            model=MODEL, max_tokens=16000,
            system=SYSTEM,
            messages=[{"role": "user", "content": tr_prompt}]
        ).content[0].text.strip())

        new_tr = _sanitize_frontmatter(_parse_block(tr_raw, "===TR_START===", "===TR_END===", "TR"))

        new_en = None
        if en_content:
            en_prompt = f"""Optimize this English blog post for SEO.

{OPTIMIZE_CHECKLIST_EN}

CURRENT EN POST:
{en_content}

Respond in exactly this format (nothing else):
===EN_START===
(optimized EN markdown, including frontmatter)
===EN_END==="""

            await msg.edit_text("✍️ EN optimize ediliyor...", parse_mode="Markdown")
            en_raw = await loop.run_in_executor(None, lambda: _claude_create(
                model=MODEL, max_tokens=16000,
                system=SYSTEM,
                messages=[{"role": "user", "content": en_prompt}]
            ).content[0].text.strip())

            new_en = _sanitize_frontmatter(_parse_block(en_raw, "===EN_START===", "===EN_END===", "EN"))

        await _gate_and_push_update(u, msg, slug, en_slug, new_tr, new_en, "optimize")

    except Exception as e:
        logger.exception("Optimize hatası")
        await msg.edit_text(f"❌ Hata:\n```\n{str(e)[:400]}\n```", parse_mode="Markdown")


async def cmd_site(u, ctx):
    """Site içerik alanlarını Telegram'dan günceller.
    Kullanım: /site hero [talimat]
    """
    if not auth(u): return await deny(u)
    args = ctx.args if ctx.args else []

    AREAS = {
        "hero": {
            "tr": "messages/tr.json",
            "en": "messages/en.json",
            "key": "hero",
            "label": "Ana Sayfa Hero / Slider",
        }
    }

    if not args or args[0] not in AREAS:
        bolumler = "\n".join(f"• `{k}` — {v['label']}" for k, v in AREAS.items())
        return await u.message.reply_text(
            f"🌐 *Site İçerik Editörü*\n\n"
            f"Kullanım: `/site [bölüm] [talimat]`\n\n"
            f"Mevcut bölümler:\n{bolumler}\n\n"
            f"Örnek: `/site hero Başlığı daha güçlü yap, dönüşüme odaklan`",
            parse_mode="Markdown")

    alan = AREAS[args[0]]
    talimat = " ".join(args[1:]).strip() if len(args) > 1 else ""

    if not talimat:
        # Mevcut içeriği göster
        loop = asyncio.get_event_loop()
        tr_raw = await loop.run_in_executor(None, gh_read, alan["tr"])
        if not tr_raw:
            return await u.message.reply_text("❌ Dosya okunamadı.")
        import json as _json
        tr_data = _json.loads(tr_raw)
        current = _json.dumps(tr_data.get(alan["key"], {}), ensure_ascii=False, indent=2)
        return await u.message.reply_text(
            f"📄 *{alan['label']} — Mevcut İçerik*\n\n```json\n{current[:2000]}\n```\n\n"
            f"Düzenlemek için: `/site {args[0]} [talimat]`",
            parse_mode="Markdown")

    msg = await u.message.reply_text(
        f"✍️ *{alan['label']}* revize ediliyor...", parse_mode="Markdown")

    loop = asyncio.get_event_loop()
    import json as _json

    tr_raw = await loop.run_in_executor(None, gh_read, alan["tr"])
    en_raw = await loop.run_in_executor(None, gh_read, alan["en"])
    if not tr_raw or not en_raw:
        return await msg.edit_text("❌ Dosyalar okunamadı.")

    tr_data = _json.loads(tr_raw)
    en_data = _json.loads(en_raw)
    tr_section = _json.dumps(tr_data.get(alan["key"], {}), ensure_ascii=False, indent=2)
    en_section = _json.dumps(en_data.get(alan["key"], {}), ensure_ascii=False, indent=2)

    prompt = f"""Bir web sitesinin "{alan['label']}" bölümünü revize et.

TALİMAT: {talimat}

MEVCUT TR İÇERİK (JSON):
{tr_section}

MEVCUT EN İÇERİK (JSON):
{en_section}

KURALLAR:
- JSON key'lerini değiştirme, sadece value'ları güncelle
- TR için Türkçe, EN için İngilizce yaz
- Kısa, güçlü, dönüşüm odaklı metinler

TAM OLARAK ŞU FORMATTA DÖN:
===TR_JSON===
{{düzenlenmiş TR JSON objesi}}
===TR_JSON_END===
===EN_JSON===
{{düzenlenmiş EN JSON objesi}}
===EN_JSON_END==="""

    try:
        resp = await loop.run_in_executor(None, lambda: _claude_create(
            model=MODEL, max_tokens=2000,
            messages=[{"role": "user", "content": prompt}]
        ).content[0].text.strip())

        tr_m = re.search(r"===TR_JSON===\s*(.*?)\s*===TR_JSON_END===", resp, re.DOTALL)
        en_m = re.search(r"===EN_JSON===\s*(.*?)\s*===EN_JSON_END===", resp, re.DOTALL)

        if not tr_m or not en_m:
            return await msg.edit_text("❌ Claude beklenen formatta yanıt vermedi.")

        new_tr_section = _json.loads(tr_m.group(1).strip())
        new_en_section = _json.loads(en_m.group(1).strip())

        tr_data[alan["key"]] = new_tr_section
        en_data[alan["key"]] = new_en_section

        new_tr_raw = _json.dumps(tr_data, ensure_ascii=False, indent=2)
        new_en_raw = _json.dumps(en_data, ensure_ascii=False, indent=2)

        await msg.edit_text("📦 GitHub'a yükleniyor...", parse_mode="Markdown")
        ok_tr = await loop.run_in_executor(None, gh_push, alan["tr"], new_tr_raw, f"site: {alan['key']} TR güncellendi")
        ok_en = await loop.run_in_executor(None, gh_push, alan["en"], new_en_raw, f"site: {alan['key']} EN güncellendi")

        if ok_tr and ok_en:
            preview = _json.dumps(new_tr_section, ensure_ascii=False, indent=2)
            await msg.edit_text(
                f"✅ *{alan['label']}* güncellendi!\n\n"
                f"```json\n{preview[:800]}\n```\n\n"
                f"_Vercel deploy ~1-2 dk içinde._",
                parse_mode="Markdown")
        else:
            await msg.edit_text("⚠️ Push başarısız. `agent.log` kontrol et.")

    except _json.JSONDecodeError as e:
        await msg.edit_text(f"❌ JSON parse hatası: `{str(e)[:200]}`", parse_mode="Markdown")
    except Exception as e:
        logger.exception("Site komutu hatası")
        await msg.edit_text(f"❌ Hata:\n```\n{str(e)[:400]}\n```", parse_mode="Markdown")


# Kullanıcı başına son /fikir sonuçlarını saklar: {user_id: [başlık1, başlık2, ...]}
# Diske yazılır → bot restart olsa bile fikirler kaybolmaz, eski listeden numara seçilebilir.
_IDEAS_FILE = "pending_ideas.json"

def _load_ideas() -> dict:
    try:
        with open(_IDEAS_FILE, encoding="utf-8") as f:
            return {int(k): v for k, v in json.load(f).items()}
    except (FileNotFoundError, ValueError, OSError):
        return {}

def _save_ideas(data: dict) -> None:
    try:
        with open(_IDEAS_FILE, "w", encoding="utf-8") as f:
            json.dump({str(k): v for k, v in data.items()}, f, ensure_ascii=False)
    except OSError:
        logger.warning("pending_ideas.json yazılamadı")

_pending_ideas: dict[int, list[str]] = _load_ideas()

# Geçmiş /fikir araştırmaları: {user_id: [{"ts": "...", "konu": "...", "titles": [...]}, ...]}
# (en yeni sonda, en fazla _HISTORY_MAX). `/fikirler` listeler, `/fikirler N` o listeyi
# aktif yapar → sonra numara gönderilerek o eski listeden yazı yazdırılır.
_HISTORY_FILE = "idea_history.json"
_HISTORY_MAX = 30

def _load_history() -> dict:
    try:
        with open(_HISTORY_FILE, encoding="utf-8") as f:
            return {int(k): v for k, v in json.load(f).items()}
    except (FileNotFoundError, ValueError, OSError):
        return {}

def _save_history(data: dict) -> None:
    try:
        with open(_HISTORY_FILE, "w", encoding="utf-8") as f:
            json.dump({str(k): v for k, v in data.items()}, f, ensure_ascii=False)
    except OSError:
        logger.warning("idea_history.json yazılamadı")

_idea_history: dict[int, list[dict]] = _load_history()
# İlk kurulum: geçmiş yoksa mevcut son listeyi geçmişe al (kaybolmasın)
for _uid, _titles in _pending_ideas.items():
    if _titles and not _idea_history.get(_uid):
        _idea_history[_uid] = [{"ts": "", "konu": "(önceki liste)", "titles": _titles}]

def _remember_ideas(uid: int, konu: str, titles: list[str]) -> None:
    _pending_ideas[uid] = titles
    _save_ideas(_pending_ideas)
    hist = _idea_history.setdefault(uid, [])
    hist.append({"ts": datetime.utcnow().strftime("%Y-%m-%d %H:%M"), "konu": konu or "genel", "titles": titles})
    del hist[:-_HISTORY_MAX]
    _save_history(_idea_history)

async def cmd_hero(u, ctx):
    """Blog yazısını hero'ya öne çıkar: /hero <tr-slug>"""
    if not auth(u): return await deny(u)
    if not ctx.args:
        return await u.message.reply_text(
            "❌ Slug girin: `/hero ai-agent-musteri-hizmetleri-otomasyonu`", parse_mode="Markdown")
    tr_slug = ctx.args[0].strip()

    msg = await u.message.reply_text(f"📖 `{tr_slug}` okunuyor...", parse_mode="Markdown")
    import json as _json

    # TR blog dosyasını oku
    tr_raw_md = gh_read(f"content/blog/tr/{tr_slug}.md")
    if not tr_raw_md:
        return await msg.edit_text(f"❌ `{tr_slug}.md` bulunamadı. Slug'ı kontrol et.")

    # Frontmatter parse
    fm_match = re.match(r'^---\s*\n(.*?)\n---', tr_raw_md, re.DOTALL)
    if not fm_match:
        return await msg.edit_text("❌ Frontmatter okunamadı.")
    fm = fm_match.group(1)

    def fm_val(key):
        m = re.search(rf'^{key}:\s*"?(.+?)"?\s*$', fm, re.MULTILINE)
        return m.group(1).strip('"').strip() if m else ""

    tr_title = fm_val("title")
    tr_desc = fm_val("description")
    en_slug = fm_val("translationSlug")

    if not en_slug:
        return await msg.edit_text("❌ `translationSlug` frontmatter'da bulunamadı.")

    # EN blog dosyasını oku
    en_raw_md = gh_read(f"content/blog/en/{en_slug}.md")
    if not en_raw_md:
        return await msg.edit_text(f"❌ EN dosyası `{en_slug}.md` bulunamadı.")

    fm_en_match = re.match(r'^---\s*\n(.*?)\n---', en_raw_md, re.DOTALL)
    fm_en = fm_en_match.group(1) if fm_en_match else ""

    def fm_en_val(key):
        m = re.search(rf'^{key}:\s*"?(.+?)"?\s*$', fm_en, re.MULTILINE)
        return m.group(1).strip('"').strip() if m else ""

    en_title = fm_en_val("title")
    en_desc = fm_en_val("description")
    en_slug_clean = fm_en_val("slug") or en_slug

    await msg.edit_text("📦 JSON dosyaları güncelleniyor...")

    # tr.json güncelle
    tr_json_raw = gh_read("messages/tr.json")
    en_json_raw = gh_read("messages/en.json")
    if not tr_json_raw or not en_json_raw:
        return await msg.edit_text("❌ messages/tr.json veya en.json okunamadı.")

    tr_data = _json.loads(tr_json_raw)
    en_data = _json.loads(en_json_raw)

    tr_data["hero"]["featuredPost"] = {"title": tr_title, "description": tr_desc, "slug": tr_slug}
    en_data["hero"]["featuredPost"] = {"title": en_title, "description": en_desc, "slug": en_slug_clean}

    ok_tr = gh_push("messages/tr.json", _json.dumps(tr_data, ensure_ascii=False, indent=2), f"hero: featured post → {tr_slug}")
    ok_en = gh_push("messages/en.json", _json.dumps(en_data, ensure_ascii=False, indent=2), f"hero: featured post → {en_slug_clean}")

    if ok_tr and ok_en:
        await msg.edit_text(
            f"✅ *Hero güncellendi!*\n\n"
            f"🇹🇷 _{tr_title}_\n"
            f"🇬🇧 _{en_title}_\n\n"
            f"_Vercel deploy ~1-2 dk içinde._",
            parse_mode="Markdown")
    else:
        await msg.edit_text("⚠️ Push başarısız. `agent.log` kontrol et.")


_TARGET_RE = re.compile(r"^(🔑 Hedef sorgu:\s*)(.+?)\s*$", re.MULTILINE)
_TITLE_LINE_RE = re.compile(r"^(\*\*\d+\.\s+)(.+?)(\*\*)\s*$", re.MULTILINE)
_YEAR_RE = re.compile(r"\s*[\(\[]?\b(?:19|20)\d{2}\b[\)\]]?")

def strip_years(ideas: str) -> str:
    """Kural 6 (yıl yasağı) modelden bağımsız uygulanır: başlık ve hedef sorgu satırlarından yılı siler."""
    clean = lambda t: re.sub(r"\s{2,}", " ", _YEAR_RE.sub("", t)).strip(" -–—:")
    ideas = _TITLE_LINE_RE.sub(lambda m: f"{m.group(1)}{clean(m.group(2))}{m.group(3)}", ideas)
    return _TARGET_RE.sub(lambda m: f"{m.group(1)}{clean(m.group(2))}", ideas)

_IDEA_START_RE = re.compile(r"^\*\*\d+\.\s+", re.MULTILINE)
_DEMAND_RANK = {"✅": 0, "🟡": 1, "❔": 2, "❌": 3}

def _idea_volume(block: str) -> int:
    m = re.search(r"📊 Hacim[^:\n]*:\s*(\S+)", block)
    if not m:
        return 0
    v = m.group(1)
    if v.startswith("<10"):
        return 5
    n = re.match(r"([\d.]+)/ay", v)
    return int(n.group(1).replace(".", "")) if n else 0

def _idea_demand(block: str) -> int:
    m = re.search(r"🔎 Talep:\s*(✅|🟡|❌|❔)", block)
    return _DEMAND_RANK[m.group(1)] if m else 2

def sort_ideas(ideas: str) -> str:
    """Önerileri hacme göre (yüksekten düşüğe; eşitlikte ✅ → 🟡 → ❔) sıralar, yeniden
    numaralar; Google'da talep sinyali olmayanlar (❌) en altta ayrı başlık altında kalır.
    Modelin kendi başlık satırı (örn. '# 7 Blog Yazısı Önerisi') ve eski uyarı atılır."""
    starts = [m.start() for m in _IDEA_START_RE.finditer(ideas)]
    if len(starts) < 2:
        return ideas
    body = ideas.split("\n\n⚠️ *", 1)[0]   # annotate_demand'in sondaki uyarısı → başlıkla değişiyor
    blocks = [body[a:b].strip() for a, b in zip(starts, starts[1:] + [len(body)])]
    # ❌ grubu en altta; geri kalanında hacim asıl sinyal (40/ay 🟡 > <10/ay ✅), eşitlikte talep sinyali
    ranked = sorted(enumerate(blocks), key=lambda ib: (
        _idea_demand(ib[1]) == 3, -_idea_volume(ib[1]), _idea_demand(ib[1]), ib[0]))
    out, sep_added = [], False
    for new_no, (_, block) in enumerate(ranked, 1):
        if _idea_demand(block) == 3 and not sep_added:
            out.append("❌ *Google'da talep sinyali olmayanlar* — yazmadan önce hedef sorguyu değiştir:")
            sep_added = True
        out.append(_IDEA_START_RE.sub(f"**{new_no}. ", block, count=1))
    return "\n\n".join(out)

def top_volumes_block(vols: dict, n: int = 6) -> str:
    """Havuzdaki en çok aranan sorgular — hacim verisini mesajın başında görünür kılar."""
    ranked = sorted(((k, v) for k, v in vols.items() if isinstance(v, int) and v > 0),
                    key=lambda kv: -kv[1])[:n]
    if not ranked:
        return ""
    src = volume_source_label() or "hacim"
    rows = "\n".join(f"• {k.replace('_', ' ').replace('*', '')} — {fmt_volume(vols, k)}" for k, _ in ranked)
    return f"📈 *En çok aranan sorgular ({src}, TR):*\n{rows}\n\n"

def annotate_volumes(ideas: str, vols: dict) -> str:
    """Her '🔑 Hedef sorgu' satırının altına TR aylık hacmini ekler.
    Model varyant sorgu türetmiş olabilir → havuzda olmayan hedefler için ikinci
    bir hacim sorgusu yapılır. Hacim modelden DEĞİL, API'den gelir."""
    if not volume_source():
        return ideas
    strip_q = lambda t: t.strip().strip("\"'`*")
    targets = [strip_q(m.group(2)) for m in _TARGET_RE.finditer(ideas)]
    missing = [t for t in targets if _clean_kw(t) not in vols]
    if missing:
        vols = {**vols, **keyword_volumes(missing, "tr")}
    if not vols:
        return ideas
    def _sub(m):
        vol = fmt_volume(vols, strip_q(m.group(2)))
        return f"{m.group(1)}{m.group(2)}\n📊 Hacim ({volume_source_label()}, TR): {vol}"
    return _TARGET_RE.sub(_sub, ideas)


async def cmd_fikir(u, ctx):
    if not auth(u): return await deny(u)
    konu = " ".join(ctx.args).strip() if ctx.args else ""

    konu_label = f"*'{konu}'* için" if konu else "Genel niş için"
    msg = await u.message.reply_text(
        f"🔍 {konu_label} trafik fırsatları analiz ediliyor...", parse_mode="Markdown")

    loop = asyncio.get_event_loop()

    # GERÇEK ARAMA VERİSİ MADENLE — fikirler uydurma keyword'e değil bu havuza dayanır.
    # Konu varsa o seed + 2-aşamalı genişletme (tek SERP ince kalmasın, cannibalization
    # olmasın); yoksa dönüşümlü seed listesinden 3 tane (her çağrı farklı açı).
    seeds = [konu] if konu else random.sample(_IDEA_SEEDS_TR, 3)
    expand = 3 if konu else 0
    pool = await loop.run_in_executor(None, lambda: harvest_keyword_pool(seeds, "tr", expand))

    # ARAMA HACMİ — havuzdaki gerçek sorgular (+ tohum konu) için Google Ads hacmi.
    qs, ss = pool["questions"][:18], pool["searches"][:18]
    vol_kws = ([konu] if konu else []) + qs + ss
    if volume_source() == "ubersuggest":
        vol_kws = ([konu] if konu else []) + qs[:6] + ss[:6]
    vols = await loop.run_in_executor(None, lambda: keyword_volumes(vol_kws, "tr"))
    vtag = (lambda q: f" [hacim: {fmt_volume(vols, q)}]") if vols else (lambda q: "")

    # TALEP HAVUZU — Google otomatik tamamlama (ücretsiz). Önerilen ifade = biri bunu arıyor.
    ac = await loop.run_in_executor(None, lambda: autocomplete_pool(seeds, "tr"))

    # GAP KANITI — asıl seed'in ilk 3 rakibinin gerçek H2/H3 iskeleti.
    outlines = []
    for title, url in pool.get("urls", [])[:3]:
        heads, wc = await loop.run_in_executor(None, lambda url=url: fetch_outline(url))
        if heads:
            outlines.append((title, url, heads, wc))

    pool_block = ""
    if pool["questions"] or pool["searches"] or pool["titles"]:
        pool_block = "GERÇEK ARAMA VERİSİ (SERP'ten toplandı — fikirler BUNLARA dayanmalı):\n"
        if konu and vols:
            pool_block += f"\nTohum konu hacmi: {konu}{vtag(konu)}\n"
        if qs:
            pool_block += "\nİnsanların sorduğu sorular (PAA):\n" + \
                "\n".join(f"- {q}{vtag(q)}" for q in qs)
        if ss:
            pool_block += "\n\nİlgili aramalar:\n" + \
                "\n".join(f"- {s}{vtag(s)}" for s in ss)
        if pool["titles"]:
            pool_block += "\n\nİlk sıradaki rakip başlıkları:\n" + \
                "\n".join(f"- {t}" for t in pool["titles"][:10])
    if ac:
        pool_block += ("\n\nGoogle otomatik tamamlama (GERÇEK TALEP SİNYALİ — Google bunları öneriyor):\n"
                       + "\n".join(f"- {s}" for s in ac))
    if outlines:
        pool_block += "\n\nRAKİP İÇERİK KANITI (ilk sıradaki sayfaların GERÇEK H2/H3 başlıkları):"
        for i, (title, url, heads, wc) in enumerate(outlines, 1):
            pool_block += f"\nRakip #{i}: {title} (~{wc} kelime)\n" + \
                "\n".join(f"  · {h}" for h in heads)

    # Tohum niyeti: kullanıcının yazdığı konu zaten bir arama niyeti. Liste/sayı
    # içeriyorsa ("claude için önemli 20 mcp") 1. öneri o formatı birebir karşılamalı —
    # yoksa uzun-kuyruk + açı çeşitliliği kuralları asıl istenen yazıyı eliyordu.
    seed_rule = ""
    if konu:
        is_list = bool(re.search(r"\b\d+\b", konu)) or any(
            w in konu.lower() for w in ("en iyi", "önemli", "liste", "top ", "best ", "araçları", "örnekleri"))
        fmt_hint = ("LİSTE formatında (örn. 'X için En İyi/Önemli N Y' — konudaki sayıyı koru)"
                    if is_list else "konunun kendi arama niyetini birebir karşılayan formatta")
        seed_vol = vols.get(_clean_kw(konu)) if vols else None
        if seed_vol and seed_vol >= 30:
            # Tohumun kendisi gerçek hacimli → model daha uzun ama hacimsiz bir varyanta kaçmasın
            target_hint = (f'🔑 Hedef sorgu TAM OLARAK "{_clean_kw(konu)}" olsun (aylık {seed_vol} arama — '
                           f'havuzdaki en güçlü sorgulardan); daha uzun bir varyanta KAÇMA, başlık uzun olabilir')
        else:
            target_hint = "🔑 Hedef sorgu konunun kendisi ya da en yakın gerçek varyantı olsun"
        seed_rule = f"""0. TOHUM NİYETİNİ KORU (EN ÖNCELİKLİ): Kullanıcının yazdığı "{konu}" kendisi bir arama niyeti. 1. öneri bu konuyu {fmt_hint} doğrudan hedeflesin; {target_hint}. Kural 3 (4+ kelime) ve kural 8 (açı çeşitliliği) SADECE bu 1. öneri için geçerli değildir. Bu konu zaten yazılmışsa bunu açıkça belirtip atla.
"""

    vol_rule = ""
    if vols:
        vol_rule = """10. HACİM (Türkiye aylık): Sorguların yanındaki [hacim: ...] gerçek veridir. Hacmi olan sorguları önceliklendir; "<10/ay" veya "veri yok" sorguyu ancak BOFU + net iş değeri varsa seç ve bunu 💼 satırında gerekçelendir. Hacim uydurma — rakam yazma, sistem kendisi ekleyecek.
"""
    ac_rule = ("""11. TALEP SİNYALİ: 🔑 Hedef sorgu mümkünse 'Google otomatik tamamlama' listesindeki bir ifade ya da onun doğal uzantısı olsun. Google'ın hiç önermeyeceği kadar uzun/özgün bir cümle hedef sorgu OLAMAZ — başlık uzun olabilir, hedef sorgu insanların gerçekten yazdığı kısa ifade olmalı. Sistem her hedefi Google'da kontrol edip işaretleyecek.
""" if ac else "")
    gap_rule = ("GAP İDDİASI KANITLI OLMALI: '🏆' satırında rakip eksikliği iddia ediyorsan RAKİP İÇERİK KANITI'ndaki başlıklara dayandır ve 'Kanıt: Rakip #N ...' diye belirt. Kanıtta görünmüyorsa 'doğrulanmadı' yaz; 'hiçbir rakip X'e değinmiyor' gibi mutlak iddiayı sadece 3 rakibin başlıkları da bunu gösteriyorsa kur."
                if outlines else
                "GAP İDDİASI: Rakip içerik gövdesi çekilemedi — eksiklik iddialarını 'başlıklara göre, doğrulanmadı' diye işaretle, mutlak iddia kurma.")

    # Zaten yazılmış sluglar — tekrar önermemek için (content gap analizi)
    used_slugs = gh_slugs("tr")
    used_block = ("\nZATEN YAZILMIŞ KONULAR (bunları ve YAKIN varyasyonlarını önerme):\n"
                  + "\n".join(f"- {s}" for s in used_slugs[:40])) if used_slugs else ""

    konu_block = f'"{konu}" konusuna odaklanarak' if konu else \
        "dijital pazarlama, SEO, UI/UX, yapay zeka, Google Ads ve içerik pazarlaması nişlerinde"

    prompt = f"""tonguckaracay.com için {konu_block} trafik getirecek 10 blog yazısı öner.

Site: Tonguç Karaçay — dijital pazarlama & SEO danışmanlığı. NİHAİ İŞ HEDEFİ: danışmanlık satışı.
Hedef kitle: Türk dijital pazarlamacılar, KOBİ sahipleri, e-ticaret girişimcileri.

{pool_block}
{used_block}

ÇALIŞMA YÖNTEMİ — KESİN KURALLAR:
{seed_rule}1. KAYNAK GERÇEK VERİ: Her öneri YUKARIDAKİ gerçek arama verisindeki bir soru/sorguya dayanmalı. Uydurma "tahmini keyword" YASAK — hangi gerçek sorguyu hedeflediğini birebir yaz. Veri zayıfsa o sorgunun mantıklı uzun-kuyruk varyantını türet.
2. HER FİKİR AYRI SERP: 10 öneri 10 FARKLI arama sorgusunu/SERP'i hedeflesin. Aynı yazının sadece kitlesini değiştirme — "küçük şirketler için", "X sektörü için" gibi yüzeysel kitle-varyasyonu YASAK.
3. UZUN KUYRUK + DÜŞÜK REKABET + YÜKSEK NİYET: 4+ kelimeli spesifik sorgular; büyük medya/markaların doymadığı nişler; arayanın danışmanlık/satın alma niyeti yüksek olsun.
4. CONTENT GAP: Rakiplerin zayıf/eksik bıraktığı VE sitede zaten yazılmamış açıları seç.
5. SERP FIRSATI: Featured snippet / PAA kutusu / AEO (yapay zeka cevabı) kazanılabilecek, net cevaplanabilir sorgular avantajlı.
6. YIL/TARİH YASAK: Başlıkta veya keyword'de "2024", "2025", "2026" gibi yıl/tarih KESİNLİKLE yazma — site otomatik güncel kalır, yıl içerikleri eskitir.
7. ÇERÇEVE TEKRARI YOK: Aynı içerik çerçevesini (örn. "yapmak mı satın almak mı / mühendis mi araç mı", "X mi Y mi karşılaştırması") 10 öneri içinde EN FAZLA 2 kez kullan. Format çeşitlendir (how-to, liste, vaka, rehber, tablo).
8. KİTLE-PERSONA TUZAĞINA DÜŞME (EN ÖNEMLİ): Önerileri "KOBİ için / e-ticaret için / freelancer için" gibi KİTLE ekseninde dizme — bu klasik, şablon ve sıkıcı. Çeşitliliği İÇERİK AÇISI ekseninde kur. En az 5 farklı açı kullan:
   • Problem/semptom ("X neden çalışmıyor / düşük dönüşümün gerçek sebebi")
   • Hata/anti-pattern ("en sık yapılan X hatası ve düzeltmesi")
   • Araç/karşılaştırma ("X aracı vs Y aracı gerçek test")
   • Süreç/adım-adım ("X'i sıfırdan kurma akışı")
   • Veri/benchmark ("X kaç olmalı — sektör ortalaması / gerçek rakamlar")
   • Vaka/sonuç ("X ile Y sonucunu nasıl aldık")
   • Tanım/kavram (AEO — "X nedir, nasıl çalışır")
   • Karar çerçevesi / framework
   ZORUNLU: 10 önerinin EN FAZLA 3'ü bir kitle-persona'sı (KOBİ/e-ticaret/freelancer) etrafında kurulabilir. Geri kalanı persona-bağımsız olsun. Başlıkları "...ler için" kalıbıyla BAŞLATMA.
9. SORGU YAMYAMLIĞI (CANNIBALIZATION) YASAK: Aynı kök/head sorguyu (örn. "yapay zeka mühendisliği") BİRDEN FAZLA öneride hedefleme — Google'da yazılar birbirini yer. Her öneri AYRI bir kök sorgu + long-tail almalı. Parantez içine "(uygulama sırasında karşılaşılan problem)" gibi niyet ekleyerek aynı head sorguyu farklı gösterme KESİNLİKLE YASAK; `🔑 Hedef sorgu` gerçekten farklı bir kelime öbeği olmalı. Havuzda yeterli sayıda FARKLI gerçek sorgu yoksa, 10'a zorlama — 6-7 gerçekten ayrık öneri, 10 çakışan öneriden iyidir.
{vol_rule}{ac_rule}
{gap_rule}

Her öneri için TAM OLARAK şu format (başlık ** ile sarılı, BAŞLIKTA YIL YOK):

**1. Tıklanır, spesifik başlık (uzun kuyruk, yıl yok)**
🎬 Açı: (problem / hata / karşılaştırma / süreç / veri-benchmark / vaka / tanım / framework — kural 8'den, her öneri farklı olsun)
🔑 Hedef sorgu: (yukarıdaki veriden birebir veya çok yakın varyant)
🧭 Intent/Funnel: informational|commercial|transactional / TOFU|MOFU|BOFU
🏆 SERP fırsatı + gap: (featured snippet / PAA / zayıf rakip — eksik açı tek cümle + 'Kanıt: Rakip #N …' veya 'doğrulanmadı')
🔗 Cluster + iç link: (hangi ana/pillar konuya bağlanır, hangi mevcut yazıya link)
💼 İş değeri: (bu yazı danışmanlık satışına nasıl hizmet eder — tek cümle)

Sadece önerileri (en fazla 10) bu formatta listele, başka açıklama ekleme."""

    try:
        resp = await loop.run_in_executor(None, lambda: _claude_create(
            model=MODEL, max_tokens=5200,
            messages=[{"role": "user", "content": prompt}]
        ))
        ideas = strip_years(resp.content[0].text.strip())
        ideas = await loop.run_in_executor(None, lambda: annotate_volumes(ideas, vols))
        ideas = await loop.run_in_executor(None, lambda: annotate_demand(ideas, "tr"))
        ideas = sort_ideas(ideas)

        # Başlıkları parse et ve hafızaya kaydet (sayı ile seçim için)
        titles = re.findall(r'\*\*\d+\.\s+(.+?)\*\*', ideas)
        if titles:
            _remember_ideas(u.effective_user.id, konu, titles)

        baslik = f"💡 *{konu_label} İçerik Fikirleri*\n\n" + top_volumes_block(vols)
        footer = (f"\n\n_Yazmak için sadece numara gönder: `1` … `{len(titles)}`. "
                  f"Eski listeler: /fikirler_") if titles else ""
        text = baslik + ideas + footer
        # Telegram 4096 limiti: tam fikir sınırından böl, hiçbir öneriyi kesme
        chunks = _chunk_telegram(text)
        await msg.edit_text(chunks[0], parse_mode="Markdown")
        for chunk in chunks[1:]:
            await u.message.reply_text(chunk, parse_mode="Markdown")
    except Exception as e:
        logger.exception("Fikir hatası")
        await msg.edit_text(f"❌ Hata:\n```\n{str(e)[:300]}\n```", parse_mode="Markdown")


async def cmd_fikirler(u, ctx):
    """`/fikirler` → geçmiş araştırmaları listeler; `/fikirler N` → N. araştırmayı açıp
    aktif liste yapar (sonra numara göndererek o listeden yazı yazdırılır)."""
    if not auth(u): return await deny(u)
    uid = u.effective_user.id
    hist = _idea_history.get(uid, [])
    if not hist:
        return await u.message.reply_text(
            "❌ Kayıtlı araştırma yok. Önce `/fikir [konu]` ile liste al.", parse_mode="Markdown")
    newest_first = list(reversed(hist))
    arg = (ctx.args[0] if ctx.args else "").strip()
    if not arg:
        rows = "\n".join(
            f"*{i}.* {h['konu']} — {len(h['titles'])} fikir" + (f" _({h['ts']} UTC)_" if h.get("ts") else "")
            for i, h in enumerate(newest_first, 1))
        return await u.message.reply_text(
            f"🗂 *Geçmiş Araştırmalar* (en yeni üstte)\n\n{rows}\n\n"
            f"_Birini açmak için:_ `/fikirler 2`", parse_mode="Markdown")
    if not arg.isdigit() or not (1 <= int(arg) <= len(newest_first)):
        return await u.message.reply_text(f"❌ 1-{len(newest_first)} arası bir numara gir: `/fikirler 2`",
                                          parse_mode="Markdown")
    h = newest_first[int(arg) - 1]
    _pending_ideas[uid] = h["titles"]
    _save_ideas(_pending_ideas)
    lines = "\n".join(f"*{i}.* {t}" for i, t in enumerate(h["titles"], 1))
    await u.message.reply_text(
        f"💡 *{h['konu']}* araştırması açıldı\n\n{lines}\n\n"
        f"_Bu listeden yazdırmak için numara gönder: `1` … `{len(h['titles'])}`_",
        parse_mode="Markdown")


async def handle_idea_selection(u, ctx):
    """Kullanıcı /fikir sonrası numara gönderirse o başlıkla yazı üretir.
    Liste diske kayıtlı olduğu için aynı listeden birden çok numara seçilebilir;
    bot restart olsa bile eski liste korunur."""
    if not auth(u): return
    text = (u.message.text or "").strip()
    m = re.fullmatch(r'(\d{1,2})\.?', text)
    if not m: return
    idx = int(m.group(1)) - 1
    titles = _pending_ideas.get(u.effective_user.id, [])
    if not titles:
        return await u.message.reply_text("❌ Önce `/fikir` komutuyla öneri listesi al.", parse_mode="Markdown")
    if idx >= len(titles):
        return await u.message.reply_text(f"❌ Geçersiz numara. 1-{len(titles)} arası gir.")
    topic = titles[idx]
    await u.message.reply_text(f"✍️ *{idx+1}. öneri* seçildi:\n_{topic}_", parse_mode="Markdown")
    await _run(u, topic)

async def cmd_yazi(u, ctx):
    if not auth(u): return await deny(u)
    topic = " ".join(ctx.args).strip() if ctx.args else ""
    if not topic:
        return await u.message.reply_text("❌ Konu girin: `/yazi Google Ads optimizasyonu`", parse_mode="Markdown")
    await _run(u, topic)

async def cmd_gunluk(u, _):
    if not auth(u): return await deny(u)
    used = gh_slugs("tr")
    topic = pick_topic(used)
    await _run(u, topic)

async def cmd_stop(u, _):
    global _cancel
    if not auth(u): return await deny(u)
    _cancel = True
    await u.message.reply_text("🛑 İptal sinyali gönderildi. Mevcut aşama bitince durur.")

# Yarıda kalan yazı: main'e her push'ta (ve sunucu açılışında) servis yeniden başlar; o an
# üretilen yazı sessizce kayboluyordu. Konu diske yazılır, açılışta bir kez yeniden denenir.
_JOB_FILE = "running_job.json"


def _job_save(chat_id, topic: str, tries: int) -> None:
    try:
        with open(_JOB_FILE, "w", encoding="utf-8") as f:
            json.dump({"chat_id": chat_id, "topic": topic, "tries": tries}, f, ensure_ascii=False)
    except Exception as e:
        logger.error(f"running_job yazılamadı: {e}")


def _job_clear() -> None:
    try:
        os.remove(_JOB_FILE)
    except FileNotFoundError:
        pass


class _ChatUpdate:
    """Yarıda kalan işi sürdürürken gerçek Update yerine geçer (yalnızca .message kullanılır)."""
    def __init__(self, bot, chat_id):
        self.message, self._bot, self._chat = self, bot, chat_id

    async def reply_text(self, text, **kw):
        return await self._bot.send_message(self._chat, text, **kw)

    async def reply_document(self, **kw):
        return await self._bot.send_document(self._chat, **kw)


async def _resume_job(app) -> None:
    try:
        with open(_JOB_FILE, encoding="utf-8") as f:
            job = json.load(f)
    except Exception:
        return
    _job_clear()
    up = _ChatUpdate(app.bot, job["chat_id"])
    try:
        if job.get("tries", 1) >= 2:
            await up.reply_text(f"⚠️ Yazı iki kez yarıda kaldı: {job['topic']}\nTekrar denemek için /yazi ile gönder.")
            return
        await up.reply_text(f"🔄 Bot yeniden başladı; yarıda kalan yazıya baştan devam ediyorum: {job['topic']}")
        await _run(up, job["topic"], tries=2)
    except Exception:
        logger.exception("Yarıda kalan yazı sürdürülemedi")


async def _run(u, topic, tries: int = 1):
    """Yazıyı üretir; kesinti (servis durması) dışında iş kaydını temizler."""
    _job_save(getattr(u, "_chat", None) or u.effective_chat.id, topic, tries)
    await _run_post(u, topic)
    _job_clear()


async def _run_post(u, topic):
    global _cancel
    _cancel = False
    msg = await u.message.reply_text(
        f"🔍 *'{topic}'* — SERP analizi yapılıyor...", parse_mode="Markdown")
    loop = asyncio.get_event_loop()

    serp = await loop.run_in_executor(None, build_dual_serp_context, topic)
    tr_links = await loop.run_in_executor(None, get_internal_links, "tr")
    en_links = await loop.run_in_executor(None, get_internal_links, "en")

    if _cancel:
        await msg.edit_text("🛑 İptal edildi (SERP sonrası).")
        return

    tr_ctx, en_ctx = serp["tr_ctx"], serp["en_ctx"]
    topic_en = serp.get("topic_en", "")
    en_kw_line = f"\n🔑 EN native keyword: `{topic_en}`" if topic_en else ""
    serp_info = (f"✅ TR + EN SERP | Intent: TR={serp['tr_intent']} EN={serp['en_intent']} | Hedef: ~{serp['target_words']} kelime{en_kw_line}"
                 if (tr_ctx or en_ctx) else "⚠️ SerpAPI yok, genel yazı üretilecek")
    await msg.edit_text(
        f"{serp_info}\n✍️ Yazı üretiliyor _(1-2 dk)_...", parse_mode="Markdown")

    try:
        post = await loop.run_in_executor(None, generate_post, topic, tr_ctx, en_ctx,
                                          serp["tr_intent"], serp["en_intent"],
                                          serp["target_words"], tr_links, en_links,
                                          serp.get("topic_en", ""))

        if _cancel:
            await msg.edit_text("🛑 İptal edildi (yazı üretildi ama GitHub'a yüklenmedi).")
            return

        await msg.edit_text("🧭 AI SEO Squad kapısı: kanıt, cevap-önce, fan-out, link ve tekrar kontrolü _(1-3 dk)_...",
                            parse_mode="Markdown")
        reports = await loop.run_in_executor(None, squad_gate_post, post, topic,
                                             topic_en or topic, tr_ctx, en_ctx, tr_links, en_links)
        removed = await loop.run_in_executor(None, settle_post, post, reports,
                                             {"tr": tr_links, "en": en_links})
        report_txt = squad_report_text(reports) + removed_text(removed)

        if _cancel:
            await msg.edit_text("🛑 İptal edildi (kapıdan sonra, GitHub'a yüklenmedi).")
            return

        if reports["verdict"] != "READY":
            key = hold_post(post, reports, "new")
            await msg.edit_text(
                f"{report_txt}\n\n"
                f"📝 Taslak bekletiliyor: `{key}`\n"
                f"• Dosyaları aşağıda gönderiyorum, okuyabilirsin.\n"
                f"• `/yayinla` → yeniden dener · `/revize 1 <ne değişsin>` → düzeltir\n"
                f"• `/taslaklar` → bekleyenler",
                parse_mode="Markdown")
            await send_draft_files(u, post)
            return

        await msg.edit_text(
            f"{report_txt}\n\n📦 GitHub'a yükleniyor...\n"
            f"🇹🇷 `{post['tr']['slug']}`\n🇬🇧 `{post['en']['slug']}`",
            parse_mode="Markdown")
        _job_clear()   # yükleme başladı: buradan sonra yeniden başlatma yazıyı ikinci kez üretmesin
        ok_tr, ok_en = await loop.run_in_executor(None, publish_post, post, "new", "blog")

        if ok_tr and ok_en:
            await msg.edit_text(
                f"{report_txt}\n\n✅ *Yayınlandı!*\n\n"
                f"🇹🇷 [{post['tr']['title']}](https://tonguckaracay.com/{post['tr']['slug']})\n"
                f"🇬🇧 [{post['en']['title']}](https://tonguckaracay.com/en/{post['en']['slug']})\n\n"
                f"_Vercel deploy ~1-2 dk içinde tamamlanır._",
                parse_mode="Markdown")
        else:
            await msg.edit_text("⚠️ Push kısmen başarısız. `agent.log` kontrol et.")
    except Exception as e:
        logger.exception("Post hatası")
        await msg.edit_text(f"❌ Hata:\n```\n{str(e)[:400]}\n```", parse_mode="Markdown")

# ── ZAMANLAYICI ───────────────────────────────────────────────────────────────

async def scheduler(app):
    while True:
        now = datetime.utcnow()
        target = now.replace(hour=DAILY_H, minute=DAILY_M, second=0, microsecond=0)
        if now >= target:
            target += timedelta(days=1)
        await asyncio.sleep((target - now).total_seconds())
        try:
            used = gh_slugs("tr")
            topic = pick_topic(used)
            for uid in ALLOWED:
                try: await app.bot.send_message(uid, f"🕐 *Günlük yazı:* _{topic}_", parse_mode="Markdown")
                except: pass
            loop = asyncio.get_event_loop()
            serp = await loop.run_in_executor(None, build_dual_serp_context, topic)
            tr_links = await loop.run_in_executor(None, get_internal_links, "tr")
            en_links = await loop.run_in_executor(None, get_internal_links, "en")
            post = await loop.run_in_executor(None, generate_post, topic,
                serp["tr_ctx"], serp["en_ctx"], serp["tr_intent"], serp["en_intent"],
                serp["target_words"], tr_links, en_links,
                serp.get("topic_en", ""))
            # Squad 22.6: zamanlanmış (gözetimsiz) çalışma ASLA yayınlamaz — kapıdan geçse
            # bile taslak olarak bekletir; Tonguç /yayinla ile yayınlar.
            reports = await loop.run_in_executor(None, squad_gate_post, post, topic,
                serp.get("topic_en", "") or topic, serp["tr_ctx"], serp["en_ctx"], tr_links, en_links)
            key = hold_post(post, reports, "new")
            result = (f"{squad_report_text(reports)}\n\n📝 Günlük taslak hazır (otomatik yayın yok): "
                      f"`{key}` → `/yayinla`")
            for uid in ALLOWED:
                try: await app.bot.send_message(uid, result, parse_mode="Markdown")
                except: pass
        except Exception as e:
            logger.exception("Zamanlayıcı hatası")

async def post_init(app):
    # Otomatik günlük yazı devre dışı. Yalnızca yarıda kalan iş sürdürülür.
    app.bot_data["resume_task"] = asyncio.create_task(_resume_job(app))   # referans: GC silmesin

def main():
    token = config.get("TELEGRAM_BOT_TOKEN","")
    if not token: raise ValueError("TELEGRAM_BOT_TOKEN eksik")
    app = Application.builder().token(token).post_init(post_init).build()
    for cmd, fn in [("start",cmd_start),("yardim",cmd_start),("durum",cmd_durum),
                    ("liste",cmd_liste),("brief",cmd_brief),("revize",cmd_revize),
                    ("optimize",cmd_optimize),("yazi",cmd_yazi),("fikir",cmd_fikir),
                    ("fikirler",cmd_fikirler),
                    ("site",cmd_site),("hero",cmd_hero),("gunluk",cmd_gunluk),("stop",cmd_stop),
                    ("taslaklar",cmd_taslaklar),("yayinla",cmd_yayinla),("taslak_sil",cmd_taslak_sil)]:
        app.add_handler(CommandHandler(cmd, fn))
    app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, handle_idea_selection))
    logger.info(f"Agent v2 başlatılıyor → {GH_REPO}:{GH_BRANCH} · {SQ.SQUAD_VERSION}")
    app.run_polling(allowed_updates=Update.ALL_TYPES)

if __name__ == "__main__":
    main()
