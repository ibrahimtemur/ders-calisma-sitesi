---
name: kopya-kagidi
description: >-
  CSE309 (Computer Architecture) final sınavı için elle tek bir A4 kağıdına
  yazılacak, önem sırasına göre (1-2-3) derecelendirilmiş, kısa, formül ve
  tablo ağırlıklı notlar üretir ve A4 oranında önizleme verisi hazırlar.
---

# A4 Kopya Kağıdı Üretme (`kopya-kagidi`)

Hedef ders: **`CSE309`** (`CSE309_Computer_Architecture`) final sınavı.

## Zorunlu Kurallar

- **Yalnızca Ders Kaynağı:** Tüm formüller, tablolar, bit düzenleri ve kurallar yalnızca `CSE309_Computer_Architecture/` dosyalarından (`Presentations/` ve `Homeworks/`) gelir.
- **Tek A4 Kağıdına Sığma Kuralı:** İçerik elle tek bir A4 sayfasına (`210mm × 297mm`, oran `1 : 1.414`) yazılabilecek yoğunlukta ve uzunlukta olmalıdır. Uzun cümleler ve paragraflar yasaktır; kısa maddeler, formüller, semboller ve kompakt tablolar kullanılır.
- **3 Kademeli Önem Sırası (`priority`):**
  - **`1` (Kritik — Mutlaka Yaz):** Sınavda doğrudan hesaplama veya karar için zorunlu temel formüller, Amdahl/Speedup/CPI denklemleri, kritik tablolar ve ödevlerde sık kullanılan kurallar.
  - **`2` (Yüksek Öncelik):** Sık sorulan mimari karşılaştırmalar, istisnalar, dönüşüm kuralları ve yardımcı şemalar.
  - **`3` (Yer Kalırsa Ekle):** Hatırlatıcı kısa tanımlar, kenar durumlar ve ek notlar.
- **Dil:** Kısa anlatım/etiketler **Türkçe**, teknik terimler ve semboller **İngilizce**.
- **Kaynak Gösterimi:** Her blok veya madde `dosya adı + sayfa/slayt numarası` taşır.
- **A4 Oranında Önizleme:** Site arayüzünde gerçek A4 en-boy oranında (`aspect-ratio: 210 / 297`) çok sütunlu/kompakt önizleme ve önem seviyesine (`1` / `1-2` / `1-2-3`) göre filtreleme/vurgulama desteklenecek şekilde yapılandırılır.

## Veri Alanları (`site/data/cse309.js`)

Her kopya kağıdı öğesi en az şu alanları taşır:
- `id`: Stabil benzersiz kimlik (ör. `cse309-cs-001`)
- `priority`: `1` | `2` | `3`
- `category`: Kısa başlık (ör. `Performance & Amdahl's Law`, `Pipeline`, `Cache`)
- `type`: `"formula"` | `"table"` | `"note"`
- `content`: Kompakt formül/tablo/madde içeriği
- `source`: `{ file: "<dosya adı>", location: "Slayt X" | "Sayfa Y" }`
- `isNew`: `false` (güncellemede eklendiyse `true`)

## Güncelleme Kuralı (`kaynak-guncelle` ile Kullanımda)

- Yeni sunum veya ödev eklendiğinde A4 kopya kağıdı yine **tek A4 sayfasına sığacak** şekilde dengelenir.
- Yer açmak için öncelikle `priority: 3` (gerekirse düşük etkili `priority: 2`) maddeleri çıkarılır veya kısaltılır.
- **Nelerin eklendiği ve nelerin çıkarıldığı/kısaltıldığı** kullanıcıya açıkça raporlanır.

## Doğrulama

- Tüm formüllerin `Presentations/` ve `Homeworks/` kaynaklarıyla birebir tuttuğunu kontrol et.
- İçeriğin tek A4 sayfasına makul el yazısı yoğunluğunda sığdığını ve A4 önizlemesinde taşma yapmadığını kontrol et.
- Her maddenin `priority` (`1`, `2`, `3`) ve `source` alanına sahip olduğunu doğrula.
