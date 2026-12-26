---
name: alistirma-uretme
description: >-
  Ders kaynaklarından konu bazlı İngilizce alıştırma soruları üretir. Cevap ve
  Türkçe açıklama varsayılan olarak gizli tutulur; kullanıcı butona bastığında
  veya yanlış cevap verdiğinde açılır. Her soru ve cevap kaynak gösterir.
---

# Alıştırma Üretme (`alistirma-uretme`)

Bir dersin konularını pekiştirmek için yalnızca ders dosyalarına dayalı, konu bazlı İngilizce alıştırma soruları üretir.

## Zorunlu Kurallar

- **Yalnızca Ders Kaynağı:** Sorular, şıklar, doğru cevaplar ve açıklamalar yalnızca o dersin kaynaklarından çıkarılır. Kaynakta olmayan kavram/örnek uydurulmaz.
- **Dil:**
  - Soru metni ve şıklar (varsa): **İngilizce**.
  - Cevap açıklaması (özellikle yanlış cevapta veya cevabı göster butonunda açılan açıklama): **Türkçe**, teknik terimler **İngilizce**.
- **Gizli Cevap Davranışı:** Cevap ve açıklama başlangıçta gizlidir; arayüzde yalnızca kullanıcı `"Cevabı Göster"` butonuna bastığında veya yanlış bir yanıt seçtiğinde görünür olacak veri yapısında hazırlanır.
- **Kaynak Gösterimi:** Her soru ve cevabı `dosya adı + sayfa/slayt numarası` bilgisini taşır.
- **Stabil Kimlik (`id`):** Her alıştırma sorusu benzersiz ve kalıcı bir `id` taşır (ör. `cse305-ex-001`). `kaynak-guncelle` sırasında dokunulmayan soruların `id` değeri değiştirilmez.

## Soru Tasarımı

1. Konuları dersin sunum/hafta akışına göre grupla.
2. Her konu için öğrencinin temel kavramları, formülleri ve ayrımları test edebileceği dengeli sayıda soru üret (çoktan seçmeli, doğru/yanlış veya kısa yanıt/hesaplama).
3. Çoktan seçmeli sorularda:
   - Yalnızca **tek doğru şık** bulunur.
   - Doğru şıkkın neden doğru olduğu ve yanlış şıkların neden yanlış olduğu Türkçe (İngilizce terimlerle) açıklanır.
   - Doğru cevaplar (`correctAnswer`) tek bir harfe yığılmamalı, şıklar arasında (`A/B/C/D`) dengeli dağıtılmalıdır. Şıklar yeniden sıralanırken `optionExplanationsTr` eşleşmesi (`null` değeri yeni doğru şık indeksinde kalacak biçimde) mutlaka birlikte döndürülür.
4. Sayısal hesaplama içeren alıştırmalarda tüm sonuçlar Python ile doğrulanır.

## Veri Alanları (`site/data/<ders>.js`)

Her alıştırma nesnesi en az şu alanları içermelidir:
- `id`: Stabil benzersiz kimlik
- `topic`: Konu adı
- `type`: `"mcq"` | `"short"` | `"numeric"`
- `question`: İngilizce soru metni
- `options`: (MCQ ise) İngilizce şık listesi
- `correctAnswer`: Doğru şık indeksi/anahtarı veya doğru cevap
- `explanationTr`: Türkçe açıklama (teknik terimler İngilizce; yanlış şık nedenleri dahil)
- `source`: `{ file: "<dosya adı>", location: "Sayfa X" | "Slayt Y" }`
- `isNew`: `false` (yeni eklendiğinde `true`)

## Doğrulama

- Tüm soruların İngilizce, tüm açıklamaların Türkçe (İngilizce terimli) olduğunu kontrol et.
- MCQ doğru şık dağılımının (`A/B/C/D`) dengeli olduğunu ve `optionExplanationsTr` dizisi mevcutsa doğru şık indeksinin `null`/boş olduğunu kontrol et.
- Her sorunun benzersiz `id` ve geçerli `source` alanına sahip olduğunu doğrula.
- Cevapların varsayılan olarak gizli gösterildiğini arayüz veri sözleşmesiyle doğrula.
