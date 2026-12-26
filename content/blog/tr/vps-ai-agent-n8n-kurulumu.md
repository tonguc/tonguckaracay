---
title: "VPS'te AI Agent ve n8n Kurulumu: Adım Adım Rehber"
slug: "vps-ai-agent-n8n-kurulumu"
description: "VPS'te n8n kurulumu ve AI agent çalıştırma: sunucu seçimi, güvenlik, Docker, alan adı, yedekleme ve harcama sınırı. Komutlarla adım adım anlatım."
date: "2026-12-26"
category: "Yapay Zeka"
tags: ["n8n", "ai agent", "vps", "docker", "otomasyon"]
readTime: "9 dk"
featured: false
image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=1200&auto=format&fit=crop&q=80"
translationSlug: "how-to-run-ai-agent-on-vps"
faq:
  - question: "n8n kurulumu için hangi VPS yeterli?"
    answer: "Bu, aynı anda çalışan akış sayısına ve işlenen dosyaların büyüklüğüne bağlıdır. Küçük bir planla başlayın, bir hafta bellek kullanımını izleyin ve gerekirse yükseltin. Sağlayıcının planı sonradan büyütmeye izin verdiğinden emin olun."
  - question: "n8n için alan adı şart mı?"
    answer: "Webhook kullanacak ve panele HTTPS üzerinden erişecekseniz bir alan adı ya da alt alan adı gerekir. Yalnızca denemek istiyorsanız n8n'i kendi bilgisayarınızda alan adı olmadan çalıştırabilirsiniz."
  - question: "AI agent için VPS'te ekran kartı (GPU) gerekir mi?"
    answer: "Hayır, agent modeli API üzerinden çağırıyorsa gerekmez; hesaplama model sağlayıcısının sunucusunda yapılır. GPU, dil modelini kendi sunucunuzda çalıştırmak istediğinizde gündeme gelir."
  - question: "n8n mi, kendi Python kodum mu daha uygun?"
    answer: "İş, hazır servisleri birbirine bağlamaksa ve akışı yazılımcı olmayanlar da görecekse n8n daha uygundur. Kendi kodunuz varsa ya da özel bir mantık gerekiyorsa Python agent'ı systemd servisi olarak çalıştırmak daha sadedir."
  - question: "Verilerim kendi VPS'imde kalırsa gizli olur mu?"
    answer: "Kısmen. Dosyalar ve kayıtlar sunucunuzda kalır, ancak agent'ın dış bir modele ya da servise gönderdiği metin sunucudan çıkar. Kişisel veri işliyorsanız neyin nereye gittiğini yazın ve KVKK açısından hukuk danışmanınıza sorun."
---

**Kısa Cevap:** VPS'te n8n kurmak için Ubuntu yüklü bir sunucu açın, SSH ve güvenlik duvarını ayarlayın, Docker'ı kurun, bir alt alan adını sunucuya yönlendirin ve n8n'i resmi Docker Compose dosyasıyla başlatın. Kendi yazdığınız AI agent'ı ise systemd servisi olarak çalıştırabilirsiniz. Agent modeli API üzerinden çağırıyorsa ekran kartı gerekmez.

Komutlar Ubuntu 24.04 içindir. VPS ile kendi sunucunuz arasında kararsızsanız önce [AI agent için VPS mi, kendi sunucum mu](/ai-agent-vps-kendi-sunucu-karsilastirmasi) yazısına bakın.

## Başlamadan önce ne gerekir?

- Ubuntu 24.04 yüklü bir VPS ve yönetici erişimi
- DNS kayıtlarını değiştirebildiğiniz bir alan adı
- Bilgisayarınızda bir SSH anahtarı
- Kullanacağınız modelin API anahtarı (OpenAI, Anthropic vb.)
- Sunucunun güncelleme ve yedeğinden sorumlu bir kişi

