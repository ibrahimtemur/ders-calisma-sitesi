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

- **Salt Okunur Klasör:** Ders klasörlerine asla geçici dosya, görsel veya çıktı yazma. Geçici dosyalar gerekiyorsa `.tmp/` veya `%TEMP%` kullan ve işlem sonunda temizle.
- **Hariç Tutulan Dosyalar:** Not listeleri (ör. `CSE317_MT+HW1_Grades.pdf`) ve **sınav salon/oturma listeleri** `excluded` olarak işaretlenir; metin/özet/soru çıkarımına dahil edilmez ve ileride `scripts/verify_course.py` isim sızıntısı taramasında kullanılır.
- **Dış Bilgi Yasağı:** Yalnızca dosya içeriğini çıkar; eksik metni kendi bilginle tamamlama. Yalnızca harici URL içeren dosyalar (ör. `.txt`) internetten çekilmez; içerik türü olduğu gibi raporlanır ve `ozet-yazma` adımında `Satır 1` kaynağıyla not edilir.
- **Sayfa/Slayt Numarası Koruma:** Çıkarılan her içerik bloğunda kaynak dosya adı ve 1-tabanlı sayfa/slayt numarası (ör. `Lecture #2.pptx | Slayt 11`, `03_Errors_Linear_System.pdf | Sayfa 4`) kesin olarak yer almalıdır.

## Adımlar

1. **Dosya Envanteri ve Kalıcı Çıkarıcı Kullanımı:**
   - Tek seferlik çıkarıcı yazmak yerine mevcut kalıcı **`scripts/extract_course_sources.py`** script'ini kullan:
     - Manifest (`site/kaynaklar/<ders>.json`): `python scripts/extract_course_sources.py --course-dir "<ders_klasörü>" --course-code "<ders>" --manifest-out "site/kaynaklar/<ders>.json"`
     - Metin + OCR çıkarma (`.tmp/`): `python scripts/extract_course_sources.py --course-dir "<ders_klasörü>" --extract-out ".tmp/<ders>_text" --ocr-images`
     - Sayfa aralığı okuma: `python scripts/extract_course_sources.py --read ".tmp/<ders>_text/<dosya>.txt" --start-page 1 --end-page 20`
   - Hedef ders klasöründeki tüm dosyaları (`Sunumlar/`, `Homeworks/`, `Quiz_ve_Sinavlar/`, `Sinav_Calisma/` dahil) alt dizinleriyle listele; not ve sınav salon/oturma listelerini `excluded` olarak işaretle.
   - Desteklenen uzantılar: `.pdf`, `.pptx`, `.docx`, `.txt`, `.csv`.
2. **İki Aşamalı Metin ve OCR Çıkarma (Sayfa/Slayt Bazlı):**
   - **Aşama 1 — Yerel Python Çıkarma (Kırpılmasız):**
     - Büyük dosyaları kırpılma olmadan sayfa/slayt bazlı yerel Python çıkarıcısıyla (`pymupdf` + `python-pptx` + `python-docx`) parçalayarak oku.
     - **PDF (`.pdf`):** Her sayfanın metnini 1-tabanlı sayfa numarasıyla (`Sayfa 1`, `Sayfa 2`, ...) çıkar.
     - **PPTX (`.pptx`):** Her slaydı başlık, gövde metni, tablo hücreleri, gruplanmış şekil metinleri ve konuşmacı notlarıyla (`notes_slide`) birlikte çıkar.
     - **DOCX (`.docx`) / TXT (`.txt`) / CSV (`.csv`):** Paragraf, tablo veya satır yapısını koruyarak oku.
   - **Aşama 2 — Hedefli Lokal OCR (`rapidocr-onnxruntime`):**
     - Metin + konuşmacı notu çıkarıldıktan sonra hâlâ boş veya az metinli olup **diyagram, formül veya tablo** içeren sayfa/slaytları yüksek çözünürlüklü PNG görsele (**en az 200 DPI**) çevir ve lokal OCR (`rapidocr-onnxruntime`) ile oku.
   - **Aşama 3 — Doğrudan Görsel Doğrulama (Yedek Adım):**
     - Özellikle **matematiksel formüllerde (`CSE317`)** ve **devre/mimari diyagramlarında (`CSE309`)** OCR çıktısı bozuk veya eksik kalırsa, ilgili sayfayı görsele çevirip **doğrudan görsel olarak oku ve doğrula**.
   - **Kesin Okunamayanlar:** Her iki yöntemle de kesin okunamayan sayfaları **asla uydurma**; envanterde ve ilgili çıktıda raporla.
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
