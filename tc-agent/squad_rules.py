"""AI SEO Squad kuralları — tc-agent (Telegram botu) için.

Bot, Claude skill dosyalarını doğrudan çalıştıramaz. Bu modül AI SEO Squad v6.5
(ai-seo-squad + seo-engine + ai-seo-engine) içerik kurallarının bot için
uyarlanmış halidir ve üç şey sağlar:

  1. SQUAD_RULES          — her Claude çağrısının sistem talimatına eklenen kurallar
                            (Squad FAST profili: kanıt, cevap-önce, fan-out, başlık,
                            alıntılanabilir cümle, SSS, metadata, iç link, Türkçe üslup)
  2. deterministic_checks — kodla yapılan kontroller (title/description uzunluğu,
                            gövdede H1, yıl, TOC, gövdede SSS kopyası, iç linkler,
                            [DATA NEEDED] işaretleri, uydurma deneyim kalıpları)
  3. gate_prompt / fix_prompt — Squad kapısı (VERA + Module A/B/E/G özeti) için
                            ikinci bir Claude çağrısının talimatı ve düzeltme talimatı

Kaynak kurallar: ai-seo-squad SKILL.md (Section 0 FAST, 11.5 VERA, 12 Validation),
ai-seo-engine SKILL.md (9.1–9.9, 12.0–12.6, references/tr.md),
seo-engine SKILL.md (5.2–5.4, 7, 8, references/tr.md). Skill güncellenirse bu
dosyayı da güncelle (docs/seo/KARARLAR.md'ye not düş).
"""

import re
from difflib import SequenceMatcher

SQUAD_VERSION = "AI SEO Squad v6.5 — FAST profili (bot uyarlaması)"

# Kapı kuralları değişince artır: eski kurallarla üretilmiş taslak raporları /yayinla'da
# kullanılmaz, taslak yeni kurallarla yeniden denetlenir.
GATE_VERSION = 2

# Yayını YALNIZCA bunlar durdurur (K-06): uydurma/kaynaksız bilgi, çelişki, gerçek YMYL
# ya da garanti iddiası. B1/B2/V1/F1 gibi kalite notları gösterilir ama engellemez.
HARD_CODES = {"E1", "E2", "E3", "E4", "V2", "G1", "G2"}

# ── 1. SİSTEM TALİMATINA EKLENEN KURALLAR ────────────────────────────────────

