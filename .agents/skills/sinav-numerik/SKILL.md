---
name: sinav-numerik
description: >-
  CSE317 (Numerical Analysis) dersi için 5 adet, her biri a-b-c alt şıklı 5 ana
  sorudan oluşan İngilizce sayısal deneme sınavı üretir. Tarzı geçmiş sınavlar
  ve hocanın çalışma sorularından alır; yalnızca derste geçen yöntemleri
  kullanır ve her sayısal sonucu Python ile hesaplayıp doğrular.
---

# Nümerik Analiz Sınavı Üretme (`sinav-numerik`)

Hedef ders: **`CSE317`** (`CSE317_Numerical_Analysis`).

## Sınav Formatı ve Kurallar

- **Sınav Sayısı ve Sıralama:** Tam olarak **5 deneme sınavı** (`Exam 1` – `Exam 5`); `exams` dizisi `site/data/cse317.js` içinde **`1..5` artan sırada** (`cse317-e1` .. `cse317-e5`) yazılır.
- **Soru Yapısı:** Her denemede tam olarak **5 ana soru**, her ana soruda **`a`, `b`, `c` alt şıkları** bulunur (deneme başına 15 alt şık, toplam 25 ana soru / 75 alt şık).
- **Dil:**
  - Soru metinleri ve alt şıklar: **İngilizce**.
  - Çözüm açıklamaları ve kavram notları: **Türkçe**, teknik terimler **İngilizce**.
- **Tarz ve Kaynak:** `Sinav_Calisma/` klasöründeki geçmiş sınavlar (`CSE317 - Nümerik Analiz _Arasınav.pdf`, `CSE317_2024_25_fall_Midterm.pdf`, `Cse317_practice.pdf` vb.) ve `Sunumlar/` klasöründeki ders notları esas alınır.
- **Yalnızca Derste Geçen Yöntemler:** Sunumlarda işlenmeyen sayısal yöntemler, farklı varyantlar veya ders dışı teoremler kesinlikle kullanılmaz. Kullanılan her yöntemin kaynak sunumu ve sayfa numarası belirtilir.
- **Zorunlu Python Doğrulaması:**
  - Her sayısal sonuç, ara iterasyon değeri, matris ayrıştırması, hata payı (absolute/relative error), polinom katsayısı, sayısal türev/integral ve özdeğer hesabı **Python scripti (`Fraction` veya yüksek hassasiyetli `Decimal`) çalıştırılarak** elde edilir ve doğrulanır.
  - Yalnızca nihai cevap değil, `solutionTr` içindeki **ara adım ve yuvarlama/kesme tutarlılığı** da Python çıktısıyla birebir karşılaştırılır; yuvarlanmış ara sayılardan fark/bölme yapılıyormuş gibi çelişki oluşmaması için tam hassasiyetli değerler açıkça yazılır.
  - Zihinden veya elle yuvarlama tahmini yapılmaz; anlamlı basamak / ondalık basamak kuralı soruda açıkça belirtilir ve Python çıktısıyla birebir eşleşir.
- **Konu Dengesi ve Tekrarsızlık:** 5 deneme arasında soru/matris/fonksiyon tekrarı yapılmaz; hata analizi, lineer sistemler (Gauss, Pivoting, LU, iteratif yöntemler), interpolasyon/yaklaşım, kök bulma, sayısal türev, sayısal integrasyon ve özdeğer problemleri kaynaklara göre dengeli dağıtılır.
- **Kaynak Gösterimi ve Stabil Kimlik:** Her ana soru ve her alt şık `dosya adı + sayfa/slayt numarası` ile kaynak gösterir ve kalıcı `id` (`cse317-e1-q1` gibi) taşır.

## Adımlar

1. `Sinav_Calisma/` dosyalarını inceleyerek hocanın soru kurgusunu (ör. `a`: yöntem kurulumu/koşul kontrolü, `b`: adım adım iterasyon/hesaplama, `c`: hata analizi veya yöntem karşılaştırması) çıkar.
2. `Sunumlar/` dosyalarından derste öğretilen tam yöntem listesini ve formülleri çıkar.
3. 5 deneme × 5 ana soru için konu dağılım planı yap.
4. Her soru için Python doğrulama scripti yaz ve çalıştır; tüm ara adımları (ör. iterasyon tablosu, $L$ ve $U$ matrisleri, $x^{(k)}$ vektörleri, hata değerleri) Python çıktısından doğrudan al.
5. Her alt şık için İngilizce soru, doğrulanmış sayısal cevap, adım adım Türkçe çözüm açıklaması (teknik terimler İngilizce) ve kaynak bilgisini `site/data/cse317.js` içine kaydet.

## Doğrulama

- Tam olarak 5 deneme (`1..5` artan sırada), her denemede 5 ana soru ve her ana soruda `a`, `b`, `c` alt şıkları olduğunu kontrol et.
- Tüm sayısal cevapların ve `solutionTr` ara adımlarının Python ile bağımsız tekrar çalıştırmada birebir tuttuğunu doğrula.
- Tüm KaTeX ifadelerinin yerel `site/vendor/katex/katex.min.js` (`throwOnError: true`) ve `site/assets/js/core.js` parser'ı ile hatasız parse edildiğini doğrula.
- Kullanılan her yöntemin `Sunumlar/` içindeki ilgili dosya ve sayfa numarasıyla eşleştiğini doğrula.
- `node scripts/validate_data.js` ve `python scripts/verify_course.py --course cse317 --check-clean` komutlarının 0 hata ile geçtiğini doğrula.
