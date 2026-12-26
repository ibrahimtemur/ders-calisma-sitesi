---
name: dogrulama
description: >-
  Üretilen veya güncellenen ders içeriğindeki her sorunun kaynağını ilgili
  dosyayı tekrar açarak kontrol eder, cevap anahtarını soruyu baştan bağımsız
  çözerek sınar, dil/format/kimlik kurallarını denetler ve hataları raporlar.
  Her ders tamamlandığında ve her kaynak-guncelle sonunda çalıştırılır.
---

# İçerik ve Cevap Doğrulama (`dogrulama`)

Bir dersin `site/data/<ders>.js` içeriğinin kaynaklara sadakatini, cevap anahtarı doğruluğunu ve proje kurallarına uyumunu bağımsız olarak denetler.

## Doğrulama Kapsamı

1. **Kaynak Doğrulaması (Dosyayı Tekrar Açarak):**
   - Her özet maddesi, alıştırma sorusu, sınav sorusu ve kopya kağıdı maddesindeki `source` (`dosya adı + sayfa/slayt numarası`) bilgisini al.
   - İlgili dosyayı ve belirtilen sayfa/slayt numarasını **tekrar açıp** kontrol et:
     - Dosya adı ders klasöründe birebir mevcut mu?
     - Belirtilen sayfa/slayt numarası geçerli aralıkta mı? Virgülle ayrılmış ve aralıklı tüm referanslar (`"Sayfa 5–6, 8, 10"`, `"Satır 1"`) yalnızca ilk sayı üzerinden değil, her bir numara/aralık ayrı ayrı dosyanın gerçek uzunluğuna karşı doğrulanır.
     - Sorudaki/özetteki tanım, formül veya bilgi gerçekten o sayfada/slaytta yer alıyor mu?
   - Kaynakta bulunmayan veya yanlış sayfa/slayt gösteren her maddeyi **hata** olarak işaretle.
2. **Bağımsız Yeniden Çözüm (Cevap Anahtarı Sınaması):**
   - Mevcut cevap anahtarına bakmadan her soruyu **baştan çöz** ve kendi çözümünü kayıtlı cevap anahtarıyla karşılaştır:
     - **Çoktan Seçmeli (`sinav-test`, `sinav-mimari` test, alıştırma):** Tek doğru şık olduğunu, doğru şıkkın işaretlenenle eşleştiğini, doğru şık dağılımının (`A/B/C/D`) dengeli olduğunu (`N >= 8` olduğunda tek bir şıkka yığılma olmadığını) ve her yanlış şıkkın Türkçe açıklamasının (`optionExplanationsTr`, alıştırmalarda alan mevcutsa doğru indekste `null`/boş; sınav MCQ'larında zorunlu) tutarlı olduğunu doğrula.
     - **Sayısal / Mühendislik Hesapları (`CSE317`, `CSE321`, `CSE309` problemler):** Her hesabı **Python ile bağımsız olarak tekrar çalıştır** (`Fraction` veya yüksek hassasiyetli `Decimal`); yalnızca nihai cevap (`answer`) değil, `solutionTr` içindeki **ara adım değerleri ve ara yuvarlama/kesme tutarlılığı** da birebir doğrulanmalı (yuvarlanmış ara değerlerden çıkarma/bölme yapıldığında oluşabilecek farkları önlemek için tam değerler açıkça gösterilmelidir).
     - **Klasik / Senaryo (`CSE305`, `CSE309` klasik):** Örnek cevabın ve rubrik maddelerinin ders kaynaklarıyla çelişmediğini ve rubrik puan toplamının doğru olduğunu doğrula.
3. **Yapısal ve Kural Denetimi:**
   - **Dosya İstisnaları ve İsim Sızıntısı Taraması (Hata Sayılmayacaklar):**
     - Not listeleri (ör. `CSE317_MT+HW1_Grades.pdf`) ve **sınav salon/oturma listeleri** site içeriğinden **hariç tutulur** (`excluded`); içerikte geçmesi veya bu dosyalardaki öğrenci adlarının içerikte sızması kritik **hata**dır (`scripts/verify_course.py` ile `0` sızıntı doğrulanır).
     - `Syllabus` ve `Organizational Issues` dosyaları yalnızca bağlam içindir; özet veya soru üretilmemesi **hata değildir**.
     - Mükerrer dosyalar (`CSE321`: `EngineeringEconomy_SALİHCAN_AYDOĞDU.pdf`, ana kaynak `EngineeringEconomy.pptx`) tekrar özetlenmemesi **hata değildir**.
   - **Sınav formatı ve sıralaması:**
     - `exams` dizisi `site/data/<ders>.js` içinde **`1..5` artan sırada** yazılır (`node scripts/validate_data.js` ile denetlenir).
     - `CSE414` / `CSE321`: 5 deneme × 25 test sorusu
     - `CSE317`: 5 deneme × 5 ana soru × (`a`, `b`, `c`)
     - `CSE309`: 5 deneme × 15 soru (8 test + 4 klasik + 3 problem) + her denemede en az 3 `Homeworks/` türevi soru + çift yüz (ön + arka = 2 sayfa) A4 kopya kağıdı + `period` etiketi
     - `CSE305`: 5 deneme × 5 senaryo klasik soru
   - **Tekrarsızlık ve Kimlik:** Tüm `id` değerleri benzersiz; denemeler arasında tekrar soru yok.
   - **Dil Politikası:** Sorular İngilizce; özetler ve açıklamalar Türkçe (teknik terimler İngilizce). İngilizce metin alanlarında (`question`, `options`, `scenario`, `modelAnswerEn`, `termsEn` ve kısa yanıt `correctAnswer`) Türkçe karakter (`ğ, Ğ, ı, İ, ş, Ş, ç, Ç, ö, Ö, ü, Ü`) sızıntısı bulunamaz; buna karşılık disk dosya adlarındaki orijinal karakterler (ör. `ı`) `source.file` ve `summary.file` alanlarında birebir korunur.
   - **Çevrimdışı Çalışma ve KaTeX Kontrolü:** `site/data/<ders>.js` geçerli JavaScript sözdizimine sahip, harici `fetch`/CDN bağımlılığı yok; tüm KaTeX ifadeleri yerel `site/vendor/katex/katex.min.js` (`throwOnError: true`) ve `site/assets/js/core.js` satır içi matematik regex'iyle test edilmeli (`0` hata, `0` kapanmamış `$`).
   - **Kalıcı Doğrulama Araçları:** Yeni tek seferlik doğrulayıcı yazmak yerine her ders sonunda `node scripts/validate_data.js` ve `python scripts/verify_course.py --course <ders> --check-clean` çalıştırılır.

## Raporlama Biçimi

Doğrulama sonunda aşağıdaki başlıklarla net bir rapor üret:

- **Kontrol Özeti:** İncelenen ders, toplam özet/alıştırma/sınav sorusu sayısı, doğrulanan kaynak sayısı.
- **Bulunan Hatalar (varsa):** Her hata için tablo halinde:
  - `Kimlik (id)` | `Hata Türü` (Yanlış Kaynak / Hatalı Cevap / Hesap Hatası / Dil İhlali / Tekrar Soru / Format Hatası) | `Detay` | `Gerekli Düzeltme`
- **Sonuç:** `GEÇTİ` (0 kritik hata) veya `BAŞARISIZ` (düzeltme gerekli). Hata varsa düzeltilmeden commit/push/deploy aşamasına geçilmez.
