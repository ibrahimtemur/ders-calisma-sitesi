---
name: sinav-yazilim
description: >-
  CSE305 (Software Engineering) dersi için 5 adet, her biri 5 senaryo tabanlı
  klasik İngilizce sorudan oluşan deneme sınavı üretir. Öğrencinin cevabını
  yazacağı alan, ardından İngilizce örnek cevap, Türkçe açıklama ve öz
  değerlendirme (puanlama) maddeleri sunar.
---

# Yazılım Mühendisliği Sınavı Üretme (`sinav-yazilim`)

Hedef ders: **`CSE305`** (`CSE305 _Software_Engineering`).

## Sınav Formatı ve Kurallar

- **Sınav Sayısı:** Tam olarak **5 deneme sınavı** (`Exam 1` – `Exam 5`).
- **Soru Sayısı:** Her denemede tam olarak **5 klasik soru** (toplam 25 benzersiz senaryo sorusu).
- **Senaryo Tabanlı Tasarım:**
  - Her soru gerçekçi, somut bir yazılım geliştirme olayı/senaryosu (case study) anlatır.
  - Öğrenciden yalnızca ezber tanım değil, derste işlenen kavramları (Process Models, Agile & Scrum, Unified Process, Use Cases, Elaboration & Domain Model, OOAD, GRASP Patterns, Design Concepts & Architecture, Interaction & Class Diagrams, Association/Aggregation/Composition vb.) doğrudan o senaryoya uygulamasını ister.
- **Geçmiş Sınav Tarzı:** Ders klasöründe geçmiş sınav varsa soru tarzı ve puanlama mantığı ondan alınır; geçmiş sınav yoksa dışarıdan sınav tarzı uydurulmaz, ders slaytlarındaki örnek ve senaryo diline sadık kalınır.
- **Dil:**
  - Soru ve senaryo metni: **İngilizce**.
  - Örnek cevap (Model Answer): **İngilizce**.
  - Açıklama: **Türkçe**, teknik terimler **İngilizce**.
  - Öz değerlendirme / puanlama kontrol listesi (Rubric): Türkçe açıklama + beklenen İngilizce teknik terimler ve puan ağırlıkları.
- **Kullanıcı Akışı (Veri Sözleşmesi):**
  1. Kullanıcının kendi cevabını yazacağı metin alanı (arayüzde boş başlar).
  2. Kullanıcı cevabını gönderdikten / kontrol et butonuna bastıktan sonra sırasıyla:
     - **İngilizce örnek cevap (`modelAnswerEn`)**,
     - **Türkçe açıklama (`explanationTr`)**,
     - **Kendini puanlama maddeleri (`rubric` — beklenen maddeler, her birinin puanı ve kaynak referansı)** açılır.
- **Kaynak Gösterimi ve Stabil Kimlik:** Her soru ve her puanlama maddesi `dosya adı + sayfa/slayt numarası` ile kaynak gösterir ve kalıcı `id` (`cse305-e1-q1` gibi) taşır. Denemeler arası senaryo veya konu tekrarı yapılmaz.

## Adımlar

1. `CSE305 _Software_Engineering/` içindeki tüm PDF ve TXT kaynaklarını (varsa geçmiş sınav dahil) incele.
2. 5 deneme × 5 soru için tüm ders konularını kapsayan dengeli bir senaryo planı oluştur.
3. Her soru için:
   - İngilizce vaka/senaryo ve net alt görevler yaz.
   - Ders kaynaklarına birebir dayanan İngilizce örnek cevap yaz.
   - Kavramların senaryoya neden öyle uygulandığını anlatan Türkçe açıklama (İngilizce terimli) yaz.
   - Toplamı sorunun puanına (ör. 20 puan × 5 soru = 100 puan) eşit, net ve işaretlenebilir öz değerlendirme maddeleri (`rubric`) oluştur.
   - Her soru ve rubrik maddesine tam kaynak referansı ekle.
4. `site/data/cse305.js` içine kaydet.

## Doğrulama

- Tam olarak 5 deneme ve her denemede 5 senaryo tabanlı klasik soru (toplam 25) olduğunu kontrol et.
- Her soruda `modelAnswerEn`, `explanationTr`, `rubric` (toplam puanı tutarlı) ve `source` alanlarının eksiksiz olduğunu doğrula.
- Kaynakta geçmeyen hiçbir yazılım mühendisliği kalıbı veya diyagram kuralı eklenmediğini kontrol et.
