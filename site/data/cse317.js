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
      ],
      "period": "midterm"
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
      ],
      "period": "midterm"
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
      ],
      "period": "midterm"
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
      ],
      "period": "midterm"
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
      ],
      "period": "midterm"
    },
    {
      "id": "cse317-sum-06",
      "file": "Sunumlar/07_Interpolation_Approximation_2026.pdf",
      "title": "07 — Polynomial Interpolation",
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
          "textTr": "Newton polinomunda ek bir veri noktası geldiğinde önceki divided differences sütunlarını baştan hesaplamaya gerek kalmaz; yalnızca yeni bir diyagonal eklenir.",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 30–31"
          },
          "isNew": false
        }
      ],
      "period": "midterm"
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
      ],
      "period": "midterm"
    },
    {
      "id": "cse317-sum-15",
      "file": "Sunumlar/07_Interpolation_Approximation_2026.pdf",
      "title": "9. hafta · Least Squares Approximation",
      "isNew": true,
      "topics": [
        {
          "text": "Curve fitting için hata ölçüsü ve kareler toplamının en aza indirilmesi",
          "range": "Sayfa 56–60",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 56–60"
          },
          "isNew": true
        },
        {
          "text": "Linear least squares için normal equations ve doğru uydurma örneği",
          "range": "Sayfa 61–66",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 61–66"
          },
          "isNew": true
        },
        {
          "text": "Polynomial least squares ve beş noktaya parabol uydurma",
          "range": "Sayfa 67–72",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 67–72"
          },
          "isNew": true
        }
      ],
      "definitions": [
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
            "location": "Sayfa 60–62, 68"
          },
          "isNew": false
        }
      ],
      "formulas": [
        {
          "expr": "$$A S_{xx}+B S_x=S_{xy},\\qquad A S_x+NB=S_y$$",
          "noteTr": "Doğru için $S(A,B)$ fonksiyonunun iki kısmi türevini sıfıra eşitle. İlk denklem eğim, ikinci denklem sabit terim için alınan türevden gelir.",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 60–62"
          },
          "isNew": true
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
          "expr": "$$\\sum_{k=1}^N x_k^j\\big(y_k-P_n(x_k)\\big)=0,\\qquad j=0,\\ldots,n$$",
          "noteTr": "$P_n(x)=a_nx^n+\\cdots+a_1x+a_0$ ve $n<N$ için her katsayıya göre ayrı bir kısmi türev al. Örneğin $j=0,1,2$ parabol için üç normal equation verir.",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 67–71"
          },
          "isNew": true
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
          "textTr": "Kareler toplamı $\\sum (y_k-Ax_k-B)^2$ katsayılara göre türevlenebilir. Mutlak değer toplamında kritik noktaları türevle bulmak daha zordur.",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 56, 58, 60"
          },
          "isNew": false
        },
        {
          "textTr": "Doğrusal örnekte $N=5$, $S_x=7.50$, $S_y=33.33$, $S_{xx}=11.875$ ve $S_{xy}=52.09$. Bu toplamlarla $y=3.3520x+1.6380$ bulunur.",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 63–65"
          },
          "isNew": true
        },
        {
          "textTr": "**Tablo ile çözüm arasındaki fark** — s. 69’daki beş satırla s. 71’deki sistemi ara yuvarlama yapmadan çözünce $P_2(x)\\approx0.8437x^2+0.8642x+1.0051$ çıkar. Slaytta ise $0.8432x^2+0.8647x+1.0051$ yazıyor. Denemede verilen tabloyu kullan.",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 69–71"
          },
          "isNew": true
        },
        {
          "textTr": "$P_n$ için $a_0$ ile $a_n$ arasında $n+1$ katsayı vardır. S. 68 metninde $n$ yazsa da listelenen türevler $n+1$ denklem verir. Parabolde $1,x,x^2$ ile ağırlıklandırılan üç denklem kurulur.",
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 67–71"
          },
          "isNew": true
        }
      ],
      "period": "final"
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
          "textTr": "$f \\in C[a,b]$ ve $s$, $f(a)$ ile $f(b)$ arasındaysa $f(c)=s$ sağlayan en az bir $c \\in [a,b]$ vardır. $f(a)f(b)<0$ ise $[a,b]$ içinde en az bir kök bulunur; ayrıca $f$ kesin artan/azalansa kök tektir. Örneğin $(a,b)$ üzerinde türev varsa ve hep pozitifse $f$ kesin artandır.",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 7–8"
          },
          "isNew": false
        },
        {
          "termEn": "Mean Value Theorem (MVT)",
          "textTr": "$f$ kapalı aralıkta sürekli ve iç noktalarında türevlenebilirse bir $c$ noktasında $f'(c)=(f(b)-f(a))/(b-a)$ olur. IVT fonksiyon değerlerini, MVT ise eğimleri ilişkilendirir.",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 7"
          },
          "isNew": true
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
          "textTr": "$f(p)=f'(p)=\\dots=f^{(M-1)}(p)=0$ ve $f^{(M)}(p) \\ne 0$ ise $p$ kökü $M$. mertebeden köktür ($M=1$: simple root, $M=2$: double root). Eşdeğer çarpan biçimi $f(x)=(x-p)^M h(x)$ olup $h$ süreklidir ve $h(p)\\ne0$ olur.",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 35–36"
          },
          "isNew": false
        },
        {
          "termEn": "Order of Convergence ($R$)",
          "textTr": "$E_n = p - p_n$ olmak üzere $\\lim_{n\\to\\infty} \\frac{|E_{n+1}|}{|E_n|^R} = A$ ($A>0$, $R>0$) ise $R$ yakınsaklık mertebesi, $A$ asymptotic error constant'tır ($R=1$: linear, $R=2$: quadratic, $R=3$: cubic).",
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
            "location": "Sayfa 60, 62"
          },
          "isNew": false
        },
        {
          "termEn": "Fixed Point Theorem",
          "textTr": "Sürekli $g$ için her $x\\in[a,b]$ noktasında $a<g(x)<b$ ise bir sabit nokta vardır. Ayrıca $(a,b)$ üzerinde $g'$ varsa ve sabit bir $0<k<1$ için $|g'(x)|<k<1$ koşulu sağlanıyorsa sabit nokta tektir.",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 61–62"
          },
          "isNew": true
        }
      ],
      "formulas": [
        {
          "expr": "$$p_j=\\frac{a_j+b_j}{2},\\qquad |p-p_j|\\le \\frac{b-a}{2^j}\\quad(j=1,2,\\ldots)$$",
          "noteTr": "S. 17–19 ilk orta noktayı $p_1$ olarak adlandırır. Her yarılamada hata sınırı yarıya iner. S. 24–26’daki $(b-a)/2^{n+1}$ ifadesini kullanırken aynı orta nokta için $n=j-1$ al. $[1,2]$ ve $10^{-3}$ için $n=9$ onuncu orta noktaya karşılık gelir.",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 17–19, 24–26"
          },
          "isNew": false
        },
        {
          "expr": "$$p_{k+1} = p_k - \\frac{f(p_k)}{f'(p_k)}$$",
          "noteTr": "Newton-Raphson iterasyonu. (Slayt 28'de işaret hatasıyla $+$ yazılmıştır; doğru formül slayt 32, 43, 52'de $-$ ile verilmiştir.)",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 28–29, 32, 43, 52"
          },
          "isNew": false
        },
        {
          "expr": "$$\\lim_{n\\to\\infty} \\frac{|E_{n+1}|}{|E_n|^2} = \\frac{|f''(p)|}{2|f'(p)|} \\text{ (simple)}, \\qquad \\lim_{n\\to\\infty} \\frac{|E_{n+1}|}{|E_n|} = \\frac{M-1}{M} \\text{ (order } M\\text{)}$$",
          "noteTr": "Newton-Raphson için basit kökte $f''(p)\\ne0$ ise mertebe 2’dir. $f''(p)=0$ ise ilk limit sıfırdır ve bu limitten tam olarak $R=2$ sonucu çıkmaz. $M>1$ için yakınsama doğrusaldır.",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 39–41"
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
          "textTr": "Basit kökün yeterince yakınında Newton yakınsar. S. 31’deki pratik testte aralıkta bir kök bulunduğunu ve $f',f''$ türevlerinin sıfır olmadığını da kontrol et.",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 29, 31"
          },
          "isNew": true
        },
        {
          "textTr": "Newton-Raphson pratik yeterli koşulu (aralıkta bir kök varsa): $f \\in C^2[a,b]$, $f'(x) \\ne 0$ ve $f''(x) \\ne 0$ ise $f(p_0)f''(p_0) > 0$ seçilen $p_0$ için yakınsar (gerekli değil, sadece yeterli koşuldur).",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 31"
          },
          "isNew": false
        },
        {
          "textTr": "Newton-Raphson bir başlangıç değeri ve türev kullanır. Secant iki değerle başlar ve türeve gerek duymaz. Basit kökte sunumun verdiği Secant mertebesi $R\\approx1.618$ olur.",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 28, 51–55"
          },
          "isNew": false
        },
        {
          "textTr": "Fixed Point'te iyi $g(x)$ seçimi: $g([a,b]) \\subset (a,b)$ ve sabit nokta civarında $|g'(x)|$ olabildiğince küçük olmalıdır ($g_5$ yani Newton biçimi en hızlı yakınsayandır).",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 61, 64–71"
          },
          "isNew": false
        },
        {
          "textTr": "**Bisection** adımında $f(p_j)=0$ ise dur. Aksi halde işaret değişiminin kaldığı yarıyı seç. $\\sqrt{x}-\\cos x$ için $[0,1]$ aralığında ilk üç orta nokta $0.5,0.75,0.625$ olur.",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 14–23"
          },
          "isNew": true
        },
        {
          "textTr": "$g_3(x)=\\sqrt{10-x^3}/2$ için $g_3(2)=1/\\sqrt{2}<1$. Üstelik $|g_3'(x)|=3x^2/(4\\sqrt{10-x^3})$ değeri $x=2$ noktasında $3/\\sqrt2>1$ olur. S. 68’deki türev sınırı hatalıdır. Tabloda yakınsama gözlenmesi, teorem koşullarının tüm aralıkta sağlandığını göstermez.",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 64–69"
          },
          "isNew": true
        },
        {
          "textTr": "**Kök kontrolü** — S. 49’da basılı $f(x)=x^3-5x^2+5x+9$ için $f(-1)=-2$ ve $f(3)=6$. Bu iki nokta kök olmadığı için burada kök katı belirlenemez.",
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 35–36, 49"
          },
          "isNew": true
        }
      ],
      "period": "final"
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
          "text": "Central difference için $O(h^2)$ ve $O(h^4)$ formülleri (1.–4. türev), Taylor ile türetme ve hata karşılaştırması",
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
          "textTr": "$x$ etrafında simetrik düğümler ($x \\pm h$, $x \\pm 2h$, $x\\pm3h$) kullanarak tek/çift Taylor terimlerini sadeleştirip daha yüksek ($O(h^2)$ veya $O(h^4)$) doğruluk sağlayan türev yaklaşımıdır. Birinci türevde $O(h^2)$ için $f\\in C^3$, $O(h^4)$ için $f\\in C^5$ yeterlidir.",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 8–10, 14, 19, 22–23"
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
          "expr": "$$D_+ = \\frac{f(x+h)-f(x)}{h},\\quad D_-=\\frac{f(x)-f(x-h)}{h},\\quad D_0=\\frac{D_++D_-}{2}$$",
          "noteTr": "$h>0$ için ileri ve geri farklar birinci mertebedendir. Ortalama alındığında simetrik düğümlerde birinci mertebe hata terimleri birbirini götürür.",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 4–8"
          },
          "isNew": true
        },
        {
          "expr": "$$f'(x) = \\frac{f(x+h)-f(x-h)}{2h} +O(h^2), \\qquad f''(x) = \\frac{f(x+h)-2f(x)+f(x-h)}{h^2} +O(h^2)$$",
          "noteTr": "$O(h^2)$ central difference formülleri (3. ve 4. türevler slayt 19'da verilmiştir).",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 8, 19–21"
          },
          "isNew": false
        },
        {
          "expr": "$$f'(x) = \\frac{-f(x+2h)+8f(x+h)-8f(x-h)+f(x-2h)}{12h} +O(h^4)$$",
          "noteTr": "$O(h^4)$ birinci türev central difference formülü; $f''$ için $(-f(x+2h)+16f(x+h)-30f(x)+16f(x-h)-f(x-2h))/(12h^2)$.",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 14–18, 22, 24–25"
          },
          "isNew": false
        },
        {
          "expr": "$$f^{(3)}(x)\\approx\\frac{f_2-2f_1+2f_{-1}-f_{-2}}{2h^3},\\quad f^{(4)}(x)\\approx\\frac{f_2-4f_1+6f_0-4f_{-1}+f_{-2}}{h^4}$$",
          "noteTr": "$f_j=f(x+jh)$ ile üçüncü ve dördüncü türev için $O(h^2)$ central difference formülleri.",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 19"
          },
          "isNew": true
        },
        {
          "expr": "$$f^{(3)}(x)\\approx\\frac{-f_3+8f_2-13f_1+13f_{-1}-8f_{-2}+f_{-3}}{8h^3}$$",
          "noteTr": "$O(h^4)$ yaklaşımında $f_j=f(x+jh)$. Karşılıklı katsayıların işaretleri terstir.",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 23"
          },
          "isNew": true
        },
        {
          "expr": "$$f^{(4)}(x)\\approx\\frac{-f_3+12f_2-39f_1+56f_0-39f_{-1}+12f_{-2}-f_{-3}}{6h^4}$$",
          "noteTr": "Dördüncü türev için $O(h^4)$ formülünde yedi nokta kullanılır ve katsayılar simetriktir.",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 23"
          },
          "isNew": true
        },
        {
          "expr": "$$f'(x_0)=\\frac{-3f(x_0)+4f(x_0+h)-f(x_0+2h)}{2h}+O(h^2)$$",
          "noteTr": "S. 34’teki uç nokta formülünde hata mertebesi $O(h^2)$. S. 31–33’teki üç düğümün ağırlıklarıyla Taylor açılımında üçüncü türev katsayısı $(-4+8)/(2\\cdot 6)=1/3$ olur. Gerçek değer eksi yaklaşım için baş terim $h^2 f^{(3)}(x_0)/3$ olup s. 34’teki $1/6$ ile uyuşmaz.",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 9–10, 31–34"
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
          "textTr": "Sunumdaki yuvarlanmış değerlerle aynı adım büyüklüğü ($h=0.01$) için $f(x)=\\cos x$, $x=0.8$ noktasında $O(h^2)$ central hatası $1.1941\\times 10^{-5}$ iken $O(h^4)$ (veya Richardson $\\frac{4D_0(h)-D_0(2h)}{3}$) hatası $1.7\\times 10^{-8}$ mertebesine düşer.",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 27–28, 39"
          },
          "isNew": false
        },
        {
          "textTr": "Uç noktada $x_0,x_0+h,x_0+2h$ düğümleri için Lagrange polinomunu türet. $x_0$ noktasında baz türevleri sırasıyla $-3/(2h),2/h,-1/(2h)$ olur.",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 29–34"
          },
          "isNew": true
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
          "textTr": "Euler örneğinde $y'=3y+3t$, $h=0.1$ için $y_5=4.11724$. Tam çözüm $y(0.5)\\approx5.14225209$ verir. Yuvarlamadan hesaplanan fark $1.02501209$ olduğundan $E_5\\approx1.0250$. Önceden yuvarlanmış iki değeri çıkarmak son basamağı değiştirebilir.",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 44–48"
          },
          "isNew": false
        },
        {
          "textTr": "İkinci türevde $O(h^4)$ doğruluğa geçmek için $h$ ve $2h$ uzaklıktaki simetrik Taylor toplamlarını kullan. İlk toplamı 16 ile çarpıp ikincisini çıkarınca dördüncü türev terimleri yok olur.",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 22–25"
          },
          "isNew": true
        },
        {
          "textTr": "S. 39’da işaretlere dikkat et. $D_0(h)$ zaten negatiftir. Slayttaki yuvarlanmış sayılarla $[4(-0.717344150)-(-0.717308275)]/3\\approx-0.717356108$ bulunur.",
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 38–39"
          },
          "isNew": true
        }
      ],
      "period": "final"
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
          "text": "Quadrature tanımı, Midpoint, Trapezoidal ve Simpson kurallarının türetilmesi, Newton–Cotes tanımı ve örnek",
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
          "text": "Hata tahminleri, kapalı ($M=1,\\ldots,4$, Simpson 3/8 dahil) ve açık ($M=0,\\ldots,3$) Newton–Cotes formülleri, $\\int_0^{\\pi/4}\\sin x\\,dx$ karşılaştırması",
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
            "location": "Sayfa 18, 31–33"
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
          "expr": "$$\\int_0^1 e^{-x^2}\\,dx=\\sum_{n=0}^{\\infty}\\frac{(-1)^n}{(2n+1)n!}$$",
          "noteTr": "Taylor açılımını terim terim integre et. Hata, atlanan ilk terimin mutlak değeriyle sınırlıdır.",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 6–7"
          },
          "isNew": true
        },
        {
          "expr": "$$Q[f]=\\sum_{k=0}^{M}w_kf(x_k),\\qquad E[f]=\\int_a^b f(x)\\,dx-Q[f]$$",
          "noteTr": "Quadrature toplamındaki $w_k$ ağırlık, $x_k$ düğümdür. Newton–Cotes kuralları eşit aralıklı düğümler kullanır.",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 9–11, 18, 23"
          },
          "isNew": true
        },
        {
          "expr": "$$w_k=\\int_a^b L_k(x)\\,dx,\\qquad Q[f]=\\sum_{k=0}^M f(x_k)w_k$$",
          "noteTr": "Fonksiyonu düğümlerdeki Lagrange polinomu ile yaklaştır. Her baz polinomunu integre ettiğinde ilgili düğümün ağırlığını bulursun.",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 9–11"
          },
          "isNew": true
        },
        {
          "expr": "$$\\int_a^b f(x)\\,dx = 2h f(a+h) + \\frac{h^3}{3}f''(c), \\quad \\int_a^b f(x)\\,dx = \\frac{h}{2}(f_0+f_1) - \\frac{h^3}{12}f''(c), \\quad \\int_a^b f(x)\\,dx = \\frac{h}{3}(f_0+4f_1+f_2) - \\frac{h^5}{90}f^{(4)}(c)$$",
          "noteTr": "Temel Midpoint ($M=0$ açık, $h=(b-a)/2$), Trapezoidal ($M=1$ kapalı, $h=b-a$) ve Simpson's ($M=2$ kapalı, $h=(b-a)/2$) kuralları ve hata terimleri.",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 14, 16, 18, 28–32"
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
          "expr": "$$Q_4=\\frac{2h}{45}(7f_0+32f_1+12f_2+32f_3+7f_4),\\quad E_4=-\\frac{8h^7}{945}f^{(6)}(c)$$",
          "noteTr": "Closed Newton–Cotes için $M=4$ olduğunda iki uç dahil beş düğüm vardır ve $h=(b-a)/4$ alınır.",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 31, 36"
          },
          "isNew": true
        },
        {
          "expr": "$$Q_1=\\frac{3h}{2}(f_0+f_1),\\quad Q_2=\\frac{4h}{3}(2f_0-f_1+2f_2),\\quad Q_3=\\frac{5h}{24}(11f_0+f_1+f_2+11f_3)$$",
          "noteTr": "Open Newton–Cotes için $h=(b-a)/(M+2)$ ve $f_j=f(a+(j+1)h)$. $M=0$ durumu Midpoint kuralıdır.",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 32–33, 37–38"
          },
          "isNew": true
        },
        {
          "expr": "$$E_1=\\frac{3h^3}{4}f''(c_1),\\quad E_2=\\frac{14h^5}{45}f^{(4)}(c_2),\\quad E_3=\\frac{95h^5}{144}f^{(4)}(c_3)$$",
          "noteTr": "Open Newton–Cotes kurallarında $E_M=I-Q_M$. İndis $M$ arttıkça $h=(b-a)/(M+2)$ değişir. S. 32’de $M=1$ için işaret hatası var. $[0,3h]$ üzerinde $x^2$ için $I=9h^3$, $Q_1=15h^3/2$ ve $f''=2$ olduğundan katsayı $+3h^3/4$ çıkar.",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 23, 25–26, 32–33"
          },
          "isNew": true
        },
        {
          "expr": "$$M(f,h) = h\\sum_{k=0}^{N-1} f\\!\\left(x_k + \\frac{h}{2}\\right),\\qquad T(f,h) = \\frac h2\\left[f(a)+f(b)+2\\sum_{k=1}^{N-1}f(x_k)\\right]$$",
          "noteTr": "Composite Midpoint ve Composite Trapezoidal için $h=(b-a)/N$. Trapezoidal hata $-(b-a)h^2 f''(c)/12$ olur. Midpoint katsayısı için aşağıdaki genişlik notuna bak.",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 42–45"
          },
          "isNew": false
        },
        {
          "expr": "$$\\int_a^b f(x)\\,dx = \\frac{h}{3}\\!\\left[f(a)+f(b)+2\\sum_{k=1}^{N-1} f(x_{2k}) + 4\\sum_{k=1}^{N} f(x_{2k-1})\\right] - \\frac{b-a}{180}h^4 f^{(4)}(c)$$",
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
          "textTr": "Alternating series hata testi ile $\\int_0^1 e^{-x^2}dx$ integralinde $|E| \\le 0.001$ için $\\frac{1}{(2n+1)n!} \\le 0.001$ koşulunu sağlayan $n=5$ seçilir ($11\\cdot 5!=1320>1000$).",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 6–7"
          },
          "isNew": false
        },
        {
          "textTr": "Degree of precision, Midpoint ve Trapezoidal için 1, Simpson için 3’tür. Bu yüzden Simpson kuralı $\\int_0^2 (3x^2+2x)\\,dx$ için tam sonuç olan 12’yi verir.",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 22, 24–27"
          },
          "isNew": false
        },
        {
          "textTr": "Tek aralıkta Midpoint için $h=(b-a)/2$, Trapezoidal için $h=b-a$ kullanılır. Hata terimleri sırasıyla $h^3 f''(c)/3$ ve $-h^3 f''(c)/12$ olur. Simpson için $h=(b-a)/2$ ve hata $-h^5 f^{(4)}(c)/90$ olur.",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 28–30"
          },
          "isNew": true
        },
        {
          "textTr": "Composite Simpson için alt aralık sayısı çifttir. S. 46’daki $2N$ toplam alt aralık sayısını gösterir. S. 56’daki sonuç tablosunda 8 alt aralıkla $\\int_0^4 2/(x^2+4)\\,dx$ için 1.1071 bulunur. S. 49’da aynı sayı $N$ ile gösterilir. S. 55’te sekiz alt aralık için $h=1/2$ olduğundan basılı $1/3$ çarpanı yerine $h/3=1/6$ kullanılmalı.",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 46–49, 54–56"
          },
          "isNew": false
        },
        {
          "textTr": "Composite Midpoint örneğinde iki alt aralık için $2(2/5+2/13)=72/65\\approx1.1077$. S. 50 ve 56’da basılan 1.0770 bu işlemle uyuşmuyor.",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 50, 56"
          },
          "isNew": true
        },
        {
          "textTr": "**Composite Midpoint** için s. 42’deki tam panel genişliği $h=(b-a)/N$. S. 28’deki yarı genişlik her panelde $h/2$ olur. Tek panel hata katsayısı $(h/2)^3/3=h^3/24$ olduğundan toplam katsayı $(b-a)h^2/24$ çıkar. S. 43’te yazan $1/6$ bu genişlikle uyuşmuyor.",
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 28, 42–43"
          },
          "isNew": true
        }
      ],
      "period": "final"
    },
    {
      "id": "cse317-sum-11",
      "file": "Sunumlar/13_Eigenvalue_Problem_2025.pdf",
      "title": "13 — Romberg Integration, Eigenvalues, Gershgorin & Power Methods",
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
          "text": "Inverse Power Method (mutlak değeri en küçük özdeğer) ve Inverse Power Method with shifting ($q$ değerine en yakın özdeğer)",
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
          "expr": "$$Ay = x_k \\implies \\lambda_n \\approx \\frac{1}{\\rho_{k+1}}$$",
          "noteTr": "Inverse Power Method için $A$ terslenebilir olmalı ve $n$ bağımsız özvektör bulunmalıdır. $0<|\\lambda_n|<|\\lambda_{n-1}|$ ise $1/|\\lambda_n|>1/|\\lambda_{n-1}|$ olur. S. 52’de tersler için sıralamaya dikkat et. Başlangıç vektörünün hedef özvektör doğrultusundaki katsayısı sıfır olmamalıdır.",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 50–54, 56–59"
          },
          "isNew": false
        }
      ],
      "highlights": [
        {
          "textTr": "Slayt notu: Sayfa 8'deki $R_{3,3}$ formülünde $R_{2,2}$ yerine $R_{3,1}$ yazım hatası vardır (sayısal değer $1.0667$ doğru kullanılmıştır); Sayfa 47'deki relative error mutlak değer nedeniyle $+0.0972$ olmalıdır.",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 8, 47"
          },
          "isNew": false
        },
        {
          "textTr": "Power Method önkoşulları: (1) tek bir dominant eigenvalue ($|\\lambda_1|>|\\lambda_2|$), (2) $n$ adet linearly independent eigenvector (diagonalizability). Örneğin $\\lambda_1=5, \\lambda_2=-5$ olduğunda dominant eigenvalue yoktur!",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 30–31"
          },
          "isNew": false
        },
        {
          "textTr": "Inner product yönteminde vektörü Öklid normuna böl ve $\\langle Ax_k,x_k\\rangle$ hesapla. Normalized vectors yönteminde mutlak değeri en büyük bileşeni işaretiyle kullan. Bu bileşen $\\rho$ özdeğer tahminidir.",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 36–37, 42–47"
          },
          "isNew": true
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
          "textTr": "Kaydırmada hedef $q$ değerine en yakın özdeğerdir. Her adımda $(qI-A)y=x_k$ çözülür.",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 55"
          },
          "isNew": true
        },
        {
          "textTr": "Başlangıç vektörünü özvektörler cinsinden aç. Baskın özvektörün katsayısı sıfırsa iterasyon o bileşeni üretemez. Sıfır değilse diğer bileşenlerin göreli payları $(\\lambda_i/\\lambda_1)^k$ oranıyla azalır.",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 31–35"
          },
          "isNew": true
        },
        {
          "textTr": "**Yuvarlama kontrolü** — $x_0=(1,0)^T$ için $A^2x_0=(130,126)^T$. Normalize edip iç çarpımı aldığında $x_2^TAx_2=65538/4097\\approx15.996583$. S. 41’deki $16.0070$ sonucu doğrudan hesapla uyuşmaz.",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 38–41"
          },
          "isNew": true
        },
        {
          "textTr": "**Power Method** için $y=Ax_k$ hesapla. $|y_i|$ en büyük olan ilk indisi seç. İşaretli $\\rho=y_i$ ile $x_{k+1}=y/\\rho$ elde edilir. S. 43’teki yazımı kontrol etmek için seçilen bileşenin bölmeden sonra 1 olduğunu doğrula.",
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 42–46"
          },
          "isNew": true
        }
      ],
      "period": "final"
    },
    {
      "id": "cse317-sum-14",
      "file": "Sunumlar/14_Symmetric_Eigenvalue_Problem_2025.pdf",
      "title": "14 — Inverse Power, Shifting, Aitken, Symmetric Matrices & Rayleigh Quotient Iteration",
      "isNew": true,
      "topics": [
        {
          "text": "Inverse Power Method tekrarı: mutlak değeri en küçük özdeğeri $A^{-1}$ üzerinde Power Method ve $Ay = x_k$ ($LU$) çözümüyle bulma",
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
          "textTr": "Sıfırdan farklı bir $x$ vektörü ve reel simetrik $A$ için özdeğer yaklaşımı veren $r(x) = \\frac{x^T A x}{x^T x}$ skaler ifadesidir. Sunumdaki iterasyonda $A$ ayrıca terslenebilir kabul edilir.",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 33–34"
          },
          "isNew": true
        }
      ],
      "formulas": [
        {
          "expr": "$$Ay=x_k,\\qquad x_{k+1}=y/\\rho_{k+1},\\qquad \\lambda_n\\approx1/\\rho_{k+1}$$",
          "noteTr": "Inverse Power Method için $A$ terslenebilir ve $|\\lambda_n|<|\\lambda_{n-1}|$ olmalıdır. $A^{-1}$ oluşturmadan $LU$ ile sistemi çöz. Normalizasyonda mutlak değeri en büyük bileşen $\\rho_{k+1}$ kullanılır. S. 5’te $n$ bağımsız özvektör varsayılır.",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 2–8, 11–12"
          },
          "isNew": true
        },
        {
          "expr": "$$(qI - A)y = x_k, \\qquad \\lambda = \\frac{1}{q - \\mu} \\implies \\mu \\approx q - \\frac{1}{\\rho_{k+1}}$$",
          "noteTr": "Shifted Inverse Power Method için $qI-A$ terslenebilir olmalıdır. Burada $\\rho_{k+1}$, $y$ vektörünün mutlak değerce en büyük işaretli bileşenidir. S. 12’deki dönüştürülmüş özdeğer $\\lambda$ için bu bileşen tahmin olarak kullanılır.",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 9, 12"
          },
          "isNew": true
        },
        {
          "expr": "$$s_n = \\frac{r_n r_{n+2} - r_{n+1}^2}{r_{n+2} - 2r_{n+1} + r_n} \\qquad (n \\ge 0)$$",
          "noteTr": "Aitken $\\Delta^2$ için payda sıfır olmamalıdır. Sunumda $r_{n+1}-r=(c+\\delta_n)(r_n-r)$, $|c|<1$ ve $\\delta_n\\to0$ varsayımlarıyla hızlanma gösterilir.",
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
          "noteTr": "Rayleigh Quotient Iteration başlangıcında birim $x^{(0)}$ için $\\lambda^{(0)}=r(x^{(0)})$ hesaplanır. Her adımda önce kaydırılmış sistemi çöz, sonra vektörü birim uzunluğa getir.",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 33, 35"
          },
          "isNew": true
        }
      ],
      "period": "final",
      "highlights": [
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
        },
        {
          "textTr": "S. 17’deki $10,7.2,6.5$ üçlüsü $6.266667$ verir. Bir satır kaydırıp $7.2,6.5,6.230769$ kullanınca $6.062499$ bulunur. S. 18’de basılan $6.062473$ bu girişlerden çıkmaz. Üçlüler örtüştüğü için 11 tahminden yalnızca 9 değer hesaplanabilir. S. 19’daki onuncu sonuç için bir girdi daha gerekir.",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 17–19"
          },
          "isNew": true
        },
        {
          "textTr": "$q=12$ için ilk sistemin çözümü $(-0.075,-0.175)^T$. İşaretli ölçek $-0.175$ olduğundan $\\mu_1=12-1/(-0.175)\\approx17.7143$. Eksi işaretini kaybetmek hedef özdeğeri değiştirir.",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 10–14"
          },
          "isNew": true
        },
        {
          "textTr": "S. 37–39’daki $Ax$ ile ilerleyen örnekte $x^{(4)}$ vektörünün yönü $(15,17)^T$ olur. Rayleigh Quotient $513/257\\approx1.996109$ çıkar. S. 39’daki $1.999$ değeri bu adımlarla uyuşmaz.",
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 35–39"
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
      ],
      "period": "midterm"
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
      ],
      "period": "midterm"
    }
  ],
  "exercises": [
    {
      "id": "cse317-ex-001",
      "topic": "Preliminaries, Taylor Series & Matrix Review",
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
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-002",
      "topic": "Preliminaries, Taylor Series & Matrix Review",
      "type": "numeric",
      "question": "Compute the value of the degree-2 Maclaurin polynomial $P_2(x)$ of $f(x) = e^x$ evaluated at $x = 0.5$. Give your answer to 3 decimal places.",
      "correctAnswer": "1.625",
      "explanationTr": "$c=0$ etrafında $f(x)=e^x$ için $f(0)=f'(0)=f''(0)=1$ olduğundan $P_2(x) = 1 + x + \\frac{x^2}{2!}$ olur. $x=0.5$ yerine konduğunda $1 + 0.5 + \\frac{0.25}{2} = 1.625$ elde edilir.",
      "source": {
        "file": "01_Preliminaries.pdf",
        "location": "Sayfa 11, 13"
      },
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-003",
      "topic": "Preliminaries, Taylor Series & Matrix Review",
      "type": "numeric",
      "question": "Using cofactor expansion along the first row, compute $\\det(A)$ for $A = \\begin{bmatrix} 3 & -1 & 2 \\\\ 0 & 4 & 5 \\\\ 1 & 2 & -1 \\end{bmatrix}$.",
      "correctAnswer": "-55",
      "explanationTr": "Birinci satır boyunca cofactor expansion: $\\det(A) = 3(4(-1)-5(2)) - (-1)(0(-1)-5(1)) + 2(0(2)-4(1)) = 3(-14) + 1(-5) + 2(-4) = -42 - 5 - 8 = -55$.",
      "source": {
        "file": "01_Preliminaries.pdf",
        "location": "Sayfa 38–40"
      },
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-004",
      "topic": "Preliminaries, Taylor Series & Matrix Review",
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
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-005",
      "topic": "Preliminaries, Taylor Series & Matrix Review",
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
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-006",
      "topic": "Python for Numerical Analysis",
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
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-007",
      "topic": "Python for Numerical Analysis",
      "type": "short",
      "question": "In Python, what are the outputs of `round(345.2, -1)`, `17 // 4`, and `17 % 4`?",
      "correctAnswer": "350.0, 4, 1",
      "explanationTr": "`round(345.2, -1)` onlar basamağına yuvarlayarak `350.0` verir. `//` integer division olduğu için `17 // 4 = 4`, `%` modulo (kalan) olduğu için `17 % 4 = 1` bulunur.",
      "source": {
        "file": "02_Introduction_to_python.pdf",
        "location": "Sayfa 21, 24"
      },
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-008",
      "topic": "Python for Numerical Analysis",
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
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-009",
      "topic": "Python for Numerical Analysis",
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
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-010",
      "topic": "Errors, Number Representation & Linear Systems",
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
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-011",
      "topic": "Errors, Number Representation & Linear Systems",
      "type": "numeric",
      "question": "Let $p = 3.14159265$ and $\\hat{p} = 3.14$. Using the significant digits criterion $R_p < 5 \\times 10^{-d}$, how many significant digits $d$ does $\\hat{p}$ approximate $p$ to?",
      "correctAnswer": "3",
      "explanationTr": "$R_p = \\frac{|3.14 - 3.14159265|}{|3.14159265|} \\approx 0.00050696$. Bu değer $5 \\times 10^{-3} = 0.005$'ten küçük, fakat $5 \\times 10^{-4} = 0.0005$'ten küçük değildir. Dolayısıyla $d = 3$ significant digits.",
      "source": {
        "file": "03_Errors_Linear_System.pdf",
        "location": "Sayfa 38"
      },
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-012",
      "topic": "Errors, Number Representation & Linear Systems",
      "type": "short",
      "question": "Write $x = -0.00456789$ in normalized floating-point form rounded to 4 digits after the decimal point.",
      "correctAnswer": "-0.4568 \\times 10^{-2}",
      "explanationTr": "Normalized biçimde $0.1 \\le |a| < 1$ olmalıdır: $-0.00456789 = -0.456789 \\times 10^{-2}$. Ondalık noktadan sonraki 5. basamak $8 \\ge 5$ olduğundan yukarı yuvarlanarak $-0.4568 \\times 10^{-2}$ bulunur.",
      "source": {
        "file": "03_Errors_Linear_System.pdf",
        "location": "Sayfa 13, 16"
      },
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-013",
      "topic": "Errors, Number Representation & Linear Systems",
      "type": "numeric",
      "question": "If $p = 800$ is approximated by $\\hat{p}$, find the largest interval $[a, b]$ such that the relative error $R_p \\le 10^{-3}$.",
      "correctAnswer": "[799.2, 800.8]",
      "explanationTr": "$\\frac{|\\hat{p} - 800|}{800} \\le 10^{-3} \\implies |\\hat{p} - 800| \\le 0.8 \\implies 799.2 \\le \\hat{p} \\le 800.8$.",
      "source": {
        "file": "CSE317_2024_25_fall_Midterm.pdf",
        "location": "Sayfa 1"
      },
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-014",
      "topic": "Errors, Number Representation & Linear Systems",
      "type": "short",
      "question": "Using $\\sqrt{7} \\approx 2.6457513$, write $\\sqrt{7}$ both chopped and rounded to 3 digits after the decimal point.",
      "correctAnswer": "Chopped: 2.645, Rounded: 2.646",
      "explanationTr": "Chopping ondalık 3. basamaktan sonrasını atar (`2.645`). Rounding ise 4. basamak $7 \\ge 5$ olduğundan 3. basamağı 1 artırır (`2.646`).",
      "source": {
        "file": "03_Errors_Linear_System.pdf",
        "location": "Sayfa 15–16"
      },
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-015",
      "topic": "Errors, Number Representation & Linear Systems",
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
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-016",
      "topic": "Errors, Number Representation & Linear Systems",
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
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-017",
      "topic": "Gaussian Elimination, Pivoting, LU & Cholesky",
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
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-018",
      "topic": "Gaussian Elimination, Pivoting, LU & Cholesky",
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
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-019",
      "topic": "Gaussian Elimination, Pivoting, LU & Cholesky",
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
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-020",
      "topic": "Gaussian Elimination, Pivoting, LU & Cholesky",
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
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-021",
      "topic": "Gaussian Elimination, Pivoting, LU & Cholesky",
      "type": "short",
      "question": "Compute the Cholesky factor $G$ (lower triangular with positive diagonal entries) of $A = \\begin{bmatrix} 9 & 6 \\\\ 6 & 20 \\end{bmatrix}$ such that $A = GG^T$.",
      "correctAnswer": "G = \\begin{bmatrix} 3 & 0 \\\\ 2 & 4 \\end{bmatrix}",
      "explanationTr": "$g_{11}^2 = 9 \\implies g_{11}=3$; $g_{11}g_{21}=6 \\implies g_{21}=2$; $g_{21}^2 + g_{22}^2 = 20 \\implies g_{22}=\\sqrt{20-4}=4$. Böylece $GG^T = A$ doğrulanır ve $A$ symmetric positive definite'tir.",
      "source": {
        "file": "04_Gauss_Pivoting_LU_r.pdf",
        "location": "Sayfa 85–92"
      },
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-022",
      "topic": "Gaussian Elimination, Pivoting, LU & Cholesky",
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
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-023",
      "topic": "Permutation Matrices & Iterative Methods",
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
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-024",
      "topic": "Permutation Matrices & Iterative Methods",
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
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-025",
      "topic": "Permutation Matrices & Iterative Methods",
      "type": "numeric",
      "question": "For the system $5x - y = 9$, $x + 4y = 10$, compute the first Jacobi iterate $(x^{(1)}, y^{(1)})$ starting from $x^{(0)} = [0, 0]^T$ rounded to 2 decimal places.",
      "correctAnswer": "(1.80, 2.50)",
      "explanationTr": "Jacobi şeması: $x^{(k+1)}=(9+y^{(k)})/5$, $y^{(k+1)}=(10-x^{(k)})/4$. $k=0$ için $x^{(1)}=9/5=1.80$, $y^{(1)}=10/4=2.50$.",
      "source": {
        "file": "05_Permutation_Iterative_2026.pdf",
        "location": "Sayfa 43, 80"
      },
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-026",
      "topic": "Permutation Matrices & Iterative Methods",
      "type": "numeric",
      "question": "For the same system $5x - y = 9$, $x + 4y = 10$, compute the first Gauss-Seidel iterate $(x^{(1)}, y^{(1)})$ starting from $x^{(0)} = [0, 0]^T$ rounded to 2 decimal places.",
      "correctAnswer": "(1.80, 2.05)",
      "explanationTr": "Gauss-Seidel güncellenen $x^{(1)}=1.80$ değerini hemen kullanır: $y^{(1)} = (10 - 1.80)/4 = 8.20/4 = 2.05$.",
      "source": {
        "file": "05_Permutation_Iterative_2026.pdf",
        "location": "Sayfa 61, 81"
      },
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-027",
      "topic": "Permutation Matrices & Iterative Methods",
      "type": "numeric",
      "question": "For the system $4x + y = 6$, $x + 5y = 7$, compute the first SOR iterate $(x^{(1)}, y^{(1)})$ with $w = 1.2$ and $x^{(0)} = [0, 0]^T$ rounded to 2 decimal places.",
      "correctAnswer": "(1.80, 1.25)",
      "explanationTr": "$x^{(1)} = -0.2(0) + 1.2\\cdot\\frac{6 - 0}{4} = 1.80$. Ardından $y^{(1)} = -0.2(0) + 1.2\\cdot\\frac{7 - 1.80}{5} = 1.2\\cdot 1.04 = 1.248 \\approx 1.25$.",
      "source": {
        "file": "05_Permutation_Iterative_2026.pdf",
        "location": "Sayfa 84"
      },
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-028",
      "topic": "Permutation Matrices & Iterative Methods",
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
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-029",
      "topic": "Polynomial Interpolation",
      "type": "numeric",
      "question": "For nodes $x_0 = 1, x_1 = 3, x_2 = 4$, evaluate the Lagrange basis polynomial $L_1(x)$ at $x = 2$.",
      "correctAnswer": "1",
      "explanationTr": "$L_1(x) = \\frac{(x-x_0)(x-x_2)}{(x_1-x_0)(x_1-x_2)} = \\frac{(x-1)(x-4)}{(3-1)(3-4)} = \\frac{(x-1)(x-4)}{-2}$. $x=2$ için $\\frac{(1)(-2)}{-2} = 1$.",
      "source": {
        "file": "07_Interpolation_Approximation_2026.pdf",
        "location": "Sayfa 14–15"
      },
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-030",
      "topic": "Polynomial Interpolation",
      "type": "numeric",
      "question": "Given the data points $(0, 1)$, $(1, 3)$, and $(3, 13)$, compute the second-order divided difference $f[x_0, x_1, x_2]$.",
      "correctAnswer": "1",
      "explanationTr": "$f[x_0,x_1] = \\frac{3-1}{1-0} = 2$, $f[x_1,x_2] = \\frac{13-3}{3-1} = 5$. Buradan $f[x_0,x_1,x_2] = \\frac{5-2}{3-0} = 1$.",
      "source": {
        "file": "07_Interpolation_Approximation_2026.pdf",
        "location": "Sayfa 29"
      },
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-032",
      "topic": "Polynomial Interpolation",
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
      "isNew": false,
      "period": "midterm"
    },
    {
      "id": "cse317-ex-033",
      "topic": "9. hafta · Least Squares Approximation",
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
        "location": "Sayfa 56, 58, 60–62, 67–68"
      },
      "isNew": false,
      "period": "final"
    },
    {
      "id": "cse317-ex-031",
      "topic": "9. hafta · Least Squares Approximation",
      "type": "short",
      "question": "For $N=5$, $S_x=7.50$, $S_y=33.33$, $S_{xx}=11.875$ and $S_{xy}=52.09$, find the least-squares line $y=Ax+B$.",
      "correctAnswer": "y = 3.352x + 1.638",
      "explanationTr": "Payda $5(11.875)-7.5^2=3.125$ olur. Eğim $A=(5(52.09)-7.5(33.33))/3.125=3.352$. İkinci normal equation ile $B=(33.33-7.5A)/5=1.638$ bulunur.",
      "source": {
        "file": "07_Interpolation_Approximation_2026.pdf",
        "location": "Sayfa 62–65"
      },
      "isNew": false,
      "period": "final"
    },
    {
      "id": "cse317-ex-072",
      "topic": "9. hafta · Least Squares Approximation",
      "type": "mcq",
      "question": "For $P_2(x)=ax^2+bx+c$, which normal equation follows from differentiating the squared error sum with respect to $b$?",
      "options": [
        "$a\\sum x_k^2+b\\sum x_k+cN=\\sum y_k$",
        "$a\\sum x_k^3+b\\sum x_k^2+c\\sum x_k=\\sum y_k$",
        "$a\\sum x_k^4+b\\sum x_k^3+c\\sum x_k^2=\\sum x_k^2y_k$",
        "$a\\sum x_k^3+b\\sum x_k^2+c\\sum x_k=\\sum x_ky_k$"
      ],
      "correctAnswer": 3,
      "explanationTr": "$b$ katsayısına göre türev alınca her hata terimi $-2x_k$ ile çarpılır. Sıfıra eşitleyip düzenlediğinde sağ taraf $\\sum x_ky_k$ olur.",
      "optionExplanationsTr": [
        "Bu denklem $c$ için alınan türevden gelir.",
        "Sağ tarafta $y_k$ terimi de $x_k$ ile çarpılmalıdır.",
        "Bu denklem $a$ için alınan türevden gelir.",
        null
      ],
      "source": {
        "file": "07_Interpolation_Approximation_2026.pdf",
        "location": "Sayfa 69–71"
      },
      "period": "final",
      "isNew": true
    },
    {
      "id": "cse317-ex-055",
      "type": "short",
      "question": "Which two facts establish exactly one zero of $x^3+2x-2$ on $[0,1]$?",
      "correctAnswer": "A sign change and strict monotonicity.",
      "explanationTr": "$f(0)=-2$ ve $f(1)=1$. Süreklilik ve IVT kökün varlığını, $f'(x)=3x^2+2>0$ ise tekliğini gösterir.",
      "source": {
        "file": "10_Root_finding_2025.pdf",
        "location": "Sayfa 7–10"
      },
      "isNew": true,
      "period": "final",
      "topic": "10. hafta · Root Finding & Fixed Point Iteration"
    },
    {
      "id": "cse317-ex-034",
      "topic": "10. hafta · Root Finding & Fixed Point Iteration",
      "type": "numeric",
      "question": "For $x^3+4x^2-10=0$ on $[1,2]$, use the slide 26 convention $(b-a)/2^{n+1}$. What is the smallest index $n$ for an error bound below $10^{-3}$?",
      "correctAnswer": "9",
      "explanationTr": "$2^{n+1}>1000$ gerekir. $2^9=512$ ve $2^{10}=1024$ olduğundan $n=9$ çıkar. İlk orta noktaya $p_1$ diyen s. 17 ile bu onuncu orta noktadır.",
      "source": {
        "file": "10_Root_finding_2025.pdf",
        "location": "Sayfa 17, 24–26"
      },
      "isNew": true,
      "period": "final",
      "revision": "slides-v2"
    },
    {
      "id": "cse317-ex-056",
      "type": "numeric",
      "question": "For $f(x)=x^2-5$, evaluate $f(p_0)f''(p_0)$ at the prescribed $p_0=2.5$. What is the product?",
      "correctAnswer": "2.5",
      "explanationTr": "$f(2.5)=1.25$ ve $f^{\\prime\\prime}(2.5)=2$. Çarpım $2.5>0$ olduğundan başlangıç için işaret testi sağlanır.",
      "source": {
        "file": "10_Root_finding_2025.pdf",
        "location": "Sayfa 31–33"
      },
      "isNew": true,
      "period": "final",
      "topic": "10. hafta · Root Finding & Fixed Point Iteration",
      "revision": "slides-v2"
    },
    {
      "id": "cse317-ex-035",
      "topic": "10. hafta · Root Finding & Fixed Point Iteration",
      "type": "numeric",
      "question": "Apply one Newton step to approximate $\\sqrt5$ from $p_0=2.5$. Give $p_1$ to two decimal places.",
      "correctAnswer": "2.25",
      "explanationTr": "$p_1=(2.5^2+5)/(2\\cdot2.5)=11.25/5=2.25$.",
      "source": {
        "file": "10_Root_finding_2025.pdf",
        "location": "Sayfa 29, 32–33"
      },
      "isNew": true,
      "period": "final",
      "revision": "slides-v2"
    },
    {
      "id": "cse317-ex-037",
      "topic": "10. hafta · Root Finding & Fixed Point Iteration",
      "type": "mcq",
      "question": "For $f(x)=x^3-3x+2$, what are the Newton convergence order and error constant at $p=1$?",
      "options": [
        "Linear, $A=2/3$",
        "$R\\approx1.618$",
        "Quadratic ($R=2$), $A = 0$",
        "Linear, $A=1/2$"
      ],
      "correctAnswer": 3,
      "explanationTr": "$f(x)=(x+2)(x-1)^2$ olduğundan $M=2$. Yakınsama doğrusal ve $A=(M-1)/M=1/2$ olur.",
      "optionExplanationsTr": [
        "$2/3$ için kökün katı 3 olmalıydı.",
        "$R \\approx 1.618$ Secant metodunun basit kökteki mertebesidir.",
        "Quadratic yakınsaklık yalnızca simple root ($M=1$) için geçerlidir.",
        null
      ],
      "source": {
        "file": "10_Root_finding_2025.pdf",
        "location": "Sayfa 35–37, 40–41, 46–48, 54"
      },
      "isNew": true,
      "period": "final",
      "revision": "slides-v2"
    },
    {
      "id": "cse317-ex-038",
      "topic": "10. hafta · Root Finding & Fixed Point Iteration",
      "type": "numeric",
      "question": "For $f(x)=x^3-3x+2$, find the Newton asymptotic error constant at the simple root $-2$. Round to four decimal places.",
      "correctAnswer": "0.6667",
      "explanationTr": "$f'(-2)=9$ ve $f''(-2)=-12$. Dolayısıyla $A=12/(2\\cdot9)=2/3\\approx0.6667$.",
      "source": {
        "file": "10_Root_finding_2025.pdf",
        "location": "Sayfa 37, 41–45"
      },
      "isNew": true,
      "period": "final",
      "revision": "slides-v2"
    },
    {
      "id": "cse317-ex-039",
      "topic": "10. hafta · Root Finding & Fixed Point Iteration",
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
        "location": "Sayfa 14, 51–52, 54"
      },
      "isNew": false,
      "period": "final"
    },
    {
      "id": "cse317-ex-036",
      "topic": "10. hafta · Root Finding & Fixed Point Iteration",
      "type": "numeric",
      "question": "Use the secant method on $f(x)=x^3-3x+2$ from $p_0=-2.6$, $p_1=-2.4$. Find $p_2$ to six decimal places.",
      "correctAnswer": "-2.106599",
      "explanationTr": "$f(-2.6)=-7.776$, $f(-2.4)=-4.624$. $p_2=-2.4-(-4.624)(0.2)/3.152\\approx-2.106599$.",
      "source": {
        "file": "10_Root_finding_2025.pdf",
        "location": "Sayfa 52, 55–57"
      },
      "isNew": true,
      "period": "final",
      "revision": "slides-v2"
    },
    {
      "id": "cse317-ex-057",
      "type": "numeric",
      "question": "Starting at $p_0=1.5$, compute the first iterate for $g(x)=\\sqrt{10/(4+x)}$ to six decimal places.",
      "correctAnswer": "1.348400",
      "explanationTr": "$p_1=g(1.5)=\\sqrt{20/11}\\approx1.348400$ bulunur.",
      "source": {
        "file": "10_Root_finding_2025.pdf",
        "location": "Sayfa 62, 64–65"
      },
      "isNew": true,
      "period": "final",
      "topic": "10. hafta · Root Finding & Fixed Point Iteration"
    },
    {
      "id": "cse317-ex-058",
      "type": "short",
      "question": "In the fixed-point error bound, what factor multiplies $|p_1-p_0|$?",
      "correctAnswer": "$\\frac{k^n}{1-k}$",
      "explanationTr": "$0<k<1$ ve $|g'|<k$ olduğunda üst sınır $\\frac{k^n}{1-k}|p_1-p_0|$ olur.",
      "source": {
        "file": "10_Root_finding_2025.pdf",
        "location": "Sayfa 72"
      },
      "isNew": true,
      "period": "final",
      "topic": "10. hafta · Root Finding & Fixed Point Iteration",
      "revision": "slides-v2"
    },
    {
      "id": "cse317-ex-059",
      "type": "numeric",
      "question": "Given $f(1.8)=10.889365$ and $f(1.9)=12.703199$, estimate $f'(1.8)$ by a forward difference.",
      "correctAnswer": "18.13834",
      "explanationTr": "İleri fark için $(12.703199-10.889365)/0.1=18.13834$ bulunur.",
      "source": {
        "file": "11_Numerical_Differentiation_2025.pdf",
        "location": "Sayfa 4–5, 11–12"
      },
      "isNew": true,
      "period": "final",
      "topic": "11. hafta · Numerical Differentiation, Richardson & Euler"
    },
    {
      "id": "cse317-ex-040",
      "topic": "11. hafta · Numerical Differentiation, Richardson & Euler",
      "type": "numeric",
      "question": "Use $f(1.9)=12.703199$ and $f(2.1)=17.148957$ to estimate $f'(2)$ by a central difference. Give five decimal places.",
      "correctAnswer": "22.22879",
      "explanationTr": "$h=0.1$. İki düğümün uzaklığı $2h=0.2$ olduğu için $(17.148957-12.703199)/0.2=22.22879$.",
      "source": {
        "file": "11_Numerical_Differentiation_2025.pdf",
        "location": "Sayfa 8, 11–13"
      },
      "isNew": true,
      "period": "final",
      "revision": "slides-v2"
    },
    {
      "id": "cse317-ex-060",
      "type": "numeric",
      "question": "Use the $O(h^2)$ central formula for $f^{(3)}(2)$ with $h=0.1$. The values from $x=1.8$ through $2.2$ are $10.889365,12.703199,14.778112,17.148957,19.855030$.",
      "correctAnswer": "37.0745",
      "explanationTr": "Merkezî fark katsayılarını sırayla uyguladığımızda $(19.855030-2(17.148957)+2(12.703199)-10.889365)/(2(0.1)^3)=37.0745$ elde edilir.",
      "source": {
        "file": "11_Numerical_Differentiation_2025.pdf",
        "location": "Sayfa 11, 19"
      },
      "isNew": true,
      "period": "final",
      "topic": "11. hafta · Numerical Differentiation, Richardson & Euler"
    },
    {
      "id": "cse317-ex-061",
      "type": "numeric",
      "question": "Use the $O(h^2)$ central formula for $f^{(4)}(2)$ with $h=0.1$. The values from $x=1.8$ through $2.2$ are $10.889365,12.703199,14.778112,17.148957,19.855030$.",
      "correctAnswer": "44.43",
      "explanationTr": "Merkezî fark katsayılarını sırayla uyguladığımızda $(19.855030-4(17.148957)+6(14.778112)-4(12.703199)+10.889365)/(0.1)^4=44.43$ elde edilir.",
      "source": {
        "file": "11_Numerical_Differentiation_2025.pdf",
        "location": "Sayfa 11, 19"
      },
      "isNew": true,
      "period": "final",
      "topic": "11. hafta · Numerical Differentiation, Richardson & Euler"
    },
    {
      "id": "cse317-ex-041",
      "topic": "11. hafta · Numerical Differentiation, Richardson & Euler",
      "type": "numeric",
      "question": "Approximate $f''(2)$ with $h=0.1$ using the three values $12.703199,14.778112,17.148957$ at $1.9,2,2.1$. Give four decimal places.",
      "correctAnswer": "29.5932",
      "explanationTr": "$(17.148957-2(14.778112)+12.703199)/0.01=29.5932$.",
      "source": {
        "file": "11_Numerical_Differentiation_2025.pdf",
        "location": "Sayfa 11, 19–21"
      },
      "isNew": true,
      "period": "final",
      "revision": "slides-v2"
    },
    {
      "id": "cse317-ex-073",
      "topic": "11. hafta · Numerical Differentiation, Richardson & Euler",
      "type": "short",
      "question": "In the $O(h^4)$ central formula for $f''(x)$, what is the weight of $f(x)$ including the denominator?",
      "correctAnswer": "$-30/(12h^2)$",
      "explanationTr": "Beş düğümün katsayıları $-1,16,-30,16,-1$. Ortadaki terim için $-30/(12h^2)$ kullanılır.",
      "isNew": true,
      "period": "final",
      "source": {
        "file": "11_Numerical_Differentiation_2025.pdf",
        "location": "Sayfa 22–25"
      }
    },
    {
      "id": "cse317-ex-074",
      "topic": "11. hafta · Numerical Differentiation, Richardson & Euler",
      "type": "short",
      "question": "In the fourth-order central formulas, compare the weights of $f(x)$ for the third and fourth derivatives.",
      "correctAnswer": "$0,\\ 56/(6h^4)$",
      "explanationTr": "Üçüncü türevde karşılıklı katsayılar ters işaretli ve merkez katsayısı sıfırdır. Dördüncü türevde merkez terimi $56f(x)/(6h^4)$ olur.",
      "isNew": true,
      "period": "final",
      "source": {
        "file": "11_Numerical_Differentiation_2025.pdf",
        "location": "Sayfa 23"
      }
    },
    {
      "id": "cse317-ex-062",
      "type": "short",
      "question": "In the three-point endpoint formula for $f'(x_0)$, what is the coefficient of $f(x_0+2h)$ including the step size?",
      "correctAnswer": "$-1/(2h)$",
      "explanationTr": "Üçüncü Lagrange bazının $x_0$ noktasındaki türevi $-1/(2h)$ olur.",
      "source": {
        "file": "11_Numerical_Differentiation_2025.pdf",
        "location": "Sayfa 31–34"
      },
      "isNew": true,
      "period": "final",
      "topic": "11. hafta · Numerical Differentiation, Richardson & Euler"
    },
    {
      "id": "cse317-ex-044",
      "topic": "11. hafta · Numerical Differentiation, Richardson & Euler",
      "type": "mcq",
      "question": "What is the truncation error order of the non-central 3-point formula $f'(x_0) \\approx \\frac{1}{h}\\left(-\\frac{3}{2}f(x_0) + 2f(x_0+h) - \\frac{1}{2}f(x_0+2h)\\right)$?",
      "options": [
        "$O(h)$",
        "$O(h^2)$",
        "$O(h^3)$",
        "$O(h^4)$"
      ],
      "correctAnswer": 1,
      "explanationTr": "Ağırlıklarla sabit ve ikinci türev terimleri yok olur. Üçüncü türev terimi $h$ ile bölündükten sonra $h^2$ içerir. Hata mertebesi $O(h^2)$ olur. S. 30’daki Taylor açılımıyla $f'(x_0)-D=h^2 f^{(3)}(\\xi)/3$ elde edilir. S. 34’teki $1/6$ katsayısı bu ağırlıklarla uyuşmaz.",
      "optionExplanationsTr": [
        "$O(h)$ iki noktalı forward/backward difference formülünün mertebesidir.",
        null,
        "Hata terimindeki $h$ kuvveti 3 değil 2'dir.",
        "$O(h^4)$ beş/dört noktalı central difference veya Richardson formülüne aittir."
      ],
      "source": {
        "file": "11_Numerical_Differentiation_2025.pdf",
        "location": "Sayfa 4–5, 9–10, 14, 22, 30–34, 37"
      },
      "isNew": false,
      "period": "final"
    },
    {
      "id": "cse317-ex-042",
      "topic": "11. hafta · Numerical Differentiation, Richardson & Euler",
      "type": "numeric",
      "question": "Use the printed $D_0(h)=-0.717344150$ and $D_0(2h)=-0.717308275$ to obtain the Richardson estimate to nine decimal places.",
      "correctAnswer": "-0.717356108",
      "explanationTr": "$(4D_0(h)-D_0(2h))/3=(-2.869376600+0.717308275)/3\\approx-0.717356108$.",
      "source": {
        "file": "11_Numerical_Differentiation_2025.pdf",
        "location": "Sayfa 37–40"
      },
      "isNew": true,
      "period": "final",
      "revision": "slides-v2"
    },
    {
      "id": "cse317-ex-043",
      "topic": "11. hafta · Numerical Differentiation, Richardson & Euler",
      "type": "short",
      "question": "Apply Euler's method with $h=0.1$ to $y'=3y+3t$, $y(0)=1$. Give the first two approximations.",
      "correctAnswer": "$1.30, 1.72$",
      "explanationTr": "$y_1=1+0.3(1+0)=1.3$. İkinci adımda $t_1=0.1$ kullanılır ve $y_2=1.3+0.3(1.3+0.1)=1.72$.",
      "source": {
        "file": "11_Numerical_Differentiation_2025.pdf",
        "location": "Sayfa 42–46"
      },
      "isNew": true,
      "period": "final",
      "revision": "slides-v2"
    },
    {
      "id": "cse317-ex-063",
      "type": "numeric",
      "question": "For the Taylor integral of $e^{-x^2}$ on $[0,1]$, find the first omitted index $n$ for which $1/((2n+1)n!)\\le0.001$.",
      "correctAnswer": "5",
      "explanationTr": "$n=4$ için $1/216>0.001$, $n=5$ için $1/1320<0.001$ olduğundan ilk uygun indis 5’tir.",
      "source": {
        "file": "12_Numerical_Integration_2025.pdf",
        "location": "Sayfa 6–7"
      },
      "isNew": true,
      "period": "final",
      "topic": "12. hafta · Numerical Integration & Composite Rules"
    },
    {
      "id": "cse317-ex-046",
      "topic": "12. hafta · Numerical Integration & Composite Rules",
      "type": "numeric",
      "question": "Evaluate $\\int_0^2 x^3\\,dx$ using Simpson's rule ($M=2$).",
      "correctAnswer": "4",
      "explanationTr": "$h = (2-0)/2 = 1$, $x_0=0, x_1=1, x_2=2$. $Q_S = \\frac{1}{3}(0^3 + 4(1^3) + 2^3) = \\frac{12}{3} = 4$. Simpson'ın degree of precision'ı 3 olduğu için sonuç tam değerle özdeştir.",
      "source": {
        "file": "12_Numerical_Integration_2025.pdf",
        "location": "Sayfa 16, 26"
      },
      "isNew": false,
      "period": "final"
    },
    {
      "id": "cse317-ex-045",
      "topic": "12. hafta · Numerical Integration & Composite Rules",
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
        "location": "Sayfa 23–27"
      },
      "isNew": false,
      "period": "final"
    },
    {
      "id": "cse317-ex-064",
      "type": "short",
      "question": "Which derivative appears in the error term of the single-panel Simpson rule?",
      "correctAnswer": "Fourth derivative",
      "explanationTr": "Simpson hata terimi $-h^5 f^{(4)}(c)/90$ olduğundan dördüncü türev kullanılır.",
      "source": {
        "file": "12_Numerical_Integration_2025.pdf",
        "location": "Sayfa 30"
      },
      "isNew": true,
      "period": "final",
      "topic": "12. hafta · Numerical Integration & Composite Rules"
    },
    {
      "id": "cse317-ex-075",
      "topic": "12. hafta · Numerical Integration & Composite Rules",
      "type": "short",
      "question": "List the weights of the closed $M=4$ rule after factoring out $2h/45$.",
      "correctAnswer": "$7,32,12,32,7$",
      "explanationTr": "Beş düğümde iki uç 7, komşuları 32 ve merkez 12 ağırlığını alır.",
      "isNew": true,
      "period": "final",
      "source": {
        "file": "12_Numerical_Integration_2025.pdf",
        "location": "Sayfa 31, 36"
      }
    },
    {
      "id": "cse317-ex-065",
      "type": "short",
      "question": "Give the three weights inside the parentheses of the open Newton-Cotes rule with $M=2$ and prefactor $4h/3$.",
      "correctAnswer": "2, -1, 2",
      "explanationTr": "Uçlar dışarıda kalır. İç düğümlerin ağırlıkları $2f_0-f_1+2f_2$ ifadesinden okunur.",
      "source": {
        "file": "12_Numerical_Integration_2025.pdf",
        "location": "Sayfa 33"
      },
      "isNew": true,
      "period": "final",
      "topic": "12. hafta · Numerical Integration & Composite Rules"
    },
    {
      "id": "cse317-ex-066",
      "type": "numeric",
      "question": "Use two equal panels and the composite midpoint rule for $\\int_0^4 2/(x^2+4)\\,dx$. Round to four decimal places.",
      "correctAnswer": "1.1077",
      "explanationTr": "$h=2$ ve orta noktalar 1 ile 3’tür. $2(2/5+2/13)=72/65\\approx1.1077$ bulunur. S. 50 ve 56’da 1.0770 yazıyor. Yukarıdaki kesirler 1.1077 verir.",
      "source": {
        "file": "12_Numerical_Integration_2025.pdf",
        "location": "Sayfa 42–43, 49–50, 56"
      },
      "isNew": true,
      "period": "final",
      "topic": "12. hafta · Numerical Integration & Composite Rules"
    },
    {
      "id": "cse317-ex-048",
      "topic": "12. hafta · Numerical Integration & Composite Rules",
      "type": "numeric",
      "question": "Apply composite Simpson with four equal subintervals to $\\int_0^4 2/(x^2+4)\\,dx$. Round to four decimal places.",
      "correctAnswer": "1.1051",
      "explanationTr": "$h=1$. Ağırlıklar $1,4,2,4,1$ olur. $[1/2+4(2/5)+2(1/4)+4(2/13)+1/10]/3=431/390\\approx1.1051$.",
      "source": {
        "file": "12_Numerical_Integration_2025.pdf",
        "location": "Sayfa 46–49, 54"
      },
      "isNew": true,
      "period": "final",
      "revision": "slides-v2"
    },
    {
      "id": "cse317-ex-047",
      "topic": "13. hafta · Romberg Integration, Eigenvalues & Power Methods",
      "type": "numeric",
      "question": "For $R_{1,1}=1.2000$ and $R_{2,1}=1.1000$, compute $R_{2,2}$ by Romberg extrapolation to four decimal places.",
      "correctAnswer": "1.0667",
      "explanationTr": "$R_{2,2}=(4(1.1)-1.2)/3=16/15\\approx1.0667$.",
      "source": {
        "file": "13_Eigenvalue_Problem_2025.pdf",
        "location": "Sayfa 4–8"
      },
      "isNew": true,
      "period": "final",
      "revision": "slides-v2"
    },
    {
      "id": "cse317-ex-049",
      "topic": "13. hafta · Romberg Integration, Eigenvalues & Power Methods",
      "type": "mcq",
      "question": "Which Gershgorin disk of $A=\\begin{bmatrix}4&1&1\\\\0&2&1\\\\-2&0&9\\end{bmatrix}$ is disjoint from both others?",
      "options": [
        "None",
        "$|z-4|\\le2$",
        "$|z-2|\\le1$",
        "$|z-9|\\le2$"
      ],
      "correctAnswer": 3,
      "explanationTr": "Merkezler $4,2,9$ ve yarıçaplar $2,1,2$. İlk iki disk kesişir. Üçüncü diskin diğer merkezlerden uzaklıkları $5>4$ ve $7>3$ olduğu için bu diskte tek özdeğer vardır.",
      "optionExplanationsTr": [
        "Üçüncü disk ayrık kalır.",
        "İkinci diskle kesişir.",
        "İlk diskle kesişir.",
        null
      ],
      "source": {
        "file": "13_Eigenvalue_Problem_2025.pdf",
        "location": "Sayfa 22–25"
      },
      "isNew": true,
      "period": "final",
      "revision": "slides-v2"
    },
    {
      "id": "cse317-ex-067",
      "type": "short",
      "question": "Does a matrix with just the two eigenvalues $5$ and $-5$ have a dominant eigenvalue?",
      "correctAnswer": "No",
      "explanationTr": "İki mutlak değer de 5’tir. Dominant eigenvalue için gereken kesin büyüklük eşitsizliği sağlanmaz.",
      "source": {
        "file": "13_Eigenvalue_Problem_2025.pdf",
        "location": "Sayfa 28–30"
      },
      "isNew": true,
      "period": "final",
      "topic": "13. hafta · Romberg Integration, Eigenvalues & Power Methods"
    },
    {
      "id": "cse317-ex-068",
      "type": "short",
      "question": "With $A=\\begin{bmatrix}9&7\\\\7&9\\end{bmatrix}$ and $x_0=(1,0)^T$, find the first Euclidean unit vector in the power method.",
      "correctAnswer": "$(9,7)^T/\\sqrt{130}$",
      "explanationTr": "$Ax_0=(9,7)^T$ ve Öklid normu $\\sqrt{81+49}=\\sqrt{130}$ olduğundan bu vektörü normuna böl.",
      "source": {
        "file": "13_Eigenvalue_Problem_2025.pdf",
        "location": "Sayfa 36–39"
      },
      "isNew": true,
      "period": "final",
      "topic": "13. hafta · Romberg Integration, Eigenvalues & Power Methods"
    },
    {
      "id": "cse317-ex-050",
      "topic": "13. hafta · Romberg Integration, Eigenvalues & Power Methods",
      "type": "short",
      "question": "For $A=\\begin{bmatrix}9&7\\\\7&9\\end{bmatrix}$ and $x_0=(1,0)^T$, give the first signed scale and normalized vector in the max-component power method.",
      "correctAnswer": "$\\rho_1=9,\\ x_1=(1,7/9)^T$",
      "explanationTr": "$Ax_0=(9,7)^T$ olduğundan mutlak değeri büyük olan ilk bileşen seçilir. Vektörün tamamını 9’a böl.",
      "source": {
        "file": "13_Eigenvalue_Problem_2025.pdf",
        "location": "Sayfa 42–45"
      },
      "isNew": true,
      "period": "final",
      "revision": "slides-v2"
    },
    {
      "id": "cse317-ex-069",
      "type": "numeric",
      "question": "Use $Ay=x_0$ with $A=\\begin{bmatrix}9&7\\\\7&9\\end{bmatrix}$ and $x_0=(1,0)^T$. With signed max-component normalization, what is the first inverse power eigenvalue estimate? Round to four decimal places.",
      "correctAnswer": "3.5556",
      "explanationTr": "$y=(9,-7)^T/32$ ve $\\rho_1=9/32$ olduğundan tahmin $1/\\rho_1=32/9\\approx3.5556$ olur.",
      "source": {
        "file": "13_Eigenvalue_Problem_2025.pdf",
        "location": "Sayfa 54, 56–57"
      },
      "isNew": true,
      "period": "final",
      "topic": "13. hafta · Romberg Integration, Eigenvalues & Power Methods",
      "revision": "slides-v2"
    },
    {
      "id": "cse317-ex-054",
      "topic": "14. hafta · Inverse Power, Aitken, Symmetric Matrices & Rayleigh",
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
        "location": "Sayfa 4, 9, 12"
      },
      "isNew": true,
      "period": "final"
    },
    {
      "id": "cse317-ex-076",
      "topic": "14. hafta · Inverse Power, Aitken, Symmetric Matrices & Rayleigh",
      "type": "short",
      "question": "For $q=12$ the first shifted solve returns $(-0.075,-0.175)^T$. Estimate the eigenvalue to four decimal places.",
      "correctAnswer": "$17.7143$",
      "explanationTr": "İşaretli ölçek $-0.175$ olur. $12-1/(-0.175)\\approx17.7143$ bulunur.",
      "isNew": true,
      "period": "final",
      "source": {
        "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
        "location": "Sayfa 10–12"
      }
    },
    {
      "id": "cse317-ex-052",
      "topic": "14. hafta · Inverse Power, Aitken, Symmetric Matrices & Rayleigh",
      "type": "short",
      "question": "Apply Aitken's $\\Delta^2$ process to $10,7.2,6.5$. Give six decimal places.",
      "correctAnswer": "$6.266667$",
      "explanationTr": "$(10(6.5)-7.2^2)/(6.5-2(7.2)+10)=13.16/2.1\\approx6.266667$.",
      "source": {
        "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
        "location": "Sayfa 16–18"
      },
      "isNew": true,
      "period": "final",
      "revision": "slides-v2"
    },
    {
      "id": "cse317-ex-051",
      "topic": "14. hafta · Inverse Power, Aitken, Symmetric Matrices & Rayleigh",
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
      "isNew": true,
      "period": "final"
    },
    {
      "id": "cse317-ex-070",
      "type": "short",
      "question": "If the columns of $Q$ are orthonormal eigenvectors ordered by eigenvalues $5,3,-1$, what is $Q^TAQ$?",
      "correctAnswer": "$\\operatorname{diag}(5,3,-1)$",
      "explanationTr": "Ortonormal özvektörleri sütunlara yerleştirince köşegen elemanları aynı sıradaki özdeğerler olur.",
      "source": {
        "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
        "location": "Sayfa 21–22, 30–31"
      },
      "isNew": true,
      "period": "final",
      "topic": "14. hafta · Inverse Power, Aitken, Symmetric Matrices & Rayleigh"
    },
    {
      "id": "cse317-ex-053",
      "topic": "14. hafta · Inverse Power, Aitken, Symmetric Matrices & Rayleigh",
      "type": "short",
      "question": "Compute the initial Rayleigh quotient for $A=\\begin{bmatrix}3/2&1/2\\\\1/2&3/2\\end{bmatrix}$ and $x=(0,1)^T$.",
      "correctAnswer": "$3/2$",
      "explanationTr": "$Ax=(1/2,3/2)^T$, $x^TAx=3/2$ ve $x^Tx=1$. Oran $3/2$ olur.",
      "source": {
        "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
        "location": "Sayfa 33–36"
      },
      "isNew": true,
      "period": "final",
      "revision": "slides-v2"
    },
    {
      "id": "cse317-ex-071",
      "type": "short",
      "question": "Which linear system is solved before normalizing the next vector in Rayleigh quotient iteration?",
      "correctAnswer": "$(A-\\lambda^{(k-1)}I)y^{(k)}=x^{(k-1)}$",
      "explanationTr": "Önce eski Rayleigh değeri ile kaydırılmış sistem çözülür. Ardından $y^{(k)}$ birim uzunluğa getirilir.",
      "source": {
        "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
        "location": "Sayfa 35"
      },
      "isNew": true,
      "period": "final",
      "topic": "14. hafta · Inverse Power, Aitken, Symmetric Matrices & Rayleigh"
    }
  ],
  "exams": [
    {
      "id": "cse317-e1",
      "number": 1,
      "title": "Final Practice Exam 1 · Least Squares & Selected Topics",
      "totalPoints": 100,
      "questions": [
        {
          "id": "cse317-e1-w09",
          "type": "multipart",
          "topic": "Linear Least Squares",
          "points": 20,
          "stem": "Fit $y=Ax+B$ to $(1,5.10),(1.25,5.79),(1.50,6.53),(1.75,7.45),(2,8.46)$. Report the coefficients to four decimal places.",
          "parts": [
            {
              "label": "a",
              "question": "Write the objective function and compute $S_x$ and $S_y$.",
              "answer": "$S=\\sum_{k=1}^{5}(y_k-Ax_k-B)^2$, $S_x=7.50$, $S_y=33.33$.",
              "solutionTr": "Her gözlem ile doğru üzerindeki değerin farkını alıp karesini topla. İki veri sütununun toplamı sırasıyla $7.50$ ve $33.33$ olur.",
              "points": 6,
              "source": {
                "file": "07_Interpolation_Approximation_2026.pdf",
                "location": "Sayfa 60, 62–64"
              },
              "id": "cse317-e1-w09-a"
            },
            {
              "label": "b",
              "question": "Compute $S_{xx}$ and $S_{xy}$ and write the two numerical normal equations.",
              "answer": "$S_{xx}=11.875$, $S_{xy}=52.09$. $11.875A+7.5B=52.09$, $7.5A+5B=33.33$.",
              "solutionTr": "Her satırda $x_k^2$ ve $x_ky_k$ değerlerini topla. $A$ ve $B$ için kısmi türevleri sıfıra eşitleyip bu toplamları yerine koy.",
              "points": 8,
              "source": {
                "file": "07_Interpolation_Approximation_2026.pdf",
                "location": "Sayfa 60–64"
              },
              "id": "cse317-e1-w09-b"
            },
            {
              "label": "c",
              "question": "Solve for $A$ and $B$ and state the fitted line.",
              "answer": "$y=3.3520x+1.6380$.",
              "solutionTr": "İlk denklemi $5$, ikinciyi $7.5$ ile çarpıp çıkar. $3.125A=10.475$ bulunur. $A=3.3520$ değerini ikinci denklemde kullanınca $B=1.6380$ olur.",
              "points": 6,
              "source": {
                "file": "07_Interpolation_Approximation_2026.pdf",
                "location": "Sayfa 62, 65"
              },
              "id": "cse317-e1-w09-c"
            }
          ],
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 60–65"
          },
          "isNew": true,
          "period": "final"
        },
        {
          "id": "cse317-e1-q04",
          "type": "multipart",
          "topic": "Newton-Raphson & Convergence",
          "points": 20,
          "stem": "Approximate $\\sqrt5$ by solving $f(x)=x^2-5=0$ with $p_0=2.5$. Keep full precision and report iterates to nine decimal places.",
          "parts": [
            {
              "label": "a",
              "question": "Derive the Newton recurrence and evaluate the starting sign test.",
              "answer": "$p_{k+1}=(p_k^2+5)/(2p_k)$, $f(p_0)f''(p_0)=2.5>0$.",
              "solutionTr": "$f'(x)=2x$ ile Newton formülünde ortak payda al. $f(2.5)=1.25$ ve $f''=2$ olduğundan işaret koşulu sağlanır.",
              "points": 6,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 28–33"
              },
              "id": "cse317-e1-q04-a"
            },
            {
              "label": "b",
              "question": "Compute $p_1,p_2,p_3$ and $p_4$.",
              "answer": "$2.250000000,\\ 2.236111111,\\ 2.236067978,\\ 2.236067977$.",
              "solutionTr": "İlk adım $11.25/5=2.25$, ikincisi $161/72$. Kesirleri koruyunca $p_3=2.2360679779158\\ldots$, $p_4=2.2360679774998\\ldots$ olur. S. 33’te son iki değer aynı basılmıştır.",
              "points": 8,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 32–34"
              },
              "id": "cse317-e1-q04-b"
            },
            {
              "label": "c",
              "question": "Determine the convergence order and the asymptotic error constant at the positive root.",
              "answer": "$R=2,\\ A=1/(2\\sqrt5)$.",
              "solutionTr": "Kökte $f'=2\\sqrt5\\ne0$ ve $f''=2$. Basit kök için $A=2/(4\\sqrt5)$ bulunur.",
              "points": 6,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 32, 41"
              },
              "id": "cse317-e1-q04-c"
            }
          ],
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 28–34, 41"
          },
          "isNew": true,
          "period": "final"
        },
        {
          "id": "cse317-e1-q05",
          "type": "multipart",
          "topic": "Composite Quadrature",
          "points": 20,
          "stem": "Approximate $I=\\int_0^4 2/(x^2+4)\\,dx$. Keep full precision until the end. Report decimals to six places.",
          "parts": [
            {
              "label": "a",
              "question": "Use two equal panels for the composite midpoint rule.",
              "answer": "$M=72/65\\approx1.107692$.",
              "solutionTr": "Orta noktalar 1 ve 3, genişlik 2. $2(2/5+2/13)=72/65$ çıkar. S. 56’daki $1.0770$ tablo değerini kullanma.",
              "points": 6,
              "source": {
                "file": "12_Numerical_Integration_2025.pdf",
                "location": "Sayfa 42–43, 49–50"
              },
              "id": "cse317-e1-q05-a"
            },
            {
              "label": "b",
              "question": "Use four equal subintervals for both composite trapezoidal and composite Simpson rules.",
              "answer": "$T=287/260\\approx1.103846$, $S=431/390\\approx1.105128$.",
              "solutionTr": "$h=1$. $T=(1/2+1/10)/2+2/5+1/4+2/13$. Simpson için aynı beş değere sırasıyla $1,4,2,4,1$ ağırlıklarını verip 3’e böl.",
              "points": 8,
              "source": {
                "file": "12_Numerical_Integration_2025.pdf",
                "location": "Sayfa 44–49, 52, 54"
              },
              "id": "cse317-e1-q05-b"
            },
            {
              "label": "c",
              "question": "Use $I=\\arctan 2$ to compare the three absolute errors. Which estimate is closest?",
              "answer": "$E_M=0.000544,\\ E_T=0.003303,\\ E_S=0.002021$. Midpoint.",
              "solutionTr": "$I=1.1071487178\\ldots$ ile her kesrin farkının mutlak değerini al. İki panelli Midpoint bu örnekte en küçük hatayı verir.",
              "points": 6,
              "source": {
                "file": "12_Numerical_Integration_2025.pdf",
                "location": "Sayfa 49, 56"
              },
              "id": "cse317-e1-q05-c"
            }
          ],
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 41–56"
          },
          "isNew": true,
          "period": "final"
        },
        {
          "id": "cse317-e1-w13",
          "type": "multipart",
          "topic": "Eigenpairs and Diagonalization",
          "points": 20,
          "stem": "Let $A=\\begin{bmatrix}2&0&1\\\\0&2&0\\\\1&0&2\\end{bmatrix}$.",
          "parts": [
            {
              "label": "a",
              "question": "Factor $\\det(\\lambda I-A)$ and list the eigenvalues in descending order.",
              "answer": "$(\\lambda-3)(\\lambda-2)(\\lambda-1)$, so $3,2,1$.",
              "solutionTr": "İkinci satırdan açılım $(\\lambda-2)((\\lambda-2)^2-1)$ verir. İki kare farkını açınca üç kök bulunur.",
              "points": 6,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 10, 13–14"
              },
              "id": "cse317-e1-w13-a"
            },
            {
              "label": "b",
              "question": "Find one nonzero eigenvector for each eigenvalue.",
              "answer": "$(1,0,1)^T,\\ (0,1,0)^T,\\ (1,0,-1)^T$",
              "solutionTr": "$(\\lambda I-A)x=0$ çözülür. 3 için $x_1=x_3$, 1 için $x_1=-x_3$ ve ikisinde de $x_2=0$. 2 için yalnız $x_2$ serbesttir.",
              "points": 8,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 15–18"
              },
              "id": "cse317-e1-w13-b"
            },
            {
              "label": "c",
              "question": "Build $T$ from your vectors, give $T^{-1}AT$, and identify the dominant eigenvalue.",
              "answer": "$T=[v_1\\ v_2\\ v_3]$, $D=\\operatorname{diag}(3,2,1)$, dominant value $3$.",
              "solutionTr": "Üç farklı özdeğer bağımsız sütunlar verir. $AT=TD$ olduğundan $T^{-1}AT=D$. Mutlak değeri en büyük özdeğer 3’tür.",
              "points": 6,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 19, 28"
              },
              "id": "cse317-e1-w13-c"
            }
          ],
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 10–19, 28"
          },
          "isNew": true,
          "period": "final"
        },
        {
          "id": "cse317-e1-w14",
          "type": "multipart",
          "topic": "Aitken Acceleration",
          "points": 20,
          "stem": "The first four power estimates are $10,7.2,6.5,6.230769$. The exact dominant eigenvalue is $6$. Use the printed inputs without intermediate rounding. Give final decimals to six places.",
          "parts": [
            {
              "label": "a",
              "question": "Compute the Aitken estimate from the first three terms.",
              "answer": "$s_1=6.266667$",
              "solutionTr": "$s_1=(10(6.5)-7.2^2)/(6.5-2(7.2)+10)=13.16/2.1\\approx6.266667$ bulunur.",
              "points": 6,
              "source": {
                "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 16–18"
              },
              "id": "cse317-e1-w14-a"
            },
            {
              "label": "b",
              "question": "Shift the window by one term. Compute the denominator and the second estimate.",
              "answer": "$0.430769,\\ s_2=6.062499$",
              "solutionTr": "Payda $6.230769-13+7.2=0.430769$. Pay $7.2(6.230769)-6.5^2=2.6115368$. Bölüm altı ondalığa yuvarlandığında $6.062499$ olur. S. 18’deki sonuç, basılı girdilerle birebir uyuşmuyor.",
              "points": 8,
              "source": {
                "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 16–18"
              },
              "id": "cse317-e1-w14-b"
            },
            {
              "label": "c",
              "question": "Compare the absolute errors of the fourth power estimate and $s_2$.",
              "answer": "$0.230769$ versus $0.062499$.",
              "solutionTr": "Her iki tahminden 6 çıkarılıp mutlak değer alınır. $0.062499<0.230769$ olduğundan bu adımda hızlandırma hatayı azaltır.",
              "points": 6,
              "source": {
                "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 17–19"
              },
              "id": "cse317-e1-w14-c"
            }
          ],
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 15–19"
          },
          "isNew": true,
          "period": "final"
        }
      ],
      "period": "final"
    },
    {
      "id": "cse317-e2",
      "number": 2,
      "title": "Final Practice Exam 2 · Weeks 10–14",
      "totalPoints": 100,
      "questions": [
        {
          "id": "cse317-e2-q04",
          "type": "multipart",
          "topic": "Bisection & Error Bound",
          "points": 20,
          "stem": "Let $f(x)=\\sqrt{x}-\\cos x$ on $[0,1]$. Use $p_1$ for the first midpoint.",
          "parts": [
            {
              "label": "a",
              "question": "Prove that exactly one root exists.",
              "answer": "$f(0)=-1$, $f(1)=1-\\cos 1>0$, and $f$ is strictly increasing.",
              "solutionTr": "Süreklilik ve işaret değişimi kök verir. Açık aralıkta $1/(2\\sqrt{x})+\\sin x>0$ olduğu için ikinci kök olamaz.",
              "points": 5,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 7–8, 20–21"
              },
              "id": "cse317-e2-q04-a"
            },
            {
              "label": "b",
              "question": "Compute the first three midpoints and the bracket after each step.",
              "answer": "$0.5,\\ 0.75,\\ 0.625$. Brackets $[0.5,1]$, $[0.5,0.75]$, $[0.625,0.75]$.",
              "solutionTr": "Orta noktalardaki işaretler sırasıyla eksi, artı, eksidir. Her adımda zıt işaretli uçları koru.",
              "points": 9,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 15–23"
              },
              "id": "cse317-e2-q04-b"
            },
            {
              "label": "c",
              "question": "How many midpoint evaluations guarantee an error below $10^{-3}$ by the interval bound? Also give the index used on slide 26.",
              "answer": "10 evaluations, slide index $n=9$.",
              "solutionTr": "İlk orta noktanın sınırı $1/2$. $2^{-9}>0.001$ ve $2^{-10}<0.001$ olduğundan on orta nokta gerekir. S. 26’nın üssü $n+1$ olduğu için $n=9$.",
              "points": 6,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 17–19, 24–26"
              },
              "id": "cse317-e2-q04-c"
            }
          ],
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 7–8, 14–26"
          },
          "isNew": true,
          "period": "final"
        },
        {
          "id": "cse317-e2-q05",
          "type": "multipart",
          "topic": "Central Differences & Richardson",
          "points": 20,
          "stem": "Estimate the derivative of $f(x)=\\cos x$ at $x=0.8$ radians with $h=0.01$. Use full precision for cosine values. Round derivative estimates to nine decimal places.",
          "parts": [
            {
              "label": "a",
              "question": "Evaluate the central estimates $D_0(h)$ and $D_0(2h)$.",
              "answer": "$-0.717344135,\\ -0.717308268$.",
              "solutionTr": "İlkinde $\\cos(0.81)-\\cos(0.79)$ farkını $0.02$ ile, ikincide $\\cos(0.82)-\\cos(0.78)$ farkını $0.04$ ile böl. S. 38’de kosinüsler önceden yuvarlanmıştır.",
              "points": 8,
              "source": {
                "file": "11_Numerical_Differentiation_2025.pdf",
                "location": "Sayfa 8, 26–28, 38"
              },
              "id": "cse317-e2-q05-a"
            },
            {
              "label": "b",
              "question": "Eliminate the leading error term and compute $D_1(h)$.",
              "answer": "$D_1=(4D_0(h)-D_0(2h))/3\\approx-0.717356091$.",
              "solutionTr": "Adım iki katına çıkınca $h^2$ terimi dört katına çıkar. İlk tahmini 4 ile çarpıp ikinciyi çıkar ve 3’e böl.",
              "points": 6,
              "source": {
                "file": "11_Numerical_Differentiation_2025.pdf",
                "location": "Sayfa 36–40"
              },
              "id": "cse317-e2-q05-b"
            },
            {
              "label": "c",
              "question": "Compare the absolute errors of $D_0(h)$ and $D_1(h)$ to three significant figures. State their orders.",
              "answer": "$1.20\\times10^{-5}$ and $2.39\\times10^{-10}$, orders 2 and 4.",
              "solutionTr": "Tam değer $-\\sin(0.8)=-0.7173560908995\\ldots$. Yuvarlama öncesi $D_1=-0.7173560906604\\ldots$ olduğundan hata yaklaşık $2.39\\times10^{-10}$ çıkar.",
              "points": 6,
              "source": {
                "file": "11_Numerical_Differentiation_2025.pdf",
                "location": "Sayfa 26–28, 37–40"
              },
              "id": "cse317-e2-q05-c"
            }
          ],
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 8–10, 26–28, 36–40"
          },
          "isNew": true,
          "period": "final"
        },
        {
          "id": "cse317-e2-w12",
          "type": "multipart",
          "topic": "Quadrature, Precision and Error",
          "points": 20,
          "stem": "Let $I=\\int_0^2(3x^2+2x)\\,dx$. Use single-panel rules.",
          "parts": [
            {
              "label": "a",
              "question": "Compute the midpoint and trapezoidal approximations.",
              "answer": "$M=10,\\ T=16$",
              "solutionTr": "$f(0)=0$, $f(1)=5$, $f(2)=16$. Orta nokta $2f(1)=10$, yamuk $(2/2)(0+16)=16$ verir.",
              "points": 6,
              "source": {
                "file": "12_Numerical_Integration_2025.pdf",
                "location": "Sayfa 12–15, 20–21"
              },
              "id": "cse317-e2-w12-a"
            },
            {
              "label": "b",
              "question": "Evaluate the Simpson approximation and explain its exactness using the degree of precision.",
              "answer": "$S=12$. Degree $2$ is within precision $3$.",
              "solutionTr": "$h=1$ ile $(0+4(5)+16)/3=12$. Simpson üçüncü dereceye kadar tüm polinomları tam integre eder.",
              "points": 8,
              "source": {
                "file": "12_Numerical_Integration_2025.pdf",
                "location": "Sayfa 16, 22–27"
              },
              "id": "cse317-e2-w12-b"
            },
            {
              "label": "c",
              "question": "Compute $I$ and the signed errors $I-M$, $I-T$, $I-S$. Verify the signs using the error terms.",
              "answer": "$I=12$, errors $2,-4,0$.",
              "solutionTr": "$[x^3+x^2]_0^2=12$. $f''=6$ olduğundan Midpoint için $1^3(6)/3=2$, Trapezoidal için $-2^3(6)/12=-4$. Dördüncü türev sıfır olduğundan Simpson hatası sıfırdır.",
              "points": 6,
              "source": {
                "file": "12_Numerical_Integration_2025.pdf",
                "location": "Sayfa 22, 28–30"
              },
              "id": "cse317-e2-w12-c"
            }
          ],
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 12–16, 20–30"
          },
          "isNew": true,
          "period": "final"
        },
        {
          "id": "cse317-e2-w13",
          "type": "multipart",
          "topic": "Inverse Power Iteration",
          "points": 20,
          "stem": "For $A=\\begin{bmatrix}9&7\\\\7&9\\end{bmatrix}$ start at $x_0=(1,0)^T$. Solve $Ay=x_k$ and divide by the signed component of largest magnitude. Use exact fractions.",
          "parts": [
            {
              "label": "a",
              "question": "Explain which eigenvalue is targeted and why a factorization of $A$ can be reused.",
              "answer": "The smallest in magnitude. The coefficient matrix stays fixed.",
              "solutionTr": "$Av=\\lambda v$ ise $A^{-1}v=v/\\lambda$. Ters matriste en büyük mutlak değer asıl matrisin en küçük mutlak değerine karşılık gelir. Yalnız sağ taraf değiştiğinden aynı $LU$ kullanılır.",
              "points": 6,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 48–49, 53–54"
              },
              "id": "cse317-e2-w13-a"
            },
            {
              "label": "b",
              "question": "Find the first solution vector, normalized vector and eigenvalue estimate.",
              "answer": "$y=(9,-7)^T/32,\\ x_1=(1,-7/9)^T,\\ \\mu_1=32/9$",
              "solutionTr": "Determinant $81-49=32$. Sistemi çözünce $y_1=9/32$, $y_2=-7/32$ çıkar. İlk bileşene bölüp özdeğer için tersini al.",
              "points": 8,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 56–57"
              },
              "id": "cse317-e2-w13-b"
            },
            {
              "label": "c",
              "question": "Repeat with $x_1$. Compare both absolute errors against the exact eigenvalue $2$.",
              "answer": "$x_2=(1,-63/65)^T,\\ \\mu_2=144/65$. Errors $14/9,\\ 14/65$.",
              "solutionTr": "İkinci çözüm $(65/144,-7/16)^T$ olur. $\\rho_2=65/144$ ile normalizasyon ikinci bileşeni $-63/65$ yapar. $32/9-2=14/9$ iken $144/65-2=14/65$ olur.",
              "points": 6,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 58–59"
              },
              "id": "cse317-e2-w13-c"
            }
          ],
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 48–49, 53–59"
          },
          "isNew": true,
          "period": "final"
        },
        {
          "id": "cse317-e2-w14",
          "type": "multipart",
          "topic": "Rayleigh Quotient Iteration",
          "points": 20,
          "stem": "Use $A=\\begin{bmatrix}3/2&1/2\\\\1/2&3/2\\end{bmatrix}$ and $x^{(0)}=(0,1)^T$. Follow the shifted linear system on slide 35.",
          "parts": [
            {
              "label": "a",
              "question": "Compute $Ax^{(0)}$ and the initial Rayleigh quotient.",
              "answer": "$(1/2,3/2)^T,\\ \\lambda^{(0)}=3/2$",
              "solutionTr": "Çarpım ikinci sütundur. Başlangıç vektörü birim olduğundan iç çarpım doğrudan $3/2$ verir.",
              "points": 6,
              "source": {
                "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 33–36"
              },
              "id": "cse317-e2-w14-a"
            },
            {
              "label": "b",
              "question": "Solve $(A-\\lambda^{(0)}I)y^{(1)}=x^{(0)}$ and normalize.",
              "answer": "$y^{(1)}=(2,0)^T,\\ x^{(1)}=(1,0)^T$",
              "solutionTr": "Köşegen sıfırlanır. $y_2/2=0$ ve $y_1/2=1$ denklemlerinden $(2,0)^T$ çıkar. Öklid normu 2’ye bölünür.",
              "points": 8,
              "source": {
                "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 35–36"
              },
              "id": "cse317-e2-w14-b"
            },
            {
              "label": "c",
              "question": "Compute the updated quotient. Would normalizing $Ax^{(0)}$ instead give the same quotient?",
              "answer": "$3/2$ versus $9/5$. No.",
              "solutionTr": "Yeni birim vektör için ilk köşegen değeri $3/2$ çıkar. S. 37–38’de doğrudan çarpım normalize edilerek $(1,3)^T/\\sqrt{10}$ elde edilir. Bu vektörün bölümü $(3+15)/10=1.8$ olur.",
              "points": 6,
              "source": {
                "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 35–38"
              },
              "id": "cse317-e2-w14-c"
            }
          ],
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 33–38"
          },
          "isNew": true,
          "period": "final"
        }
      ],
      "period": "final"
    },
    {
      "id": "cse317-e3",
      "number": 3,
      "title": "Final Practice Exam 3 · Weeks 10–14",
      "totalPoints": 100,
      "questions": [
        {
          "id": "cse317-e3-q04",
          "type": "multipart",
          "topic": "Multiplicity & Secant Method",
          "points": 20,
          "stem": "Use $f(x)=x^3-3x+2$ with secant starting values $p_0=-2.6$, $p_1=-2.4$. Round only the reported iterates to six decimal places.",
          "parts": [
            {
              "label": "a",
              "question": "Factor $f$ and classify both zeros by multiplicity.",
              "answer": "$(x+2)(x-1)^2$. Simple at $-2$, double at $1$.",
              "solutionTr": "$f'(x)=3x^2-3$. $f'(-2)=9$, $f'(1)=0$ ve $f''(1)=6$ katları doğrular.",
              "points": 6,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 35–37"
              },
              "id": "cse317-e3-q04-a"
            },
            {
              "label": "b",
              "question": "Compute $p_2,p_3,p_4,p_5$ by the secant method.",
              "answer": "$-2.106599,\\ -2.022641,\\ -2.001511,\\ -2.000023$.",
              "solutionTr": "İlk eğim $(-4.624+7.776)/0.2=15.76$. $p_2=-2.4+4.624/15.76$. Her yeni adımda son iki noktayı kullan.",
              "points": 9,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 51–52, 55–57"
              },
              "id": "cse317-e3-q04-b"
            },
            {
              "label": "c",
              "question": "Compare the secant order at $-2$ with the Newton order and error constant at $1$.",
              "answer": "Secant $R=(1+\\sqrt5)/2$. Newton $R=1$, $A=1/2$.",
              "solutionTr": "Secant tahminleri basit köke gider. Newton için çift kökte doğrusal hız ve $(2-1)/2$ katsayısı geçerlidir.",
              "points": 5,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 41, 46–48, 54"
              },
              "id": "cse317-e3-q04-c"
            }
          ],
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 35–49, 51–57"
          },
          "isNew": true,
          "period": "final"
        },
        {
          "id": "cse317-e3-w11",
          "type": "multipart",
          "topic": "One-Sided and Central Differences",
          "points": 20,
          "stem": "Consider $f(x)=1/(1+x^2)$ at $x=1.2$ with $h=0.1$. Keep full precision until each final answer, then report six decimal places.",
          "parts": [
            {
              "label": "a",
              "question": "Find the forward and backward approximations to $f'(1.2)$.",
              "answer": "$-0.380889,\\ -0.426526$",
              "solutionTr": "İleri fark $(1/2.69-1/2.44)/0.1\\approx-0.380889$. Geri fark $(1/2.44-1/2.21)/0.1\\approx-0.426526$.",
              "points": 6,
              "source": {
                "file": "11_Numerical_Differentiation_2025.pdf",
                "location": "Sayfa 4–7"
              },
              "id": "cse317-e3-w11-a"
            },
            {
              "label": "b",
              "question": "Compute the central difference. Show how it is related to the two one-sided differences.",
              "answer": "$-0.403707$, the arithmetic mean.",
              "solutionTr": "İki farkın toplamında $f(1.2)$ terimleri yok olur. İkiye bölünce $(1/2.69-1/2.21)/0.2\\approx-0.403707$ çıkar.",
              "points": 8,
              "source": {
                "file": "11_Numerical_Differentiation_2025.pdf",
                "location": "Sayfa 8–10"
              },
              "id": "cse317-e3-w11-b"
            },
            {
              "label": "c",
              "question": "Use $f'(x)=-2x/(1+x^2)^2$ to compute the absolute error of the central estimate. State its order.",
              "answer": "$0.000590,\\ O(h^2)$",
              "solutionTr": "Tam değer $-2.4/(2.44)^2$. Mutlak fark $0.000589938$ civarındadır. Simetrik Taylor açılımı ikinci mertebe hata verir.",
              "points": 6,
              "source": {
                "file": "11_Numerical_Differentiation_2025.pdf",
                "location": "Sayfa 7–10"
              },
              "id": "cse317-e3-w11-c"
            }
          ],
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 4–10"
          },
          "isNew": true,
          "period": "final"
        },
        {
          "id": "cse317-e3-w12",
          "type": "multipart",
          "topic": "Integration by Taylor Series",
          "points": 20,
          "stem": "Approximate $I=\\int_0^1 e^{-x^2}\\,dx$ using the alternating Taylor series and an absolute error tolerance of $0.001$.",
          "parts": [
            {
              "label": "a",
              "question": "Give the term of index $n$ before and after integration, starting at $n=0$.",
              "answer": "$(-1)^nx^{2n}/n!$ and $(-1)^n/((2n+1)n!)$.",
              "solutionTr": "Üstel açılımda $-x^2$ kullanılır. $x^{2n}$ teriminin 0 ile 1 arasındaki integrali $1/(2n+1)$ olur.",
              "points": 6,
              "source": {
                "file": "12_Numerical_Integration_2025.pdf",
                "location": "Sayfa 6"
              },
              "id": "cse317-e3-w12-a"
            },
            {
              "label": "b",
              "question": "Find the smallest first omitted index meeting the alternating-series error test. Justify minimality.",
              "answer": "$n=5$, with bound $1/1320$.",
              "solutionTr": "İlk atılan terimin büyüklüğü azalır. $n=4$ için $1/216>0.001$, $n=5$ için $1/1320<0.001$ olur.",
              "points": 8,
              "source": {
                "file": "12_Numerical_Integration_2025.pdf",
                "location": "Sayfa 6–7"
              },
              "id": "cse317-e3-w12-b"
            },
            {
              "label": "c",
              "question": "Evaluate the retained sum to six decimal places. How many terms did you keep?",
              "answer": "$0.747487$, five terms.",
              "solutionTr": "$n=0$ ile $4$ arasını topla. $1-1/3+1/10-1/42+1/216\\approx0.747487$ elde edilir.",
              "points": 6,
              "source": {
                "file": "12_Numerical_Integration_2025.pdf",
                "location": "Sayfa 7"
              },
              "id": "cse317-e3-w12-c"
            }
          ],
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 6–7"
          },
          "isNew": true,
          "period": "final"
        },
        {
          "id": "cse317-e3-q05",
          "type": "multipart",
          "topic": "Romberg Integration",
          "points": 20,
          "stem": "Use the printed trapezoidal values $1.2000,1.1000,1.1038$ for one, two and four panels. Treat these inputs as exact. Round only final results to six decimal places.",
          "parts": [
            {
              "label": "a",
              "question": "Build the first Romberg column and describe the mesh refinement.",
              "answer": "$R_{1,1}=1.2,\\ R_{2,1}=1.1,\\ R_{3,1}=1.1038$. The step halves.",
              "solutionTr": "İlk sütun Composite Trapezoidal değerleridir. Panel sayısı iki katına çıktıkça adım yarıya iner.",
              "points": 8,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 3–7"
              },
              "id": "cse317-e3-q05-a"
            },
            {
              "label": "b",
              "question": "Compute $R_{2,2}$ and $R_{3,2}$.",
              "answer": "$1.066667,\\ 1.105067$.",
              "solutionTr": "İkinci sütunda $R_{2,2}=(4.4-1.2)/3$ ve $R_{3,2}=(4.4152-1.1)/3$ olur.",
              "points": 7,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 4–5, 7–8"
              },
              "id": "cse317-e3-q05-b"
            },
            {
              "label": "c",
              "question": "Which two entries give $R_{3,3}$? Compute it.",
              "answer": "$(16R_{3,2}-R_{2,2})/15=1.107627$ to six decimals.",
              "solutionTr": "Aynı sütundaki iki değeri kullan. $(16(3.3152/3)-3.2/3)/15$ hesaplanır. S. 8’in simgesel satırında yanlışlıkla $R_{3,1}$ yazıyor.",
              "points": 5,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 4–5, 8"
              },
              "id": "cse317-e3-q05-c"
            }
          ],
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 3–8"
          },
          "isNew": true,
          "period": "final"
        },
        {
          "id": "cse317-e3-q02-v2",
          "type": "multipart",
          "topic": "Orthogonal Diagonalization",
          "points": 20,
          "stem": "Let $A=\\begin{bmatrix}2&0&-3\\\\0&3&0\\\\-3&0&2\\end{bmatrix}$. Order the eigenvalues from largest to smallest.",
          "parts": [
            {
              "label": "a",
              "question": "Explain why orthogonal diagonalization applies and factor $\\det(\\lambda I-A)$.",
              "answer": "$A=A^T$, $(\\lambda-3)(\\lambda-5)(\\lambda+1)$.",
              "solutionTr": "Reel simetrik matriste spektral teorem uygulanır. İkinci satırdan açınca $(\\lambda-3)((\\lambda-2)^2-9)$ gelir.",
              "points": 6,
              "source": {
                "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 21–26"
              },
              "id": "cse317-e3-q02-v2-a"
            },
            {
              "label": "b",
              "question": "Find an orthonormal eigenvector for each eigenvalue.",
              "answer": "$v_1=(1,0,-1)^T/\\sqrt2$, $v_2=(0,1,0)^T$, $v_3=(1,0,1)^T/\\sqrt2$.",
              "solutionTr": "İlk ve üçüncü bileşenler 5 için ters, $-1$ için aynı işaretlidir. Her iki vektörü $\\sqrt2$ ile ölçekle. İkinci koordinat doğrultusu 3’e aittir.",
              "points": 9,
              "source": {
                "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 27–30"
              },
              "id": "cse317-e3-q02-v2-b"
            },
            {
              "label": "c",
              "question": "Form $Q$ from these columns. Verify the last eigenvalue by multiplication and give $Q^TAQ$.",
              "answer": "$Q=[v_1\\ v_2\\ v_3]$ with the vectors as columns, $Av_3=-v_3$, $Q^TAQ=\\operatorname{diag}(5,3,-1)$.",
              "solutionTr": "Son vektörle çarpım $(-1,0,-1)^T/\\sqrt2$ olur. S. 29’daki son cümlede işaret hatası vardır. Sütunlar ortonormal olduğu için $Q^TQ=I$.",
              "points": 5,
              "source": {
                "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 29–31"
              },
              "id": "cse317-e3-q02-v2-c"
            }
          ],
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 21–31"
          },
          "isNew": true,
          "period": "final"
        }
      ],
      "period": "final"
    },
    {
      "id": "cse317-e4",
      "number": 4,
      "title": "Final Practice Exam 4 · Least Squares & Selected Topics",
      "totalPoints": 100,
      "questions": [
        {
          "id": "cse317-e4-w09",
          "type": "multipart",
          "topic": "Quadratic Least Squares",
          "points": 20,
          "stem": "Fit $P_2(x)=ax^2+bx+c$ to $(0,1.0000),(0.25,1.2840),(0.50,1.6487),(0.75,2.1170),(1,2.7183)$. Treat these tabulated values as exact and round only the final coefficients.",
          "parts": [
            {
              "label": "a",
              "question": "Write the objective and the stationarity condition for $c$.",
              "answer": "$S=\\sum_{k=1}^{5}(y_k-ax_k^2-bx_k-c)^2$, $\\sum_{k=1}^{5}(y_k-ax_k^2-bx_k-c)=0$.",
              "solutionTr": "$c$ için türevde her hata teriminin çarpanı $-2$ olur. Türevi sıfıra eşitleyip $-2$ ile sadeleştir.",
              "points": 6,
              "source": {
                "file": "07_Interpolation_Approximation_2026.pdf",
                "location": "Sayfa 69–70"
              },
              "id": "cse317-e4-w09-a"
            },
            {
              "label": "b",
              "question": "Write the numerical normal equations in the order of differentiation $c,b,a$.",
              "answer": "$$\\begin{aligned}1.875a+2.5b+5c&=8.768\\\\1.5625a+1.875b+2.5c&=5.4514\\\\1.3828125a+1.5625b+1.875c&=4.4015375\\end{aligned}$$",
              "solutionTr": "İlk satırda hataları, diğer iki satırda $x_k$ ve $x_k^2$ ile çarpılan hataları topla. Sağ taraflar sırasıyla $\\sum y_k$, $\\sum x_ky_k$ ve $\\sum x_k^2y_k$ olur.",
              "points": 8,
              "source": {
                "file": "07_Interpolation_Approximation_2026.pdf",
                "location": "Sayfa 69–71"
              },
              "id": "cse317-e4-w09-b"
            },
            {
              "label": "c",
              "question": "Solve the system and report $P_2$ to four decimal places.",
              "answer": "$P_2(x)\\approx0.8437x^2+0.8642x+1.0051$.",
              "solutionTr": "İkinci satırdan ilk satırın $0.5$ katını, üçüncüden $0.375$ katını çıkar. $0.625(a+b)=1.0674$ ve $0.6796875a+0.625b=1.1135375$ kalır. Farktan $a=0.0461375/0.0546875$ bulunur. Geriye yerine koy. S. 71’deki $0.8432$ ve $0.8647$ katsayıları s. 69 tablosuyla yeniden hesaplanan değerlerden farklıdır.",
              "points": 6,
              "source": {
                "file": "07_Interpolation_Approximation_2026.pdf",
                "location": "Sayfa 69–71"
              },
              "id": "cse317-e4-w09-c"
            }
          ],
          "source": {
            "file": "07_Interpolation_Approximation_2026.pdf",
            "location": "Sayfa 67–71"
          },
          "isNew": true,
          "period": "final"
        },
        {
          "id": "cse317-e4-q03",
          "type": "multipart",
          "topic": "Fixed Point Theorem & Error Bounds",
          "points": 20,
          "stem": "For $x^3+4x^2-10=0$ on $[1,2]$, compare $g_3(x)=\\sqrt{10-x^3}/2$ and $g_4(x)=\\sqrt{10/(4+x)}$. Use $p_0=1.5$. Report decimal results to six places.",
          "parts": [
            {
              "label": "a",
              "question": "Test the interval condition for $g_3$. Does failure prove divergence?",
              "answer": "$g_3(2)=1/\\sqrt2<1$. No.",
              "solutionTr": "Görüntü aralığın dışına taşar. Bu yeterli koşulun sağlanmaması, belirli bir başlangıçtan dizinin ıraksadığını kanıtlamaz.",
              "points": 7,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 61–62, 64, 68"
              },
              "id": "cse317-e4-q03-a"
            },
            {
              "label": "b",
              "question": "Evaluate $p_1$ and $p_2$ for $g_4$. Explain why this map is a contraction on the interval.",
              "answer": "$1.348400,\\ 1.367376$. The image lies inside $[1,2]$ and $\\max|g_4'|=\\sqrt2/10<1$.",
              "solutionTr": "$p_1=\\sqrt{20/11}$ ve $p_2=\\sqrt{10/(4+p_1)}$. Azalan haritanın görüntüsü $[\\sqrt{10/6},\\sqrt2]$. Türev büyüklüğü $\\sqrt{10}/(2(4+x)^{3/2})$ en büyük değerini 1’de alır.",
              "points": 7,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 64–65, 69"
              },
              "id": "cse317-e4-q03-b"
            },
            {
              "label": "c",
              "question": "Use the upper bound $k=5/(4\\sqrt{40})$ from slide 69. Write the a priori error bound for $p_3$ without rounding the input.",
              "answer": "$\\dfrac{k^3}{1-k}\\left|\\sqrt{20/11}-1.5\\right|$.",
              "solutionTr": "S. 72’deki tahminde $n=3$ al. İlk iki değer $p_0$ ve $p_1$ olduğundan farkı son iki yinelemeyle değiştirme.",
              "points": 6,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 61, 65, 69, 72"
              },
              "id": "cse317-e4-q03-c"
            }
          ],
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 60–72"
          },
          "isNew": true,
          "period": "final"
        },
        {
          "id": "cse317-e4-q04",
          "type": "multipart",
          "topic": "Euler Method & Absolute Error",
          "points": 20,
          "stem": "Solve $y'=3y+3t$, $y(0)=1$ using Euler's method with $h=0.1$ up to $t=0.5$. Use $y(t)=4e^{3t}/3-t-1/3$ for comparison. Round only final results to four decimal places.",
          "parts": [
            {
              "label": "a",
              "question": "Write the recurrence and compute $y_1$.",
              "answer": "$y_{k+1}=y_k+0.3(y_k+t_k)$, $y_1=1.3000$.",
              "solutionTr": "$t_k=0.1k$. Her adımda sol uçtaki eğimi kullan. İlk artış $0.3(1+0)=0.3$.",
              "points": 9,
              "source": {
                "file": "11_Numerical_Differentiation_2025.pdf",
                "location": "Sayfa 42–45"
              },
              "id": "cse317-e4-q04-a"
            },
            {
              "label": "b",
              "question": "Compute $y_2$ through $y_5$.",
              "answer": "$1.7200,\\ 2.2960,\\ 3.0748,\\ 4.1172$.",
              "solutionTr": "$y_2=1.3+0.3(1.3+0.1)$, $y_3=1.72+0.3(1.72+0.2)$ ve $y_4=2.296+0.3(2.296+0.3)$. Son adım $3.0748+0.3(3.0748+0.4)=4.11724$.",
              "points": 5,
              "source": {
                "file": "11_Numerical_Differentiation_2025.pdf",
                "location": "Sayfa 45–46"
              },
              "id": "cse317-e4-q04-b"
            },
            {
              "label": "c",
              "question": "Find the absolute errors at the first and last steps. Explain the effect of rounding the last two operands first.",
              "answer": "$E_1=0.0665$, $E_5=1.0250$. Premature rounding gives $1.0251$.",
              "solutionTr": "$y(0.1)\\approx1.36647841$ ve $y(0.5)\\approx5.14225209$. Son fark $5.14225209\\ldots-4.11724$ olur. Basılı değerleri çıkarırsan $5.1423-4.1172=1.0251$ elde edersin.",
              "points": 6,
              "source": {
                "file": "11_Numerical_Differentiation_2025.pdf",
                "location": "Sayfa 44, 46–48"
              },
              "id": "cse317-e4-q04-c"
            }
          ],
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 42–48"
          },
          "isNew": true,
          "period": "final"
        },
        {
          "id": "cse317-e4-w12",
          "type": "multipart",
          "topic": "Open Newton-Cotes Rules",
          "points": 20,
          "stem": "Approximate $\\int_0^{\\pi/4}\\sin x\\,dx$ using open Newton-Cotes formulas. Keep full precision and report approximations and errors to eight decimal places.",
          "parts": [
            {
              "label": "a",
              "question": "Find the step and interior nodes for $M=2$ and $M=3$.",
              "answer": "$M=2$: $h=\\pi/16$, nodes $h,2h,3h$. $M=3$: $h=\\pi/20$, nodes $h,2h,3h,4h$.",
              "solutionTr": "Uçlar kullanılmaz. $M+1$ iç düğüm için $M+2$ eşit aralık gerekir. $\\pi/4$ uzunluğunu sırasıyla 4 ve 5’e böl.",
              "points": 6,
              "source": {
                "file": "12_Numerical_Integration_2025.pdf",
                "location": "Sayfa 33–34, 38"
              },
              "id": "cse317-e4-w12-a"
            },
            {
              "label": "b",
              "question": "Compute both quadrature estimates, stating the weights.",
              "answer": "$Q_2=0.29285866,\\ Q_3=0.29286923$",
              "solutionTr": "$s_j=\\sin(jh)$ olsun. İlk adımla $4h(2s_1-s_2+2s_3)/3\\approx0.29285866$. İkinci adımla $5h(11s_1+s_2+s_3+11s_4)/24\\approx0.29286923$.",
              "points": 8,
              "source": {
                "file": "12_Numerical_Integration_2025.pdf",
                "location": "Sayfa 33, 38"
              },
              "id": "cse317-e4-w12-b"
            },
            {
              "label": "c",
              "question": "Compare the absolute errors against $1-\\sqrt{2}/2$. Which estimate is closer?",
              "answer": "$0.00003456$ and $0.00002399$. $M=3$ is closer.",
              "solutionTr": "Tam integral $1-\\sqrt{2}/2\\approx0.2928932188$ olur. Yuvarlamadan alınan mutlak farklar sırasıyla $0.00003456$ ve $0.00002399$ olduğundan ikinci hata küçüktür.",
              "points": 6,
              "source": {
                "file": "12_Numerical_Integration_2025.pdf",
                "location": "Sayfa 34, 38–39"
              },
              "id": "cse317-e4-w12-c"
            }
          ],
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 32–34, 38–39"
          },
          "isNew": true,
          "period": "final"
        },
        {
          "id": "cse317-e4-q05",
          "type": "multipart",
          "topic": "Gershgorin Disks & Eigenvalue Location",
          "points": 20,
          "stem": "Use the Gershgorin circle theorem for $A=\\begin{bmatrix}4&1&1\\\\0&2&1\\\\-2&0&9\\end{bmatrix}$.",
          "parts": [
            {
              "label": "a",
              "question": "Find each center and radius using row sums.",
              "answer": "Centers $4,2,9$. Radii $2,1,2$.",
              "solutionTr": "Merkez köşegen elemanıdır. Diğer elemanların mutlak değerlerini satırda topla. Son satır için $|-2|+|0|=2$.",
              "points": 6,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 22–24"
              },
              "id": "cse317-e4-q05-a"
            },
            {
              "label": "b",
              "question": "Write the three disk inequalities. Determine which disks intersect.",
              "answer": "$|z-4|\\le2,\\ |z-2|\\le1,\\ |z-9|\\le2$. Only the first two intersect.",
              "solutionTr": "Merkez uzaklıklarını yarıçap toplamlarıyla karşılaştır. İlk ikisi için $2<3$. Üçüncüyle uzaklıklar $5>4$ ve $7>3$ olur.",
              "points": 9,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 22–25"
              },
              "id": "cse317-e4-q05-b"
            },
            {
              "label": "c",
              "question": "How many eigenvalues, counted with multiplicity, lie in each connected component? Can you assign one to each of the first two disks separately by this theorem?",
              "answer": "Two in the first union and one in the isolated disk. No.",
              "solutionTr": "Ayrık grup kuralı ilk iki diskin birleşimine iki özdeğer verir. Kesişen disklerin her birinde tam olarak bir özdeğer olduğu sonucu çıkmaz.",
              "points": 5,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 22–25"
              },
              "id": "cse317-e4-q05-c"
            }
          ],
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 21–25"
          },
          "isNew": true,
          "period": "final"
        }
      ],
      "period": "final"
    },
    {
      "id": "cse317-e5",
      "number": 5,
      "title": "Final Practice Exam 5 · Weeks 10–14",
      "totalPoints": 100,
      "questions": [
        {
          "id": "cse317-e5-w10",
          "type": "multipart",
          "topic": "Newton-Raphson & Root Verification",
          "points": 20,
          "stem": "Use the polynomial $f(x)=x^3-5x^2+5x+9$ exactly as printed on slide 49. Keep full precision and report iterates to five decimal places.",
          "parts": [
            {
              "label": "a",
              "question": "Can $-1$ and $3$ be classified as simple or multiple roots? Check both values.",
              "answer": "Neither is a root. $f(-1)=-2$, $f(3)=6$.",
              "solutionTr": "Yerine koyunca $-1-5-5+9=-2$ ve $27-45+15+9=6$ bulunur. Kök katını incelemek için önce $f(p)=0$ sağlanmalıdır.",
              "points": 6,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 35–36, 49"
              },
              "id": "cse317-e5-w10-a"
            },
            {
              "label": "b",
              "question": "Write the Newton update and compute two steps from $p_0=-1.3$.",
              "answer": "$p_{k+1}=p_k-f(p_k)/(3p_k^2-10p_k+5)$, $p_1=-0.94686$, $p_2=-0.88474$.",
              "solutionTr": "$f'(x)=3x^2-10x+5$. İlk adım $-1.3-(-8.147)/23.07$ olur. Yuvarlamadan aynı kuralı tekrarla.",
              "points": 8,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 29, 49"
              },
              "id": "cse317-e5-w10-b"
            },
            {
              "label": "c",
              "question": "Restart at $p_0=2.6$. Compute two steps and explain the size of the first step.",
              "answer": "$p_1=10.62222$, $p_2=7.68688$. The derivative is small in magnitude.",
              "solutionTr": "$f(2.6)=5.776$, $f'(2.6)=-0.72$ olduğundan düzeltme $-5.776/0.72$ olur. İlk adımda $2.6+5.776/0.72$ bulunur. İkinci adım için aynı formülü bu değere uygula.",
              "points": 6,
              "source": {
                "file": "10_Root_finding_2025.pdf",
                "location": "Sayfa 29, 49"
              },
              "id": "cse317-e5-w10-c"
            }
          ],
          "source": {
            "file": "10_Root_finding_2025.pdf",
            "location": "Sayfa 29, 35–36, 49"
          },
          "isNew": true,
          "period": "final"
        },
        {
          "id": "cse317-e5-q02",
          "type": "multipart",
          "topic": "Five-Point & Endpoint Differentiation",
          "points": 20,
          "stem": "Use the tabulated values $10.889365,12.703199,14.778112,17.148957,19.855030$ at $x=1.8,1.9,2.0,2.1,2.2$ respectively. Treat the data as exact. Report six decimal places.",
          "parts": [
            {
              "label": "a",
              "question": "Estimate the first derivative at 2 using the fourth-order central formula.",
              "answer": "$22.166999$.",
              "solutionTr": "Artan düğüm sırasıyla $(1,-8,0,8,-1)$ ağırlıklarını kullan. $(10.889365-8(12.703199)+8(17.148957)-19.855030)/1.2$ elde edilir.",
              "points": 8,
              "source": {
                "file": "11_Numerical_Differentiation_2025.pdf",
                "location": "Sayfa 11, 22"
              },
              "id": "cse317-e5-q02-a"
            },
            {
              "label": "b",
              "question": "Estimate the second derivative at 2 using all five nodes. State the truncation order.",
              "answer": "$29.556175$, $O(h^4)$.",
              "solutionTr": "Ağırlıklar $(-1,16,-30,16,-1)$, payda $12h^2=0.12$. Ağırlıklı toplam $3.546741$ olur.",
              "points": 6,
              "source": {
                "file": "11_Numerical_Differentiation_2025.pdf",
                "location": "Sayfa 11, 22, 24–25"
              },
              "id": "cse317-e5-q02-b"
            },
            {
              "label": "c",
              "question": "Use a forward three-point formula at 1.8. Compare it with the two-point forward estimate.",
              "answer": "$16.832945$ versus $18.138340$.",
              "solutionTr": "İlk üç değere $(-3,4,-1)/(2h)$ uygula. İki noktayla $(12.703199-10.889365)/0.1$ hesaplanır. Merkezî beş nokta için sol tarafta veri yoktur.",
              "points": 6,
              "source": {
                "file": "11_Numerical_Differentiation_2025.pdf",
                "location": "Sayfa 11–12, 31–34"
              },
              "id": "cse317-e5-q02-c"
            }
          ],
          "source": {
            "file": "11_Numerical_Differentiation_2025.pdf",
            "location": "Sayfa 11–13, 22–25, 31–34"
          },
          "isNew": true,
          "period": "final"
        },
        {
          "id": "cse317-e5-q03",
          "type": "multipart",
          "topic": "Degree of Precision & Closed Newton-Cotes",
          "points": 20,
          "stem": "For $I=\\int_0^2 x^4\\,dx$, use a single panel for each rule. Give exact fractions.",
          "parts": [
            {
              "label": "a",
              "question": "Compute $I$ and the Simpson one-third estimate. Why can they differ?",
              "answer": "$I=32/5$, $Q=20/3$. The degree of precision is 3.",
              "solutionTr": "$x^5/5$ ifadesini uçlarda değerlendir. $h=1$ ile $(0+4\\cdot1+16)/3=20/3$. Dördüncü derecede tamlık garantisi yoktur.",
              "points": 7,
              "source": {
                "file": "12_Numerical_Integration_2025.pdf",
                "location": "Sayfa 16, 23, 26–27"
              },
              "id": "cse317-e5-q03-a"
            },
            {
              "label": "b",
              "question": "Use the closed three-eighths rule. Give the step and the estimate.",
              "answer": "$h=2/3$, $Q=176/27$.",
              "solutionTr": "İç düğümler $2/3$ ve $4/3$ olur. $3h/8=1/4$ ile $(3\\cdot16/81+3\\cdot256/81+16)/4=176/27$ elde edilir.",
              "points": 7,
              "source": {
                "file": "12_Numerical_Integration_2025.pdf",
                "location": "Sayfa 26, 31"
              },
              "id": "cse317-e5-q03-b"
            },
            {
              "label": "c",
              "question": "Apply the closed $M=4$ rule. Compute $I-Q$ for this polynomial.",
              "answer": "$h=1/2$, $Q=32/5$, $I-Q=0$.",
              "solutionTr": "$2h/45=1/45$ ve ağırlıklar $7,32,12,32,7$. Toplam $(0+2+12+162+112)/45=32/5$ olur.",
              "points": 6,
              "source": {
                "file": "12_Numerical_Integration_2025.pdf",
                "location": "Sayfa 26, 31"
              },
              "id": "cse317-e5-q03-c"
            }
          ],
          "source": {
            "file": "12_Numerical_Integration_2025.pdf",
            "location": "Sayfa 16, 23, 26–27, 31"
          },
          "isNew": true,
          "period": "final"
        },
        {
          "id": "cse317-e5-q04",
          "type": "multipart",
          "topic": "Dominant Eigenvalue & Power Method",
          "points": 20,
          "stem": "For $A=\\begin{bmatrix}3&6\\\\2&2\\end{bmatrix}$ start with $x_0=(1,1)^T$. Use normalization by the signed component of largest magnitude. Give exact fractions.",
          "parts": [
            {
              "label": "a",
              "question": "Determine the eigenvalues and identify the dominant one.",
              "answer": "$6,-1$. The dominant eigenvalue is $6$.",
              "solutionTr": "Karakteristik denklem $(3-\\lambda)(2-\\lambda)-12=(\\lambda-6)(\\lambda+1)=0$ verir. $|6|>|-1|$ olur.",
              "points": 5,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 28–30"
              },
              "id": "cse317-e5-q04-a"
            },
            {
              "label": "b",
              "question": "Find $\\rho_1,x_1$ and $\\rho_2,x_2$.",
              "answer": "$\\rho_1=9$, $x_1=(1,4/9)^T$, $\\rho_2=17/3$, $x_2=(1,26/51)^T$.",
              "solutionTr": "$Ax_0=(9,4)^T$ vektörünü 9’a böl. $Ax_1=(17/3,26/9)^T$ vektörünü de $17/3$ ile böl.",
              "points": 10,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 29, 42–45"
              },
              "id": "cse317-e5-q04-b"
            },
            {
              "label": "c",
              "question": "Compute both relative errors against the dominant eigenvalue.",
              "answer": "$1/2$ and $1/18$.",
              "solutionTr": "İlk hata $|9-6|/6=1/2$, ikinci hata $|17/3-6|/6=1/18$ olur.",
              "points": 5,
              "source": {
                "file": "13_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 28–30, 45–47"
              },
              "id": "cse317-e5-q04-c"
            }
          ],
          "source": {
            "file": "13_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 28–30, 42–47"
          },
          "isNew": true,
          "period": "final"
        },
        {
          "id": "cse317-e5-q05-v2",
          "type": "multipart",
          "topic": "Shifted Inverse Power Method",
          "points": 20,
          "stem": "For $A=\\begin{bmatrix}9&7\\\\7&9\\end{bmatrix}$, $q=12$ and $x_0=(1,0)^T$, solve $(qI-A)y=x_k$. Divide by the signed component of largest magnitude. Use exact fractions.",
          "parts": [
            {
              "label": "a",
              "question": "Write the coefficient matrix and derive the eigenvalue recovery formula using the signed scale $\\rho$.",
              "answer": "$\\begin{bmatrix}3&-7\\\\-7&3\\end{bmatrix}$, $\\mu\\approx12-1/\\rho$.",
              "solutionTr": "$Av=\\mu v$ ise $(12I-A)v=(12-\\mu)v$. Ters dönüşümde özdeğer $1/(12-\\mu)$ olur.",
              "points": 4,
              "source": {
                "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 3–5, 9–12"
              },
              "id": "cse317-e5-q05-v2-a"
            },
            {
              "label": "b",
              "question": "Compute the first solution, normalized vector and estimate.",
              "answer": "$y=(-3,-7)^T/40,\\ x_1=(3/7,1)^T,\\ \\mu_1=124/7$.",
              "solutionTr": "Determinant $9-49=-40$. İlk sütundan $y$ bulunur. Ölçek $-7/40$ olduğundan $12+40/7$ elde edilir.",
              "points": 10,
              "source": {
                "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 10–12"
              },
              "id": "cse317-e5-q05-v2-b"
            },
            {
              "label": "c",
              "question": "Repeat for two more steps and state the limiting eigenvalue suggested by the estimates.",
              "answer": "$x_2=(1,21/29)^T,\\ \\mu_2=488/29$. $x_3=(117/133,1)^T,\\ \\mu_3=2176/133$. Target $16$.",
              "solutionTr": "İkinci sistem $(-29/140,-3/20)^T$, üçüncü sistem $(-117/580,-133/580)^T$ verir. Ölçekler $-29/140$ ve $-133/580$. Tahminler $16.8276$ ve $16.3609$ olup 12’ye en yakın özdeğer 16’ya yönelir.",
              "points": 6,
              "source": {
                "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
                "location": "Sayfa 12–14"
              },
              "id": "cse317-e5-q05-v2-c"
            }
          ],
          "source": {
            "file": "14_Symmetric_Eigenvalue_Problem_2025.pdf",
            "location": "Sayfa 3–5, 9–14"
          },
          "isNew": true,
          "period": "final"
        }
      ],
      "period": "final"
    }
  ],
  "cheatSheet": []
};
