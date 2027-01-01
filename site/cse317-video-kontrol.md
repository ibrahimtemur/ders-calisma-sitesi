# CSE317 · Eklenen 24 videonun içerik kontrolü

[İkinci incelemede](cse317-video-kontrol-2.md) daha önce ek örneklere alınan dört farklı çözüm de listeden çıkarıldı. Aşağıdaki tablo ilk incelemenin sonuçlarını gösterir.

İlk listedeki 24 video için ilgili anlatım bölümleri sunumlarla karşılaştırıldı. 23 videoda zaman damgalı konuşma dökümü, 17. videoda YouTube önizleme kareleri kullanıldı. Bağlantılar örnek kontrol anlarını açar. Videolar baştan sona izlenmedi.

**Eşleşiyor** ilgili işlemin gösterildiğini, **Kısmi** yalnız belirtilen kısmın kullanılabileceğini gösterir. Ek örneklere taşınan videolar final sayacına dahil değildir. Sayfalar karşılaştırılan sunuma aittir.

11 eşleşme, 8 kısmi eşleşme, 4 ek örnek ve 1 çıkarılan video var. Newton başlangıç testi (10, s. 31), ilk türev için merkezî fark tablosu (11, s. 8–13), yüksek mertebeli katsayılar (11, s. 23) ve tek aralıklı integral hata terimleri (12, s. 28–30) için doğrudan sunumu kullan.

## 10_Root_finding_2025.pdf