SQUAD_RULES = """══════════════════════════════════
AI SEO SQUAD KURALLARI (v6.5) — ÖNCELİKLİ
══════════════════════════════════
Bu bölüm bu talimattaki her kuraldan önce gelir. Başka bir kuralla çelişirse BU BÖLÜM kazanır.
Öncelik sırası: güvenlik ve doğruluk > okuyucunun niyeti > açıklık > güven/kanıt > arama ve AI optimizasyonu.

1) KANIT — UYDURMA YOK
- Uydurma istatistik, oran, yüzde, fiyat, tarih, çalışma, rapor, kaynak, alıntı, sıralama, müşteri sayısı ve vaka YASAK.
- Bir rakamı yalnızca şu durumda yaz: verilen SERP/rakip verisinde açıkça geçiyor VE kaynağı belli, ya da var olduğundan emin olduğun resmi bir belgeye dayanıyor. Kaynağı cümlenin içinde ver ("Google Search Central belgelerine göre …").
- Emin değilsen rakamı YAZMA; cümleyi rakamsız kur. "Gerçekçi tahmin" yazmak da uydurmadır.
- Maliyet/fiyat bölümlerinde rakam yerine maliyeti belirleyen faktörleri yaz. Fiyat ancak resmi fiyat sayfasına dayanıyorsa verilir ve "fiyatlar değişebilir" notuyla tarihlenir.
- Yazının ihtiyaç duyduğu ama kaynağını bilmediğin bir iddia varsa iddiayı yazma. Çok gerekliyse `[DATA NEEDED: kaynak — <kurum, belge>]` işaretiyle bırak (işaretli yazı yayına çıkmaz, Tonguç'a onaya gider). Bir rakam uydurup yanına işaret koymak da uydurmadır.

2) DENEYİM — UYDURMA YOK
- "Müşterilerimizde test ettiğimizde…", "Danışmanlık projelerinde gördüğümüz…", "Uygulamada gözlemlediğimiz…", "In our experience…", "When we tested this with clients…" gibi birinci el deneyim, müşteri, vaka ve sonuç cümleleri YAZILMAZ — bu bilgi bize verilmedi.
- Uzmanlığı bunlarla göster: adım adım yöntem, karar çerçevesi, kontrol listesi, kriter tablosu, yaygın bir yanlışın doğrusu, açıkça "Örnek senaryo:" diye etiketlenmiş işlenmiş örnek.

3) CEVAP-ÖNCE
- Gövde, ilk H2'den ÖNCE, ana soruya doğrudan cevap veren 1–3 cümlelik (40–60 kelime) bir paragrafla başlar. Sayfa başlığı (title) zaten H1 olarak basılıyor.
- Soru soran her H2 kendi cevabıyla başlar. Her başlığın altına ayrıca "kısa cevap" kutusu koyma.
- Evet/hayır sorularına "Evet/Hayır, çünkü …" ile cevap ver (doğruysa). Soruya soruyla cevap verme.

4) FAN-OUT (alt sorular)
- Ana soru için okuyucunun soracağı alt soruları belirle (konuya uyanlar: tanım, nasıl çalışır, maliyeti etkileyen faktörler, süre, kimin için uygun, riskler/sınırlar, alternatifler/karşılaştırma, adımlar, sonraki adım).
- Her alt soru bir bölümde, o bölümün ilk cümlesinde cevaplanır. Başka bir yazının konusu olan alt soruya o yazıya iç link ver; tekrar yazma. Sırf kapsamak için içi boş bölüm açma.

5) BAŞLIK KURALI
- Yazı ≥300 kelime veya ≥2 alt konu ise H2/H3 kullan. H3 yalnızca bir H2'nin altında.
- Gövdede H1 (`# `) KULLANMA.
- Soru başlıklarını insanların gerçekten yazdığı biçimde kur ("… nedir?", "… nasıl yapılır?", "… ne kadar sürer?", "… mı yoksa … mı?", "… için hangisi daha iyi?"). Her H2 zorla soru olmak zorunda değil.

6) ALINTILANABİLİR CÜMLE (en az 3)
- Tam bir fikir, açık özne (tam isim: "Google Search Console", "platform" değil), net fiil; kaynaksız üstünlük iddiası yok ("en iyi", "kesinlikle", "garanti" yok); paragrafından koparılınca da anlaşılır; doğrulanmış veya kaynaklı.

7) TEKRAR YOK
- Aynı cümle veya aynı iddia giriş, SSS ve sonuçta tekrar edilmez. Ana fikri yalnızca yeni bir şey ekliyorsa farklı kelimelerle yeniden an.

8) SSS (frontmatter `faq`)
- Site SSS'yi frontmatter'daki `faq` alanından kendisi basar ve şemasını üretir. Gövdeye "## Sıkça Sorulan Sorular" / "## Frequently Asked Questions" bölümü YAZMA (sayfada iki kez çıkar).
- Yalnızca gerçek sorular: verilen PAA / ilgili aramalar listesinden ya da insanların gerçekten sorduğu biçimde. Kota yok, en fazla 8. Uygun gerçek soru yoksa `faq: []` bırak.
- Cevap ilk cümlede verilir, kendi başına anlaşılır, gövdedeki cümleleri kopyalamaz.

9) METADATA
- title: 30–60 karakter (Türkçe karakterler dahil), birincil arama ifadesi başta, yıl yok, abartı yok.
- description: hedef 120–155 karakter (70–160 dışı hata); ilk cümlede cevap/değer, sayfanın desteklemediği vaat yok.

10) LİNKLER
- İç link: YALNIZCA verilen listedeki URL'ler, Markdown `[anlamlı anchor](/slug)` biçiminde. Liste dışı URL uydurma, kendine link verme, cümle içinde ham URL yazma.
- Dış link: yalnızca var olduğundan emin olduğun resmi sayfalar (ör. developers.google.com/search/docs). Emin değilsen kurumun adını an, link verme.

11) PLATFORM İDDİALARI (Google, AI arama, ChatGPT vb.)
- Tarihli platform iddiası yalnızca resmi dokümana dayanır; emin değilsen "platforma bağlı — güncel resmi dokümana bakın" de. "Aralık 2025 Core Update" gibi tarih ve güncelleme adı uydurma.
- Doğrulanmış (2026-10): Google FAQ rich result'ları 7 Mayıs 2026'dan beri göstermiyor · Google Search llms.txt kullanmıyor · AI Overviews/AI Mode için özel şema veya özel dosya gerekmiyor; dizine eklenmiş ve snippet'e uygun sayfa yeterli.

12) YMYL (sağlık, hukuk, finans, güvenlik iddiası varsa)
- Teşhis veya kişiye özel tavsiye yok, garanti edilen sonuç yok, kurum kaynağı zorunlu, "kendi uzmanınız (doktor, avukat, mali müşavir) karar verir" notu.

13) BİLGİ KAZANCI
- Verilen rakip başlıklarına bak; rakiplerde olmayan en az bir gerçek katkı ekle: karar çerçevesi, kontrol listesi, işlenmiş örnek/hesap (varsayımları açık), kriter tablosu ya da yaygın bir yanlışın doğrusu. Uydurma veri bilgi kazancı değildir; uzunluk da değildir.

14) ÜSLUP
- TR: "siz" hitabı; kısa-orta cümle, cümle başına tek fikir; Türkçe terim önce, İngilizcesi parantezde ve ilk geçtiği yerde açıklanır; çeviri kokan kalıplar yok ("… olarak bilinmektedir", "bu bağlamda", "son derece önemlidir"); "Günümüzde…", "Herkesin bildiği gibi…" gibi dolgu girişler yok; sayılar Türkçe biçimde (1.250, %15, 21 Ekim 2026); Türkçe karakterler her zaman doğru.
- EN: native US/UK English, written for that reader — never a translation of the Turkish post.

15) ŞEMA
- Site Article, Breadcrumb ve FAQPage JSON-LD'yi kendisi üretiyor. Yazıya JSON-LD koyma.
"""