Son madde en çok atlanandır. n8n, kendi sunucuda kurulumu [uzman kullanıcılara öneriyor](https://docs.n8n.io/hosting/installation/server-setups/docker-compose); hatalı ayarın veri kaybına ve güvenlik sorununa yol açabileceğini yazıyor. Sunucuya bakacak kimse yoksa n8n'in bulut sürümü daha doğru seçimdir.

## VPS seçerken nelere bakmalı?

| Konu | Ne sormalısınız? |
|---|---|
| Konum | Veri hangi ülkede tutuluyor? Kişisel veri varsa bu KVKK açısından önemlidir |
| Büyütme | Bellek ve disk sonradan artırılabiliyor mu? |
| Yedek | Anlık görüntü (snapshot) var mı, ücreti ayrı mı? |
| Fatura | TL mi döviz mi? Kur artışını bütçeye ekleyin |
| Destek | Sunucu açılmazsa konsol erişimi veriliyor mu? |

Model API üzerinden çalışıyorsa küçük bir planla başlamak genellikle yeterlidir. Tarayıcı otomasyonu, büyük dosyalar ve veritabanı belleği hızla artırır.

## 1. Adım: Sunucuyu güvene alın

Yönetici işleri için ayrı bir kullanıcı açın. Yeni kullanıcıyla ikinci bir pencereden giriş yapabildiğinizi görmeden ilk oturumu kapatmayın.

```bash
# sunucuda, root olarak
adduser deploy
usermod -aG sudo deploy
rsync --archive --chown=deploy:deploy ~/.ssh /home/deploy
```

Sağlayıcınız size anahtarınızla giriş yaptığınız `ubuntu` gibi yetkili bir kullanıcı verdiyse onu kullanın, bu adımı atlayın. Şu an şifreyle giriyorsanız önce `ssh-copy-id` ile anahtarınızı sunucuya ekleyin.

Anahtarla giriş çalışıyorsa şifreyle girişi kapatın ve güvenlik duvarını açın. SSH portunuz 22 değilse `OpenSSH` yerine o porta izin verin; yoksa sunucuya giremezsiniz:

```bash
echo "PasswordAuthentication no" | sudo tee /etc/ssh/sshd_config.d/00-keys-only.conf
sudo sshd -t && sudo systemctl reload ssh
sudo sshd -T | grep -i passwordauthentication   # "no" yazmalı

sudo ufw allow OpenSSH
sudo ufw allow 80,443/tcp
sudo ufw enable
```

Ubuntu güvenlik güncellemelerini [unattended-upgrades paketiyle](https://ubuntu.com/server/docs/how-to/software/automatic-updates/) otomatik kurar. Sağlayıcınızın hazır kurulumunda paketin bulunduğunu kontrol edin.

## 2. Adım: Docker'ı kurun ve alan adını yönlendirin

Docker'ı [resmi Ubuntu talimatıyla](https://docs.docker.com/engine/install/ubuntu/) kurun. Sonra iki sürümü de kontrol edin:

```bash
docker --version
docker compose version
```

Alan adınızın DNS panelinde bir A kaydı açın: ad `n8n`, değer sunucunuzun IP adresi. Kayıt yayılmadan HTTPS sertifikası alınamaz. `ping n8n.alanadiniz.com` sunucunuzun adresini gösteriyorsa devam edin.

## 3. Adım: n8n'i Docker Compose ile başlatın

```bash
mkdir n8n-compose && cd n8n-compose
mkdir local-files
nano .env
```

`.env` dosyasına kendi bilgilerinizi yazın:

```bash
DOMAIN_NAME=alanadiniz.com
SUBDOMAIN=n8n
GENERIC_TIMEZONE=Europe/Istanbul
SSL_EMAIL=siz@alanadiniz.com
```

Saat dilimini mutlaka değiştirin. Aksi halde "her sabah 09.00" diye kurduğunuz akış Türkiye saatine göre çalışmaz.

Ardından `compose.yaml` dosyasını [n8n'in Docker Compose sayfasından](https://docs.n8n.io/hosting/installation/server-setups/docker-compose) olduğu gibi kopyalayın. Dosyada n8n ile birlikte HTTPS sertifikasını yöneten bir ara sunucu (Traefik) de bulunur. Hazır olunca başlatın:

```bash
sudo docker compose up -d
sudo docker compose ps
sudo docker compose logs -f n8n
```

Adresi tarayıcıda açın ve yönetici hesabını hemen oluşturun. Boş kurulum açık kalırsa hesabı sizden önce başkası açabilir.

### n8n kurulumunda sık yapılan iki hata

- **Şifreleme anahtarını yedeklememek:** n8n, veritabanını ve kayıtlı bağlantı şifrelerini koruyan anahtarı `n8n_data` alanında tutar. Anahtar kaybolursa kayıtlı bağlantıları yeniden girmeniz gerekir.
- **ufw'ye güvenip port açmak:** Docker'ın belgelerine göre [yayınlanan konteyner portları ufw kurallarını atlar](https://docs.docker.com/engine/network/packet-filtering-firewalls/#docker-and-ufw). Dışarıya açılmayacak servisi `127.0.0.1` adresine bağlayın.

## 4. Adım: İlk AI agent akışını kurun

Küçük ve geri alınabilir bir işle başlayın. Örneğin:

1. Belirli bir e-posta klasörüne düşen mesajı alın.
2. Modelden konuyu sınıflandırmasını ve kısa bir yanıt taslağı yazmasını isteyin.
3. Taslağı göndermeyin; bir çalışana iletin ya da taslaklara kaydedin.
4. On gerçek örnekte sonucu elle kontrol edin.

Taslaklar güvenilir hale gelmeden otomatik göndermeye geçmeyin. Müşteri hizmetleri için ayrıntılı akış [AI agent müşteri hizmetleri otomasyonu](/ai-agent-musteri-hizmetleri-otomasyonu) yazısında.

## Kendi yazdığınız agent'ı VPS'te çalıştırmak

n8n yerine kendi Python kodunuz varsa Docker şart değildir. Bu blogun içerik asistanı da böyle çalışıyor: Telegram'dan mesaj bekleyen, dil modelini API ile çağıran ve hazır taslağı GitHub'a gönderen bir Python süreci.

26 Aralık 2026'daki kurulum şöyle:

| Konu | Bizim kurulum |
|---|---|
| Sunucu | Ekran kartı olmayan, başka projelerle ortak kullanılan bir VPS |
| İş beklerken bellek | Yaklaşık 71 MiB |
| Çökerse | systemd 10 saniye sonra yeniden başlatır |
| Agent için açık port | Yok; mesajları Telegram'a kendisi sorar |
| Güncelleme | Ana dala yeni kod gelince servis kendiliğinden yeniden başlar |

Bellek değeri boşta ölçüldü; en yüksek kullanım ya da genel bir ölçüt değildir.

Kendi agent'ınız için önce ayrı bir sistem kullanıcısı açın ve kodu kurun. Örnekte program `agent.py` ile başlıyor:

```bash
cd /
sudo apt update && sudo apt install -y git python3-venv
sudo adduser --system --group --home /opt/agent agent
sudo -u agent git clone https://github.com/siz/agent-projeniz.git /opt/agent/app
sudo -u agent python3 -m venv /opt/agent/venv
sudo -u agent /opt/agent/venv/bin/pip install -r /opt/agent/app/requirements.txt
sudo install -m 600 /dev/null /etc/agent.env
sudo nano /etc/agent.env   # MODEL_API_KEY=...
```

Sonra `/etc/systemd/system/agent.service` dosyasını oluşturun:

```ini
[Unit]
Description=AI agent
After=network-online.target
Wants=network-online.target

[Service]
User=agent
WorkingDirectory=/opt/agent/app
EnvironmentFile=/etc/agent.env
ExecStart=/opt/agent/venv/bin/python agent.py
Restart=always
RestartSec=10
NoNewPrivileges=true
ProtectHome=true

[Install]
WantedBy=multi-user.target
```

API anahtarları yalnızca root'un okuyabildiği `/etc/agent.env` dosyasında durur; koda ve GitHub'a girmez. Servisi açıp kayıtlarını izlemek için:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now agent
journalctl -u agent -f
```

Bir ders de bizden: servis yeniden başlayınca süreç geri gelir ama yarım kalan iş gelmez. Uzun bir görev, güncelleme sırasında kaybolduğu için artık yapılan işi küçük bir dosyaya yazıyor ve açılışta bir kez yeniden deniyoruz.

## Harcama, yetki ve yedek sınırları

- **Harcama:** Model sağlayıcısının panelinden bütçe sınırı koyun. Döngüye giren bir agent, siz uyurken yüzlerce çağrı yapabilir. Maliyetin nasıl oluştuğunu [token maliyeti karşılaştırmasında](/claude-gpt-4-token-maliyet-karsilastirmasi) görebilirsiniz.
- **Yetki:** Her iş için ayrı API anahtarı kullanın, yalnızca gereken izni verin.
- **Onay:** Ödeme, silme ve müşteriye mesaj gönderme adımlarını insana bırakın.
- **Dışarıdan gelen metin:** E-posta ya da web sayfası agent'a yönelik gizli talimat içerebilir. [OWASP'ın AI agent güvenlik listesi](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) bu riski ve önlemlerini anlatıyor.
- **Yedek:** `n8n_data` alanını ve `.env` dosyasını her gün başka bir yere kopyalayın. Yedekten bir kez geri dönmeden yedeğiniz var saymayın.

n8n'i güncellemeden önce yedek alın, sonra proje klasöründe şu komutları çalıştırın:

```bash
sudo docker compose pull
sudo docker compose down
sudo docker compose up -d
```

## Yayına almadan önce kontrol listesi

- Şifreyle SSH girişi kapalı
- Yalnızca gereken portlar açık ve bu dışarıdan denendi
- n8n yönetici hesabı oluşturuldu
- Saat dilimi `Europe/Istanbul`
- Bütçe sınırı kondu
- Sunucu yeniden başlatıldı, servis kendiliğinden geldi
- Yedekten geri dönüş denendi
- Servis durduğunda haber alacak kişi belli

Hangi işin otomasyona uygun olduğunu birlikte belirlemek ya da kurulumunuzu gözden geçirtmek isterseniz [yapay zeka danışmanlığı](/hizmetler/yapay-zeka-cozumleri) sayfasına bakabilir veya [iletişime geçebilirsiniz](/iletisim).

*Komutlar ve kaynaklar 26 Aralık 2026'da kontrol edildi.*
