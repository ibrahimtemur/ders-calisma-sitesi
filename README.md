<div align="center">

# Ders Çalışma Sitesi

**Çevrimdışı öncelikli, sıfır bağımlılıklı, kaynak doğrulamalı CS final çalışma platformu.**

[![Validate Data](https://github.com/ibrahimtemur/ders-calisma-sitesi/actions/workflows/validate.yml/badge.svg)](https://github.com/ibrahimtemur/ders-calisma-sitesi/actions/workflows/validate.yml)
[![Live Demo](https://img.shields.io/badge/Vercel-Live%20Site-000000?logo=vercel&logoColor=white)](https://ders-calisma-sitesi-xi.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
![Vanilla JS](https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20Vanilla%20JS-f7df1e?logo=javascript&logoColor=black)
![Offline First](https://img.shields.io/badge/Offline--First-file%3A%2F%2F%20Ready-10b981)

[Canlı Site](https://ders-calisma-sitesi-xi.vercel.app) · [Özellikler](#özellikler) · [Ders Kapsamı](#ders-kapsamı) · [Doğrulama](#doğrulama-ve-geliştirme) · [Proje Yapısı](#proje-yapısı)

</div>

---

## Genel Bakış

Bu depo, 5 bilgisayar mühendisliği dersi için **yalnızca ilgili ders kaynaklarından** (PDF, PPTX, DOCX, CSV, TXT) üretilmiş özetleri, alıştırmaları, 5'er adet deneme sınavını ve çift yüz yazdırılabilir A4 çalışma notunu sunan **saf statik** bir web uygulamasıdır.

- **İnternet gerektirmez:** `site/index.html` dosyasına çift tıklandığında (`file://`) harici CDN veya `fetch` kullanmadan eksiksiz çalışır.
- **Kapalı kaynak ilkesi:** Tüm özet, soru, cevap ve açıklamalar doğrudan ilgili dosya ve sayfa/slayt referansı taşır.
- **Gizlilik:** Ham ders klasörleri, PDF/PPTX/DOCX kaynakları, not/oturma listeleri ve ortam değişkenleri `.gitignore` ile repo dışında tutulur.

## Özellikler

- **Yapılandırılmış Ders Özetleri:** Konu başlıkları, tanımlar, formüller ve sınavda öne çıkan noktalar (`isNew` rozetiyle güncel eklemeler işaretli).
- **Konu Bazlı Alıştırmalar:** Cevap ve Türkçe açıklama (İngilizce teknik terimlerle) varsayılan olarak gizli; kontrol sonrası açılır.
- **5 Deneme Sınavı / Ders:** Dersin sınav formatına uygun çoktan seçmeli, klasik senaryo (rubrikli), çok şıklı sayısal ve karma sınavlar.
- **Yerel KaTeX Desteği:** Matematiksel ifadeler `site/vendor/katex/` altındaki yerel kopyayla sıfır CDN bağımlılığıyla render edilir.
- **Çift Yüz A4 Kopya Kağıdı (`CSE309`):** `priority: 1` (ön yüz) ve `priority: 2–3` (arka yüz) dengeli dağılım, dönem (`period`) etiketi ve yazdırma önizlemesi.
- **Otomatik Şema Doğrulama (CI):** Her `push` ve `pull_request` işleminde GitHub Actions üzerinden `node scripts/validate_data.js` çalışır.

## Ders Kapsamı

| Ders | Türkçe Adı | Sınav Tarihi | Format | Özet | Alıştırma | Deneme |
| :--- | :--- | :---: | :--- | :---: | :---: | :---: |
| **CSE317** | Nümerik Analiz | 11 Oca 2027 (`16:00–17:30`) | 5×5 çok şıklı (`a-b-c`) | 13 | 50 | 5 |
| **CSE305** | Yazılım Mühendisliği | 15 Oca 2027 (`08:30–10:00`) | 5×5 senaryo klasik (rubrikli) | 13 | 50 | 5 |
| **CSE414** | Sistem Analizi ve Tasarım | 18 Oca 2027 (`15:30–17:00`) | 5×25 çoktan seçmeli | 7 | 52 | 5 |
| **CSE309** | Bilgisayar Mimarisi | 21 Oca 2027 (`15:45–17:15`) | 5×15 karma + çift yüz A4 | 8 | 48 | 5 |
| **CSE321** | Proje Yönetimi ve Müh. Ekonomisi | 22 Oca 2027 (`14:30–16:00`) | 5×25 çoktan seçmeli | 21 | 48 | 5 |

*Toplam: **62 özet kartı**, **248 alıştırma**, **25 deneme sınavı**.*

## Hızlı Başlangıç

Kurulum veya derleme adımı gerekmez:

```bash
git clone https://github.com/ibrahimtemur/ders-calisma-sitesi.git
cd ders-calisma-sitesi
```

`site/index.html` dosyasını herhangi bir tarayıcıda doğrudan açmanız yeterlidir.

## Doğrulama ve Geliştirme

Veri bütünlüğü, benzersiz kimlikler, kaynak referansları ve puan toplamları Node.js ve Python betikleriyle denetlenir:

```bash
# 1. Şema, id tekilliği, kaynak alanı ve puan doğrulaması (Node built-in, bağımlılıksız)
node scripts/validate_data.js

# 2. Bir dersin manifest, sayfa aralığı, KaTeX, dil ve isim sızıntısı denetimi
python scripts/verify_course.py --course cse305 --check-clean
python scripts/verify_course.py --course cse414 --check-clean

# 3. Kaynak klasöründen SHA-256 manifest üretme ve metin/OCR çıkarma
python scripts/extract_course_sources.py --course-dir "<ders_klasörü>" --course-code "<ders>" --manifest-out "site/kaynaklar/<ders>.json"
```

## Proje Yapısı

```text
.
├── .github/workflows/validate.yml   # GitHub Actions veri doğrulama CI
├── scripts/
│   ├── validate_data.js             # Şema ve bütünlük doğrulayıcı
│   ├── verify_course.py             # Kaynak, KaTeX, dil ve hijyen denetimi
│   ├── extract_course_sources.py    # SHA-256 manifest & PDF/PPTX/OCR çıkarıcı
│   └── README.md                    # Yardımcı araç kullanım notları
├── site/                            # Vercel'e gönderilen tek klasör
│   ├── index.html                   # Uygulama giriş noktası (file:// uyumlu)
│   ├── assets/                      # Stil ve uygulama mantığı
│   ├── data/                        # courses.js ve ders veri dosyaları (<ders>.js)
│   ├── kaynaklar/                   # Dosya adı ve SHA-256 kaynak manifestleri
│   ├── vendor/                      # Yerel KaTeX kopyası (CDN'siz)
│   └── envanter.md                  # Kaynak envanter notları
├── AGENTS.md                        # Proje kuralları ve iş akışı
├── DESIGN.md                        # Tasarım ilkeleri
└── LICENSE                          # MIT Lisansı
```

> **Not:** Ders klasörleri (`CSE305/`, `CSE309/`, `CSE317/`, `CSE321/`, `CSE414/`), ham PDF/PPTX/DOCX dosyaları ve `.env` dosyaları `.gitignore` altındadır ve bu depoda barındırılmaz.

## Lisans

Bu depo [MIT Lisansı](LICENSE) ile lisanslanmıştır.