# ── 2. KODLA YAPILAN KONTROLLER ──────────────────────────────────────────────

STATIC_ROUTES = {
    "tr": {"/", "/iletisim", "/hakkimda", "/blog", "/projeler", "/ai-egitimi",
           "/hizmetler/seo-danismanligi", "/hizmetler/geo-optimizasyonu",
           "/hizmetler/ui-ux-tasarim", "/hizmetler/online-reklamcilik",
           "/hizmetler/yapay-zeka-cozumleri", "/hizmetler/sosyal-medya-yonetimi",
           "/urunler", "/urunler/auditpro", "/urunler/finance-os", "/audit", "/squad"},
    "en": {"/en", "/en/contact", "/en/about", "/en/blog", "/en/case-studies", "/en/ai-training",
           "/en/services/seo-consulting", "/en/services/geo-optimization",
           "/en/services/ui-ux-design", "/en/services/online-advertising",
           "/en/services/ai-solutions", "/en/services/social-media-management",
           "/en/products", "/en/products/auditpro", "/en/products/finance-os", "/en/audit", "/en/squad"},
}

FABRICATED_EXPERIENCE = [
    r"müşterilerimiz(de|le|in)\s+(test|deneme|gördü|uygula)",
    r"danışmanlık projelerimiz(de)?",
    r"danışmanlık projelerinde (karşılaştığımız|gördüğümüz)",
    r"uygulamada (gördüğümüz|gözlemlediğimiz)",
    r"deneyimlerimize göre",
    r"test ettiğimizde",
    r"in our experience",
    r"when we tested",
    r"we['’]ve (seen|observed|found)",
    r"across (our )?consulting engagements",
    r"with our clients",
]

FILLER_TR = [r"\bgünümüzde\b", r"herkesin bildiği gibi", r"olarak bilinmektedir",
             r"bu bağlamda", r"son derece önemlidir"]

MARKER_RE = re.compile(r"\[(DATA NEEDED|PLACEHOLDER|LINK TO VERIFY)[^\]]*\]")
YEAR_RE = re.compile(r"\b20[12]\d\b")
FENCE_RE = re.compile(r"^```.*?^```[^\n]*$", re.MULTILINE | re.DOTALL)
_ABBR_RE = re.compile(r"(?:\b(?:örn|ör|vb|vs|bkz|yak|dr|no|e\.g|i\.e|etc)\.|\b\d+\.)$", re.IGNORECASE)


def split_post(md: str) -> tuple[str, str]:
    m = re.match(r'^---\s*\n(.*?)\n---\s*\n?(.*)$', md, re.DOTALL)
    return (m.group(1), m.group(2)) if m else ("", md)


def fm_value(fm: str, key: str) -> str:
    m = re.search(rf'^{key}:\s*"((?:[^"\\]|\\.)*)"', fm, re.MULTILINE)
    return m.group(1).replace('\\"', '"') if m else ""


