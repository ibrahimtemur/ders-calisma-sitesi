# Kalıcı Yardımcı Script'ler (`scripts/`)

Bu klasör, `AGENTS.md` Kural 11 uyarınca tekrar kullanılacak kalıcı geliştirme ve doğrulama araçlarını barındırır. Git reposuna commit edilir ancak Vercel'e gönderilmez (yalnızca `site/` yayınlanır).

## Script Listesi

- **`validate_data.js`**: `site/data/*.js` ders verilerinin şema uyumluluğunu, `id` tekilliğini, zorunlu `source` alanlarını, rubrik/sınav puan toplamlarını ve `CSE309` `period`/`side` kurallarını doğrular. CSE317 finalinde özetlerin, alıştırmaların, denemelerin ve videoların 07 numaralı sunumun 56. sayfasından itibaren 9–14. hafta sırasını ve video sayfa aralıklarını da denetler.
  - Ders verileri: `node scripts/validate_data.js`
  - Örnek yer tutucu veri: `node scripts/validate_data.js --fixture`
- **`extract_course_sources.py`**: Salt okunur ders klasörünü tarayarak SHA-256 hash manifesti (`site/kaynaklar/<ders>.json`) üretir ve PDF sayfalarını (gerekirse 200 DPI `rapidocr-onnxruntime` ile) `.tmp/` altına sayfa etiketli metin olarak çıkarır.
  - Manifest: `python scripts/extract_course_sources.py --course-dir "<ders_klasörü>" --course-code "<ders>" --manifest-out "site/kaynaklar/<ders>.json"`
  - Metin çıkarma: `python scripts/extract_course_sources.py --course-dir "<ders_klasörü>" --extract-out ".tmp/<ders>_text" --ocr-images`
  - Sayfa aralığı okuma: `python scripts/extract_course_sources.py --read ".tmp/<ders>_text/<dosya>.txt" --start-page 1 --end-page 20`
- **`verify_course.py`**: `site/data/<ders>.js` ve `site/kaynaklar/<ders>.json` üzerinde SHA-256 bütünlük, %100 özet kapsamı, hariç/bağlam dosya ve isim sızıntısı, gerçek PDF sayfa aralığı, sınav formatı/kimlik/tekrarsızlık, dil kuralları, KaTeX dengesi, çevrimdışı hijyen ve `.tmp/` temizlik kontrolünü yürütür.
  - Kullanım: `python scripts/verify_course.py --course cse317 [--check-clean]`

## Kaynak kayıtlarını yenileme

Önce güncelleme yapılacak dersin yeni, değişen ve silinen belgelerini belirleyin. Betik hem manifest üretiminde hem metin çıkarımında ders klasörünün adıyla eşleşen `site/kaynaklar/<ders>.json` kaydını okur. Aynı göreli yoldaki belgelerin `excluded`, `context` ve `duplicate` durumlarını korur. Komutta açıkça verilen sınıflandırma önceliklidir.

Yeni veya yeniden adlandırılmış belgeler için sınıflandırmayı kontrol edin. Özel durum belirtilmeyen yeni belgeler kapsama alınır. Her seçenek dosya adı veya klasöre göre göreli yol alır ve birden fazla kez kullanılabilir.

| Seçenek | Kullanım |
| --- | --- |
| `--exclude` | Not, yoklama ve sınav salonu listeleri |
| `--context` | Syllabus ve Organizational Issues belgeleri |
| `--duplicate` | Aynı materyalin ikinci kopyası |

Örneğin CSE317 için ilk kaydı oluştururken iki özel belgeyi şu şekilde belirtin.

```bash
python scripts/extract_course_sources.py --course-dir CSE317_Numerical_Analysis --course-code cse317 --exclude "Sinav_Calisma/CSE317 - Nümerik Analiz _Arasınav.pdf" --context "Sunumlar/1-CSE317-Syllabus_2026.pdf" --manifest-out site/kaynaklar/cse317.json
```

Güncellemeden sonra belge yollarını ve kapsam sayılarını karşılaştırın. `node scripts/validate_data.js` ve `python scripts/verify_course.py --course cse317 --check-clean` komutlarını çalıştırın. Diğer derslerde ilgili ders kodunu kullanın.
