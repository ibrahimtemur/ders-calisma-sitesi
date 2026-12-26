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
- **Karışık Soru Tipi:** Her deneme sınavı şu 3 soru tipini dengeli biçimde içerir:
  1. **Çoktan Seçmeli (Test / MCQ):** Kavramsal ve hızlı mimari analiz soruları (tek doğru şık, her yanlış şık için Türkçe neden-yanlış açıklaması).
  2. **Klasik (Short Answer / Conceptual):** Mimari tasarım kararları, trade-off'lar, bileşen çalışma prensipleri (İngilizce örnek cevap + Türkçe açıklama + puanlama maddeleri).
  3. **Problem (Calculation / Design):** Performans, speedup, CPI, Amdahl's Law, veri yolu/pipeline, bellek/cache, sayı sistemleri veya komut kümesi hesaplamaları (adım adım çözüm + Python doğrulaması).
- **Zorunlu Ödev (Homework) Türetmesi:**
  - `Homeworks/` klasöründeki Classroom ödev PDF'lerinden (`Homework #1.pdf`, `Homework #2.pdf`, `Homework #3.pdf` ve sonradan eklenecek tüm ödevler) türeyen sorular **her denemede mutlaka** yer alır.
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

- Tam olarak 5 deneme olduğunu ve her denemede 3 soru tipinin de (test, klasik, problem) bulunduğunu kontrol et.
- Her denemede `Homeworks/` PDF'lerinden türeyen soruların bulunduğunu doğrula.
- Tüm sayısal sonuçların Python ile doğrulandığını ve denemeler arası tekrar olmadığını kontrol et.