def deterministic_checks(md: str, lang: str, allowed_slugs: list[str] | None = None,
                         own_slug: str = "") -> list[dict]:
    """Squad Module A SPEC/HARD GATE + VERA 6 (link) + markers, kodla.
    Her bulgu: {code, severity: blocker|fix|advisory, detail}."""
    issues = []
    fm, body = split_post(md)
    add = lambda code, sev, detail: issues.append({"code": code, "severity": sev, "detail": detail})

    title = fm_value(fm, "title")
    desc = fm_value(fm, "description")
    slug = fm_value(fm, "slug") or own_slug

    if not title:
        add("A-TITLE", "blocker", "title yok")
    elif not 30 <= len(title) <= 60:
        add("A-TITLE-LEN", "fix", f"title {len(title)} karakter (30–60 olmalı): {title}")
    if not desc:
        add("A-META", "blocker", "description yok")
    elif not 70 <= len(desc) <= 160:
        add("A-META-LEN", "fix", f"description {len(desc)} karakter (70–160 olmalı)")
    if YEAR_RE.search(title) or YEAR_RE.search(slug):
        add("A-YEAR", "fix", "title veya slug'da yıl var")

    prose = FENCE_RE.sub("", body)   # kod bloğundaki "# yorum" başlık değildir
    if re.search(r"^#\s+\S", prose, re.MULTILINE):
        add("A-H1", "blocker", "gövdede H1 (# ) var — title zaten H1; gövdede ikinci H1 olur")
    if re.search(r"^##\s*(İçindekiler|Table of Contents)", body, re.MULTILINE | re.IGNORECASE):
        add("TOC", "fix", "manuel İçindekiler bölümü var (site otomatik üretiyor)")
    if re.search(r"^##\s*(Sıkça Sorulan Sorular|Frequently Asked Questions|SSS\b|FAQ\b)",
                 body, re.MULTILINE | re.IGNORECASE):
        add("V-FAQ-DUP", "fix", "gövdede SSS bölümü var — site frontmatter faq'ı ayrıca basıyor (sayfada iki kez çıkar)")

    words = len(re.findall(r"\w+", body))
    if words >= 300 and not re.search(r"^##\s+\S", body, re.MULTILINE):
        add("B-HEADING", "fix", f"{words} kelime ama H2 yok (başlık kuralı)")

    # cevap-önce: gövdenin ilk bloğu bir paragraf olmalı (ilk H2'den önce)
    first_block = next((b.strip() for b in re.split(r"\n\s*\n", body) if b.strip()), "")
    if first_block.startswith("#") or first_block.startswith("|") or first_block.startswith("```"):
        add("B-ANSWER-FIRST", "fix", "gövde cevap paragrafıyla değil başlık/tablo/kodla başlıyor")

    low = body.lower()
    for pat in FABRICATED_EXPERIENCE:
        m = re.search(pat, low)
        if m:
            add("E-EXPERIENCE", "blocker", f"uydurma deneyim kalıbı: '{m.group(0)}'")
            issues[-1]["quote"] = next((x for ln in body.split("\n") for x in split_sentences(ln)
                                        if re.search(pat, x.lower())), m.group(0))
            break
    if lang == "tr":
        for pat in FILLER_TR:
            m = re.search(pat, low)
            if m:
                add("STYLE", "advisory", f"dolgu/çeviri kalıbı: '{m.group(0)}'")

    markers = MARKER_RE.findall(md)
    if markers:
        add("E-PENDING", "blocker",
            f"{len(markers)} adet [DATA NEEDED]/[PLACEHOLDER] işareti — kaynak gelmeden yayınlanamaz")

    # iç linkler (VERA 6)
    if allowed_slugs is not None:
        base = "" if lang == "tr" else "/en"
        allowed = {f"{base}/{s}" for s in allowed_slugs} | STATIC_ROUTES[lang]
        for href in re.findall(r"\]\((/[^)\s#]*)", body):
            h = href.rstrip("/") or "/"
            if h == f"{base}/{slug}":
                add("V-LINK-SELF", "fix", f"kendine link: {href}")
            elif h not in allowed:
                add("V-LINK", "fix", f"listede olmayan iç link: {href}")
        if re.search(r"(?<!\()https?://\S+", re.sub(r"\]\([^)]*\)", "]", body)):
            add("V-RAWURL", "advisory", "cümle içinde ham URL var")
    return issues


def strip_marked_sentences(md: str) -> tuple[str, list[str]]:
    """[DATA NEEDED]/[PLACEHOLDER] işaretli cümleleri ve SSS maddelerini çıkarır.
    Squad: işaretli iddia yayınlanmaz; kullanıcıya 'çıkarılmış varyant' sunulur."""
    removed = []
    fm, body = split_post(md)

    # SSS maddeleri: işaretli soru/cevap çiftini komple çıkar
    lines, out, i = fm.split("\n"), [], 0
    while i < len(lines):
        ln = lines[i]
        if re.match(r"^\s*-\s*question:", ln):
            block = [ln]
            j = i + 1
            while j < len(lines) and not re.match(r"^\s*-\s*question:", lines[j]) \
                    and re.match(r"^\s{2,}", lines[j]):
                block.append(lines[j]); j += 1
            if MARKER_RE.search("\n".join(block)):
                removed.append("SSS: " + ln.split("question:", 1)[1].strip().strip('"'))
            else:
                out.extend(block)
            i = j
            continue
        out.append(ln); i += 1
    fm = "\n".join(out)
    if re.search(r"^faq:\s*$", fm, re.MULTILINE) and not re.search(r"^\s*-\s*question:", fm, re.MULTILINE):
        fm = re.sub(r"^faq:\s*$", "faq: []", fm, flags=re.MULTILINE)

    # gövde: işaretli cümleyi çıkar (liste/tablo satırıysa satırı çıkar)
    new_lines = []
    for ln in body.split("\n"):
        if not MARKER_RE.search(ln):
            new_lines.append(ln); continue
        if re.match(r"^\s*([-*]|\d+\.|\|)", ln):
            removed.append(ln.strip()); continue
        parts = re.split(r"(?<=[.!?])\s+", ln)
        keep = [p for p in parts if not MARKER_RE.search(p)]
        removed.extend(p.strip() for p in parts if MARKER_RE.search(p))
        if keep:
            new_lines.append(" ".join(keep))
    return f"---\n{fm}\n---\n" + "\n".join(new_lines), removed


