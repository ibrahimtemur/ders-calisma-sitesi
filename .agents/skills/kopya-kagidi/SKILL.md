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
- **Çift Yüz A4 Yaprağı Kuralı (1 Yaprak = 2 Sayfa):** Hoca önlü arkalı izin verdiği için içerik **çift yüz A4 (`210mm × 297mm`, ön yüz + arka yüz)** olarak hazırlanır. Uzun cümleler ve paragraflar yasaktır; kısa maddeler, formüller, semboller ve kompakt tablolar kullanılır.
- **Ön Yüz / Arka Yüz Dağılımı:**
  - **Ön Yüz (`side: "front"`):** **`priority: 1`** (en kritik, mutlaka yazılacak) temel formüller, tablolar ve ödev kuralları.
  - **Arka Yüz (`side: "back"`):** **`priority: 2`** (yüksek öncelik) ve **`priority: 3`** (yer kalırsa ekle) karşılaştırmalar, dönüşümler, şemalar ve hatırlatıcı notlar — dengeli dağılmış.
- **3 Kademeli Önem Sırası (`priority`):**
  - **`1` (Kritik — Ön Yüz):** Sınavda doğrudan hesaplama veya karar için zorunlu temel formüller, Amdahl/Speedup/CPI denklemleri, kritik tablolar ve ödevlerde sık kullanılan kurallar.
  - **`2` (Yüksek Öncelik — Arka Yüz):** Sık sorulan mimari karşılaştırmalar, istisnalar, dönüşüm kuralları ve yardımcı şemalar.
  - **`3` (Yer Kalırsa Ekle — Arka Yüz):** Hatırlatıcı kısa tanımlar, kenar durumlar ve ek notlar.
- **Dönem Etiketi (`period`):** Final kapsamı henüz kesinleşmediği için her madde vize öncesi / vize sonrası filtrelenebilmesi adına `period` (`"midterm"` | `"final"` | `"both"`) etiketi taşır.
- **Dil:** Kopya kağıdı içeriği (`category`, `content`, `table.head`, `table.rows`) ve yazdırılan A4 sayfa üst başlığı (`FRONT — PAGE 1/2 ...` / `BACK — PAGE 2/2 ...`) **%100 İngilizce** olarak hazırlanır; Türkçe kelime veya Türkçe karakter (`ğ, Ğ, ı, İ, ş, Ş, ç, Ç, ö, Ö, ü, Ü`) içermez. Yalnızca site arayüzündeki filtre/düğme etiketleri Türkçe kalır.
- **Kaynak Gösterimi:** Her blok veya madde `dosya adı + sayfa/slayt numarası` taşır.
- **Çift A4 Oranında Önizleme ve Yazdırma:** Site arayüzünde ön yüz ve arka yüz **ayrı iki A4 oranında (`aspect-ratio: 210 / 297`) önizleme ve yazdırılabilir (`@media print`) sayfa** olarak gösterilir; önem seviyesine (`1` / `1-2` / `1-2-3`) ve döneme (`period`) göre filtreleme desteklenir.

## Veri Alanları (`site/data/cse309.js`)

Her kopya kağıdı öğesi en az şu alanları taşır:
- `id`: Stabil benzersiz kimlik (ör. `cse309-cs-001`)
- `side`: `"front"` | `"back"`
- `priority`: `1` | `2` | `3`
- `period`: `"midterm"` | `"final"` | `"both"`
- `category`: Kısa başlık (ör. `Performance & Amdahl's Law`, `Pipeline`, `Cache`)
- `type`: `"formula"` | `"table"` | `"note"`
- `content`: Kompakt formül/tablo/madde içeriği
- `source`: `{ file: "<dosya adı>", location: "Slayt X" | "Sayfa Y" }`
- `isNew`: `false` (güncellemede eklendiyse `true`)

## Güncelleme Kuralı (`kaynak-guncelle` ile Kullanımda)

- Yeni sunum veya ödev eklendiğinde A4 kopya kağıdı yine **çift yüz tek A4 yaprağına (ön + arka = 2 sayfa)** sığacak şekilde dengelenir.
- Yer açmak için öncelikle arka yüzdeki `priority: 3` (gerekirse düşük etkili `priority: 2`) maddeleri çıkarılır veya kısaltılır.
- **Nelerin eklendiği, hangi yüze konduğu ve nelerin çıkarıldığı/kısaltıldığı** kullanıcıya açıkça raporlanır.

## Doğrulama

- Tüm formüllerin `Presentations/` ve `Homeworks/` kaynaklarıyla birebir tuttuğunu kontrol et.
- İçeriğin ön yüz + arka yüz (2 sayfa / 1 çift yüz A4 yaprağı) olarak taşma yapmadan sığdığını ve ön/arka önizlemenin doğru ayrıldığını kontrol et.
- Her maddenin `side` (`front`/`back`), `priority` (`1`, `2`, `3`), `period` ve `source` alanına sahip olduğunu doğrula.
