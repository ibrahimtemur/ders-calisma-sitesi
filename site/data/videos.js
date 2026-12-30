// Video seçimi sunumlara, haftalık plan 1-CSE317-Syllabus_2026.pdf, Sayfa 4’e dayanır.
// shared bölümü iki sınavda da görünür. İzleme durumu video kimliğiyle tutulur.
window.App.videoWeeks = {
  cse317: [
    {
      week: 1,
      title: "Limit, süreklilik, türev ve matris cebiri",
      sources: ["01_Preliminaries.pdf, Sayfa 3–41"],
      note: "Taylor kalan terimi ve integral biçimi için s. 10–18’i de incele.",
      period: "midterm",
      videos: [
        { id: "t69PeA210U8", title: "Sayısal Analiz Nedir?", channel: "BUders", seconds: 787 },
        { id: "x5gre8Pf-ZY", title: "Limit", channel: "BUders", seconds: 870 },
        { id: "HsQV6bqmetU", title: "Süreklilik", channel: "BUders", seconds: 299 },
        { id: "Qa8A0qjh27Y", title: "Türevin tanımı", channel: "BUders", seconds: 927 },
        { id: "NqCPeLclcys", title: "Taylor ve Maclaurin Seri Açılımları", channel: "BUders", seconds: 1308 },
        { id: "OWF8nwZpTTU", title: "Matris Nedir ve Temel Matris Kavramları Nelerdir?", channel: "BUders", seconds: 696 },
        { id: "OBng_BSid4Y", title: "Matris Çeşitleri", channel: "BUders", seconds: 957 },
        { id: "7Y_nm91IRJU", title: "Bir Matrisin Devriği", channel: "BUders", seconds: 324 },
        { id: "JsB-XP0V3PE", title: "Vektörlerde iç çarpım", channel: "BUders", seconds: 538 },
        { id: "p0wu5mU4JDQ", title: "Matrislerde Toplama, Çıkarma ve Çarpma", channel: "BUders", seconds: 1326 },
        { id: "ndtNgoYqZtU", title: "Determinant Hesaplama", channel: "BUders", seconds: 2323 },
      ]
    },
    {
      week: 2,
      title: "Python, döngüler, listeler ve NumPy",
      sources: ["02_Introduction_to_python.pdf, Sayfa 3–54"],
      note: "Matris çarpımı ve eleman bazlı çarpım s. 43–49’da. İkinci derece denklem ve sonsuz seri kod örnekleri s. 50–54’te.",
      period: "midterm",
      videos: [
        { id: "_wZUNiGtkcw", title: "Bir saatte Python’a giriş", channel: "Kavax", seconds: 3600 },
        { id: "TNGxADic41A", title: "Giriş, koşullar ve döngüler", channel: "GÖR VE “GÖR VE UYGULA” UYGULA", seconds: 724 },
        { id: "CXyJy5xvpNo", title: "Python’da math modülü", channel: "Tirendaz Academy", seconds: 390 },
        { id: "pBMuc4cc_Ck", title: "Listeler", channel: "Python'a Giriş", seconds: 1861 },
        { id: "UeYhBv6hTYE", title: "Çok boyutlu diziler ve matrisler", channel: "Code Cube", seconds: 483 },
        { id: "XSUAFZca7yU", title: "NumPy ile matris işlemleri", channel: "Erkan Sağlık", seconds: 247 },
      ]
    },
    {
      week: 3,
      title: "Sayı gösterimi, hata ve yaklaşım mertebesi",
      sources: ["03_Errors_Linear_System.pdf, Sayfa 3–49", "07_Review2026.pdf, Sayfa 5–9"],
      note: "Ek okuma · Kayan noktalı gösterim, normalizasyon ve basamak kesme s. 9–25, Big O ve Taylor s. 27–34, anlamlı basamak kaybı s. 41–45.",
      period: "midterm",
      videos: [
        { id: "wGvNOMdedrk", title: "Hata Kavramı ve Hata Çeşitleri", channel: "BUders", seconds: 476 },
        { id: "O6VIdgPebVo", title: "Kesme Hatası", channel: "BUders", seconds: 2463 },
        { id: "Kj1tIKdHD-w", title: "Yuvarlama Hatası", channel: "BUders", seconds: 562 },
        { id: "S8H7kmFMULo", title: "Mutlak Hata", channel: "BUders", seconds: 366 },
        { id: "KtXRpu6G6qc", title: "Bağıl Hata", channel: "BUders", seconds: 770 },
        { id: "p2COqQ68D4Q", title: "Anlamlı basamaklar", channel: "Balkan Matematik Akademi Üniversite", seconds: 781 },
      ]
    },
    {
      week: 4,
      title: "Lineer sistemler ve Gauss eliminasyonu",
      sources: ["03_Errors_Linear_System.pdf, Sayfa 50–80"],
      note: "İleri ve geri yerine koyma ile üçgensel sistemler için s. 51–67’ye bak.",
      period: "midterm",
      videos: [
        { id: "eubUCZLftTk", title: "Lineer Denklem Sistemlerinin Sayısal Yöntemler ile Çözüm Teknikleri", channel: "BUders", seconds: 663 },
        { id: "DJ7DoGoU9E0", title: "Lineer Denklem Sistemleri ve Matrisler ile Gösterimi", channel: "BUders", seconds: 966 },
        { id: "HPANC4V4FkA", title: "Elementer satır işlemleri", channel: "BUders", seconds: 1000 },
        { id: "APaxPQTy8HY", title: "Gauss Yok Etme Metodu", channel: "BUders", seconds: 2085 },
      ]
    },
    {
      week: 5,
      title: "Pivot seçimi, LU ve Cholesky ayrışımları",
      sources: ["04_Gauss_Pivoting_LU_r.pdf, Sayfa 4–95", "07_Review2026.pdf, Sayfa 10–19, 31–35"],
      note: "Ölçekli satır pivotlaması ve köşegen baskınlığı için ilk sunumun 31–46. sayfalarını kontrol et. Crout ve LDLᵀ için doğrudan Türkçe video doğrulanamadı (s. 75–78).",
      period: "midterm",
      videos: [
        { id: "DQP8TfrBTjI", title: "Gauss eliminasyonu · Trivial Pivoting", channel: "BUders", seconds: 506 },
        { id: "CFWeBdkjM_0", title: "Gauss eliminasyonu · Partial Pivoting", channel: "BUders", seconds: 654 },
        { id: "P5s14QqvA2o", title: "Gauss eliminasyonunda ölçekleme ve pivotlama", channel: "RecepEdu", seconds: 630 },
        { id: "Nd2UHu-9K3w", title: "A=LU Ayrışımı", channel: "BUders", seconds: 1243 },
        { id: "uf_KyDaPJbI", title: "LU Ayrışımı · Örnek 1", channel: "BUders", seconds: 855 },
        { id: "nqSp6hZkc5M", title: "LU Ayrışımı · Örnek 2", channel: "BUders", seconds: 381 },
        { id: "_k_Kiji71Gk", title: "LU Ayrışımı ile Lineer Denklem Sistemlerini Çözme", channel: "BUders", seconds: 766 },
        { id: "D-VHuSBijbM", title: "Doolittle yöntemi · Örnek", channel: "Halil Hoca İnşaat", seconds: 684 },
        { id: "A2FGdw2ghn0", title: "Pozitif tanımlı ve yarı pozitif tanımlı matrisler", channel: "BUders", seconds: 1302 },
        { id: "uubTwy2SbnM", title: "Cholesky ayrışımı", channel: "BUders", seconds: 1502 },
      ]
    },
    {
      week: 6,
      title: "Matris tersi ve permütasyonlu LU",
      sources: ["01_Preliminaries.pdf, Sayfa 36–41", "05_Permutation_Iterative_2026.pdf, Sayfa 5–37", "07_Review2026.pdf, Sayfa 20–30"],
      period: "midterm",
      videos: [
        { id: "SV682ScLkHQ", title: "Gauss Jordan Yok Etme Metodu", channel: "BUders", seconds: 1010 },
        { id: "LJ3WzHna3SM", title: "Matrislerin Tersini Bulma", channel: "BUders", seconds: 1358 },
        { id: "TvzkTc3x19Y", title: "Ters Matris Yardımıyla Lineer Denklem Sistemlerini Çözme", channel: "BUders", seconds: 1322 },
        { id: "Dqhw6AY_PAk", title: "PA = LU ayrışımı", channel: "BUders", seconds: 2229 },
        { id: "I7ZOVbvCdKw", title: "PA = LU ile denklem sistemi çözümü", channel: "BUders", seconds: 1074 },
      ]
    },
    {
      week: 7,
      title: "Jacobi, Gauss–Seidel ve SOR",
      sources: ["05_Permutation_Iterative_2026.pdf, Sayfa 38–97", "07_Review2026.pdf, Sayfa 36–44"],
      note: "Yakınsama koşullarını ilk sunumdan çalış. SOR için Türkçe video doğrulanamadı. Yöntem ve örnekler ilk sunumda s. 82–97, tekrar sorusu ikinci sunumda s. 42–44.",
      period: "midterm",
      videos: [
        { id: "De3hsj38SQg", title: "Jacobi İterasyon Metodu", channel: "BUders", seconds: 1098 },
        { id: "TJQ5VApvprw", title: "Gauss Seidel İterasyon Metodu", channel: "BUders", seconds: 960 },
      ]
    },
    {
      week: 9,
      title: "Polinom interpolasyonu",
      sources: ["07_Interpolation_Approximation_2026.pdf, Sayfa 3–55", "07_Review2026.pdf, Sayfa 4"],
      note: "Lagrange hata tahmini için ilk sunumda s. 23–24’e bak. Konu vize tekrarında ve 9. hafta planında yer alıyor.",
      shared: true,
      period: "final",
      videos: [
        { id: "X1oYUZppIjI", title: "İnterpolasyona Giriş", channel: "BUders", seconds: 601 },
        { id: "HYPGWUjzx6E", title: "Doğrusal İnterpolasyon Metodu", channel: "BUders", seconds: 888 },
        { id: "cQg8_TAfjns", title: "Doğrusal İnterpolasyon Metodu · Örnek 1", channel: "BUders", seconds: 884 },
        { id: "wTA42kdj4mg", title: "Doğrusal İnterpolasyon Metodu · Örnek 2", channel: "BUders", seconds: 497 },
        { id: "gVlg06B9Fgo", title: "Eğrisel İnterpolasyon Metodu", channel: "BUders", seconds: 1847 },
        { id: "srIPGm2KMiQ", title: "Eğrisel İnterpolasyon Metodu · Örnek 1", channel: "BUders", seconds: 886 },
        { id: "P3izy-Cwy-I", title: "Eğrisel İnterpolasyon Metodu · Örnek 2", channel: "BUders", seconds: 467 },
        { id: "rR9mzBWXVfI", title: "Lagrange İnterpolasyon Polinomları", channel: "BUders", seconds: 2540 },
        { id: "Opb0jIvb10s", title: "Lagrange İnterpolasyon Polinomları · Örnek 1", channel: "BUders", seconds: 287 },
        { id: "--gE0BwuciQ", title: "Lagrange İnterpolasyon Polinomları · Örnek 2", channel: "BUders", seconds: 577 },
        { id: "p4ZR3oVrcl8", title: "Lagrange İnterpolasyon Polinomları · Örnek 3", channel: "BUders", seconds: 1071 },
        { id: "kCrEG6LgFsU", title: "Lagrange İnterpolasyon Polinomları · Örnek 4", channel: "BUders", seconds: 842 },
        { id: "07xMWQj50Os", title: "Lagrange İnterpolasyon Polinomları · Örnek 5", channel: "BUders", seconds: 1141 },
        { id: "8sr57I1zJQA", title: "Newton polinomları ve bölünmüş farklara giriş", channel: "BUders", seconds: 551 },
        { id: "6iXs3byXOzo", title: "Newton bölünmüş farklar formülü", channel: "BUders", seconds: 1787 },
        { id: "52uGSb-vvvQ", title: "Newton bölünmüş farklar · Örnek", channel: "BUders", seconds: 662 },
      ]
    },
    {
      week: 9,
      title: "En küçük kareler yöntemi",
      sources: ["07_Interpolation_Approximation_2026.pdf, Sayfa 56–72"],
      period: "final",
      videos: [
        { id: "CXk30OZwK-Y", title: "En Küçük Kareler Metodu", channel: "BUders", seconds: 2136 },
        { id: "XBG2ZQCpm9k", title: "En Küçük Kareler Metodu ile Eğri Uydurma", channel: "BUders", seconds: 1223 },
        { id: "DOPSik_WHgw", title: "En küçük kareler ile doğru uydurma", channel: "BUders", seconds: 870 },
        { id: "frTIfua4PNA", title: "En küçük kareler ile parabol uydurma", channel: "BUders", seconds: 825 },
        { id: "XdNG8yo-rOA", title: "En Küçük Kareler Metodu · Örnek 1", channel: "BUders", seconds: 856 },
        { id: "h4UDhBKX6Ls", title: "En Küçük Kareler Metodu · Örnek 2", channel: "BUders", seconds: 316 },
        { id: "YdJQRr_lUv8", title: "En Küçük Kareler Metodu · Örnek 3", channel: "BUders", seconds: 431 },
      ]
    },
    {
      week: 10,
      title: "Kök bulma ve sabit nokta iterasyonu",
      sources: ["10_Root_finding_2025.pdf, Sayfa 3–72"],
      note: "Ek okuma · Ortalama Değer Teoremi ve kökün tekliği s. 7–12, Bisection hata sınırı s. 24–26, Newton için yeter koşul, katlı kökler ve yakınsama mertebesi s. 31–49, Secant yakınsaması s. 54, sabit nokta teoremi ve hata sınırı s. 61–72.",
      period: "final",
      videos: [
        { id: "_5pSoqYr5uA", title: "Lineer Olmayan Bir Bilinmeyenli Denklem Nedir?", channel: "BUders", seconds: 623 },
        { id: "3ECo58Gru6k", title: "Lineer Olmayan Bir Bilinmeyenli Denklemlerde Çözüm Durumları", channel: "BUders", seconds: 787 },
        { id: "JQyGeTrkWps", title: "Ara değer teoremi", channel: "BUders", seconds: 453 },
        { id: "psCjvV4Yi64", title: "Kök varlığını ara değer teoremiyle gösterme", channel: "BUders", seconds: 783 },
        { id: "6IMOAUfV1es", title: "İkiye Bölme Metodu", channel: "BUders", seconds: 2075 },
        { id: "qrRKkbtdNbY", title: "İkiye Bölme Metodunda Durma Koşulları", channel: "BUders", seconds: 1566 },
        { id: "_Iia25n1_Gc", title: "İkiye Bölme Metodu · Örnek 1", channel: "BUders", seconds: 1585 },
        { id: "rE81rCrKtHc", title: "İkiye Bölme Metodu · Örnek 2", channel: "BUders", seconds: 1205 },
        { id: "I7zpcF_kmew", title: "Newton Raphson Metodu", channel: "BUders", seconds: 2220 },
        { id: "ePLwYAnGQOw", title: "Newton Raphson Metodu · Örnek 1", channel: "BUders", seconds: 1591 },
        { id: "EXVW1AN2wGI", title: "Newton Raphson Metodu · Örnek 2", channel: "BUders", seconds: 1052 },
        { id: "PVNU3BwxSPE", title: "Kiriş Metodu (Secant)", channel: "BUders", seconds: 1432 },
        { id: "nBAoDpNdxI0", title: "Kiriş Metodu · Örnek 1", channel: "BUders", seconds: 717 },
        { id: "6372CIkm1Z4", title: "Kiriş Metodu · Örnek 2", channel: "BUders", seconds: 760 },
        { id: "El25xqWRlN4", title: "Sabit nokta iterasyonu", channel: "BUders", seconds: 3454 },
        { id: "eBEeRLB75TY", title: "Sabit nokta iterasyonunda durma koşulları", channel: "BUders", seconds: 750 },
        { id: "jJvea8oO4Sc", title: "Sabit nokta iterasyonu · Örnek", channel: "BUders", seconds: 1092 },
      ]
    },
    {
      week: 11,
      title: "Sayısal türev, Richardson ve Euler",
      sources: ["11_Numerical_Differentiation_2025.pdf, Sayfa 3–48"],
      note: "Ek okuma · Merkezî farkların hata mertebeleri ve 2.–4. türev formülleri s. 8–28, merkezî olmayan formüllerin türetimi s. 29–34, genel Richardson extrapolation teoremi s. 36–40.",
      period: "final",
      videos: [
        { id: "q54_HhbMr4I", title: "Sayısal türeve giriş", channel: "BUders", seconds: 1285 },
        { id: "RU4WvtU1g5A", title: "Birinci türev için sonlu fark formülleri", channel: "Enve Dynamics", seconds: 3134 },
        { id: "EUodLr7SXMk", title: "Üç nokta formülleri", channel: "BUders", seconds: 1923 },
        { id: "vBthLUp-5F0", title: "İkinci türev için orta nokta formülü", channel: "BUders", seconds: 665 },
        { id: "J3BvMpuKzYw", title: "Beş nokta formülleri", channel: "BUders", seconds: 1446 },
        { id: "NN5Q_Jprkfs", title: "Richardson extrapolation ile sayısal türev · Örnek", channel: "RecepEdu", seconds: 314 },
        { id: "AgjDi-e10hs", title: "Adi Diferansiyel Denklemlerin Sayısal Yöntemler ile Çözümlerine Giriş", channel: "BUders", seconds: 1300 },
        { id: "Mf1qeE0uK0I", title: "Euler yöntemi", channel: "BUders", seconds: 805 },
        { id: "8ac4-AK4H0w", title: "Euler yöntemi · Örnek 1", channel: "BUders", seconds: 461 },
        { id: "dxGAET-hJQA", title: "Euler Metodu · Örnek 2", channel: "BUders", seconds: 743 },
        { id: "ZXTpcLKjvHw", title: "Euler Metodu · Örnek 3", channel: "BUders", seconds: 392 },
      ]
    },
    {
      week: 12,
      title: "Sayısal integral ve bileşik kurallar",
      sources: ["12_Numerical_Integration_2025.pdf, Sayfa 3–56"],
      note: "Ek okuma · Taylor ile integral s. 6–7, açık ve kapalı Newton–Cotes tanımı ve kuralları s. 18–19 ve 31–39, kesinlik derecesi ve hata tahminleri s. 23–30, bileşik orta nokta/yamuk/Simpson kuralları s. 41–56.",
      period: "final",
      videos: [
        { id: "dwEZmv9YVU4", title: "Sayısal İntegrasyon Kavramı ve Çeşitleri", channel: "BUders", seconds: 583 },
        { id: "VynRtL3I5bI", title: "Newton–Cotes yöntemleri", channel: "RecepEdu", seconds: 669 },
        { id: "p7nCJ958gDU", title: "Sayısal integralde orta nokta yöntemi", channel: "Enve Dynamics", seconds: 2063 },
        { id: "YUgAWPFMYrM", title: "Yamuk Kuralı", channel: "BUders", seconds: 1125 },
        { id: "TRo91HxWbqU", title: "Yamuk Kuralı · Örnek 1", channel: "BUders", seconds: 848 },
        { id: "kfpdR3CLHTI", title: "Yamuk Kuralı · Örnek 2", channel: "BUders", seconds: 332 },
        { id: "1al7Ov3BfJ4", title: "Simpson 1/3 Kuralı", channel: "BUders", seconds: 909 },
        { id: "_x2quxqxuDo", title: "Simpson 1/3 Kuralı · Örnek 1", channel: "BUders", seconds: 556 },
        { id: "8Wge9uNIexs", title: "Simpson 1/3 Kuralı · Örnek 2", channel: "BUders", seconds: 1009 },
        { id: "r9NUTclKTao", title: "Simpson 3/8 Kuralı", channel: "BUders", seconds: 1134 },
        { id: "VFh4Fij6LRg", title: "Simpson 3/8 Kuralı · Örnek 1", channel: "BUders", seconds: 548 },
        { id: "qXBekymaxYY", title: "Simpson 3/8 Kuralı · Örnek 2", channel: "BUders", seconds: 689 },
        { id: "aK-UpHE1BX4", title: "Bileşik yamuk ve Simpson kuralları · Örnek", channel: "Yıldırım Özdemir", seconds: 1132 },
      ]
    },
    {
      week: 13,
      title: "Romberg, özdeğerler ve kuvvet yöntemleri",
      sources: ["13_Eigenvalue_Problem_2025.pdf, Sayfa 3–59"],
      note: "Sunum sırasıyla: Romberg s. 3–8, özdeğer/köşegenleştirme (3×3 örnek) s. 10–19, Gershgorin çemberleri s. 21–25, Power Method s. 27–47 ve Inverse Power Method s. 48–59. Türkçe kaynağı olmayan konularda (EN) işaretli İngilizce ders videoları eklendi.",
      period: "final",
      videos: [
        { id: "pMmPb8V9wu8", title: "Romberg integrasyonu", channel: "RecepEdu", seconds: 548 },
        { id: "M7_Uj42CDq4", title: "Özdeğerler ve özvektörler", channel: "BUders", seconds: 1533 },
        { id: "0b8QoN_26jk", title: "2×2 matrislerde özdeğer ve özvektör bulma", channel: "BUders", seconds: 1197 },
        { id: "2IPZa7o8_8c", title: "Köşegenleştirme", channel: "BUders", seconds: 1198 },
        { id: "j8Is7u_KEmY", title: "Gershgorin teoremi · Kararlılık uygulaması (EN)", channel: "mathworldBD", seconds: 588 },
        { id: "nKd0lu3yThg", title: "Power Method · Örnek (EN)", channel: "Jeffrey Chasnov", seconds: 420 },
        { id: "5dumt6DAo2o", title: "Power Method ve Rayleigh Quotient · Örnek (EN)", channel: "Reindolf Boadu", seconds: 330 },
        { id: "yrlYmNdYBCs", title: "Inverse Power Method (EN)", channel: "Advanced LAFF", seconds: 120 },
        { id: "LHlg_lfihiA", title: "Power Method, Inverse Power ve Rayleigh (EN)", channel: "Oscar Veliz", seconds: 570 },
      ]
    },
    {
      week: 14,
      title: "Simetrik özdeğer problemi, Aitken ve Rayleigh Quotient",
      sources: ["14_Symmetric_Eigenvalue_Problem_2025.pdf, Sayfa 2–39"],
      note: "Sunum sırasıyla: Shifted Inverse Power s. 9–14, Aitken Δ² hızlandırması s. 15–19, simetrik/ortogonal matrisler ve QᵀAQ=D s. 21–31, Rayleigh Quotient Iteration s. 33–39. Türkçe kaynağı olmayan konularda (EN) işaretli İngilizce ders videoları eklendi.",
      period: "final",
      videos: [
        { id: "YjRd8Hrr-0M", title: "Shifted Inverse Power Method (EN)", channel: "Zekeriya ALTAÇ", seconds: 540 },
        { id: "Cd2Nty4V-dk", title: "Shifted Inverse Power Method · Görsel Anlatım (EN)", channel: "Mu Prime Math", seconds: 540 },
        { id: "BTYTj0r5PZE", title: "Aitken Δ² Hızlandırma Yöntemi (EN)", channel: "Oscar Veliz", seconds: 660 },
        { id: "RYsva1tesvg", title: "Aitken Δ² Hızlandırma · Örnek (EN)", channel: "Zekeriya ALTAÇ", seconds: 750 },
        { id: "Jp3s2kSujEM", title: "Simetrik matris", channel: "BUders", seconds: 175 },
        { id: "MpQ0GXEZh4A", title: "Ortonormal baz (taban) nedir?", channel: "BUders", seconds: 240 },
        { id: "T6ua5BJTE6s", title: "Simetrik Matrislerin Ortogonal Köşegenleştirilmesi · QᵀAQ=D (EN)", channel: "Prof. Y", seconds: 360 },
        { id: "Bt8o4Yn-71o", title: "Rayleigh Quotient ve RQM (EN)", channel: "Chris Rycroft · Harvard AM205", seconds: 900 },
        { id: "vKYfyIXdWO0", title: "Rayleigh Quotient Iteration · Örnek (EN)", channel: "Emmanuel Jesuyon Dansu", seconds: 1440 },
      ]
    },
    {
      title: "Matrisler ve ek çözüm yöntemleri",
      period: "extra",
      videos: [
        { id: "xahbkmO6T_4", title: "Elementer Matrisler", channel: "BUders", seconds: 1505 },
        { id: "m8SeZ21cdDE", title: "Elementer Matrislerin Tersini Kısa Yoldan Bulma", channel: "BUders", seconds: 633 },
        { id: "OIz-U_whMy8", title: "Kare Olmayan Matrislerin Tersini Bulma", channel: "BUders", seconds: 1781 },
        { id: "Td0jkOhlLkQ", title: "Cramer Metodu", channel: "BUders", seconds: 1446 },
      ]
    },
    {
      title: "False Position · Ek çalışma",
      note: "BUders oynatma listesinden ek çalışma. Mevcut sunumlarda ayrı bir konu başlığı olarak yer almıyor.",
      period: "extra",
      videos: [
        { id: "BeOCLDTk9cI", title: "Doğrusal İnterpolasyon Metodu", channel: "BUders", seconds: 1866 },
        { id: "9PDG6Mv21-Q", title: "Doğrusal İnterpolasyon Metodunda Durma Koşulları", channel: "BUders", seconds: 977 },
        { id: "6HU7Z0ygqCk", title: "Doğrusal İnterpolasyon Metodu · Örnek 1", channel: "BUders", seconds: 1426 },
      ]
    },
    {
      title: "Diferansiyel denklemlerde Taylor yöntemi · Ek çalışma",
      note: "BUders oynatma listesinden ek çalışma. Mevcut sunumlarda ayrı bir konu başlığı olarak yer almıyor.",
      period: "extra",
      videos: [
        { id: "C3mogvC4p4Y", title: "Taylor Serisi Yöntemi", channel: "BUders", seconds: 1816 },
        { id: "aNZP_uzX9NM", title: "Taylor Serisi Yöntemi · Örnek 1", channel: "BUders", seconds: 741 },
        { id: "Usn6pLAjZ1s", title: "Taylor Serisi Yöntemi · Örnek 2", channel: "BUders", seconds: 733 },
        { id: "jwqzvfwHuZs", title: "Taylor Serisi Yöntemi · Örnek 3", channel: "BUders", seconds: 1004 },
      ]
    },
    {
      title: "Picard iterasyonu · Ek çalışma",
      note: "BUders oynatma listesinden ek çalışma. Mevcut sunumlarda ayrı bir konu başlığı olarak yer almıyor.",
      period: "extra",
      videos: [
        { id: "bbWye4wzt5k", title: "Picard İterasyon Yöntemi", channel: "BUders", seconds: 1028 },
        { id: "zb8QirvpdJo", title: "Picard İterasyon Yöntemi · Örnek 1", channel: "BUders", seconds: 464 },
        { id: "DK_34JuCzCo", title: "Picard İterasyon Yöntemi · Örnek 2", channel: "BUders", seconds: 859 },
        { id: "6ebKwcq00XU", title: "Picard İterasyon Yöntemi · Örnek 3", channel: "BUders", seconds: 1051 },
        { id: "laPvnHtfY-s", title: "Picard İterasyon Yöntemi · Örnek 4", channel: "BUders", seconds: 653 },
      ]
    },
    {
      title: "Runge–Kutta yöntemleri",
      note: "BUders oynatma listesinden ek çalışma. Mevcut sunumlarda ayrı bir konu başlığı olarak yer almıyor.",
      period: "extra",
      videos: [
        { id: "z3aAU99e9Oc", title: "Runge-Kutta Metoduna Giriş", channel: "BUders", seconds: 1229 },
        { id: "IzbhtWuji90", title: "İkinci Derece Runge-Kutta Metodları", channel: "BUders", seconds: 1090 },
        { id: "1bUtP9a7gH8", title: "Heun Metodu", channel: "BUders", seconds: 1219 },
        { id: "28F6NR0dX3A", title: "Orta Nokta Metodu", channel: "BUders", seconds: 1230 },
        { id: "Q596q-_wGCg", title: "Ralston Metodu", channel: "BUders", seconds: 1262 },
        { id: "nfShaxzTaEE", title: "Üçüncü Derece Runge-Kutta Metodları", channel: "BUders", seconds: 1487 },
        { id: "fmeD7RA-DyA", title: "Dördüncü Derece Runge-Kutta Metodları", channel: "BUders", seconds: 1620 },
      ]
    },
  ]
};