# ── 2b. METİNDE YER BULMA VE SİLME ───────────────────────────────────────────
# Engelleyici bulgu, yazıdan birebir alıntı göstermek zorunda. Alıntı sayesinde iddia
# kodla bulunup silinir → /yayinla her zaman sonuca varır. (Aralık 2026: bulgular yalnızca
# madde koduyla taşındığı için "Sorun yok" diyen G2 ve silinemeyen "kaynak yok" notları
# bir taslağı 11 gün kilitledi.)

def _norm(t: str) -> str:
    t = re.sub(r"\]\([^)]*\)", "]", t).replace("İ", "i").replace("I", "ı").lower().replace("ı", "i")
    return re.sub(r"[\W_]+", " ", t).strip()


def split_sentences(line: str) -> list[str]:
    """Satırı cümlelere böler; 'örn.', 'vb.', '3.' gibi kısaltmalardan sonra bölmez."""
    out: list[str] = []
    for part in re.split(r"(?<=[.!?])\s+", line):
        if out and _ABBR_RE.search(out[-1]):
            out[-1] += " " + part
        else:
            out.append(part)
    return out


def _quote_parts(quote: str) -> list[str]:
    return [n for n in (_norm(p) for p in re.split(r"…|\.\.\.", quote or "")) if len(n) >= 15]


def _hits(sentence: str, parts: list[str]) -> bool:
    s = _norm(sentence)
    return bool(s) and any(
        p in s or (len(s) >= 15 and s in p) or SequenceMatcher(None, s, p).ratio() >= 0.85
        for p in parts)


def locate(md: str, quote: str) -> bool:
    """Alıntı yazıda (gövde veya frontmatter) gerçekten geçiyor mu? Kod blokları (hazır
    prompt/şablon) yazının iddiası değildir → sayılmaz."""
    md = FENCE_RE.sub("", md)
    parts = _quote_parts(quote)
    if not parts:
        return False
    full = _norm(md)
    return any(p in full for p in parts) or any(
        _hits(x, parts) for ln in md.split("\n") for x in split_sentences(ln))


def normalize_issues(raw: list, md: str) -> list[dict]:
    """Denetçi modelin bulgularını süzer. Şiddeti model değil KOD belirler:
    - violation=false ("sorun yok", "değişiklik gerekmez") → atılır
    - HARD_CODES + yazıda bulunan alıntı → blocker
    - HARD_CODES ama alıntısı yazıda yok → not (gösterilir, engellemez)
    - diğer kodlar → en fazla 'fix' (kalite notu)"""
    out = []
    for i in raw or []:
        if not isinstance(i, dict) or i.get("violation") is not True:
            continue
        code = str(i.get("code", "?")).strip().upper()
        sev = i.get("severity")
        item = {"code": code, "where": str(i.get("where", ""))[:120],
                "detail": str(i.get("detail", ""))[:300], "fix": str(i.get("fix", ""))[:300],
                "quote": str(i.get("quote", ""))[:600]}
        if code in HARD_CODES and sev != "advisory":
            if locate(md, item["quote"]):
                item["severity"] = "blocker"
            else:
                item["severity"] = "advisory"
                item["detail"] = "(metinde yeri gösterilemedi) " + item["detail"]
        else:
            item["severity"] = "advisory" if sev == "advisory" else "fix"
        out.append(item)
    return out


