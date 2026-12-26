---
name: sinav-mimari
description: >-
  CSE309 (Computer Architecture) dersi için 5 adet karışık tipte (test, klasik,
  problem) İngilizce deneme sınavı üretir. Vizedeki gibi Homeworks klasöründeki
  Classroom ödev PDF'lerinden türeyen sorular mutlaka yer alır.
---

# Bilgisayar Mimarisi Sınavı Üretme (`sinav-mimari`)

Hedef ders: **`CSE309`** (`CSE309_Computer_Architecture`).

## Sınav Formatı ve Kurallar

- **Sınav Sayısı:** Tam olarak **5 deneme sınavı** (`Exam 1` – `Exam 5`).
- **Sabit Soru Sayısı ve Dağılımı:** Her denemede tam olarak **15 soru** (toplam 75 benzersiz soru):
  1. **8 Çoktan Seçmeli (Test / MCQ):** Kavramsal ve hızlı mimari analiz soruları (tek doğru şık, `A/B/C/D` arasında dengeli doğru şık dağılımı ve her yanlış şık için Türkçe neden-yanlış açıklaması; şıklar yeniden sıralanırsa `optionExplanationsTr` eşleşmesi korunur).
  2. **4 Klasik (Short Answer / Conceptual):** Mimari tasarım kararları, trade-off'lar, bileşen çalışma prensipleri (İngilizce örnek cevap + Türkçe açıklama + puanlama maddeleri).
  3. **3 Problem (Calculation / Design):** Performans, speedup, CPI, Amdahl's Law, veri yolu/pipeline, bellek/cache, sayı sistemleri veya komut kümesi hesaplamaları (adım adım çözüm + Python doğrulaması).
- **Dönem Etiketi (`period`):** Final kapsamı henüz kesinleşmediği için tüm sorular kümülatif (`Lecture #1–#5`, `Homework #1–#3` ve eklenecek yeniler) hazırlanır ve her soru vize öncesi / vize sonrası filtrelenebilmesi için `period` (`"midterm"` | `"final"` | `"both"`) etiketi taşır.
- **Zorunlu Ödev (Homework) Türetmesi:**
  - `Homeworks/` klasöründeki Classroom ödev PDF'lerinden (`Homework #1.pdf`, `Homework #2.pdf`, `Homework #3.pdf` ve sonradan eklenecek tüm ödevler) türeyen **en az 3 soru her denemede mutlaka** yer alır.
  - Ödev soruları birebir kopyalanmak yerine aynı mantık, parametre veya mimari senaryo farklı değerlerle/varyasyonlarla kurgulanır ve hem ilgili ödev PDF'ine hem ilgili ders slaydına kaynak verilir.
- **Dil:**
  - Tüm sorular, şıklar ve örnek cevaplar: **İngilizce**.
  - Tüm açıklamalar (yanlış cevap açıklamaları, çözüm adımları): **Türkçe**, teknik terimler **İngilizce**.
- **Sayısal Doğrulama:** Tüm performans, zamanlama, bit/byte, adresleme, cache ve pipeline hesaplamaları **Python ile doğrulanır**.
- **Kaynak Gösterimi ve Stabil Kimlik:** Her soru `dosya adı + sayfa/slayt numarası` ve kalıcı `id` (`cse309-e1-q01` gibi) taşır. Denemeler arası tekrar yapılmaz.

## Adımlar

1. `Homeworks/` klasöründeki tüm ödev PDF'lerini ve `Presentations/` klasöründeki tüm slaytları `kaynak-okuma` çıktısından incele.
2. Her deneme için sabit bir karışık dağılım belirle (ör. Test + Klasik + Problem) ve her denemeye `Homeworks/` kaynaklı en az birkaç problem/soru yerleştir.
3. Sayısal/mimari problemlerin tamamını Python ile çöz ve ara adımları doğrula.
4. Her soru için kaynak bilgisini (ödevden türeyenlerde hem ödev PDF + sayfa hem sunum + slayt) ekle.
5. `site/data/cse309.js` içine kaydet.

## Doğrulama

- Tam olarak 5 deneme olduğunu ve her denemede **15 soru (8 test + 4 klasik + 3 problem)** bulunduğunu kontrol et.
- Her denemede `Homeworks/` PDF'lerinden türeyen **en az 3 soru** bulunduğunu ve `period` etiketlerinin girildiğini doğrula.
- Tüm sayısal sonuçların Python ile doğrulandığını, MCQ doğru şık dağılımının (`A/B/C/D`) dengeli olduğunu ve denemeler arası tekrar olmadığını kontrol et.