| No | İlk listedeki ders | Sayfa | Video | Sonuç | İçerikte görülen işlem |
|---|---|---|---|---|---|
| 1 | Ortalama Değer Teoremi (MVT) | 7 | [02:50](https://www.youtube.com/watch?v=5LkxLs8MiMs&t=170s) | Eşleşiyor | Kiriş eğiminden ortalama değer teoremine geçiyor. İç aralıkta türevlenebilirlik koşuluna dikkat et. |
| 2 | İkiye bölme · Minimum iterasyon sayısı | 24–26 | [09:30](https://www.youtube.com/watch?v=CGko1TkFMBU&t=570s) | Kısmi | Aralık uzunluğu 1 ve tolerans 10⁻³. Video 10 adım sayıyor. Sunumdaki 2ⁿ⁺¹ sınırında son indis n = 9. |
| 3 | Newton-Raphson için yakınsama koşulu (HI) | 31, 61–70 | [02:42](https://www.youtube.com/watch?v=xv-lI1yWapU&t=162s) | Ek | Newton adımını g(x) olarak yazıp ∣g′∣ < 1 koşuluna geçiyor. S. 31’deki başlangıç noktası testini göstermiyor. |
| 4 | Katlı kökler ve kök mertebesi (EN) | 35–38 | [02:50](https://www.youtube.com/watch?v=Is7tYUTUZOE&t=170s) | Eşleşiyor | Türevlerle kökün katını belirliyor. 17:00 civarında örnek var. |
| 5 | Newton yönteminin yakınsaması (EN) | 39–41 | [09:07](https://www.youtube.com/watch?v=IPP1p0NKdeo&t=547s) | Kısmi | Taylor açılımıyla basit kökte ikinci mertebeyi çıkarıyor. Katlı kök için sonraki videoya geç. |
| 6 | Secant yönteminin yakınsama mertebesi (EN) | 51–54 | [09:02](https://www.youtube.com/watch?v=fUkjffxUTuA&t=542s) | Eşleşiyor | Mertebe denklemi p² = p + 1 ve yaklaşık 1,62 sonucu. |
| 7 | Sabit nokta iterasyonunda hata üst sınırı (EN) | 72 | [08:30](https://www.youtube.com/watch?v=JuaFskR8xOA&t=510s) | Eşleşiyor | Ardışık farklardan geometrik toplamla hata sınırına geçiyor. 22:40’ta uygulama var. |

## 11_Numerical_Differentiation_2025.pdf

| No | İlk listedeki ders | Sayfa | Video | Sonuç | İçerikte görülen işlem |
|---|---|---|---|---|---|
| 8 | Sonlu fark formülleriyle sayısal türev uygulamaları | 8–13 | [04:18](https://www.youtube.com/watch?v=pOwjgq91TTI&t=258s) | Ek | Sıcaklık verisine tek taraflı beş nokta formülü uyguluyor. S. 8–13’teki merkezî fark örneğinden farklı. |
| 9 | Çok noktalı sonlu fark formüllerinin türetilmesi | 19–25 | [17:30](https://www.youtube.com/watch?v=0doHzoyubeY&t=1050s) | Kısmi | İkinci türev için merkezî farkı, 41:40 civarında beş noktalı formülü türetiyor. |
| 10 | Merkezî farklarla 1.–4. türevler · MATLAB örneği (ES) | 19 | [03:55](https://www.youtube.com/watch?v=jkSDAvIc-KA&t=235s) | Kısmi | MATLAB ile üçüncü ve dördüncü türev için O(h²) örnekleri. S. 23’teki O(h⁴) formülleri ayrı. |
| 11 | Lagrange ile üç noktalı uç nokta formülünün türetilmesi (EN) | 29–34 | [12:23](https://www.youtube.com/watch?v=uQ6nqeF67Kk&t=743s) | Eşleşiyor | Lagrange polinomunun türevinde x₀ değerini yerine koyup üç noktalı uç formülünü elde ediyor. |

## 12_Numerical_Integration_2025.pdf

| No | İlk listedeki ders | Sayfa | Video | Sonuç | İçerikte görülen işlem |
|---|---|---|---|---|---|
| 12 | Taylor ve Maclaurin serileriyle integral hesabı | 6–7 | [04:31](https://www.youtube.com/watch?v=hE_E8iGbwPI&t=271s) | Kısmi | Maclaurin serisiyle exp(−x²) integralini hesaplıyor. Aralık farklı. Hata tahmini için s. 7’ye bak. |
| 13 | Kesinlik derecesi ve hata (EN) | 23–27 | [05:50](https://www.youtube.com/watch?v=L3aagrGCh-M&t=350s) | Çıkarıldı | Cetvel ve inç üzerinden ölçüm hassasiyetini anlatıyor. Sayısal integrasyonda polinom kesinliğini işlemiyor. |
| 14 | Orta nokta ve yamuk kuralları için hata sınırları (EN) | 43–45 | [00:07](https://www.youtube.com/watch?v=2VUY6PwZnS8&t=7s) | Ek | Bileşik yamuk ve orta nokta için N = 8 alıyor. Orta noktada videodaki 1/24 ile s. 43’teki 1/6 farklı. |
| 15 | Simpson kuralı için hata sınırı (EN) | 46–48 | [00:20](https://www.youtube.com/watch?v=qVXIU6mKank&t=20s) | Eşleşiyor | Bileşik Simpson için n⁴ içeren hata sınırı. 10:30 civarında çift alt aralık sayısı seçiliyor. |
| 16 | Açık ve kapalı Newton–Cotes formülleri (EN) | 31–39 | [10:30](https://www.youtube.com/watch?v=ts-zBjsqiX0&t=630s) | Eşleşiyor | Simpson 3/8 örneğinin ardından 17:30’da aynı sinüs integralini açık kuralla karşılaştırıyor. |
| 17 | Orta nokta Riemann toplamı | 41–43 | [04:20](https://www.youtube.com/watch?v=RwdPD_HN-N4&t=260s) | Kısmi | Dikdörtgenlerin yüksekliklerini orta noktalardan seçiyor. 09:05 civarında sayısal örnek var. Hata terimi için s. 43’e bak. |
| 18 | Bileşik orta nokta kuralı · Örnek (EN) | 41–43 | [03:30](https://www.youtube.com/watch?v=r2IPRJNp3Vc&t=210s) | Kısmi | 14:15’e kadar cos(x) için 1, 2 ve 4 alt aralıkla orta nokta hesabı. Sonraki extrapolation kısmı 13. haftadaki Romberg’den farklı. |

## 13_Eigenvalue_Problem_2025.pdf

| No | İlk listedeki ders | Sayfa | Video | Sonuç | İçerikte görülen işlem |
|---|---|---|---|---|---|
| 19 | 3×3 matrislerde üç farklı özdeğer için özvektörler | 13–18 | [03:30](https://www.youtube.com/watch?v=-8x1TmGxXic&t=210s) | Eşleşiyor | Karakteristik polinomu kuruyor. 07:00’den itibaren üç özdeğer için özvektör sistemlerini çözüyor. |
| 20 | Baskın özdeğer ve Power Method (EN) | 27–35 | [05:45](https://www.youtube.com/watch?v=_PDyi5BVY-E&t=345s) | Eşleşiyor | Özdeğer oranlarının kuvvetleriyle baskın bileşenin nasıl kaldığını gösteriyor. |
| 21 | Power Method · Öklid normu ile ölçekleme (EN) | 36–41 | [02:00](https://www.youtube.com/watch?v=jwDWRXI9r8E&t=120s) | Eşleşiyor | (2, 1) vektörünü √5 ile ölçekliyor. 04:28’de iç çarpımdan 2,8 tahminini buluyor. |
| 22 | Power Method · En büyük mutlak değerli bileşenle ölçekleme (EN) | 42–47 | [06:00](https://www.youtube.com/watch?v=iaW0IOE5wPs&t=360s) | Kısmi | 06:45’e kadar en büyük mutlak değerli bileşenle ölçeklemeyi izle. Sonraki özdeğer tahmininde farklı bir oran kullanılıyor. |
| 23 | Inverse Power Method · Örnek (EN) | 54–59 | [03:02](https://www.youtube.com/watch?v=PQugU4UBzDc&t=182s) | Ek | Tersi açıkça hesaplıyor, sonra Rayleigh oranını kullanıyor. Sunumdaki sistem çözümü ve ters ölçek için 14. haftanın ilk videosunu izle. |

## 14_Symmetric_Eigenvalue_Problem_2025.pdf

| No | İlk listedeki ders | Sayfa | Video | Sonuç | İçerikte görülen işlem |
|---|---|---|---|---|---|
| 24 | Inverse Power Method · Görsel tekrar (EN) | 2–8 | [01:37](https://www.youtube.com/watch?v=--V0tnrUOfo&t=97s) | Eşleşiyor | Ay = v sistemini LU ile çözüyor, işaretli baskın bileşene bölüp tersini özdeğer tahmini olarak alıyor. |

## Değişiklikler

13. sıradaki ölçüm videosunun yerine **grasp · Newton Cotes formulas and the degree of exactness** eklendi. Önizleme karelerinde [tek terimlilerle test](https://www.youtube.com/watch?v=3suFf4sOtnM&t=50s), [Newton–Cotes tablosu](https://www.youtube.com/watch?v=3suFf4sOtnM&t=285s) ve [kesinlik sorusu](https://www.youtube.com/watch?v=3suFf4sOtnM&t=450s) görülüyor. Kaynak 12_Numerical_Integration_2025.pdf, s. 23–27.

10_Root_finding_2025.pdf s. 41 için [Maths Visualisation](https://www.youtube.com/watch?v=HGcmFTTwxts&t=190s) eklendi. 04:35 karesinde katlı kökte 1 − 1/m katsayısı gösteriliyor.

7. videonun dili Arapça, 16. videonun dili Urduca. İlk listede ikisi de İngilizce görünüyordu.

Finalin başlangıcı için 07_Interpolation_Approximation_2026.pdf s. 56–72 ile karşılaştırılan iki BUders anlatımı [doğru](https://www.youtube.com/watch?v=DOPSik_WHgw&t=190s) ve [parabol](https://www.youtube.com/watch?v=frTIfua4PNA&t=180s) uydurma denklemlerini gösteriyor. Bu ikisi ilk 24’e dahil değil.
