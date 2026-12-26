---
name: kaynak-okuma
description: >-
  Ders klasöründeki PDF, PPTX, DOCX, TXT ve CSV kaynak dosyalarından sayfa/slayt
  numaralarını koruyarak metin çıkarır; metin katmanı olmayan taranmış sayfaları
  görsele çevirip OCR ile okur ve okunamayan dosyaları raporlar. Bir dersin
  kaynaklarını ilk kez okurken veya kaynak-guncelle akışında yeni/değişen
  dosyaları işlerken kullanılır.
---

# Kaynak Okuma (`kaynak-okuma`)

Ders klasöründeki tüm kaynak belgeleri **salt okunur** olarak okur, her metin parçasının **dosya adı + sayfa/slayt numarası** bilgisini korur ve okunamayan dosyaları eksiksiz raporlar.

## Zorunlu Kurallar

- **Salt Okunur Klasör:** Ders klasörlerine asla geçici dosya, görsel veya çıktı yazma. Geçici dosyalar gerekiyorsa sistemin geçici dizinini (`%TEMP%`) kullan ve işlem sonunda temizle.
- **Dış Bilgi Yasağı:** Yalnızca dosya içeriğini çıkar; eksik metni kendi bilginle tamamlama.
- **Sayfa/Slayt Numarası Koruma:** Çıkarılan her içerik bloğunda kaynak dosya adı ve 1-tabanlı sayfa/slayt numarası (ör. `Lecture #2.pptx | Slayt 11`, `03_Errors_Linear_System.pdf | Sayfa 4`) kesin olarak yer almalıdır.

## Adımlar

1. **Dosya Envanteri Çıkar:**
   - Hedef ders klasöründeki tüm dosyaları (`Sunumlar/`, `Homeworks/`, `Quiz_ve_Sinavlar/`, `Sinav_Calisma/` dahil) alt dizinleriyle listele.
   - Desteklenen uzantılar: `.pdf`, `.pptx`, `.docx`, `.txt`, `.csv`.
2. **Metin Çıkarma (Sayfa/Slayt Bazlı):**
   - **PDF (`.pdf`):**
     - Önce `tg doc "<dosya_yolu>"` veya Python `pymupdf` (`fitz`) ile her sayfanın metnini sayfa numarasıyla (`Sayfa 1`, `Sayfa 2`, ...) çıkar.
     - Bir sayfada metin yoksa veya anlamlı karakter sayısı çok düşükse (taranmış sayfa / görsel slayt), o sayfayı yüksek çözünürlüklü görsele (PNG, en az 200 DPI) dönüştür ve OCR (`rapidocr-onnxruntime` veya `tg ocr`) ile oku.
     - Görsel tabanlı diyagram, tablo veya formül içeren sayfalarda OCR sonucu bozuksa bunu özellikle not et.
   - **PPTX (`.pptx`):**
     - Python `python-pptx` veya `tg doc` ile her slaydı 1-tabanlı sırasıyla (`Slayt 1`, `Slayt 2`, ...) oku.
     - Slayt başlığı, gövde metni, tablo hücreleri, gruplanmış şekillerdeki metinler ve varsa konuşmacı notlarını (`notes_slide`) dahil et.
     - Slayt içinde yalnızca gömülü görsel varsa (metin kutusu boşsa), görseli çıkarıp OCR ile oku.
   - **DOCX (`.docx`) / TXT (`.txt`) / CSV (`.csv`):**
     - Paragraf, tablo veya satır yapısını koruyarak oku (`tg doc`, `tg data` veya Python `python-docx`).
     - Çok sayfalı DOCX'lerde bölüm/soru numarasını referans olarak kaydet.
3. **Okunamayan Dosyaları ve Sayfaları Raporla:**
   - Şifreli, bozuk, açılamayan veya OCR sonrası bile okunamayan dosya ya da sayfaları **asla atlama**.
   - İşlem sonunda aşağıdaki biçimde raporla:
     - Dosya adı ve göreli yolu
     - Sorunlu sayfa/slayt numaraları (veya dosyanın tamamı)
     - Hata nedeni (ör. bozuk PDF, metin katmanı yok ve OCR başarısız, şifre korumalı)

## Doğrulama

- Her okunan dosya için toplam sayfa/slayt sayısını kontrol et; atlanan sayfa olmadığından emin ol.
- Çıkarılan tüm blokların `dosya adı + sayfa/slayt numarası` etiketi taşıdığını doğrula.
- Ders klasöründe hiçbir değişiklik yapılmadığını doğrula.
