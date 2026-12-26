# Kalıcı Yardımcı Script'ler (`scripts/`)

Bu klasör, `AGENTS.md` Kural 11 uyarınca tekrar kullanılacak kalıcı geliştirme ve doğrulama araçlarını barındırır. Git reposuna commit edilir ancak Vercel'e gönderilmez (yalnızca `site/` yayınlanır).

## Script Listesi

- **`validate_data.js`**: `site/data/*.js` ders verilerinin şema uyumluluğunu, `id` tekilliğini, zorunlu `source` alanlarını, rubrik/sınav puan toplamlarını ve `CSE309` `period`/`side` kurallarını doğrular.
  - Ders verileri: `node scripts/validate_data.js`
  - Örnek yer tutucu veri: `node scripts/validate_data.js --fixture`
- **`extract_course_sources.py`**: Salt okunur ders klasörünü tarayarak SHA-256 hash manifesti (`site/kaynaklar/<ders>.json`) üretir ve PDF sayfalarını (gerekirse 200 DPI `rapidocr-onnxruntime` ile) `.tmp/` altına sayfa etiketli metin olarak çıkarır.
  - Manifest: `python scripts/extract_course_sources.py --course-dir "<ders_klasörü>" --course-code "<ders>" --manifest-out "site/kaynaklar/<ders>.json"`
  - Metin çıkarma: `python scripts/extract_course_sources.py --course-dir "<ders_klasörü>" --extract-out ".tmp/<ders>_text" --ocr-images`
  - Sayfa aralığı okuma: `python scripts/extract_course_sources.py --read ".tmp/<ders>_text/<dosya>.txt" --start-page 1 --end-page 20`
- **`verify_course.py`**: `site/data/<ders>.js` ve `site/kaynaklar/<ders>.json` üzerinde SHA-256 bütünlük, %100 özet kapsamı, hariç/bağlam dosya ve isim sızıntısı, gerçek PDF sayfa aralığı, sınav formatı/kimlik/tekrarsızlık, dil kuralları, KaTeX dengesi, çevrimdışı hijyen ve `.tmp/` temizlik kontrolünü yürütür.
  - Kullanım: `python scripts/verify_course.py --course cse317 [--check-clean]`