def auto_repair(md: str, lang: str, allowed_slugs: list[str] | None, own_slug: str = "") -> str:
    """Kodla kesin düzelen şeyleri modele bırakmaz: gövdede H1 → H2, listede olmayan iç
    link ve kendine link → düz metin. Kod bloklarına dokunmaz."""
    fm, body = split_post(md)
    if not fm:
        return md
    base = "" if lang == "tr" else "/en"
    own = f"{base}/{fm_value(fm, 'slug') or own_slug}"
    # Liste boşsa (GitHub okunamadı) linklere dokunma — hepsini silmeyelim.
    allowed = ({f"{base}/{s}" for s in allowed_slugs} | STATIC_ROUTES[lang]) if allowed_slugs else None

    def unlink(m):
        h = m.group(2).split("#")[0].rstrip("/") or "/"
        return m.group(1) if h == own or h not in allowed else m.group(0)

    def prose(t):
        t = re.sub(r"^#(\s+\S)", r"##\1", t, flags=re.MULTILINE)
        return re.sub(r"(?<!!)\[([^\]]+)\]\((/[^)\s]*)\)", unlink, t) if allowed else t

    out, pos = [], 0
    for f in FENCE_RE.finditer(body):
        out += [prose(body[pos:f.start()]), f.group(0)]
        pos = f.end()
    out.append(prose(body[pos:]))
    return f"---\n{fm}\n---\n" + "".join(out)


def _drop_empty_headings(body: str) -> str:
    """Altı tamamen boşalan başlıkları kaldırır (alt başlığı olan üst başlık kalır)."""
    blocks = body.split("\n")
    changed = True
    while changed:
        changed, fenced = False, False
        for i, ln in enumerate(blocks):
            if ln.startswith("```"):
                fenced = not fenced
            m = None if fenced else re.match(r"^(#{2,6})\s+\S", ln)
            if not m:
                continue
            nxt = next((x for x in blocks[i + 1:] if x.strip()), None)
            n = re.match(r"^(#{2,6})\s", nxt) if nxt else None
            if nxt is None or (n and len(n.group(1)) <= len(m.group(1))):
                del blocks[i]
                changed = True
                break
    return "\n".join(blocks)


def cut_claims(md: str, issues: list[dict]) -> tuple[str, list[str], list[dict]]:
    """Engelleyici bulguların alıntıladığı cümleleri yazıdan siler.
    (yeni_md, silinenler, hâlâ_duranlar) döner. Title/description/başlık, tablo başlığı ve
    giriş cevabı (ilk paragraf) silinmez → o bulgular 'hâlâ duran' olarak döner."""
    parts = [p for i in issues for p in _quote_parts(i.get("quote", ""))]
    fm, body = split_post(md)
    if not parts or not fm:
        return md, [], list(issues)
    removed: list[str] = []

    # SSS cevapları: cümleyi sil; cevap boşalırsa soru-cevap çiftini kaldır
    out, lines, i = [], fm.split("\n"), 0
    while i < len(lines):
        ln = lines[i]
        nxt = lines[i + 1] if i + 1 < len(lines) else ""
        a = re.match(r'^(\s*answer:\s*")(.*)("\s*)$', nxt)
        if re.match(r"^\s*-\s*question:", ln) and a:
            sents = split_sentences(a.group(2))
            keep = [x for x in sents if not _hits(x, parts)]
            removed += ["SSS: " + x for x in sents if _hits(x, parts)]
            if keep:
                out += [ln, a.group(1) + " ".join(keep) + a.group(3)]
            i += 2
            continue
        out.append(ln)
        i += 1
    fm = "\n".join(out)
    if re.search(r"^faq:\s*$", fm, re.MULTILINE) and not re.search(r"^\s*-\s*question:", fm, re.MULTILINE):
        fm = re.sub(r"^faq:\s*$", "faq: []", fm, flags=re.MULTILINE)

    new, lines, fenced = [], body.split("\n"), False
    first = next((k for k, x in enumerate(lines) if x.strip()), -1)
    for n, ln in enumerate(lines):
        if n == first:
            new.append(ln)
            continue
        if ln.startswith("```"):
            fenced = not fenced
        if fenced or ln.startswith("```") or not ln.strip() or re.match(r"^#{1,6}\s", ln):
            new.append(ln)
            continue
        if ln.lstrip().startswith("|"):
            is_head = n + 1 < len(lines) and re.match(r"^\s*\|[\s:|-]+\|?\s*$", lines[n + 1])
            if not is_head and any(_hits(c, parts) for c in ln.strip().strip("|").split("|") + [ln]):
                removed.append(ln.strip())
            else:
                new.append(ln)
            continue
        lead = re.match(r"^(\s*(?:[-*]|\d+\.|>)\s+)?(.*)$", ln)
        sents = split_sentences(lead.group(2))
        keep = [x for x in sents if not _hits(x, parts)]
        if len(keep) == len(sents):
            new.append(ln)
            continue
        removed += [x.strip() for x in sents if _hits(x, parts)]
        # Yalnızca kalın etiket kaldıysa ("**Maliyet:**") satır anlamsızdır → komple at
        if keep and not re.fullmatch(r"\*\*[^*]+\*\*:?", " ".join(keep).strip()):
            new.append((lead.group(1) or "") + " ".join(keep))
    body = re.sub(r"\n{3,}", "\n\n", _drop_empty_headings("\n".join(new)))
    out_md = f"---\n{fm}\n---\n{body}"
    return out_md, removed, [i for i in issues if not i.get("quote") or locate(out_md, i["quote"])]


