---
name: kaynak-guncelle
description: >-
  Bir ders klasörünü site/kaynaklar/<ders>.json dosyasındaki dosya adı ve
  SHA-256 hash listesiyle karşılaştırır; yalnızca yeni ve değişen dosyaları
  okuyup özetlere, alıştırmalara, 5 deneme sınavına ve CSE309 ise A4 kopya
  kağıdına işler. Sınav soru sayısını korur, eklenen/değişenleri YENİ olarak
  işaretler, dokunulmayan soruların kimliğini korur, dogrulama çalıştırır ve
  commit/push/deploy yapar. Kullanıcı "Yeni sunum ekledim, kaynakları dahil et"
  dediğinde kullanılır.
---

# Kaynak Güncelleme (`kaynak-guncelle`)

Dönem içinde bir dersin klasörüne yeni sunum, ödev veya sınav eklendiğinde ya da mevcut bir dosya değiştiğinde tüm site içeriğini kontrollü ve artımlı (incremental) biçimde günceller.

## Zorunlu Kurallar

- **Tek Ders:** Aynı anda yalnızca güncellenen tek ders üzerinde çalışılır.
- **Salt Okunur Ders Klasörü:** Ders klasöründe hiçbir değişiklik yapılmaz.
- **Sadece Farkı Oku:** Hash'i değişmeyen mevcut dosyalar tekrar okunmaz; yalnızca yeni eklenen ve hash'i değişen dosyalar `kaynak-okuma` ile okunur.
- **Sınav Formatı ve Soru Sayısı Sabit Kalır:**
  - `CSE414` / `CSE321`: 5 deneme × 25 test sorusu
  - `CSE317`: 5 deneme × 5 ana soru (`a-b-c`)
  - `CSE309`: 5 deneme × 15 soru (8 çoktan seçmeli + 4 klasik + 3 problem; en az 3 soru `Homeworks/` türevi)
  - `CSE305`: 5 deneme × 5 senaryo klasik soru
  - Yeni konulara yer açmak için yeni soru ekleyip toplam sayıyı artırma; bunun yerine mevcut denemelerde **fazla temsil edilen (over-represented)** konulardaki soruları belirle ve onların yerine yeni konu sorularını koy.
- **YENİ Etiketi:** Eklenen veya değiştirilen her özet maddesi, alıştırma sorusu, sınav sorusu ve kopya kağıdı maddesi `isNew: true` (arayüzde `"YENİ"` rozeti) olarak işaretlenir. Önceki turdan kalan eski `isNew: true` bayrakları yeni güncelleme başında `false` yapılır (veya yalnızca bu turda değişenler `true` olur).
- **Kimlik (`id`) Koruma:** Dokunulmayan tüm soruların ve maddelerin `id` değeri **kesinlikle aynı kalır**. Değiştirilen soru yerine konan yeni soru, güncellendiğini belirtmek üzere yeni bir kimlik veya versiyon alır (çakışma olmaz).
- **CSE309 Çift Yüz A4 Kuralı:** A4 kopya kağıdı güncelleme sonrası yine **çift yüz tek A4 yaprağına (ön + arka = 2 sayfa)** sığmalıdır; `priority: 1` ön yüzde, `priority: 2–3` arka yüzde dengelenir. Neyi ekleyip (hangi yüze) neyi çıkardığını/kısalttığını kullanıcıya madde madde raporla.

## Adımlar

1. **Hash Karşılaştırması Yap:**
   - İlgili ders klasöründeki tüm dosyaların göreli yolunu ve SHA-256 hash değerini Python ile hesapla.
   - `site/kaynaklar/<ders>.json` dosyasıyla karşılaştır.
   - **Yeni dosyalar**, **değişen dosyalar** (hash farklı) ve **silinen dosyalar** listesini çıkar ve **kullanıcıya raporla**.
   - Değişiklik yoksa işlemi sonlandır ve kullanıcıyı bilgilendir.
2. **Yalnızca Yeni ve Değişen Dosyaları Kayıpsız Oku:**
   - Yalnızca yeni/değişen dosyalar için `kaynak-okuma` akışıyla birincil olarak **`lossless-context-guard` (`lcg_index` + `lcg_read(mode="exact", ocr="auto")`)** kullan (düşük OCR güveninde `preview_image` görsel doğrulamasıyla); okunamayan dosya/sayfa varsa raporla. `lcg_*` erişilemezse yedek olarak `scripts/extract_course_sources.py` kullanılır.
3. **İçerikleri Güncelle (`isNew: true` ile):**
   - **Özetler (`ozet-yazma`):** Yeni dosyalar için özet kartı ekle, değişen dosyaların özetini güncelle; eklenen/değişen maddeleri `isNew: true` yap.
   - **Alıştırmalar (`alistirma-uretme`):** Yeni konulardan alıştırmalar ekle, `isNew: true` yap; dokunulmayanların `id` değerini koru.
   - **5 Örnek Sınav (ilgili sınav skill'i):**
     - Mevcut 5 denemenin konu dağılımını say.
     - Fazla temsil edilen konulardaki soruları seç ve yeni konulardan üretilen sorularla birebir değiştir (toplam soru sayısı ve format değişmez).
     - Yeni/değişen soruları `isNew: true` yap; dokunulmayan soruların `id` değerini koru.
     - Hangi denemede hangi eski sorunun yerine hangi yeni konunun eklendiğini özetle.
   - **A4 Kopya Kağıdı (yalnızca `CSE309`, `kopya-kagidi`):**
     - Yeni kritik formül/tabloları `isNew: true` ile ekle; çift yüz tek A4 yaprağına (ön + arka = 2 sayfa) sığması için düşük öncelikli maddeleri çıkar/kısalt ve **eklenen/çıkarılan listesini (ön/arka yüz belirterek)** kullanıcıya raporla.
4. **Kaynak Takip Dosyasını Güncelle:**
   - `site/kaynaklar/<ders>.json` dosyasını güncel dosya yolları, SHA-256 hash değerleri ve son güncelleme tarihiyle kaydet.
5. **Doğrulama Çalıştır:**
   - `dogrulama` skill'ini çalıştır; tüm yeni/değişen kaynak referanslarını, cevap anahtarlarını ve sayısal hesapları doğrula. Hata varsa düzeltmeden ilerleme.
6. **Commit, Push ve Deploy:**
   - `git status` ile ders klasörlerinin, PDF/PPTX/DOCX dosyalarının ve `.env`/token dosyalarının commit'e girmediğini doğrula.
   - Yalnızca izinli değişiklikleri (`site/` vb.) commit ve push et.
   - Site Vercel'de yayındaysa yalnızca `site/` klasörünü hedefleyerek yeni deploy al.

## Çıktı Raporu

İşlem bitiminde kullanıcıya şu özeti sun:
- Yeni / değişen / silinen kaynak dosya listesi
- Özet, alıştırma ve sınavlardaki değişiklik özeti (hangi denemede hangi konudan yer açıldığı)
- CSE309 ise A4 kopya kağıdına ne eklendiği ve ne çıkarıldığı
- `dogrulama` sonucu, commit hash'i ve (varsa) güncel deploy durumu
