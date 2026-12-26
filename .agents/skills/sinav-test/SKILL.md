---
name: sinav-test
description: >-
  CSE414 (System Analysis and Design) ve CSE321 (Project Management & Engineering
  Economics) dersleri için 5 adet, her biri 25 çoktan seçmeli sorudan oluşan
  İngilizce deneme sınavı üretir. Soru kalıbı geçmiş sınav ve quizlerden alınır;
  yanlış şık seçildiğinde doğru şıkkın neden doğru, seçilen şıkkın neden yanlış
  olduğu Türkçe açıklanır.
---

# Çoktan Seçmeli Sınav Üretme (`sinav-test`)

Hedef dersler: **`CSE414`** (`CSE414_System_Analysis_and_Design`) ve **`CSE321`** (`CSE321_PM_EE`).

## Sınav Formatı ve Kurallar

- **Sınav Sayısı:** Tam olarak **5 deneme sınavı** (`Exam 1` – `Exam 5`).
- **Soru Sayısı:** Her denemede tam olarak **25 çoktan seçmeli soru** (toplam 125 benzersiz soru).
- **Dil:**
  - Soru kökü ve şıklar: **İngilizce**.
  - Geri bildirim ve açıklamalar: **Türkçe**, teknik terimler **İngilizce**.
- **Soru Kalıbı:** İlgili dersin `Quiz_ve_Sinavlar/` klasöründeki geçmiş sınav ve quizlerin soru stiline, zorluk düzeyine ve ifade biçimine sadık kalınır.
- **Tek Doğru Şık ve Dengeli Dağılım:** Her soruda tartışmasız biçimde **tek bir doğru şık** bulunur. Her denemede ve toplamda doğru şıklar (`correctIndex`) `A/B/C/D` arasında dengeli dağıtılır; şıklar yeniden sıralandığında `optionExplanationsTr` eşleşmesi (`null` değeri yeni doğru şık indeksinde kalacak biçimde) mutlaka korunur.
- **Konu Dengesi ve Tekrarsızlık:**
  - Her 25 soruluk deneme dersin tüm kaynak konularını dengeli temsil eder.
  - 5 deneme arasında aynı soru veya sadece kelimeleri değiştirilmiş kopya soru **bulunmaz**.
- **Şık Bazlı Yanlış Cevap Açıklaması:** Kullanıcı yanlış bir şık işaretlediğinde:
  1. Doğru şıkkın neden doğru olduğu,
  2. Kullanıcının seçtiği yanlış şıkkın neden yanlış olduğu
  açıkça **Türkçe** (teknik terimler İngilizce) gösterilir. Bu nedenle veri yapısında her şık için ayrı açıklama (`optionExplanationsTr`) veya doğru açıklama + her yanlış şık için neden-yanlış açıklaması zorunludur.
- **Kaynak Gösterimi ve Stabil Kimlik:** Her soru `dosya adı + sayfa/slayt numarası` ve kalıcı `id` (`cse414-e1-q01` gibi) taşır.
- **Sayısal Doğrulama (Özellikle CSE321):** Faiz faktörleri, nakit akışı, NPV/IRR, amortisman, muhasebe/finansal oranlar veya zaman değeri hesaplamalarının tamamı **Python ile hesaplanıp doğrulanır** ve dersin `FORMULA_SHEET.pdf` / faiz tablolarındaki yuvarlama kurallarına uyar.

## Adımlar

1. `Quiz_ve_Sinavlar/` içindeki mevcut quiz/sınavları ve formül/tablo belgelerini inceleyerek soru kalıplarını çıkar.
2. Dersin tüm sunum konularını listele ve 5 deneme × 25 soru için konu dağılım matrisi oluştur (her konuya dengeli ağırlık).
3. Soruları üretirken her soru için:
   - İngilizce soru metni ve 4 (veya geçmiş quiz formatındaki sayıda) İngilizce şık yaz.
   - Sayısal sorularda sonucu ve çeldiricileri Python ile hesapla.
   - Doğru şık açıklaması + her yanlış şık için spesifik Türkçe çürütme açıklaması yaz.
   - Tam kaynak bilgisini (`file`, `location`) ekle.
4. `site/data/<ders>.js` içine kaydet.

## Doğrulama

- Tam olarak 5 deneme ve her denemede 25 soru (toplam 125) olduğunu say.
- 5 deneme arasında tekrar soru olmadığını ve `id` değerlerinin benzersiz olduğunu kontrol et.
- Her soruda tüm yanlış şıklar için ayrı Türkçe açıklama bulunduğunu ve doğru şık dağılımının (`A/B/C/D`) dengeli olduğunu doğrula.
- CSE321 hesaplamalarının tamamının Python çıktısıyla eşleştiğini doğrula.