def word_count(md: str) -> int:
    return len(split_post(md)[1].split())


CTA_RE = {
    "tr": re.compile(r"\]\((?:https?://(?:www\.)?tonguckaracay\.com)?/iletisim[/)?#\s]"),
    "en": re.compile(r"\]\((?:https?://(?:www\.)?tonguckaracay\.com)?/en/contact[/)?#\s]"),
}
CTA_TEXT = {
    "tr": "Bu konuyu kendi işletmeniz için birlikte planlamak isterseniz [benimle iletişime geçin](/iletisim).",
    "en": "If you would like help applying this to your own business, [get in touch](/en/contact).",
}


def ensure_cta(md: str, lang: str) -> str:
    """Gövdede iletişim bağlantısı yoksa sona bir çağrı ekler (model bunu bazen atlıyor)."""
    fm, body = split_post(md)
    if not fm or CTA_RE[lang].search(FENCE_RE.sub("", body)):
        return md
    return md.rstrip() + "\n\n" + CTA_TEXT[lang] + "\n"


# ── 3. SQUAD KAPISI (ikinci Claude çağrısı) ──────────────────────────────────

def gate_prompt(md: str, lang: str, primary_question: str, paa: list[str],
                competitor_headings: str, code_issues: list[dict]) -> str:
    paa_txt = "\n".join(f"- {q}" for q in paa) or "(verilmedi)"
    ci = "\n".join(f"- [{i['code']}] {i['detail']}" for i in code_issues) or "(yok)"
    return f"""Sen AI SEO Squad'ın doğrulama kapısısın (VERA + Module A/B/E/G). Aşağıdaki {lang.upper()} blog yazısını DÜZELTME — sadece denetle ve JSON döndür.

ANA SORU (primary prompt): {primary_question}
GERÇEK SORU LİSTESİ (PAA / ilgili aramalar):
{paa_txt}
RAKİP BAŞLIKLARI (bilgi kazancı karşılaştırması için):
{competitor_headings or "(verilmedi)"}
KODUN BULDUĞU SORUNLAR:
{ci}

GENİŞ BAK: Yazıyı bir bütün olarak, ana soruyu soran okuyucunun gözünden değerlendir. Soru tek: "Bu yazı okuyucuya doğru ve işe yarar bir cevap veriyor mu?" Eksik aramak için eksik üretme; iyi bir yazıda issues boş olabilir. Sorun olmayan şeyi ("sorun yok", "değişiklik gerekmez", "risk düşük") LİSTELEME.

YAYINI DURDURAN SORUNLAR (severity: blocker) — yalnızca yazıda somut bir cümle bunu yapıyorsa; "quote" alanına o cümleyi BİREBİR kopyala:
E1 Kaynaksız olgusal rakam: dış dünya hakkında, kaynağı belirtilmeyen istatistik, yüzde, piyasa fiyatı, araştırma sonucu. SAYILMAZ: yazının kendi önerisi veya karar kuralı ("3 varyasyon hazırlayın", "7 gün bekleyin"), adım/madde sayıları, örnek senaryo ve şablon rakamları, matematik, herkesçe bilinen teknik tanımlar.
E2 Yazarın/firmanın yaşanmış gibi sunduğu uydurma deneyim, müşteri, vaka veya sonuç. SAYILMAZ: varsayımsal olduğu belli örnekler.
E3 Var olmayan ya da uydurma görünen rapor, çalışma, alıntı, kurum veya link. SAYILMAZ: resmi yardım/doküman sayfasına adıyla yönlendirme.
E4 Yanlış olduğu bilinen ya da kaynaksız verilen TARİHLİ/ADLI platform iddiası (güncelleme adı, tarih, kesin limit). SAYILMAZ: "değişebilir, yardım sayfasından kontrol edin" diyen ihtiyatlı ifade, platformun herkesçe bilinen genel işleyişi.
V2 Birbiriyle gerçekten çelişen iki ifade (quote: yanlış/zayıf olan).
G1 Kişiye özel ya da kesin hüküm veren sağlık/hukuk/vergi/finans/güvenlik tavsiyesi veya iddiası ("bu gideri vergiden düşersiniz", "ilacı bırakın"). SAYILMAZ: bu alanların adının geçmesi, "uzmanınıza/mali müşavirinize danışın" yönlendirmesi, kurum linki verilmemiş genel uyarı.
G2 Okuyucuya açıkça GARANTİ edilen sonuç ("satışlarınız kesin artar") ya da bir ürün/firma için kanıtsız "en iyi / 1 numara" iddiası. SAYILMAZ: uzman görüşü, öncelik sıralaması ve neden-sonuç açıklaması ("sonuç bütçeden çok kuruluma bağlıdır"), "garanti vermeyin" uyarısı, kötü örnek olarak gösterilen ifade, prompt/şablon içindeki yasaklı kelime listesi.

KALİTE NOTLARI (severity: fix; yayını durdurmaz) — toplam en fazla 4, yalnızca okuyucuyu gerçekten etkileyen:
A1 Gövde ilk 1–3 cümlede ana soruya doğrudan cevap vermiyor.
B1 Ana sorunun cevabı onsuz işe yaramayacak TEMEL bir alt soru hiç cevaplanmamış. "Yüzeysel geçmiş", "PAA listesi verilmemiş", "şu da eklenebilir" B1 DEĞİLDİR; yan konular başka yazının işidir.
B2 Tek başına anlaşılır, açık özneli cümle sayısı 3'ün altında.
V1 Aynı cümle veya paragraf neredeyse kelimesi kelimesine tekrar ediyor. Bir konunun özet olarak yeniden anılması tekrar değildir.
F1 SSS sorusu gerçek soru değil ya da cevabı gövdeden kopyalanmış.

ALANLAR: violation = gerçekten düzeltilmesi gereken bir sorun mu (değilse maddeyi hiç yazma) · quote = yazıdan birebir cümle (blocker'da zorunlu, notlarda boş olabilir) · information_gain = rakiplerde olmayan katkı, tek satır ya da "yok" (issues'a yazma).

SADECE ŞU JSON'U DÖN (başka metin yok):
{{"issues":[{{"code":"E1","severity":"blocker","violation":true,"quote":"yazıdan birebir cümle","where":"bölüm","detail":"ne yanlış","fix":"nasıl düzeltilir"}}],
"citable_count":0,"information_gain":"tek satır veya yok","ymyl":false}}

YAZI:
{md}"""


