window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.cse317 = {
  "schemaVersion": 1,
  "summaries": [
    {
      "id": "cse317-sum-01",
      "file": "Sunumlar/01_Preliminaries.pdf",
      "title": "01 — Mathematical Preliminaries (Limit, Taylor Series & Matrices)",
      "isNew": false,
      "topics": [
        {
          "text": "Limit, continuity, derivative ve $C^n(I)$ fonksiyon uzayları gösterimi",
          "range": "Sayfa 3–8",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 3–8"
          },
          "isNew": false
        },
        {
          "text": "Taylor's Theorem, remainder term, integral remainder ve Maclaurin polynomial özel durumu",
          "range": "Sayfa 10–14",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 10–14"
          },
          "isNew": false
        },
        {
          "text": "$f(x)=\\sin x$ için $c=\\pi/3$ civarında 3. derece Taylor polynomial ve hata sınırı örneği",
          "range": "Sayfa 15–17",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 15–17"
          },
          "isNew": false
        },
        {
          "text": "Matris tanımları, column/row vector, toplama, scalar multiplication, transpose, dot product ve matrix multiplication",
          "range": "Sayfa 19–34",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 19–34"
          },
          "isNew": false
        },
        {
          "text": "Özel matris türleri (diagonal, upper/lower triangular, identity), matrix inverse, nonsingularity ve cofactor expansion ile determinant",
          "range": "Sayfa 35–41",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 35–41"
          },
          "isNew": false
        }
      ],
      "definitions": [
        {
          "termEn": "Limit",
          "textTr": "Bir $I$ aralığında tanımlı $f$ fonksiyonu için her $\\varepsilon > 0$ sayısına karşılık, $0 < |x - x_0| < \\delta$ iken $f(x)$ değerleri $L$ değerine $\\varepsilon$'dan daha yakın olmasını sağlayan bir $\\delta > 0$ bulunabiliyorsa $x_0$ noktasındaki limit $L$ olarak tanımlanır.",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 3"
          },
          "isNew": false
        },
        {
          "termEn": "Continuity",
          "textTr": "Bir $f$ fonksiyonu tanım kümesindeki $x_0$ noktasında $\\lim_{x \\to x_0} f(x) = f(x_0)$ koşulunu sağlıyorsa bu noktada süreklidir.",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 5"
          },
          "isNew": false
        },
        {
          "termEn": "Derivative",
          "textTr": "$\\lim_{x \\to x_0} \\frac{f(x)-f(x_0)}{x-x_0}$ limiti sonlu bir reel sayı olarak mevcutsa $f$ fonksiyonu $x_0$ noktasında türevlenebilirdir ve bu limit değeri teğet doğrusunun eğimini ($f'(x_0)$) verir.",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 6–7"
          },
          "isNew": false
        },
        {
          "termEn": "$C(I)$, $C^1(I)$, $C^n(I)$",
          "textTr": "Sırasıyla $I$ aralığında sürekli olan, birinci türevi sürekli olan ve $n$. mertebeye kadar türevleri sürekli olan fonksiyonların kümesidir.",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 8"
          },
          "isNew": false
        },
        {
          "termEn": "Taylor Polynomial & Maclaurin Polynomial",
          "textTr": "$f$'nin $c$ noktası etrafındaki $n$. derece polinom yaklaşımı Taylor polynomial olarak adlandırılır; $c = 0$ özel durumunda ise Maclaurin polynomial adını alır.",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 11, 13"
          },
          "isNew": false
        },
        {
          "termEn": "Matrix, Column/Row Vector",
          "textTr": "$m \\times n$ boyutlu matris $A = [a_{ij}]$, $m$ satır ve $n$ sütundan oluşan dikdörtgen sayı dizisidir ($i$: satır, $j$: sütun indeksi). $m \\times 1$ matrise column vector, $1 \\times n$ matrise row vector denir.",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 19"
          },
          "isNew": false
        },
        {
          "termEn": "Diagonal, Triangular & Identity Matrix",
          "textTr": "Kare matriste $i \\ne j$ için $a_{ij}=0$ ise diagonal; $i>j$ için $a_{ij}=0$ ise upper triangular; $i<j$ için $a_{ij}=0$ ise lower triangular; diagonal ve $a_{ii}=1$ ise identity matrix ($I_n$) olur.",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 35"
          },
          "isNew": false
        },
        {
          "termEn": "Nonsingular (Invertible) Matrix",
          "textTr": "$AA^{-1} = A^{-1}A = I_n$ eşitliğini sağlayan bir $A^{-1}$ matrisi varsa $A$ kare matrisi nonsingular (invertible), aksi halde singular (noninvertible) olarak adlandırılır.",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 36"
          },
          "isNew": false
        },
        {
          "termEn": "Cofactor",
          "textTr": "$A$ matrisinin $i$. satır ve $j$. sütunu silinerek elde edilen $(n-1) \\times (n-1)$ alt matrisin determinantının $(-1)^{i+j}$ ile çarpılmasıyla bulunan değerdir ($A_{ij}$).",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 38"
          },
          "isNew": false
        }
      ],
      "formulas": [
        {
          "expr": "$$f(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(c)}{k!}(x-c)^k + E_n(x), \\quad E_n(x) = \\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-c)^{n+1}$$",
          "noteTr": "Taylor's Theorem: $f \\in C^n[a,b]$, $f^{(n+1)}$ $(a,b)$ aralığında mevcut ve $\\xi$ sayısı $c$ ile $x$ arasındadır.",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 10–11"
          },
          "isNew": false
        },
        {
          "expr": "$$R_n(x) = \\frac{1}{n!} \\int_{c}^{x} f^{(n+1)}(t)(x-t)^n\\,dt$$",
          "noteTr": "$f \\in C^{n+1}[a,b]$ olduğunda Taylor açılımındaki integral remainder term.",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 12"
          },
          "isNew": false
        },
        {
          "expr": "$$f(x+h) = f(x) + f'(x)h + \\frac{f''(x)}{2!}h^2 + \\cdots + \\frac{f^{(n)}(x)}{n!}h^n + \\frac{f^{(n+1)}(\\xi)}{(n+1)!}h^{n+1}$$",
          "noteTr": "Taylor's Theorem'un adım büyüklüğü $h$ ile alternatif gösterimi (slayttaki $n$. terim paydasında 2 yazım hatası vardır; doğru payda $n!$'dir).",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 14"
          },
          "isNew": false
        },
        {
          "expr": "$$c_{ij} = \\sum_{k=1}^{n} a_{ik} b_{kj}, \\quad u \\cdot v = \\sum_{i=1}^{n} u_i v_i$$",
          "noteTr": "$A_{m\\times n} B_{n\\times p} = C_{m\\times p}$ matrix multiplication ve vector dot product formülleri.",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 25–26"
          },
          "isNew": false
        },
        {
          "expr": "$$\\det(A) = a_{11}a_{22} - a_{12}a_{21} \\quad (n=2), \\qquad \\det(A) = \\sum_{j=1}^{n} a_{ij}A_{ij} \\quad (n \\ge 3)$$",
          "noteTr": "2x2 determinant ve $i$. satır boyunca cofactor expansion formülü (sütun boyunca da açılabilir).",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 37–38"
          },
          "isNew": false
        }
      ],
      "highlights": [
        {
          "textTr": "Slayt notu: Sayfa 3'teki limit tanımında baskı hatası olarak $|f(x)-L| > \\varepsilon$ yazılmıştır; standart tanım $|f(x)-L| < \\varepsilon$'dur.",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 3"
          },
          "isNew": false
        },
        {
          "textTr": "Taylor hata sınırı sorularında (ör. $\\sin x$ için $[0,\\pi]$ aralığında $c=\\pi/3$ civarı) $|x-c|$ mesafesinin maksimum değeri bulunur ve $|f^{(n+1)}(\\xi)|$ üst sınırla çarpılır ($|E_n| \\le \\frac{1}{24}(2\\pi/3)^4 = \\frac{2\\pi^4}{243}$).",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 17"
          },
          "isNew": false
        },
        {
          "textTr": "Matris çarpımı değişmeli (commutative) değildir: $AB$ tanımlı olsa bile $BA$ tanımsız olabilir; $AB$'nin tanımlı olması için $A$'nın sütun sayısı $B$'nin satır sayısına eşit olmalıdır.",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 27, 30"
          },
          "isNew": false
        },
        {
          "textTr": "Bir $n \\times n$ kare matrisin nonsingular (invertible) olması için gerek ve yeter koşul $\\det(A) \\ne 0$ olmasıdır.",
          "source": {
            "file": "01_Preliminaries.pdf",
            "location": "Sayfa 41"
          },
          "isNew": false
        }
      ]
    },
    {
      "id": "cse317-sum-02",
      "file": "Sunumlar/02_Introduction_to_python.pdf",
      "title": "02 — Introduction to Python (Loops, Math, Lists & NumPy Matrices)",
      "isNew": false,
      "topics": [
        {
          "text": "Anaconda kurulumu, `input`, `eval`, `print`, indentation (boşluk) ve variable naming kuralları",
          "range": "Sayfa 3–11",
          "source": {
            "file": "02_Introduction_to_python.pdf",
            "location": "Sayfa 3–11"
          },
          "isNew": false
        },
        {
          "text": "`for` loops ve `range(stop)`, `range(start, stop, step)` örnekleri",
          "range": "Sayfa 13–19",
          "source": {
            "file": "02_Introduction_to_python.pdf",
            "location": "Sayfa 13–19"
          },
          "isNew": false
        },
        {
          "text": "Aritmetik operatörler (`+`, `-`, `*`, `/`, `**`, `//`, `%`), `math` modülü ve yerleşik `abs`, `round` fonksiyonları",
          "range": "Sayfa 21–24",
          "source": {
            "file": "02_Introduction_to_python.pdf",
            "location": "Sayfa 21–24"
          },
          "isNew": false
        },
        {
          "text": "Koşul operatörleri, `if` / `elif` / `else`, mantıksal operatörler (`not`, `and`, `or`), counting ve summing up kalıpları",
          "range": "Sayfa 26–32",
          "source": {
            "file": "02_Introduction_to_python.pdf",
            "location": "Sayfa 26–32"
          },
          "isNew": false
        },
        {
          "text": "1D ve 2D lists (matrices), list methods, `numpy` ile matris toplama (`np.add`), matris çarpımı (`np.matmul`) ve element-wise çarpım (`np.multiply`)",
          "range": "Sayfa 34–48",
          "source": {
            "file": "02_Introduction_to_python.pdf",
            "location": "Sayfa 34–48"
          },
          "isNew": false
        },
        {
          "text": "Örnek Python programları: ikinci derece denklem kökleri ve geometric series sonsuz toplam yaklaşımı (`while` döngüsü)",
          "range": "Sayfa 50–54",
          "source": {
            "file": "02_Introduction_to_python.pdf",
            "location": "Sayfa 50–54"
          },
          "isNew": false
        }
      ],
      "definitions": [
        {
          "termEn": "Indentation",
          "textTr": "Python'da satır başındaki boşluklar zorunlu sözdizimi öğesidir; döngü (`for`, `while`) ve koşul (`if`, `elif`, `else`) bloklarının hangi ifadeleri kapsadığını belirler.",
          "source": {
            "file": "02_Introduction_to_python.pdf",
            "location": "Sayfa 6, 14, 27"
          },
          "isNew": false
        },
        {
          "termEn": "eval(input(...))",
          "textTr": "Kullanıcıdan metin olarak alınan girdiyi sayısal değere veya aritmetik ifadeye (`3*12+5` gibi) dönüştürmek için kullanılan kalıptır.",
          "source": {
            "file": "02_Introduction_to_python.pdf",
            "location": "Sayfa 8"
          },
          "isNew": false
        },
        {
          "termEn": "range(start, stop, step)",
          "textTr": "`start` değerinden başlayıp `stop` değerine ulaşmadan (`stop - 1` sınırında) `step` kadar artan/azalan tamsayı dizisi üretir.",
          "source": {
            "file": "02_Introduction_to_python.pdf",
            "location": "Sayfa 17–19"
          },
          "isNew": false
        },
        {
          "termEn": "math module",
          "textTr": "`sin`, `cos`, `tan`, `exp`, `log`, `log10`, `factorial`, `sqrt`, `floor`, `ceil`, ters trigonometrik/hiperbolik fonksiyonlar ile `pi` ve `e` sabitlerini içerir.",
          "source": {
            "file": "02_Introduction_to_python.pdf",
            "location": "Sayfa 22–23"
          },
          "isNew": false
        },
        {
          "termEn": "Built-in Math Functions",
          "textTr": "`abs(x)` (mutlak değer) ve `round(x, n)` (yuvarlama) fonksiyonları `math` modülü import edilmeden doğrudan kullanılabilir; negatif `n` ondalık nokta soluna yuvarlar (ör. `round(345.2, -1) -> 350.0`).",
          "source": {
            "file": "02_Introduction_to_python.pdf",
            "location": "Sayfa 24"
          },
          "isNew": false
        },
        {
          "termEn": "np.matmul vs np.multiply",
          "textTr": "`np.matmul(A, B)` standart matris çarpımını, `np.multiply(A, B)` ise eleman bazlı (element-wise) çarpımı gerçekleştirir.",
          "source": {
            "file": "02_Introduction_to_python.pdf",
            "location": "Sayfa 45–48"
          },
          "isNew": false
        }
      ],
      "formulas": [
        {
          "expr": "$$x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a} \\quad (\\Delta > 0), \\qquad x_1 = x_2 = -\\frac{b}{2a} \\quad (\\Delta = 0), \\qquad x_{1,2} = -\\frac{b}{2a} \\pm i\\frac{\\sqrt{-\\Delta}}{2a} \\quad (\\Delta < 0)$$",
          "noteTr": "İkinci derece denklem $ax^2+bx+c=0$ için diskriminant $\\Delta = b^2 - 4ac$ durumlarına göre Python örnek kodu kök formülleri.",
          "source": {
            "file": "02_Introduction_to_python.pdf",
            "location": "Sayfa 50–52"
          },
          "isNew": false
        },
        {
          "expr": "$$\\sum_{n=0}^{\\infty} x^n = 1 + x + x^2 + \\cdots = \\frac{1}{1-x}, \\quad |x| < 1$$",
          "noteTr": "Ardışık kısmi toplamlar arasındaki fark $|s_2 - s_1| < 10^{-4}$ olduğunda duran geometric series algoritması.",
          "source": {
            "file": "02_Introduction_to_python.pdf",
            "location": "Sayfa 53–54"
          },
          "isNew": false
        }
      ],
      "highlights": [
        {
          "textTr": "Değişken isimleri harf, rakam ve alt çizgi (`_`) içerebilir; boşluk içeremez, rakamla başlayamaz ve büyük/küçük harf duyarlıdır (`temp` $\\ne$ `Temp`).",
          "source": {
            "file": "02_Introduction_to_python.pdf",
            "location": "Sayfa 11"
          },
          "isNew": false
        },
        {
          "textTr": "Operatör ayrımı: `**` üs alma, `//` integer division, `%` modulo (kalan), `/` normal bölmedir.",
          "source": {
            "file": "02_Introduction_to_python.pdf",
            "location": "Sayfa 21"
          },
          "isNew": false
        },
        {
          "textTr": "Liste oluşturma: 2D sıfır matrisi `L = [[0]*5 for i in range(6)]` 6 satır 5 sütun oluşturur; `len`, `sum`, `min`, `max` built-in fonksiyonlardır, `append`, `sort`, `count`, `index`, `reverse`, `remove`, `pop`, `insert` liste metodlarıdır.",
          "source": {
            "file": "02_Introduction_to_python.pdf",
            "location": "Sayfa 37–40"
          },
          "isNew": false
        },
        {
          "textTr": "Slayt notu: Sayfa 48'deki element-wise çarpım çıktısında `10*30` için `330` baskı hatası (gerçek değer `300`), Sayfa 54'teki geometric series kodunda ise `i` önce artırıldığı için ilk terim `x**0=1` yerine `x**1` ile başlanmıştır.",
          "source": {
            "file": "02_Introduction_to_python.pdf",
            "location": "Sayfa 48, 54"
          },
          "isNew": false
        }
      ]
    },
    {
      "id": "cse317-sum-03",
      "file": "Sunumlar/03_Errors_Linear_System.pdf",
      "title": "03 — Errors, Number Representations & Gaussian Elimination",
      "isNew": false,
      "topics": [
        {
          "text": "Üç temel hata kaynağı: input data errors, roundoff errors, truncation errors",
          "range": "Sayfa 3–8",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 3–8"
          },
          "isNew": false
        },
        {
          "text": "Floating-point, normalized form ve scientific notation gösterimleri; chopping off ve rounding off kuralları",
          "range": "Sayfa 9–25",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 9–25"
          },
          "isNew": false
        },
        {
          "text": "Big-O notation ve Taylor's Theorem ile order of approximation analizi",
          "range": "Sayfa 27–34",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 27–34"
          },
          "isNew": false
        },
        {
          "text": "Absolute error, relative error, significant digits ve loss of significance (önleme teknikleri dahil)",
          "range": "Sayfa 35–48",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 35–48"
          },
          "isNew": false
        },
        {
          "text": "Linear systems, upper/lower triangular matrices, back substitution, elementary row operations ve Gaussian elimination algoritması + 4×4 örnek",
          "range": "Sayfa 50–80",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 50–80"
          },
          "isNew": false
        }
      ],
      "definitions": [
        {
          "termEn": "Roundoff Error vs Truncation Error",
          "textTr": "Roundoff error sayıların sonlu basamakla temsil edilip yuvarlanmasından kaynaklanır; truncation error ise sonsuz bir seri/süreci sonlu adımla veya yaklaşık formülle keserek hesaplama yönteminden kaynaklanır.",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 5–8"
          },
          "isNew": false
        },
        {
          "termEn": "Normalized Floating-Point Form",
          "textTr": "$x = \\pm 0.d_1 d_2 \\dots d_k \\dots \\times 10^m$ biçiminde, $0.1 \\le |a| < 1$ yani ilk anlamlı basamak $d_1 \\ne 0$ olan gösterimdir.",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 13"
          },
          "isNew": false
        },
        {
          "termEn": "Scientific Notation",
          "textTr": "$x = \\pm t.d_1 d_2 \\dots d_k \\dots \\times 10^m$ biçiminde, ondalık noktanın solunda sıfırdan farklı tek bir basamak ($t \\ne 0$) bulunan gösterimdir.",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 14"
          },
          "isNew": false
        },
        {
          "termEn": "Chopping vs Rounding",
          "textTr": "Chopping $k$. basamaktan sonrasını doğrudan atar; rounding ise $d_{k+1} \\le 4$ ise keser, $d_{k+1} \\ge 5$ ise $d_k$ basamağını 1 artırır (9 durumunda sola taşıma yapılır).",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 15–16"
          },
          "isNew": false
        },
        {
          "termEn": "Big-O Notation",
          "textTr": "Bir $h_0 > 0$ ve $M > 0$ sabitleri mevcut olup tüm $|h| \\le h_0$ için $|f(h)| \\le M|g(h)|$ sağlanıyorsa $h \\to 0$ iken $f(h) = O(g(h))$ yazılır.",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 27"
          },
          "isNew": false
        },
        {
          "termEn": "Significant Digits",
          "textTr": "$\\hat{p}$ yaklaşımının $p$ değerine $d$ significant digit ile yaklaşması, $R_p < \\frac{10^{1-d}}{2} = 5 \\times 10^{-d}$ eşitsizliğini sağlayan en büyük negatif olmayan $d$ tamsayısı ile tanımlanır.",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 38"
          },
          "isNew": false
        },
        {
          "termEn": "Loss of Significance",
          "textTr": "Birbirine çok yakın iki sayının çıkarılması sırasında baştaki anlamlı basamakların sadeleşerek göreli hatanın aşırı büyümesi olayıdır.",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 41–43"
          },
          "isNew": false
        },
        {
          "termEn": "Equivalent Linear Systems",
          "textTr": "Aynı çözüm kümesine sahip lineer sistemlerdir; Gaussian elimination, elementary row operations kullanarak sistemi eşdeğer bir upper triangular sisteme indirger.",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 50"
          },
          "isNew": false
        }
      ],
      "formulas": [
        {
          "expr": "$$E_p = |\\hat{p} - p|, \\qquad R_p = \\frac{E_p}{|p|} = \\frac{|\\hat{p} - p|}{|p|} \\quad (p \\ne 0)$$",
          "noteTr": "Absolute error ($E_p$) ve relative error ($R_p$) tanımları (slayt 36'da payda mutlak değersiz gösterilmiştir; slayt 38–43 uygulamalarında $|p|$ kullanılır).",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 35–38"
          },
          "isNew": false
        },
        {
          "expr": "$$R_p < \\frac{10^{1-d}}{2} = 5 \\times 10^{-d}$$",
          "noteTr": "$d$ significant digits (anlamlı basamak) koşulu.",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 38"
          },
          "isNew": false
        },
        {
          "expr": "$$R_n(x_0; h) = \\frac{f^{(n+1)}(\\xi)}{(n+1)!} h^{n+1} = O(h^{n+1}) \\quad (h \\to 0)$$",
          "noteTr": "Taylor kalan teriminin asimptotik yaklaşım mertebesi.",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 31"
          },
          "isNew": false
        },
        {
          "expr": "$$\\sqrt{1+x^2}-1 = \\frac{x^2}{\\sqrt{1+x^2}+1}, \\qquad \\ln x - \\ln y = \\ln\\left(\\frac{x}{y}\\right), \\qquad \\sqrt{x+2}-\\sqrt{2} = \\frac{x}{\\sqrt{x+2}+\\sqrt{2}}$$",
          "noteTr": "Loss of significance önlemek için eşlenik çarpımı ve logaritma özdeşliği dönüşümleri; $x - \\sin x$ ve $e^x - 1$ için ise $x \\to 0$ civarında Taylor açılımı kullanılır.",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 44–48"
          },
          "isNew": false
        },
        {
          "expr": "$$x_N = \\frac{b_N}{a_{NN}}, \\qquad x_k = \\frac{b_k - \\sum_{j=k+1}^{N} a_{kj} x_j}{a_{kk}} \\quad (k = N-1, \\dots, 1)$$",
          "noteTr": "Upper triangular sistemde ($a_{kk} \\ne 0$) back substitution formülü.",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 53–56"
          },
          "isNew": false
        }
      ],
      "highlights": [
        {
          "textTr": "Absolute error tek başına doğruluğu ölçmek için yeterli değildir: $400\\pm 1$ cm için $R_1 = 0.25\\%$ iken $4\\pm 1$ cm için $R_2 = 25\\%$ olur.",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 37"
          },
          "isNew": false
        },
        {
          "textTr": "Slayt notu: Sayfa 13'te $315 = 0.315 \\times 10^3 = 0.0315 \\times 10^4$ için 'only the second one is normalized' yazılmıştır; gerçekte $0.1 \\le |a| < 1$ koşulunu sağlayan $0.315 \\times 10^3$ normalized biçimdir.",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 13"
          },
          "isNew": false
        },
        {
          "textTr": "$x \\to 0$ civarında $e^h = 1 + h + h^2/2 + h^3/6 + O(h^4)$ ve $\\sin h = h - h^3/6 + O(h^5)$ (sıfır olan $h^4$ terimi nedeniyle mertebe bir artar) sınavlarda sık sorulur.",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 32–34"
          },
          "isNew": false
        },
        {
          "textTr": "Elementary row operations 3 tanedir: iki satırı yer değiştirme ($R_i \\leftrightarrow R_j$), bir satırı sıfırdan farklı sabitle çarpma ($cR_i \\to R_i$), bir satırın katını başka satıra ekleme ($-\\frac{a_{kr}}{a_{rr}}R_r + R_k \\to R_k$).",
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 65–74"
          },
          "isNew": false
        }
      ]
    },
    {
      "id": "cse317-sum-04",
      "file": "Sunumlar/04_Gauss_Pivoting_LU_r.pdf",
      "title": "04 — Pivoting Strategies, LU Factorization & Cholesky Factorization",
      "isNew": false,
      "topics": [
        {
          "text": "Pivot kavramı ve 3 pivoting stratejisi: trivial pivoting, partial pivoting ve scaled row pivoting",
          "range": "Sayfa 3–45",
          "source": {
            "file": "04_Gauss_Pivoting_LU_r.pdf",
            "location": "Sayfa 3–45"
          },
          "isNew": false
        },
        {
          "text": "Diagonally dominant ve strictly diagonally dominant matris tanımları",
          "range": "Sayfa 31–32",
          "source": {
            "file": "04_Gauss_Pivoting_LU_r.pdf",
            "location": "Sayfa 31–32"
          },
          "isNew": false
        },
        {
          "text": "LU Factorization tanımı, forward/back substitution ile $Ax=b$ çözümü ve çarpanlar ($m_{jk}$) yardımıyla $L, U$ hesabı",
          "range": "Sayfa 47–74",
          "source": {
            "file": "04_Gauss_Pivoting_LU_r.pdf",
            "location": "Sayfa 47–74"
          },
          "isNew": false
        },
        {
          "text": "LU varyantları: Doolittle ($l_{ii}=1$), Crout ($u_{ii}=1$) ve simetrik matrislerde $LDL^T$ factorization",
          "range": "Sayfa 75–77",
          "source": {
            "file": "04_Gauss_Pivoting_LU_r.pdf",
            "location": "Sayfa 75–77"
          },
          "isNew": false
        },
        {
          "text": "Positive definite matris tanımı ve Cholesky factorization ($A = GG^T$)",
          "range": "Sayfa 79–95",
          "source": {
            "file": "04_Gauss_Pivoting_LU_r.pdf",
            "location": "Sayfa 79–95"
          },
          "isNew": false
        }
      ],
      "definitions": [
        {
          "termEn": "Pivot Element & Pivoting",
          "textTr": "$r$. adımda alt satırlardaki $a_{kr}$ ($k>r$) elemanlarını sıfırlamak için kullanılan $a_{rr}$ elemanına pivot denir. $a_{rr}=0$ veya $|a_{rr}| \\ll 1$ durumunda büyük hataları önlemek için satır değiştirerek pivot seçme işlemine pivoting denir.",
          "source": {
            "file": "04_Gauss_Pivoting_LU_r.pdf",
            "location": "Sayfa 3–4"
          },
          "isNew": false
        },
        {
          "termEn": "Trivial Pivoting",
          "textTr": "$r$. adımda $a_{rr} \\ne 0$ ise doğrudan pivot alınır; $a_{rr}=0$ ise altında $a_{kr} \\ne 0$ olan ilk satırla yer değiştirilir.",
          "source": {
            "file": "04_Gauss_Pivoting_LU_r.pdf",
            "location": "Sayfa 6"
          },
          "isNew": false
        },
        {
          "termEn": "Partial Pivoting",
          "textTr": "$r$. adımda $|a_{kr}| = \\max_{j \\ge r} |a_{jr}|$ koşulunu sağlayan $k$. satır seçilip $R_r \\leftrightarrow R_k$ yapılır.",
          "source": {
            "file": "04_Gauss_Pivoting_LU_r.pdf",
            "location": "Sayfa 16–17"
          },
          "isNew": false
        },
        {
          "termEn": "Scaled Row Pivoting",
          "textTr": "Satır ölçek faktörleri $s_i = \\max_{j \\ge r} |a_{ij}|$ ve göreli büyüklükler $q_{ij} = |a_{ij}|/s_i$ hesaplanır; $r$. sütunda en büyük $q_{kr}$ değerine sahip satır pivot satırı seçilir.",
          "source": {
            "file": "04_Gauss_Pivoting_LU_r.pdf",
            "location": "Sayfa 35–37"
          },
          "isNew": false
        },
        {
          "termEn": "Diagonally Dominant / Strictly Diagonally Dominant",
          "textTr": "Her $i$ satırı için $|a_{ii}| \\ge \\sum_{j \\ne i} |a_{ij}|$ ise diagonally dominant; kesin eşitsizlik ($>$) sağlanıyorsa strictly diagonally dominant matristir.",
          "source": {
            "file": "04_Gauss_Pivoting_LU_r.pdf",
            "location": "Sayfa 31–32"
          },
          "isNew": false
        },
        {
          "termEn": "Doolittle / Crout / $LDL^T$",
          "textTr": "Doolittle'da $L$'nin köşegen elemanları 1 ($l_{ii}=1$), Crout'ta $U$'nun köşegen elemanları 1 ($u_{ii}=1$) olur; simetrik ($A^T=A$) matrislerde özel biçim $LDL^T$'dir.",
          "source": {
            "file": "04_Gauss_Pivoting_LU_r.pdf",
            "location": "Sayfa 75–77"
          },
          "isNew": false
        },
        {
          "termEn": "Positive Definite Matrix",
          "textTr": "Tüm sıfırdan farklı $x \\in \\mathbb{R}^N$ vektörleri için $x^T A x > 0$ koşulunu sağlayan $N \\times N$ matristir.",
          "source": {
            "file": "04_Gauss_Pivoting_LU_r.pdf",
            "location": "Sayfa 79"
          },
          "isNew": false
        }
      ],
      "formulas": [
        {
          "expr": "$$s_i = \\max_{j \\in \\{r,\\dots,N\\}} |a_{ij}|, \\qquad q_{ij} = \\frac{|a_{ij}|}{s_i}, \\qquad q_{kr} = \\max_{j \\ge r} q_{jr}$$",
          "noteTr": "Scaled row pivoting'de ölçek faktörü ve göreli büyüklük hesabı.",
          "source": {
            "file": "04_Gauss_Pivoting_LU_r.pdf",
            "location": "Sayfa 35–37"
          },
          "isNew": false
        },
        {
          "expr": "$$A = LU \\implies Ly = b \\text{ (forward subst.)}, \\quad Ux = y \\text{ (back subst.)}$$",
          "noteTr": "Doolittle $LU$ çarpanları $m_{jk} = a_{jk}/a_{kk}$ olmak üzere $L$'nin köşegen altı elemanlarına ($l_{jk}=m_{jk}$, $j>k$) yazılır.",
          "source": {
            "file": "04_Gauss_Pivoting_LU_r.pdf",
            "location": "Sayfa 48, 65–66"
          },
          "isNew": false
        },
        {
          "expr": "$$A = GG^T \\quad (g_{ii} > 0) \\iff A \\text{ is real symmetric positive definite}$$",
          "noteTr": "Cholesky factorization teoremi; çözüm için önce $Gy=b$, ardından $G^T x = y$ çözülür (slayt 95'te $Gx=y$ yazım hatası vardır, denklem $G^T x = y$ şeklindedir).",
          "source": {
            "file": "04_Gauss_Pivoting_LU_r.pdf",
            "location": "Sayfa 85–86, 94–95"
          },
          "isNew": false
        }
      ],
      "highlights": [
        {
          "textTr": "Çok küçük pivot ($\\varepsilon = 10^{-n}$) bulunan sistemlerde trivial pivoting sonlu basamakta tamamen yanlış sonuç ($x=0$) üretirken partial pivoting doğru çözümü ($x=1, y=3$) verir.",
          "source": {
            "file": "04_Gauss_Pivoting_LU_r.pdf",
            "location": "Sayfa 18–24"
          },
          "isNew": false
        },
        {
          "textTr": "Satır değiştirmeden $A=LU$ ayrıştırması yapılabilmesi için $A$'nın tüm leading principal submatrices ($A_k$) nonsingular ($\\det(A_k) \\ne 0$) olmalıdır.",
          "source": {
            "file": "04_Gauss_Pivoting_LU_r.pdf",
            "location": "Sayfa 65"
          },
          "isNew": false
        },
        {
          "textTr": "Bir reel simetrik matrisin positive definite olduğunu göstermenin pratik sınav yolu, $A = GG^T$ (pozitif köşegenli alt üçgensel $G$) Cholesky factorization'ının varlığını göstermektir.",
          "source": {
            "file": "04_Gauss_Pivoting_LU_r.pdf",
            "location": "Sayfa 86, 93"
          },
          "isNew": false
        }
      ]
    },
    {
      "id": "cse317-sum-05",
      "file": "Sunumlar/05_Permutation_Iterative_2026.pdf",
      "title": "05 — LU with Permutations & Iterative Methods (Jacobi, Gauss-Seidel, SOR)",
      "isNew": false,
      "topics": [
        {
          "text": "LU varlık teoremi (leading principal submatrices) ve satır değiştirme ihtiyacı",
          "range": "Sayfa 3–8",
          "source": {
            "file": "05_Permutation_Iterative_2026.pdf",
            "location": "Sayfa 3–8"
          },
          "isNew": false
        },
        {
          "text": "Permutation, permutation matrix $P$ özellikleri ve $PA = LU$ ayrıştırmasıyla $Ax=b$ çözümü",
          "range": "Sayfa 9–36",
          "source": {
            "file": "05_Permutation_Iterative_2026.pdf",
            "location": "Sayfa 9–36"
          },
          "isNew": false
        },
        {
          "text": "Fixed-point fikri ve Jacobi iterative method (+ yakınsaklık teoremi ve örnekler)",
          "range": "Sayfa 38–58",
          "source": {
            "file": "05_Permutation_Iterative_2026.pdf",
            "location": "Sayfa 38–58"
          },
          "isNew": false
        },
        {
          "text": "Gauss-Seidel iteration (+ yakınsaklık teoremi ve Jacobi ile karşılaştırma)",
          "range": "Sayfa 59–81",
          "source": {
            "file": "05_Permutation_Iterative_2026.pdf",
            "location": "Sayfa 59–81"
          },
          "isNew": false
        },
        {
          "text": "SOR (Successive Over-Relaxation) method, relaxation parameter $w$, yakınsaklık teoremi ve 3×3 örnek",
          "range": "Sayfa 82–97",
          "source": {
            "file": "05_Permutation_Iterative_2026.pdf",
            "location": "Sayfa 82–97"
          },
          "isNew": false
        }
      ],
      "definitions": [
        {
          "termEn": "Leading Principal Submatrix",
          "textTr": "$N \\times N$ boyutlu $A$ matrisinin ilk $k$ satır ve ilk $k$ sütunundan oluşan $k \\times k$ alt matristir ($A_k$).",
          "source": {
            "file": "05_Permutation_Iterative_2026.pdf",
            "location": "Sayfa 3"
          },
          "isNew": false
        },
        {
          "termEn": "Permutation Matrix ($P$)",
          "textTr": "Her satır ve her sütunda tam olarak bir adet `1` ve diğer tüm girişleri `0` olan matristir. Her zaman nonsingular'dır ve $P^{-1} = P^T$ eşitliğini sağlar.",
          "source": {
            "file": "05_Permutation_Iterative_2026.pdf",
            "location": "Sayfa 10–13"
          },
          "isNew": false
        },
        {
          "termEn": "Jacobi Iteration",
          "textTr": "$x^{(k+1)}$ vektörünün tüm bileşenlerini yalnızca bir önceki adımın ($x^{(k)}$) değerlerini kullanarak güncelleyen iteratif yöntemdir.",
          "source": {
            "file": "05_Permutation_Iterative_2026.pdf",
            "location": "Sayfa 43, 80"
          },
          "isNew": false
        },
        {
          "termEn": "Gauss-Seidel Iteration",
          "textTr": "$x_i^{(k+1)}$ hesaplanırken o iterasyonda zaten güncellenmiş $x_1^{(k+1)}, \\dots, x_{i-1}^{(k+1)}$ değerlerini hemen kullanan iteratif yöntemdir.",
          "source": {
            "file": "05_Permutation_Iterative_2026.pdf",
            "location": "Sayfa 59, 81"
          },
          "isNew": false
        },
        {
          "termEn": "SOR (Successive Over-Relaxation)",
          "textTr": "Gauss-Seidel'e bir relaxation parameter $w$ ekleyerek yakınsaklığı hızlandırmayı amaçlayan yöntemdir: $w=1$ Gauss-Seidel, $0<w<1$ under-relaxation, $w>1$ over-relaxation.",
          "source": {
            "file": "05_Permutation_Iterative_2026.pdf",
            "location": "Sayfa 82–84"
          },
          "isNew": false
        }
      ],
      "formulas": [
        {
          "expr": "$$PA = LU \\implies Ly = Pb, \\quad Ux = y$$",
          "noteTr": "Her nonsingular $A$ matrisi için $PA=LU$ sağlayan bir $P$ matrisi vardır. Satır değişiminde $L$ içindeki mevcut $m_{jk}$ çarpanları da kendi aralarında yer değiştirilir (1'ler ve 0'lar hariç).",
          "source": {
            "file": "05_Permutation_Iterative_2026.pdf",
            "location": "Sayfa 17–18, 29–35"
          },
          "isNew": false
        },
        {
          "expr": "$$x_i^{(k+1)} = \\frac{b_i - \\sum_{j=1, j \\ne i}^{N} a_{ij} x_j^{(k)}}{a_{ii}}$$",
          "noteTr": "Jacobi iteration genel formülü.",
          "source": {
            "file": "05_Permutation_Iterative_2026.pdf",
            "location": "Sayfa 80"
          },
          "isNew": false
        },
        {
          "expr": "$$x_i^{(k+1)} = \\frac{b_i - \\sum_{j=1}^{i-1} a_{ij} x_j^{(k+1)} - \\sum_{j=i+1}^{N} a_{ij} x_j^{(k)}}{a_{ii}}$$",
          "noteTr": "Gauss-Seidel iteration genel formülü.",
          "source": {
            "file": "05_Permutation_Iterative_2026.pdf",
            "location": "Sayfa 81"
          },
          "isNew": false
        },
        {
          "expr": "$$x_i^{(k+1)} = (1-w)x_i^{(k)} + \\frac{w}{a_{ii}}\\left(b_i - \\sum_{j=1}^{i-1} a_{ij} x_j^{(k+1)} - \\sum_{j=i+1}^{N} a_{ij} x_j^{(k)}\\right)$$",
          "noteTr": "SOR iteration genel formülü ($0 < w < 2$ ve $A$ symmetric positive definite ise her $x^{(0)}$ için yakınsar).",
          "source": {
            "file": "05_Permutation_Iterative_2026.pdf",
            "location": "Sayfa 84–85"
          },
          "isNew": false
        }
      ],
      "highlights": [
        {
          "textTr": "Jacobi ve Gauss-Seidel yakınsaklık koşulu: $A$ strictly diagonally dominant ise herhangi bir $x^{(0)}$ başlangıç vektörü için tek çözüme yakınsarlar. Gerekirse satırların yerini değiştirerek sistemi strictly diagonally dominant hale getir!",
          "source": {
            "file": "05_Permutation_Iterative_2026.pdf",
            "location": "Sayfa 58, 66, 71, 79"
          },
          "isNew": false
        },
        {
          "textTr": "Örnek karşılaştırmada aynı sistem için Gauss-Seidel 10 adımda 9 basamak doğruluğa ulaşırken Jacobi daha yavaş yakınsamıştır; ancak teoride Jacobi'nin yakınsayıp Gauss-Seidel'in yakınsamadığı özel durumlar da vardır.",
          "source": {
            "file": "05_Permutation_Iterative_2026.pdf",
            "location": "Sayfa 65, 67"
          },
          "isNew": false
        },
        {
          "textTr": "SOR yakınsaklık teoremi: $A$ symmetric positive definite (Cholesky ile kontrol edilir) VE $0 < w < 2$ ise herhangi bir $x^{(0)}$ için yakınsar.",
          "source": {
            "file": "05_Permutation_Iterative_2026.pdf",
            "location": "Sayfa 85, 93"
          },
          "isNew": false
        }
      ]
    },
    {
      "id": "cse317-sum-06",
      "file": "Sunumlar/07_Interpolation_Approximation_2026.pdf",
      "title": "07 — Polynomial Interpolation & Least-Squares Approximation",
      "isNew": false,
      "topics": [
        {
          "text": "Approximation theory amacı, polynomial interpolation tanımı ve varlık/teklik teoremi",
          "range": "Sayfa 3–6",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 3–6"
          },
          "isNew": false
        },
        {
          "text": "Lagrange interpolation polynomial ($P_1$ ve genel $P_N$), basis polynomials $L_k(x)$, örnekler ve hata sınırı",
          "range": "Sayfa 7–24",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 7–24"
          },
          "isNew": false
        },
        {
          "text": "Newton interpolation polynomial, divided differences (0., 1., yüksek mertebe) ve divided difference table",
          "range": "Sayfa 25–54",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 25–54"
          },
          "isNew": false
        },
        {
          "text": "Least squares approximation: doğrusal ($y = Ax+B$) ve genel polinom ($P_n(x)$) normal equations",
          "range": "Sayfa 56–72",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 56–72"
          },
          "isNew": false
        }
      ],
      "definitions": [
        {
          "termEn": "Interpolating Function",
          "textTr": "$(x_0, y_0), \\dots, (x_N, y_N)$ veri noktaları verildiğinde tüm $k=0,\\dots,N$ için $f(x_k)=y_k$ eşitliğini sağlayan fonksiyondur.",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 4"
          },
          "isNew": false
        },
        {
          "termEn": "Lagrange Basis Polynomials ($L_k$)",
          "textTr": "Düğümlerde $L_k(x_j)=1$ ($j=k$) ve $L_k(x_j)=0$ ($j \\ne k$) özelliğini sağlayan en fazla $N$. derece polinomlardır.",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 8, 14–15"
          },
          "isNew": false
        },
        {
          "termEn": "Divided Differences",
          "textTr": "Newton interpolation katsayılarını veren özyinelemeli fark oranlarıdır; 0. mertebe $f[x_k]=f(x_k)$ değeridir.",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 27–30"
          },
          "isNew": false
        },
        {
          "termEn": "Least Squares Approximation",
          "textTr": "Veri sayısı büyük olduğunda yüksek dereceli interpolasyon yerine, kareler toplamı hatasını $S = \\sum_{k=1}^N (y_k - P_n(x_k))^2$ minimize eden düşük dereceli yaklaşım polinomu bulma yöntemidir.",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 56, 60, 67"
          },
          "isNew": false
        },
        {
          "termEn": "Normal Equations",
          "textTr": "Kareler toplamı fonksiyonu $S$'nin katsayılara göre kısmi türevlerinin sıfıra eşitlenmesiyle elde edilen lineer denklem sistemidir.",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 62, 68"
          },
          "isNew": false
        }
      ],
      "formulas": [
        {
          "expr": "$$P_N(x) = \\sum_{k=0}^{N} y_k L_k(x), \\qquad L_k(x) = \\prod_{j=0, j \\ne k}^{N} \\frac{x - x_j}{x_k - x_j}$$",
          "noteTr": "Genel Lagrange interpolation polynomial ve basis polynomials formülü.",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 14–15"
          },
          "isNew": false
        },
        {
          "expr": "$$f[x_{k-j}, \\dots, x_k] = \\frac{f[x_{k-j+1}, \\dots, x_k] - f[x_{k-j}, \\dots, x_{k-1}]}{x_k - x_{k-j}}$$",
          "noteTr": "Divided differences özyinelemeli kuralı.",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 29"
          },
          "isNew": false
        },
        {
          "expr": "$$P_N(x) = f[x_0] + f[x_0,x_1](x-x_0) + \\cdots + f[x_0,\\dots,x_N](x-x_0)\\cdots(x-x_{N-1})$$",
          "noteTr": "Newton interpolation polynomial formülü.",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 31"
          },
          "isNew": false
        },
        {
          "expr": "$$A = \\frac{N S_{xy} - S_x S_y}{N S_{xx} - (S_x)^2}, \\qquad B = \\frac{S_{xx} S_y - S_x S_{xy}}{N S_{xx} - (S_x)^2}$$",
          "noteTr": "Doğrusal least squares fit ($y = Ax + B$) için normal equations çözümü ($S_x=\\sum x_k$, $S_y=\\sum y_k$, $S_{xx}=\\sum x_k^2$, $S_{xy}=\\sum x_k y_k$).",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 62"
          },
          "isNew": false
        },
        {
          "expr": "$$a\\sum x_k^2 + b\\sum x_k + c N = \\sum y_k, \\quad a\\sum x_k^3 + b\\sum x_k^2 + c\\sum x_k = \\sum x_k y_k, \\quad a\\sum x_k^4 + b\\sum x_k^3 + c\\sum x_k^2 = \\sum x_k^2 y_k$$",
          "noteTr": "İkinci derece (quadratic) least squares fit $P_2(x) = ax^2 + bx + c$ normal equations sistemi.",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 71"
          },
          "isNew": false
        }
      ],
      "highlights": [
        {
          "textTr": "Teklik teoremi: $N+1$ farklı noktadan geçen derece $\\le N$ interpolasyon polinomu **tektir**. Dolayısıyla aynı veri seti için Lagrange ve Newton polinomları farklı biçimde yazılsa da açıldığında özdeş aynı polinomu verir.",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 5, 41–42"
          },
          "isNew": false
        },
        {
          "textTr": "Least squares'te mutlak değer toplamı ($\\sum |y_k - Ax_k - B|$) yerine kareler toplamı ($\\sum (y_k - Ax_k - B)^2$) minimize edilir; çünkü mutlak değer fonksiyonunun türeviyle kritik nokta bulmak zordur.",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 56, 58"
          },
          "isNew": false
        },
        {
          "textTr": "Newton polinomunda ek bir veri noktası geldiğinde önceki divided differences sütunlarını baştan hesaplamaya gerek kalmaz; yalnızca yeni bir diyagonal eklenir.",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 30–31"
          },
          "isNew": false
        }
      ]
    },
    {
      "id": "cse317-sum-07",
      "file": "Sunumlar/07_Review2026.pdf",
      "title": "07 (Review) — Midterm Review Problems (Direct & Iterative Systems)",
      "isNew": false,
      "topics": [
        {
          "text": "İşlenen konular özeti: Direct methods, Iterative methods ve Polynomial interpolation",
          "range": "Sayfa 2–4",
          "source": {
            "file": "07_Review2026.pdf",
            "location": "Sayfa 2–4"
          },
          "isNew": false
        },
        {
          "text": "Example 1: Normalized ve scientific form yazımı ($1500/34$ ve $x^2+3x+1=0$ kökleri)",
          "range": "Sayfa 5–9",
          "source": {
            "file": "07_Review2026.pdf",
            "location": "Sayfa 5–9"
          },
          "isNew": false
        },
        {
          "text": "Example 2–3: LU varlık kontrolü, $A=LU$ ve $PA=LU$ çözümleri ($L$ içinde sadece çarpanların yer değiştirmesi)",
          "range": "Sayfa 10–30",
          "source": {
            "file": "07_Review2026.pdf",
            "location": "Sayfa 10–30"
          },
          "isNew": false
        },
        {
          "text": "Example 4: $2\\times 2$ sistemde trivial, partial ve scaled row pivoting karşılaştırması",
          "range": "Sayfa 31–35",
          "source": {
            "file": "07_Review2026.pdf",
            "location": "Sayfa 31–35"
          },
          "isNew": false
        },
        {
          "text": "Example 5–6: Satır değişimiyle strict diagonal dominance sağlama, Jacobi, Gauss-Seidel ve SOR adımları",
          "range": "Sayfa 36–44",
          "source": {
            "file": "07_Review2026.pdf",
            "location": "Sayfa 36–44"
          },
          "isNew": false
        }
      ],
      "definitions": [
        {
          "termEn": "Direct Methods Summary",
          "textTr": "Gaussian elimination (trivial, partial, scaled row pivoting), LU factorization, permutation matrisli LU factorization ($PA=LU$) ve Cholesky factorization.",
          "source": {
            "file": "07_Review2026.pdf",
            "location": "Sayfa 2"
          },
          "isNew": false
        },
        {
          "termEn": "Iterative Methods Summary",
          "textTr": "Jacobi method, Gauss-Seidel method ve SOR method.",
          "source": {
            "file": "07_Review2026.pdf",
            "location": "Sayfa 3"
          },
          "isNew": false
        },
        {
          "termEn": "Polynomial Interpolation Summary",
          "textTr": "Lagrange interpolation, Newton interpolation ve divided differences.",
          "source": {
            "file": "07_Review2026.pdf",
            "location": "Sayfa 4"
          },
          "isNew": false
        }
      ],
      "formulas": [
        {
          "expr": "$$PA = LU \\quad (P = I_3 \\text{ başlangıçlı satır değişimleriyle})$$",
          "noteTr": "Satır değiştirme sırasında $L$ matrisinde yalnızca önceden hesaplanmış çarpanlar ($m_{jk}$) yer değiştirilir; köşegendeki 1'ler ve üstteki 0'lar korunur.",
          "source": {
            "file": "07_Review2026.pdf",
            "location": "Sayfa 23–25"
          },
          "isNew": false
        },
        {
          "expr": "$$x^{(k+1)} = (1-w)x^{(k)} + \\frac{w}{a_{ii}}\\left(b_i - \\sum_{j<i} a_{ij} x_j^{(k+1)} - \\sum_{j>i} a_{ij} x_j^{(k)}\\right)$$",
          "noteTr": "Review Example 6'daki 3×3 SOR şeması ($w=1.5$, 2 basamak yuvarlama).",
          "source": {
            "file": "07_Review2026.pdf",
            "location": "Sayfa 42–44"
          },
          "isNew": false
        }
      ],
      "highlights": [
        {
          "textTr": "Review Example 3 sınav tipi kalıptır: (a) $\\det(A_2)=0$ göstererek doğrudan LU olmadığını kanıtla, (b) $P, L, U$ bul, (c) $Ly=Pb$ ve $Ux=y$ çöz.",
          "source": {
            "file": "07_Review2026.pdf",
            "location": "Sayfa 20–30"
          },
          "isNew": false
        },
        {
          "textTr": "Review Example 5'te Jacobi veya Gauss-Seidel'e başlamadan önce $|a_{ii}| > \\sum_{j \\ne i} |a_{ij}|$ kontrolü yapılır; sağlanmıyorsa satırlar yer değiştirilir.",
          "source": {
            "file": "07_Review2026.pdf",
            "location": "Sayfa 36–37"
          },
          "isNew": false
        },
        {
          "textTr": "Slayt notu: Sayfa 45 yalnızca kapanış slaytıdır ('The End / Have a nice week!', OCR ile doğrulandı). Ayrıca Sayfa 39'da $y^{(3)}$ hesabında $x^{(2)}=1.49$ yerine $1.28$ yazım hatası vardır; hesaplarda Python doğrulaması esastır.",
          "source": {
            "file": "07_Review2026.pdf",
            "location": "Sayfa 39, 45"
          },
          "isNew": false
        }
      ]
    },
    {
      "id": "cse317-sum-08",
      "file": "Sunumlar/10_Root_finding_2025.pdf",
      "title": "10 — Root-Finding Methods (Bisection, Newton-Raphson, Secant, Fixed Point)",
      "isNew": false,
      "topics": [
        {
          "text": "Kök bulma adımları, IVT, MVT ve kök varlık/teklik teoremi",
          "range": "Sayfa 3–12",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 3–12"
          },
          "isNew": false
        },
        {
          "text": "Bisection Method: algoritma, örnek ve hata sınırı / iterasyon sayısı hesabı",
          "range": "Sayfa 14–26",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 14–26"
          },
          "isNew": false
        },
        {
          "text": "Newton-Raphson Method: türetme, yeterli koşul, multiple roots ve order of convergence",
          "range": "Sayfa 28–49",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 28–49"
          },
          "isNew": false
        },
        {
          "text": "Secant Method: Newton'dan türetme, karşılaştırma, yakınsaklık mertebesi ($R \\approx 1.618$) ve örnek",
          "range": "Sayfa 51–58",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 51–58"
          },
          "isNew": false
        },
        {
          "text": "Fixed Point Iteration Method: Fixed Point Theorem, $g(x)$ seçimi karşılaştırması ve hata sınırları",
          "range": "Sayfa 60–72",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 60–72"
          },
          "isNew": false
        }
      ],
      "definitions": [
        {
          "termEn": "Intermediate Value Theorem (IVT)",
          "textTr": "$f \\in C[a,b]$ ve $s$, $f(a)$ ile $f(b)$ arasındaysa $f(c)=s$ sağlayan en az bir $c \\in [a,b]$ vardır. $f(a)f(b)<0$ ise $[a,b]$ içinde en az bir kök bulunur; ayrıca $f$ kesin artan/azalansa kök tektir.",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 7–8"
          },
          "isNew": false
        },
        {
          "termEn": "Bisection Method",
          "textTr": "$f(a)f(b)<0$ koşulunu sağlayan aralığı her adımda orta nokta $p_n=(a_n+b_n)/2$ ile ikiye bölerek kökü daraltan yöntemdir.",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 14–19"
          },
          "isNew": false
        },
        {
          "termEn": "Multiple Root (Order $M$)",
          "textTr": "$f(p)=f'(p)=\\dots=f^{(M-1)}(p)=0$ ve $f^{(M)}(p) \\ne 0$ ise $p$ kökü $M$. mertebeden köktür ($M=1$: simple root, $M=2$: double root).",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 35–36"
          },
          "isNew": false
        },
        {
          "termEn": "Order of Convergence ($R$)",
          "textTr": "$E_n = p - p_n$ olmak üzere $\\lim_{n\\to\\infty} \\frac{|E_{n+1}|}{|E_n|^R} = A$ ($A \\ne 0$) ise $R$ yakınsaklık mertebesi, $A$ asymptotic error constant'tır ($R=1$: linear, $R=2$: quadratic, $R=3$: cubic).",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 39–40"
          },
          "isNew": false
        },
        {
          "termEn": "Fixed Point",
          "textTr": "$g(p)=p$ eşitliğini sağlayan $p$ noktasıdır; $f(x)=0$ denklemi $x=g(x)$ biçiminde yazılarak $p_{k+1}=g(p_k)$ iterasyonu kurulur.",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 60–62"
          },
          "isNew": false
        }
      ],
      "formulas": [
        {
          "expr": "$$|p - p_n| \\le \\frac{b - a}{2^{n+1}} \\quad (n = 1, 2, \\dots)$$",
          "noteTr": "Bisection Method hata sınırı teoremi (slayt 24 notasyonuyla; $[1,2]$ aralığında $10^{-3}$ doğruluk için $n=9$ iterasyon bulunur).",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 24–26"
          },
          "isNew": false
        },
        {
          "expr": "$$p_{k+1} = p_k - \\frac{f(p_k)}{f'(p_k)}$$",
          "noteTr": "Newton-Raphson iterasyonu. (Slayt 28'de işaret hatasıyla $+$ yazılmıştır; doğru formül slayt 32, 43, 52'de $-$ ile verilmiştir.)",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 32, 52"
          },
          "isNew": false
        },
        {
          "expr": "$$\\lim_{n\\to\\infty} \\frac{|E_{n+1}|}{|E_n|^2} = \\frac{|f''(p)|}{2|f'(p)|} \\text{ (simple)}, \\qquad \\lim_{n\\to\\infty} \\frac{|E_{n+1}|}{|E_n|} = \\frac{M-1}{M} \\text{ (order } M\\text{)}$$",
          "noteTr": "Newton-Raphson yakınsaklık mertebesi: basit kökte quadratic ($R=2$), çok katlı kökte linear ($R=1$).",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 41"
          },
          "isNew": false
        },
        {
          "expr": "$$p_{k+1} = p_k - \\frac{p_k - p_{k-1}}{f(p_k) - f(p_{k-1})} f(p_k), \\qquad R = \\frac{1+\\sqrt{5}}{2} \\approx 1.618$$",
          "noteTr": "Secant Method iterasyon formülü ve basit kökte yakınsaklık mertebesi.",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 52, 54"
          },
          "isNew": false
        },
        {
          "expr": "$$|p - p_n| \\le k |p - p_{n-1}|, \\qquad |p - p_n| \\le \\frac{k^n}{1-k} |p_1 - p_0|$$",
          "noteTr": "Yakınsak Fixed Point iterasyonunda ($|g'(x)| < k < 1$, $a < g(x) < b$) hata sınırları.",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 61, 72"
          },
          "isNew": false
        }
      ],
      "highlights": [
        {
          "textTr": "Newton-Raphson pratik yeterli koşulu: $f \\in C^2[a,b]$, $f'(x) \\ne 0$ ve $f''(x) \\ne 0$ ise $f(p_0)f''(p_0) > 0$ seçilen $p_0$ için yakınsar (gerekli değil, sadece yeterli koşuldur).",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 31"
          },
          "isNew": false
        },
        {
          "textTr": "Newton-Raphson tek başlangıç noktası ($p_0$) ve $f'(x)$ türevi gerektirir; Secant Method türev gerektirmez fakat iki başlangıç noktası ($p_0, p_1$) ister ve $R \\approx 1.618$ mertebesiyle yakınsar.",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 52, 54"
          },
          "isNew": false
        },
        {
          "textTr": "Fixed Point'te iyi $g(x)$ seçimi: $g([a,b]) \\subset (a,b)$ ve sabit nokta civarında $|g'(x)|$ olabildiğince küçük olmalıdır ($g_5$ yani Newton biçimi en hızlı yakınsayandır).",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 70–71"
          },
          "isNew": false
        }
      ]
    },
    {
      "id": "cse317-sum-09",
      "file": "Sunumlar/11_Numerical_Differentiation_2025.pdf",
      "title": "11 — Numerical Differentiation, Richardson Extrapolation & Euler's Method",
      "isNew": false,
      "topics": [
        {
          "text": "Forward ve Backward difference formülleri ($O(h)$) ve örnek ($f(x)=1/(1+x^2)$)",
          "range": "Sayfa 3–7",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 3–7"
          },
          "isNew": false
        },
        {
          "text": "Central difference formülleri: $O(h^2)$ (1.–4. türev) ve $O(h^4)$ (1.–4. türev) türetmeleri ve örnek",
          "range": "Sayfa 8–28",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 8–28"
          },
          "isNew": false
        },
        {
          "text": "Lagrange polinomu tabanlı non-central 3-point formula türetmesi ($O(h^2)$)",
          "range": "Sayfa 29–34",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 29–34"
          },
          "isNew": false
        },
        {
          "text": "Richardson Extrapolation: $D_0(h)$ ve $D_0(2h)$ birleştirme, genel teorem ve $f(x)=\\cos x$ örneği",
          "range": "Sayfa 36–40",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 36–40"
          },
          "isNew": false
        },
        {
          "text": "Uygulama: ODE Initial Value Problem (IVP) için Euler's Method ve mutlak hata tablosu",
          "range": "Sayfa 42–48",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 42–48"
          },
          "isNew": false
        }
      ],
      "definitions": [
        {
          "termEn": "Forward / Backward Difference",
          "textTr": "$f'(x) \\approx \\frac{f(x+h)-f(x)}{h}$ formülünde $h>0$ ise forward difference, $h<0$ ise backward difference adını alır; kesme hatası $O(h)$ mertebesindedir.",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 4–5"
          },
          "isNew": false
        },
        {
          "termEn": "Central Difference Formula",
          "textTr": "$x$ etrafında simetrik düğümler ($x \\pm h$, $x \\pm 2h$) kullanarak tek/çift Taylor terimlerini sadeleştirip daha yüksek ($O(h^2)$ veya $O(h^4)$) doğruluk sağlayan türev yaklaşımıdır.",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 8–10, 22"
          },
          "isNew": false
        },
        {
          "termEn": "Richardson Extrapolation",
          "textTr": "Düşük mertebeli iki türev yaklaşımını ($D_{k-1}(h)$ ve $D_{k-1}(2h)$) uygun doğrusal kombinasyonla birleştirip baş hata terimini yok ederek daha yüksek mertebeli yaklaşım üretme yöntemidir.",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 36–37, 40"
          },
          "isNew": false
        },
        {
          "termEn": "Euler's Method",
          "textTr": "$y'=f(t,y)$, $y(t_0)=y_0$ başlangıç değer probleminde türevi forward difference ile yaklaşıklaştırarak adım adım $y_{k+1}$ hesaplayan yöntemdir.",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 42–43"
          },
          "isNew": false
        }
      ],
      "formulas": [
        {
          "expr": "$$f'(x) \\approx \\frac{f(x+h)-f(x-h)}{2h} \\; O(h^2), \\qquad f''(x) \\approx \\frac{f(x+h)-2f(x)+f(x-h)}{h^2} \\; O(h^2)$$",
          "noteTr": "$O(h^2)$ central difference formülleri (3. ve 4. türevler slayt 19'da verilmiştir).",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 8, 19–21"
          },
          "isNew": false
        },
        {
          "expr": "$$f'(x) \\approx \\frac{-f(x+2h)+8f(x+h)-8f(x-h)+f(x-2h)}{12h} \\; O(h^4)$$",
          "noteTr": "$O(h^4)$ birinci türev central difference formülü; $f''$ için $(-f(x+2h)+16f(x+h)-30f(x)+16f(x-h)-f(x-2h))/(12h^2)$.",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 18, 22, 24–25"
          },
          "isNew": false
        },
        {
          "expr": "$$f'(x_0) \\approx \\frac{1}{h}\\left(-\\frac{3}{2}f(x_0) + 2f(x_0+h) - \\frac{1}{2}f(x_0+2h)\\right), \\quad E = \\frac{h^2}{6} f^{(3)}(\\xi)$$",
          "noteTr": "Non-central 3-point formula ($O(h^2)$).",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 34"
          },
          "isNew": false
        },
        {
          "expr": "$$f'(x) = \\frac{4^k D_{k-1}(h) - D_{k-1}(2h)}{4^k - 1} + O(h^{2k+2})$$",
          "noteTr": "Genel Richardson Extrapolation teoremi ($k=1$ için $\\frac{4D_0(h)-D_0(2h)}{3}$, $O(h^4)$ verir).",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 37, 40"
          },
          "isNew": false
        },
        {
          "expr": "$$y_{k+1} = y_k + h f(t_k, y_k), \\qquad t_{k+1} = t_k + h, \\qquad h = \\frac{b-a}{M}$$",
          "noteTr": "Euler's Method adım formülü ($k=0, 1, \\dots, M-1$).",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 42–43"
          },
          "isNew": false
        }
      ],
      "highlights": [
        {
          "textTr": "Aynı adım büyüklüğü ($h=0.01$) için $f(x)=\\cos x$, $x=0.8$ noktasında $O(h^2)$ central hatası $1.1941\\times 10^{-5}$ iken $O(h^4)$ (veya Richardson $\\frac{4D_0(h)-D_0(2h)}{3}$) hatası $1.7\\times 10^{-8}$ mertebesine düşer.",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 27–28, 39"
          },
          "isNew": false
        },
        {
          "textTr": "Slayt 37–39'da Richardson extrapolation'ın $D_0(h)$ ve $D_0(2h)$ ile uygulanmasının doğrudan 4. derece central difference formülünü ürettiği gösterilmiştir.",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 37–39"
          },
          "isNew": false
        },
        {
          "textTr": "Euler's Method'da $t$ ilerledikçe (ör. $y'=3y+3t$, $h=0.1$) yerel hatalar birikerek mutlak hata ($E_k=|y_k - y(t_k)|$) hızla büyür ($E_1=0.0665 \\to E_5=1.0250$).",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 48"
          },
          "isNew": false
        }
      ]
    },
    {
      "id": "cse317-sum-10",
      "file": "Sunumlar/12_Numerical_Integration_2025.pdf",
      "title": "12 — Numerical Integration (Newton-Cotes & Composite Rules)",
      "isNew": false,
      "topics": [
        {
          "text": "Numerical integration motivasyonu ve Taylor series ile integral hesabı ($\\int_0^1 e^{-x^2}dx$)",
          "range": "Sayfa 3–7",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 3–7"
          },
          "isNew": false
        },
        {
          "text": "Quadrature formula tanımı; Midpoint, Trapezoidal ve Simpson's rule türetmeleri",
          "range": "Sayfa 9–22",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 9–22"
          },
          "isNew": false
        },
        {
          "text": "Degree of precision tanımı ve Midpoint ($n=1$), Trapezoidal ($n=1$), Simpson ($n=3$) doğrulaması",
          "range": "Sayfa 23–27",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 23–27"
          },
          "isNew": false
        },
        {
          "text": "Closed ($M=1..4$, Simpson's 3/8 dahil) ve Open ($M=0..3$) Newton-Cotes formülleri, hata terimleri ve $\\int_0^{\\pi/4} \\sin x\\,dx$ karşılaştırması",
          "range": "Sayfa 28–39",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 28–39"
          },
          "isNew": false
        },
        {
          "text": "Composite Midpoint, Composite Trapezoidal ve Composite Simpson's rules + $\\int_0^4 \\frac{2}{x^2+4}dx$ örneği",
          "range": "Sayfa 41–56",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 41–56"
          },
          "isNew": false
        }
      ],
      "definitions": [
        {
          "termEn": "Quadrature Formula",
          "textTr": "$\\int_a^b f(x)\\,dx \\approx Q[f] = \\sum_{k=0}^M w_k f(x_k)$ biçiminde düğüm noktaları ($x_k$) ve ağırlıklar ($w_k$) ile belirli integrali yaklaşık hesaplayan formüldür.",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 9–11"
          },
          "isNew": false
        },
        {
          "termEn": "Closed vs Open Newton-Cotes",
          "textTr": "Eşit aralıklı düğümlerde uç noktalar $a, b$ toplama dahilse ($x_0=a, x_M=b$) closed Newton-Cotes (Trapezoidal, Simpson, 3/8); dahil değilse open Newton-Cotes (Midpoint vb.) adını alır.",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 18"
          },
          "isNew": false
        },
        {
          "termEn": "Degree of Precision",
          "textTr": "Bir quadrature formülünün derece $i \\le n$ olan tüm polinomlar için $E[P_i]=0$ verirken en az bir $n+1$. derece polinom için $E[P_{n+1}] \\ne 0$ ürettiği en büyük pozitif tamsayı $n$'dir.",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 23"
          },
          "isNew": false
        },
        {
          "termEn": "Composite Newton-Cotes",
          "textTr": "Geniş aralıklarda yüksek dereceli polinomların salınım (oscillation) sorununu önlemek için $[a,b]$ aralığını alt aralıklara bölüp her birinde düşük mertebeli kural uygulama yaklaşımıdır.",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 41–42"
          },
          "isNew": false
        }
      ],
      "formulas": [
        {
          "expr": "$$Q_M[f] = 2h f(x_0+h) + \\frac{h^3}{3}f''(c), \\quad Q_T[f] = \\frac{h}{2}(f_0+f_1) - \\frac{h^3}{12}f''(c), \\quad Q_S[f] = \\frac{h}{3}(f_0+4f_1+f_2) - \\frac{h^5}{90}f^{(4)}(c)$$",
          "noteTr": "Temel Midpoint ($M=0$ açık, $h=(b-a)/2$), Trapezoidal ($M=1$ kapalı, $h=b-a$) ve Simpson's ($M=2$ kapalı, $h=(b-a)/2$) kuralları ve hata terimleri.",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 28–30"
          },
          "isNew": false
        },
        {
          "expr": "$$\\int_{x_0}^{x_3} f(x)\\,dx = \\frac{3h}{8}(f_0+3f_1+3f_2+f_3) - \\frac{3h^5}{80}f^{(4)}(c)$$",
          "noteTr": "Simpson's Three-Eighths Rule (Closed Newton-Cotes, $M=3$). $M=4$ kapalı: $\\frac{2h}{45}(7f_0+32f_1+12f_2+32f_3+7f_4) - \\frac{8h^7}{945}f^{(6)}(c)$.",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 31"
          },
          "isNew": false
        },
        {
          "expr": "$$M(f,h) = h\\sum_{k=0}^{N-1} f\\!\\left(x_k + \\frac{h}{2}\\right) + \\frac{b-a}{6}h^2 f''(c), \\qquad T(f,h) = \\frac{h}{2}\\!\\left[f(a)+f(b)+2\\sum_{k=1}^{N-1} f(x_k)\\right] - \\frac{b-a}{12}h^2 f''(c)$$",
          "noteTr": "Composite Midpoint ($h=(b-a)/N$) ve Composite Trapezoidal ($h=(b-a)/N$) formülleri ve hata terimleri.",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 43, 45"
          },
          "isNew": false
        },
        {
          "expr": "$$S(f,h) = \\frac{h}{3}\\!\\left[f(a)+f(b)+2\\sum_{k=1}^{N-1} f(x_{2k}) + 4\\sum_{k=1}^{N} f(x_{2k-1})\\right] - \\frac{b-a}{180}h^4 f^{(4)}(c)$$",
          "noteTr": "Composite Simpson's rule ($2N$ alt aralık, $h=(b-a)/(2N)$; slayt 48'deki indis aralığı yerine slayt 47 ve 54'teki doğru toplam indisleri esas alınmıştır).",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 46–48, 54"
          },
          "isNew": false
        }
      ],
      "highlights": [
        {
          "textTr": "Degree of precision değerleri sınavda sıkça sorulur: Midpoint = 1, Trapezoidal = 1, Simpson's = 3 (bu yüzden $\\int_0^2 (3x^2+2x)dx$ için Simpson tam sonucu 12 verir!).",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 22, 24–27"
          },
          "isNew": false
        },
        {
          "textTr": "Alternating series hata testi ile $\\int_0^1 e^{-x^2}dx$ integralinde $|E| \\le 0.001$ için $\\frac{1}{(2n+1)n!} \\le 0.001$ koşulunu sağlayan $n=5$ seçilir ($11\\cdot 5!=1320>1000$).",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 6–7"
          },
          "isNew": false
        },
        {
          "textTr": "Composite Simpson's rule için alt aralık sayısı **çift** ($2N$) olmalıdır; $O(h^4)$ hata mertebesi sayesinde aynı örnekte ($\\int_0^4 \\frac{2}{x^2+4}dx$) $N=8$ ile tam değere 4 basamakta ($1.1071$) ulaşır.",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 46, 54–56"
          },
          "isNew": false
        }
      ]
    },
    {
      "id": "cse317-sum-11",
      "file": "Sunumlar/13_Eigenvalue_Problem_2025.pdf",
      "title": "13 — Romberg Integration, Gershgorin Theorem & Power Methods",
      "isNew": false,
      "topics": [
        {
          "text": "Romberg Integration: Composite Trapezoidal'e Richardson extrapolation uygulanması ve $\\int_0^4 \\frac{2}{x^2+4}dx$ örneği",
          "range": "Sayfa 3–8",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 3–8"
          },
          "isNew": false
        },
        {
          "text": "Eigenvalue/eigenvector tanımı, characteristic polynomial $p_A(\\lambda)$, diagonalizable matrices ve 3×3 örnek",
          "range": "Sayfa 10–19",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 10–19"
          },
          "isNew": false
        },
        {
          "text": "Gershgorin Circle Theorem ile özdeğer konumlarını belirleme ve örnek ($A_{3\\times 3}$)",
          "range": "Sayfa 21–25",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 21–25"
          },
          "isNew": false
        },
        {
          "text": "Dominant eigenvalue, Power Method with inner product ve Power Method with normalized vectors",
          "range": "Sayfa 27–47",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 27–47"
          },
          "isNew": false
        },
        {
          "text": "Inverse Power Method (en küçük özdeğer) ve Inverse Power Method with shifting ($q$ değerine en yakın özdeğer)",
          "range": "Sayfa 48–59",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 48–59"
          },
          "isNew": false
        }
      ],
      "definitions": [
        {
          "termEn": "Romberg Integration",
          "textTr": "$n=1,2,4,8,\\dots$ için Composite Trapezoidal sonuçlarını ($R_{k,1}$) Richardson extrapolation ile sütun sütun geliştirerek yüksek doğruluklu üçgen tablo ($R_{k,j}$) üreten yöntemdir.",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 3–5"
          },
          "isNew": false
        },
        {
          "termEn": "Eigenvalue, Eigenvector & Characteristic Polynomial",
          "textTr": "Sıfırdan farklı $x$ için $Ax = \\lambda x$ sağlayan $\\lambda$ sayısına eigenvalue, $x$'e eigenvector denir; özdeğerler $p_A(\\lambda) = \\det(\\lambda I_n - A) = 0$ kökleridir.",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 10"
          },
          "isNew": false
        },
        {
          "termEn": "Diagonalizable Matrix",
          "textTr": "$n$ adet linearly independent eigenvector'e sahip olan (veya $T^{-1}AT$ köşegenleştirilebilen) $n \\times n$ matristir.",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 12"
          },
          "isNew": false
        },
        {
          "termEn": "Dominant Eigenvalue",
          "textTr": "$|\\lambda_k| > \\max_{i \\ne k} |\\lambda_i|$ kesin eşitsizliğini sağlayan özdeğerdir; bir matrisin en fazla bir dominant eigenvalue'su olabilir.",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 28"
          },
          "isNew": false
        },
        {
          "termEn": "Normalized Vector ($\\infty$-norm / max component)",
          "textTr": "Mutlak değeri en büyük bileşeni 1 olan vektördür; $y_{k+1}$ vektörünün mutlak değeri en büyük bileşenine bölünerek elde edilir (inner product versiyonunda ise Öklid normu $\\|x\\|=1$ yapılır).",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 36–37, 42–43"
          },
          "isNew": false
        }
      ],
      "formulas": [
        {
          "expr": "$$R_{k,j} = \\frac{4^{j-1} R_{k,j-1} - R_{k-1,j-1}}{4^{j-1} - 1} \\qquad (j = 2, 3, \\dots, \\; k = j, j+1, \\dots)$$",
          "noteTr": "Romberg integration genel özyineleme formülü ($R_{k,1}$ = $2^{k-1}$ alt aralıklı Composite Trapezoidal).",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 4–5"
          },
          "isNew": false
        },
        {
          "expr": "$$R_i := \\left\\{z \\in \\mathbb{C} : |z - a_{ii}| \\le \\sum_{j=1, j \\ne i}^{n} |a_{ij}|\\right\\}, \\qquad R = \\bigcup_{i=1}^{n} R_i$$",
          "noteTr": "Gershgorin Circle Theorem: tüm özdeğerler $R$ birleşimi içindedir; diğerlerinden ayrık $k$ çemberin birleşimi tam olarak $k$ özdeğer içerir.",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 22"
          },
          "isNew": false
        },
        {
          "expr": "$$y_{k+1} = Ax_k, \\quad x_{k+1} = \\frac{y_{k+1}}{\\|y_{k+1}\\|_2}, \\quad \\lambda_1 \\approx \\langle Ax_k, x_k \\rangle$$",
          "noteTr": "Power Method with inner product formülü.",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 37"
          },
          "isNew": false
        },
        {
          "expr": "$$y_{k+1} = Ax_k, \\quad x_{k+1} = \\frac{1}{\\rho_{k+1}} y_{k+1}, \\quad \\lambda_1 \\approx \\rho_{k+1}$$",
          "noteTr": "Power Method with normalized vectors: $\\rho_{k+1}$, $y_{k+1}$ vektörünün mutlak değeri en büyük bileşenidir (slayt 43'te $\\rho_{k+1}\\cdot y_{k+1}$ baskı hatası vardır; örnek 45–46'daki gibi $\\frac{1}{\\rho_{k+1}}y_{k+1}$ uygulanır).",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 43, 45–46"
          },
          "isNew": false
        },
        {
          "expr": "$$Ay = x_k \\implies \\lambda_n \\approx \\frac{1}{\\rho_{k+1}}, \\qquad (qI - A)y = x_k \\implies \\lambda_{\\text{closest}} \\approx q - \\frac{1}{\\rho_{k+1}}$$",
          "noteTr": "Inverse Power Method (en küçük $|\\lambda_n|$) ve shifting versiyonu ($q$'ya en yakın özdeğer).",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 54–59"
          },
          "isNew": false
        }
      ],
      "highlights": [
        {
          "textTr": "Power Method önkoşulları: (1) tek bir dominant eigenvalue ($|\\lambda_1|>|\\lambda_2|$), (2) $n$ adet linearly independent eigenvector (diagonalizability). Örneğin $\\lambda_1=5, \\lambda_2=-5$ olduğunda dominant eigenvalue yoktur!",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 30–31"
          },
          "isNew": false
        },
        {
          "textTr": "Inverse Power Method'da $A^{-1}$ matrisini açıkça hesaplamak pahalıdır; bunun yerine her adımda $Ay = x_k$ lineer sistemi (tercihen önceden bulunmuş $LU$ ayrıştırmasıyla) çözülür.",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 54–55"
          },
          "isNew": false
        },
        {
          "textTr": "Slayt notu: Sayfa 8'deki $R_{3,3}$ formülünde $R_{2,2}$ yerine $R_{3,1}$ yazım hatası vardır (sayısal değer $1.0667$ doğru kullanılmıştır); Sayfa 47'deki relative error mutlak değer nedeniyle $+0.0972$ olmalıdır.",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 8, 47"
          },
          "isNew": false
        }
      ]
    },
    {
      "id": "cse317-sum-14",
      "file": "Sunumlar/14_Symmetric_Eigenvalue_Problem_2025.pdf",
      "title": "14 — Shifted Inverse Power, Aitken Acceleration & Symmetric Eigenvalue Problem",
      "isNew": true,
      "topics": [
        {
          "text": "Inverse Power Method tekrarı: en küçük özdeğeri $A^{-1}$ üzerinde Power Method ve $Ay = x_k$ ($LU$) çözümüyle bulma",
          "range": "Sayfa 2–8",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 2–8"
          },
          "isNew": true
        },
        {
          "text": "Shifted Inverse Power Method: $(qI - A)y = x_k$ çözümüyle $q$ değerine en yakın özdeğer ve $A = \\begin{bmatrix}9 & 7 \\\\ 7 & 9\\end{bmatrix}$, $q = 12$ örneği",
          "range": "Sayfa 9–14",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 9–14"
          },
          "isNew": true
        },
        {
          "text": "Aitken $\\Delta^2$ Acceleration Process teoremi ve Power Method yakınsamasını hızlandırma örneği",
          "range": "Sayfa 15–19",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 15–19"
          },
          "isNew": true
        },
        {
          "text": "Symmetric ve orthogonal matrices, $Q^T A Q = D$ teoremi ve $3\\times 3$ simetrik matrisin ortogonal köşegenleştirme örneği",
          "range": "Sayfa 21–31",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 21–31"
          },
          "isNew": true
        },
        {
          "text": "Rayleigh quotient $r(x)$ ve Rayleigh Quotient Iteration Method (RQM) algoritması ile $2\\times 2$ örneği",
          "range": "Sayfa 33–39",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 33–39"
          },
          "isNew": true
        }
      ],
      "definitions": [
        {
          "termEn": "Aitken Delta-Squared Acceleration",
          "textTr": "Doğrusal yakınsayan bir $\\{r_n\\}$ dizisinden $s_n = \\frac{r_n r_{n+2} - r_{n+1}^2}{r_{n+2} - 2r_{n+1} + r_n}$ formülüyle aynı limite daha hızlı yakınsayan yeni bir $\\{s_n\\}$ dizisi üretme yöntemidir.",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 15–16"
          },
          "isNew": true
        },
        {
          "termEn": "Symmetric & Orthogonal Matrix",
          "textTr": "$A^T = A$ ise $A$ symmetric, $Q^T = Q^{-1}$ (yani $Q^T Q = I$) ise $Q$ orthogonal matristir; bir matris ancak sütunları orthonormal vektörlerden oluşuyorsa orthogonaldir.",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 21"
          },
          "isNew": true
        },
        {
          "termEn": "Real Symmetric Matrix Spectral Theorem",
          "textTr": "Reel simetrik bir $n\\times n$ matrisin ($A^T = A$) tüm özdeğerleri reeldir, $n$ adet linearly independent eigenvector vardır ve $Q^T A Q = D$ olacak şekilde bir orthogonal matrix $Q$ mevcuttur.",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 22"
          },
          "isNew": true
        },
        {
          "termEn": "Rayleigh Quotient",
          "textTr": "Sıfırdan farklı bir $x$ vektörü ve reel simetrik $A$ için özdeğer yaklaşımı veren $r(x) = \\frac{x^T A x}{x^T x}$ skaler ifadesidir.",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 33–34"
          },
          "isNew": true
        }
      ],
      "formulas": [
        {
          "expr": "$$(qI - A)y = x_k, \\qquad \\lambda = \\frac{1}{q - \\mu} \\implies \\mu \\approx q - \\frac{1}{\\rho_{k+1}}$$",
          "noteTr": "Shifted Inverse Power Method: $q$ değerine en yakın $\\mu$ özdeğerini bulmak için $(qI - A)^{-1}$ üzerinde Power Method uygulanır.",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 9, 12"
          },
          "isNew": true
        },
        {
          "expr": "$$s_n = \\frac{r_n r_{n+2} - r_{n+1}^2}{r_{n+2} - 2r_{n+1} + r_n} \\qquad (n \\ge 0)$$",
          "noteTr": "Aitken $\\Delta^2$ hızlandırma formülü; $\\frac{s_n - r}{r_n - r} \\to 0$ olarak daha hızlı yakınsar.",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 16"
          },
          "isNew": true
        },
        {
          "expr": "$$Q^T Q = I, \\qquad Q^T A Q = D$$",
          "noteTr": "Reel simetrik matrisin orthogonal diagonalization bağıntısı ($D$: özdeğerler, $Q$: orthonormal özvektör sütunları).",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 21–22, 31"
          },
          "isNew": true
        },
        {
          "expr": "$$(A - \\lambda^{(k-1)} I)y^{(k)} = x^{(k-1)}, \\quad x^{(k)} = \\frac{y^{(k)}}{\\|y^{(k)}\\|}, \\quad \\lambda^{(k)} = (x^{(k)})^T A x^{(k)}$$",
          "noteTr": "Rayleigh Quotient Iteration Method (RQM) algoritması (yalnızca reel simetrik matrislerde yakınsaması garantilidir).",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 33, 35"
          },
          "isNew": true
        }
      ],
      "examTips": [
        {
          "textTr": "Shifted Inverse Power Method sorularında $(qI - A)$ matrisi ile $(A - qI)$ matrisi işaret farkı taşır! Dersteki formül $(qI - A)y = x_k$ olduğundan özdeğer geri dönüşümü $\\mu = q - 1/\\lambda$ şeklindedir.",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 9, 12"
          },
          "isNew": true
        },
        {
          "textTr": "Slayt notu: Sayfa 29 metninde $\\lambda_3 = 1$ yazım hatası vardır (doğrusu Sayfa 30'da verildiği gibi $\\lambda_3 = -1$'dir). Ayrıca Sayfa 37–39'daki RQM örneği, Sayfa 35'teki $(A - \\lambda^{(k-1)}I)y^{(k)} = x^{(k-1)}$ sistemini çözmek yerine $y^{(1)} = Ax^{(0)}$ (Power Method with inner product) adımıyla ilerler.",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 29–30, 35–39"
          },
          "isNew": true
        }
      ]
    },
    {
      "id": "cse317-sum-12",
      "file": "Sinav_Calisma/CSE317_2024_25_fall_Midterm.pdf",
      "title": "Geçmiş Sınav — 2024–25 Fall Midterm Exam (25.11.2025)",
      "isNew": false,
      "topics": [
        {
          "text": "Q1 (5+5+10=20p): Relative error aralığı ($p=1420$, $R_p \\le 10^{-4}$), scientific form ve Maclaurin serisi ($\\sin 1$) terim sayısı / hata",
          "range": "Sayfa 1",
          "source": {
            "file": "CSE317_2024_25_fall_Midterm.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        },
        {
          "text": "Q2 (5+5+10=20p): $3\\times 3$ matriste doğrudan LU olmadığını gösterme, permutation matrix $P$ bulma ve $PA=LU$ ayrıştırması",
          "range": "Sayfa 2",
          "source": {
            "file": "CSE317_2024_25_fall_Midterm.pdf",
            "location": "Sayfa 2"
          },
          "isNew": false
        },
        {
          "text": "Q3 (10+10=20p): $2\\times 2$ parametrik matriste LU, strict diagonal dominance, SPD koşulları ve partial pivoting ile $2\\times 2$ çözüm",
          "range": "Sayfa 2",
          "source": {
            "file": "CSE317_2024_25_fall_Midterm.pdf",
            "location": "Sayfa 2"
          },
          "isNew": false
        },
        {
          "text": "Q4 (5+5+10=20p): $2\\times 2$ sistemde SOR ($w=1.5$) yakınsaklık kanıtı, şema kurulumu ve 2 adım (2 basamak yuvarlama)",
          "range": "Sayfa 3",
          "source": {
            "file": "CSE317_2024_25_fall_Midterm.pdf",
            "location": "Sayfa 3"
          },
          "isNew": false
        },
        {
          "text": "Q5 (5+10+5=20p): $3\\times 3$ sistemde Gauss-Seidel şeması, 2 iterasyon (2 basamak yuvarlama) ve mutlak hatalar toplamı",
          "range": "Sayfa 4",
          "source": {
            "file": "CSE317_2024_25_fall_Midterm.pdf",
            "location": "Sayfa 4"
          },
          "isNew": false
        }
      ],
      "definitions": [
        {
          "termEn": "Exam Format & Grading Style",
          "textTr": "Toplam 5 ana soru × 20 puan = 100 puan, süre 90 dakika. Her soru `a-b-c` alt şıklı olup gerekçesiz sonuçlara tam puan verilmeyeceği özellikle uyarılmaktadır.",
          "source": {
            "file": "CSE317_2024_25_fall_Midterm.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        },
        {
          "termEn": "2×2 Matrix Classification Question Pattern",
          "textTr": "$A=\\begin{bmatrix}a & b\\\\ c & d\\end{bmatrix}$ için aynı anda (i) LU factorization, (ii) strictly diagonally dominant ve (iii) symmetric positive definite olma koşullarını yazdırma soru kalıbıdır.",
          "source": {
            "file": "CSE317_2024_25_fall_Midterm.pdf",
            "location": "Sayfa 2"
          },
          "isNew": false
        }
      ],
      "formulas": [
        {
          "expr": "$$\\left|\\sum_{k=n+1}^{\\infty} \\frac{(-1)^k x^{2k+1}}{(2k+1)!}\\right| \\le \\frac{|x|^{2n+3}}{(2n+3)!}$$",
          "noteTr": "$\\sin 1$ Maclaurin serisi kalan terim üst sınırı (slayttaki toplamda $x^{k+1}$ yazım hatası vardır; doğru kuvvet $x^{2k+1}$).",
          "source": {
            "file": "CSE317_2024_25_fall_Midterm.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        },
        {
          "expr": "$$\\frac{|\\hat{p} - p|}{|p|} \\le 10^{-4} \\implies \\hat{p} \\in [p(1-10^{-4}),\\; p(1+10^{-4})]$$",
          "noteTr": "Q1(a) relatif hata üst sınırından izin verilen en geniş $[a,b]$ aralığını bulma bağıntısı.",
          "source": {
            "file": "CSE317_2024_25_fall_Midterm.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        }
      ],
      "highlights": [
        {
          "textTr": "Hocanın tipik 3-parçalı soru kurgusu: (a) teorik koşul/varlık kanıtı, (b) belirtilen ondalık basamak yuvarlamasıyla adım adım sayısal hesap, (c) hata hesabı veya uygulama.",
          "source": {
            "file": "CSE317_2024_25_fall_Midterm.pdf",
            "location": "Sayfa 1–4"
          },
          "isNew": false
        },
        {
          "textTr": "Sınavda açıkça istenen yuvarlama kuralına ('2 digits after the decimal point with rounding', '6 digits after the decimal point with rounding') her ara adımda sıkı sıkıya uyulmalıdır.",
          "source": {
            "file": "CSE317_2024_25_fall_Midterm.pdf",
            "location": "Sayfa 1–4"
          },
          "isNew": false
        },
        {
          "textTr": "Q5(c)'de istenen 'sum of absolute errors of all the unknowns' yani $\\sum |x_i - x_i^{(2)}|$ metriği sıkça final ve vize kapanış alt şıkkı olarak kullanılır.",
          "source": {
            "file": "CSE317_2024_25_fall_Midterm.pdf",
            "location": "Sayfa 4"
          },
          "isNew": false
        }
      ]
    },
    {
      "id": "cse317-sum-13",
      "file": "Sinav_Calisma/Cse317_practice.pdf",
      "title": "Çalışma Soruları — Midterm Practice Questions (2023–2024 Fall)",
      "isNew": false,
      "topics": [
        {
          "text": "Q1–Q2: $3\\times 3$ matriste $A=LU$ ve $PA=LU$ ile ileri/geri yerine koyma (forward/back substitution)",
          "range": "Sayfa 1",
          "source": {
            "file": "Cse317_practice.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        },
        {
          "text": "Q3: Cholesky factorization ipucuyla $3\\times 3$ matrisin positive definite olduğunu kanıtlama",
          "range": "Sayfa 1",
          "source": {
            "file": "Cse317_practice.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        },
        {
          "text": "Q4: $4\\times 4$ lineer sistemde trivial pivoting ve partial pivoting (3 basamak yuvarlama)",
          "range": "Sayfa 1",
          "source": {
            "file": "Cse317_practice.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        },
        {
          "text": "Q5–Q6: $3\\times 3$ sistemlerde Jacobi, Gauss-Seidel ve SOR ($w=1.5$) yakınsaklık kontrolü ve ilk 2 iterasyon",
          "range": "Sayfa 2",
          "source": {
            "file": "Cse317_practice.pdf",
            "location": "Sayfa 2"
          },
          "isNew": false
        },
        {
          "text": "Q7–Q8: $3\\times 3$ matrix inverse (veya singular açıklaması), normalized/scientific form ve chopping/rounding doldurma soruları",
          "range": "Sayfa 2",
          "source": {
            "file": "Cse317_practice.pdf",
            "location": "Sayfa 2"
          },
          "isNew": false
        }
      ],
      "definitions": [
        {
          "termEn": "Singular vs Invertible Check",
          "textTr": "Q7'de $A$ ve $B$ matrislerinin tersinin varlığı sorgulanır; matris singular ise ($\\det=0$) neden tersinin olmadığı açıklanmalıdır.",
          "source": {
            "file": "Cse317_practice.pdf",
            "location": "Sayfa 2"
          },
          "isNew": false
        },
        {
          "termEn": "Chopping vs Rounding Drill",
          "textTr": "Q8'de $\\sqrt{3}$, $e^2$, $-431.00234$, $129.4981$ ve $-0.0023845997$ sayıları normalized/scientific form ve chopping/rounding ile dönüştürülür.",
          "source": {
            "file": "Cse317_practice.pdf",
            "location": "Sayfa 2"
          },
          "isNew": false
        }
      ],
      "formulas": [],
      "noFormulas": true,
      "highlights": [
        {
          "textTr": "Q3 doğrudan 'Hint: You may show that A has a Cholesky factorization' ipucuyla positive definiteness testinin sınavda nasıl beklendiğini gösterir.",
          "source": {
            "file": "Cse317_practice.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        },
        {
          "textTr": "Q5 ve Q6'da aynı tip soru hem (a) yakınsaklık koşulu kanıtı (strict diagonal dominance veya SPD + $0<w<2$) hem (b)/(c) 2 basamak yuvarlamalı ilk iki iterasyon olarak sorulur.",
          "source": {
            "file": "Cse317_practice.pdf",
            "location": "Sayfa 2"
          },
          "isNew": false
        },
        {
          "textTr": "Bu pratik belgesi yeni bir formül tanımlamaz; 01–05 arası ders notlarındaki yöntemlerin tipik sınav soru şablonlarını içerir (dolayısıyla formül bölümü boş bırakılmıştır).",
          "source": {
            "file": "Cse317_practice.pdf",
            "location": "Sayfa 1–2"
          },
          "isNew": false
        }
      ]
    }
  ],
  "exercises": [
    {
      "id": "cse317-ex-001",
      "topic": "1. Preliminaries, Taylor Series & Matrix Review",
      "type": "mcq",
      "question": "Which notation denotes the set of all functions whose derivatives up to the n-th order are continuous on an interval I?",
      "options": [
        "$C^n(I)$",
        "$O(I^n)$",
        "$C(I)$",
        "$C^1(I)$"
      ],
      "correctAnswer": 0,
      "explanationTr": "$C^n(I)$, $I$ aralığında $n$. mertebeye kadar tüm türevleri sürekli olan fonksiyonların kümesini gösterir.",
      "optionExplanationsTr": [
        null,
        "$O(I^n)$ bir fonksiyon uzayı değil, Big-O asimptotik yaklaşım gösterimini çağrıştıran hatalı bir seçenektir.",
        "$C(I)$ yalnızca sürekli fonksiyonlar kümesidir; türev sürekliliği koşulu içermez.",
        "$C^1(I)$ yalnızca birinci türevi sürekli olan fonksiyonlar kümesidir."
      ],
      "source": {
        "file": "01_Preliminaries.pdf",
        "location": "Sayfa 8"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-002",
      "topic": "1. Preliminaries, Taylor Series & Matrix Review",
      "type": "numeric",
      "question": "Compute the value of the degree-2 Maclaurin polynomial $P_2(x)$ of $f(x) = e^x$ evaluated at $x = 0.5$. Give your answer to 3 decimal places.",
      "correctAnswer": "1.625",
      "explanationTr": "$c=0$ etrafında $f(x)=e^x$ için $f(0)=f'(0)=f''(0)=1$ olduğundan $P_2(x) = 1 + x + \\frac{x^2}{2!}$ olur. $x=0.5$ yerine konduğunda $1 + 0.5 + \\frac{0.25}{2} = 1.625$ elde edilir.",
      "source": {
        "file": "01_Preliminaries.pdf",
        "location": "Sayfa 11, 13"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-003",
      "topic": "1. Preliminaries, Taylor Series & Matrix Review",
      "type": "numeric",
      "question": "Using cofactor expansion along the first row, compute $\\det(A)$ for $A = \\begin{bmatrix} 3 & -1 & 2 \\\\ 0 & 4 & 5 \\\\ 1 & 2 & -1 \\end{bmatrix}$.",
      "correctAnswer": "-55",
      "explanationTr": "Birinci satır boyunca cofactor expansion: $\\det(A) = 3(4(-1)-5(2)) - (-1)(0(-1)-5(1)) + 2(0(2)-4(1)) = 3(-14) + 1(-5) + 2(-4) = -42 - 5 - 8 = -55$.",
      "source": {
        "file": "01_Preliminaries.pdf",
        "location": "Sayfa 38–40"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-004",
      "topic": "1. Preliminaries, Taylor Series & Matrix Review",
      "type": "mcq",
      "question": "Given matrices $A_{2\\times 3}$, $B_{2\\times 3}$, and $C_{3\\times 2}$, which of the following operations is defined?",
      "options": [
        "$A + BC$",
        "$BC$",
        "$A + C$",
        "$AB$"
      ],
      "correctAnswer": 1,
      "explanationTr": "$B$ ($2\\times 3$) ile $C$ ($3\\times 2$) çarpımında iç boyutlar eşit ($3=3$) olduğundan $BC$ tanımlıdır ve $2\\times 2$ boyutundadır.",
      "optionExplanationsTr": [
        "$BC$ ($2\\times 2$) ile $A$ ($2\\times 3$) farklı boyutlarda olduğundan toplamları tanımsızdır.",
        null,
        "$A$ ($2\\times 3$) ve $C$ ($3\\times 2$) aynı boyutta olmadığından toplanamaz.",
        "$A$ ($2\\times 3$) ve $B$ ($2\\times 3$) için $3 \\ne 2$ olduğundan $AB$ tanımsızdır."
      ],
      "source": {
        "file": "01_Preliminaries.pdf",
        "location": "Sayfa 27, 30–34"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-005",
      "topic": "1. Preliminaries, Taylor Series & Matrix Review",
      "type": "mcq",
      "question": "An $n \\times n$ real matrix $A$ is nonsingular (invertible) if and only if:",
      "options": [
        "$a_{ij} = 0$ for $i > j$",
        "$A = A^T$",
        "$\\det(A) \\ne 0$",
        "$a_{ii} = 1$ for all $i$"
      ],
      "correctAnswer": 2,
      "explanationTr": "Ders notundaki gözleme göre bir kare matrisin tersinin var olması (nonsingular) için gerek ve yeter koşul $\\det(A) \\ne 0$ olmasıdır.",
      "optionExplanationsTr": [
        "Bu üst üçgensel (upper triangular) matris tanımıdır; köşegeninde 0 varsa tekildir.",
        "$A = A^T$ simetrik matris tanımıdır; simetrik ama tekil ($\\det=0$) matrisler vardır.",
        null,
        "Köşegen elemanların 1 olması tek başına tersinirlik koşulu değildir."
      ],
      "source": {
        "file": "01_Preliminaries.pdf",
        "location": "Sayfa 35, 41"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-006",
      "topic": "2. Python for Numerical Analysis",
      "type": "mcq",
      "question": "Which sequence of integers is produced by `range(2, 13, 3)` in Python?",
      "options": [
        "`2, 3, 5, 8, 11`",
        "`0, 3, 6, 9, 12`",
        "`2, 5, 8, 11, 14`",
        "`2, 5, 8, 11`"
      ],
      "correctAnswer": 3,
      "explanationTr": "`range(start, stop, step)` 2'den başlar, 3'er artar ve üst sınır 13'ten küçük kalır: `2, 5, 8, 11`.",
      "optionExplanationsTr": [
        "Adım değeri 3 olduğu için 2'den sonra 3 değil 5 gelir.",
        "Başlangıç değeri 0 değil 2 olarak belirtilmiştir.",
        "`14`, `stop=13` sınırını aştığı için üretilmez.",
        null
      ],
      "source": {
        "file": "02_Introduction_to_python.pdf",
        "location": "Sayfa 17–19"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-007",
      "topic": "2. Python for Numerical Analysis",
      "type": "short",
      "question": "In Python, what are the outputs of `round(345.2, -1)`, `17 // 4`, and `17 % 4`?",
      "correctAnswer": "350.0, 4, 1",
      "explanationTr": "`round(345.2, -1)` onlar basamağına yuvarlayarak `350.0` verir. `//` integer division olduğu için `17 // 4 = 4`, `%` modulo (kalan) olduğu için `17 % 4 = 1` bulunur.",
      "source": {
        "file": "02_Introduction_to_python.pdf",
        "location": "Sayfa 21, 24"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-008",
      "topic": "2. Python for Numerical Analysis",
      "type": "mcq",
      "question": "Which NumPy function performs standard matrix multiplication (as opposed to element-wise multiplication)?",
      "options": [
        "`np.matmul(mx1, mx2)`",
        "`np.array(mx1, mx2)`",
        "`np.multiply(mx1, mx2)`",
        "`np.add(mx1, mx2)`"
      ],
      "correctAnswer": 0,
      "explanationTr": "Standart matris çarpımı `np.matmul` ile yapılır; eleman bazlı çarpım için `np.multiply` kullanılır.",
      "optionExplanationsTr": [
        null,
        "`np.array` matris/dizi oluşturur; çarpım yapmaz.",
        "`np.multiply` standart matris çarpımı değil, element-wise (eleman bazlı) çarpım yapar.",
        "`np.add` iki matrisi toplar."
      ],
      "source": {
        "file": "02_Introduction_to_python.pdf",
        "location": "Sayfa 43–48"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-009",
      "topic": "2. Python for Numerical Analysis",
      "type": "mcq",
      "question": "Which of the following is a valid Python variable name according to the course rules?",
      "options": [
        "`total sum`",
        "`_temp_1`",
        "`temp` and `Temp` are identical",
        "`2nd_value`"
      ],
      "correctAnswer": 1,
      "explanationTr": "Python değişken isimleri harf, rakam ve alt çizgi (`_`) içerebilir, boşluk içeremez, rakamla başlayamaz ve büyük/küçük harf duyarlıdır.",
      "optionExplanationsTr": [
        "Değişken ismi boşluk içeremez.",
        null,
        "Python büyük/küçük harfe duyarlıdır (case-sensitive); `temp` ve `Temp` farklı değişkenlerdir.",
        "Değişken ismi rakamla başlayamaz."
      ],
      "source": {
        "file": "02_Introduction_to_python.pdf",
        "location": "Sayfa 11"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-010",
      "topic": "3. Errors, Number Representation & Linear Systems",
      "type": "mcq",
      "question": "Approximating $\\sin x \\approx x$ for small $x$ or replacing an infinite series by its partial sum $S_N$ produces which type of error?",
      "options": [
        "Pivoting error",
        "Roundoff error",
        "Truncation error",
        "Input data error"
      ],
      "correctAnswer": 2,
      "explanationTr": "Bir seriyi sonlu terimle kesmek veya yaklaşık bir formül kullanmak hesaplama yönteminden doğan truncation error üretir.",
      "optionExplanationsTr": [
        "Pivoting error bu hata sınıflandırmasında yer almaz.",
        "Roundoff error sonlu basamak temsili ve yuvarlamadan doğar.",
        null,
        "Input data error hatalı ölçüm veya gözlem verisinden kaynaklanır; nümerik analizin kapsamı dışındadır."
      ],
      "source": {
        "file": "03_Errors_Linear_System.pdf",
        "location": "Sayfa 3–8"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-011",
      "topic": "3. Errors, Number Representation & Linear Systems",
      "type": "numeric",
      "question": "Let $p = 3.14159265$ and $\\hat{p} = 3.14$. Using the significant digits criterion $R_p < 5 \\times 10^{-d}$, how many significant digits $d$ does $\\hat{p}$ approximate $p$ to?",
      "correctAnswer": "3",
      "explanationTr": "$R_p = \\frac{|3.14 - 3.14159265|}{|3.14159265|} \\approx 0.00050696$. Bu değer $5 \\times 10^{-3} = 0.005$'ten küçük, fakat $5 \\times 10^{-4} = 0.0005$'ten küçük değildir. Dolayısıyla $d = 3$ significant digits.",
      "source": {
        "file": "03_Errors_Linear_System.pdf",
        "location": "Sayfa 38"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-012",
      "topic": "3. Errors, Number Representation & Linear Systems",
      "type": "short",
      "question": "Write $x = -0.00456789$ in normalized floating-point form rounded to 4 digits after the decimal point.",
      "correctAnswer": "-0.4568 \\times 10^{-2}",
      "explanationTr": "Normalized biçimde $0.1 \\le |a| < 1$ olmalıdır: $-0.00456789 = -0.456789 \\times 10^{-2}$. Ondalık noktadan sonraki 5. basamak $8 \\ge 5$ olduğundan yukarı yuvarlanarak $-0.4568 \\times 10^{-2}$ bulunur.",
      "source": {
        "file": "03_Errors_Linear_System.pdf",
        "location": "Sayfa 13, 16"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-013",
      "topic": "3. Errors, Number Representation & Linear Systems",
      "type": "numeric",
      "question": "If $p = 800$ is approximated by $\\hat{p}$, find the largest interval $[a, b]$ such that the relative error $R_p \\le 10^{-3}$.",
      "correctAnswer": "[799.2, 800.8]",
      "explanationTr": "$\\frac{|\\hat{p} - 800|}{800} \\le 10^{-3} \\implies |\\hat{p} - 800| \\le 0.8 \\implies 799.2 \\le \\hat{p} \\le 800.8$.",
      "source": {
        "file": "CSE317_2024_25_fall_Midterm.pdf",
        "location": "Sayfa 1"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-014",
      "topic": "3. Errors, Number Representation & Linear Systems",
      "type": "short",
      "question": "Using $\\sqrt{7} \\approx 2.6457513$, write $\\sqrt{7}$ both chopped and rounded to 3 digits after the decimal point.",
      "correctAnswer": "Chopped: 2.645, Rounded: 2.646",
      "explanationTr": "Chopping ondalık 3. basamaktan sonrasını atar (`2.645`). Rounding ise 4. basamak $7 \\ge 5$ olduğundan 3. basamağı 1 artırır (`2.646`).",
      "source": {
        "file": "03_Errors_Linear_System.pdf",
        "location": "Sayfa 15–16"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-015",
      "topic": "3. Errors, Number Representation & Linear Systems",
      "type": "mcq",
      "question": "Which algebraically equivalent form avoids loss of significance when evaluating $\\sqrt{1+x^2} - 1$ for $x$ close to $0$?",
      "options": [
        "$1 - \\sqrt{1+x^2}$",
        "$\\sqrt{1+x^2 + 1}$",
        "$\\frac{1}{\\sqrt{1+x^2} - 1}$",
        "$\\frac{x^2}{\\sqrt{1+x^2} + 1}$"
      ],
      "correctAnswer": 3,
      "explanationTr": "Pay ve payda eşlenik $(\\sqrt{1+x^2}+1)$ ile çarpıldığında birbirine yakın iki sayının çıkarılması ortadan kalkar ve $\\frac{x^2}{\\sqrt{1+x^2}+1}$ elde edilir.",
      "optionExplanationsTr": [
        "İşaret ters çevrilmiştir; çıkarma iptali devam eder.",
        "Matematiksel olarak verilen ifadeye eşit değildir.",
        "Çarpmaya göre tersidir; ayrıca paydada yine cancellation vardır.",
        null
      ],
      "source": {
        "file": "03_Errors_Linear_System.pdf",
        "location": "Sayfa 44"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-016",
      "topic": "3. Errors, Number Representation & Linear Systems",
      "type": "mcq",
      "question": "What is the Big-O order of $\\sin h - h$ as $h \\to 0$?",
      "options": [
        "$O(h^3)$",
        "$O(h^5)$",
        "$O(h)$",
        "$O(h^2)$"
      ],
      "correctAnswer": 0,
      "explanationTr": "$\\sin h = h - \\frac{h^3}{6} + O(h^5)$ olduğundan $\\sin h - h = -\\frac{h^3}{6} + O(h^5) = O(h^3)$ ($h \\to 0$).",
      "optionExplanationsTr": [
        null,
        "En büyük kalan terim $h^5$ değil $-h^3/6$'dır.",
        "$h$ terimi birbirini götürür.",
        "$h^2$ terimi sıfırdır."
      ],
      "source": {
        "file": "03_Errors_Linear_System.pdf",
        "location": "Sayfa 34, 45"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-017",
      "topic": "4. Gaussian Elimination, Pivoting, LU & Cholesky",
      "type": "mcq",
      "question": "In Gaussian elimination with partial pivoting at step $r$, how is the pivot row $k$ selected?",
      "options": [
        "The first row below $r$ with $a_{kr} \\ne 0$",
        "The row $k \\ge r$ maximizing $|a_{kr}|$",
        "The row $k \\ge r$ minimizing $|a_{kr}|$",
        "The row with the largest row sum $\\sum |a_{kj}|$"
      ],
      "correctAnswer": 1,
      "explanationTr": "Partial pivoting stratejisinde $r$. sütunda $j \\ge r$ olmak üzere $|a_{kr}| = \\max_{j \\ge r} |a_{jr}|$ koşulunu sağlayan satır seçilip $R_r \\leftrightarrow R_k$ yapılır.",
      "optionExplanationsTr": [
        "Bu trivial pivoting kuralıdır.",
        null,
        "En küçük pivotu seçmek bölme hatasını büyütür.",
        "Bu kural partial pivoting tanımı değildir."
      ],
      "source": {
        "file": "04_Gauss_Pivoting_LU_r.pdf",
        "location": "Sayfa 6, 16–17"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-018",
      "topic": "4. Gaussian Elimination, Pivoting, LU & Cholesky",
      "type": "mcq",
      "question": "For $A = \\begin{bmatrix} 2 & 20 & 4 \\\\ 1 & 3 & 2 \\\\ 3 & -1 & 1 \\end{bmatrix}$, which row is chosen as the first pivot row under scaled row pivoting?",
      "options": [
        "Row 1 ($q_{11} = 0.10$)",
        "Row 2 ($q_{21} = 0.33$)",
        "Row 3 ($q_{31} = 1.00$)",
        "Row 1 because $s_1 = 20$ is largest"
      ],
      "correctAnswer": 2,
      "explanationTr": "Ölçek faktörleri $s_1=20, s_2=3, s_3=3$ olduğundan göreli büyüklükler $q_{11}=2/20=0.10$, $q_{21}=1/3 \\approx 0.33$, $q_{31}=3/3=1.00$ olur. En büyük değer Row 3'tedir.",
      "optionExplanationsTr": [
        "$q_{11}=0.10$ en küçük orandır.",
        "$q_{21}=1/3 < 1$ olduğundan maksimum değildir.",
        null,
        "Büyük $s_1$ o satırın pivot sütunundaki elemanının göreli olarak büyük olduğu anlamına gelmez."
      ],
      "source": {
        "file": "04_Gauss_Pivoting_LU_r.pdf",
        "location": "Sayfa 35–37"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-019",
      "topic": "4. Gaussian Elimination, Pivoting, LU & Cholesky",
      "type": "mcq",
      "question": "Why does $A = \\begin{bmatrix} 2 & 4 & 1 \\\\ 3 & 6 & 5 \\\\ 1 & -1 & 2 \\end{bmatrix}$ fail to have a direct $LU$ factorization without row interchanges?",
      "options": [
        "The matrix is not symmetric",
        "$a_{11} = 0$",
        "$A$ is singular ($\\det(A)=0$)",
        "The leading principal submatrix $A_2$ is singular ($\\det(A_2)=0$)"
      ],
      "correctAnswer": 3,
      "explanationTr": "$\\det(A_1)=2 \\ne 0$, fakat $A_2 = \\begin{bmatrix} 2 & 4 \\\\ 3 & 6 \\end{bmatrix}$ için $\\det(A_2) = 12 - 12 = 0$'dır. Satır değişimi olmadan $LU$ ayrıştırması yapılamaz.",
      "optionExplanationsTr": [
        "LU ayrıştırması için simetri koşulu gerekmez (simetri Cholesky için gerekir).",
        "$a_{11} = 2 \\ne 0$'dır.",
        "$\\det(A) \\ne 0$, yani $A$ nonsingular bir matristir.",
        null
      ],
      "source": {
        "file": "05_Permutation_Iterative_2026.pdf",
        "location": "Sayfa 3, 5–7"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-020",
      "topic": "4. Gaussian Elimination, Pivoting, LU & Cholesky",
      "type": "mcq",
      "question": "Which statement correctly distinguishes Doolittle and Crout $LU$ factorizations?",
      "options": [
        "Doolittle has $l_{ii}=1$; Crout has $u_{ii}=1$",
        "Both require $A$ to be symmetric positive definite",
        "Crout requires $L = U^T$",
        "Doolittle has $u_{ii}=1$; Crout has $l_{ii}=1$"
      ],
      "correctAnswer": 0,
      "explanationTr": "Doolittle ayrıştırmasında $L$ birim köşegenlidir ($l_{ii}=1$); Crout ayrıştırmasında ise $U$ birim köşegenlidir ($u_{ii}=1$).",
      "optionExplanationsTr": [
        null,
        "Simetrik positive definite koşulu Cholesky ($GG^T$) içindir.",
        "$L = U^T$ (daha doğrusu $GG^T$) Cholesky ayrıştırmasının özelliğidir.",
        "Koşullar ters yazılmıştır."
      ],
      "source": {
        "file": "04_Gauss_Pivoting_LU_r.pdf",
        "location": "Sayfa 75–77"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-021",
      "topic": "4. Gaussian Elimination, Pivoting, LU & Cholesky",
      "type": "short",
      "question": "Compute the Cholesky factor $G$ (lower triangular with positive diagonal entries) of $A = \\begin{bmatrix} 9 & 6 \\\\ 6 & 20 \\end{bmatrix}$ such that $A = GG^T$.",
      "correctAnswer": "G = \\begin{bmatrix} 3 & 0 \\\\ 2 & 4 \\end{bmatrix}",
      "explanationTr": "$g_{11}^2 = 9 \\implies g_{11}=3$; $g_{11}g_{21}=6 \\implies g_{21}=2$; $g_{21}^2 + g_{22}^2 = 20 \\implies g_{22}=\\sqrt{20-4}=4$. Böylece $GG^T = A$ doğrulanır ve $A$ symmetric positive definite'tir.",
      "source": {
        "file": "04_Gauss_Pivoting_LU_r.pdf",
        "location": "Sayfa 85–92"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-022",
      "topic": "4. Gaussian Elimination, Pivoting, LU & Cholesky",
      "type": "mcq",
      "question": "For a $2 \\times 2$ matrix $A = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$, which set of conditions guarantees that $A$ is symmetric positive definite?",
      "options": [
        "$a = d$ and $b = -c$",
        "$b = c$, $a > 0$, and $ad - b^2 > 0$",
        "$a \\ne 0$ and $ad - bc \\ne 0$",
        "$|a| > |b|$ and $|d| > |c|$"
      ],
      "correctAnswer": 1,
      "explanationTr": "Simetri için $b=c$, Cholesky ($g_{11}=\\sqrt{a}>0$, $g_{22}=\\sqrt{d-b^2/a}>0$) varlığı için $a>0$ ve $ad-b^2>0$ gerekir.",
      "optionExplanationsTr": [
        "Bu antisimetrik/farklı bir yapıdır; positive definite garantilemez.",
        null,
        "Bu yalnızca $LU$ ayrıştırmasının varlık koşuludur.",
        "Bu strictly diagonally dominant koşuludur."
      ],
      "source": {
        "file": "CSE317_2024_25_fall_Midterm.pdf",
        "location": "Sayfa 2"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-023",
      "topic": "5. Permutation Matrices & Iterative Methods",
      "type": "mcq",
      "question": "Which property holds for every permutation matrix $P$?",
      "options": [
        "Entries can be any real number",
        "$P^{-1} = -P$",
        "$P^{-1} = P^T$",
        "$\\det(P) = 0$"
      ],
      "correctAnswer": 2,
      "explanationTr": "Her satır ve sütunda tam olarak bir adet `1` bulunduran permutation matrix $P$ daima nonsingular'dır ve $P^{-1} = P^T$ eşitliğini sağlar.",
      "optionExplanationsTr": [
        "Permutation matrix elemanları yalnızca `0` veya `1` olabilir.",
        "Tersi $-P$ değil $P^T$'dir.",
        null,
        "$P$ nonsingular olduğundan determinantı sıfır olamaz."
      ],
      "source": {
        "file": "05_Permutation_Iterative_2026.pdf",
        "location": "Sayfa 12–13"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-024",
      "topic": "5. Permutation Matrices & Iterative Methods",
      "type": "mcq",
      "question": "In the $PA = LU$ procedure, when rows $R_2$ and $R_3$ are interchanged during Gaussian elimination, what happens to the partial lower-triangular matrix $L$?",
      "options": [
        "$L$ is reset to the identity matrix",
        "$L$ is unchanged",
        "The entire rows $R_2$ and $R_3$ of $L$ are swapped including the diagonal 1's",
        "Only the previously computed multipliers ($m_{jk}$) in those rows are swapped"
      ],
      "correctAnswer": 3,
      "explanationTr": "Ders notunda özellikle vurgulandığı üzere $L$ matrisinde yalnızca önceden hesaplanan çarpanlar ($m_{jk}$) yer değiştirilir; köşegendeki 1'ler ve üstteki 0'lar korunur.",
      "optionExplanationsTr": [
        "Sıfırlamak önceki eliminasyon bilgisini kaybettirir.",
        "$L$ güncellenmezse $PA = LU$ eşitliği bozulur.",
        "Tüm satırlar değiştirilirse $L$ alt üçgensel birim köşegenli yapısını kaybeder.",
        null
      ],
      "source": {
        "file": "07_Review2026.pdf",
        "location": "Sayfa 24"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-025",
      "topic": "5. Permutation Matrices & Iterative Methods",
      "type": "numeric",
      "question": "For the system $5x - y = 9$, $x + 4y = 10$, compute the first Jacobi iterate $(x^{(1)}, y^{(1)})$ starting from $x^{(0)} = [0, 0]^T$ rounded to 2 decimal places.",
      "correctAnswer": "(1.80, 2.50)",
      "explanationTr": "Jacobi şeması: $x^{(k+1)}=(9+y^{(k)})/5$, $y^{(k+1)}=(10-x^{(k)})/4$. $k=0$ için $x^{(1)}=9/5=1.80$, $y^{(1)}=10/4=2.50$.",
      "source": {
        "file": "05_Permutation_Iterative_2026.pdf",
        "location": "Sayfa 43, 80"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-026",
      "topic": "5. Permutation Matrices & Iterative Methods",
      "type": "numeric",
      "question": "For the same system $5x - y = 9$, $x + 4y = 10$, compute the first Gauss-Seidel iterate $(x^{(1)}, y^{(1)})$ starting from $x^{(0)} = [0, 0]^T$ rounded to 2 decimal places.",
      "correctAnswer": "(1.80, 2.05)",
      "explanationTr": "Gauss-Seidel güncellenen $x^{(1)}=1.80$ değerini hemen kullanır: $y^{(1)} = (10 - 1.80)/4 = 8.20/4 = 2.05$.",
      "source": {
        "file": "05_Permutation_Iterative_2026.pdf",
        "location": "Sayfa 61, 81"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-027",
      "topic": "5. Permutation Matrices & Iterative Methods",
      "type": "numeric",
      "question": "For the system $4x + y = 6$, $x + 5y = 7$, compute the first SOR iterate $(x^{(1)}, y^{(1)})$ with $w = 1.2$ and $x^{(0)} = [0, 0]^T$ rounded to 2 decimal places.",
      "correctAnswer": "(1.80, 1.25)",
      "explanationTr": "$x^{(1)} = -0.2(0) + 1.2\\cdot\\frac{6 - 0}{4} = 1.80$. Ardından $y^{(1)} = -0.2(0) + 1.2\\cdot\\frac{7 - 1.80}{5} = 1.2\\cdot 1.04 = 1.248 \\approx 1.25$.",
      "source": {
        "file": "05_Permutation_Iterative_2026.pdf",
        "location": "Sayfa 84"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-028",
      "topic": "5. Permutation Matrices & Iterative Methods",
      "type": "mcq",
      "question": "Which sufficient condition guarantees convergence of the SOR method for any initial vector $x^{(0)}$?",
      "options": [
        "$A$ is symmetric positive definite and $0 < w < 2$",
        "$\\det(A) = 0$ and $w = 1$",
        "$A$ is singular and $0 < w < 1$",
        "$A$ is upper triangular and $w > 2$"
      ],
      "correctAnswer": 0,
      "explanationTr": "Ders notundaki SOR yakınsaklık teoremine göre $A$ symmetric positive definite ve $0 < w < 2$ ise yöntem her başlangıç vektörü $x^{(0)}$ için yakınsar.",
      "optionExplanationsTr": [
        null,
        "$\\det(A)=0$ ise tek çözüm yoktur.",
        "Tekil matrisler için bu teorem geçerli değildir.",
        "$w > 2$ yakınsaklığı garanti etmez; teorem $0 < w < 2$ şartını ister."
      ],
      "source": {
        "file": "05_Permutation_Iterative_2026.pdf",
        "location": "Sayfa 85"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-029",
      "topic": "6. Interpolation & Least-Squares Approximation",
      "type": "numeric",
      "question": "For nodes $x_0 = 1, x_1 = 3, x_2 = 4$, evaluate the Lagrange basis polynomial $L_1(x)$ at $x = 2$.",
      "correctAnswer": "1",
      "explanationTr": "$L_1(x) = \\frac{(x-x_0)(x-x_2)}{(x_1-x_0)(x_1-x_2)} = \\frac{(x-1)(x-4)}{(3-1)(3-4)} = \\frac{(x-1)(x-4)}{-2}$. $x=2$ için $\\frac{(1)(-2)}{-2} = 1$.",
      "source": {
        "file": "07_Interpolation_Approximation_2026.pdf",
        "location": "Sayfa 14–15"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-030",
      "topic": "6. Interpolation & Least-Squares Approximation",
      "type": "numeric",
      "question": "Given the data points $(0, 1)$, $(1, 3)$, and $(3, 13)$, compute the second-order divided difference $f[x_0, x_1, x_2]$.",
      "correctAnswer": "1",
      "explanationTr": "$f[x_0,x_1] = \\frac{3-1}{1-0} = 2$, $f[x_1,x_2] = \\frac{13-3}{3-1} = 5$. Buradan $f[x_0,x_1,x_2] = \\frac{5-2}{3-0} = 1$.",
      "source": {
        "file": "07_Interpolation_Approximation_2026.pdf",
        "location": "Sayfa 29"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-031",
      "topic": "6. Interpolation & Least-Squares Approximation",
      "type": "short",
      "question": "Find the linear least-squares line $y = Ax + B$ for the data $(1, 2), (2, 3), (3, 5), (4, 4)$.",
      "correctAnswer": "y = 0.8x + 1.5",
      "explanationTr": "$N=4$, $S_x=10$, $S_y=14$, $S_{xx}=30$, $S_{xy}=39$. Normal equations formülüyle $A = \\frac{4(39)-10(14)}{4(30)-10^2} = \\frac{16}{20} = 0.8$ ve $B = \\frac{30(14)-10(39)}{20} = \\frac{30}{20} = 1.5$.",
      "source": {
        "file": "07_Interpolation_Approximation_2026.pdf",
        "location": "Sayfa 62"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-032",
      "topic": "6. Interpolation & Least-Squares Approximation",
      "type": "mcq",
      "question": "Given $N + 1$ distinct nodes and corresponding values, how do the expanded standard forms of the Lagrange and Newton interpolating polynomials of degree $\\le N$ compare?",
      "options": [
        "Lagrange always has higher degree",
        "They are identical polynomials by uniqueness",
        "Newton is always more accurate than Lagrange",
        "They agree only at the midpoint"
      ],
      "correctAnswer": 1,
      "explanationTr": "Teklik teoremi gereği $N+1$ farklı noktadan geçen derece $\\le N$ interpolasyon polinomu tektir; Lagrange ve Newton sadece farklı cebirsel yazımlardır.",
      "optionExplanationsTr": [
        "İkisi de derece $\\le N$ olan aynı polinomdur.",
        null,
        "Aynı polinom oldukları için matematiksel doğrulukları özdeştir.",
        "Tüm $x$ değerleri için özdeş aynı polinomdurlar."
      ],
      "source": {
        "file": "07_Interpolation_Approximation_2026.pdf",
        "location": "Sayfa 5, 41–42"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-033",
      "topic": "6. Interpolation & Least-Squares Approximation",
      "type": "mcq",
      "question": "Why does least-squares approximation minimize the sum of squared errors $\\sum (y_k - P_n(x_k))^2$ instead of $\\sum |y_k - P_n(x_k)|$?",
      "options": [
        "Because it forces the curve to pass through every data point",
        "Because squared errors are always smaller than absolute errors",
        "Because differentiating squares is easier than differentiating absolute values",
        "Because absolute errors can be negative"
      ],
      "correctAnswer": 2,
      "explanationTr": "Kritik noktaları bulurken türev alınır; karelerin türevini alıp lineer normal equations kurmak, mutlak değerin türeviyle uğraşmaktan çok daha kolaydır.",
      "optionExplanationsTr": [
        "Her noktadan geçen yöntem interpolation'dır; least squares yaklaşım sağlar.",
        "$|e|>1$ olduğunda karesi mutlak değerden daha büyüktür.",
        null,
        "Mutlak değer tanım gereği negatif olamaz."
      ],
      "source": {
        "file": "07_Interpolation_Approximation_2026.pdf",
        "location": "Sayfa 56, 58"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-034",
      "topic": "7. Root-Finding Methods",
      "type": "numeric",
      "question": "Using the course Bisection error bound $|p - p_n| \\le \\frac{b-a}{2^{n+1}}$, find the minimum integer $n$ needed to guarantee accuracy strictly better than $10^{-2}$ on $[0, 2]$.",
      "correctAnswer": "7",
      "explanationTr": "$\\frac{2-0}{2^{n+1}} = \\frac{1}{2^n} < 10^{-2} \\implies 2^n > 100$. $2^6 = 64 < 100$ ve $2^7 = 128 > 100$ olduğundan en küçük $n = 7$ bulunur.",
      "source": {
        "file": "10_Root_finding_2025.pdf",
        "location": "Sayfa 24–26"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-035",
      "topic": "7. Root-Finding Methods",
      "type": "numeric",
      "question": "Apply one iteration of the Newton-Raphson method to $f(x) = x^2 - 7$ starting from $p_0 = 3$ to compute $p_1$ (rounded to 4 decimal places).",
      "correctAnswer": "2.6667",
      "explanationTr": "$f'(x)=2x$ olduğundan $p_1 = p_0 - \\frac{f(p_0)}{f'(p_0)} = 3 - \\frac{9-7}{6} = 3 - \\frac{1}{3} = \\frac{8}{3} \\approx 2.6667$.",
      "source": {
        "file": "10_Root_finding_2025.pdf",
        "location": "Sayfa 32, 52"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-036",
      "topic": "7. Root-Finding Methods",
      "type": "numeric",
      "question": "Apply one iteration of the Secant method to $f(x) = x^2 - 3$ with $p_0 = 1$ and $p_1 = 2$ to compute $p_2$ (rounded to 4 decimal places).",
      "correctAnswer": "1.6667",
      "explanationTr": "$f(1) = -2$, $f(2) = 1$. Formül: $p_2 = 2 - \\frac{2-1}{1-(-2)}(1) = 2 - \\frac{1}{3} = \\frac{5}{3} \\approx 1.6667$.",
      "source": {
        "file": "10_Root_finding_2025.pdf",
        "location": "Sayfa 52"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-037",
      "topic": "7. Root-Finding Methods",
      "type": "mcq",
      "question": "The polynomial $f(x) = x^3 - 6x^2 + 12x - 8 = (x-2)^3$ has a root of order $M=3$ at $p=2$. What is the order of convergence and asymptotic error constant of Newton-Raphson near $p=2$?",
      "options": [
        "Linear ($R=1$), $A = \\frac{1}{2}$",
        "Superlinear ($R \\approx 1.618$)",
        "Quadratic ($R=2$), $A = 0$",
        "Linear ($R=1$), $A = \\frac{2}{3}$"
      ],
      "correctAnswer": 3,
      "explanationTr": "Çok katlı ($M>1$) kökte Newton-Raphson doğrusal ($R=1$) yakınsar ve asimptotik hata sabiti $A = \\frac{M-1}{M} = \\frac{3-1}{3} = \\frac{2}{3}$ olur.",
      "optionExplanationsTr": [
        "$1/2$ değeri double root ($M=2$) içindir.",
        "$R \\approx 1.618$ Secant metodunun basit kökteki mertebesidir.",
        "Quadratic yakınsaklık yalnızca simple root ($M=1$) için geçerlidir.",
        null
      ],
      "source": {
        "file": "10_Root_finding_2025.pdf",
        "location": "Sayfa 41"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-038",
      "topic": "7. Root-Finding Methods",
      "type": "numeric",
      "question": "Compute the theoretical asymptotic error constant $A$ for Newton-Raphson converging to the simple root $p = 2$ of $f(x) = x^2 - 4$.",
      "correctAnswer": "0.25",
      "explanationTr": "Basit kökte $A = \\frac{|f''(p)|}{2|f'(p)|}$. $f'(x)=2x$, $f''(x)=2$ olduğundan $A = \\frac{2}{2(4)} = 0.25$.",
      "source": {
        "file": "10_Root_finding_2025.pdf",
        "location": "Sayfa 41"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-039",
      "topic": "7. Root-Finding Methods",
      "type": "mcq",
      "question": "Which comparison between Newton-Raphson and the Secant method is TRUE?",
      "options": [
        "Secant avoids computing $f'(p_k)$ and has convergence order $R = \\frac{1+\\sqrt{5}}{2} \\approx 1.618$ at a simple root",
        "Both require $f(a)f(b) < 0$ at every step",
        "Secant requires computing $f'(p_k)$; Newton-Raphson does not",
        "Newton-Raphson requires 2 starting points; Secant requires 1"
      ],
      "correctAnswer": 0,
      "explanationTr": "Secant method türev yerine iki ardışık noktadaki eğim yaklaşımını kullanır, iki başlangıç noktası ister ve basit kökte $R \\approx 1.618$ mertebesinde yakınsar.",
      "optionExplanationsTr": [
        null,
        "Bracketing ($f(a)f(b)<0$) koşulu Bisection metoduna aittir.",
        "Durum tam tersidir: Newton-Raphson türev ister, Secant istemez.",
        "Başlangıç noktası sayıları ters yazılmıştır."
      ],
      "source": {
        "file": "10_Root_finding_2025.pdf",
        "location": "Sayfa 52, 54"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-040",
      "topic": "8. Numerical Differentiation, Richardson & Euler",
      "type": "numeric",
      "question": "Approximate $f'(2)$ for $f(x) = x^3$ using the $O(h^2)$ central difference formula with $h = 0.1$.",
      "correctAnswer": "12.01",
      "explanationTr": "$f'(2) \\approx \\frac{f(2.1)-f(1.9)}{0.2} = \\frac{9.261 - 6.859}{0.2} = \\frac{2.402}{0.2} = 12.01$ (gerçek değer $12$).",
      "source": {
        "file": "11_Numerical_Differentiation_2025.pdf",
        "location": "Sayfa 8"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-041",
      "topic": "8. Numerical Differentiation, Richardson & Euler",
      "type": "numeric",
      "question": "Approximate $f''(0)$ for $f(x) = e^x$ using the $O(h^2)$ central second-derivative formula with $h = 0.1$ (rounded to 4 decimal places).",
      "correctAnswer": "1.0008",
      "explanationTr": "$f''(0) \\approx \\frac{e^{0.1} - 2e^0 + e^{-0.1}}{0.01} = \\frac{1.10517092 - 2 + 0.90483742}{0.01} = 1.000834 \\approx 1.0008$.",
      "source": {
        "file": "11_Numerical_Differentiation_2025.pdf",
        "location": "Sayfa 19–21"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-042",
      "topic": "8. Numerical Differentiation, Richardson & Euler",
      "type": "numeric",
      "question": "Given $O(h^2)$ derivative approximations $D_0(h) = 1.0017$ and $D_0(2h) = 1.0067$, apply Richardson extrapolation to obtain the $O(h^4)$ estimate (rounded to 4 decimal places).",
      "correctAnswer": "1.0000",
      "explanationTr": "$\\frac{4D_0(h) - D_0(2h)}{3} = \\frac{4(1.0017) - 1.0067}{3} = \\frac{4.0068 - 1.0067}{3} = \\frac{3.0001}{3} \\approx 1.0000$.",
      "source": {
        "file": "11_Numerical_Differentiation_2025.pdf",
        "location": "Sayfa 37, 40"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-043",
      "topic": "8. Numerical Differentiation, Richardson & Euler",
      "type": "short",
      "question": "Apply Euler's method with $h = 0.2$ to the IVP $y' = y + t$, $y(0) = 1$, to compute $y_1$ and $y_2$.",
      "correctAnswer": "y_1 = 1.20, y_2 = 1.48",
      "explanationTr": "$y_1 = y_0 + 0.2(y_0 + t_0) = 1 + 0.2(1+0) = 1.20$. $y_2 = y_1 + 0.2(y_1 + t_1) = 1.20 + 0.2(1.20+0.20) = 1.48$.",
      "source": {
        "file": "11_Numerical_Differentiation_2025.pdf",
        "location": "Sayfa 43"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-044",
      "topic": "8. Numerical Differentiation, Richardson & Euler",
      "type": "mcq",
      "question": "What is the truncation error order of the non-central 3-point formula $f'(x_0) \\approx \\frac{1}{h}\\left(-\\frac{3}{2}f(x_0) + 2f(x_0+h) - \\frac{1}{2}f(x_0+2h)\\right)$?",
      "options": [
        "$O(h)$",
        "$O(h^2)$",
        "$O(h^3)$",
        "$O(h^4)$"
      ],
      "correctAnswer": 1,
      "explanationTr": "Ders notundaki türetmeye göre hata terimi $\\frac{h^2}{6}f^{(3)}(\\xi)$ olduğundan formül $O(h^2)$ mertebesindedir.",
      "optionExplanationsTr": [
        "$O(h)$ iki noktalı forward/backward difference formülünün mertebesidir.",
        null,
        "Hata terimindeki $h$ kuvveti 3 değil 2'dir.",
        "$O(h^4)$ beş/dört noktalı central difference veya Richardson formülüne aittir."
      ],
      "source": {
        "file": "11_Numerical_Differentiation_2025.pdf",
        "location": "Sayfa 34"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-045",
      "topic": "9. Numerical Integration & Romberg Integration",
      "type": "mcq",
      "question": "What are the degrees of precision of the Midpoint rule, Trapezoidal rule, and Simpson's rule, respectively?",
      "options": [
        "1, 1, 4",
        "1, 2, 3",
        "1, 1, 3",
        "0, 1, 2"
      ],
      "correctAnswer": 2,
      "explanationTr": "Ders notunda $1, x, x^2, x^3, x^4$ test polinomlarıyla gösterildiği üzere Midpoint = 1, Trapezoidal = 1 ve Simpson's = 3 derece kesinliğe sahiptir.",
      "optionExplanationsTr": [
        "Simpson's rule $x^4$ için tam değildir; derecesi 3'tür.",
        "Trapezoidal rule $x^2$ için tam değildir; derecesi 1'dir.",
        null,
        "Midpoint $x$ için tamdır (derece 1); Simpson $x^3$ için tamdır (derece 3)."
      ],
      "source": {
        "file": "12_Numerical_Integration_2025.pdf",
        "location": "Sayfa 24–27"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-046",
      "topic": "9. Numerical Integration & Romberg Integration",
      "type": "numeric",
      "question": "Evaluate $\\int_0^2 x^3\\,dx$ using Simpson's rule ($M=2$).",
      "correctAnswer": "4",
      "explanationTr": "$h = (2-0)/2 = 1$, $x_0=0, x_1=1, x_2=2$. $Q_S = \\frac{1}{3}(0^3 + 4(1^3) + 2^3) = \\frac{12}{3} = 4$. Simpson'ın degree of precision'ı 3 olduğu için sonuç tam değerle özdeştir.",
      "source": {
        "file": "12_Numerical_Integration_2025.pdf",
        "location": "Sayfa 16, 26"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-047",
      "topic": "9. Numerical Integration & Romberg Integration",
      "type": "numeric",
      "question": "In Romberg integration, if the Composite Trapezoidal estimates are $R_{1,1} = 1.5000$ ($n=1$) and $R_{2,1} = 1.2000$ ($n=2$), compute $R_{2,2}$ rounded to 4 decimal places.",
      "correctAnswer": "1.1000",
      "explanationTr": "$R_{2,2} = \\frac{4R_{2,1} - R_{1,1}}{3} = \\frac{4(1.2000) - 1.5000}{3} = \\frac{3.3000}{3} = 1.1000$.",
      "source": {
        "file": "13_Eigenvalue_Problem_2025.pdf",
        "location": "Sayfa 4–5"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-048",
      "topic": "9. Numerical Integration & Romberg Integration",
      "type": "numeric",
      "question": "Use Composite Simpson's rule with 4 subintervals ($2N = 4$, $h = 1$) to evaluate $\\int_0^4 x^2\\,dx$ (rounded to 4 decimal places).",
      "correctAnswer": "21.3333",
      "explanationTr": "$S(f,1) = \\frac{1}{3}[f(0)+f(4)+2f(2)+4(f(1)+f(3))] = \\frac{1}{3}[0+16+8+4(1+9)] = \\frac{64}{3} \\approx 21.3333$.",
      "source": {
        "file": "12_Numerical_Integration_2025.pdf",
        "location": "Sayfa 46–48, 54"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-049",
      "topic": "10. Eigenvalue Problem, Gershgorin & Power Methods",
      "type": "mcq",
      "question": "For $A = \\begin{bmatrix} 5 & 1 & -1 \\\\ 0 & 2 & 1 \\\\ 1 & 0 & -4 \\end{bmatrix}$, which Gershgorin disk is isolated from the other two, guaranteeing exactly one eigenvalue inside it?",
      "options": [
        "All three disks overlap",
        "$R_1: |z - 5| \\le 2$ only",
        "$R_2: |z - 2| \\le 1$ only",
        "$R_3: |z + 4| \\le 1$"
      ],
      "correctAnswer": 3,
      "explanationTr": "Diskler: $R_1: |z-5| \\le 2$ (reel eksende $[3,7]$), $R_2: |z-2| \\le 1$ ($[1,3]$ — $R_1$ ile $z=3$ noktasında değer!), $R_3: |z+4| \\le 1$ ($[-5,-3]$). $R_3$ diğer ikisinden tamamen ayrıktır ve tam olarak 1 özdeğer içerir.",
      "optionExplanationsTr": [
        "$R_3$ ($[-5,-3]$) pozitif eksendeki $R_1$ ve $R_2$ ile hiç kesişmez.",
        "$R_1$ ($[3,7]$) ve $R_2$ ($[1,3]$) $z=3$ noktasında kesişir.",
        "$R_2$ ($[1,3]$) $R_1$ ile $z=3$ noktasında temas halindedir.",
        null
      ],
      "source": {
        "file": "13_Eigenvalue_Problem_2025.pdf",
        "location": "Sayfa 22–24"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-050",
      "topic": "10. Eigenvalue Problem, Gershgorin & Power Methods",
      "type": "short",
      "question": "Perform one iteration of the Power Method with normalized vectors on $A = \\begin{bmatrix} 4 & 1 \\\\ 2 & 3 \\end{bmatrix}$ starting with $x_0 = [1, 0]^T$. State the eigenvalue estimate $\\rho_1$ and normalized vector $x_1$.",
      "correctAnswer": "\\rho_1 = 4, x_1 = [1, 0.5]^T",
      "explanationTr": "$y_1 = Ax_0 = [4, 2]^T$. Mutlak değeri en büyük bileşen $\\rho_1 = 4$ olduğundan $x_1 = \\frac{1}{4}[4, 2]^T = [1, 0.5]^T$ elde edilir.",
      "source": {
        "file": "13_Eigenvalue_Problem_2025.pdf",
        "location": "Sayfa 43–45"
      },
      "isNew": false
    },
    {
      "id": "cse317-ex-051",
      "topic": "11. Symmetric Eigenvalue Problem & Acceleration",
      "type": "mcq",
      "question": "Which statement is ALWAYS true for an $n \\times n$ real symmetric matrix $A$ ($A^T = A$)?",
      "options": [
        "Its eigenvalues may be non-real complex conjugate pairs.",
        "All eigenvalues are real and there exists an orthogonal matrix $Q$ such that $Q^T A Q = D$.",
        "It always has $n$ distinct eigenvalues.",
        "Its diagonal entries must all be strictly positive."
      ],
      "correctAnswer": 1,
      "explanationTr": "Reel simetrik matris teoremine göre ($A^T = A$) tüm özdeğerler reeldir, $n$ adet linearly independent eigenvector vardır ve $Q^T A Q = D$ olacak şekilde bir orthogonal matrix $Q$ bulunur (özdeğerler tekrarlı olabilir ve köşegen elemanları pozitif olmak zorunda değildir).",
      "optionExplanationsTr": [
        "Yanlış: Reel simetrik matrislerin tüm özdeğerleri reeldir, karmaşık olamaz.",
        null,
        "Yanlış: Özdeğerler tekrarlı olabilir; yine de $n$ lineer bağımsız özvektör vardır.",
        "Yanlış: Köşegen elemanları sıfır veya negatif olabilir (simetri sadece $a_{ij}=a_{ji}$ şartıdır)."
      ],
      "source": {
        "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
        "location": "Sayfa 21–22"
      },
      "isNew": true
    },
    {
      "id": "cse317-ex-052",
      "topic": "11. Symmetric Eigenvalue Problem & Acceleration",
      "type": "short",
      "question": "Apply one step of Aitken's $\\Delta^2$ acceleration process to the consecutive eigenvalue estimates $r_1 = 8$, $r_2 = 6$, and $r_3 = 5$ to compute $s_1$.",
      "correctAnswer": "4",
      "explanationTr": "Formül: $s_1 = \\frac{r_1 r_3 - r_2^2}{r_3 - 2r_2 + r_1} = \\frac{8 \\cdot 5 - 6^2}{5 - 2(6) + 8} = \\frac{40 - 36}{1} = 4$.",
      "source": {
        "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
        "location": "Sayfa 16, 18"
      },
      "isNew": true
    },
    {
      "id": "cse317-ex-053",
      "topic": "11. Symmetric Eigenvalue Problem & Acceleration",
      "type": "short",
      "question": "Compute the Rayleigh quotient $r(x) = \\frac{x^T A x}{x^T x}$ for the symmetric matrix $A = \\begin{bmatrix} 5 & 2 \\\\ 2 & 2 \\end{bmatrix}$ and the vector $x = [1, 2]^T$. Give your answer as a decimal.",
      "correctAnswer": "4.2",
      "explanationTr": "$Ax = \\begin{bmatrix} 5(1)+2(2) \\\\ 2(1)+2(2) \\end{bmatrix} = \\begin{bmatrix} 9 \\\\ 6 \\end{bmatrix}$. Pay: $x^T Ax = 1(9) + 2(6) = 21$. Payda: $x^T x = 1^2 + 2^2 = 5$. Dolayısıyla $r(x) = \\frac{21}{5} = 4.2$.",
      "source": {
        "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
        "location": "Sayfa 33–34"
      },
      "isNew": true
    },
    {
      "id": "cse317-ex-054",
      "topic": "11. Symmetric Eigenvalue Problem & Acceleration",
      "type": "mcq",
      "question": "In the Shifted Inverse Power Method solving $(qI - A)y = x_k$, if $\\lambda$ is the dominant eigenvalue estimate of $(qI - A)^{-1}$, which formula recovers the eigenvalue $\\mu$ of $A$ closest to $q$?",
      "options": [
        "$\\mu = q + \\frac{1}{\\lambda}$",
        "$\\mu = q - \\frac{1}{\\lambda}$",
        "$\\mu = \\frac{1}{q - \\lambda}$",
        "$\\mu = \\lambda - q$"
      ],
      "correctAnswer": 1,
      "explanationTr": "Ders notuna göre $(qI - A)v = (q - \\mu)v$ olduğundan $(qI - A)^{-1}$ matrisinin özdeğeri $\\lambda = \\frac{1}{q - \\mu}$ olur. Buradan $q - \\mu = \\frac{1}{\\lambda} \\implies \\mu = q - \\frac{1}{\\lambda}$ elde edilir.",
      "optionExplanationsTr": [
        "Yanlış: İşaret $(A - qI)$ kullanıldığında geçerlidir; derste $(qI - A)$ kullanılır.",
        null,
        "Yanlış: Bu ifade tersine çevirme hatasıdır; $\\lambda$ ve $\\mu$ yer değiştirmiştir.",
        "Yanlış: Ters matris özdeğeri $1/\\lambda$ olarak geri dönüştürülmelidir."
      ],
      "source": {
        "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
        "location": "Sayfa 9, 12"
      },
      "isNew": true
    }
  ],
  "exams": [
    {
      "id": "cse317-e1",
      "number": 1,
      "title": "Practice Exam 1 — Errors, PA=LU, Gauss-Seidel, Newton-Raphson & Integration",
      "totalPoints": 100,
      "questions": [
        {
          "id": "cse317-e1-q01",
          "type": "multipart",
          "topic": "Error Analysis & Taylor Series",
          "points": 20,
          "stem": "Answer the following questions on error analysis, scientific representation, and Maclaurin series approximation.",
          "parts": [
            {
              "label": "a",
              "question": "Suppose that $p = 2350$ is approximated by $\\hat{p}$. Determine the largest interval $[a, b]$ for $\\hat{p}$ such that the relative error $R_p$ is at most $2 \\times 10^{-4}$.",
              "answer": "$[2349.53,\\; 2350.47]$",
              "solutionTr": "Relatif hata tanımından $R_p = \\frac{|\\hat{p} - 2350|}{2350} \\le 2 \\times 10^{-4}$ yazılır. Eşitsizlik çözüldüğünde $|\\hat{p} - 2350| \\le 2350 \\times 0.0002 = 0.47$ bulunur. Buradan $2350 - 0.47 = 2349.53 \\le \\hat{p} \\le 2350.47$ elde edilir.",
              "points": 5,
              "source": {
                "file": "CSE317_2024_25_fall_Midterm.pdf",
                "location": "Sayfa 1"
              }
            },
            {
              "label": "b",
              "question": "Write $x = \\sqrt{54321}$ and $y = \\frac{e^3}{0.15}$ in scientific notation using 6 digits after the decimal point with rounding.",
              "answer": "$x = 2.330687 \\times 10^{2}, \\quad y = 1.339036 \\times 10^{2}$",
              "solutionTr": "Python ile yüksek hassasiyette $x = \\sqrt{54321} \\approx 233.06865941$ ve $y = \\frac{e^3}{0.15} \\approx 133.90357949$ bulunur. Scientific notation ($\\pm t.d_1\\dots d_6 \\times 10^m$, $t \\ne 0$) biçiminde ondalık noktadan sonra 6 basamağa yuvarlandığında $x = 2.330687 \\times 10^2$ ve $y = 1.339036 \\times 10^2$ elde edilir.",
              "points": 5,
              "source": {
                "file": "03_Errors_Linear_System.pdf",
                "location": "Sayfa 14, 16"
              }
            },
            {
              "label": "c",
              "question": "The Maclaurin series of $\\cos x$ is $\\sum_{k=0}^{\\infty} \\frac{(-1)^k x^{2k}}{(2k)!}$ and for $x = 0.5$ the truncation error after $n$ (i.e., up to index $k=n$) satisfies $|R_n| \\le \\frac{(0.5)^{2n+2}}{(2n+2)!}$. Find the smallest $n$ so that the absolute error in approximating $\\cos(0.5)$ is at most $10^{-5}$, and compute the actual absolute error for $n = 2$ (rounded to 6 decimal places).",
              "answer": "$n = 3$; for $n=2$, $|\\cos(0.5) - P_4(0.5)| = 0.000022$",
              "solutionTr": "Kalan terim üst sınırı kontrol edilir: $n=1$ için $\\frac{0.5^4}{4!} = 0.00260417 > 10^{-5}$; $n=2$ için $\\frac{0.5^6}{6!} = 0.00002170 > 10^{-5}$; $n=3$ için $\\frac{0.5^8}{8!} = 0.00000010 \\le 10^{-5}$. Dolayısıyla en küçük $n=3$ (yani 4 terim) yeterlidir. $n=2$ için $P_4(0.5) = 1 - \\frac{0.25}{2} + \\frac{0.0625}{24} = 0.87760417$. Gerçek değer $\\cos(0.5) \\approx 0.8775825619$ ve $P_4(0.5) \\approx 0.8776041667$ olduğundan tam hassasiyette mutlak hata $|\\cos(0.5) - P_4(0.5)| = 0.0000216048 \\approx 0.000022$ bulunur.",
              "points": 10,
              "source": {
                "file": "01_Preliminaries.pdf",
                "location": "Sayfa 11, 13"
              }
            }
          ],
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 14, 36"
          },
          "isNew": false
        },
        {
          "id": "cse317-e1-q02",
          "type": "multipart",
          "topic": "PA=LU Factorization",
          "points": 20,
          "stem": "Consider the linear system $Ax = b$ where $A = \\begin{bmatrix} 2 & -4 & 1 \\\\ 3 & -6 & 4 \\\\ 1 & -1 & 2 \\end{bmatrix}$ and $b = \\begin{bmatrix} 3 \\\\ 7 \\\\ 4 \\end{bmatrix}$.",
          "parts": [
            {
              "label": "a",
              "question": "Show that $A$ cannot be factored directly as $A = LU$ (where $L$ has unit diagonal and $U$ is upper triangular with nonzero diagonal entries).",
              "answer": "$\\det(A_2) = 0$, so $A$ has no direct $LU$ factorization.",
              "solutionTr": "Leading principal submatrices kontrol edilir: $A_1 = [2]$ için $\\det(A_1) = 2 \\ne 0$, fakat $A_2 = \\begin{bmatrix} 2 & -4 \\\\ 3 & -6 \\end{bmatrix}$ için $\\det(A_2) = 2(-6) - (-4)(3) = -12 + 12 = 0$ olur. İkinci pivot sıfır çıktığı için satır değiştirme olmadan $A = LU$ ayrıştırması yapılamaz.",
              "points": 5,
              "source": {
                "file": "05_Permutation_Iterative_2026.pdf",
                "location": "Sayfa 3, 5–7"
              }
            },
            {
              "label": "b",
              "question": "Find a permutation matrix $P$ and unit lower-triangular $L$, upper-triangular $U$ such that $PA = LU$.",
              "answer": "$P = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 1 & 0 \\end{bmatrix}, \\; L = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0.5 & 1 & 0 \\\\ 1.5 & 0 & 1 \\end{bmatrix}, \\; U = \\begin{bmatrix} 2 & -4 & 1 \\\\ 0 & 1 & 1.5 \\\\ 0 & 0 & 2.5 \\end{bmatrix}$",
              "solutionTr": "Adım 1: $m_{21} = 3/2 = 1.5$ ve $m_{31} = 1/2 = 0.5$ çarpanlarıyla $-1.5R_1+R_2 \\to R_2$ ve $-0.5R_1+R_3 \\to R_3$ uygulanır; yeni matris $\\begin{bmatrix} 2 & -4 & 1 \\\\ 0 & 0 & 2.5 \\\\ 0 & 1 & 1.5 \\end{bmatrix}$ olur. $a_{22}=0$ olduğundan $R_2 \\leftrightarrow R_3$ yapılır. Bu değişim $P = I_3$'te satırlara, $L$'de ise yalnızca önceden bulunan çarpanlara ($m_{21} \\leftrightarrow m_{31}$) uygulanarak $P, L, U$ bulunur.",
              "points": 8,
              "source": {
                "file": "05_Permutation_Iterative_2026.pdf",
                "location": "Sayfa 17–29"
              }
            },
            {
              "label": "c",
              "question": "Solve $Ax = b$ by solving $Ly = Pb$ (forward substitution) and $Ux = y$ (back substitution).",
              "answer": "$y = [3,\\; 2.5,\\; 2.5]^T$, $\\; x = [3,\\; 1,\\; 1]^T$",
              "solutionTr": "$Pb = [3, 4, 7]^T$. Forward substitution ($Ly = Pb$): $y_1 = 3$; $0.5(3) + y_2 = 4 \\implies y_2 = 2.5$; $1.5(3) + 0(2.5) + y_3 = 7 \\implies y_3 = 2.5$. Back substitution ($Ux = y$): $2.5x_3 = 2.5 \\implies x_3 = 1$; $x_2 + 1.5(1) = 2.5 \\implies x_2 = 1$; $2x_1 - 4(1) + 1 = 3 \\implies 2x_1 = 6 \\implies x_1 = 3$. Doğrulama: $Ax = [6-4+1,\\; 9-6+4,\\; 3-1+2]^T = [3, 7, 4]^T = b$.",
              "points": 7,
              "source": {
                "file": "05_Permutation_Iterative_2026.pdf",
                "location": "Sayfa 30–35"
              }
            }
          ],
          "source": {
            "file": "05_Permutation_Iterative_2026.pdf",
            "location": "Sayfa 17–35"
          },
          "isNew": false
        },
        {
          "id": "cse317-e1-q03",
          "type": "multipart",
          "topic": "Gauss-Seidel Iteration",
          "points": 20,
          "stem": "Consider the linear system $\\begin{cases} x + 5y - z = 10 \\\\ 4x - y + z = 5 \\\\ x + y + 6z = 14 \\end{cases}$.",
          "parts": [
            {
              "label": "a",
              "question": "Reorder the equations so that the coefficient matrix is strictly diagonally dominant, and write the Gauss-Seidel iteration scheme.",
              "answer": "Swap $R_1 \\leftrightarrow R_2$: $x^{(k+1)} = \\frac{5 + y^{(k)} - z^{(k)}}{4}$, $y^{(k+1)} = \\frac{10 - x^{(k+1)} + z^{(k)}}{5}$, $z^{(k+1)} = \\frac{14 - x^{(k+1)} - y^{(k+1)}}{6}$",
              "solutionTr": "İlk halinde 1. satır $|1| < |5|+|-1|=6$ olduğu için strictly diagonally dominant değildir. $R_1 \\leftrightarrow R_2$ yapıldığında $|4|>|-1|+|1|=2$, $|5|>|1|+|-1|=2$ ve $|6|>|1|+|1|=2$ sağlanır. Bu sayede Gauss-Seidel her $x^{(0)}$ için tek çözüme yakınsar.",
              "points": 5,
              "source": {
                "file": "05_Permutation_Iterative_2026.pdf",
                "location": "Sayfa 66, 71, 81"
              }
            },
            {
              "label": "b",
              "question": "Perform 2 iterations of the Gauss-Seidel method starting with $x^{(0)} = [0,\\; 0,\\; 0]^T$, rounding every intermediate component to 2 decimal places.",
              "answer": "$x^{(1)} = [1.25,\\; 1.75,\\; 1.83]^T$, $\\; x^{(2)} = [1.23,\\; 2.12,\\; 1.78]^T$",
              "solutionTr": "İterasyon 1: $x^{(1)} = (5+0-0)/4 = 1.25$; $y^{(1)} = (10-1.25+0)/5 = 1.75$; $z^{(1)} = (14-1.25-1.75)/6 = 11/6 \\approx 1.83$. İterasyon 2: $x^{(2)} = (5+1.75-1.83)/4 = 4.92/4 = 1.23$; $y^{(2)} = (10-1.23+1.83)/5 = 10.60/5 = 2.12$; $z^{(2)} = (14-1.23-2.12)/6 = 10.65/6 = 1.775 \\approx 1.78$.",
              "points": 10,
              "source": {
                "file": "05_Permutation_Iterative_2026.pdf",
                "location": "Sayfa 74–76"
              }
            },
            {
              "label": "c",
              "question": "Given the exact solution $x^* = [1.3307,\\; 2.0866,\\; 1.7638]^T$ (rounded to 4 decimal places), compute the sum of absolute errors $\\sum_{i=1}^3 |x_i^* - x_i^{(2)}|$ (rounded to 4 decimal places).",
              "answer": "$0.1503$",
              "solutionTr": "Python'dan tam çözüm $x^* = [1.330709,\\; 2.086614,\\; 1.763780]^T$. İkinci adımdaki $x^{(2)} = [1.23,\\; 2.12,\\; 1.78]^T$ ile mutlak hatalar toplamı: $|1.3307-1.23| + |2.0866-2.12| + |1.7638-1.78| = 0.1503$.",
              "points": 5,
              "source": {
                "file": "CSE317_2024_25_fall_Midterm.pdf",
                "location": "Sayfa 4"
              }
            }
          ],
          "source": {
            "file": "05_Permutation_Iterative_2026.pdf",
            "location": "Sayfa 66–81"
          },
          "isNew": false
        },
        {
          "id": "cse317-e1-q04",
          "type": "multipart",
          "topic": "Root-Finding: Newton-Raphson",
          "points": 20,
          "stem": "Consider the nonlinear equation $f(x) = x^3 - 2x - 5 = 0$ on the interval $[2, 3]$.",
          "parts": [
            {
              "label": "a",
              "question": "Show that $f(x)=0$ has a unique root on $[2, 3]$ and verify that $p_0 = 3$ satisfies the practical sufficient condition for Newton-Raphson convergence.",
              "answer": "Unique root exists since $f(2)=-1<0$, $f(3)=16>0$, $f'(x)=3x^2-2>0$; $f(3)f''(3)=16\\cdot 18=288>0$.",
              "solutionTr": "$f$ sürekli olup $f(2) = -1 < 0$ ve $f(3) = 16 > 0$ olduğundan IVT gereği $[2,3]$'te en az bir kök vardır. Ayrıca $[2,3]$'te $f'(x)=3x^2-2 \\ge 10 > 0$ (strictly increasing) olduğu için kök tektir. $f''(x)=6x \\ge 12 > 0$ ($\\ne 0$) ve $f(3)f''(3) = 16 \\cdot 18 = 288 > 0$ olduğundan yeterli yakınsaklık koşulu sağlanır.",
              "points": 6,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 8, 31"
              }
            },
            {
              "label": "b",
              "question": "Perform 3 iterations of the Newton-Raphson method starting with $p_0 = 3$, rounding each iterate to 6 decimal places.",
              "answer": "$p_1 = 2.360000, \\; p_2 = 2.127197, \\; p_3 = 2.095136$",
              "solutionTr": "Newton-Raphson formülü: $p_{k+1} = p_k - \\frac{p_k^3 - 2p_k - 5}{3p_k^2 - 2}$. Python çıktısı (6 basamak yuvarlama): $p_1 = 2.360000$, $p_2 = 2.127197$, $p_3 = 2.095136$.",
              "points": 8,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 32–33"
              }
            },
            {
              "label": "c",
              "question": "State the order of convergence $R$ at this simple root and compute the theoretical asymptotic error constant $A$ (rounded to 4 decimal places) using $p \\approx 2.094551$.",
              "answer": "$R = 2$ (quadratic), $A = 0.5630$",
              "solutionTr": "Basit kökte Newton-Raphson quadratic ($R=2$) yakınsar ve $A = \\frac{|f''(p)|}{2|f'(p)|} = \\frac{|6p|}{2|3p^2-2|}$. $p = 2.094551$ için $A = \\frac{12.567306}{2(11.161432)} = 0.56298 \\approx 0.5630$ bulunur (tam kök $p \\approx 2.09455148$ ile de $A = \\frac{12.567309}{2(11.161438)} = 0.56298 \\approx 0.5630$).",
              "points": 6,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 41"
              }
            }
          ],
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 8, 31–41"
          },
          "isNew": false
        },
        {
          "id": "cse317-e1-q05",
          "type": "multipart",
          "topic": "Composite Numerical Integration",
          "points": 20,
          "stem": "Consider the definite integral $I = \\int_0^2 \\frac{1}{x+1}\\,dx$.",
          "parts": [
            {
              "label": "a",
              "question": "Approximate $I$ using the Composite Trapezoidal rule with $N = 2$ subintervals ($h = 1$), rounded to 4 decimal places.",
              "answer": "$T(f, 1) = 1.1667$",
              "solutionTr": "Düğümler $x_0=0, x_1=1, x_2=2$. Formül: $T(f,1) = \\frac{1}{2}[f(0) + f(2) + 2f(1)] = \\frac{1}{2}[1 + \\frac{1}{3} + 2(\\frac{1}{2})] = \\frac{7}{6} \\approx 1.1667$.",
              "points": 6,
              "source": {
                "file": "12_Numerical_Integration_2025.pdf",
                "location": "Sayfa 44–45"
              }
            },
            {
              "label": "b",
              "question": "Approximate $I$ using the Composite Simpson's rule with $2N = 4$ subintervals ($h = 0.5$), rounded to 4 decimal places.",
              "answer": "$S(f, 0.5) = 1.1000$",
              "solutionTr": "Düğümler $x_0=0, x_1=0.5, x_2=1, x_3=1.5, x_4=2$. Formül: $S(f,0.5) = \\frac{0.5}{3}[f(0)+f(2)+2f(1)+4(f(0.5)+f(1.5))] = \\frac{1}{6}[1 + \\frac{1}{3} + 1 + 4(\\frac{2}{3} + \\frac{2}{5})] = 1.1000$.",
              "points": 8,
              "source": {
                "file": "12_Numerical_Integration_2025.pdf",
                "location": "Sayfa 46–48, 54"
              }
            },
            {
              "label": "c",
              "question": "Compute the exact value $I = \\ln 3$ and compare the absolute errors of parts (a) and (b) (rounded to 4 decimal places).",
              "answer": "$I = 1.0986$; $|I - T| = 0.0681$, $|I - S| = 0.0014$",
              "solutionTr": "Tam değer $I = \\ln(x+1)|_0^2 = \\ln 3 \\approx 1.098612$. Trapezoidal hatası $|1.098612 - 1.166667| = 0.0681$, Simpson hatası $|1.098612 - 1.100000| = 0.0014$ bulunur. $O(h^4)$ hata mertebesi nedeniyle Composite Simpson belirgin şekilde daha doğrudur.",
              "points": 6,
              "source": {
                "file": "12_Numerical_Integration_2025.pdf",
                "location": "Sayfa 56"
              }
            }
          ],
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 44–56"
          },
          "isNew": false
        }
      ]
    },
    {
      "id": "cse317-e2",
      "number": 2,
      "title": "Practice Exam 2 — Pivoting, Cholesky, Interpolation, Bisection & Richardson",
      "totalPoints": 100,
      "questions": [
        {
          "id": "cse317-e2-q01",
          "type": "multipart",
          "topic": "Gaussian Elimination with Pivoting",
          "points": 20,
          "stem": "Consider the ill-scaled linear system $\\begin{cases} 0.05x + 4.0y = 8.10 \\\\ 3.00x + 2.0y = 10.00 \\end{cases}$, whose exact solution is $(x^*, y^*) = (2, 2)$.",
          "parts": [
            {
              "label": "a",
              "question": "Solve the system using Gaussian elimination with **partial pivoting**, rounding every intermediate calculation to 2 decimal places.",
              "answer": "$(x, y) = (2.01,\\; 1.99)$",
              "solutionTr": "İlk sütunda $|3.00| > |0.05|$ olduğundan $R_1 \\leftrightarrow R_2$ yapılır: $\\begin{bmatrix} 3.00 & 2.00 & 10.00 \\\\ 0.05 & 4.00 & 8.10 \\end{bmatrix}$. Çarpan $m_{21} = 0.05/3.00 \\approx 0.02$. $-0.02R_1 + R_2 \\to R_2$ sonrası $a'_{22} = 4.00 - 0.02(2.00) = 3.96$, $b'_2 = 8.10 - 0.02(10.00) = 7.90$. Back substitution: $y = 7.90/3.96 \\approx 1.99$ ve $x = (10.00 - 2.00(1.99))/3.00 \\approx 2.01$.",
              "points": 7,
              "source": {
                "file": "04_Gauss_Pivoting_LU_r.pdf",
                "location": "Sayfa 16–24"
              }
            },
            {
              "label": "b",
              "question": "Solve the same system using Gaussian elimination with **scaled row pivoting** (scale the augmented matrix first, rounding every intermediate value to 2 decimal places).",
              "answer": "$(x, y) = (1.98,\\; 2.02)$",
              "solutionTr": "Ölçek faktörleri $s_1 = \\max(0.05, 4.0) = 4.0$, $s_2 = \\max(3.0, 2.0) = 3.0$. Ölçeklenmiş genişletilmiş matris: $\\begin{bmatrix} 0.01 & 1.00 & 2.03 \\\\ 1.00 & 0.67 & 3.33 \\end{bmatrix}$. $q_{21}=1.00 > q_{11}=0.01$ olduğu için $R_1 \\leftrightarrow R_2$ yapılır. $m_{21} = 0.01$ ile eliminasyon sonrası $a'_{22}=0.99$, $b'_2=2.00$. Back substitution: $y = 2.00/0.99 \\approx 2.02$, $x = 3.33 - 0.67(2.02) \\approx 1.98$.",
              "points": 8,
              "source": {
                "file": "04_Gauss_Pivoting_LU_r.pdf",
                "location": "Sayfa 35–45"
              }
            },
            {
              "label": "c",
              "question": "Compare the sum of absolute errors $|2-x| + |2-y|$ of both pivoting strategies against the exact solution $(2, 2)$ and state why pivoting is essential when $|a_{rr}| \\ll 1$.",
              "answer": "Partial: $0.02$; Scaled row: $0.04$",
              "solutionTr": "Partial pivoting toplam mutlak hatası $|2-2.01| + |2-1.99| = 0.02$; scaled row pivoting toplam mutlak hatası $|2-1.98| + |2-2.02| = 0.04$. $|a_{rr}| \\ll 1$ durumunda $a_{kr}/a_{rr}$ çok büyüyerek yuvarlama hatasını aşırı büyütür (loss of significance); pivoting bunu engeller.",
              "points": 5,
              "source": {
                "file": "04_Gauss_Pivoting_LU_r.pdf",
                "location": "Sayfa 3, 21, 33"
              }
            }
          ],
          "source": {
            "file": "04_Gauss_Pivoting_LU_r.pdf",
            "location": "Sayfa 16–45"
          },
          "isNew": false
        },
        {
          "id": "cse317-e2-q02",
          "type": "multipart",
          "topic": "Cholesky Factorization & SPD Matrices",
          "points": 20,
          "stem": "Consider the linear system $Ax = b$ with $A = \\begin{bmatrix} 4 & 6 & -2 \\\\ 6 & 10 & -1 \\\\ -2 & -1 & 14 \\end{bmatrix}$ and $b = \\begin{bmatrix} 18 \\\\ 27 \\\\ -18 \\end{bmatrix}$.",
          "parts": [
            {
              "label": "a",
              "question": "Verify that $A$ is symmetric and compute its Cholesky factor $G$ (lower triangular with positive diagonal entries) such that $A = GG^T$.",
              "answer": "$G = \\begin{bmatrix} 2 & 0 & 0 \\\\ 3 & 1 & 0 \\\\ -1 & 2 & 3 \\end{bmatrix}$",
              "solutionTr": "$A^T = A$ olduğundan simetriktir. $GG^T = A$ eşitliğinden: $g_{11}=\\sqrt{4}=2$, $g_{21}=6/2=3$, $g_{31}=-2/2=-1$; $g_{22}=\\sqrt{10-3^2}=1$; $g_{32}=(-1-(3)(-1))/1=2$; $g_{33}=\\sqrt{14-(-1)^2-2^2}=\\sqrt{9}=3$.",
              "points": 8,
              "source": {
                "file": "04_Gauss_Pivoting_LU_r.pdf",
                "location": "Sayfa 85–93"
              }
            },
            {
              "label": "b",
              "question": "Based on part (a), state why $A$ is positive definite.",
              "answer": "Because $A$ is real symmetric and admits a Cholesky factorization $A = GG^T$ with positive diagonal entries.",
              "solutionTr": "Cholesky teoremine göre reel simetrik bir $N\\times N$ matris, pozitif köşegenli bir alt üçgensel $G$ matrisi için $A = GG^T$ ayrıştırmasına sahip ise ve ancak o zaman positive definite'tir.",
              "points": 4,
              "source": {
                "file": "04_Gauss_Pivoting_LU_r.pdf",
                "location": "Sayfa 86"
              }
            },
            {
              "label": "c",
              "question": "Solve $Ax = b$ by solving $Gy = b$ (forward substitution) and $G^T x = y$ (back substitution).",
              "answer": "$y = [9,\\; 0,\\; -3]^T$, $\\; x = [1,\\; 2,\\; -1]^T$",
              "solutionTr": "Forward substitution ($Gy=b$): $2y_1 = 18 \\implies y_1 = 9$; $3(9) + y_2 = 27 \\implies y_2 = 0$; $-(9) + 2(0) + 3y_3 = -18 \\implies y_3 = -3$. Back substitution ($G^Tx=y$): $3x_3 = -3 \\implies x_3 = -1$; $x_2 + 2(-1) = 0 \\implies x_2 = 2$; $2x_1 + 3(2) - (-1) = 9 \\implies x_1 = 1$.",
              "points": 8,
              "source": {
                "file": "04_Gauss_Pivoting_LU_r.pdf",
                "location": "Sayfa 94–95"
              }
            }
          ],
          "source": {
            "file": "04_Gauss_Pivoting_LU_r.pdf",
            "location": "Sayfa 85–95"
          },
          "isNew": false
        },
        {
          "id": "cse317-e2-q03",
          "type": "multipart",
          "topic": "Polynomial Interpolation (Newton & Lagrange)",
          "points": 20,
          "stem": "Consider the function $f(x) = x^3 - 2x^2 + 3$ sampled at the distinct nodes $x_0 = 0, x_1 = 1, x_2 = 2, x_3 = 4$.",
          "parts": [
            {
              "label": "a",
              "question": "Construct the divided difference table and write the Newton interpolating polynomial $P_3(x)$.",
              "answer": "$P_3(x) = 3 + (-1)x + (1)x(x-1) + (1)x(x-1)(x-2)$",
              "solutionTr": "0. mertebe: $f[x_k] = [3, 2, 3, 35]$. 1. mertebe: $f[0,1]=-1$, $f[1,2]=1$, $f[2,4]=16$. 2. mertebe: $f[0,1,2]=1$, $f[1,2,4]=5$. 3. mertebe: $f[0,1,2,4]=1$. Köşegen katsayılar ile $P_3(x) = 3 - x + x(x-1) + x(x-1)(x-2)$ elde edilir.",
              "points": 9,
              "source": {
                "file": "07_Interpolation_Approximation_2026.pdf",
                "location": "Sayfa 29–31"
              }
            },
            {
              "label": "b",
              "question": "Evaluate $P_3(3)$ and compare it with the exact value $f(3)$.",
              "answer": "$P_3(3) = 12 = f(3)$ (exact error $= 0$)",
              "solutionTr": "$P_3(3) = 3 - 3 + 3(2) + 3(2)(1) = 12$. Gerçek değer $f(3) = 27 - 18 + 3 = 12$. 4 noktadan geçen derece $\\le 3$ interpolasyon polinomu tek olduğu ve $f(x)$ kendisi 3. derece polinom olduğu için hata sıfırdır.",
              "points": 5,
              "source": {
                "file": "07_Interpolation_Approximation_2026.pdf",
                "location": "Sayfa 5, 41–42"
              }
            },
            {
              "label": "c",
              "question": "Write the Lagrange basis polynomial $L_1(x)$ for these four nodes and evaluate $L_1(3)$.",
              "answer": "$L_1(x) = \\frac{x(x-2)(x-4)}{3}$, $\\; L_1(3) = -1$",
              "solutionTr": "$L_1(x) = \\frac{(x-0)(x-2)(x-4)}{(1-0)(1-2)(1-4)} = \\frac{x(x-2)(x-4)}{3}$. $x=3$ yerine konduğunda $L_1(3) = \\frac{3(1)(-1)}{3} = -1$ bulunur.",
              "points": 6,
              "source": {
                "file": "07_Interpolation_Approximation_2026.pdf",
                "location": "Sayfa 14–15"
              }
            }
          ],
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 5, 14–31"
          },
          "isNew": false
        },
        {
          "id": "cse317-e2-q04",
          "type": "multipart",
          "topic": "Root-Finding: Bisection Method",
          "points": 20,
          "stem": "Consider the nonlinear equation $f(x) = e^x - 3x = 0$ on the interval $[0, 1]$.",
          "parts": [
            {
              "label": "a",
              "question": "Show that $f(x) = 0$ has a unique root on $[0, 1]$.",
              "answer": "$f(0) = 1 > 0$, $f(1) = e - 3 \\approx -0.2817 < 0$, and $f'(x) = e^x - 3 < 0$ on $[0, 1]$.",
              "solutionTr": "$f$ sürekli olup $f(0) = 1 > 0$ ve $f(1) = e - 3 \\approx -0.28172 < 0$ olduğundan IVT gereği $[0,1]$ aralığında en az bir kök vardır. Ayrıca $[0,1]$'de $e^x \\le e \\approx 2.71828 < 3$ olduğundan $f'(x) = e^x - 3 < 0$ (strictly decreasing); dolayısıyla kök tektir.",
              "points": 5,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 8, 12"
              }
            },
            {
              "label": "b",
              "question": "Perform 3 iterations of the Bisection method starting from $[a_1, b_1] = [0, 1]$ to obtain $p_1, p_2, p_3$ (report function signs and values to 4 decimal places).",
              "answer": "$p_1 = 0.500, \\; p_2 = 0.750, \\; p_3 = 0.625$",
              "solutionTr": "1. iterasyon: $[0.0, 1.0]$, $p_1 = 0.500$, $f(p_1) = 0.1487$ ($>0$; $f(a_1)=1.0000>0$ ve $f(b_1)=-0.2817<0$ olduğundan yeni aralık $[0.5, 1.0]$). 2. iterasyon: $[0.5, 1.0]$, $p_2 = 0.750$, $f(p_2) = -0.1330$ ($<0$ olduğundan yeni aralık $[0.5, 0.75]$). 3. iterasyon: $[0.5, 0.75]$, $p_3 = 0.625$ ($f(p_3) = -0.0068$).",
              "points": 9,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 17–23"
              }
            },
            {
              "label": "c",
              "question": "Using the course error bound $|p - p_n| \\le \\frac{b - a}{2^{n+1}}$, find the minimum integer $n$ needed to guarantee accuracy strictly better than $10^{-3}$ on $[0, 1]$.",
              "answer": "$n = 9$",
              "solutionTr": "$\\frac{1-0}{2^{n+1}} < 10^{-3} \\implies 2^{n+1} > 1000 \\implies n + 1 > \\frac{\\ln 1000}{\\ln 2} \\approx 9.9658 \\implies n > 8.9658$. Dolayısıyla en az $n = 9$ iterasyon gereklidir.",
              "points": 6,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 24–26"
              }
            }
          ],
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 8, 17–26"
          },
          "isNew": false
        },
        {
          "id": "cse317-e2-q05",
          "type": "multipart",
          "topic": "Numerical Differentiation & Richardson Extrapolation",
          "points": 20,
          "stem": "Consider the function $f(x) = e^{2x}$ at $x = 0$, whose exact first derivative is $f'(0) = 2$.",
          "parts": [
            {
              "label": "a",
              "question": "Compute the $O(h^2)$ central difference approximations $D_0(2h)$ and $D_0(h)$ for $h = 0.05$ (i.e., step sizes $0.10$ and $0.05$), rounded to 6 decimal places.",
              "answer": "$D_0(0.10) = 2.013360, \\quad D_0(0.05) = 2.003335$",
              "solutionTr": "$D_0(0.10) = \\frac{e^{0.2} - e^{-0.2}}{0.20} = 2.013360$. $D_0(0.05) = \\frac{e^{0.1} - e^{-0.1}}{0.10} = 2.003335$.",
              "points": 8,
              "source": {
                "file": "11_Numerical_Differentiation_2025.pdf",
                "location": "Sayfa 8, 36–38"
              }
            },
            {
              "label": "b",
              "question": "Apply Richardson extrapolation $\\frac{4D_0(h) - D_0(2h)}{3}$ to obtain an $O(h^4)$ approximation to $f'(0)$ (rounded to 6 decimal places).",
              "answer": "$D_1(0.05) = 1.999993$",
              "solutionTr": "$\\frac{4(2.003335) - 2.013360}{3} = 1.999993$. (Tam hassasiyette Python çıktısı: `1.999993`.)",
              "points": 6,
              "source": {
                "file": "11_Numerical_Differentiation_2025.pdf",
                "location": "Sayfa 37–40"
              }
            },
            {
              "label": "c",
              "question": "Compute the absolute errors of $D_0(0.10)$, $D_0(0.05)$, and $D_1(0.05)$ compared to $f'(0) = 2$ (rounded to 6 decimal places).",
              "answer": "$E(D_0(0.10)) = 0.013360, \\; E(D_0(0.05)) = 0.003335, \\; E(D_1(0.05)) = 0.000007$",
              "solutionTr": "Adım yarıya indirildiğinde $O(h^2)$ hatası yaklaşık 4 kat küçülür ($0.013360 \\to 0.003335$). Richardson extrapolation ile $O(h^4)$ mertebesine çıkıldığında mutlak hata $0.000007$ düzeyine düşer.",
              "points": 6,
              "source": {
                "file": "11_Numerical_Differentiation_2025.pdf",
                "location": "Sayfa 27–28, 39"
              }
            }
          ],
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 8, 36–40"
          },
          "isNew": false
        }
      ]
    },
    {
      "id": "cse317-e3",
      "number": 3,
      "title": "Practice Exam 3 — Loss of Significance, SOR, Least Squares, Secant & Romberg",
      "totalPoints": 100,
      "questions": [
        {
          "id": "cse317-e3-q01",
          "type": "multipart",
          "topic": "Loss of Significance & Big-O Error Analysis",
          "points": 20,
          "stem": "Answer the following questions regarding catastrophic cancellation, Big-O approximation order, and significant digits.",
          "parts": [
            {
              "label": "a",
              "question": "Rewrite $\\sqrt{x+4} - 2$ to avoid loss of significance when $x$ is close to $0$. Then compute its value at $x = 0.001$ (rounded to 6 decimal places) and compare the relative error with the naive 4-decimal rounded calculation $(\\operatorname{round}_4(\\sqrt{4.001}) - 2)$.",
              "answer": "$\\frac{x}{\\sqrt{x+4}+2}$; accurate $\\approx 0.000250$; naive $= 0.0002$ (relative error $\\approx 0.2000$)",
              "solutionTr": "Eşlenik çarpımıyla $\\sqrt{x+4} - 2 = \\frac{x}{\\sqrt{x+4}+2}$ yazılır. $x=0.001$ için doğru değer $0.000250$'dır. Naif 4 basamak yuvarlamada $\\sqrt{4.001} \\approx 2.0002$, fark $0.0002$ olur ve relatif hata $|0.0002-0.000250|/0.000250 \\approx 0.2000$ düzeyine çıkar.",
              "points": 8,
              "source": {
                "file": "03_Errors_Linear_System.pdf",
                "location": "Sayfa 41–44, 47"
              }
            },
            {
              "label": "b",
              "question": "Using the Maclaurin expansion of $e^h$, avoid loss of significance in $e^h - 1 - h$ for $h \\to 0$ and determine its Big-O order as $h \\to 0$.",
              "answer": "$e^h - 1 - h = h^2\\left(\\frac{1}{2} + \\frac{h}{6} + \\frac{h^2}{24}\\right) + O(h^5) = O(h^2)$",
              "solutionTr": "$e^h = 1 + h + \\frac{h^2}{2!} + \\frac{h^3}{3!} + \\frac{h^4}{4!} + O(h^5)$ açılımından $1+h$ çıkarıldığında $e^h - 1 - h = \\frac{h^2}{2} + \\frac{h^3}{6} + \\frac{h^4}{24} + O(h^5)$ elde edilir; baş terim $h^2/2$ olduğundan mertebe $O(h^2)$'dir.",
              "points": 6,
              "source": {
                "file": "03_Errors_Linear_System.pdf",
                "location": "Sayfa 32, 48"
              }
            },
            {
              "label": "c",
              "question": "For $p = 0.00271828$ and $\\hat{p} = 0.00271$, compute the relative error $R_p$ (rounded to 6 decimal places) and determine the number of significant digits $d$.",
              "answer": "$R_p = 0.003046$, $\\; d = 3$",
              "solutionTr": "$R_p = \\frac{|0.00271 - 0.00271828|}{0.00271828} = 0.003046$. Bu değer $5 \\times 10^{-3}$ ($0.005$) sınırından küçük fakat $5 \\times 10^{-4}$ ($0.0005$) sınırından küçük değildir; dolayısıyla $d = 3$ significant digits.",
              "points": 6,
              "source": {
                "file": "03_Errors_Linear_System.pdf",
                "location": "Sayfa 36, 38"
              }
            }
          ],
          "source": {
            "file": "03_Errors_Linear_System.pdf",
            "location": "Sayfa 32–48"
          },
          "isNew": false
        },
        {
          "id": "cse317-e3-q02-v2",
          "type": "multipart",
          "topic": "Symmetric Eigenvalue Problem & Orthogonal Diagonalization",
          "points": 20,
          "stem": "Consider the real matrix $A = \\begin{bmatrix} 3 & 0 & 2 \\\\ 0 & 2 & 0 \\\\ 2 & 0 & 3 \\end{bmatrix}$.",
          "parts": [
            {
              "label": "a",
              "question": "Verify that $A$ is symmetric, write its characteristic polynomial $p_A(\\lambda) = \\det(\\lambda I_3 - A)$, and find its eigenvalues ordered as $\\lambda_1 > \\lambda_2 > \\lambda_3$.",
              "answer": "$A^T = A$; $p_A(\\lambda) = (\\lambda - 2)(\\lambda - 5)(\\lambda - 1)$; $\\lambda_1 = 5, \\lambda_2 = 2, \\lambda_3 = 1$",
              "solutionTr": "Matrisin devriği $A^T = A$ olduğundan $A$ reel symmetric matristir. Karakteristik polinom: $p_A(\\lambda) = \\det\\begin{bmatrix}\\lambda-3 & 0 & -2 \\\\ 0 & \\lambda-2 & 0 \\\\ -2 & 0 & \\lambda-3\\end{bmatrix} = (\\lambda - 2)[(\\lambda - 3)^2 - 4] = (\\lambda - 2)(\\lambda - 5)(\\lambda - 1)$. Özdeğerler: $\\lambda_1 = 5, \\lambda_2 = 2, \\lambda_3 = 1$ (hepsi reel ve farklıdır).",
              "points": 6,
              "source": {
                "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 21–26"
              }
            },
            {
              "label": "b",
              "question": "Find unit-length eigenvectors $x^{(1)}, x^{(2)}, x^{(3)}$ associated with $\\lambda_1, \\lambda_2, \\lambda_3$, form the orthogonal matrix $Q$ and diagonal matrix $D$, and verify that $Q^T Q = I_3$ and $Q^T A Q = D$.",
              "answer": "$x^{(1)} = [1/\\sqrt{2}, 0, 1/\\sqrt{2}]^T$, $x^{(2)} = [0, 1, 0]^T$, $x^{(3)} = [1/\\sqrt{2}, 0, -1/\\sqrt{2}]^T$; $D = \\operatorname{diag}(5, 2, 1)$",
              "solutionTr": "$\\lambda_1 = 5$ için $(5I_3 - A)x = 0 \\implies 2x_1 - 2x_3 = 0, x_2 = 0 \\implies x^{(1)} = [1/\\sqrt{2}, 0, 1/\\sqrt{2}]^T$. $\\lambda_2 = 2$ için $(2I_3 - A)x = 0 \\implies x_1 = x_3 = 0 \\implies x^{(2)} = [0, 1, 0]^T$. $\\lambda_3 = 1$ için $(I_3 - A)x = 0 \\implies -2x_1 - 2x_3 = 0, x_2 = 0 \\implies x^{(3)} = [1/\\sqrt{2}, 0, -1/\\sqrt{2}]^T$. Sütunları orthonormal olduğundan $Q = \\begin{bmatrix} 1/\\sqrt{2} & 0 & 1/\\sqrt{2} \\\\ 0 & 1 & 0 \\\\ 1/\\sqrt{2} & 0 & -1/\\sqrt{2} \\end{bmatrix}$ için $Q^T Q = I_3$ ve $Q^T A Q = D = \\begin{bmatrix} 5 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$ sağlanır.",
              "points": 9,
              "source": {
                "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 27–31"
              }
            },
            {
              "label": "c",
              "question": "Compute the Rayleigh quotient $r(x) = \\frac{x^T A x}{x^T x}$ for the nonzero vector $x = [1, 1, 0]^T$, and state which exact eigenvalue of $A$ it is closest to.",
              "answer": "$r(x) = 5/2 = 2.5$ (closest to $\\lambda_2 = 2$)",
              "solutionTr": "$Ax = \\begin{bmatrix} 3 & 0 & 2 \\\\ 0 & 2 & 0 \\\\ 2 & 0 & 3 \\end{bmatrix} \\begin{bmatrix} 1 \\\\ 1 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 3 \\\\ 2 \\\\ 2 \\end{bmatrix}$. Buradan $x^T Ax = 1(3) + 1(2) + 0(2) = 5$ ve $x^T x = 1^2 + 1^2 + 0^2 = 2$ elde edilir. Dolayısıyla $r(x) = \\frac{5}{2} = 2.5$ olup en yakın özdeğer $\\lambda_2 = 2$ (uzaklık $0.5$)'dir.",
              "points": 5,
              "source": {
                "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 33–34"
              }
            }
          ],
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 21–34"
          },
          "isNew": true
        },
        {
          "id": "cse317-e3-q03",
          "type": "multipart",
          "topic": "Linear Least-Squares Approximation",
          "points": 20,
          "stem": "Consider the experimental data set $(x_i, y_i)$: $(0, 1.2),\\; (1, 2.9),\\; (2, 5.1),\\; (3, 6.8),\\; (4, 9.2)$.",
          "parts": [
            {
              "label": "a",
              "question": "Compute the sums $S_x$, $S_y$, $S_{xx}$, and $S_{xy}$ and write the normal equations for the linear fit $y = Ax + B$.",
              "answer": "$S_x = 10,\\; S_y = 25.2,\\; S_{xx} = 30,\\; S_{xy} = 70.3$; $\\; 30A + 10B = 70.3$, $\\; 10A + 5B = 25.2$",
              "solutionTr": "$N=5$. $S_x = 0+1+2+3+4 = 10$, $S_y = 1.2+2.9+5.1+6.8+9.2 = 25.2$, $S_{xx} = 0+1+4+9+16 = 30$, $S_{xy} = 0+2.9+10.2+20.4+36.8 = 70.3$. Normal equations: $AS_{xx}+BS_x=S_{xy}$ ve $AS_x+BN=S_y$.",
              "points": 7,
              "source": {
                "file": "07_Interpolation_Approximation_2026.pdf",
                "location": "Sayfa 62–64"
              }
            },
            {
              "label": "b",
              "question": "Solve the normal equations for $A$ and $B$ (rounded to 4 decimal places) and write the least-squares line.",
              "answer": "$y = 1.9900x + 1.0600$",
              "solutionTr": "$A = \\frac{NS_{xy} - S_x S_y}{NS_{xx} - S_x^2} = \\frac{5(70.3) - (10)(25.2)}{5(30) - (10)^2} = 1.9900$; $B = \\frac{S_{xx}S_y - S_x S_{xy}}{NS_{xx} - S_x^2} = 1.0600$.",
              "points": 7,
              "source": {
                "file": "07_Interpolation_Approximation_2026.pdf",
                "location": "Sayfa 62, 65"
              }
            },
            {
              "label": "c",
              "question": "Compute the minimized sum of squared errors $S(A, B) = \\sum_{k=1}^{5} (y_k - Ax_k - B)^2$ (rounded to 4 decimal places).",
              "answer": "$S(A, B) = 0.1310$",
              "solutionTr": "Bulunan $y = 1.9900x + 1.0600$ doğrusu her $x_k$ noktasında değerlendirilip $(y_k - (Ax_k+B))^2$ kareleri toplandığında $S(A, B) = 0.1310$ elde edilir.",
              "points": 6,
              "source": {
                "file": "07_Interpolation_Approximation_2026.pdf",
                "location": "Sayfa 60"
              }
            }
          ],
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 60–65"
          },
          "isNew": false
        },
        {
          "id": "cse317-e3-q04",
          "type": "multipart",
          "topic": "Multiple Roots & Secant Method",
          "points": 20,
          "stem": "Consider the polynomial equation $f(x) = x^3 - 3x^2 + 4 = 0$, which has roots at $p = -1$ and $p = 2$.",
          "parts": [
            {
              "label": "a",
              "question": "Determine the multiplicity (order $M$) of the roots $p = -1$ and $p = 2$ using derivatives.",
              "answer": "$p = -1$ is a simple root ($M = 1$); $p = 2$ is a double root ($M = 2$).",
              "solutionTr": "$f'(x) = 3x^2 - 6x$, $f''(x) = 6x - 6$. $p=-1$'de $f(-1)=0$, $f'(-1)=9 \\ne 0$ ($M=1$, simple root). $p=2$'de $f(2)=0$, $f'(2)=0$, $f''(2)=6 \\ne 0$ ($M=2$, double root).",
              "points": 6,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 35–37"
              }
            },
            {
              "label": "b",
              "question": "Starting with $p_0 = -1.5$ and $p_1 = -1.2$, compute $p_2, p_3, p_4$ using the **Secant method** (rounded to 6 decimal places at each step).",
              "answer": "$p_2 = -1.049301, \\; p_3 = -1.005842, \\; p_4 = -1.000187$",
              "solutionTr": "Secant formülü: $p_{k+1} = p_k - \\frac{p_k - p_{k-1}}{f(p_k) - f(p_{k-1})} f(p_k)$. Python çıktısı (6 basamak yuvarlama): $p_2 = -1.049301$, $p_3 = -1.005842$, $p_4 = -1.000187$ ($p=-1$ köküne hızla yakınsıyor).",
              "points": 9,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 52, 55–57"
              }
            },
            {
              "label": "c",
              "question": "State the order of convergence of the Secant method at the simple root $p = -1$ and compare it with Newton-Raphson at $p = 2$ (double root).",
              "answer": "Secant at $p=-1$: $R = \\frac{1+\\sqrt{5}}{2} \\approx 1.618$; Newton-Raphson at $p=2$: linear ($R = 1$, $A = 0.5$).",
              "solutionTr": "Basit kökte Secant $R = \\frac{1+\\sqrt{5}}{2} \\approx 1.618$ (superlinear) mertebesinde yakınsar. Çok katlı $M=2$ kökte ise Newton-Raphson bile doğrusal ($R=1$, $A = \\frac{M-1}{M} = 0.5$) mertebesine düşer.",
              "points": 5,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 41, 54"
              }
            }
          ],
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 35–57"
          },
          "isNew": false
        },
        {
          "id": "cse317-e3-q05",
          "type": "multipart",
          "topic": "Romberg Integration",
          "points": 20,
          "stem": "Consider the definite integral $I = \\int_0^2 e^x\\,dx$, whose exact value is $e^2 - 1$.",
          "parts": [
            {
              "label": "a",
              "question": "Compute the first column of the Romberg table: $R_{1,1}$ ($n=1$), $R_{2,1}$ ($n=2$), and $R_{3,1}$ ($n=4$) using the Composite Trapezoidal rule (rounded to 5 decimal places).",
              "answer": "$R_{1,1} = 8.38906, \\; R_{2,1} = 6.91281, \\; R_{3,1} = 6.52161$",
              "solutionTr": "$n=1$ ($h=2$): $R_{1,1} = 1(e^0 + e^2) = 8.38906$. $n=2$ ($h=1$): $R_{2,1} = 0.5(e^0 + e^2 + 2e^1) = 6.91281$. $n=4$ ($h=0.5$): $R_{3,1} = 0.25(e^0 + e^2 + 2(e^{0.5}+e^1+e^{1.5})) = 6.52161$.",
              "points": 8,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 4, 7"
              }
            },
            {
              "label": "b",
              "question": "Compute $R_{2,2}$, $R_{3,2}$, and $R_{3,3}$ using the Romberg extrapolation formula (rounded to 5 decimal places).",
              "answer": "$R_{2,2} = 6.42073, \\; R_{3,2} = 6.39121, \\; R_{3,3} = 6.38924$",
              "solutionTr": "$R_{2,2} = \\frac{4R_{2,1}-R_{1,1}}{3} = 6.42073$; $R_{3,2} = \\frac{4R_{3,1}-R_{2,1}}{3} = 6.39121$; $R_{3,3} = \\frac{16R_{3,2}-R_{2,2}}{15} = 6.38924$.",
              "points": 7,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 4–5, 8"
              }
            },
            {
              "label": "c",
              "question": "Compare the absolute errors $|I - R_{3,1}|$ and $|I - R_{3,3}|$ against the exact value $I = e^2 - 1$ (rounded to 5 decimal places).",
              "answer": "$I = 6.38906$; $|I - R_{3,1}| = 0.13255$, $|I - R_{3,3}| = 0.00019$",
              "solutionTr": "Tam değer $I = e^2 - 1 \\approx 6.389056$ ($6.38906$) ve $R_{3,3} \\approx 6.389242$ ($6.38924$) olduğundan tam hassasiyette Composite Trapezoidal ($R_{3,1}$) hatası $|I - R_{3,1}| \\approx 0.132554 \\approx 0.13255$ iken Romberg ekstrapolasyonu ($R_{3,3}$) hatayı $|I - R_{3,3}| \\approx 0.000186 \\approx 0.00019$ düzeyine indirir.",
              "points": 5,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 8"
              }
            }
          ],
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 3–8"
          },
          "isNew": false
        }
      ]
    },
    {
      "id": "cse317-e4",
      "number": 4,
      "title": "Practice Exam 4 — LU, Quadratic Least Squares, Fixed Point, Euler & Power Method",
      "totalPoints": 100,
      "questions": [
        {
          "id": "cse317-e4-q01",
          "type": "multipart",
          "topic": "Matrix Conditions & Direct LU Factorization",
          "points": 20,
          "stem": "Consider the linear system $Ax = b$ where $A = \\begin{bmatrix} 2 & -1 & 3 \\\\ 4 & 0 & 4 \\\\ -2 & 7 & -5 \\end{bmatrix}$ and $b = \\begin{bmatrix} 14 \\\\ 20 \\\\ -26 \\end{bmatrix}$.",
          "parts": [
            {
              "label": "a",
              "question": "Check the leading principal submatrices of $A$ to show that $A$ admits a direct Doolittle $LU$ factorization without row interchanges.",
              "answer": "$\\det(A_1) = 2 \\ne 0$, $\\; \\det(A_2) = 4 \\ne 0$, $\\; \\det(A_3) = 16 \\ne 0$.",
              "solutionTr": "$A_1 = [2] \\implies \\det(A_1) = 2 \\ne 0$; $A_2 = \\begin{bmatrix} 2 & -1 \\\\ 4 & 0 \\end{bmatrix} \\implies \\det(A_2) = 0 - (-4) = 4 \\ne 0$; $A_3 = A \\implies \\det(A_3) = 16 \\ne 0$. Tüm leading principal submatrices nonsingular olduğundan satır değişimi olmadan $A = LU$ vardır.",
              "points": 5,
              "source": {
                "file": "05_Permutation_Iterative_2026.pdf",
                "location": "Sayfa 3–4"
              }
            },
            {
              "label": "b",
              "question": "Find the unit lower-triangular matrix $L$ and upper-triangular matrix $U$ such that $A = LU$.",
              "answer": "$L = \\begin{bmatrix} 1 & 0 & 0 \\\\ 2 & 1 & 0 \\\\ -1 & 3 & 1 \\end{bmatrix}, \\; U = \\begin{bmatrix} 2 & -1 & 3 \\\\ 0 & 2 & -2 \\\\ 0 & 0 & 4 \\end{bmatrix}$",
              "solutionTr": "1. adım: $m_{21} = 4/2 = 2$, $m_{31} = -2/2 = -1$ ile eliminasyon yapıldığında $\\begin{bmatrix} 2 & -1 & 3 \\\\ 0 & 2 & -2 \\\\ 0 & 6 & -2 \\end{bmatrix}$ elde edilir. 2. adım: $m_{32} = 6/2 = 3$ ile $-3R_2 + R_3 \\to R_3$ uygulanır ve $U = \\begin{bmatrix} 2 & -1 & 3 \\\\ 0 & 2 & -2 \\\\ 0 & 0 & 4 \\end{bmatrix}$ bulunur. Çarpanlar $L$'nin altına yerleştirilir.",
              "points": 8,
              "source": {
                "file": "04_Gauss_Pivoting_LU_r.pdf",
                "location": "Sayfa 65–74"
              }
            },
            {
              "label": "c",
              "question": "Solve $Ax = b$ by forward substitution ($Ly = b$) and back substitution ($Ux = y$).",
              "answer": "$y = [14,\\; -8,\\; 12]^T$, $\\; x = [2,\\; -1,\\; 3]^T$",
              "solutionTr": "Forward substitution: $y_1 = 14$; $2(14) + y_2 = 20 \\implies y_2 = -8$; $-(14) + 3(-8) + y_3 = -26 \\implies y_3 = 12$. Back substitution: $4x_3 = 12 \\implies x_3 = 3$; $2x_2 - 2(3) = -8 \\implies x_2 = -1$; $2x_1 - (-1) + 3(3) = 14 \\implies x_1 = 2$.",
              "points": 7,
              "source": {
                "file": "04_Gauss_Pivoting_LU_r.pdf",
                "location": "Sayfa 48, 57–64"
              }
            }
          ],
          "source": {
            "file": "04_Gauss_Pivoting_LU_r.pdf",
            "location": "Sayfa 48–75"
          },
          "isNew": false
        },
        {
          "id": "cse317-e4-q02",
          "type": "multipart",
          "topic": "Quadratic Least-Squares Approximation",
          "points": 20,
          "stem": "Fit a quadratic polynomial $P_2(x) = ax^2 + bx + c$ in the least-squares sense to the data points $(-1, 2.1),\\; (0, 1.0),\\; (1, 1.9),\\; (2, 5.2)$.",
          "parts": [
            {
              "label": "a",
              "question": "Compute the required sums ($\\sum x_k, \\sum x_k^2, \\sum x_k^3, \\sum x_k^4, \\sum y_k, \\sum x_k y_k, \\sum x_k^2 y_k$) and write the $3 \\times 3$ normal equations system.",
              "answer": "$S_1=2, S_2=6, S_3=8, S_4=18, S_y=10.2, S_{xy}=10.2, S_{x^2y}=24.8$; $\\; 6a+2b+4c=10.2$, $8a+6b+2c=10.2$, $18a+8b+6c=24.8$",
              "solutionTr": "$N=4$ için tabloda $\\sum x_k=2$, $\\sum x_k^2=6$, $\\sum x_k^3=8$, $\\sum x_k^4=18$, $\\sum y_k=10.2$, $\\sum x_k y_k=10.2$, $\\sum x_k^2 y_k=24.8$ hesaplanır ve normal equations sistemine yazılır.",
              "points": 8,
              "source": {
                "file": "07_Interpolation_Approximation_2026.pdf",
                "location": "Sayfa 67–71"
              }
            },
            {
              "label": "b",
              "question": "Solve the normal equations for $a, b, c$ (rounded to 4 decimal places) and write $P_2(x)$.",
              "answer": "$P_2(x) = 1.1000x^2 + (-0.0800)x + 0.9400$",
              "solutionTr": "$3\\times 3$ lineer normal equations sisteminin Python çözümüyle $a = 1.1000$, $b = -0.0800$, $c = 0.9400$ elde edilir.",
              "points": 7,
              "source": {
                "file": "07_Interpolation_Approximation_2026.pdf",
                "location": "Sayfa 71"
              }
            },
            {
              "label": "c",
              "question": "Compute the minimized sum of squared errors $S(a, b, c) = \\sum_{k=1}^{4} (y_k - P_2(x_k))^2$ (rounded to 4 decimal places).",
              "answer": "$S(a, b, c) = 0.0080$",
              "solutionTr": "Her $x_k$ noktasında $P_2(x_k)$ hesaplanıp $(y_k - P_2(x_k))^2$ değerleri toplandığında $S(a, b, c) = 0.0080$ elde edilir.",
              "points": 5,
              "source": {
                "file": "07_Interpolation_Approximation_2026.pdf",
                "location": "Sayfa 70"
              }
            }
          ],
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 67–71"
          },
          "isNew": false
        },
        {
          "id": "cse317-e4-q03",
          "type": "multipart",
          "topic": "Fixed-Point Iteration & Error Bounds",
          "points": 20,
          "stem": "Consider the equation $x^3 + x - 3 = 0$ on $[1, 2]$ rewritten in the fixed-point form $x = g(x) = (3 - x)^{1/3}$.",
          "parts": [
            {
              "label": "a",
              "question": "Verify that $g(x)$ satisfies the conditions of the Fixed-Point Theorem on $[1, 2]$ and determine a valid constant $k < 1$ such that $|g'(x)| < k$ on $[1, 2]$.",
              "answer": "$g([1,2]) = [1, 2^{1/3}] \\subset [1,2]$ and $|g'(x)| = \\frac{1}{3(3-x)^{2/3}} \\le \\frac{1}{3} < k = 0.34 < 1$.",
              "solutionTr": "$g(x)=(3-x)^{1/3}$ azalan sürekli bir fonksiyondur; $g(1)=2^{1/3}\\approx 1.2599$, $g(2)=1$ olduğundan $g([1,2]) \\subseteq [1,2]$. Türevi $g'(x) = -\\frac{1}{3(3-x)^{2/3}}$ olup $[1,2]$ üzerinde $|g'(x)|$ en büyük değerini $x=2$'de $|g'(2)| = \\frac{1}{3} \\approx 0.3333 < 0.34 < 1$ olarak alır. (Tam sınırda $g(2)=1$ olduğundan $g$ kesin tek sabit noktaya sahiptir.)",
              "points": 7,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 61–62"
              }
            },
            {
              "label": "b",
              "question": "Perform 3 iterations of $p_{k+1} = g(p_k)$ starting from $p_0 = 1.2$, rounding each iterate to 5 decimal places.",
              "answer": "$p_1 = 1.21644, \\; p_2 = 1.21273, \\; p_3 = 1.21357$",
              "solutionTr": "$p_1 = (3 - 1.2)^{1/3} = 1.21644$; $p_2 = (3 - 1.21644)^{1/3} = 1.21273$; $p_3 = (3 - 1.21273)^{1/3} = 1.21357$.",
              "points": 7,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 62, 65"
              }
            },
            {
              "label": "c",
              "question": "Using the a priori error bound $|p - p_n| \\le \\frac{k^n}{1-k}|p_1 - p_0|$ with $k = 0.34$, estimate the upper bound on $|p - p_3|$ (rounded to 5 decimal places).",
              "answer": "$|p - p_3| \\le 0.00098$",
              "solutionTr": "$|p_1 - p_0| = |1.21644 - 1.20000| = 0.01644$. Formülden $\\frac{0.34^3}{1 - 0.34} \\times 0.01644 = 0.00098$ bulunur.",
              "points": 6,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 72"
              }
            }
          ],
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 60–72"
          },
          "isNew": false
        },
        {
          "id": "cse317-e4-q04",
          "type": "multipart",
          "topic": "Euler's Method for ODEs",
          "points": 20,
          "stem": "Consider the initial value problem $y' = 2y - t$ with $y(0) = 1$ on $[0, 0.4]$. Its exact solution is $y(t) = \\frac{3}{4}e^{2t} + \\frac{1}{2}t + \\frac{1}{4}$.",
          "parts": [
            {
              "label": "a",
              "question": "Write Euler's recurrence formula for this IVP with step size $h = 0.1$ and compute $y_1, y_2, y_3, y_4$ (rounded to 4 decimal places at each step).",
              "answer": "$y_1 = 1.2000, \\; y_2 = 1.4300, \\; y_3 = 1.6960, \\; y_4 = 2.0052$",
              "solutionTr": "Euler şeması: $y_{k+1} = y_k + 0.1(2y_k - t_k)$, $t_k = 0.1k$. $k=0$: $y_1 = 1 + 0.1(2(1)-0) = 1.2000$; $k=1$: $y_2 = 1.2000 + 0.1(2(1.2000)-0.1) = 1.4300$; $k=2$: $y_3 = 1.4300 + 0.1(2(1.4300)-0.2) = 1.6960$; $k=3$: $y_4 = 1.6960 + 0.1(2(1.6960)-0.3) = 2.0052$.",
              "points": 9,
              "source": {
                "file": "11_Numerical_Differentiation_2025.pdf",
                "location": "Sayfa 42–46"
              }
            },
            {
              "label": "b",
              "question": "Evaluate the exact solution $y(t_k)$ at $t = 0.1, 0.2, 0.3, 0.4$ (rounded to 4 decimal places).",
              "answer": "$y(0.1)=1.2161, \\; y(0.2)=1.4689, \\; y(0.3)=1.7666, \\; y(0.4)=2.1192$",
              "solutionTr": "$y(t) = 0.75e^{2t} + 0.5t + 0.25$ formülünden Python ile: $y(0.1)=1.2161$, $y(0.2)=1.4689$, $y(0.3)=1.7666$, $y(0.4)=2.1192$.",
              "points": 5,
              "source": {
                "file": "11_Numerical_Differentiation_2025.pdf",
                "location": "Sayfa 47"
              }
            },
            {
              "label": "c",
              "question": "Compute the absolute errors $E_k = |y(t_k) - y_k|$ for $k = 1, 2, 3, 4$ and briefly state how the error behaves as $t$ increases.",
              "answer": "$E_1=0.0161, \\; E_2=0.0389, \\; E_3=0.0706, \\; E_4=0.1140$ (monotonically increasing)",
              "solutionTr": "Mutlak hatalar: $E_1=0.0161$, $E_2=0.0389$, $E_3=0.0706$, $E_4=0.1140$. Forward difference yerel kesme hatası $O(h)$ olduğundan her adımda hatalar birikerek $t$ büyüdükçe artar.",
              "points": 6,
              "source": {
                "file": "11_Numerical_Differentiation_2025.pdf",
                "location": "Sayfa 48"
              }
            }
          ],
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 42–48"
          },
          "isNew": false
        },
        {
          "id": "cse317-e4-q05",
          "type": "multipart",
          "topic": "Gershgorin Theorem & Power Method",
          "points": 20,
          "stem": "Part (a) uses $A = \\begin{bmatrix} 10 & 1 & -1 \\\\ 0 & 3 & 1 \\\\ 1 & -1 & -5 \\end{bmatrix}$. Parts (b)–(c) use $B = \\begin{bmatrix} 5 & 2 \\\\ 2 & 2 \\end{bmatrix}$.",
          "parts": [
            {
              "label": "a",
              "question": "Find the three Gershgorin disks of $A$ and determine how many eigenvalues lie in each disk.",
              "answer": "$R_1: |z-10| \\le 2$, $R_2: |z-3| \\le 1$, $R_3: |z+5| \\le 2$; each disk is disjoint and contains exactly 1 eigenvalue.",
              "solutionTr": "Satır yarıçapları: $R_1: |z-10| \\le |1|+|-1|=2$ (reel eksende $[8,12]$); $R_2: |z-3| \\le |0|+|1|=1$ ($[2,4]$); $R_3: |z+5| \\le |1|+|-1|=2$ ($[-7,-3]$). Üç disk ikişerli ayrık olduğundan Gershgorin teoremine göre her birinde tam olarak 1 özdeğer vardır.",
              "points": 6,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 22–25"
              }
            },
            {
              "label": "b",
              "question": "Perform 3 iterations of the **Power Method with normalized vectors** on $B = \\begin{bmatrix} 5 & 2 \\\\ 2 & 2 \\end{bmatrix}$ starting from $x_0 = [1,\\; 0]^T$ (round each step to 4 decimal places). State $\\lambda_1 \\approx \\rho_3$ and $v \\approx x_3$.",
              "answer": "$\\lambda_1 \\approx 5.9656, \\quad v \\approx [1.0000,\\; 0.4971]^T$",
              "solutionTr": "1. adım: $y_1 = [5.0000, 2.0000]^T$, $\\rho_1 = 5.0000$, $x_1 = [1.0000, 0.4000]^T$. 2. adım: $y_2 = [5.8000, 2.8000]^T$, $\\rho_2 = 5.8000$, $x_2 = [1.0000, 0.4828]^T$. 3. adım: $y_3 = [5.9656, 2.9656]^T$, $\\rho_3 = 5.9656$, $x_3 = [1.0000, 0.4971]^T$.",
              "points": 9,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 43–46"
              }
            },
            {
              "label": "c",
              "question": "Find the exact eigenvalues of $B$ and compute the relative error of the approximation $\\rho_3$ for the dominant eigenvalue (rounded to 4 decimal places).",
              "answer": "$\\lambda_1 = 6, \\; \\lambda_2 = 1$; relative error $= 0.0057$",
              "solutionTr": "$p_B(\\lambda) = (\\lambda-5)(\\lambda-2)-4 = \\lambda^2 - 7\\lambda + 6 = (\\lambda-6)(\\lambda-1)$. Dominant eigenvalue $\\lambda_1 = 6$. Relatif hata: $\\frac{|5.9656 - 6|}{6} = 0.0057$.",
              "points": 5,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 28, 30, 47"
              }
            }
          ],
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 22–47"
          },
          "isNew": false
        }
      ]
    },
    {
      "id": "cse317-e5",
      "number": 5,
      "title": "Practice Exam 5 — Jacobi vs GS, High-Order Diff, Newton-Cotes & Eigenvalues",
      "totalPoints": 100,
      "questions": [
        {
          "id": "cse317-e5-q01",
          "type": "multipart",
          "topic": "Jacobi vs Gauss-Seidel Comparison",
          "points": 20,
          "stem": "Consider the linear system $\\begin{cases} 5x + y - z = 5 \\\\ x + 6y + 2z = 17 \\\\ -x + y + 5z = 11 \\end{cases}$, whose exact solution is $x^* = [1,\\; 2,\\; 2]^T$.",
          "parts": [
            {
              "label": "a",
              "question": "Show that the coefficient matrix is strictly diagonally dominant (guaranteeing convergence of both Jacobi and Gauss-Seidel for any $x^{(0)}$), and write both iteration schemes.",
              "answer": "$|5|>|1|+|-1|=2$, $|6|>|1|+|2|=3$, $|5|>|-1|+|1|=2$. Schemes use $x=(5-y+z)/5$, $y=(17-x-2z)/6$, $z=(11+x-y)/5$.",
              "solutionTr": "Her satırda köşegen elemanın mutlak değeri diğer elemanların mutlak değerleri toplamından büyüktür: $5>2$, $6>3$, $5>2$. Dolayısıyla her iki yöntem her $x^{(0)}$ için tek çözüme yakınsar. Jacobi tüm sağ taraf değerlerini $k$. adımdan alır; Gauss-Seidel ise güncellenmiş $x^{(k+1)}$ ve $y^{(k+1)}$ değerlerini hemen kullanır.",
              "points": 6,
              "source": {
                "file": "05_Permutation_Iterative_2026.pdf",
                "location": "Sayfa 58, 66, 80–81"
              }
            },
            {
              "label": "b",
              "question": "Perform 2 iterations of the **Jacobi method** starting from $x^{(0)} = [0,\\; 0,\\; 0]^T$, rounding every intermediate component to 3 decimal places.",
              "answer": "$x^{(1)} = [1.000,\\; 2.833,\\; 2.200]^T$, $\\; x^{(2)} = [0.873,\\; 1.933,\\; 1.833]^T$",
              "solutionTr": "1. adım: $x^{(1)}=5/5=1.000$, $y^{(1)}=17/6=2.833$, $z^{(1)}=11/5=2.200$. 2. adım: $x^{(2)}=(5-2.833+2.200)/5=0.873$, $y^{(2)}=(17-1.000-2(2.200))/6=1.933$, $z^{(2)}=(11+1.000-2.833)/5=1.833$.",
              "points": 7,
              "source": {
                "file": "05_Permutation_Iterative_2026.pdf",
                "location": "Sayfa 43–44, 80"
              }
            },
            {
              "label": "c",
              "question": "Perform 2 iterations of the **Gauss-Seidel method** starting from $x^{(0)} = [0,\\; 0,\\; 0]^T$ (3 decimal places) and compare the sum of absolute errors $\\sum |x_i^* - x_i^{(2)}|$ of Jacobi and Gauss-Seidel.",
              "answer": "GS: $x^{(2)} = [0.840,\\; 2.071,\\; 1.954]^T$; Errors: Jacobi $= 0.361$, GS $= 0.277$",
              "solutionTr": "Gauss-Seidel 1. adım: $x^{(1)}=1.000$, $y^{(1)}=2.667$, $z^{(1)}=1.867$. 2. adım: $x^{(2)}=0.840$, $y^{(2)}=2.071$, $z^{(2)}=1.954$. Toplam mutlak hata: Jacobi $= 0.361$, Gauss-Seidel $= 0.277$. Bu sistemde Gauss-Seidel belirgin biçimde daha hızlı yakınsar.",
              "points": 7,
              "source": {
                "file": "05_Permutation_Iterative_2026.pdf",
                "location": "Sayfa 63–67, 81"
              }
            }
          ],
          "source": {
            "file": "05_Permutation_Iterative_2026.pdf",
            "location": "Sayfa 43–81"
          },
          "isNew": false
        },
        {
          "id": "cse317-e5-q02",
          "type": "multipart",
          "topic": "High-Order & Non-Central Differentiation",
          "points": 20,
          "stem": "Consider the function $f(x) = \\ln x$ at $x = 2$ with step size $h = 0.1$ (exact value $f'(2) = 0.5$).",
          "parts": [
            {
              "label": "a",
              "question": "Approximate $f'(2)$ using the $O(h^4)$ central difference formula $\\frac{-f(x+2h)+8f(x+h)-8f(x-h)+f(x-2h)}{12h}$ (rounded to 6 decimal places).",
              "answer": "$f'(2) \\approx 0.499997$",
              "solutionTr": "$\\frac{-\\ln(2.2) + 8\\ln(2.1) - 8\\ln(1.9) + \\ln(1.8)}{1.2} = 0.499997$.",
              "points": 8,
              "source": {
                "file": "11_Numerical_Differentiation_2025.pdf",
                "location": "Sayfa 22, 26–28"
              }
            },
            {
              "label": "b",
              "question": "Approximate $f'(2)$ using the non-central 3-point formula $\\frac{1}{h}\\left(-\\frac{3}{2}f(x_0)+2f(x_0+h)-\\frac{1}{2}f(x_0+2h)\\right)$ (rounded to 6 decimal places).",
              "answer": "$f'(2) \\approx 0.499252$",
              "solutionTr": "$\\frac{1}{0.1}\\left(-1.5\\ln(2) + 2\\ln(2.1) - 0.5\\ln(2.2)\\right) = 0.499252$.",
              "points": 6,
              "source": {
                "file": "11_Numerical_Differentiation_2025.pdf",
                "location": "Sayfa 34"
              }
            },
            {
              "label": "c",
              "question": "Compute the absolute errors of both approximations against $f'(2) = 0.5$ (rounded to 6 decimal places) and explain why part (a) is more accurate.",
              "answer": "$E_{c4} = 0.000003, \\quad E_{nc3} = 0.000748$",
              "solutionTr": "$O(h^4)$ central formülün hatası $0.000003$, $O(h^2)$ non-central 3-point formülün hatası $0.000748$ bulunur. Küçük $h=0.1$ için $h^4 = 10^{-4}$, $h^2 = 10^{-2}$'den çok daha küçük olduğu için 4. mertebe formül çok daha hassastır.",
              "points": 6,
              "source": {
                "file": "11_Numerical_Differentiation_2025.pdf",
                "location": "Sayfa 28, 34"
              }
            }
          ],
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 22–34"
          },
          "isNew": false
        },
        {
          "id": "cse317-e5-q03",
          "type": "multipart",
          "topic": "Closed & Open Newton-Cotes Integration",
          "points": 20,
          "stem": "Consider the definite integral $I = \\int_0^3 \\cos\\left(\\frac{\\pi x}{6}\\right)\\,dx$, whose exact value is $I = \\frac{6}{\\pi}$.",
          "parts": [
            {
              "label": "a",
              "question": "Approximate $I$ using **Simpson's Three-Eighths Rule** (closed Newton-Cotes, $M = 3$), rounded to 5 decimal places.",
              "answer": "$Q_{3/8} = 1.91178$",
              "solutionTr": "$h = (3-0)/3 = 1$, düğümler $x_0=0, x_1=1, x_2=2, x_3=3$. $\\frac{3(1)}{8}[\\cos 0 + 3\\cos(\\pi/6) + 3\\cos(\\pi/3) + \\cos(\\pi/2)] = 1.91178$.",
              "points": 7,
              "source": {
                "file": "12_Numerical_Integration_2025.pdf",
                "location": "Sayfa 31, 36"
              }
            },
            {
              "label": "b",
              "question": "Approximate $I$ using the **Open Newton-Cotes formula for $M = 1$**, $Q = \\frac{3h}{2}(f_0 + f_1)$ with $h = \\frac{b-a}{3}$, rounded to 5 decimal places.",
              "answer": "$Q_{\\text{open},1} = 2.04904$",
              "solutionTr": "Açık formülde uç noktalar $a=x_{-1}=0$ ve $b=x_2=3$ dışarıda bırakılır; $h=1$, iç düğümler $x_0=1, x_1=2$. $\\frac{3(1)}{2}[\\cos(\\pi/6) + \\cos(\\pi/3)] = 2.04904$.",
              "points": 7,
              "source": {
                "file": "12_Numerical_Integration_2025.pdf",
                "location": "Sayfa 32, 37"
              }
            },
            {
              "label": "c",
              "question": "Compute the absolute errors of both rules against $I = \\frac{6}{\\pi}$ (rounded to 5 decimal places) and state the defining difference between closed and open Newton-Cotes formulas.",
              "answer": "$I = 1.90986$; $E_{3/8} = 0.00192$, $E_{\\text{open},1} = 0.13918$",
              "solutionTr": "Tam değer $I = 6/\\pi \\approx 1.90986$. Simpson's 3/8 hatası $0.00192$, open $M=1$ hatası $0.13918$ bulunur. Closed formüller uç noktalar $f(a)$ ve $f(b)$ değerlerini kullanır; open formüller ise uç noktaları kullanmaz.",
              "points": 6,
              "source": {
                "file": "12_Numerical_Integration_2025.pdf",
                "location": "Sayfa 18, 39"
              }
            }
          ],
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 18, 31–39"
          },
          "isNew": false
        },
        {
          "id": "cse317-e5-q04",
          "type": "multipart",
          "topic": "Power Method with Inner Product",
          "points": 20,
          "stem": "Consider the real symmetric matrix $A = \\begin{bmatrix} 6 & 2 \\\\ 2 & 3 \\end{bmatrix}$.",
          "parts": [
            {
              "label": "a",
              "question": "Find the eigenvalues of $A$ from its characteristic polynomial $p_A(\\lambda) = \\det(\\lambda I - A)$ and verify that $A$ has a unique dominant eigenvalue.",
              "answer": "$\\lambda_1 = 7, \\; \\lambda_2 = 2$; since $|7| > |2|$, $\\lambda_1 = 7$ is the unique dominant eigenvalue.",
              "solutionTr": "$p_A(\\lambda) = (\\lambda-6)(\\lambda-3) - 4 = \\lambda^2 - 9\\lambda + 14 = (\\lambda-7)(\\lambda-2) = 0$. Özdeğerler $\\lambda_1 = 7$ ve $\\lambda_2 = 2$'dir. $|7| > |2|$ kesin eşitsizliği sağlandığından $\\lambda_1=7$ dominant eigenvalue'dur ve farklı özdeğerlere ait 2 lineer bağımsız eigenvector mevcuttur.",
              "points": 5,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 10, 28–31"
              }
            },
            {
              "label": "b",
              "question": "Perform 3 iterations of the **Power Method with inner product** (unit Euclidean norm $\\|x_k\\|_2 = 1$) starting from $x_0 = [1,\\; 0]^T$, rounding intermediate values to 4 decimal places. Compute $\\lambda_1 \\approx \\langle Ax_3, x_3 \\rangle$.",
              "answer": "$x_3 = [0.8996,\\; 0.4368]^T$, $\\; \\lambda_1 \\approx 6.9998$",
              "solutionTr": "1. adım: $y_1 = [6.0000, 2.0000]^T$, $\\|y_1\\| = 6.3246$, $x_1 = [0.9487, 0.3162]^T$. 2. adım: $y_2 = [6.3246, 2.8460]^T$, $\\|y_2\\| = 6.9354$, $x_2 = [0.9119, 0.4104]^T$. 3. adım: $y_3 = [6.2922, 3.0550]^T$, $\\|y_3\\| = 6.9946$, $x_3 = [0.8996, 0.4368]^T$. $Ax_3 = [6.2712, 3.1096]^T \\implies \\langle Ax_3, x_3 \\rangle = 6.9998$.",
              "points": 10,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 36–41"
              }
            },
            {
              "label": "c",
              "question": "Compute the relative error of the eigenvalue estimate from part (b) compared to $\\lambda_1 = 7$ (rounded to 4 decimal places).",
              "answer": "$R = 0.0000$",
              "solutionTr": "$R = \\frac{|6.9998 - 7|}{7} = 0.0000$.",
              "points": 5,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 41"
              }
            }
          ],
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 28–41"
          },
          "isNew": false
        },
        {
          "id": "cse317-e5-q05-v2",
          "type": "multipart",
          "topic": "Shifted Inverse Power Method & Aitken Acceleration",
          "points": 20,
          "stem": "Consider the real symmetric matrix $A = \\begin{bmatrix} 5 & 2 \\\\ 2 & 5 \\end{bmatrix}$ with exact eigenvalues $\\lambda_1 = 7$ and $\\lambda_2 = 3$. We want to approximate the eigenvalue closest to $q = 8$.",
          "parts": [
            {
              "label": "a",
              "question": "Show that if $(\\mu, v)$ is an eigenpair of $A$ (with $\\mu \\ne q$), then $\\left(\\frac{1}{q - \\mu}, v\\right)$ is an eigenpair of $(qI - A)^{-1}$. Write the shifted matrix $qI - A$ for $q = 8$ and state the linear system solved at each iteration.",
              "answer": "$(qI - A)^{-1}v = \\frac{1}{q-\\mu}v$; $8I - A = \\begin{bmatrix} 3 & -2 \\\\ -2 & 3 \\end{bmatrix}$; system $(8I - A)y = x_k$",
              "solutionTr": "$Av = \\mu v \\implies (qI - A)v = (q - \\mu)v$. $q \\ne \\mu$ ise sol taraftan $(qI - A)^{-1}$ ile çarpılıp $(q - \\mu)$'a bölündüğünde $(qI - A)^{-1}v = \\frac{1}{q - \\mu}v$ bulunur. $q = 8$ için $8I - A = \\begin{bmatrix} 3 & -2 \\\\ -2 & 3 \\end{bmatrix}$ olur ve $A^{-1}$'i açıkça almak yerine her adımda $(8I - A)y = x_k$ sistemi çözülür.",
              "points": 4,
              "source": {
                "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 4, 9, 12"
              }
            },
            {
              "label": "b",
              "question": "Perform 3 iterations of the **Shifted Inverse Power Method with normalized vectors** starting from $x_0 = [1,\\; 0]^T$ to obtain the estimates $\\mu_1, \\mu_2, \\mu_3$ via $\\mu_k = q - 1/\\rho_k$ (show exact fractions and values rounded to 4 decimal places).",
              "answer": "$\\mu_1 = 19/3 \\approx 6.3333$, $\\; \\mu_2 = 89/13 \\approx 6.8462$, $\\; \\mu_3 = 439/63 \\approx 6.9683$",
              "solutionTr": "$(8I - A)^{-1} = \\frac{1}{5}\\begin{bmatrix} 3 & 2 \\\\ 2 & 3 \\end{bmatrix}$ (determinant $5$). **1. adım:** $y_1 = [3/5, 2/5]^T = [0.6000, 0.4000]^T$, $\\rho_1 = 3/5 = 0.6000$, $x_1 = [1, 2/3]^T \\approx [1.0000, 0.6667]^T$, $\\mu_1 = 8 - 5/3 = 19/3 \\approx 6.3333$. **2. adım:** $y_2 = [13/15, 4/5]^T \\approx [0.8667, 0.8000]^T$, $\\rho_2 = 13/15 \\approx 0.8667$, $x_2 = [1, 12/13]^T \\approx [1.0000, 0.9231]^T$, $\\mu_2 = 8 - 15/13 = 89/13 \\approx 6.8462$. **3. adım:** $y_3 = [63/65, 62/65]^T \\approx [0.9692, 0.9538]^T$, $\\rho_3 = 63/65 \\approx 0.9692$, $x_3 = [1, 62/63]^T \\approx [1.0000, 0.9841]^T$, $\\mu_3 = 8 - 65/63 = 439/63 \\approx 6.9683$.",
              "points": 10,
              "source": {
                "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 10–14"
              }
            },
            {
              "label": "c",
              "question": "Apply **Aitken's $\\Delta^2$ acceleration** to the exact sequence $(\\mu_1, \\mu_2, \\mu_3)$ to compute $s_1$ (round to 4 decimal places), and compare the absolute errors $|\\mu_3 - 7|$ and $|s_1 - 7|$.",
              "answer": "$s_1 = 1093/156 \\approx 7.0064$; $|s_1 - 7| = 0.0064 < |\\mu_3 - 7| = 0.0317$",
              "solutionTr": "Tam kesirlerle $s_1 = \\frac{\\mu_1 \\mu_3 - \\mu_2^2}{\\mu_3 - 2\\mu_2 + \\mu_1} = \\frac{(19/3)(439/63) - (89/13)^2}{439/63 - 2(89/13) + 19/3} = \\frac{1093}{156} \\approx 7.0064$ elde edilir. (4 ondalıklı $\\mu_k$ değerleri doğrudan girilirse $7.006448 \\approx 7.0064$ çıkar.) Mutlak hatalar: $|\\mu_3 - 7| = 2/63 \\approx 0.0317$ iken $|s_1 - 7| = 1/156 \\approx 0.0064$ olur; Aitken hızlandırması hatayı yaklaşık 5 kat azaltmıştır.",
              "points": 6,
              "source": {
                "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 15–19"
              }
            }
          ],
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 4, 9–19"
          },
          "isNew": true
        }
      ]
    }
  ],
  "cheatSheet": []
};
