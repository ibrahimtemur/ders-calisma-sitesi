<div align="center">

# Ders Çalışma Sitesi

**Beş bilgisayar mühendisliği dersi için çevrimdışı çalışma ve deneme sınavları.**

[![Validate Data](https://github.com/ibrahimtemur/ders-calisma-sitesi/actions/workflows/validate.yml/badge.svg)](https://github.com/ibrahimtemur/ders-calisma-sitesi/actions/workflows/validate.yml)
[![Live Demo](https://img.shields.io/badge/Vercel-Live%20Site-000000?logo=vercel&logoColor=white)](https://ders-calisma-sitesi-xi.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
![Vanilla JS](https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20Vanilla%20JS-f7df1e?logo=javascript&logoColor=black)
![Offline First](https://img.shields.io/badge/Offline--First-file%3A%2F%2F%20Ready-10b981)

[Canlı Site](https://ders-calisma-sitesi-xi.vercel.app) · [Özellikler](#özellikler) · [Ders Kapsamı](#ders-kapsamı) · [Doğrulama](#doğrulama-ve-geliştirme) · [Proje Yapısı](#proje-yapısı)

</div>

---

## Genel Bakış

[site/index.html](site/index.html) dosyasını tarayıcıda açarak çalışmaya başlayabilirsiniz. Özetler, alıştırmalar, sınavlar ve CSE309 A4 notları internet bağlantısı olmadan çalışır. Matematik gösterimi için yerel KaTeX kullanılır.

Özetler ve sorular yalnızca ilgili dersin belgelerinden hazırlanır. Her madde, dosya adı ve sayfa, slayt veya ilgili metin konumuyla kaynağına bağlanır. [Kaynak envanterinde](site/envanter.md) 70 belge kayıtlıdır. Bunların 64'ü özete dahildir. Dördü yalnızca bağlam sağlar, biri kapsam dışıdır ve biri mükerrer kopyadır.

## Özellikler

- **Çalışma konsolu** yaklaşan sınavı öne çıkarır. Dersleri tarihe veya koda göre sıralayabilir, sınav tarihini düzenleyebilir ve koyu veya açık tema seçebilirsiniz.
- **Özetler** konu başlıklarını, tanımları, formülleri ve sınavda öne çıkan noktaları bir araya getirir. Son güncellemede değişen maddeler `YENİ` etiketi taşır.
- **Alıştırmalar ve denemeler** İngilizce sorularla çalışmanızı sağlar. Çoktan seçmeli sorularda yanlış yanıtın nedenini Türkçe görebilir, açık uçlu soruları örnek cevap ve puanlama ölçütleriyle değerlendirebilirsiniz.
- **Sınav gezgininde** önceki ve sonraki soru için yön tuşlarını, işaretlemek için `F` tuşunu kullanabilirsiniz. Telefonda gezgin alt çubuktan açılır.
- **CSE309** için vize öncesi ve sonrası filtreleri vardır. Her denemede en az üç soru ödevlerden türetilir. A4 notlarının ön yüzünde 23 kritik madde, arka yüzünde 16 ek madde bulunur.
- **CSE317** finali 9. haftada Least Squares ile başlar (07 numaralı sunum, s. 56–72). Final filtresinde 6 özet, 41 alıştırma ve 84 video bulunur. 1. ve 4. denemelerde en küçük kareler sorusu vardır. Zaman damgalı inceleme raporları [ilk 24 video](site/cse317-video-kontrol.md) ve [diğer 59 video](site/cse317-video-kontrol-2.md) için ayrı tutulur. Önceki konulara Vize ve tekrar bölümünden ulaşabilirsiniz. Plan ve izleme işaretleri çevrimdışı kullanılabilir. Oynatma internet gerektirir. `file://` üzerinden açıldığında bağlantılar YouTube'a yönlendirir. Yayındaki sitede gömülü oynatıcı yalnızca oynatma başlatıldığında yüklenir.

Tema, tarih değişiklikleri, cevaplar ve izleme ilerlemesi tarayıcının `localStorage` alanına kaydedilir. Yerel dosya ile yayındaki site bu kayıtları paylaşmaz.

## Ders Kapsamı

| Ders | Türkçe adı | Final tarihi | Her denemenin içeriği | Özet | Alıştırma | Deneme |
| :--- | :--- | :--- | :--- | ---: | ---: | ---: |
| **CSE317** | Nümerik Analiz | 11 Oca 2027 · 16:00–17:30 | 5 sayısal soru, her biri a/b/c | 15 | 72 | 5 |
| **CSE305** | Yazılım Mühendisliği | 15 Oca 2027 · 08:30–10:00 | 5 senaryo, puanlama ölçütleriyle | 13 | 50 | 5 |
| **CSE414** | Sistem Analizi ve Tasarım | 18 Oca 2027 · 15:30–17:00 | 25 çoktan seçmeli soru | 7 | 52 | 5 |
| **CSE309** | Bilgisayar Mimarisi | 21 Oca 2027 · 15:45–17:15 | 8 test, 4 klasik, 3 problem | 9 | 54 | 5 |
| **CSE321** | Proje Yönetimi ve Mühendislik Ekonomisi | 22 Oca 2027 · 14:30–16:00 | 25 çoktan seçmeli soru | 21 | 48 | 5 |
| **Toplam** | | | **375 ana soru** | **65** | **276** | **25** |

Tarihler ve içerik sayıları [ders kataloğundan](site/data/courses.js) alınır. CSE317'nin 75 alt sorusu ana soru toplamına ayrıca eklenmez.

## Hızlı Başlangıç

Özel depoya erişiminiz varsa aşağıdaki komutlarla yerel kopyayı alabilirsiniz.

```bash
git clone https://github.com/ibrahimtemur/ders-calisma-sitesi.git
cd ders-calisma-sitesi
```

`site/index.html` dosyasına çift tıklayın. Siteyi kullanmak için derleme, sunucu veya ham ders belgeleri gerekmez.

## Doğrulama ve Geliştirme

Şema, kimlikler, kaynak alanları, puanlar ve katalog sayıları için proje kökünde Node.js ile aşağıdaki testleri çalıştırın. GitHub Actions, `main` dalına yapılan push ve bu dalı hedefleyen pull request işlemlerinde ilk komutu çalıştırır.

```bash
node scripts/validate_data.js
node scripts/validate_data.js --fixture
```

Kaynak kontrolü için yerel ders klasörleri, Node.js, Python, PyMuPDF, python-pptx ve python-docx gerekir. Her ders ayrı doğrulanır.

```bash
python scripts/verify_course.py --course cse305 --check-clean
python scripts/verify_course.py --course cse309 --check-clean
python scripts/verify_course.py --course cse317 --check-clean
python scripts/verify_course.py --course cse321 --check-clean
python scripts/verify_course.py --course cse414 --check-clean
```

Bu kontroller SHA-256 değerlerini, kaynak konumlarını, sınav biçimini, dil kurallarını, isim sızıntılarını, KaTeX ifadelerini ve geçici dosya temizliğini denetler. İçerik değiştiğinde ayrıca ilgili sayfalar yeniden okunur ve cevaplar bağımsız olarak çözülür.

Kaynak güncellemesinde [proje kurallarını](AGENTS.md) ve [yardımcı araçların kullanımını](scripts/README.md) izleyin. Tek seferde bir derse ait yeni ve değişen belgeleri işleyin. Değişmeyen soru kimliklerini koruyun. Ders verisi, katalog, kaynak kaydı ve envanterin uyumunu kontrol edin.

## Proje Yapısı

| Konum | Görev |
| :--- | :--- |
| [site/index.html](site/index.html) | Statik uygulamanın giriş noktası |
| [site/assets/js/](site/assets/js/) | Hash tabanlı gezinme, yerel kayıtlar ve ekranlar |
| [site/assets/css/](site/assets/css/) | Tema, mobil düzen ve A4 baskı stilleri |
| [site/data/](site/data/) | Ders kataloğu, seçildiğinde yüklenen ders verileri ve `videos.js` çalışma planı |
| [site/vendor/katex/](site/vendor/katex/) | Yerel matematik kütüphanesi ve fontlar |
| [site/kaynaklar/](site/kaynaklar/) | Belge yolları, kapsamları ve SHA-256 değerleri |
| [scripts/](scripts/) | Kaynak çıkarma ve doğrulama araçları |
| [DESIGN.md](DESIGN.md) | Görsel tasarım ve etkileşim kuralları |

Ham ders klasörleri, not ve oturma listeleri ile ortam dosyaları depoya eklenmez. Vercel dağıtımının kökü `site/` klasörüdür. [.vercelignore](site/.vercelignore) envanteri, kaynak kayıtlarını ve örnek veri dosyasını dağıtım dışında bırakır.

## Lisans

Bu depo [MIT Lisansı](LICENSE) ile lisanslanmıştır.