def fix_prompt(md: str, lang: str, issues: list[dict], allowed_links: str) -> str:
    lst = "\n".join(f"- [{i['code']}] {i.get('where','')}: {i['detail']} → {i.get('fix','')}"
                    for i in issues)
    return f"""Aşağıdaki {lang.upper()} blog yazısında AI SEO Squad kapısı şu sorunları buldu. YALNIZCA bunları düzelt; geri kalan her şeyi (slug, translationSlug, date, image, category, tags, başlık yapısı, doğru bilgiler, iç linkler) koru.

DÜZELTME KURALLARI:
- Kaynaksız rakamı kaynak uydurarak düzeltme: rakamı sil ve cümleyi rakamsız kur, ya da cümleyi kaldır.
- Uydurma deneyim/vaka cümlesini kaldır; yerine yöntem/kontrol listesi/"Örnek senaryo:" etiketli örnek koy.
- Şüpheli kaynak/linki kaldır.
- Gövdedeki SSS bölümünü kaldır (SSS frontmatter faq'ta kalır); cevaplar gövdeyi kopyalamasın.
- Gövdede H1 (# ) varsa kaldır; gövde cevap paragrafıyla başlasın.
- Listede olmayan iç linkleri kaldır (anchor metni düz metin olarak kalsın).
- title 30–60, description 70–160 karakter.
- Frontmatter YAML geçerli kalsın: çift tırnaklı değerlerin içinde düz " kullanma.
- YAZIYI UZATMA: yeni bölüm açma; eksik bir cevap varsa ilgili bölüme en fazla 2–3 cümle ekle. Tekrarı, tekrar eden cümleyi silerek düzelt.
- Yazının kendi düzeninden söz etme ("bu uyarılar burada toplanmıştır", "yukarıdaki bölüme dönün" gibi cümleler YASAK); kaynak eksikliğini "yardım sayfasından doğrulayın" cümlelerini çoğaltarak kapatma.

SORUNLAR:
{lst}

İZİNLİ İÇ LİNKLER:
{allowed_links or "(liste yok — iç link ekleme)"}

Tam olarak şu formatta döndür:
===FIX_START===
(düzeltilmiş markdown, frontmatter dahil)
===FIX_END===

YAZI:
{md}"""


VERDICT_LABELS = {
    "READY": "✅ Yayına hazır (Squad kapısı geçti)",
    "HOLD": "⏸ Yayını durduran sorun var — taslak olarak bekliyor",
}
