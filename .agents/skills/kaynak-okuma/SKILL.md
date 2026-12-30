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

1. **Kayıpsız Belge Okuma (Birincil — `lossless-context-guard`):**
   - Tüm PDF, PPTX ve DOCX kaynaklarını birincil olarak **`lossless-context-guard`** MCP araçlarıyla oku (`.tmp/` altında geçici metin dökümü üretmez, SHA-256 önbelleğiyle token/zaman tasarrufu sağlar):
     1. **İndeksle:** `lcg_index(path)` ile SHA-256 hash, toplam sayfa/slayt sayısı, başlık haritası ve görsel/OCR aday sayfalarını al.
     2. **Aralıklarla kayıpsız oku:** `lcg_read(path, start, end, mode="exact", ocr="auto")` ile 1'den son sayfaya kadar hiçbir sayfayı atlamadan oku (sayfa/slayt numaraları, konuşmacı notları ve >=200 DPI RapidOCR otomatik korunur).
     3. **Görsel doğrulama (düşük güven yedeği):** `lcg_read` bir sayfa için `preview_image` yolu döndürürse (özellikle `CSE317` formüllerinde ve `CSE309` diyagram/tablolarında), ilgili PNG'yi `read_file` ile doğrudan görsel olarak doğrula.
   - Desteklenen uzantılar: `.pdf`, `.pptx`, `.docx`, `.txt`, `.csv` (küçük `.txt`/`.csv` dosyaları doğrudan `read_file` ile okunabilir).
2. **Manifest Üretimi ve Yedek Çıkarıcı (`scripts/extract_course_sources.py`):**
   - SHA-256 kaynak takip manifesti (`site/kaynaklar/<ders>.json`) her zaman kalıcı `scripts/extract_course_sources.py` ile üretilir:
     - `python scripts/extract_course_sources.py --course-dir "<ders_klasörü>" --course-code "<ders>" --manifest-out "site/kaynaklar/<ders>.json"`
   - **Yalnızca `lcg_*` MCP aracı oturumda erişilemezse** yedek çıkarıcı olarak `scripts/extract_course_sources.py --extract-out ".tmp/<ders>_text" --ocr-images` kullanılır ve işlem bitiminde `.tmp/` silinir.
   - Hedef ders klasöründeki tüm dosyalar (`Sunumlar/`, `Homeworks/`, `Quiz_ve_Sinavlar/`, `Sinav_Calisma/` dahil) alt dizinleriyle taranır; not ve sınav salon/oturma listeleri `excluded` olarak işaretlenir.
   - **Kesin Okunamayanlar:** OCR ve görsel doğrulama sonrası bile kesin okunamayan sayfaları **asla uydurma**; envanterde ve ilgili çıktıda raporla.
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
