window.COURSE_DATA = window.COURSE_DATA || {};
window.COURSE_DATA.cse309 = {
  "schemaVersion": 1,
  "summaries": [
    {
      "id": "cse309-sum-01",
      "file": "Presentations/Lecture #1.pptx",
      "title": "01 — Computers, Evolution, Embedded/ARM & Performance Issues",
      "period": "midterm",
      "isNew": false,
      "topics": [
        {
          "text": "Part 1: Computer Architecture vs. Computer Organization, Structure vs. Function ve dört temel bilgisayar işlevi (data processing, data storage, data movement, control)",
          "range": "Slayt 2–18",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 10–18"
          },
          "isNew": false
        },
        {
          "text": "Bilgisayar tarihçesi, IAS (von Neumann) makinesi yapısı, 40-bit kelime biçimi, kayıtçılar ve 21 komutluk Table 1.1 komut kümesi",
          "range": "Slayt 19–28",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 23–28"
          },
          "isNew": false
        },
        {
          "text": "1–6. nesil teknolojileri (Table 1.2), Integrated Circuits, Moore's Law, IBM System/360 ve Intel x86 evrimi",
          "range": "Slayt 29–54",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 29–54"
          },
          "isNew": false
        },
        {
          "text": "Embedded systems, IoT, deeply embedded systems, ARM Cortex-A / R / M mimarileri ve Cloud Computing temelleri",
          "range": "Slayt 55–66",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 55–66"
          },
          "isNew": false
        },
        {
          "text": "Part 2: Designing for Performance, Performance Balance, Multicore, MICs, GPGPUs ve güç/yoğunluk sınırları",
          "range": "Slayt 67–78",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 69–78"
          },
          "isNew": false
        },
        {
          "text": "Amdahl's Law, Little's Law, sistem saati, MIPS/MFLOPS hız metrikleri ve Table 2.1 performans faktörleri",
          "range": "Slayt 79–84",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 79–84"
          },
          "isNew": false
        },
        {
          "text": "Ortalama hesaplama: Arithmetic Mean (AM), Harmonic Mean (HM) ve Geometric Mean (GM) karşılaştırmaları (Table 2.2–2.4)",
          "range": "Slayt 85–90",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 85–90"
          },
          "isNew": false
        },
        {
          "text": "Benchmark ilkeleri, SPEC hız/oran/güç metrikleri ve SPEC CPU2017 referans makine sonuçları",
          "range": "Slayt 91–100",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 91–100"
          },
          "isNew": false
        }
      ],
      "definitions": [
        {
          "termEn": "Computer Architecture (ISA)",
          "textTr": "Programcıya görünür olan ve programın mantıksal yürütülmesini doğrudan etkileyen sistem özellikleridir (instruction set, veri tipleri için bit sayısı, I/O mekanizmaları ve bellek adresleme teknikleri).",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 10"
          },
          "isNew": false
        },
        {
          "termEn": "Computer Organization",
          "textTr": "Mimari özellikleri gerçekleştiren operasyonel birimler ve bunlar arasındaki bağlantılardır; kontrol sinyalleri, çevre birimi arayüzleri ve kullanılan bellek teknolojisi gibi programcıya saydam donanım ayrıntılarını içerir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 10"
          },
          "isNew": false
        },
        {
          "termEn": "Structure and Function",
          "textTr": "Structure bileşenlerin birbirine bağlanma biçimidir; Function ise her bir bileşenin bu yapı içindeki çalışma işlevidir (data processing, data storage, data movement, control).",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 12–13"
          },
          "isNew": false
        },
        {
          "termEn": "Processor vs. Core",
          "textTr": "Core, bir silikon yonga üzerindeki bağımsız bir işleme birimidir (ALU, control unit ve registers içerir); Processor (CPU) ise bir veya daha fazla core içeren fiziksel silikon parçasıdır.",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 17"
          },
          "isNew": false
        },
        {
          "termEn": "Cache Memory",
          "textTr": "İşlemci ile main memory arasında yer alan, daha küçük ve hızlı çok katmanlı (L1, L2, L3) bellektir; yakın gelecekte kullanılması muhtemel verileri tutarak erişimi hızlandırır.",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 18"
          },
          "isNew": false
        },
        {
          "termEn": "IAS Registers",
          "textTr": "MAR (bellek adresi), MBR (bellek/IO veri tamponu), IR (8-bit opcode), IBR (40-bit kelimedeki sağ 20-bit komut tamponu), PC (sonraki komut çifti adresi), AC ve MQ (geçici ALU operand/sonuç kayıtçıları).",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 26"
          },
          "isNew": false
        },
        {
          "termEn": "ARM Cortex-A / Cortex-R / Cortex-M",
          "textTr": "Cortex-A uygulama işlemcisidir (MMU içerir, tam işletim sistemleri). Cortex-R gerçek zamanlı ve düşük gecikmeli gömülü sistemler içindir (MPU içerir, genellikle MMU yok, ör. otomotiv frenleme). Cortex-M düşük güç/maliyetli mikrodenetleyici ailesidir (yalnızca Thumb-2, MPU var, MMU yok).",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 62"
          },
          "isNew": false
        },
        {
          "termEn": "Amdahl's Law",
          "textTr": "Bir programın yalnızca $f$ payı $N$ kat hızlandırılabiliyorsa, seri $(1-f)$ payı nedeniyle toplam hızlanmanın sınırlı kalacağını ifade eden yasadır.",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 79–81"
          },
          "isNew": false
        },
        {
          "termEn": "Little's Law",
          "textTr": "Kararlı durumdaki (steady state) ve sızıntısız bir kuyruk sisteminde ortalama öğe sayısının ($L$), varış hızı ($\\lambda$) ile sistemde geçirilen ortalama sürenin ($W$) çarpımına eşit olmasıdır.",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 82"
          },
          "isNew": false
        },
        {
          "termEn": "SPEC Speed vs. Rate Metric",
          "textTr": "Speed metric tek bir görevin tamamlanma süresini ölçer; Rate metric belirli sürede kaç görevin tamamlandığını (throughput/capacity) ölçer ve çoklu işlemcilerden yararlanır.",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 98"
          },
          "isNew": false
        }
      ],
      "formulas": [
        {
          "expr": "$$\\text{Speedup} = \\frac{T(1-f) + Tf}{T(1-f) + \\frac{Tf}{N}} = \\frac{1}{(1-f) + \\frac{f}{N}}$$",
          "noteTr": "$f$: paralel/hızlandırılan pay, $N$: işlemci veya hızlanma çarpanı. $N \\to \\infty$ iken üst sınır $\\frac{1}{1-f}$ olur.",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 80–81"
          },
          "isNew": false
        },
        {
          "expr": "$$L = \\lambda W$$",
          "noteTr": "Little's Law: $L$ sistemdeki ortalama öğe sayısı, $\\lambda$ ortalama varış hızı, $W$ öğenin sistemde geçirdiği ortalama süre.",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 82"
          },
          "isNew": false
        },
        {
          "expr": "$$\\text{MIPS} = \\frac{\\text{Instructions Executed}}{\\text{Execution Time (s)} \\times 10^6}$$",
          "noteTr": "Saniyede milyon komut yürütme hızı; benzer biçimde MFLOPS kayan noktalı işlem hızını verir (ör. $10^8$ FP işlem / $2\\text{ s} = 50$ MFLOPS).",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 84, 88"
          },
          "isNew": false
        },
        {
          "expr": "$$\\text{AM} = \\frac{1}{n}\\sum_{i=1}^{n} x_i, \\quad \\text{HM} = \\frac{n}{\\sum_{i=1}^{n} \\frac{1}{x_i}}$$",
          "noteTr": "Yürütme süreleri (execution time) için Arithmetic Mean (AM), hızlar (rates: MIPS, MFLOPS) için Harmonic Mean (HM) doğru sıralamayı verir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 87–88"
          },
          "isNew": false
        },
        {
          "expr": "$$\\text{GM} = \\left(\\prod_{i=1}^{n} x_i\\right)^{1/n}$$",
          "noteTr": "Normalize edilmiş oranların karşılaştırılmasında referans makineden bağımsız sıralama sağlamak için Geometric Mean (GM) kullanılır.",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 85, 89–90"
          },
          "isNew": false
        }
      ],
      "highlights": [
        {
          "textTr": "Çarpma komutunun (multiply instruction) komut kümesinde yer alıp almayacağı architecture kararıdır; özel bir çarpma birimiyle mi yoksa tekrarlı toplama birimiyle mi gerçekleneceği organization kararıdır.",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 10"
          },
          "isNew": false
        },
        {
          "textTr": "IAS bellek kelimesi 40 bit uzunluğundadır ve tek bir komut kelimesi iki adet 20-bit komut taşır (her biri 8-bit opcode + 12-bit address; toplam $2^{12} = 4096$ adreslenebilir kelime).",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 25, 28"
          },
          "isNew": false
        },
        {
          "textTr": "Table 1.1 IAS opcode'ları: `00000001` (`01`) `LOAD M(X)`, `00000010` (`02`) `LOAD -M(X)`, `00100001` (`21`) `STOR M(X)`, `00001111` (`0F`) `JUMP+ M(X,0:19)`.",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 28"
          },
          "isNew": false
        },
        {
          "textTr": "Table 2.2 örneğinde MFLOPS hızlarının AM ortalaması Computer C'yi B'den hızlı göstererek hatalı sıralama üretir; toplam süre sıralamasıyla tutarlı tek hız ortalaması Harmonic Mean (HM)'dir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 88"
          },
          "isNew": false
        },
        {
          "textTr": "Table 2.3 ve 2.4'te normalize edilmiş sürelerde AM seçilen referans makineye göre sıralamayı değiştirebilir; GM ise referans seçiminden bağımsızdır.",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 89–90"
          },
          "isNew": false
        },
        {
          "textTr": "Table 1.2 (Computer Generations): 1. nesil (1946–1957, Vacuum tube, 40.000 ops/s), 2. nesil (1957–1964, Transistor, 200.000 ops/s), 3. nesil (1965–1971, SSI/MSI, 1.000.000 ops/s), 4. nesil (1972–1977, LSI, 10.000.000 ops/s), 5. nesil (1978–1991, VLSI, 100.000.000 ops/s) ve 6. nesil (1991–, ULSI, >1.000.000.000 ops/s).",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 30"
          },
          "isNew": true
        },
        {
          "textTr": "Fig 2.1 (Typical I/O Device Data Rates): Tipik veri aktarım hızları — Keyboard (~$10^2$ bps), Mouse (~$3\\times 10^2$ bps), Scanner / Laser printer (~$10^7$ bps), Optical disc (~$5\\times 10^8$ bps), Hard disk (~$10^9$ bps), Wi-Fi / Graphics display (~$10^{10}$ bps) ve Ethernet (~$10^{11}$ bps).",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 73"
          },
          "isNew": true
        },
        {
          "textTr": "Table 2.1 (Performance Factors & System Attributes): Sistem bileşenlerinin performans parametrelerine etkisi — ISA ($I_c, p$), Compiler ($I_c, p, m$), Processor implementation ($p, \\tau$) ve Cache/memory hierarchy ($k, \\tau$).",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 84"
          },
          "isNew": true
        },
        {
          "textTr": "Fig 2.7 (SPEC Evaluation Flowchart): SPEC değerlendirme akışında her benchmark programı 3 kez çalıştırılır, medyan (median) süre seçilir, $\\text{Ratio} = T_{\\text{ref}} / T_{\\text{SUT}}$ oranı hesaplanır ve tüm program oranlarının Geometric Mean değeri alınır.",
          "period": "midterm",
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 99"
          },
          "isNew": true
        }
      ]
    },
    {
      "id": "cse309-sum-02",
      "file": "Presentations/Lecture #2.pptx",
      "title": "02 — Number Systems, Computer Arithmetic & Digital Logic",
      "period": "midterm",
      "isNew": false,
      "topics": [
        {
          "text": "Part 1: Positional number systems, decimal/binary/hexadecimal dönüşümleri (tam ve kesirli sayılar) ve radix complements",
          "range": "Slayt 2–39",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 5–39"
          },
          "isNew": false
        },
        {
          "text": "Part 2: ALU, sign-magnitude, two's complement temsili, sign extension, toplama/çıkarma taşma (overflow) kuralı ve fixed-point",
          "range": "Slayt 40–60",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 47–60"
          },
          "isNew": false
        },
        {
          "text": "İşaretsiz çarpma, Booth's algorithm (işaretli two's complement çarpma) ve restoring division mantığı",
          "range": "Slayt 61–72",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 61–72"
          },
          "isNew": false
        },
        {
          "text": "Floating-point ilkeleri, biased exponent, IEEE 754 (binary32/binary64/binary128), özel değerler ve aritmetik işlemler (Table 10.3–10.6)",
          "range": "Slayt 73–99",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 73–99"
          },
          "isNew": false
        },
        {
          "text": "Part 3: Boolean algebra, temel mantık kapıları (gates), combinational circuits, Karnaugh maps (K-map) ve Quine-McCluskey sadeleştirmesi",
          "range": "Slayt 100–127",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 102–127"
          },
          "isNew": false
        },
        {
          "text": "Multiplexers (MUX), Decoders, ROM, Half/Full Adders, Ripple-Carry vs. Carry Lookahead Adders",
          "range": "Slayt 128–141",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 128–141"
          },
          "isNew": false
        },
        {
          "text": "Sequential circuits: Flip-Flops, Registers, Ripple ve Synchronous Counters",
          "range": "Slayt 142–166",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 142–166"
          },
          "isNew": false
        }
      ],
      "definitions": [
        {
          "termEn": "Twos Complement",
          "textTr": "$n$-bit işaretli tamsayı temsilinde tek bir sıfır gösterimi vardır; negatif sayı, pozitif karşılığının bitlerinin tersi alınıp 1 eklenerek elde edilir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 47, 52"
          },
          "isNew": false
        },
        {
          "termEn": "Sign Extension",
          "textTr": "Two's complement bir sayının bit uzunluğunu artırırken sayısal değeri korumak için yeni sol bit pozisyonlarını orijinal işaret bitiyle (pozitifte `0`, negatifte `1`) doldurma işlemidir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 50"
          },
          "isNew": false
        },
        {
          "termEn": "Booth's Algorithm",
          "textTr": "Two's complement işaretli sayıları doğrudan çarpan ve ardışık 1 veya 0 bloklarını atlayarak toplama/çıkarma sayısını azaltan çarpma algoritmasıdır; $Q_0, Q_{-1}$ bit çiftini inceler.",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 66–68"
          },
          "isNew": false
        },
        {
          "termEn": "Biased Representation",
          "textTr": "Floating-point üs alanında gerçek üssü elde etmek için depolanan değerden sabit bir `bias` değerinin çıkarıldığı temsil biçimidir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 73"
          },
          "isNew": false
        },
        {
          "termEn": "Multiplexer (MUX)",
          "textTr": "Seçim hatları (select lines, ör. $S_1, S_0$) aracılığıyla birden çok veri girişinden yalnızca birini çıkışa aktaran combinational devredir (ör. PC kaynağı seçimi).",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 129–131"
          },
          "isNew": false
        },
        {
          "termEn": "Decoder",
          "textTr": "$n$-bit giriş kodunu en fazla $2^n$ ayrı çıkış hattından yalnızca birini etkinleştirecek şekilde çözen devredir (ör. bellek yongası seçimi / address decoding).",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 133"
          },
          "isNew": false
        },
        {
          "termEn": "Carry Lookahead Adder",
          "textTr": "Ripple-carry toplayıcısında her basamağın bir önceki carry bitini beklemesinden doğan gecikmeyi azaltmak için carry bitlerini önceden paralel hesaplayan yapıdır.",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 141"
          },
          "isNew": false
        },
        {
          "termEn": "Flip-Flop",
          "textTr": "İki kararlı duruma sahip en temel sequential devredir; 1 bit bilgi saklar ve durumu girişlerle önceki duruma bağlıdır.",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 143–144"
          },
          "isNew": false
        }
      ],
      "formulas": [
        {
          "expr": "$$[-2^{n-1},\\; 2^{n-1} - 1]$$",
          "noteTr": "$n$-bit two's complement tamsayı aralığı. Ör. $n=8$ için $[-128, +127]$ ve tek sıfır temsili.",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 47"
          },
          "isNew": false
        },
        {
          "expr": "$$\\text{Bias} = 2^{k-1} - 1$$",
          "noteTr": "$k$-bit üs alanı için bias: IEEE 754 binary32 ($k=8$) için $127$, binary64 ($k=11$) için $1023$, binary128 ($k=15$) için $16383$.",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 73, 83"
          },
          "isNew": false
        },
        {
          "expr": "$$X \\pm Y = (X_S B^{X_E - Y_E} \\pm Y_S) \\times B^{Y_E} \\quad (X_E \\le Y_E)$$",
          "noteTr": "Floating-point toplama/çıkarma için üsler eşitlenir (küçük üslü sayı sağa kaydırılır); çarpma: üsler toplanır, bölme: üsler çıkarılır.",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 89"
          },
          "isNew": false
        },
        {
          "expr": "$$S = (X \\oplus Y) \\oplus C_{\\text{in}}, \\quad C_{\\text{out}} = XY + C_{\\text{in}}(X \\oplus Y)$$",
          "noteTr": "Full adder mantık denklemleri; half adder ise $C_{\\text{in}}$ olmadan 2 girişten sum ve carry üretir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 138–140"
          },
          "isNew": false
        }
      ],
      "highlights": [
        {
          "textTr": "Two's complement toplama taşma (overflow) kuralı: aynı işaretli iki sayı (ikisi de pozitif veya ikisi de negatif) toplandığında sonuç zıt işaretli çıkarsa overflow oluşur; farklı işaretli toplama asla overflow üretmez.",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 47"
          },
          "isNew": false
        },
        {
          "textTr": "IEEE 754 binary32: 1 sign + 8 exponent (bias 127, normal aralık $-126 \\dots +127$) + 23 trailing significand biti (~$10^{-38}$ ila $10^{+38}$); binary64: 1 + 11 (bias 1023) + 52 bit (~$10^{-308}$ ila $10^{+308}$).",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 82–83"
          },
          "isNew": false
        },
        {
          "textTr": "IEEE 754 özel değerleri: tüm 0'lı üs ve tüm 1'li üs alanları sıfır, subnormal, sonsuz (infinity) ve NaN gibi özel değerleri temsil etmek için ayrılır.",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 86"
          },
          "isNew": false
        },
        {
          "textTr": "4-bit ve üstü ripple-carry toplayıcılarda her full adder aşamasının kapı gecikmesi birikir; büyük toplayıcılarda carry lookahead bu birikimli gecikmeyi çözer.",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 141"
          },
          "isNew": false
        },
        {
          "textTr": "Adres çözmede 2-to-4 decoder ile üst 2 adres biti kullanılarak 4 adet $256 \\times 8$-bit RAM yongasından tek bir 1 KB adres alanı oluşturulabilir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 133"
          },
          "isNew": false
        },
        {
          "textTr": "Fig 10.12–10.13 (Booth's Algorithm): Başlangıçta $A=0, Q_{-1}=0$ atanır; $(Q_0, Q_{-1})$ bit çifti `10` ise $A \\leftarrow A - M$, `01` ise $A \\leftarrow A + M$, `00`/`11` ise işlem yapılmaz; ardından $(A, Q, Q_{-1})$ üzerinde Arithmetic Shift Right uygulanır ($7 \\times 3$ örneğinde 4 çevrimde `0001 0101` = 21 elde edilir).",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 66–67"
          },
          "isNew": true
        },
        {
          "textTr": "Fig 10.16–10.17 (Restoring Unsigned Division): Her adımda $(A, Q)$ sola kaydırılır (Shift Left) ve $A \\leftarrow A - M$ hesaplanır; $A < 0$ ise $Q_0 \\leftarrow 0$ yapılıp $A \\leftarrow A + M$ ile geri yükleme (restore) yapılır, aksi halde $Q_0 \\leftarrow 1$ atanır; $n$ adım sonunda bölüm $Q$, kalan $A$ kayıtçısında kalır ($7/3 \\Rightarrow Q=2, A=1$).",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 70–71"
          },
          "isNew": true
        },
        {
          "textTr": "Table 10.5 & 10.7 ve Fig 10.22–10.24 (IEEE 754 NaN ve FP Çarpma/Bölme Bias Kuralı): `qNaN` (üs tüm 1, fraction ilk biti `1`) ve `sNaN` (ilk bit `0`) ayrılır; `qNaN` üreten işlemler `sNaN` içeren işlemler, $(\\pm\\infty)-(\\pm\\infty)$, $0\\times\\infty$, $0/0$, $\\infty/\\infty$, $x \\text{ REM } 0$, $\\infty \\text{ REM } y$ ve $x<0$ için $\\sqrt{x}$ şeklindedir. FP çarpmada üsler toplanıp bias çıkarılır (`Add Exponents -> Subtract Bias`), bölmede üsler çıkarılıp bias eklenir (`Subtract Exponents -> Add Bias`).",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 86–88, 90–92, 97"
          },
          "isNew": true
        },
        {
          "textTr": "Fig 11.27 & Fig 11.31 (Flip-Flops & 3-Bit J-K Synchronous Counter): S-R flip-flop'ta `11` girişi tanımsız, J-K flip-flop'ta `11` toggle ($\\overline{Q_n}$), D flip-flop'ta $Q_{n+1}=D$ olur; 3-bit senkron J-K sayıcı giriş denklemleri $J_A=K_A=1$, $J_B=K_B=A$, $J_C=K_C=BA$ şeklindedir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 156, 161"
          },
          "isNew": true
        },
        {
          "textTr": "Table 11.11 & Fig 11.34 (PLD / PLA / PAL / CPLD / FPGA): PLA programlanabilir AND + programlanabilir OR, PAL ise programlanabilir AND + sabit OR dizisine sahiptir; tipik FPGA mantık bloğu 4-girişli `16×1` LUT, D Flip-Flop ve 2-to-1 MUX bileşenlerinden oluşur.",
          "period": "midterm",
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 162–165"
          },
          "isNew": true
        }
      ]
    },
    {
      "id": "cse309-sum-03",
      "file": "Presentations/Lecture #3.pptx",
      "title": "03 — Computer Function, Interrupts & Interconnections (Bus, QPI, PCIe)",
      "period": "midterm",
      "isNew": false,
      "topics": [
        {
          "text": "von Neumann architecture üç temel ilkesi, hardwired program vs. yazılım yaklaşımı ve MAR/MBR bileşenleri",
          "range": "Slayt 2–6",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 2–6"
          },
          "isNew": false
        },
        {
          "text": "Basic Instruction Cycle (Fetch & Execute), Hypothetical Machine (Figure 3.4) ve 6 adımlı program izleme (Figure 3.5)",
          "range": "Slayt 7–12",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 7–12"
          },
          "isNew": false
        },
        {
          "text": "Interrupts sınıfları, interrupt cycle ve multiple interrupts işleme yöntemleri (sequential / nested priority)",
          "range": "Slayt 13–21",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 13–21"
          },
          "isNew": false
        },
        {
          "text": "I/O function, interconnection structures ve shared bus mimarisi (data, address, control lines)",
          "range": "Slayt 22–29",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 22–29"
          },
          "isNew": false
        },
        {
          "text": "Point-to-point interconnect: Intel QPI (Physical, Link, Routing, Protocol katmanları)",
          "range": "Slayt 30–36",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 30–36"
          },
          "isNew": false
        },
        {
          "text": "PCI Express (PCIe) mimarisi, Physical / Transaction (TLP) / Data Link (DLLP, LCRC) katmanları",
          "range": "Slayt 37–45",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 37–45"
          },
          "isNew": false
        }
      ],
      "definitions": [
        {
          "termEn": "von Neumann Architecture",
          "textTr": "Veri ve komutların tek bir okunur-yazılır bellekte tutulduğu, belleğin içerik türünden bağımsız konumla adreslendiği ve yürütmenin aksi belirtilmedikçe sıralı ilerlediği mimaridir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 2"
          },
          "isNew": false
        },
        {
          "termEn": "Hypothetical Machine Registers (Fig. 3.4)",
          "textTr": "PC (sıradaki komutun adresi), IR (yürütülmekte olan komut) ve AC (geçici veri saklama accumulator kayıtçısı); 16-bit komutun 0–3. bitleri opcode, 4–15. bitleri adrestir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 10"
          },
          "isNew": false
        },
        {
          "termEn": "Interrupt Cycle",
          "textTr": "Execute cycle sonrasında bekleyen bir interrupt varsa işlemcinin mevcut PC değerini kaydedip PC'yi interrupt handler rutininin başlangıç adresine yönlendirdiği ek döngü adımıdır.",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 14, 16"
          },
          "isNew": false
        },
        {
          "termEn": "System Bus Lines",
          "textTr": "Data lines (veriyi taşır; genişlik toplam performansı belirler), Address lines (kaynak/hedef adresi belirler; genişlik maksimum bellek kapasitesini belirler) ve Control lines (erişim ve zamanlama sinyalleri).",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 24–27"
          },
          "isNew": false
        },
        {
          "termEn": "QPI (QuickPath Interconnect)",
          "textTr": "Paylaşımlı bus darboğazını aşmak için kullanılan çok katmanlı (Physical, Link, Routing, Protocol) point-to-point ara bağlantı mimarisidir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 30–36"
          },
          "isNew": false
        },
        {
          "termEn": "PCIe TLP & DLLP",
          "textTr": "Transaction Layer Packet (TLP) uçtan uca istek/veri (en fazla 4096 bayt) taşır; Data Link Layer her hop'ta 16-bit sequence number ve 32-bit LCRC ekler, ACK/NAK ve flow control için DLLP kullanır.",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 45"
          },
          "isNew": false
        }
      ],
      "formulas": [
        {
          "expr": "$$\\text{Addressable Locations} = 2^{w_{\\text{addr}}}$$",
          "noteTr": "Hypothetical machine 12-bit adres alanıyla $2^{12} = 4096$ konum adresler; genel olarak $w_{\\text{addr}}$-bit adres yolu $2^{w_{\\text{addr}}}$ adreslenebilir birim destekler.",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 10, 26"
          },
          "isNew": false
        },
        {
          "expr": "$$\\text{Data Rate} \\propto \\frac{\\text{Data Bus Width}}{\\text{Bus Cycle Duration (CPU Cycles)}}$$",
          "noteTr": "Aynı saat frekansında veri yolu genişliği arttıkça veya bir bus cycle'ın sürdüğü CPU cycle sayısı azaldıkça maksimum veri aktarım hızı doğrusal olarak artar.",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 26"
          },
          "isNew": false
        }
      ],
      "highlights": [
        {
          "textTr": "Figure 3.4 kısmi opcode listesi: `0001` = Load AC from Memory, `0010` = Store AC to Memory, `0101` = Add to AC from Memory. (Homework #2'de buna `0011` Load AC from I/O ve `0111` Store AC to I/O eklenir.)",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 10"
          },
          "isNew": false
        },
        {
          "textTr": "Figure 3.5 izlemesinde her instruction cycle iki adımdan oluşur: Fetch aşaması (IR <- M[PC], PC <- PC + 1) ve Execute aşaması (AC/bellek güncellemesi); 300:`1940`, 301:`5941`, 302:`2941` programı 6 adımda M[941]=`0005` üretir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 11"
          },
          "isNew": false
        },
        {
          "textTr": "Multiple interrupts iki yolla yönetilir: (1) interrupt işlenirken yeni kesmeleri devre dışı bırakma (sequential), (2) öncelik tanımlayıp daha yüksek öncelikli kesmenin öncekini kesmesine izin verme (nested).",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 20"
          },
          "isNew": false
        },
        {
          "textTr": "PCIe'de TLP içindeki isteğe bağlı ECRC uçtan uca TL katmanında kontrol edilirken, DLL'nin eklediği 16-bit sequence number ve 32-bit LCRC her ara düğümde (hop) kontrol edilir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 45"
          },
          "isNew": false
        },
        {
          "textTr": "Table 3.1 (Classes of Interrupts): 4 kesme sınıfı — `Program` (arithmetic overflow, 0'a bölme, illegal instruction, bellek sınır aşımı), `Timer` (işlemci içi zamanlayıcı), `I/O` (normal tamamlanma veya hata) ve `Hardware failure` (güç kesintisi, bellek parity hatası).",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 13"
          },
          "isNew": true
        },
        {
          "textTr": "Fig 3.14 (Multiple Interrupts Zaman İzlemesi): Öncelik sırası Communication > Disk > Printer iken $t=0$'da User programı başlar, $t=10$'da Printer ISR'ye geçilir, $t=15$'te yüksek öncelikli Communication kesmesi araya girer ($t=25$'te biter), ardından bekleyen Disk ISR çalışır ($t=25\\text{--}35$) ve son olarak Printer ISR $t=40$'ta tamamlanır.",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 21"
          },
          "isNew": true
        },
        {
          "textTr": "QPI Katman Birimleri: QPI protokol yığınında Protocol katmanı `Packets`, Link katmanı 80-bit `Flits` (`72-bit payload + 8-bit CRC`), Physical katmanı ise `Phits` (20 veri şeridi `lane 0..19` + ayrı saat şeridi) birimleriyle çalışır.",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 32–35"
          },
          "isNew": true
        },
        {
          "textTr": "PCIe Physical & TLP/DLLP Yapısı: PCIe fiziksel katmanı `128b/130b` kodlama ve `Scrambler -> 128b/130b -> P/S -> Differential Driver` verici zincirini kullanır; Transaction Layer 4 adres alanı (Memory, I/O, Configuration, Message) tanımlar. TLP bayt düzeni `STP(1) + Seq(2) + Header(12/16) + Data(0–4096) + ECRC(0/4) + LCRC(4) + STP(1)`, DLLP bayt düzeni `Start(1) + DLLP(4) + CRC(2) + End(1)` biçimindedir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 40–41, 44–45"
          },
          "isNew": true
        }
      ]
    },
    {
      "id": "cse309-sum-04",
      "file": "Presentations/Lecture #4.pptx",
      "title": "04 — Cache, Main Memory, Hamming ECC, RAID & External Memory",
      "period": "midterm",
      "isNew": false,
      "topics": [
        {
          "text": "Part 1: Bellek sistemi karakteristikleri, Memory Hierarchy ve Temporal / Spatial Locality ilkeleri",
          "range": "Slayt 2–25",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 3–25"
          },
          "isNew": false
        },
        {
          "text": "Part 1.1 Cache Memory: Direct, Associative ve k-Way Set Associative mapping, victim cache, replacement algorithms (LRU vb.) ve write policy",
          "range": "Slayt 26–56",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 26–56"
          },
          "isNew": false
        },
        {
          "text": "Part 1.2 Main Memory: DRAM vs. SRAM, ROM türleri, chip/module organization, interleaved memory ve DDR SDRAM",
          "range": "Slayt 57–86",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 59–86"
          },
          "isNew": false
        },
        {
          "text": "Error Correction: Hard failure vs. soft error, Hamming SEC kodu, check-bit hesabı (Table 5.2, Figure 5.9–5.10) ve SEC-DED",
          "range": "Slayt 72–78",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 72–78"
          },
          "isNew": false
        },
        {
          "text": "Flash Memory temelleri ve Part 2 External Memory: Magnetic disk yapısı ve disk performance parameters",
          "range": "Slayt 87–106",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 87–106"
          },
          "isNew": false
        },
        {
          "text": "RAID 0–6 seviyeleri, SSD vs. HDD karşılaştırması, optical disk (CD-ROM/R/RW) ve magnetic tape",
          "range": "Slayt 107–135",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 107–135"
          },
          "isNew": false
        }
      ],
      "definitions": [
        {
          "termEn": "Temporal vs. Spatial Locality",
          "textTr": "Temporal locality yakın zamanda erişilen bir öğeye tekrar erişilme olasılığıdır; Spatial locality ise erişilen bir öğeye bitişik bellek adreslerine yakın zamanda erişilme olasılığıdır.",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 18, 20"
          },
          "isNew": false
        },
        {
          "termEn": "Victim Cache",
          "textTr": "Direct-mapped cache'ten çıkarılan blokları geçici tutarak çatışma kaynaklı miss (thrashing) etkisini azaltmaya yönelik küçük tampon cache'tir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 34–35"
          },
          "isNew": false
        },
        {
          "termEn": "Write-Through vs. Write-Back",
          "textTr": "Write-through her yazmada hem cache hem main memory'yi günceller (yüksek trafik, tutarlı bellek). Write-back yalnızca cache'i günceller ve dirty bit işaretler; blok çıkarılırken (eviction) dirty ise ana belleğe yazar.",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 48"
          },
          "isNew": false
        },
        {
          "termEn": "Cache Coherency",
          "textTr": "Birden çok işlemcinin kendi cache'leri ve paylaşımlı main memory arasında veri tutarlılığının korunması sorunudur (bus watching, hardware transparency, non-cacheable memory).",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 48"
          },
          "isNew": false
        },
        {
          "termEn": "Hard Failure vs. Soft Error",
          "textTr": "Hard failure kalıcı fiziksel kusurdur (wear, manufacturing defect); Soft error hücreye kalıcı zarar vermeden içeriği değiştiren rastgele olaydır (power supply noise, alpha particles).",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 72"
          },
          "isNew": false
        },
        {
          "termEn": "Hamming Syndrome",
          "textTr": "Okunan kelimeden yeniden hesaplanan check bitleri ile saklanan check bitlerinin karşılaştırılmasıdır: tümü `0` ise hata yok, tek `1` ise check bit hatası, birden çok `1` ise syndrome değeri hatalı veri bitinin pozisyonunu gösterir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 75, 77"
          },
          "isNew": false
        },
        {
          "termEn": "Disk Access Time",
          "textTr": "Seek time (kafanın hedef track'e hareketi) ile rotational delay / latency (sektör başlangıcının kafa altına gelmesi) toplamıdır; veri okuma/yazma süresi ayrıca transfer time olarak eklenir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 106"
          },
          "isNew": false
        }
      ],
      "formulas": [
        {
          "expr": "$$\\text{Direct: } \\text{Tag} = s - r, \\; \\text{Line} = r, \\; \\text{Word} = w$$",
          "noteTr": "Adres uzunluğu $s+w$ bit, blok/satır boyutu $2^w$ bayt/kelime, cache satır sayısı $m=2^r$.",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 33–34"
          },
          "isNew": false
        },
        {
          "expr": "$$\\text{Associative: } \\text{Tag} = s, \\; \\text{Word} = w$$",
          "noteTr": "Fully-associative mapping'de line/set alanı yoktur; blok herhangi bir satıra yerleşir, tüm tag'ler paralel karşılaştırılır.",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 37–38"
          },
          "isNew": false
        },
        {
          "expr": "$$\\text{Set-Assoc: } v = 2^d = \\frac{m}{k}, \\; \\text{Tag} = s - d, \\; \\text{Set} = d, \\; \\text{Word} = w$$",
          "noteTr": "$k$-way set-associative cache'te her set $k$ satır içerir; toplam cache boyutu $k \\cdot 2^{d+w}$ bayt/kelime.",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 41–42"
          },
          "isNew": false
        },
        {
          "expr": "$$2^K - 1 \\ge M + K$$",
          "noteTr": "$M$ veri biti için tek-bit hata düzeltme (Hamming SEC) gereken check bit sayısı $K$: $M=8 \\Rightarrow K=4$ ($50\\%$ artış), $M=16 \\Rightarrow K=5$, $M=32 \\Rightarrow K=6$, $M=64 \\Rightarrow K=7$.",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 75–76"
          },
          "isNew": false
        },
        {
          "expr": "$$C_1=D_1\\oplus D_2\\oplus D_4\\oplus D_5\\oplus D_7,\\; C_2=D_1\\oplus D_3\\oplus D_4\\oplus D_6\\oplus D_7$$",
          "noteTr": "8-bit veri (`D8..D1` pozisyon 12,11,10,9,7,6,5,3) ve 4 check biti (`C8,C4,C2,C1` pozisyon 8,4,2,1); $C_4=D_2\\oplus D_3\\oplus D_4\\oplus D_8$, $C_8=D_5\\oplus D_6\\oplus D_7\\oplus D_8$.",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 76–77"
          },
          "isNew": false
        },
        {
          "expr": "$$T_{\\text{access}} = T_{\\text{seek}} + T_{\\text{rotational}}, \\quad T_{\\text{total}} = T_{\\text{access}} + T_{\\text{transfer}}$$",
          "noteTr": "Disk performansında ortalama rotational delay genellikle yarım tur süresidir; RPS miss durumunda bir tam tur ekstra gecikme eklenir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 106"
          },
          "isNew": false
        }
      ],
      "highlights": [
        {
          "textTr": "Direct mapping'de iki sık kullanılan blok aynı satıra düşerse thrashing oluşur; associative mapping esneklik sağlar ancak tüm tag'lerin paralel karşılaştırılması için karmaşık donanım ister.",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 34, 38"
          },
          "isNew": false
        },
        {
          "textTr": "Table 5.2 (SEC / SEC-DED): 8 veri biti için 4 SEC (5 SEC-DED), 16 için 5 (6), 32 için 6 (7), 64 için 7 (8), 128 için 8 (9), 256 için 9 (10) check biti gerekir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 75"
          },
          "isNew": false
        },
        {
          "textTr": "RAID 0 yedeklilik sunmaz; RAID 1 mirroring kullanır; RAID 4 tek parity diskinde yazma darboğazı ve küçük yazmalarda 2 okuma + 2 yazma cezası yaşar; RAID 5 parity'yi tüm disklere dağıtır; RAID 6 iki bağımsız parity ile ($N+2$ disk) iki eşzamanlı disk arızasına dayanır.",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 112–117"
          },
          "isNew": false
        },
        {
          "textTr": "Cache line size tipik olarak 8–64 bayt (HPC'de 64–128 bayt) aralığındadır; çok büyük bloklar cache'teki blok sayısını azaltıp hit oranını düşürebilir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 49"
          },
          "isNew": false
        },
        {
          "textTr": "Fig 4.15 (2-Way Set Associative Örnek): 16 MB ana bellek (24-bit adres) ve 16K satırlı (8K set, 4-bayt blok) 2-way set associative cache tasarımında adres `Tag = 9 bit`, `Set = 13 bit`, `Word = 2 bit` olarak bölünür.",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 43"
          },
          "isNew": true
        },
        {
          "textTr": "Table 4.4–4.5 & Fig 4.18 (Intel Cache Evrimi ve Pentium 4 CD/NW Modları): Intel önbellek evrimi `386` (harici) $\\to$ `486` (on-chip L1) $\\to$ `Pentium` (split I/D) $\\to$ `Pentium Pro` (back-side bus L2) $\\to$ `Pentium II` (on-chip L2) $\\to$ `Pentium 4` (on-chip L3: L1I `12K μops`, L1D `16 KB`, L2 `512 KB`, L3 `1 MB`) biçimindedir. `CD/NW` kontrol bitlerinde `(0,0)` tümü açık, `(1,0)` cache fills kapalı / WT+invalidates açık, `(1,1)` tümü kapalı, `CD=0, NW=1` ise geçersiz kombinasyondur.",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 53–55"
          },
          "isNew": true
        },
        {
          "textTr": "Fig 5.10 (Hamming 8-Bit Somut Örnek): Saklanan 8-bit veri `00111001` için üretilen kontrol bitleri `C8..C1 = 0111` olur; 6. veri biti bozulduğunda yeniden hesaplanan `0001` ile XOR alındığında syndrome `0110` (`=6`) doğrudan hatalı bit konumunu gösterir.",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 77"
          },
          "isNew": true
        },
        {
          "textTr": "Fig 5.13 (SDRAM Zamanlaması) & DDR1–DDR4 Karşılaştırma Tablosu: SDRAM `BL=4, CAS=2` okuma zamanlamasında `T0`'da verilen okuma komutu sonrası veriler `T3..T6` çevrimlerinde çıkar; DDR1/2/3/4 için prefetch `2/4/8/8` bit, çalışma voltajı `2.5 / 1.8 / 1.5 / 1.2 V` ve FSB aktarım hızı `200–400 / 400–1066 / 800–2133 / 2133–4266 Mbps` aralığındadır.",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 83, 85"
          },
          "isNew": true
        },
        {
          "textTr": "RAID 2/3/6, SSD vs HDD ve Blu-Ray: RAID 2 Hamming kodu kullanır (ticari olarak kullanılmaz), RAID 3 bit-interleaved parity ile tek disk işlem hızında çalışır, RAID 6'da veri kaybı için MTTR içinde 3 disk arızası gerekir; SSD (`200–550 Mbps`, `2–3 W`, ~`0.50 USD/GB`) vs HDD (`50–120 Mbps`, `6–7 W`, ~`0.15 USD/GB`); Blu-Ray `405 nm` mavi-mor lazer ile tek katmanda `25 GB` depolar.",
          "period": "midterm",
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 118–119, 121, 124"
          },
          "isNew": true
        }
      ]
    },
    {
      "id": "cse309-sum-05",
      "file": "Presentations/Lecture #5.pptx",
      "title": "05 — Input/Output (Programmed, Interrupt, DMA) & OS Support (Scheduling, Virtual Memory)",
      "period": "both",
      "isNew": false,
      "topics": [
        {
          "text": "Part 1 Input/Output: External devices, I/O modules, I/O komut türleri ve Memory-Mapped vs. Isolated I/O",
          "range": "Slayt 2–15",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 4–15"
          },
          "isNew": false
        },
        {
          "text": "Programmed I/O, Interrupt-Driven I/O ve çoklu cihaz tanımlama yöntemleri (multiple lines, polling, daisy chain, bus arbitration)",
          "range": "Slayt 9–24",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 9–24"
          },
          "isNew": false
        },
        {
          "text": "DMA (Direct Memory Access), Fly-By DMA, Intel 8237A kayıtçıları ve Direct Cache Access (DCA)",
          "range": "Slayt 25–38",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 25–38"
          },
          "isNew": false
        },
        {
          "text": "I/O işlevinin evrimi ve modern dış bağlantılar: USB, FireWire, SCSI, Thunderbolt, InfiniBand, Ethernet, Wi-Fi",
          "range": "Slayt 39–52",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 39–52"
          },
          "isNew": false
        },
        {
          "text": "Part 2 OS Support: OS amaç/hizmetleri, batch/multiprogramming/time-sharing ve Long/Medium/Short-Term Scheduling",
          "range": "Slayt 53–79",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 59–79"
          },
          "isNew": false
        },
        {
          "text": "Logical/Physical/Base adresler, swapping, Demand Paging, Virtual Memory, Thrashing ve Page Table",
          "range": "Slayt 80–86",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 81–86"
          },
          "isNew": false
        },
        {
          "text": "TLB (Translation Lookaside Buffer), Inverted Page Table, Segmentation ve x86 / ARM bellek yönetimi",
          "range": "Slayt 86–104",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 86–104"
          },
          "isNew": false
        }
      ],
      "definitions": [
        {
          "termEn": "Memory-Mapped I/O",
          "textTr": "I/O cihazlarının ve main memory'nin aynı adres alanını paylaştığı yöntemdir; özel I/O komutu gerekmez, bellek okuma/yazma komutlarının tamamı I/O için kullanılabilir.",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 14"
          },
          "isNew": false
        },
        {
          "termEn": "Isolated I/O",
          "textTr": "Bellek ve I/O için ayrı adres alanları kullanan yöntemdir; özel I/O komutları gerektirir ancak bellek adres alanından yer tüketmez.",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 13–14"
          },
          "isNew": false
        },
        {
          "termEn": "Programmed vs. Interrupt-Driven vs. DMA",
          "textTr": "Programmed I/O'da CPU cihaz hazır olana kadar bekler; Interrupt-Driven I/O'da CPU başka iş yapar ve veri hazır olunca kesme alır; DMA'da blok transferi CPU müdahalesi olmadan yalnızca başlangıç ve bitişte CPU bilgilendirilerek yürütülür.",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 9, 16, 25–28, 39"
          },
          "isNew": false
        },
        {
          "termEn": "Direct Cache Access (DCA)",
          "textTr": "DMA'nın yüksek hızlı ağ/I/O paket trafiğinde ölçeklenebilirlik sınırlarını aşmak ve cache-miss maliyetini düşürmek için verinin doğrudan işlemci cache'ine yönlendirildiği yaklaşımdır.",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 32, 36–37"
          },
          "isNew": false
        },
        {
          "termEn": "Long-Term / Medium-Term / Short-Term Scheduler",
          "textTr": "Long-term işlerin sisteme kabulünü (degree of multiprogramming), Medium-term swap-in kararlarını, Short-term (dispatcher) ise sıradaki çalıştırılacak process seçimini yönetir.",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 72–73"
          },
          "isNew": false
        },
        {
          "termEn": "Demand Paging & Thrashing",
          "textTr": "Demand paging'de bir process'in sayfaları yalnızca ihtiyaç duyulduğunda belleğe alınır; yoksa page fault oluşur. İşlemcinin komut yürütmek yerine zamanının çoğunu sayfa değiştirerek (swapping) harcamasına thrashing denir.",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 84"
          },
          "isNew": false
        },
        {
          "termEn": "Inverted Page Table",
          "textTr": "Sanal sayfa başına değil, her fiziksel bellek frame'i için tek girdi tutan ve hash fonksiyonuyla erişilen sayfa tablosu yapısıdır ($2^m$ girdi).",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 86"
          },
          "isNew": false
        },
        {
          "termEn": "Segmentation",
          "textTr": "Programcıya görünür bellek bölümleme yöntemidir; büyüyen veri yapılarını, bağımsız derlemeyi, paylaşımı ve ayrıcalık/koruma (protection) atamalarını kolaylaştırır.",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 89, 92"
          },
          "isNew": false
        }
      ],
      "formulas": [
        {
          "expr": "$$\\text{Physical Address} = (\\text{Frame \\#} \\ll w_{\\text{offset}}) + \\text{Offset}$$",
          "noteTr": "Virtual/logical address `Page #` ve `Offset` alanlarına ayrılır; page table `Page #` ile indekslenip `Frame #` bulunur ve aynı `Offset` ile birleştirilir.",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 85"
          },
          "isNew": false
        },
        {
          "expr": "$$\\text{Inverted Table Entries} = 2^m$$",
          "noteTr": "Fiziksel frame numarası $m$ bit ise inverted page table boyutu sanal adres boyutundan bağımsız olarak $2^m$ girdidir.",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 86"
          },
          "isNew": false
        }
      ],
      "highlights": [
        {
          "textTr": "Cihaz tanımlama (device identification) dört yöntemle yapılır: multiple interrupt lines, software poll, daisy chain (hardware poll) ve bus arbitration (vectored).",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 20"
          },
          "isNew": false
        },
        {
          "textTr": "Hem Programmed I/O hem Interrupt-Driven I/O'nun iki temel sakıncası: transfer hızının CPU'nun test/servis hızıyla sınırlı olması ve her I/O transferinde CPU'nun komut çalıştırmaya bağlı kalmasıdır.",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 25"
          },
          "isNew": false
        },
        {
          "textTr": "Paging programcıya saydamdır ve sanal adres alanını büyütür; Segmentation ise genellikle programcıya görünürdür ve mantıksal koruma/paylaşım sağlar.",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 89"
          },
          "isNew": false
        },
        {
          "textTr": "Intel x86 hem segmentation (16-bit segment selector + 32-bit offset) hem paging donanımı içerir; gerektiğinde segmentation devre dışı bırakılabilir.",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 90–91, 96"
          },
          "isNew": false
        },
        {
          "textTr": "Fig 7.8 (82C59A Cascading): 1 Master ve 8 Slave 82C59A kesme denetleyicisi kaskad bağlanarak 80386 işlemcisinin tek `INTR` hattına 64 harici cihaz (`00–63`) bağlanabilir.",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 21"
          },
          "isNew": true
        },
        {
          "textTr": "Fig 7.13 (DMA vs Interrupt Breakpoints): DMA breakpoint'leri tek bir komut içindeki her bus-cycle sınırında (Instruction, Operand veya Store öncesi) oluşabilirken, Interrupt breakpoint'i yalnızca komut yürütmesi tamamen bittikten sonra (Store Result sonrası) oluşur.",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 27"
          },
          "isNew": true
        },
        {
          "textTr": "Fig 7.15 (8237A) & Fig 7.17 (Normal DMA vs DDIO): 8237A DMA denetleyicisi `DREQ -> HRQ -> HLDA -> DACK` el sıkışma sinyallerini ve `IOR, IOW, MEMR, MEMW` kontrol hatlarını kullanır; Intel DDIO (Direct Data I/O) ise normal DMA'daki main memory aşamasını atlayarak veriyi doğrudan Last Level Cache (LLC) içine enjekte eder (gelen 3 adım, giden 2 adım).",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 29, 38"
          },
          "isNew": true
        },
        {
          "textTr": "Fig 8.18–8.19 (TLB ve Cache İşleyişi): CPU önce TLB'yi sorgular; TLB miss durumunda Page Table'a başvurulur, sayfa ana bellekte değilse page fault rutini (diskten okuma, gerekirse page replacement, tablo güncelleme ve komuta dönüş) çalışır; elde edilen fiziksel adres (`Tag + Remainder`) ardından Cache'te aranır.",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 87–88"
          },
          "isNew": true
        },
        {
          "textTr": "Fig 8.20–8.21 & Table 8.5 (x86 Bellek Yönetimi ve Koruma Düzeyleri): x86'da 4 koruma düzeyi bulunur (Level 0 en korumalı, Level 3 en az korumalı; erişim için `clearance <= classification` gerekir). İki aşamalı adres çevirimi Logical (`16-bit selector [Index + TI + RPL] + 32-bit offset`) $\\to$ GDT (Segment Descriptor: `Base, Limit, G, D/B, DPL, P`) $\\to$ 32-bit Linear (`10-bit Dir + 10-bit Table + 12-bit Offset`) $\\to$ 2-seviyeli Page Directory (1024 girdi) + Page Table (1024 girdi; `P, RW, US, PWT, PCD, A, D, PS`) $\\to$ Physical biçimindedir (sayfa boyutu `4 KB` veya `4 MB`, TLB 32 girdi).",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 91–97"
          },
          "isNew": true
        },
        {
          "textTr": "Fig 8.22–8.23 (ARM Memory System & Virtual Memory Translation): ARM MMU; `Access control hardware` (hata durumunda ARM core'a `Abort` sinyali), `TLB` ve `Virtual memory translation hardware` bileşenlerinden oluşur. 4 bellek bölgesi boyutu desteklenir: `Supersections (16 MB)`, `Sections (1 MB)`, `Large pages (64 KB)` ve `Small pages (4 KB)`. Small page için 2-seviyeli çeviride 32-bit sanal adres `L1 index (bits 31..20, 4096 girdi) + L2 index (bits 19..12, 256 girdi) + page index (bits 11..0, 4 KB)` olarak çözülür.",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 98–100"
          },
          "isNew": true
        },
        {
          "textTr": "Fig 8.24 & Table 8.6 (ARM Memory-Management Parameters & Access Control): Tanımlayıcı parametreleri `AP/APX` (erişim izni: No access, Read only, Read-write; privileged-only ayrımı), `B` (Bufferable), `C` (Cacheable), `TEX` (Type Extension), `nG` (not Global: 0=global, 1=process-specific), `S` (Shared), `SBZ` (Should Be Zero), `XN` (Execute Never: 0=executable, 1=not executable) ve `Domain` (16 domain) şeklindedir. Domain erişiminde `Clients` bölüm/sayfa izinlerine uyar, `Managers` tablo izinlerini bypass eder.",
          "period": "both",
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 101–103"
          },
          "isNew": true
        }
      ]
    },
    {
      "id": "cse309-sum-09",
      "file": "Presentations/Lecture #6.pdf",
      "title": "06 — CPU: Structure & Function (Registers, Instruction Cycle, Pipelining, x86 & ARM)",
      "period": "final",
      "isNew": true,
      "topics": [
        {
          "text": "Processor organization: 5 temel işlemci gereksinimi (fetch/interpret instruction, fetch/process/write data) ve CPU iç yapısı",
          "range": "Sayfa 2–4",
          "period": "final",
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 2–4"
          },
          "isNew": true
        },
        {
          "text": "Register organization: User-visible registers (general, data, address, condition codes + avantaj/dezavantaj), Control & Status registers (PC, IR, MAR, MBR, PSW) ve MC68000 / 8086 / 80386–Pentium 4 örnekleri",
          "range": "Sayfa 5–10",
          "period": "final",
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 5–10"
          },
          "isNew": true
        },
        {
          "text": "Instruction cycle (Fetch, Indirect, Execute, Interrupt), state diagram ve Fetch/Indirect/Interrupt data flow diyagramları",
          "range": "Sayfa 11–16",
          "period": "final",
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 11–16"
          },
          "isNew": true
        },
        {
          "text": "Instruction pipelining: 2-stage ve 6-stage pipeline (FI, DI, CO, FO, EI, WO), conditional branch penalty ve speedup faktörleri",
          "range": "Sayfa 17–24",
          "period": "final",
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 17–24"
          },
          "isNew": true
        },
        {
          "text": "Pipeline hazards (Resource, Data: RAW/WAR/WAW, Control) ve branch yönetimi (Multiple Streams, Prefetch Branch Target, Loop Buffer, Static/Dynamic Branch Prediction, BHT, Delayed Branch)",
          "range": "Sayfa 25–37",
          "period": "final",
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 25–37"
          },
          "isNew": true
        },
        {
          "text": "Intel 80486 5-stage pipelining (Fetch, D1, D2, Execute, Write back) ve zamanlama örnekleri (no load delay, pointer load delay, branch timing)",
          "range": "Sayfa 38–39",
          "period": "final",
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 38–39"
          },
          "isNew": true
        },
        {
          "text": "x86 işlemci ailesi: 32/64-bit integer ve FPU registerları, EFLAGS, CR0–CR4, MMX–FP eşlemesi, Interrupts vs. Exceptions ve x86 Vector Table",
          "range": "Sayfa 40–45",
          "period": "final",
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 40–45"
          },
          "isNew": true
        },
        {
          "text": "ARM işlemci: RISC özellikleri, 7 processor mode (User + 5 Exception + System), banked registers (R0–R15, CPSR, SPSR) ve ARM Interrupt Vector Table",
          "range": "Sayfa 46–52",
          "period": "final",
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 46–52"
          },
          "isNew": true
        }
      ],
      "definitions": [
        {
          "termEn": "User-Visible vs. Control & Status Registers",
          "textTr": "User-visible registers makine/assembly programcısının ana bellek erişimini azaltmak için kullandığı kaydedicilerdir (general, data, address, condition codes); Control & Status registers (PC, IR, MAR, MBR, PSW) kontrol birimi ve işletim sistemi tarafından yürütmeyi yönetmek için kullanılır.",
          "period": "final",
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 5–9"
          },
          "isNew": true
        },
        {
          "termEn": "Pipeline Hazard (Bubble)",
          "textTr": "Koşullar kesintisiz yürütmeye izin vermediğinde pipeline'ın bir kısmının duraklamasıdır (stall/bubble). Üç türü vardır: Resource (donanım çakışması), Data (RAW/WAR/WAW) ve Control (branch tahmini hatası).",
          "period": "final",
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 25–29"
          },
          "isNew": true
        },
        {
          "termEn": "RAW, WAR, WAW Data Hazards",
          "textTr": "RAW (Read After Write / true dependency): yazma bitmeden okuma; WAR (Write After Read / antidependency): okuma bitmeden yazma; WAW (Write After Write / output dependency): aynı konuma yazmaların ters sırada tamamlanmasıdır.",
          "period": "final",
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 28"
          },
          "isNew": true
        },
        {
          "termEn": "Static vs. Dynamic Branch Prediction",
          "textTr": "Static yaklaşımlar (predict never taken, predict always taken, predict by opcode) yürütme geçmişine bakmaz; Dynamic yaklaşımlar (taken/not-taken switch, branch history table) çalışma zamanı geçmişini kullanır.",
          "period": "final",
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 34–37"
          },
          "isNew": true
        },
        {
          "termEn": "Hardware Interrupts vs. Software Exceptions (x86)",
          "textTr": "Interrupts donanım sinyaliyle rastgele zamanlarda tetiklenir (maskable / nonmaskable); Exceptions ise bir komutun yürütülmesiyle yazılımsal olarak oluşur (processor-detected / programmed).",
          "period": "final",
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 44"
          },
          "isNew": true
        },
        {
          "termEn": "ARM Processor Modes & Banked Registers",
          "textTr": "ARM 7 çalışma modu destekler: User mode + 6 Privileged mode (5 Exception mode: Supervisor, Abort, Undefined, FIQ, IRQ + System mode). Exception modlarına ayrılmış özel (banked) registerlar bağlam değişimini hızlandırır.",
          "period": "final",
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 48–50, 52"
          },
          "isNew": true
        }
      ],
      "formulas": [
        {
          "expr": "$$T_{1} = n \\cdot k \\cdot \\tau, \\qquad T_{k} = [k + (n - 1)]\\tau, \\qquad S_{k} = \\frac{T_{1}}{T_{k}} = \\frac{n \\cdot k}{k + (n - 1)}$$",
          "noteTr": "$k$ aşamalı ideal instruction pipeline'da $n$ komutun yürütülme süresi ve hızlanma (speedup) faktörü ($n \\to \\infty$ iken $S_k \\to k$).",
          "period": "final",
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 20, 24"
          },
          "isNew": true
        },
        {
          "expr": "$$\\text{6-Stage Pipeline: } \\text{FI} \\to \\text{DI} \\to \\text{CO} \\to \\text{FO} \\to \\text{EI} \\to \\text{WO}$$",
          "noteTr": "Fetch Instruction, Decode Instruction, Calculate Operands, Fetch Operands, Execute Instruction, Write Operand.",
          "period": "final",
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 19–22"
          },
          "isNew": true
        }
      ],
      "highlights": [
        {
          "textTr": "Branch prediction sınıflandırmasında 1–3 (never taken, always taken, by opcode) STATIC, 4–5 (taken/not-taken switch, branch history table) DYNAMIC olarak ayrılır; sınavlarda sık karışır.",
          "period": "final",
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 34"
          },
          "isNew": true
        },
        {
          "textTr": "ARM'da System mode privileged olmasına rağmen bir exception ile girilmez ve User mode ile aynı register setini kullanır; FIQ ise R8_fiq–R14_fiq özel registerlarıyla register kaydetme yükünü azaltır ve kesilemez.",
          "period": "final",
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 49–50, 52"
          },
          "isNew": true
        },
        {
          "textTr": "x86 EFLAGS bayrakları Status (S), Control (C: DF) ve System (X) olarak üç gruba ayrılır; MMX registerları (MM0–MM7) ayrı fiziksel donanım değil, FPU registerlarına eşlenir.",
          "period": "final",
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 41, 43"
          },
          "isNew": true
        }
      ]
    },
    {
      "id": "cse309-sum-06",
      "file": "Homeworks/Homework #1.pdf",
      "title": "HW1 — Architecture vs. Org, CPU/Core, Benchmark MIPS/HM, IAS & Cortex-R",
      "period": "midterm",
      "isNew": false,
      "topics": [
        {
          "text": "Soru 1 (5p) & Soru 2 (5p): Computer architecture vs. organization ve CPU vs. core ayrımları",
          "range": "Sayfa 1",
          "period": "midterm",
          "source": {
            "file": "Homework #1.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        },
        {
          "text": "Soru 3 (30p): 4 benchmark programı ve 3 bilgisayar için MIPS, Arithmetic Mean (AM), Harmonic Mean (HM) ve sıralama",
          "range": "Sayfa 1",
          "period": "midterm",
          "source": {
            "file": "Homework #1.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        },
        {
          "text": "Soru 4 (30p): IAS belleğindeki `08A: 010FA210FB`, `08B: 010FA0F08D`, `08C: 020FA210FB` kelimelerini assembly diline çözme",
          "range": "Sayfa 1",
          "period": "midterm",
          "source": {
            "file": "Homework #1.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        },
        {
          "text": "Soru 5 (30p): ARM Cortex-R'nin 9 farklı gerçek zamanlı / tüketici sisteminde uygunluk değerlendirmesi",
          "range": "Sayfa 2",
          "period": "midterm",
          "source": {
            "file": "Homework #1.pdf",
            "location": "Sayfa 2"
          },
          "isNew": false
        }
      ],
      "definitions": [
        {
          "termEn": "HW1 IAS Program Decoding",
          "textTr": "`08A`: `LOAD M(0FA)`, `STOR M(0FB)`; `08B`: `LOAD M(0FA)`, `JUMP+ M(08D, 0:19)`; `08C`: `LOAD -M(0FA)`, `STOR M(0FB)`. Program `M(0FB) = |M(0FA)|` mutlak değerini hesaplar.",
          "period": "midterm",
          "source": [
            {
              "file": "Homework #1.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #1.pptx",
              "location": "Slayt 28"
            }
          ],
          "isNew": false
        },
        {
          "termEn": "HW1 ARM Cortex-R Suitability",
          "textTr": "Cortex-R, deterministik ve düşük gecikmeli real-time / safety-critical sistemler için uygundur (self-driving car, aircraft environmental control, blood gas analyzer, ECG machine, switchboard); yüksek grafik/OS gerektiren veya ultra düşük maliyetli cihazlarda (monitor, game console, keyboard, key finder) Cortex-A veya Cortex-M tercih edilir.",
          "period": "midterm",
          "source": [
            {
              "file": "Homework #1.pdf",
              "location": "Sayfa 2"
            },
            {
              "file": "Lecture #1.pptx",
              "location": "Slayt 62"
            }
          ],
          "isNew": false
        }
      ],
      "formulas": [
        {
          "expr": "$$\\text{MIPS}_i = \\frac{100\\,000\\,000}{t_i \\times 10^6} = \\frac{100}{t_i}$$",
          "noteTr": "HW1 Q3'te her programda $10^8$ komut yürütülür; süreler saniye cinsinden verildiğinde her programın MIPS değeri $100 / t_i$ olarak hesaplanır.",
          "period": "midterm",
          "source": {
            "file": "Homework #1.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        }
      ],
      "highlights": [
        {
          "textTr": "HW1 Q3'te Computer C tek bir programda (P1=10s -> 10 MIPS) çok yüksek hız aldığı için AM (MIPS) sıralamasında abartılı öne geçer; gerçek toplam süre sırasını yansıtan doğru hız metriği HM'dir.",
          "period": "midterm",
          "source": [
            {
              "file": "Homework #1.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #1.pptx",
              "location": "Slayt 88"
            }
          ],
          "isNew": false
        },
        {
          "textTr": "HW1 Q4 çözümünde her 10 hex basamaklık (40-bit) IAS kelimesi iki adet 5 hex basamaklık (20-bit = 2 hex opcode + 3 hex address) komuta bölünür.",
          "period": "midterm",
          "source": [
            {
              "file": "Homework #1.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #1.pptx",
              "location": "Slayt 25, 28"
            }
          ],
          "isNew": false
        }
      ]
    },
    {
      "id": "cse309-sum-07",
      "file": "Homeworks/Homework #2.pdf",
      "title": "HW2 — 7-Bit Adder/Subtractor, CPI & Divide Speedup, I/O Trace & Bus Rate",
      "period": "midterm",
      "isNew": false,
      "topics": [
        {
          "text": "Soru 1 (40p): Yalnızca temel mantık kapıları kullanarak (hazır adder/ALU/flip-flop olmadan) 7-bit full adder/subtractor tasarımı",
          "range": "Sayfa 1",
          "period": "midterm",
          "source": {
            "file": "Homework #2.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        },
        {
          "text": "Soru 2 (25p): %10 divide (50 cycle) ve %90 diğer komutlar (1 cycle) için CPI, bölme süre yüzdesi ve 2x/5x/10x/50x/sonsuz hızlanmada Amdahl speedup hesabı",
          "range": "Sayfa 1",
          "period": "midterm",
          "source": {
            "file": "Homework #2.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        },
        {
          "text": "Soru 3 (20p): Figure 3.4 hypothetical machine için eklenen `0011` (Load AC from I/O) ve `0111` (Store AC to I/O) komutlarıyla Figure 3.5 biçiminde izleme (trace)",
          "range": "Sayfa 1–2",
          "period": "midterm",
          "source": {
            "file": "Homework #2.pdf",
            "location": "Sayfa 1–2"
          },
          "isNew": false
        },
        {
          "text": "Soru 4 (15p): 32-bit veri yollarında 3 vs. 5 CPU cycle süren bus cycle oranları ve 24-bit vs. 32-bit karşılaştırması",
          "range": "Sayfa 2",
          "period": "midterm",
          "source": {
            "file": "Homework #2.pdf",
            "location": "Sayfa 2"
          },
          "isNew": false
        }
      ],
      "definitions": [
        {
          "termEn": "HW2 Gate-Level Design Constraint",
          "textTr": "7-bit full adder/subtractor tasarımında hazır adder, ALU veya flip-flop blokları yasaktır; yalnızca mantık kapıları ve doğruluk tablolarıyla (Digital circuit design, LogicCircuit veya Logic circuit designer araçlarında) gerçeklenir.",
          "period": "midterm",
          "source": {
            "file": "Homework #2.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        },
        {
          "termEn": "HW2 Extended I/O Opcodes",
          "textTr": "Figure 3.4 makinesine eklenen I/O komutları: `0011` = Load AC from I/O ve `0111` = Store AC to I/O; bu komutlarda 12-bit address alanı I/O cihaz numarasını belirtir.",
          "period": "midterm",
          "source": [
            {
              "file": "Homework #2.pdf",
              "location": "Sayfa 2"
            },
            {
              "file": "Lecture #3.pptx",
              "location": "Slayt 10"
            }
          ],
          "isNew": false
        }
      ],
      "formulas": [
        {
          "expr": "$$\\text{CPI} = \\sum_i p_i \\cdot \\text{CPI}_i = 0.90(1) + 0.10(50) = 5.9$$",
          "noteTr": "HW2 Q2'de bölme süresi payı $f = \\frac{5.0}{5.9} \\approx 84.75\\%$; bölme $s$ kat hızlanırsa yeni CPI $= 0.9 + 5.0/s$, speedup $= 5.9 / (0.9 + 5.0/s)$.",
          "period": "midterm",
          "source": [
            {
              "file": "Homework #2.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #1.pptx",
              "location": "Slayt 80"
            }
          ],
          "isNew": false
        },
        {
          "expr": "$$\\frac{R_1}{R_2} = \\frac{W_1 / C_1}{W_2 / C_2} = \\frac{W_1 \\cdot C_2}{W_2 \\cdot C_1}$$",
          "noteTr": "HW2 Q4'te veri yolu genişliği $W$ ve bus cycle süresi (CPU cycle) $C$: eşit genişlikte ($32/32$) oran $5/3 \\approx 1.67$; $(24/3)$ vs. $(32/5)$ için oran $(24 \\times 5)/(32 \\times 3) = 1.25$.",
          "period": "midterm",
          "source": {
            "file": "Homework #2.pdf",
            "location": "Sayfa 2"
          },
          "isNew": false
        }
      ],
      "highlights": [
        {
          "textTr": "HW2 Q2'de divide komutları komut sayısının yalnızca %10'u olmasına rağmen toplam zamanın %84.75'ini tüketir; bölme sonsuz hızlı (0 cycle) olsa bile maksimum speedup $5.9 / 0.9 \\approx 6.56$ ile sınırlıdır.",
          "period": "midterm",
          "source": [
            {
              "file": "Homework #2.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #1.pptx",
              "location": "Slayt 80–81"
            }
          ],
          "isNew": false
        },
        {
          "textTr": "HW2 Q3 program izlemesi: `3005` (device 5'ten AC=3 yükle), `5940` (AC <- 3+2=5), `7006` (AC=5'i device 6'ya yaz).",
          "period": "midterm",
          "source": [
            {
              "file": "Homework #2.pdf",
              "location": "Sayfa 2"
            },
            {
              "file": "Lecture #3.pptx",
              "location": "Slayt 10–11"
            }
          ],
          "isNew": false
        }
      ]
    },
    {
      "id": "cse309-sum-08",
      "file": "Homeworks/Homework #3.pdf",
      "title": "HW3 — 7-Bit Multiplier/Divider, Write-Allocate, Set-Assoc Cache & Hamming",
      "period": "midterm",
      "isNew": false,
      "topics": [
        {
          "text": "Soru 1 (50p): HW2'deki 7-bit gate-level adder/subtractor tasarımını çarpma ve bölme işlemlerini yapacak şekilde genişletme (hazır modül/flip-flop yasak)",
          "range": "Sayfa 1",
          "period": "midterm",
          "source": {
            "file": "Homework #3.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        },
        {
          "text": "Soru 2 (15p): Cache'te write-allocate ve no-write-allocate politikalarının farkları (belgede Soru 3 yer almaz; numaralandırma doğrudan Soru 4'e atlar)",
          "range": "Sayfa 1",
          "period": "midterm",
          "source": {
            "file": "Homework #3.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        },
        {
          "text": "Soru 4 (15p): 4-way set-associative, 32-bayt line, 4 kB cache ve 32-MB byte-addressable main memory için adres biçimi",
          "range": "Sayfa 1",
          "period": "midterm",
          "source": {
            "file": "Homework #3.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        },
        {
          "text": "Soru 5 (20p): 8-bit `00010011` veri kelimesi için Hamming algoritmasıyla check bitlerinin belirlenmesi",
          "range": "Sayfa 1",
          "period": "midterm",
          "source": {
            "file": "Homework #3.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        }
      ],
      "definitions": [
        {
          "termEn": "HW3 Write-Allocate vs. No-Write-Allocate (Scope Note)",
          "textTr": "Homework #3 Soru 2, cache'te `write-allocate` ile `no-write-allocate` politikalarının farkını sorar. Not: `Lecture #4.pptx` slaytlarında yalnızca `write-through` ve `write-back` tanımlanmıştır; `write-allocate` / `no-write-allocate` tanımı sunumlarda yer almamaktadır.",
          "period": "midterm",
          "source": {
            "file": "Homework #3.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        },
        {
          "termEn": "HW3 Numbering Note",
          "textTr": "Kaynak PDF'te sorular `Question #1`, `Question #2`, `Question #4`, `Question #5` olarak numaralandırılmıştır (`Question #3` kaynakta yok).",
          "period": "midterm",
          "source": {
            "file": "Homework #3.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        }
      ],
      "formulas": [
        {
          "expr": "$$\\text{Addr} = \\log_2(32\\text{ MB}) = 25\\text{ bit}: \\quad \\text{Tag}=15, \\; \\text{Set}=5, \\; \\text{Word}=5$$",
          "noteTr": "HW3 Q4: $4\\text{ kB} / 32\\text{ B} = 128$ line, $128 / 4 = 32 = 2^5$ set ($d=5$), blok boyutu $32 = 2^5$ bayt ($w=5$), kalan Tag $= 25 - 5 - 5 = 15$ bit.",
          "period": "midterm",
          "source": [
            {
              "file": "Homework #3.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #4.pptx",
              "location": "Slayt 42"
            }
          ],
          "isNew": false
        },
        {
          "expr": "$$\\text{HW3 Q5: } M=8 \\Rightarrow K=4 \\; (C_8, C_4, C_2, C_1)$$",
          "noteTr": "`00010011` (`D8..D1`): $C_1=D_1\\oplus D_2\\oplus D_4\\oplus D_5\\oplus D_7=1$, $C_2=D_1\\oplus D_3\\oplus D_4\\oplus D_6\\oplus D_7=1$, $C_4=D_2\\oplus D_3\\oplus D_4\\oplus D_8=1$, $C_8=D_5\\oplus D_6\\oplus D_7\\oplus D_8=1$. Check bitleri: $C_8C_4C_2C_1 = 1111$.",
          "period": "midterm",
          "source": [
            {
              "file": "Homework #3.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #4.pptx",
              "location": "Slayt 76–77"
            }
          ],
          "isNew": false
        }
      ],
      "highlights": [
        {
          "textTr": "HW3 Q4 gibi k-way set-associative sorularda önce toplam adres bitini (`log2(main memory bytes)`), sonra Word (`log2(line bytes)`), sonra Set (`log2(cache bytes / (line bytes * k))`), en son Tag (`addr - set - word`) sırasıyla bulmak hatayı önler.",
          "period": "midterm",
          "source": [
            {
              "file": "Homework #3.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #4.pptx",
              "location": "Slayt 42"
            }
          ],
          "isNew": false
        },
        {
          "textTr": "HW3 Q5'te 12-bitlik yerleşim (pozisyon 12'den 1'e): `D8 D7 D6 D5 C8 D4 D3 D2 C4 D1 C2 C1` = `0 0 0 1 1 0 0 1 1 1 1 1`.",
          "period": "midterm",
          "source": [
            {
              "file": "Homework #3.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #4.pptx",
              "location": "Slayt 76–77"
            }
          ],
          "isNew": false
        },
        {
          "textTr": "HW3 Q1 tasarım aracı adları: Digital circuit design, LogicCircuit, Logic circuit designer (tüm bağlantılar temel kapılarla kurulur; hazır modül/flip-flop kullanılmaz).",
          "period": "midterm",
          "source": {
            "file": "Homework #3.pdf",
            "location": "Sayfa 1"
          },
          "isNew": false
        }
      ]
    }
  ],
  "exercises": [
    {
      "id": "cse309-ex-001",
      "topic": "Architecture, Organization & Performance",
      "period": "midterm",
      "type": "mcq",
      "question": "Which attribute belongs to computer architecture (ISA) rather than computer organization?",
      "options": [
        "Whether the processor provides a multiply instruction in its instruction set",
        "Whether multiplication is implemented with a dedicated multiplier or repeated addition",
        "The internal control signals routed between the ALU and registers",
        "The physical memory technology used to build main memory modules"
      ],
      "correctAnswer": 0,
      "explanationTr": "Instruction set (ör. multiply komutunun varlığı) programcıya görünür olduğu için computer architecture (ISA) kapsamındadır; donanımsal gerçekleştirme ayrıntıları organization'a aittir.",
      "optionExplanationsTr": [
        null,
        "Özel bir multiplier birimi veya tekrarlı toplama kullanılması programcıya saydam bir organization kararıdır.",
        "Control signals donanımsal gerçekleştirme ayrıntısı olduğu için computer organization kapsamındadır.",
        "Kullanılan bellek teknolojisi programcının mantıksal yürütmesini doğrudan değiştirmez; organization özelliğidir."
      ],
      "source": {
        "file": "Lecture #1.pptx",
        "location": "Slayt 10"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-002",
      "topic": "Architecture, Organization & Performance",
      "period": "midterm",
      "type": "mcq",
      "question": "Which of the following is NOT one of the four basic functions of a computer?",
      "options": [
        "Data processing",
        "Branch prediction",
        "Data storage",
        "Control"
      ],
      "correctAnswer": 1,
      "explanationTr": "Bilgisayarın dört temel işlevi data processing, data storage, data movement ve control'dür; branch prediction ise işlemci hızlandırma tekniğidir.",
      "optionExplanationsTr": [
        "Data processing dört temel bilgisayar işlevinden biridir.",
        null,
        "Data storage (kısa ve uzun süreli) dört temel işlev arasındadır.",
        "Control kaynakları yönetir ve dört temel işlevden biridir."
      ],
      "source": {
        "file": "Lecture #1.pptx",
        "location": "Slayt 13"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-003",
      "topic": "Architecture, Organization & Performance",
      "period": "midterm",
      "type": "mcq",
      "question": "In the IAS computer, what is the role of the Instruction Buffer Register (IBR)?",
      "options": [
        "It stores the memory address of the next data operand to read",
        "It holds the 8-bit opcode of the currently executing instruction",
        "It temporarily holds the right-hand instruction from a 40-bit memory word",
        "It stores the most significant 40 bits of a multiplication result"
      ],
      "correctAnswer": 2,
      "explanationTr": "IAS'ta her 40-bit kelime iki 20-bit komut taşır; sol komut yürütülürken sağdaki 20-bit komut geçici olarak IBR kayıtçısında tutulur.",
      "optionExplanationsTr": [
        "Bellek adresini tutan kayıtçı MAR (Memory Address Register)'dır.",
        "Çalıştırılan komutun 8-bit opcode'unu tutan kayıtçı IR (Instruction Register)'dır.",
        null,
        "Çarpma sonucunun en anlamlı 40 bitini tutan kayıtçı AC (Accumulator)'dır."
      ],
      "source": {
        "file": "Lecture #1.pptx",
        "location": "Slayt 26"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-004",
      "topic": "Architecture, Organization & Performance",
      "period": "midterm",
      "type": "mcq",
      "question": "Which ARM Cortex family includes an MPU (no MMU) and targets real-time, low-latency embedded systems such as automotive braking controllers?",
      "options": [
        "Cortex-A",
        "Cortex-A50",
        "Cortex-M0",
        "Cortex-R"
      ],
      "correctAnswer": 3,
      "explanationTr": "Cortex-R gerçek zamanlı (real-time), düşük gecikmeli gömülü sistemler için tasarlanmıştır; genellikle MMU içermez ancak MPU ve cache barındırır.",
      "optionExplanationsTr": [
        "Cortex-A uygulama işlemcisidir ve tam işletim sistemleri için MMU içerir.",
        "Cortex-A50 64-bit uygulama işlemcisidir; gerçek zamanlı fren kontrolörü sınıfı Cortex-R'dir.",
        "Cortex-M0 ultra düşük güç ve maliyetli 8/16-bit mikrodenetleyici uygulamaları için tasarlanmıştır.",
        null
      ],
      "source": {
        "file": "Lecture #1.pptx",
        "location": "Slayt 62"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-005",
      "topic": "Architecture, Organization & Performance",
      "period": "midterm",
      "type": "mcq",
      "question": "When comparing computers using execution rates (such as MIPS or MFLOPS) across equal-work benchmark programs, which mean always matches the ranking of total execution time?",
      "options": [
        "Harmonic Mean (HM)",
        "Arithmetic Mean (AM)",
        "Median (MD)",
        "Mode"
      ],
      "correctAnswer": 0,
      "explanationTr": "Table 2.2'de gösterildiği gibi hızlar (rates) için Arithmetic Mean yanıltıcı sıralama üretebilir; toplam yürütme süresi sıralamasıyla tutarlı olan ortalama Harmonic Mean (HM)'dir.",
      "optionExplanationsTr": [
        null,
        "Arithmetic Mean yürütme süreleri (seconds) için uygundur; oran/hız değerlerinde yanlış sıralama verebilir.",
        "Median uç değerlerden etkilenmez ama toplam süre sıralamasını garanti etmez.",
        "Mode en sık görülen değerdir; benchmark hız ortalaması olarak kullanılmaz."
      ],
      "source": {
        "file": "Lecture #1.pptx",
        "location": "Slayt 87–88"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-006",
      "topic": "Architecture, Organization & Performance",
      "period": "midterm",
      "type": "mcq",
      "question": "In SPEC CPU benchmarks, what is the primary difference between the speed metric and the rate metric?",
      "options": [
        "Speed measures power consumption while rate measures instruction count",
        "Speed measures single-task completion time while rate measures multi-task throughput",
        "Speed uses default compiler flags while rate requires custom assembly code",
        "Speed only evaluates floating-point code while rate only evaluates integer code"
      ],
      "correctAnswer": 1,
      "explanationTr": "SPEC'te speed metric tek görevin bitme süresini ölçerken, rate metric belirli bir sürede kaç görevin paralel olarak tamamlandığını (throughput/capacity) ölçer.",
      "optionExplanationsTr": [
        "Güç tüketimi SPEC CPU2017'deki ayrı deneysel güç istatistikleriyle (W, kJ) ölçülür.",
        null,
        "Standart/optimize derleyici kuralları base vs. peak metriklerinin farkıdır.",
        "Her iki metrik de hem integer hem floating-point benchmark kümelerinde kullanılabilir."
      ],
      "source": {
        "file": "Lecture #1.pptx",
        "location": "Slayt 98"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-007",
      "topic": "Architecture, Organization & Performance",
      "period": "midterm",
      "type": "numeric",
      "question": "According to Amdahl's Law, if 75% of a program's execution time is perfectly parallelizable and runs on 5 processors with no scheduling overhead, what is the overall speedup?",
      "correctAnswer": "2.5",
      "explanationTr": "Amdahl's Law: $\\text{Speedup} = \\frac{1}{(1-0.75) + 0.75/5} = \\frac{1}{0.25 + 0.15} = \\frac{1}{0.40} = 2.5$.",
      "source": {
        "file": "Lecture #1.pptx",
        "location": "Slayt 80"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-008",
      "topic": "Architecture, Organization & Performance",
      "period": "midterm",
      "type": "numeric",
      "question": "A steady-state queuing system receives requests at an average rate of 40 requests per second, and each request spends an average of 0.125 seconds in the system. Using Little's Law, what is the average number of requests in the system?",
      "correctAnswer": "5",
      "explanationTr": "Little's Law: $L = \\lambda W = 40 \\times 0.125 = 5$ istek.",
      "source": {
        "file": "Lecture #1.pptx",
        "location": "Slayt 82"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-009",
      "topic": "Architecture, Organization & Performance",
      "period": "midterm",
      "type": "numeric",
      "question": "Two benchmark programs each execute 200 million instructions. A processor completes Program 1 in 4 seconds and Program 2 in 5 seconds. Calculate the Harmonic Mean of the MIPS rates rounded to two decimal places.",
      "correctAnswer": "44.44",
      "explanationTr": "Program 1 hızı $= 200/4 = 50$ MIPS, Program 2 hızı $= 200/5 = 40$ MIPS. $\\text{HM} = \\frac{2}{1/50 + 1/40} = \\frac{2}{9/200} = \\frac{400}{9} \\approx 44.44$ MIPS.",
      "source": {
        "file": "Lecture #1.pptx",
        "location": "Slayt 84, 88"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-010",
      "topic": "Architecture, Organization & Performance",
      "period": "midterm",
      "type": "short",
      "question": "State the difference between a processor and a core in modern multicore terminology.",
      "correctAnswer": "A core is an individual processing unit on a silicon chip (equivalent to a single CPU in a single-CPU system), whereas a processor is the physical piece of silicon containing one or more cores.",
      "explanationTr": "Core bağımsız yürütme birimidir; processor (yonga/CPU paketi) ise bir veya daha fazla core içeren fiziksel silikon parçasıdır.",
      "source": [
        {
          "file": "Lecture #1.pptx",
          "location": "Slayt 17"
        },
        {
          "file": "Homework #1.pdf",
          "location": "Sayfa 1"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-ex-011",
      "topic": "Number Systems, Computer Arithmetic & Digital Logic",
      "period": "midterm",
      "type": "mcq",
      "question": "What is the representable integer range of an 8-bit twos complement number?",
      "options": [
        "-127 through +127",
        "0 through 255",
        "-128 through +127",
        "-128 through +128"
      ],
      "correctAnswer": 2,
      "explanationTr": "Table 10.1'e göre $n$-bit two's complement aralığı $[-2^{n-1},\\; 2^{n-1}-1]$ olduğundan $n=8$ için $-128$ ile $+127$ arasındadır.",
      "optionExplanationsTr": [
        "-127 ile +127 aralığı sign-magnitude veya ones' complement temsili için geçerlidir (iki sıfır içerir).",
        "0 ile 255 aralığı 8-bit unsigned (işaretsiz) tamsayı içindir.",
        null,
        "8 bit yalnızca $2^8 = 256$ farklı değer temsil eder; -128..+128 aralığı 257 değer içerir."
      ],
      "source": {
        "file": "Lecture #2.pptx",
        "location": "Slayt 47"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-012",
      "topic": "Number Systems, Computer Arithmetic & Digital Logic",
      "period": "midterm",
      "type": "mcq",
      "question": "When does overflow occur in twos complement addition?",
      "options": [
        "Whenever the carry out of the most significant bit is 1",
        "Whenever two numbers of opposite signs are added together",
        "Whenever the sum equals zero",
        "When two numbers of the same sign are added and the result has the opposite sign"
      ],
      "correctAnswer": 3,
      "explanationTr": "Two's complement toplamada overflow, yalnızca aynı işaretli iki sayı toplanıp sonucun zıt işarete sahip olması durumunda gerçekleşir.",
      "optionExplanationsTr": [
        "İşaret biti carry-out değeri tek başına overflow göstergesi değildir (ör. (-1) + (+1) durumunda carry=1 ama sonuç 0'dır).",
        "Zıt işaretli iki sayının toplamı asla aralığın dışına taşamaz; overflow oluşmaz.",
        "Sıfır her zaman geçerli ve tek gösterimli bir sonuçtur.",
        null
      ],
      "source": {
        "file": "Lecture #2.pptx",
        "location": "Slayt 47"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-013",
      "topic": "Number Systems, Computer Arithmetic & Digital Logic",
      "period": "midterm",
      "type": "mcq",
      "question": "Why does Booth's algorithm often perform fewer additions/subtractions than straightforward shift-and-add multiplication?",
      "options": [
        "It skips over consecutive strings of 1s or 0s in the multiplier",
        "It converts both operands to floating-point before multiplying",
        "It multiplies only unsigned positive integers",
        "It doubles the size of the ALU accumulator permanently"
      ],
      "correctAnswer": 0,
      "explanationTr": "Booth algoritması çarpan bitlerindeki ardışık 1 ve 0 bloklarını atlar; blok başına ortalama yalnızca bir toplama veya çıkarma yapar ve işaretli two's complement sayılarla doğrudan çalışır.",
      "optionExplanationsTr": [
        null,
        "Booth algoritması tamsayı two's complement üzerinde çalışır; floating-point dönüşümü yapmaz.",
        "Booth'un temel avantajı hem pozitif hem negatif işaretli sayılarla çalışabilmesidir.",
        "Booth sabit genişlikli M, A, Q kayıtçıları ve 1-bit $Q_{-1}$ kullanır."
      ],
      "source": {
        "file": "Lecture #2.pptx",
        "location": "Slayt 66–68"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-014",
      "topic": "Number Systems, Computer Arithmetic & Digital Logic",
      "period": "midterm",
      "type": "mcq",
      "question": "In IEEE 754 binary64 (double precision), what are the exponent width, exponent bias, and trailing significand width?",
      "options": [
        "8 bits, bias 127, 23 bits",
        "11 bits, bias 1023, 52 bits",
        "15 bits, bias 16383, 112 bits",
        "11 bits, bias 1024, 53 bits"
      ],
      "correctAnswer": 1,
      "explanationTr": "Table 10.3'e göre IEEE 754 binary64 formatında 1 sign + 11 exponent (bias $2^{10}-1=1023$) + 52 trailing significand biti bulunur.",
      "optionExplanationsTr": [
        "Bu parametreler 32-bit single precision (binary32) formatına aittir.",
        null,
        "Bu parametreler 128-bit quadruple precision (binary128) formatına aittir.",
        "Bias değeri 1024 değil $2^{11-1}-1 = 1023$'tür ve saklanan trailing significand 52 bittir."
      ],
      "source": {
        "file": "Lecture #2.pptx",
        "location": "Slayt 83"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-015",
      "topic": "Number Systems, Computer Arithmetic & Digital Logic",
      "period": "midterm",
      "type": "mcq",
      "question": "Which combinational component is commonly used in memory systems to enable exactly one RAM chip based on the high-order address bits?",
      "options": [
        "Flip-flop",
        "Full adder",
        "Decoder",
        "Ripple counter"
      ],
      "correctAnswer": 2,
      "explanationTr": "Slayt 133'teki örnekte olduğu gibi 2-to-4 decoder, üst 2 adres bitini çözerek 4 bellek yongasından yalnızca birini etkinleştirir.",
      "optionExplanationsTr": [
        "Flip-flop 1 bit saklayan sequential bellek elemanıdır.",
        "Full adder ikili toplama işlemi yapar; yonga seçimi yapmaz.",
        null,
        "Ripple counter saat darbelerini sayan sequential devredir."
      ],
      "source": {
        "file": "Lecture #2.pptx",
        "location": "Slayt 133"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-016",
      "topic": "Number Systems, Computer Arithmetic & Digital Logic",
      "period": "midterm",
      "type": "mcq",
      "question": "What is the main drawback of a multi-bit ripple-carry adder that motivates carry lookahead logic?",
      "options": [
        "It cannot add unsigned integers",
        "It requires a separate clock pulse for every bit position",
        "It produces an ambiguous representation of zero",
        "Accumulated gate delay grows as each stage waits for the previous carry"
      ],
      "correctAnswer": 3,
      "explanationTr": "Ripple-carry toplayıcısında her full adder aşaması bir öncekinin carry çıkışını beklediği için en anlamsız bitten en anlamlı bite kadar kapı gecikmesi birikir.",
      "optionExplanationsTr": [
        "Binary adder iki sayıyı doğrudan işaretsiz ikili olarak toplar.",
        "Ripple-carry adder combinational bir devredir; saat darbesi kullanmaz.",
        "İkili toplamada sıfır gösterimi tektir ve bu sorun carry gecikmesiyle ilgisizdir.",
        null
      ],
      "source": {
        "file": "Lecture #2.pptx",
        "location": "Slayt 141"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-017",
      "topic": "Number Systems, Computer Arithmetic & Digital Logic",
      "period": "midterm",
      "type": "numeric",
      "question": "Write the 8-bit twos complement binary representation of -42.",
      "correctAnswer": "11010110",
      "explanationTr": "$+42 = 00101010_2$. Bitlerin tümleyeni $11010101_2$ ve $+1$ eklendiğinde $11010110_2$ elde edilir (kontrol: $-128 + 64 + 16 + 4 + 2 = -42$).",
      "source": {
        "file": "Lecture #2.pptx",
        "location": "Slayt 52"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-018",
      "topic": "Number Systems, Computer Arithmetic & Digital Logic",
      "period": "midterm",
      "type": "numeric",
      "question": "An IEEE 754 binary32 floating-point number has the 8-bit biased exponent field 10000101. What is its true unbiased exponent value (in decimal)?",
      "correctAnswer": "6",
      "explanationTr": "$10000101_2 = 128 + 4 + 1 = 133$. binary32 bias değeri $127$ olduğundan gerçek üs $= 133 - 127 = +6$.",
      "source": {
        "file": "Lecture #2.pptx",
        "location": "Slayt 73, 83"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-019",
      "topic": "Number Systems, Computer Arithmetic & Digital Logic",
      "period": "midterm",
      "type": "short",
      "question": "Explain how sign extension works when extending a negative twos complement integer from 4 bits to 8 bits.",
      "correctAnswer": "Copy the original sign bit (1) into all four newly added leftmost bit positions, preserving the exact numerical value.",
      "explanationTr": "Two's complement negatif sayılarda sıfır eklemek sayısal değeri değiştirir; bu nedenle sol yeni bitlere orijinal işaret biti olan `1` kopyalanır.",
      "source": {
        "file": "Lecture #2.pptx",
        "location": "Slayt 50"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-020",
      "topic": "Number Systems, Computer Arithmetic & Digital Logic",
      "period": "midterm",
      "type": "short",
      "question": "What distinguishes a sequential circuit (such as a flip-flop) from a combinational circuit (such as a multiplexer)?",
      "correctAnswer": "A sequential circuit's output depends on both current inputs and previous state (memory), whereas a combinational circuit's output depends only on its current inputs.",
      "explanationTr": "Combinational devrelerde bellek yoktur; sequential devrelerde ise flip-flop gibi elemanlar önceki durumu saklayarak çıkışı etkiler.",
      "source": {
        "file": "Lecture #2.pptx",
        "location": "Slayt 115, 142–144"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-021",
      "topic": "Computer Function, Interrupts & Interconnections",
      "period": "midterm",
      "type": "mcq",
      "question": "Which statement is one of the three key concepts of the von Neumann architecture?",
      "options": [
        "Data and instructions are stored in a single read-write memory",
        "Data and instructions must always reside in physically separate memories",
        "Memory contents are accessed strictly by data type rather than address",
        "Execution always proceeds in parallel across multiple cores by default"
      ],
      "correctAnswer": 0,
      "explanationTr": "von Neumann mimarisinin üç ilkesi: tek okunur-yazılır bellek (veri+komut), içerik türünden bağımsız konum adresleme ve aksi belirtilmedikçe sıralı yürütmedir.",
      "optionExplanationsTr": [
        null,
        "Tek ortak bellek kullanılması von Neumann'ın temel ilkesidir.",
        "Bellek konumları veri türünden bağımsız olarak adreslenir.",
        "Temel von Neumann yürütmesi sıralıdır (sequential)."
      ],
      "source": {
        "file": "Lecture #3.pptx",
        "location": "Slayt 2"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-022",
      "topic": "Computer Function, Interrupts & Interconnections",
      "period": "midterm",
      "type": "mcq",
      "question": "In the hypothetical machine of Figure 3.4, which opcode performs 'Add to AC from Memory'?",
      "options": [
        "0001",
        "0101",
        "0010",
        "0111"
      ],
      "correctAnswer": 1,
      "explanationTr": "Figure 3.4 (Slayt 10): `0001` Load AC from Memory, `0010` Store AC to Memory, `0101` Add to AC from Memory. `0111` ise HW2'de eklenen Store AC to I/O komutudur.",
      "optionExplanationsTr": [
        "`0001` Load AC from Memory komutudur.",
        null,
        "`0010` Store AC to Memory komutudur.",
        "`0111` Homework #2'de tanımlanan Store AC to I/O komutudur."
      ],
      "source": {
        "file": "Lecture #3.pptx",
        "location": "Slayt 10"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-023",
      "topic": "Computer Function, Interrupts & Interconnections",
      "period": "midterm",
      "type": "mcq",
      "question": "On a shared system bus, which property is directly determined by the width of the address bus?",
      "options": [
        "The number of bits transferred in one bus cycle",
        "The clock frequency of the CPU",
        "The maximum possible memory capacity of the system",
        "The opcode length of ALU instructions"
      ],
      "correctAnswer": 2,
      "explanationTr": "Address lines kaynak veya hedefi belirtir; genişliği ($w$) sistemin destekleyebileceği maksimum adreslenebilir bellek kapasitesini ($2^w$) belirler.",
      "optionExplanationsTr": [
        "Tek seferde taşınan bit sayısını data bus genişliği belirler.",
        "CPU saat frekansı address bus genişliğinden bağımsızdır.",
        null,
        "Opcode uzunluğu ISA tasarımına bağlıdır."
      ],
      "source": {
        "file": "Lecture #3.pptx",
        "location": "Slayt 26"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-024",
      "topic": "Computer Function, Interrupts & Interconnections",
      "period": "midterm",
      "type": "mcq",
      "question": "In PCI Express (PCIe), which layer adds a 16-bit sequence number and a 32-bit link-layer CRC (LCRC) to each TLP?",
      "options": [
        "Application Layer",
        "Routing Layer",
        "Protocol Layer",
        "Data Link Layer (DLL)"
      ],
      "correctAnswer": 3,
      "explanationTr": "PCIe'de Transaction Layer (TL) TLP çekirdeğini (Header, Data, opsiyonel ECRC) oluşturur; Data Link Layer (DLL) ise hop-by-hop güvenilirlik için 16-bit sequence number ve 32-bit LCRC ekler.",
      "optionExplanationsTr": [
        "PCIe mimarisinde Application Layer tanımlı değildir.",
        "Routing Layer ve Protocol Layer QPI mimarisinin katmanlarıdır.",
        "Protocol Layer QPI katmanıdır; PCIe'de Physical, Data Link ve Transaction katmanları bulunur.",
        null
      ],
      "source": {
        "file": "Lecture #3.pptx",
        "location": "Slayt 45"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-025",
      "topic": "Computer Function, Interrupts & Interconnections",
      "period": "midterm",
      "type": "mcq",
      "question": "Which statement accurately describes the nested (priority-based) approach to handling multiple interrupts?",
      "options": [
        "A higher-priority interrupt can preempt an active lower-priority interrupt handler",
        "All interrupts are permanently disabled after the first interrupt occurs",
        "Interrupts are strictly discarded while any program executes",
        "Only I/O devices can trigger interrupts; timer interrupts are forbidden"
      ],
      "correctAnswer": 0,
      "explanationTr": "Multiple interrupts için priority-based (nested) yaklaşımda daha yüksek öncelikli bir kesme, düşük öncelikli handler çalışırken onu kesip önce işlenir.",
      "optionExplanationsTr": [
        null,
        "Yeni kesmeleri devre dışı bırakmak sequential (sıralı) yaklaşımın özelliğidir.",
        "Kesmeler CPU verimliliği için bekletilir veya öncelikle işlenir, tamamen atılmaz.",
        "Timer, program, hardware failure ve I/O kesmelerinin tümü desteklenir."
      ],
      "source": {
        "file": "Lecture #3.pptx",
        "location": "Slayt 13, 20"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-026",
      "topic": "Computer Function, Interrupts & Interconnections",
      "period": "midterm",
      "type": "mcq",
      "question": "Which four layers make up the Intel QuickPath Interconnect (QPI) architecture?",
      "options": [
        "Physical, Data Link, Transaction, Session",
        "Physical, Link, Routing, Protocol",
        "Hardware, Firmware, Kernel, User",
        "Cache, Memory, I/O, Bus"
      ],
      "correctAnswer": 1,
      "explanationTr": "Slayt 46 özetinde görüldüğü üzere QPI dört katmandan oluşur: Physical, Link, Routing ve Protocol.",
      "optionExplanationsTr": [
        "Data Link ve Transaction katmanları PCIe'ye aittir; Session OSI katmanıdır.",
        null,
        "Bunlar genel sistem soyutlama katmanlarıdır, QPI protokol yığını değildir.",
        "Bunlar bilgisayar bileşenleridir, QPI katmanları değildir."
      ],
      "source": {
        "file": "Lecture #3.pptx",
        "location": "Slayt 31–36, 46"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-027",
      "topic": "Computer Function, Interrupts & Interconnections",
      "period": "midterm",
      "type": "numeric",
      "question": "Processor X has a 64-bit external data bus with a bus cycle of 4 CPU cycles, while Processor Y has a 32-bit external data bus with a bus cycle of 5 CPU cycles. Otherwise identical, by what factor is Processor X's maximum data transfer rate higher than Processor Y's?",
      "correctAnswer": "2.5",
      "explanationTr": "Oran $= \\frac{64/4}{32/5} = \\frac{16}{6.4} = \\frac{64 \\times 5}{32 \\times 4} = \\frac{320}{128} = 2.5$.",
      "source": [
        {
          "file": "Homework #2.pdf",
          "location": "Sayfa 2"
        },
        {
          "file": "Lecture #3.pptx",
          "location": "Slayt 26"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-ex-028",
      "topic": "Computer Function, Interrupts & Interconnections",
      "period": "midterm",
      "type": "short",
      "question": "What happens during the interrupt cycle when a pending interrupt is detected after the execute cycle?",
      "correctAnswer": "The processor saves the current context (such as the Program Counter) and loads the Program Counter with the starting address of the interrupt handler routine.",
      "explanationTr": "Interrupt cycle sonunda işlemci mevcut programın kaldığı adresi (PC) korur ve kontrolü ilgili interrupt handler'a devreder.",
      "source": {
        "file": "Lecture #3.pptx",
        "location": "Slayt 14, 16"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-029",
      "topic": "Cache, Internal & External Memory",
      "period": "midterm",
      "type": "mcq",
      "question": "Which principle explains why loading adjacent words into a cache line alongside the requested word improves hit ratio?",
      "options": [
        "Sequential interrupt handling",
        "Write-through coherency",
        "Spatial locality",
        "Soft error recovery"
      ],
      "correctAnswer": 2,
      "explanationTr": "Spatial locality, erişilen bellek adresine yakın/bitişik adreslere de yakın zamanda erişileceği ilkesidir; cache line doldurma bu ilkeden yararlanır.",
      "optionExplanationsTr": [
        "Interrupt işleme politikasıyla cache line getirmenin doğrudan ilgisi yoktur.",
        "Write-through yazma tutarlılık politikasıdır.",
        null,
        "Soft error recovery bellek hata düzeltmesiyle ilgilidir."
      ],
      "source": {
        "file": "Lecture #4.pptx",
        "location": "Slayt 20, 23"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-030",
      "topic": "Cache, Internal & External Memory",
      "period": "midterm",
      "type": "mcq",
      "question": "What is the main disadvantage of direct-mapped cache when two frequently accessed blocks map to the same cache line?",
      "options": [
        "All tags must be compared in parallel with expensive associative hardware",
        "Every write immediately halts the processor indefinitely",
        "The cache cannot store instructions and data",
        "Blocks are repeatedly swapped out and reloaded, causing thrashing and low hit ratio"
      ],
      "correctAnswer": 3,
      "explanationTr": "Direct mapping'de her blok sabit bir satıra gider; iki aktif blok aynı satıra düşerse sürekli yer değiştirirler (thrashing).",
      "optionExplanationsTr": [
        "Paralel tüm tag karşılaştırması fully-associative mapping'in dezavantajıdır.",
        "Write politikası haritalama türünden bağımsızdır; CPU sonsuza kadar durmaz.",
        "Direct-mapped cache hem komut hem veri saklayabilir.",
        null
      ],
      "source": {
        "file": "Lecture #4.pptx",
        "location": "Slayt 34"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-031",
      "topic": "Cache, Internal & External Memory",
      "period": "midterm",
      "type": "mcq",
      "question": "In a write-back cache, what triggers writing a cache line back to main memory?",
      "options": [
        "The line is evicted/replaced and its dirty bit is set",
        "Every single CPU read hit to that line",
        "Every cache write hit immediately",
        "Only when the computer shuts down"
      ],
      "correctAnswer": 0,
      "explanationTr": "Write-back politikasında güncelleme yalnızca cache'te yapılır ve dirty bit `1` olur; blok cache'ten çıkarılırken (replacement) yalnızca dirty ise ana belleğe yazılır.",
      "optionExplanationsTr": [
        null,
        "Okuma hit işlemi bellek içeriğini değiştirmez ve yazma tetiklemez.",
        "Her yazmada ana belleğe yazmak write-through politikasının tanımıdır.",
        "Dirty bloklar normal çalışma sırasında eviction anında geri yazılır."
      ],
      "source": {
        "file": "Lecture #4.pptx",
        "location": "Slayt 48"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-032",
      "topic": "Cache, Internal & External Memory",
      "period": "midterm",
      "type": "mcq",
      "question": "In a Hamming SEC code for an 8-bit data word, what does a syndrome containing exactly one bit set to 1 indicate?",
      "options": [
        "No error occurred",
        "An error occurred in one of the check bits, so no data correction is needed",
        "A double-bit uncorrectable error occurred",
        "All 8 data bits must be inverted"
      ],
      "correctAnswer": 1,
      "explanationTr": "Slayt 75'e göre: syndrome tümü `0` ise hata yok; yalnızca tek `1` biti içeriyorsa hata check bitlerinden birindedir ve veri düzeltmesi gerekmez; birden çok `1` içeriyorsa sayısal değer hatalı veri bit pozisyonunu gösterir.",
      "optionExplanationsTr": [
        "Hata olmaması durumu syndrome'un tüm bitlerinin `0` olmasıdır.",
        null,
        "Çift bit hata tespiti ek bir parite biti içeren SEC-DED gerektirir.",
        "Hamming SEC tek bitlik hatayı düzeltir, tüm bitleri terslemez."
      ],
      "source": {
        "file": "Lecture #4.pptx",
        "location": "Slayt 75"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-033",
      "topic": "Cache, Internal & External Memory",
      "period": "midterm",
      "type": "mcq",
      "question": "Which cause describes a soft error in semiconductor main memory?",
      "options": [
        "Permanent physical wear in a silicon cell",
        "A manufacturing defect causing a stuck-at-0 cell",
        "A random non-destructive event such as alpha particles or power supply noise",
        "Harsh mechanical damage that permanently breaks the address line"
      ],
      "correctAnswer": 2,
      "explanationTr": "Soft error hücreye kalıcı zarar vermeden bit değerini değiştiren rastgele olaydır (power supply problems, alpha particles).",
      "optionExplanationsTr": [
        "Kalıcı fiziksel yıpranma (wear) hard failure sebebidir.",
        "Üretim kusurundan kaynaklanan stuck-at-0 arızası hard failure'dır.",
        null,
        "Kalıcı fiziksel hasar hard failure olarak sınıflandırılır."
      ],
      "source": {
        "file": "Lecture #4.pptx",
        "location": "Slayt 72"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-034",
      "topic": "Cache, Internal & External Memory",
      "period": "midterm",
      "type": "mcq",
      "question": "How does RAID Level 5 eliminate the single-disk write bottleneck seen in RAID Level 4?",
      "options": [
        "By removing all parity information like RAID 0",
        "By mirroring every disk completely like RAID 1",
        "By requiring N+2 disks with only one fixed parity disk",
        "By distributing parity strips across all disks in a round-robin scheme"
      ],
      "correctAnswer": 3,
      "explanationTr": "RAID 5, parity şeritlerini (strips) round-robin düzeninde tüm disklere dağıtarak RAID 4'teki tek parity diski darboğazını ortadan kaldırır.",
      "optionExplanationsTr": [
        "Parity'yi kaldırmak yedekliliği yok eder (RAID 0).",
        "Tam yansılama (mirroring) RAID 1'dir.",
        "N+2 disk ve iki farklı parity hesaplaması RAID 6'ya aittir.",
        null
      ],
      "source": {
        "file": "Lecture #4.pptx",
        "location": "Slayt 116–117"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-035",
      "topic": "Cache, Internal & External Memory",
      "period": "midterm",
      "type": "mcq",
      "question": "What does 'RPS miss' refer to in magnetic disk performance?",
      "options": [
        "Waiting one extra full revolution because the channel or controller was busy during reconnection",
        "Using a cache block smaller than 8 bytes",
        "Writing parity bits to a dedicated Hamming disk",
        "Erasing a flash block before writing a new page"
      ],
      "correctAnswer": 0,
      "explanationTr": "Rotational Positional Sensing (RPS) sırasında sektör kafa altına gelirken kontrol birimi veya kanal meşgulse bağlantı kurulamaz ve disk bir tam tur daha bekler (RPS miss).",
      "optionExplanationsTr": [
        null,
        "Cache blok boyutu manyetik disk RPS mekanizmasından bağımsızdır.",
        "Hamming tabanlı parite diski RAID 2'ye özgüdür.",
        "Flash blok silme işlemi SSD'ye aittir, mekanik disk dönüşüyle ilgili değildir."
      ],
      "source": {
        "file": "Lecture #4.pptx",
        "location": "Slayt 106"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-036",
      "topic": "Cache, Internal & External Memory",
      "period": "midterm",
      "type": "mcq",
      "question": "In a fully associative cache with main memory address length (s + w) bits and block size 2^w words, how many bits are in the Tag field?",
      "options": [
        "w bits",
        "s bits",
        "s - r bits",
        "r + w bits"
      ],
      "correctAnswer": 1,
      "explanationTr": "Slayt 38 özetine göre associative mapping'de line/set alanı yoktur; blok adresi olan $s$ bitin tamamı Tag alanıdır.",
      "optionExplanationsTr": [
        "$w$ bit word/offset alanıdır.",
        null,
        "$s - r$ bit direct mapping'deki tag uzunluğudur.",
        "Associative mapping'de line indeksi $r$ kullanılmaz."
      ],
      "source": {
        "file": "Lecture #4.pptx",
        "location": "Slayt 38"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-037",
      "topic": "Cache, Internal & External Memory",
      "period": "midterm",
      "type": "numeric",
      "question": "A 2-way set-associative cache has 16-byte lines and a total size of 8 KB. Main memory is 64 MB and byte-addressable. Express the Tag, Set, and Word bit widths separated by commas (e.g., 10, 8, 4).",
      "correctAnswer": "14, 8, 4",
      "explanationTr": "Adres $= \\log_2(64\\text{ MB}) = 26$ bit. Word $= \\log_2(16) = 4$ bit. Line sayısı $= 8192/16 = 512$, set sayısı $= 512/2 = 256 = 2^8 \\Rightarrow \\text{Set} = 8$ bit. Tag $= 26 - 8 - 4 = 14$ bit.",
      "source": [
        {
          "file": "Lecture #4.pptx",
          "location": "Slayt 42"
        },
        {
          "file": "Homework #3.pdf",
          "location": "Sayfa 1"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-ex-038",
      "topic": "Cache, Internal & External Memory",
      "period": "midterm",
      "type": "numeric",
      "question": "What is the minimum number of Hamming SEC check bits (K) required to protect a 16-bit data word (M = 16)?",
      "correctAnswer": "5",
      "explanationTr": "$2^K - 1 \\ge M + K$ eşitsizliğinde $K=4$ için $15 < 20$ yetersizdir; $K=5$ için $31 \\ge 21$ sağlanır (Table 5.2, Slayt 75).",
      "source": [
        {
          "file": "Lecture #4.pptx",
          "location": "Slayt 75"
        },
        {
          "file": "Homework #3.pdf",
          "location": "Sayfa 1"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-ex-039",
      "topic": "Cache, Internal & External Memory",
      "period": "midterm",
      "type": "numeric",
      "question": "A magnetic disk spins at 12,000 RPM and has an average seek time of 6 ms. What is the average access time (in milliseconds)?",
      "correctAnswer": "8.5",
      "explanationTr": "Bir tam tur süresi $= 60000 / 12000 = 5$ ms. Ortalama rotational delay $= 5/2 = 2.5$ ms. $\\text{Access time} = 6 + 2.5 = 8.5$ ms.",
      "source": {
        "file": "Lecture #4.pptx",
        "location": "Slayt 106"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-040",
      "topic": "Cache, Internal & External Memory",
      "period": "midterm",
      "type": "short",
      "question": "Name the three cache coherency approaches described in Lecture #4 for shared-memory bus systems.",
      "correctAnswer": "Bus watching with write through, hardware transparency, and non-cacheable memory.",
      "explanationTr": "Slayt 48 notlarına göre paylaşımlı bellekte cache coherency için üç yaklaşım: bus watching with write through, hardware transparency ve non-cacheable memory.",
      "source": {
        "file": "Lecture #4.pptx",
        "location": "Slayt 48"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-041",
      "topic": "Input/Output & Operating System Support",
      "period": "both",
      "type": "mcq",
      "question": "Which characteristic belongs specifically to memory-mapped I/O?",
      "options": [
        "Devices and memory use completely separate address spaces",
        "Only specialized IN and OUT instructions can access devices",
        "Devices and memory share a single address space, so normal memory instructions work for I/O",
        "The CPU never reads device status registers"
      ],
      "correctAnswer": 2,
      "explanationTr": "Slayt 14 özetine göre memory-mapped I/O'da cihazlar ve bellek adres alanını paylaşır; özel I/O komutu gerekmez.",
      "optionExplanationsTr": [
        "Ayrı adres alanları isolated I/O'nun özelliğidir.",
        "Özel I/O komutları isolated I/O yaklaşımında kullanılır.",
        null,
        "Programmed I/O'da CPU bellek okuma komutlarıyla cihaz durum kayıtçılarını okur."
      ],
      "source": {
        "file": "Lecture #5.pptx",
        "location": "Slayt 14"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-042",
      "topic": "Input/Output & Operating System Support",
      "period": "both",
      "type": "mcq",
      "question": "In which I/O technique does the CPU transfer an entire block of data with CPU involvement only at the start and end of the transfer?",
      "options": [
        "Programmed I/O",
        "Interrupt-driven I/O",
        "Software polling",
        "Direct Memory Access (DMA)"
      ],
      "correctAnswer": 3,
      "explanationTr": "DMA modülü belleğe doğrudan erişir ve tüm veri bloğunu aktarır; CPU yalnızca transfer başında ve sonunda bilgilendirilir.",
      "optionExplanationsTr": [
        "Programmed I/O'da CPU her veri birimini bekleyerek kendisi taşır.",
        "Interrupt-driven I/O'da CPU her word/byte hazır olduğunda kesme alıp transferi yönetir.",
        "Software polling kesme yapan cihazı bulmak için kullanılan bir tanımlama yöntemidir.",
        null
      ],
      "source": {
        "file": "Lecture #5.pptx",
        "location": "Slayt 25–28, 39"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-043",
      "topic": "Input/Output & Operating System Support",
      "period": "both",
      "type": "mcq",
      "question": "Which OS scheduler acts as the dispatcher and makes fine-grained decisions about which ready process runs next?",
      "options": [
        "Short-term scheduler",
        "Long-term scheduler",
        "Medium-term scheduler",
        "DMA scheduler"
      ],
      "correctAnswer": 0,
      "explanationTr": "Slayt 73'e göre short-term scheduler (dispatcher) sık çalışır ve bir sonraki çalıştırılacak process'i seçer.",
      "optionExplanationsTr": [
        null,
        "Long-term scheduler işlerin sisteme kabulünü ve multiprogramming derecesini belirler.",
        "Medium-term scheduler swapping/swap-in kararlarını yönetir.",
        "DMA scheduler diye bir işletim sistemi çizelgeleyicisi tanımlanmamıştır."
      ],
      "source": {
        "file": "Lecture #5.pptx",
        "location": "Slayt 72–73"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-044",
      "topic": "Input/Output & Operating System Support",
      "period": "both",
      "type": "mcq",
      "question": "What is thrashing in a demand-paging virtual memory system?",
      "options": [
        "Using an inverted page table with a hash collision",
        "When the processor spends most of its time swapping pages instead of executing instructions",
        "Mapping two segments to the same physical disk cylinder",
        "Clearing the TLB during an I/O interrupt"
      ],
      "correctAnswer": 1,
      "explanationTr": "Slayt 84'te tanımlandığı üzere thrashing, işlemcinin komut yürütmek yerine zamanının çoğunu sayfaları disk ile bellek arasında değiştirerek harcamasıdır.",
      "optionExplanationsTr": [
        "Hash çakışması inverted page table'da chaining ile çözülür; thrashing değildir.",
        null,
        "Segmentasyonun disk silindirleriyle eşleştirilmesi thrashing tanımı değildir.",
        "TLB temizlenmesi bağlam değişimiyle ilgilidir, thrashing değildir."
      ],
      "source": {
        "file": "Lecture #5.pptx",
        "location": "Slayt 84"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-045",
      "topic": "Input/Output & Operating System Support",
      "period": "both",
      "type": "mcq",
      "question": "Which device identification method uses a hardware interrupt-acknowledge signal passed serially from one I/O module to the next?",
      "options": [
        "Multiple interrupt lines",
        "Software poll",
        "Daisy chain (hardware poll)",
        "Virtual memory paging"
      ],
      "correctAnswer": 2,
      "explanationTr": "Daisy chain yönteminde interrupt acknowledge sinyali modüller arasında zincirleme ilerler ve isteği yapan ilk modül kendini tanıtır.",
      "optionExplanationsTr": [
        "Multiple interrupt lines her hat için ayrı fiziksel kablo kullanır.",
        "Software poll işlemcinin her modüle tek tek sormasıyla yapılır.",
        null,
        "Paging bellek yönetimi tekniğidir, kesme cihazı tanımlamaz."
      ],
      "source": {
        "file": "Lecture #5.pptx",
        "location": "Slayt 20"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-046",
      "topic": "Input/Output & Operating System Support",
      "period": "both",
      "type": "mcq",
      "question": "Which statement correctly contrasts paging and segmentation?",
      "options": [
        "Paging is visible to the programmer while segmentation is completely invisible",
        "Both always use variable-sized frames exclusively in hardware",
        "Segmentation cannot be combined with paging on Intel x86 processors",
        "Paging is typically invisible to the programmer while segmentation is usually visible for organizing and protecting data"
      ],
      "correctAnswer": 3,
      "explanationTr": "Slayt 89'a göre paging programcıya saydamdır ve daha büyük adres alanı sunar; segmentation genellikle programcıya görünürdür ve koruma/paylaşım/organizasyon sağlar.",
      "optionExplanationsTr": [
        "Tanım ters verilmiştir: görünür olan segmentation, saydam olan paging'dir.",
        "Paging sabit boyutlu page/frame kullanır.",
        "Intel x86 hem segmentation hem paging donanımını birlikte destekler.",
        null
      ],
      "source": {
        "file": "Lecture #5.pptx",
        "location": "Slayt 89–90"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-047",
      "topic": "Input/Output & Operating System Support",
      "period": "both",
      "type": "numeric",
      "question": "A system uses an inverted page table with a 20-bit physical frame number (m = 20). How many total entries does the inverted page table contain?",
      "correctAnswer": "1048576",
      "explanationTr": "Figure 8.17 (Slayt 86)'ye göre inverted page table her fiziksel bellek frame'i için bir girdi içerir; $m = 20$ bit için $2^{20} = 1\\,048\\,576$ girdi bulunur.",
      "source": {
        "file": "Lecture #5.pptx",
        "location": "Slayt 86"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-048",
      "topic": "Input/Output & Operating System Support",
      "period": "both",
      "type": "short",
      "question": "Why was Direct Cache Access (DCA) introduced alongside traditional DMA?",
      "correctAnswer": "Traditional DMA does not scale efficiently for very high-speed I/O/network packet traffic because data written to main memory causes extra memory latency and cache misses; DCA places packet data directly into the processor cache.",
      "explanationTr": "Yüksek hızlı ağ paket trafiğinde klasik DMA'nın ana belleğe yazması cache-miss gecikmesi doğurur; DCA veriyi doğrudan işlemci cache'ine yönlendirir.",
      "source": {
        "file": "Lecture #5.pptx",
        "location": "Slayt 32, 36–37"
      },
      "isNew": false
    },
    {
      "id": "cse309-ex-049",
      "topic": "CPU Structure, Pipelining, x86 & ARM",
      "period": "final",
      "type": "mcq",
      "question": "In the six-stage instruction pipeline (FI, DI, CO, FO, EI, WO), what is the exact role of the CO (Calculate Operands) stage?",
      "options": [
        "Read the next expected instruction into a prefetch buffer",
        "Calculate the effective address of each source operand",
        "Perform the arithmetic or logical operation in the ALU",
        "Store the final execution result back into main memory"
      ],
      "correctAnswer": 1,
      "explanationTr": "Sayfa 19'a göre CO (Calculate Operands) aşaması her kaynak operandın effective address hesabını (displacement, register indirect, indirect vb.) yapar.",
      "optionExplanationsTr": [
        "Bu görev FI (Fetch Instruction) aşamasına aittir.",
        null,
        "Bu görev EI (Execute Instruction) aşamasına aittir.",
        "Bu görev WO (Write Operand) aşamasına aittir."
      ],
      "source": {
        "file": "Lecture #6.pdf",
        "location": "Sayfa 19"
      },
      "isNew": true
    },
    {
      "id": "cse309-ex-050",
      "topic": "CPU Structure, Pipelining, x86 & ARM",
      "period": "final",
      "type": "mcq",
      "question": "Which type of data hazard is also called an antidependency?",
      "options": [
        "Read After Write (RAW)",
        "Write After Write (WAW)",
        "Write After Read (WAR)",
        "Control (Branch) Hazard"
      ],
      "correctAnswer": 2,
      "explanationTr": "Sayfa 28'e göre RAW = true dependency, WAR = antidependency (sonraki komutun yazma işlemini önceki komutun okumasından önce bitirmesi), WAW = output dependency'dir.",
      "optionExplanationsTr": [
        "RAW, true dependency olarak adlandırılır.",
        "WAW, output dependency olarak adlandırılır.",
        null,
        "Control hazard bir data hazard değil, dallanma tahmininden doğan hazard türüdür."
      ],
      "source": {
        "file": "Lecture #6.pdf",
        "location": "Sayfa 28"
      },
      "isNew": true
    },
    {
      "id": "cse309-ex-051",
      "topic": "CPU Structure, Pipelining, x86 & ARM",
      "period": "final",
      "type": "mcq",
      "question": "Which pair of branch prediction techniques consists strictly of DYNAMIC approaches that depend on execution history?",
      "options": [
        "Predict never taken and Predict by opcode",
        "Predict always taken and Taken/not taken switch",
        "Taken/not taken switch and Branch history table",
        "Predict by opcode and Branch history table"
      ],
      "correctAnswer": 2,
      "explanationTr": "Sayfa 34'e göre 1–3 (predict never taken, predict always taken, predict by opcode) static; 4–5 (taken/not taken switch ve branch history table) dynamic yöntemlerdir.",
      "optionExplanationsTr": [
        "Her ikisi de static yöntemdir; yürütme geçmişine bakmaz.",
        "Predict always taken static bir yöntemdir.",
        null,
        "Predict by opcode static bir yöntemdir."
      ],
      "source": {
        "file": "Lecture #6.pdf",
        "location": "Sayfa 34"
      },
      "isNew": true
    },
    {
      "id": "cse309-ex-052",
      "topic": "CPU Structure, Pipelining, x86 & ARM",
      "period": "final",
      "type": "mcq",
      "question": "In the ARM architecture, how many execution modes exist in total, and which privileged mode is NOT entered by any exception?",
      "options": [
        "7 modes in total; System mode",
        "6 modes in total; Supervisor mode",
        "7 modes in total; Abort mode",
        "5 modes in total; User mode"
      ],
      "correctAnswer": 0,
      "explanationTr": "Sayfa 48–49'a göre ARM 7 yürütme modu destekler: User mode + 6 Privileged mode. Bu 6 privileged moddan 5'i exception modudur (Supervisor, Abort, Undefined, FIQ, IRQ); System mode ise herhangi bir exception ile girilmeyen ve User mode registerlarını kullanan privileged moddur.",
      "optionExplanationsTr": [
        null,
        "Toplam 7 mod vardır ve Supervisor bir exception modudur.",
        "Abort mode bir bellek erişim hatasıyla girilen exception modudur.",
        "User mode privileged değildir ve toplam mod sayısı 7'dir."
      ],
      "source": {
        "file": "Lecture #6.pdf",
        "location": "Sayfa 48–49"
      },
      "isNew": true
    },
    {
      "id": "cse309-ex-053",
      "topic": "CPU Structure, Pipelining, x86 & ARM",
      "period": "final",
      "type": "short",
      "question": "Name the four Control and Status registers essential to instruction execution in a processor.",
      "correctAnswer": "Program Counter (PC), Instruction Register (IR), Memory Address Register (MAR), and Memory Buffer Register (MBR).",
      "explanationTr": "Sayfa 8'e göre komut yürütme için temel dört kontrol/durum kaydedicisi PC (sonraki komut adresi), IR (en son çekilen komut), MAR (bellek adresi) ve MBR (belleğe yazılacak veya bellekten okunan veri sözcüğü)'dir.",
      "source": {
        "file": "Lecture #6.pdf",
        "location": "Sayfa 8"
      },
      "isNew": true
    },
    {
      "id": "cse309-ex-054",
      "topic": "CPU Structure, Pipelining, x86 & ARM",
      "period": "final",
      "type": "short",
      "question": "List the five stages of the Intel 80486 instruction pipeline in execution order.",
      "correctAnswer": "Fetch, Decode stage 1 (D1), Decode stage 2 (D2), Execute (EX), and Write back (WB).",
      "explanationTr": "Sayfa 38'e göre Intel 80486 beş aşamalı bir pipeline kullanır: Fetch — prefetch buffer doldurma, Decode stage 1 (D1: opcode ve adresleme modu), Decode stage 2 (D2: ALU kontrol sinyalleri ve karmaşık adres hesabı), Execute (EX: ALU/cache/register) ve Write back (WB: register ve bayrak güncelleme).",
      "source": {
        "file": "Lecture #6.pdf",
        "location": "Sayfa 38"
      },
      "isNew": true
    }
  ],
  "exams": [
    {
      "id": "cse309-e1",
      "number": 1,
      "title": "Practice Exam 1 — Foundations, Performance, Cache & Disk",
      "totalPoints": 100,
      "questions": [
        {
          "id": "cse309-e1-q01",
          "type": "mcq",
          "topic": "Computer Evolution & IAS",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "In the IAS computer's 40-bit instruction word, how many bits are assigned to each opcode and each memory address?",
          "options": [
            "8-bit opcode and 12-bit address for each of two instructions",
            "16-bit opcode and 24-bit address for a single instruction",
            "4-bit opcode and 16-bit address for each of two instructions",
            "10-bit opcode and 10-bit address for each of two instructions"
          ],
          "correctIndex": 0,
          "explanationTr": "Figure 1.7b (Slayt 25)'e göre 40-bit IAS komut kelimesi iki adet 20-bit komuttan oluşur; her komutta 8-bit opcode ve 12-bit address ($2^{12}=4096$ konum) vardır.",
          "optionExplanationsTr": [
            null,
            "IAS kelimesi tek 40-bit komut değil, sol ve sağ olmak üzere iki adet 20-bit komut taşır.",
            "4-bit opcode ve 12-bit adres IAS'a değil Lecture #3'teki 16-bit hypothetical machine'e yakındır.",
            "IAS komut biçiminde opcode 8 bit, adres alanı 12 bittir; 10/10 eşit bölünme yoktur."
          ],
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 25, 28"
          },
          "isNew": false
        },
        {
          "id": "cse309-e1-q02",
          "type": "mcq",
          "topic": "Performance & Means",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "Why is the Geometric Mean (GM) often preferred over the Arithmetic Mean (AM) when aggregating normalized execution times relative to a reference computer?",
          "options": [
            "GM always yields a larger value than AM for identical datasets",
            "GM preserves consistent relative ranking regardless of which machine is chosen as the reference",
            "GM ignores all programs whose runtime is below 1 second",
            "GM equals the exact sum of raw execution times in seconds"
          ],
          "correctIndex": 1,
          "explanationTr": "Table 2.3 ve 2.4'te görüldüğü üzere normalize edilmiş sürelerde AM seçilen referans bilgisayara göre sıralamayı değiştirebilir; GM ise referans seçiminden bağımsızdır.",
          "optionExplanationsTr": [
            "Pozitif ve farklı sayılarda GM, AM'den büyük değil küçük veya eşit olur (Figure 2.6).",
            null,
            "GM tüm pozitif benchmark verilerini çarpımın $n$'inci kökü olarak hesaba katar.",
            "Ham süre toplamıyla doğrudan orantılı olan ölçü GM değil AM'dir."
          ],
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 89–90"
          },
          "isNew": false
        },
        {
          "id": "cse309-e1-q03",
          "type": "mcq",
          "topic": "Computer Arithmetic",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "What happens in twos complement representation when the integer 0 is negated (invert all bits and add 1)?",
          "options": [
            "It produces -0 as a distinct bit pattern",
            "It triggers a permanent hardware fault",
            "It returns the exact same all-zeros bit pattern (ignoring the final carry out)",
            "It produces the most negative integer in the range"
          ],
          "correctIndex": 2,
          "explanationTr": "Two's complement temsilinde tek bir sıfır vardır (`0000...0`); tüm bitler terslenip (`1111...1`) 1 eklendiğinde carry dışarı atılır ve sonuç yine tüm `0` olur.",
          "optionExplanationsTr": [
            "Ayrı +0 ve -0 gösterimleri sign-magnitude ve ones' complement'e özgüdür.",
            "Sıfırın tümleyeni geçerli bir işlemdir ve donanım hatası oluşturmaz.",
            null,
            "En küçük negatif sayı `1000...0` (-$2^{n-1}$) değeridir, sıfırın negatifi değildir."
          ],
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 47, 52"
          },
          "isNew": false
        },
        {
          "id": "cse309-e1-q04",
          "type": "mcq",
          "topic": "Digital Logic",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "How is a 4-to-1 multiplexer used when loading the Program Counter (PC) in a CPU?",
          "options": [
            "To permanently store the entire instruction cache inside flip-flops",
            "To generate parity bits for main memory error correction",
            "To convert analog quartz crystal waves into square clock pulses",
            "To select one source address (incremented PC, direct branch, or ALU displacement) to load into PC"
          ],
          "correctIndex": 3,
          "explanationTr": "Slayt 131 örneğinde multiplexer select hatları, PC'ye binary counter, IR veya ALU çıkışından hangisinin yükleneceğini seçer.",
          "optionExplanationsTr": [
            "MUX combinational bir seçici devredir; cache belleği saklamaz.",
            "Parite/check bitleri XOR tabanlı hata düzeltme devreleriyle üretilir.",
            "Kuvars kristal dalgasını dijital saat darbesine dönüştürmek analog-to-digital clock devresidir.",
            null
          ],
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 131"
          },
          "isNew": false
        },
        {
          "id": "cse309-e1-q05",
          "type": "mcq",
          "topic": "Interconnections & PCIe",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "What is the maximum size of the optional Data field carried inside a PCIe Transaction Layer Packet (TLP)?",
          "options": [
            "4096 bytes",
            "64 bytes",
            "256 bytes",
            "65536 bytes"
          ],
          "correctIndex": 0,
          "explanationTr": "Slayt 45 konuşmacı notlarına göre bir PCIe TLP içindeki Data alanı en fazla 4096 bayt içerebilir; bazı TLP'lerde Data alanı hiç bulunmaz.",
          "optionExplanationsTr": [
            null,
            "64 bayt tipik bir cache satır boyutudur, PCIe TLP maksimum veri sınırı değildir.",
            "256 bayt ders notunda TLP üst sınırı olarak verilmemiştir.",
            "65536 bayt TLP maksimum sınırı olan 4096 bayttan çok yüksektir."
          ],
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 45"
          },
          "isNew": false
        },
        {
          "id": "cse309-e1-q06",
          "type": "mcq",
          "topic": "Cache Design",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "Why does increasing cache line (block) size beyond a moderate range eventually cause the hit ratio to decrease?",
          "options": [
            "CPU registers can no longer hold 32-bit addresses",
            "Fewer blocks fit into the cache, causing useful blocks to be overwritten more often and distant words to be less likely reused",
            "Main memory becomes non-volatile automatically",
            "Spatial locality stops applying to sequential instruction streams"
          ],
          "correctIndex": 1,
          "explanationTr": "Slayt 49'a göre çok büyük bloklar (1) cache'e sığan toplam blok sayısını azaltıp erken üzerine yazmaya yol açar ve (2) istenen kelimeden uzak kelimelerin kullanılma olasılığı düşer.",
          "optionExplanationsTr": [
            "Cache line boyutu kayıtçı genişliğini değiştirmez.",
            null,
            "Blok boyutu ana belleğin uçuculuğunu (volatility) etkilemez.",
            "Sequential komutlarda spatial locality geçerliliğini korur; sorun kapasite ve uzak kelimelerdir."
          ],
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 49"
          },
          "isNew": false
        },
        {
          "id": "cse309-e1-q07-v2",
          "type": "mcq",
          "topic": "Pipeline Hazards",
          "period": "final",
          "homeworkDerived": false,
          "points": 4,
          "question": "In the instruction sequence `ADD EAX, EBX` followed immediately by `SUB ECX, EAX`, if `SUB` attempts to read `EAX` before `ADD` completes writing `EAX`, which hazard occurs?",
          "options": [
            "Write After Read (WAR) antidependency",
            "Read After Write (RAW) true dependency",
            "Write After Write (WAW) output dependency",
            "Control (branch) hazard"
          ],
          "correctIndex": 1,
          "explanationTr": "Sayfa 27–28'deki örneğe göre ilk komut (`ADD`) `EAX` kaydedicisini güncelleyip sonraki komut (`SUB`) yazma tamamlanmadan `EAX`'i okumaya çalıştığında Read After Write (RAW / true dependency) data hazard oluşur.",
          "optionExplanationsTr": [
            "WAR, önceki komutun okuduğu konuma sonraki komutun erken yazmasıdır.",
            null,
            "WAW, iki komutun aynı konuma ters sırada yazmasıdır.",
            "Control hazard koşullu dallanma tahmini hatasından doğar."
          ],
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 27–28"
          },
          "isNew": true
        },
        {
          "id": "cse309-e1-q08",
          "type": "mcq",
          "topic": "I/O & OS Support",
          "period": "both",
          "homeworkDerived": false,
          "points": 4,
          "question": "Which OS scheduler controls the degree of multiprogramming by deciding which newly submitted jobs are admitted into the system as processes?",
          "options": [
            "Short-term scheduler",
            "Interrupt vector table",
            "Bus arbiter",
            "Long-term scheduler"
          ],
          "correctIndex": 3,
          "explanationTr": "Slayt 72'ye göre long-term scheduler hangi programların sisteme kabul edileceğini belirler ve böylece degree of multiprogramming'i kontrol eder.",
          "optionExplanationsTr": [
            "Short-term scheduler (dispatcher) hazır süreçler arasından sıradakini çalıştırır.",
            "Interrupt vector table kesme hizmet rutini adreslerini tutar; iş kabulü yapmaz.",
            "Bus arbiter sistem veriyolu kullanım sırasını belirleyen donanım mekanizmasıdır.",
            null
          ],
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 72"
          },
          "isNew": false
        },
        {
          "id": "cse309-e1-q09",
          "type": "classic",
          "topic": "Architecture vs. Organization",
          "period": "midterm",
          "homeworkDerived": true,
          "points": 8,
          "scenario": "A processor company is designing two compatible models of the same CPU family. Model Lite executes integer multiply using repeated microcoded additions, while Model Pro includes a dedicated hardware multiplier unit. Both models share the exact same assembly instruction set and word sizes.",
          "question": "Classify (a) the existence of the multiply instruction and (b) the choice between repeated addition and a dedicated multiplier as computer architecture or computer organization, and explain why.",
          "modelAnswerEn": "The existence of the multiply instruction is a computer architecture (ISA) attribute because it is visible to the programmer and directly affects the logical execution and compiled binary code of a program. Choosing between repeated addition and a dedicated hardware multiplier unit is a computer organization attribute because both produce the same architectural result while remaining transparent to the programmer; it concerns operational units, hardware cost, speed, and control signals.",
          "explanationTr": "Programcıya görünür olan özellikler architecture (ISA), aynı sonucu farklı donanım/maliyet/hız dengesiyle gerçekleştiren saydam ayrıntılar ise organization'dır.",
          "rubric": [
            {
              "id": "cse309-e1-q09-r1",
              "textTr": "Multiply komutunun varlığını computer architecture (ISA) olarak doğru sınıflandırır ve programcıya görünürlüğünü belirtir",
              "termsEn": [
                "computer architecture",
                "ISA",
                "instruction set"
              ],
              "points": 4,
              "source": [
                {
                  "file": "Homework #1.pdf",
                  "location": "Sayfa 1"
                },
                {
                  "file": "Lecture #1.pptx",
                  "location": "Slayt 10"
                }
              ]
            },
            {
              "id": "cse309-e1-q09-r2",
              "textTr": "Dedicated multiplier vs. repeated add seçimini organization olarak sınıflandırır ve donanım/hız/maliyet boyutunu açıklar",
              "termsEn": [
                "computer organization",
                "transparent",
                "hardware"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #1.pptx",
                "location": "Slayt 10"
              }
            }
          ],
          "source": [
            {
              "file": "Homework #1.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #1.pptx",
              "location": "Slayt 10"
            }
          ],
          "isNew": false
        },
        {
          "id": "cse309-e1-q10",
          "type": "classic",
          "topic": "ARM Cortex-R Suitability",
          "period": "midterm",
          "homeworkDerived": true,
          "points": 8,
          "scenario": "An engineering team is selecting an ARM Cortex processor for four products: (1) an industrial robotic braking safety controller, (2) a smartphone running Android, (3) an automated hospital infusion pump requiring rapid deterministic response, and (4) a budget wireless door sensor requiring minimal gate count and ultra-low power.",
          "question": "For each of the four products, explain whether ARM Cortex-R is appropriate or whether Cortex-A or Cortex-M is a better fit.",
          "modelAnswerEn": "(1) Industrial robotic braking safety controller: Cortex-R is appropriate because it requires real-time, low-latency response and benefits from an MPU without needing a full virtual-memory OS. (2) Smartphone running Android: Cortex-R is not appropriate; Cortex-A/A50 is required because full-featured OSs like Android need an MMU for virtual memory and higher clock speeds. (3) Automated hospital infusion pump: Cortex-R is appropriate because it is safety-critical and requires deterministic real-time event handling. (4) Budget wireless door sensor: Cortex-R is overkill; Cortex-M (e.g., M0/M0+) is preferred for ultra-low power, minimal gate count, and low cost.",
          "explanationTr": "Cortex-R düşük gecikmeli real-time / safety-critical uygulamalar (MPU, genellikle MMU yok) için uygundur; tam OS isteyen cihazlarda Cortex-A, ultra düşük güç/maliyetli IoT düğümlerinde Cortex-M tercih edilir.",
          "rubric": [
            {
              "id": "cse309-e1-q10-r1",
              "textTr": "Fren kontrolörü ve infüzyon pompası için Cortex-R uygunluğunu real-time/low-latency gerekçesiyle açıklar",
              "termsEn": [
                "Cortex-R",
                "real-time",
                "MPU"
              ],
              "points": 4,
              "source": [
                {
                  "file": "Homework #1.pdf",
                  "location": "Sayfa 2"
                },
                {
                  "file": "Lecture #1.pptx",
                  "location": "Slayt 62"
                }
              ]
            },
            {
              "id": "cse309-e1-q10-r2",
              "textTr": "Smartphone için Cortex-A (MMU) ve kapı sensörü için Cortex-M (ultra-low power) tercihlerini gerekçelendirir",
              "termsEn": [
                "Cortex-A",
                "MMU",
                "Cortex-M"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #1.pptx",
                "location": "Slayt 62"
              }
            }
          ],
          "source": [
            {
              "file": "Homework #1.pdf",
              "location": "Sayfa 2"
            },
            {
              "file": "Lecture #1.pptx",
              "location": "Slayt 62"
            }
          ],
          "isNew": false
        },
        {
          "id": "cse309-e1-q11",
          "type": "classic",
          "topic": "Multiple Interrupts",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 8,
          "scenario": "A server handles simultaneous interrupts from a fast communication link, a magnetic disk controller, and a low-priority printer.",
          "question": "Compare the two approaches to handling multiple interrupts (disabling interrupts sequentially vs. defining interrupt priorities) and explain why a real-time communication link benefits from the second approach.",
          "modelAnswerEn": "In the sequential approach, interrupts are disabled while an interrupt handler runs, so any incoming interrupt remains pending and is checked only after the active handler finishes and re-enables interrupts. In the priority-based (nested) approach, each interrupt has a priority level, and a higher-priority interrupt can preempt a lower-priority handler immediately. A fast communication link benefits from priority-based handling because it cannot wait for a slow printer service routine to finish without risking lost data or missed deadlines.",
          "explanationTr": "Sequential yaklaşım basit ama yavaş cihaz kesmeleri hızlı cihazları bekletebilir; priority-based (nested) yaklaşım yüksek öncelikli iletişim kesmesinin düşük öncelikli rutini kesmesine izin verir.",
          "rubric": [
            {
              "id": "cse309-e1-q11-r1",
              "textTr": "Sequential (kesme kapatma) yaklaşımını doğru tanımlar",
              "termsEn": [
                "disable interrupts",
                "sequential"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #3.pptx",
                "location": "Slayt 20"
              }
            },
            {
              "id": "cse309-e1-q11-r2",
              "textTr": "Nested priority yaklaşımını ve hızlı iletişim hattına avantajını açıklar",
              "termsEn": [
                "priority",
                "preempt",
                "nested"
              ],
              "points": 5,
              "source": {
                "file": "Lecture #3.pptx",
                "location": "Slayt 20"
              }
            }
          ],
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 20"
          },
          "isNew": false
        },
        {
          "id": "cse309-e1-q12-v2",
          "type": "classic",
          "topic": "Control Hazards & Branch Prediction",
          "period": "final",
          "homeworkDerived": false,
          "points": 8,
          "scenario": "A deeply pipelined CPU experiences frequent conditional branches inside tight loops, causing repeated pipeline flushes and wasted clock cycles.",
          "question": "Explain what a control (branch) hazard is, contrast static vs. dynamic branch prediction techniques, and describe how a loop buffer helps reduce branch penalties in loops.",
          "modelAnswerEn": "A control (branch) hazard occurs when the pipeline makes an incorrect branch decision and fetches instructions that must subsequently be discarded (flushed). Static branch prediction techniques (predict never taken, predict always taken, predict by opcode) do not use prior execution history, whereas dynamic techniques (taken/not-taken switch, branch history table) adapt predictions based on runtime branch execution history. A loop buffer is a small, very high-speed memory maintained by the fetch stage holding the n most recently fetched sequential instructions; when a loop branches back to a target already in the buffer, instructions are supplied without main memory access time, minimizing branch delay.",
          "explanationTr": "Control hazard yanlış dallanma kararıyla pipeline'a alınan komutların atılmasıdır; static yöntemler geçmişe bakmazken dynamic yöntemler (switch, BHT) çalışma geçmişini kullanır; loop buffer ise son n ardışık komutu hızlı tamponda tutarak döngü dallanmalarında bellek erişimini ortadan kaldırır.",
          "rubric": [
            {
              "id": "cse309-e1-q12-v2-r1",
              "textTr": "Control (branch) hazard kavramını ve yanlış komutların atılmasını (flush) açıklar",
              "termsEn": [
                "control hazard",
                "branch",
                "discarded"
              ],
              "points": 2,
              "source": {
                "file": "Lecture #6.pdf",
                "location": "Sayfa 29"
              }
            },
            {
              "id": "cse309-e1-q12-v2-r2",
              "textTr": "Static (never/always/opcode) ve dynamic (switch, BHT) branch prediction farkını verir",
              "termsEn": [
                "static",
                "dynamic",
                "branch history table",
                "execution history"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #6.pdf",
                "location": "Sayfa 34"
              }
            },
            {
              "id": "cse309-e1-q12-v2-r3",
              "textTr": "Loop buffer'ın ardışık n komutu saklayarak döngülerde gecikmeyi nasıl azalttığını açıklar",
              "termsEn": [
                "loop buffer",
                "sequence",
                "memory access"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #6.pdf",
                "location": "Sayfa 32–33"
              }
            }
          ],
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 29, 32–34"
          },
          "isNew": true
        },
        {
          "id": "cse309-e1-q13",
          "type": "problem",
          "topic": "Benchmark MIPS, AM & HM",
          "period": "midterm",
          "homeworkDerived": true,
          "points": 12,
          "question": "Three benchmark programs each execute 150,000,000 instructions. Their execution times (in seconds) on Computers X, Y, and Z are: X = (15, 30, 50), Y = (25, 25, 25), and Z = (5, 50, 150). Calculate the MIPS rate of each program on each computer, the Arithmetic Mean (AM) and Harmonic Mean (HM) of the MIPS rates (equal weights), and state which mean yields the ranking consistent with total execution time.",
          "finalAnswer": "X: MIPS = (10, 5, 3), AM = 6.00, HM = 4.74; Y: MIPS = (6, 6, 6), AM = 6.00, HM = 6.00; Z: MIPS = (30, 3, 1), AM = 11.33, HM = 2.20. Harmonic Mean matches total time ranking: Y (75 s) > X (95 s) > Z (205 s).",
          "solutionStepsTr": [
            "Toplam yürütme süreleri: $T_X = 15 + 30 + 50 = 95$ s, $T_Y = 25 + 25 + 25 = 75$ s, $T_Z = 5 + 50 + 150 = 205$ s. Gerçek hız sıralaması: $Y > X > Z$.",
            "Her programda $150 \\times 10^6$ komut olduğundan $\\text{MIPS}_i = 150 / t_i$: X için $(10,\\; 5,\\; 3)$, Y için $(6,\\; 6,\\; 6)$, Z için $(30,\\; 3,\\; 1)$.",
            "Arithmetic Mean (AM): $\\text{AM}_X = (10+5+3)/3 = 6.00$, $\\text{AM}_Y = (6+6+6)/3 = 6.00$, $\\text{AM}_Z = (30+3+1)/3 = 34/3 \\approx 11.33$ (hatalı şekilde Z'yi en hızlı gösterir).",
            "Harmonic Mean (HM): $\\text{HM}_X = 3/(1/10 + 1/5 + 1/3) = 3/(19/30) = 90/19 \\approx 4.74$, $\\text{HM}_Y = 6.00$, $\\text{HM}_Z = 3/(1/30 + 1/3 + 1/1) = 3/(41/30) = 90/41 \\approx 2.20$.",
            "HM sıralaması $Y (6.00) > X (4.74) > Z (2.20)$ olup toplam yürütme süresi sıralamasıyla birebir uyumludur."
          ],
          "explanationTr": "Hız oranlarında (MIPS/MFLOPS) tek bir hızlı program AM ortalamasını yapay biçimde şişirir; doğru ortalama Harmonic Mean (HM)'dir.",
          "rubric": [
            {
              "id": "cse309-e1-q13-r1",
              "textTr": "Üç bilgisayar için tüm programların MIPS değerlerini doğru hesaplar",
              "termsEn": [
                "MIPS",
                "150/t"
              ],
              "points": 4,
              "source": [
                {
                  "file": "Homework #1.pdf",
                  "location": "Sayfa 1"
                },
                {
                  "file": "Lecture #1.pptx",
                  "location": "Slayt 84"
                }
              ]
            },
            {
              "id": "cse309-e1-q13-r2",
              "textTr": "AM değerlerini (6.00, 6.00, 11.33) doğru hesaplar",
              "termsEn": [
                "Arithmetic Mean"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #1.pptx",
                "location": "Slayt 88"
              }
            },
            {
              "id": "cse309-e1-q13-r3",
              "textTr": "HM değerlerini (4.74, 6.00, 2.20) ve doğru sıralamayı (Y > X > Z) verir",
              "termsEn": [
                "Harmonic Mean",
                "ranking"
              ],
              "points": 5,
              "source": [
                {
                  "file": "Homework #1.pdf",
                  "location": "Sayfa 1"
                },
                {
                  "file": "Lecture #1.pptx",
                  "location": "Slayt 88"
                }
              ]
            }
          ],
          "source": [
            {
              "file": "Homework #1.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #1.pptx",
              "location": "Slayt 84, 88"
            }
          ],
          "isNew": false
        },
        {
          "id": "cse309-e1-q14",
          "type": "problem",
          "topic": "Set-Associative Cache Address Format",
          "period": "midterm",
          "homeworkDerived": true,
          "points": 12,
          "question": "An 8-way set-associative cache has 64-byte lines and a total capacity of 16 KB. The 128 MB main memory is byte-addressable. Determine the total main memory address length, the number of lines, the number of sets, and the bit widths of the Tag, Set, and Word fields.",
          "finalAnswer": "Address = 27 bits, Lines = 256, Sets = 32, Tag = 16 bits, Set = 5 bits, Word = 6 bits.",
          "solutionStepsTr": [
            "Ana bellek boyutu: $128\\text{ MB} = 2^7 \\times 2^{20} = 2^{27}$ bayt $\\Rightarrow$ toplam adres uzunluğu $27$ bit.",
            "Line (block) boyutu: $64\\text{ B} = 2^6$ bayt $\\Rightarrow$ Word (offset) alanı $w = 6$ bit.",
            "Cache toplam satır sayısı: $m = 16\\text{ KB} / 64\\text{ B} = 16384 / 64 = 256$ satır.",
            "8-way set-associative ($k=8$) için set sayısı: $v = m / k = 256 / 8 = 32 = 2^5 \\Rightarrow$ Set alanı $d = 5$ bit.",
            "Tag alanı: $\\text{Tag} = 27 - 5 - 6 = 16$ bit. Kontrol: $16 + 5 + 6 = 27$ bit."
          ],
          "explanationTr": "Set-associative adres biçimi `[Tag | Set | Word]` şeklindedir; $s = 27 - 6 = 21$ olduğundan $\\text{Tag} = s - d = 21 - 5 = 16$ bit bulunur.",
          "rubric": [
            {
              "id": "cse309-e1-q14-r1",
              "textTr": "Toplam adres uzunluğunu (27 bit) ve Word alanını (6 bit) doğru bulur",
              "termsEn": [
                "address length",
                "27 bits",
                "Word"
              ],
              "points": 4,
              "source": [
                {
                  "file": "Homework #3.pdf",
                  "location": "Sayfa 1"
                },
                {
                  "file": "Lecture #4.pptx",
                  "location": "Slayt 42"
                }
              ]
            },
            {
              "id": "cse309-e1-q14-r2",
              "textTr": "Line (256), Set sayısı (32) ve Set bitini (5 bit) doğru hesaplar",
              "termsEn": [
                "sets",
                "5 bits"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #4.pptx",
                "location": "Slayt 42"
              }
            },
            {
              "id": "cse309-e1-q14-r3",
              "textTr": "Tag bitini (16 bit) doğru hesaplar ve toplamı doğrular",
              "termsEn": [
                "Tag",
                "16 bits"
              ],
              "points": 4,
              "source": [
                {
                  "file": "Homework #3.pdf",
                  "location": "Sayfa 1"
                },
                {
                  "file": "Lecture #4.pptx",
                  "location": "Slayt 42"
                }
              ]
            }
          ],
          "source": [
            {
              "file": "Homework #3.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #4.pptx",
              "location": "Slayt 42"
            }
          ],
          "isNew": false
        },
        {
          "id": "cse309-e1-q15",
          "type": "problem",
          "topic": "Magnetic Disk Performance",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 12,
          "question": "A magnetic disk rotates at 10,000 RPM and has an average seek time of 7 ms. A 64 KB contiguous read is transferred at 16 KB/ms. Calculate (a) the time for one full revolution, (b) the average access time, (c) the total I/O time without an RPS miss, and (d) the total I/O time if one RPS miss occurs.",
          "finalAnswer": "(a) 6 ms, (b) 10 ms, (c) 14 ms, (d) 20 ms.",
          "solutionStepsTr": [
            "(a) Bir tam tur süresi: $T_{\\text{rev}} = \\frac{60\\,000\\text{ ms/dk}}{10\\,000\\text{ RPM}} = 6$ ms.",
            "Ortalama rotational delay (yarım tur): $T_{\\text{rot}} = 6 / 2 = 3$ ms.",
            "(b) Ortalama access time: $T_{\\text{access}} = T_{\\text{seek}} + T_{\\text{rot}} = 7 + 3 = 10$ ms.",
            "Veri transfer süresi: $T_{\\text{transfer}} = 64\\text{ KB} / (16\\text{ KB/ms}) = 4$ ms.",
            "(c) RPS miss olmadan toplam süre: $T_{\\text{total}} = 10 + 4 = 14$ ms.",
            "(d) 1 RPS miss durumunda kanal yeniden bağlanması için 1 tam tur ($6$ ms) eklenir: $14 + 6 = 20$ ms."
          ],
          "explanationTr": "Slayt 106'ya göre access time seek + rotational delay toplamıdır; transfer time ayrıca eklenir ve RPS miss bir tam tur gecikme oluşturur.",
          "rubric": [
            {
              "id": "cse309-e1-q15-r1",
              "textTr": "Tam tur (6 ms) ve ortalama rotational delay (3 ms) değerlerini bulur",
              "termsEn": [
                "rotational delay",
                "6 ms"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #4.pptx",
                "location": "Slayt 106"
              }
            },
            {
              "id": "cse309-e1-q15-r2",
              "textTr": "Ortalama access time (10 ms) değerini doğru hesaplar",
              "termsEn": [
                "access time",
                "10 ms"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #4.pptx",
                "location": "Slayt 106"
              }
            },
            {
              "id": "cse309-e1-q15-r3",
              "textTr": "Transfer dahil toplam süreyi (14 ms) doğru bulur",
              "termsEn": [
                "transfer time",
                "14 ms"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #4.pptx",
                "location": "Slayt 106"
              }
            },
            {
              "id": "cse309-e1-q15-r4",
              "textTr": "1 RPS miss ile toplam süreyi (20 ms) doğru hesaplar",
              "termsEn": [
                "RPS miss",
                "20 ms"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #4.pptx",
                "location": "Slayt 106"
              }
            }
          ],
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 106"
          },
          "isNew": false
        }
      ]
    },
    {
      "id": "cse309-e2",
      "number": 2,
      "title": "Practice Exam 2 — Arithmetic, Logic, Execution Trace & Amdahl",
      "totalPoints": 100,
      "questions": [
        {
          "id": "cse309-e2-q01",
          "type": "mcq",
          "topic": "Computer Performance",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "According to Table 2.1, which performance factor matrix cell is affected by Instruction Set Architecture (ISA)?",
          "options": [
            "Instruction count (Ic) and cycles per instruction (p)",
            "Clock cycle time (tau) and memory cycle time (k) exclusively",
            "Only memory-reference latency (k)",
            "Only the number of memory references per instruction (m)"
          ],
          "correctIndex": 0,
          "explanationTr": "Table 2.1 (Slayt 84)'e göre ISA yalnızca `Ic` ve `p` sütunlarını etkiler; `m` derleyici tarafından, `k` ve `tau` ise işlemci/bellek hiyerarşisi tarafından etkilenir.",
          "optionExplanationsTr": [
            null,
            "`tau` işlemci/cache tasarımına, `k` ise cache ve bellek hiyerarşisine bağlıdır.",
            "Table 2.1'de `k` yalnızca cache and memory hierarchy satırında işaretlidir.",
            "`m` Table 2.1'de yalnızca compiler technology satırında işaretlidir."
          ],
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 84"
          },
          "isNew": false
        },
        {
          "id": "cse309-e2-q02-v2",
          "type": "mcq",
          "topic": "Register Organization & PSW",
          "period": "final",
          "homeworkDerived": false,
          "points": 4,
          "question": "Which register contains the word of data to be written to memory or the word most recently read from memory?",
          "options": [
            "Memory Address Register (MAR)",
            "Instruction Register (IR)",
            "Memory Buffer Register (MBR)",
            "Program Status Word (PSW)"
          ],
          "correctIndex": 2,
          "explanationTr": "Sayfa 8'e göre MBR (Memory Buffer Register) belleğe yazılacak veya bellekten en son okunan veri sözcüğünü tutar; MAR ise yalnızca bellek konumunun adresini tutar.",
          "optionExplanationsTr": [
            "MAR veri sözcüğünü değil, erişilecek bellek konumunun adresini tutar.",
            "IR bellekten en son çekilen komutu tutar.",
            null,
            "PSW durum bayraklarını (Sign, Zero, Carry, Overflow, Interrupt Enable, Supervisor vb.) tutar."
          ],
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 8–9"
          },
          "isNew": true
        },
        {
          "id": "cse309-e2-q03",
          "type": "mcq",
          "topic": "Floating-Point Arithmetic",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "In IEEE 754 floating-point addition (X + Y with X_E <= Y_E), what must be done before adding the significands?",
          "options": [
            "Multiply the two exponents together",
            "Convert both numbers to ones' complement integers",
            "Align the exponents by shifting the significand of the smaller-exponent operand (adjusting X_S by B^(X_E - Y_E))",
            "Discard the smaller operand completely regardless of exponent difference"
          ],
          "correctIndex": 2,
          "explanationTr": "Table 10.6 (Slayt 89)'ya göre toplama/çıkarma öncesinde küçük üslü sayının significand'ı üs farkı kadar kaydırılarak üsler eşitlenir.",
          "optionExplanationsTr": [
            "Üslerin çarpılması floating-point aritmetiğinde hiçbir işlemde yapılmaz (çarpmada üsler toplanır).",
            "IEEE 754 significand alanları ones' complement değil sign-magnitude mantığıyla saklanır.",
            null,
            "Küçük üslü terim ancak kaydırma hassasiyet sınırını aşarsa yok olur; genel kural üs eşitlemektir."
          ],
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 89"
          },
          "isNew": false
        },
        {
          "id": "cse309-e2-q04",
          "type": "mcq",
          "topic": "Boolean Minimization",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "Which two Boolean simplification methods are presented in Lecture #2 for reducing combinational logic expressions?",
          "options": [
            "Booth's algorithm and Restoring division",
            "LRU replacement and Write-back buffering",
            "Demand paging and Segmentation",
            "Karnaugh maps (K-map) and the Quine-McCluskey method"
          ],
          "correctIndex": 3,
          "explanationTr": "Lecture #2 Part 3 (Slayt 118–126) combinational fonksiyonların sadeleştirilmesi için Karnaugh map ve Quine-McCluskey yöntemlerini işler.",
          "optionExplanationsTr": [
            "Booth ve restoring division tamsayı çarpma/bölme algoritmalarıdır.",
            "LRU ve write-back cache yönetim politikalarıdır.",
            "Demand paging ve segmentation işletim sistemi sanal bellek teknikleridir.",
            null
          ],
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 118–126"
          },
          "isNew": false
        },
        {
          "id": "cse309-e2-q05",
          "type": "mcq",
          "topic": "Interconnections & PCIe",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "In PCIe data link layer operation, what happens when the receiving DLL detects an LCRC error in an arriving TLP?",
          "options": [
            "It eliminates the TLP and sends a NAK DLLP back so the transmitter retransmits the buffered copy",
            "It delivers the corrupted TLP directly to the transaction layer",
            "It permanently disables the PCIe root complex",
            "It converts the TLP into a Type 1 configuration cycle"
          ],
          "correctIndex": 0,
          "explanationTr": "Slayt 45'e göre LCRC hatası algılandığında DLL TLP'yi atar ve göndericiye NAK DLLP gönderir; gönderici sakladığı kopyayı yeniden iletir.",
          "optionExplanationsTr": [
            null,
            "Hatalı TLP üst katmana (TL) asla teslim edilmez.",
            "Tek paket hatasında bağlantı kalıcı olarak kapatılmaz; yeniden iletim yapılır.",
            "Type 1 configuration cycle köprü yapılandırmasıyla ilgilidir, hata kurtarma değildir."
          ],
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 45"
          },
          "isNew": false
        },
        {
          "id": "cse309-e2-q06",
          "type": "mcq",
          "topic": "RAID Levels",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "Which RAID level provides no redundancy at all, relying solely on data striping for performance?",
          "options": [
            "RAID 1",
            "RAID 0",
            "RAID 5",
            "RAID 6"
          ],
          "correctIndex": 1,
          "explanationTr": "Slayt 112'ye göre RAID 0 yedeklilik (redundancy) sunmayan tek RAID seviyesidir; yalnızca striping ile performans artırır.",
          "optionExplanationsTr": [
            "RAID 1 tam disk yansılama (mirroring) ile yedeklilik sağlar.",
            null,
            "RAID 5 dağıtılmış parity ile tek disk arızasına karşı koruma sağlar.",
            "RAID 6 çift parity (N+2 disk) ile iki disk arızasına karşı koruma sağlar."
          ],
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 112–117"
          },
          "isNew": false
        },
        {
          "id": "cse309-e2-q07",
          "type": "mcq",
          "topic": "DRAM vs. SRAM",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "Why does main memory typically use DRAM while cache memory uses SRAM?",
          "options": [
            "DRAM is faster and requires no periodic refresh",
            "SRAM is denser, cheaper per bit, and non-volatile",
            "DRAM offers higher density and lower cost per bit (requiring refresh), while SRAM is faster without needing refresh",
            "SRAM cannot be integrated onto the same silicon die as a processor"
          ],
          "correctIndex": 2,
          "explanationTr": "DRAM kapasitör tabanlı olduğu için periyodik refresh ister ama daha yoğun ve ucuzdur (main memory); SRAM flip-flop tabanlıdır, hızlıdır ve refresh gerektirmez (cache).",
          "optionExplanationsTr": [
            "Refresh gerektiren ve daha yavaş olan DRAM'dir.",
            "Her iki bellek de uçucudur (volatile); daha yoğun ve ucuz olan DRAM'dir.",
            null,
            "SRAM modern işlemcilerde doğrudan yonga içi (on-chip) cache olarak üretilir."
          ],
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 59–63"
          },
          "isNew": false
        },
        {
          "id": "cse309-e2-q08",
          "type": "mcq",
          "topic": "OS & Virtual Memory",
          "period": "both",
          "homeworkDerived": false,
          "points": 4,
          "question": "What is the main advantage of using an Inverted Page Table over a conventional per-process page table?",
          "options": [
            "It eliminates the need for a TLB in all architectures",
            "It allows each page to hold variable-sized code segments",
            "It removes all hash functions from virtual address translation",
            "It stores one entry per physical memory frame, bounding table size to physical memory rather than virtual address space"
          ],
          "correctIndex": 3,
          "explanationTr": "Figure 8.17 (Slayt 86)'ye göre inverted page table her fiziksel frame için tek girdi ($2^m$) tutar ve sanal adres uzayı büyüdüğünde tablo boyutunun aşırı büyümesini önler.",
          "optionExplanationsTr": [
            "TLB hızlandırması inverted page table ile birlikte de kritik önem taşır.",
            "Değişken boyutlu mantıksal bloklar paging'de değil segmentation'da bulunur.",
            "Inverted page table eşleme için bir hash fonksiyonu kullanır.",
            null
          ],
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 86"
          },
          "isNew": false
        },
        {
          "id": "cse309-e2-q09",
          "type": "classic",
          "topic": "CPU vs. Core & Multicore",
          "period": "midterm",
          "homeworkDerived": true,
          "points": 8,
          "scenario": "A server vendor markets a single-socket chip containing 16 independent processing units, each with its own ALU, control unit, registers, and private L1 cache, sharing an L3 cache.",
          "question": "Explain the distinction between a processor (CPU package) and a core in this chip, and explain why manufacturers shifted toward multicore designs instead of continuously increasing clock speed.",
          "modelAnswerEn": "In modern terminology, a core is an individual processing unit on a silicon chip (equivalent to a single CPU in a traditional single-CPU system), whereas a processor is the physical piece of silicon containing one or more cores—here, one multicore processor containing 16 cores. Manufacturers shifted to multicore designs because increasing clock speed and logic density hit physical limits such as power dissipation, heat generation, and diminishing returns on instruction-level parallelism, making multiple parallel cores more efficient for throughput.",
          "explanationTr": "Core bağımsız yürütme birimi, processor ise bir veya daha fazla core içeren fiziksel silikondur. Güç tüketimi ve ısı sınırları nedeniyle tek çekirdekte saat hızını artırmak yerine çok çekirdeğe geçilmiştir.",
          "rubric": [
            {
              "id": "cse309-e2-q09-r1",
              "textTr": "Core ve processor ayrımını doğru tanımlar (1 yonga = 1 multicore processor, 16 core)",
              "termsEn": [
                "core",
                "processor",
                "multicore"
              ],
              "points": 4,
              "source": [
                {
                  "file": "Homework #1.pdf",
                  "location": "Sayfa 1"
                },
                {
                  "file": "Lecture #1.pptx",
                  "location": "Slayt 17"
                }
              ]
            },
            {
              "id": "cse309-e2-q09-r2",
              "textTr": "Saat hızı/yoğunluk sınırlarını (power/heat) multicore geçiş gerekçesi olarak açıklar",
              "termsEn": [
                "power",
                "clock speed"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #1.pptx",
                "location": "Slayt 75–77"
              }
            }
          ],
          "source": [
            {
              "file": "Homework #1.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #1.pptx",
              "location": "Slayt 17, 75–77"
            }
          ],
          "isNew": false
        },
        {
          "id": "cse309-e2-q10",
          "type": "classic",
          "topic": "Gate-Level Adder/Subtractor Design",
          "period": "midterm",
          "homeworkDerived": true,
          "points": 8,
          "scenario": "A student must design a 7-bit twos complement full adder/subtractor using only basic logic gates (no predefined adder, ALU, or flip-flop modules), controlled by a single mode bit M (M = 0 for A + B, M = 1 for A - B).",
          "question": "Explain how the mode bit M transforms the adder into a subtractor using XOR gates and carry-in, and describe why a ripple-carry chain experiences increasing delay from bit 0 to bit 6.",
          "modelAnswerEn": "Using twos complement subtraction, A - B equals A + (~B) + 1. Each bit B_i passes through an XOR gate with mode bit M: when M = 0, B_i XOR 0 = B_i and C_0 = 0 (performing A + B); when M = 1, B_i XOR 1 = ~B_i and C_0 = 1 (performing A + ~B + 1 = A - B). Each bit stage is a gate-level full adder producing S_i = (A_i XOR B'_i) XOR C_i and C_{i+1} = A_i B'_i + C_i(A_i XOR B'_i). Because each stage waits for the carry output from the previous stage, gate delay accumulates across all 7 stages from LSB to MSB in a ripple-carry structure.",
          "explanationTr": "Mode biti M=1 iken XOR kapıları B bitlerini tersler ve ilk C_in=1 eklenerek two's complement çıkarma ($A + \\overline{B} + 1$) elde edilir. Ripple-carry'de her basamak önceki carry'yi beklediği için gecikme birikir.",
          "rubric": [
            {
              "id": "cse309-e2-q10-r1",
              "textTr": "M biti ile XOR tümleyen ve C_in=1 kullanarak çıkarma dönüşümünü açıklar",
              "termsEn": [
                "XOR",
                "carry-in",
                "twos complement"
              ],
              "points": 4,
              "source": [
                {
                  "file": "Homework #2.pdf",
                  "location": "Sayfa 1"
                },
                {
                  "file": "Lecture #2.pptx",
                  "location": "Slayt 52, 138–140"
                }
              ]
            },
            {
              "id": "cse309-e2-q10-r2",
              "textTr": "Ripple-carry gecikme birikimini LSB'den MSB'ye açıklar",
              "termsEn": [
                "ripple-carry",
                "gate delay"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #2.pptx",
                "location": "Slayt 141"
              }
            }
          ],
          "source": [
            {
              "file": "Homework #2.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #2.pptx",
              "location": "Slayt 52, 138–141"
            }
          ],
          "isNew": false
        },
        {
          "id": "cse309-e2-q11",
          "type": "classic",
          "topic": "System Bus Architecture",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 8,
          "scenario": "A computer designer is evaluating whether to keep a traditional shared system bus or migrate to a point-to-point interconnect like Intel QPI.",
          "question": "Describe the roles of data, address, and control lines in a shared bus, and explain two limitations that motivated the shift to point-to-point interconnects.",
          "modelAnswerEn": "In a shared bus, data lines carry actual data or instructions between modules (width impacts transfer rate), address lines identify source/destination memory or I/O locations (width defines maximum addressable capacity), and control lines coordinate access and timing (e.g., read/write, bus request/grant). Shared buses suffer from electrical/propagation bottlenecks as clock rates rise and from contention when multiple processors or DMA devices share a single communication pathway, which motivated layered high-speed point-to-point interconnects such as QPI and PCIe.",
          "explanationTr": "Shared bus üç hat grubu (data, address, control) kullanır; ancak yüksek hızlarda elektriksel/zamanlama darboğazı ve çoklu modül çakışması (contention) nedeniyle point-to-point bağlantılara geçilmiştir.",
          "rubric": [
            {
              "id": "cse309-e2-q11-r1",
              "textTr": "Data, address ve control hatlarının işlevlerini doğru açıklar",
              "termsEn": [
                "data lines",
                "address lines",
                "control lines"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #3.pptx",
                "location": "Slayt 26–27"
              }
            },
            {
              "id": "cse309-e2-q11-r2",
              "textTr": "Shared bus darboğazlarını ve point-to-point geçiş nedenlerini belirtir",
              "termsEn": [
                "point-to-point",
                "QPI",
                "bottleneck"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #3.pptx",
                "location": "Slayt 30–31"
              }
            }
          ],
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 26–31"
          },
          "isNew": false
        },
        {
          "id": "cse309-e2-q12",
          "type": "classic",
          "topic": "I/O Mapping Strategies",
          "period": "both",
          "homeworkDerived": false,
          "points": 8,
          "scenario": "An embedded CPU architect must decide between memory-mapped I/O and isolated I/O for controlling 64 peripheral status and data registers.",
          "question": "Compare memory-mapped I/O and isolated I/O in terms of address space usage, required instruction set support, and access flexibility.",
          "modelAnswerEn": "In memory-mapped I/O, I/O devices and main memory share a single address space. No special I/O instructions are required—every standard memory read/write instruction and addressing mode can access devices, providing high flexibility at the cost of consuming part of the memory address space. In isolated I/O, devices occupy a separate address space from memory, preserving the full memory address range, but requiring dedicated I/O instructions (e.g., IN/OUT) and separate I/O read/write control lines.",
          "explanationTr": "Memory-mapped I/O adres alanını paylaşır ve özel komut gerektirmez; isolated I/O ayrı adres alanı kullanır, bellek alanını korur ama özel I/O komutları ister.",
          "rubric": [
            {
              "id": "cse309-e2-q12-r1",
              "textTr": "Memory-mapped I/O'nun paylaşımlı adres alanı ve esnek komut avantajını açıklar",
              "termsEn": [
                "memory-mapped I/O",
                "shared address space"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #5.pptx",
                "location": "Slayt 14"
              }
            },
            {
              "id": "cse309-e2-q12-r2",
              "textTr": "Isolated I/O'nun ayrı adres alanı ve özel komut gereksinimini belirtir",
              "termsEn": [
                "isolated I/O",
                "special commands"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #5.pptx",
                "location": "Slayt 13–14"
              }
            }
          ],
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 13–14"
          },
          "isNew": false
        },
        {
          "id": "cse309-e2-q13",
          "type": "problem",
          "topic": "CPI & Amdahl Speedup (Multiply Mix)",
          "period": "midterm",
          "homeworkDerived": true,
          "points": 12,
          "question": "A program contains 15% floating-point multiply instructions taking 20 cycles each, and 85% other instructions taking 1 cycle each. Calculate: (a) the baseline CPI, (b) the percentage of execution time spent on floating-point multiplies, and (c) the overall speedup if multiplies are sped up by 2x, 4x, 10x, and infinitely fast (0 cycles).",
          "finalAnswer": "(a) CPI = 3.85; (b) 77.92%; (c) 2x -> 1.64, 4x -> 2.41, 10x -> 3.35, infinite -> 4.53.",
          "solutionStepsTr": [
            "(a) Temel CPI: $\\text{CPI}_{\\text{base}} = 0.85(1) + 0.15(20) = 0.85 + 3.00 = 3.85$ cycle/komut.",
            "(b) Çarpma payı: $f = \\frac{3.00}{3.85} = \\frac{60}{77} \\approx 0.7792 = 77.92\\%$.",
            "(c) $s$ kat hızlanmada yeni CPI $= 0.85 + 3.00/s$ ve $\\text{Speedup} = 3.85 / (0.85 + 3.00/s)$:",
            "2x: $3.85 / (0.85 + 1.50) = 3.85 / 2.35 \\approx 1.64$.",
            "4x: $3.85 / (0.85 + 0.75) = 3.85 / 1.60 \\approx 2.41$.",
            "10x: $3.85 / (0.85 + 0.30) = 3.85 / 1.15 \\approx 3.35$.",
            "Sonsuz (0 cycle): $3.85 / 0.85 = 77/17 \\approx 4.53$."
          ],
          "explanationTr": "Çarpma komutları sayının yalnızca %15'i iken toplam sürenin %77.92'sini alır; yine de %22.08'lik diğer komutlar nedeniyle maksimum speedup 4.53'ü geçemez.",
          "rubric": [
            {
              "id": "cse309-e2-q13-r1",
              "textTr": "Temel CPI'yi (3.85) doğru hesaplar",
              "termsEn": [
                "CPI",
                "3.85"
              ],
              "points": 3,
              "source": {
                "file": "Homework #2.pdf",
                "location": "Sayfa 1"
              }
            },
            {
              "id": "cse309-e2-q13-r2",
              "textTr": "Çarpma süre yüzdesini (%77.92) doğru bulur",
              "termsEn": [
                "77.92%",
                "fraction"
              ],
              "points": 3,
              "source": [
                {
                  "file": "Homework #2.pdf",
                  "location": "Sayfa 1"
                },
                {
                  "file": "Lecture #1.pptx",
                  "location": "Slayt 80"
                }
              ]
            },
            {
              "id": "cse309-e2-q13-r3",
              "textTr": "2x (1.64), 4x (2.41), 10x (3.35) ve sonsuz (4.53) speedup değerlerini doğru hesaplar",
              "termsEn": [
                "Amdahl",
                "speedup"
              ],
              "points": 6,
              "source": {
                "file": "Lecture #1.pptx",
                "location": "Slayt 80–81"
              }
            }
          ],
          "source": [
            {
              "file": "Homework #2.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #1.pptx",
              "location": "Slayt 80–81"
            }
          ],
          "isNew": false
        },
        {
          "id": "cse309-e2-q14",
          "type": "problem",
          "topic": "Hypothetical Machine Execution Trace (I/O)",
          "period": "midterm",
          "homeworkDerived": true,
          "points": 12,
          "question": "Using the hypothetical machine of Figure 3.4 with extended I/O opcodes 0011 (Load AC from I/O) and 0111 (Store AC to I/O), trace the execution (showing PC, IR, AC, and affected memory/I/O value at all 6 steps in hexadecimal) for the program starting at address 300: (1) Load AC from device 3, (2) Add contents of memory location 920, (3) Store AC to device 8. Assume device 3 supplies decimal 7 (0007 hex) and location 920 holds decimal 4 (0004 hex).",
          "finalAnswer": "Instructions: 300=3003, 301=5920, 302=7008. After Step 6: PC=303, IR=7008, AC=000B, device 8 receives 000B (11 decimal).",
          "solutionStepsTr": [
            "Komut kodlama (4-bit opcode + 12-bit adres/cihaz): `300: 3003` (`0011` + `003`), `301: 5920` (`0101` + `920`), `302: 7008` (`0111` + `008`).",
            "Step 1 (Fetch 1): `IR <- 3003`, `PC <- 300` (yürütme öncesi) ve sonraki fetch için `301`.",
            "Step 2 (Execute 1): Device 3'ten okunan `0007` AC'ye yüklenir -> `PC=301, IR=3003, AC=0007`.",
            "Step 3 (Fetch 2): `IR <- 5920` -> `PC=301, IR=5920, AC=0007`.",
            "Step 4 (Execute 2): `AC <- AC + M[920] = 0007 + 0004 = 000B` (11 ondalık), `PC=302, IR=5920, AC=000B`.",
            "Step 5 (Fetch 3): `IR <- 7008` -> `PC=302, IR=7008, AC=000B`.",
            "Step 6 (Execute 3): `AC=000B` değeri device 8'e yazılır -> `PC=303, IR=7008, AC=000B`, I/O device 8 = `000B`."
          ],
          "explanationTr": "Figure 3.5 izlemesinde her komut bir Fetch ve bir Execute adımından oluşur; sonuçlar hexadecimal olarak yazılır (`7 + 4 = 11 = 0x000B`).",
          "rubric": [
            {
              "id": "cse309-e2-q14-r1",
              "textTr": "Üç komutu doğru hex kodlar (`3003`, `5920`, `7008`)",
              "termsEn": [
                "3003",
                "5920",
                "7008"
              ],
              "points": 4,
              "source": [
                {
                  "file": "Homework #2.pdf",
                  "location": "Sayfa 2"
                },
                {
                  "file": "Lecture #3.pptx",
                  "location": "Slayt 10"
                }
              ]
            },
            {
              "id": "cse309-e2-q14-r2",
              "textTr": "Fetch/Execute adımlarını PC, IR ve AC değişimleriyle doğru izler",
              "termsEn": [
                "PC",
                "IR",
                "AC"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #3.pptx",
                "location": "Slayt 11"
              }
            },
            {
              "id": "cse309-e2-q14-r3",
              "textTr": "Nihai değerleri (PC=303, AC=000B, device 8=000B) doğru bulur",
              "termsEn": [
                "000B",
                "device 8"
              ],
              "points": 4,
              "source": [
                {
                  "file": "Homework #2.pdf",
                  "location": "Sayfa 2"
                },
                {
                  "file": "Lecture #3.pptx",
                  "location": "Slayt 11"
                }
              ]
            }
          ],
          "source": [
            {
              "file": "Homework #2.pdf",
              "location": "Sayfa 2"
            },
            {
              "file": "Lecture #3.pptx",
              "location": "Slayt 10–11"
            }
          ],
          "isNew": false
        },
        {
          "id": "cse309-e2-q15-v2",
          "type": "problem",
          "topic": "Instruction Pipeline Performance & Branch Penalty",
          "period": "final",
          "homeworkDerived": false,
          "points": 12,
          "question": "A 6-stage instruction pipeline (FI, DI, CO, FO, EI, WO) operates with a clock cycle time of $\\tau = 2$ ns (each stage takes 1 clock cycle) and executes a sequence of $n = 12$ instructions. Calculate: (a) the non-pipelined execution time $T_1$ (in cycles and ns), (b) the ideal pipelined execution time $T_k$ without hazards or branches (in cycles and ns), (c) the ideal speedup factor $S_k$ (rounded to 4 decimal places), and (d) the new total pipelined time and speedup if 1 taken conditional branch incurs a 4-cycle branch penalty (as in Figure 14.11).",
          "finalAnswer": "(a) 72 cycles (144 ns), (b) 17 cycles (34 ns), (c) 4.2353, (d) 21 cycles (42 ns), speedup = 3.4286.",
          "solutionStepsTr": [
            "(a) Pipeline olmadan $n = 12$ komutun her biri $k = 6$ çevrim sürer: $T_1 = n \\cdot k = 12 \\times 6 = 72$ çevrim; süre $72 \\times 2\\text{ ns} = 144$ ns.",
            "(b) İdeal $k = 6$ aşamalı pipeline'da ilk komut 6 çevrimde, kalan $n - 1 = 11$ komut her çevrimde 1 adet tamamlanır: $T_k = k + (n - 1) = 6 + 11 = 17$ çevrim; süre $17 \\times 2\\text{ ns} = 34$ ns.",
            "(c) İdeal hızlanma: $S_k = \\frac{T_1}{T_k} = \\frac{72}{17} \\approx 4.2353$ (teorik üst sınır $k = 6$).",
            "(d) 1 koşullu dallanma 4 çevrim branch penalty eklediğinde (Figure 14.11'deki gibi 4 komut atılır): $T_{k,\\text{branch}} = 17 + 4 = 21$ çevrim ($21 \\times 2\\text{ ns} = 42$ ns) ve yeni hızlanma $S = \\frac{72}{21} = \\frac{24}{7} \\approx 3.4286$ olur."
          ],
          "explanationTr": "6 aşamalı pipeline'da ideal süre $k + (n-1)$ çevrimdir; alınan bir koşullu dallanma pipeline'daki 4 komutu boşaltarak (4 çevrim penalty) hızlanmayı $4.2353$'ten $3.4286$'ya düşürür.",
          "rubric": [
            {
              "id": "cse309-e2-q15-v2-r1",
              "textTr": "Pipeline olmayan süreyi doğru hesaplar (72 çevrim / 144 ns)",
              "termsEn": [
                "72",
                "144 ns"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #6.pdf",
                "location": "Sayfa 20, 24"
              }
            },
            {
              "id": "cse309-e2-q15-v2-r2",
              "textTr": "İdeal pipeline süresini doğru hesaplar (17 çevrim / 34 ns)",
              "termsEn": [
                "17",
                "34 ns"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #6.pdf",
                "location": "Sayfa 20"
              }
            },
            {
              "id": "cse309-e2-q15-v2-r3",
              "textTr": "İdeal speedup değerini doğru bulur (72/17 = 4.2353)",
              "termsEn": [
                "4.2353",
                "speedup"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #6.pdf",
                "location": "Sayfa 24"
              }
            },
            {
              "id": "cse309-e2-q15-v2-r4",
              "textTr": "4 çevrim branch penalty ile yeni süre (21 çevrim / 42 ns) ve speedup (3.4286) değerini bulur",
              "termsEn": [
                "21",
                "42 ns",
                "3.4286"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #6.pdf",
                "location": "Sayfa 21"
              }
            }
          ],
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 19–24"
          },
          "isNew": true
        }
      ]
    },
    {
      "id": "cse309-e3",
      "number": 3,
      "title": "Practice Exam 3 — IAS, Hamming ECC, Little's Law & OS Scheduling",
      "totalPoints": 100,
      "questions": [
        {
          "id": "cse309-e3-q01-v2",
          "type": "mcq",
          "topic": "Intel 80486 Pipelining",
          "period": "final",
          "homeworkDerived": false,
          "points": 4,
          "question": "In the Intel 80486 5-stage pipeline, what is the specific responsibility of Decode Stage 2 (D2)?",
          "options": [
            "Expand each opcode into ALU control signals and control complex addressing-mode computations",
            "Keep the prefetch buffers full independently of other stages",
            "Update registers and status flags modified during Execute",
            "Decode the first 3 bytes of opcode and addressing-mode info from prefetch buffers"
          ],
          "correctIndex": 0,
          "explanationTr": "Sayfa 38'e göre Intel 80486'da D2 (Decode stage 2) her opcode'u ALU kontrol sinyallerine genişletir ve karmaşık adresleme modlarının hesabını yönetir.",
          "optionExplanationsTr": [
            null,
            "Bu görev Fetch aşamasına aittir.",
            "Bu görev Write back (WB) aşamasına aittir.",
            "Bu görev Decode stage 1 (D1) aşamasına aittir."
          ],
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 38"
          },
          "isNew": true
        },
        {
          "id": "cse309-e3-q02",
          "type": "mcq",
          "topic": "Performance & Benchmarks",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "In SPEC CPU benchmark terminology, what distinguishes the base metric from the peak metric?",
          "options": [
            "Base measures multi-core throughput while peak measures single-core latency",
            "Base enforces strict standard compiler guidelines while peak permits aggressive per-benchmark compiler optimizations",
            "Base reports energy in kJ while peak reports runtime in seconds",
            "Base skips floating-point programs while peak includes only integer programs"
          ],
          "correctIndex": 1,
          "explanationTr": "Slayt 98'e göre base metric tüm sonuçlarda zorunlu olup standart derleyici kuralları uygular; peak metric ise farklı derleyici optimizasyonlarına ve feedback-directed optimization'a izin verir.",
          "optionExplanationsTr": [
            "Tek görev süresi vs. throughput farkı speed ve rate metriklerine aittir.",
            null,
            "Güç ve enerji değerleri SPEC CPU2017'deki ayrı deneysel güç raporlamasıdır.",
            "Base ve peak hem integer hem floating-point testlerinde kullanılır."
          ],
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 98"
          },
          "isNew": false
        },
        {
          "id": "cse309-e3-q03",
          "type": "mcq",
          "topic": "Computer Arithmetic",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "In Booth's algorithm, which extra 1-bit register positioned logically to the right of Q0 is examined alongside Q0 to decide whether to add, subtract, or only shift?",
          "options": [
            "C (carry register)",
            "S (sign register)",
            "Q-1",
            "Z (zero flag)"
          ],
          "correctIndex": 2,
          "explanationTr": "Slayt 66'da tanımlandığı gibi Booth algoritması `Q0` ve mantıksal olarak onun hemen sağında yer alan 1-bit `Q-1` kayıtçısını birlikte inceler.",
          "optionExplanationsTr": [
            "`C` kayıtçısı işaretsiz çarpma algoritmasında taşma/carry tutmak için kullanılır.",
            "Booth algoritmasında ayrı bir `S` işaret kayıtçısı bulunmaz.",
            null,
            "Zero flag Booth adım kararını belirlemek için kullanılmaz."
          ],
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 66"
          },
          "isNew": false
        },
        {
          "id": "cse309-e3-q04",
          "type": "mcq",
          "topic": "IEEE 754 Floating-Point",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "In IEEE 754 binary32 format, which biased exponent values are reserved for special values (such as zero, subnormals, infinity, and NaN)?",
          "options": [
            "Exponent values 1 and 254",
            "Exponent value 127 only",
            "All even exponent values",
            "All-zeros (0) and all-ones (255)"
          ],
          "correctIndex": 3,
          "explanationTr": "Slayt 86 notlarına göre 1–254 normal sayılar içindir; tüm bitleri `0` ve tüm bitleri `1` (255) olan üs alanları özel değerlere ayrılır.",
          "optionExplanationsTr": [
            "1 ile 254 arasındaki tüm üs değerleri normal sayılar için kullanılır.",
            "127 biased üssü gerçek üs `0`'a ($2^0 = 1$) karşılık gelen normal bir değerdir.",
            "Çift/tek olma özel değer ayrımı oluşturmaz.",
            null
          ],
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 86"
          },
          "isNew": false
        },
        {
          "id": "cse309-e3-q05",
          "type": "mcq",
          "topic": "Computer Components",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "Which statement defines a 'hardwired program' as introduced in Lecture #3?",
          "options": [
            "A computation fixed by physically connecting basic logic components in a desired configuration",
            "A high-level program compiled into assembly code",
            "An interrupt service routine stored inside main memory",
            "A page table held inside the TLB"
          ],
          "correctIndex": 0,
          "explanationTr": "Slayt 2'ye göre belirli bir hesaplama için mantık bileşenlerini doğrudan fiziksel olarak bağlama sonucu oluşan yapıya hardwired program denir.",
          "optionExplanationsTr": [
            null,
            "Yüksek seviyeli kodların derlenmesi yazılım (software) yaklaşımıdır.",
            "Bellekte saklanan rutinler genel amaçlı donanım üzerindeki yazılımdır.",
            "TLB sayfa tablosu çevirilerini hızlandıran donanım önbelleğidir."
          ],
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 2–3"
          },
          "isNew": false
        },
        {
          "id": "cse309-e3-q06",
          "type": "mcq",
          "topic": "Cache Design",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "What is the purpose of a victim cache?",
          "options": [
            "To permanently replace main memory DRAM",
            "To reduce conflict-miss thrashing in direct-mapped caches by briefly retaining recently evicted lines",
            "To store operating system page tables exclusively",
            "To perform DMA transfers without CPU interrupts"
          ],
          "correctIndex": 1,
          "explanationTr": "Slayt 35'e göre victim cache, direct-mapped cache'ten çıkarılan satırları geçici tutarak çatışma kaynaklı miss'lerin maliyetini azaltır.",
          "optionExplanationsTr": [
            "Victim cache çok küçüktür ve ana belleğin yerini alamaz.",
            null,
            "Sayfa tablosu önbelleği victim cache değil TLB'dir.",
            "DMA transferleri I/O modülü görevidir."
          ],
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 35"
          },
          "isNew": false
        },
        {
          "id": "cse309-e3-q07",
          "type": "mcq",
          "topic": "RAID Levels",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "How many simultaneous disk failures can a RAID Level 6 array tolerate without losing data?",
          "options": [
            "Zero",
            "One",
            "Two (data is lost only if three disks fail within MTTR)",
            "All disks except one"
          ],
          "correctIndex": 2,
          "explanationTr": "Slayt 117'ye göre RAID 6 iki farklı parity hesabı ($N+2$ disk) tutar; veri kaybı için MTTR aralığında üç diskin arızalanması gerekir.",
          "optionExplanationsTr": [
            "Sıfır disk hatası toleransı RAID 0'a aittir.",
            "Tek disk arızasına tolerans RAID 3/4/5 seviyelerine aittir.",
            null,
            "Tüm diskler hariç tek disk kuralı parity tabanlı RAID 6'nın özelliği değildir."
          ],
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 117"
          },
          "isNew": false
        },
        {
          "id": "cse309-e3-q08",
          "type": "mcq",
          "topic": "I/O & OS Support",
          "period": "both",
          "homeworkDerived": false,
          "points": 4,
          "question": "In demand paging, what triggers a page fault?",
          "options": [
            "A CPU cache hit in L1",
            "A parity mismatch in the DRAM module",
            "Executing a direct-mapped memory write",
            "Referencing data or branching to an instruction on a page not currently in main memory"
          ],
          "correctIndex": 3,
          "explanationTr": "Slayt 84'e göre program ana bellekte henüz bulunmayan bir sayfadaki veriye eriştiğinde veya komuta dallandığında işletim sistemine page fault tetiklenir.",
          "optionExplanationsTr": [
            "L1 cache hit en hızlı başarılı erişimdir, page fault üretmez.",
            "DRAM parity uyuşmazlığı bellek hata düzeltme (ECC) olayıdır.",
            "Direct-mapped yazma normal cache işlemidir, sayfa hatası değildir.",
            null
          ],
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 84"
          },
          "isNew": false
        },
        {
          "id": "cse309-e3-q09",
          "type": "classic",
          "topic": "Gate-Level Multiplier Extension",
          "period": "midterm",
          "homeworkDerived": true,
          "points": 8,
          "scenario": "Having built a 7-bit gate-level adder/subtractor, a student must extend the design to support binary multiplication using only combinational gates (no predefined ALU, multiplier, or flip-flop modules).",
          "question": "Explain how unsigned binary multiplication decomposes into partial products and additions suitable for gate-level realization, and contrast that conceptually with Booth's algorithm for signed twos complement multiplication.",
          "modelAnswerEn": "Unsigned binary multiplication forms one partial product row per multiplier bit (ANDing the multiplicand with that multiplier bit, shifted left by its bit position) and sums those rows using cascaded gate-level binary adders. In contrast, Booth's algorithm handles signed twos complement operands directly without converting signs before and after multiplication; it inspects adjacent multiplier bits (Q0, Q-1) to add, subtract, or skip, reducing operations across runs of consecutive 1s or 0s.",
          "explanationTr": "İşaretsiz çarpma AND kapılarıyla partial product satırları üretip toplayıcılarla toplar; Booth algoritması ise `(Q0, Q-1)` bit çiftlerine bakarak ardışık 1/0 bloklarını atlar ve işaretli two's complement çarpımı doğrudan yürütür.",
          "rubric": [
            {
              "id": "cse309-e3-q09-r1",
              "textTr": "Partial products (AND + shift) ve adder toplaması mantığını açıklar",
              "termsEn": [
                "partial product",
                "AND",
                "adder"
              ],
              "points": 4,
              "source": [
                {
                  "file": "Homework #3.pdf",
                  "location": "Sayfa 1"
                },
                {
                  "file": "Lecture #2.pptx",
                  "location": "Slayt 61–63"
                }
              ]
            },
            {
              "id": "cse309-e3-q09-r2",
              "textTr": "Booth algoritmasının işaretli sayılarda ve ardışık 1/0 bloklarındaki avantajını açıklar",
              "termsEn": [
                "Booth's algorithm",
                "twos complement",
                "Q-1"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #2.pptx",
                "location": "Slayt 66–68"
              }
            }
          ],
          "source": [
            {
              "file": "Homework #3.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #2.pptx",
              "location": "Slayt 61–68"
            }
          ],
          "isNew": false
        },
        {
          "id": "cse309-e3-q10",
          "type": "classic",
          "topic": "ARM Cortex Family Selection",
          "period": "midterm",
          "homeworkDerived": true,
          "points": 8,
          "scenario": "A product portfolio contains four embedded devices: (1) an aircraft flight-control actuator, (2) a Linux-based smart TV, (3) an ultra-low-cost factory wireless humidity sensor, and (4) a high-speed enterprise mass-storage controller.",
          "question": "Classify whether ARM Cortex-R is suitable for each device, naming the better ARM Cortex family wherever Cortex-R is not the optimal choice.",
          "modelAnswerEn": "(1) Aircraft flight-control actuator: Cortex-R is appropriate because it is safety-critical and requires rapid, deterministic real-time response with MPU protection. (2) Linux-based smart TV: Cortex-R is not appropriate; Cortex-A/A50 is needed because full operating systems like Linux require an MMU for virtual memory and higher clock frequencies. (3) Wireless humidity sensor: Cortex-R is not optimal; Cortex-M (such as M0/M0+) fits best for ultra-low power, tiny gate count, and low cost. (4) Enterprise mass-storage controller: Cortex-R is appropriate (mass storage controllers are explicitly listed as a Cortex-R application).",
          "explanationTr": "Mass storage controller ve uçak aktüatörü gerçek zamanlı Cortex-R sınıfıdır; Linux çalıştıran TV MMU istediği için Cortex-A, kablosuz sensör ultra düşük güç/maliyet için Cortex-M gerektirir.",
          "rubric": [
            {
              "id": "cse309-e3-q10-r1",
              "textTr": "Uçak aktüatörü ve mass-storage controller için Cortex-R seçimini gerekçelendirir",
              "termsEn": [
                "Cortex-R",
                "mass storage",
                "real-time"
              ],
              "points": 4,
              "source": [
                {
                  "file": "Homework #1.pdf",
                  "location": "Sayfa 2"
                },
                {
                  "file": "Lecture #1.pptx",
                  "location": "Slayt 62"
                }
              ]
            },
            {
              "id": "cse309-e3-q10-r2",
              "textTr": "Smart TV için Cortex-A (MMU) ve sensör için Cortex-M (low power) seçer",
              "termsEn": [
                "Cortex-A",
                "Cortex-M",
                "MMU"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #1.pptx",
                "location": "Slayt 62"
              }
            }
          ],
          "source": [
            {
              "file": "Homework #1.pdf",
              "location": "Sayfa 2"
            },
            {
              "file": "Lecture #1.pptx",
              "location": "Slayt 62"
            }
          ],
          "isNew": false
        },
        {
          "id": "cse309-e3-q11-v2",
          "type": "classic",
          "topic": "ARM Processor Modes & FIQ",
          "period": "final",
          "homeworkDerived": false,
          "points": 8,
          "scenario": "An embedded real-time system built on an ARM processor must service high-frequency external data transfers with minimal context-switching overhead.",
          "question": "Describe ARM's 7 processor modes (distinguishing User, Exception, and System modes) and explain how FIQ (Fast Interrupt) and banked registers reduce context-switching overhead.",
          "modelAnswerEn": "ARM supports 7 execution modes: 1 unprivileged User mode (for normal applications, unable to access protected resources or change mode directly) and 6 Privileged modes consisting of 5 Exception modes (Supervisor, Abort, Undefined, IRQ, FIQ) plus System mode (a privileged mode for OS tasks that is not entered by an exception and shares User mode's registers). Each exception mode has dedicated banked registers (such as its own SP/R13, LR/R14, and SPSR). FIQ goes further by providing private banked registers R8_fiq through R14_fiq plus SPSR_fiq, eliminating the need to save general-purpose registers to memory during fast data-transfer interrupts and minimizing context-switch overhead; moreover, an FIQ cannot be interrupted.",
          "explanationTr": "ARM'daki 7 modun ayrımı (1 User + 5 Exception + 1 System) ve özellikle FIQ modunun R8_fiq–R14_fiq özel (banked) kaydedicileri sayesinde bellek üzerine register kaydetme yükünü ortadan kaldırarak hızlı bağlam değişimi sağlaması temel noktadır.",
          "rubric": [
            {
              "id": "cse309-e3-q11-v2-r1",
              "textTr": "7 modu (User, 5 Exception modu ve System modu) doğru sınıflandırır",
              "termsEn": [
                "User",
                "Supervisor",
                "Abort",
                "Undefined",
                "IRQ",
                "FIQ",
                "System"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #6.pdf",
                "location": "Sayfa 48–49"
              }
            },
            {
              "id": "cse309-e3-q11-v2-r2",
              "textTr": "System mode'un exception ile girilmediğini ve User registerlarını paylaştığını belirtir",
              "termsEn": [
                "System mode",
                "exception",
                "User mode"
              ],
              "points": 2,
              "source": {
                "file": "Lecture #6.pdf",
                "location": "Sayfa 49"
              }
            },
            {
              "id": "cse309-e3-q11-v2-r3",
              "textTr": "FIQ'nun özel banked registerları (R8_fiq–R14_fiq) ile register kaydetme maliyetini düşürdüğünü açıklar",
              "termsEn": [
                "FIQ",
                "private registers",
                "context switching"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #6.pdf",
                "location": "Sayfa 50, 52"
              }
            }
          ],
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 48–50, 52"
          },
          "isNew": true
        },
        {
          "id": "cse309-e3-q12",
          "type": "classic",
          "topic": "Device Identification for Interrupts",
          "period": "both",
          "homeworkDerived": false,
          "points": 8,
          "scenario": "A computer system connects multiple I/O modules over a shared bus and must identify which device raised an interrupt request.",
          "question": "Briefly explain the four device identification techniques covered in Lecture #5: multiple interrupt lines, software poll, daisy chain (hardware poll), and bus arbitration.",
          "modelAnswerEn": "(1) Multiple interrupt lines assign separate physical interrupt lines to modules, though the number of lines is limited by bus pins. (2) Software poll requires the CPU to branch to a general service routine that queries each I/O module in turn to find the requester. (3) Daisy chain (hardware poll) shares one interrupt line and passes an interrupt-acknowledge signal serially through modules until the requesting module responds with its vector. (4) Bus arbitration requires a module to gain bus master control before raising an interrupt and placing its vector directly onto the data lines.",
          "explanationTr": "Çoklu kesme hattı donanım piniyle sınırlıdır; software poll yavaştır; daisy chain önceliği fiziksel sıraya göre belirler; bus arbitration ise vektörlü doğrudan tanımlama sağlar.",
          "rubric": [
            {
              "id": "cse309-e3-q12-r1",
              "textTr": "Multiple interrupt lines ve software poll yöntemlerini açıklar",
              "termsEn": [
                "multiple interrupt lines",
                "software poll"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #5.pptx",
                "location": "Slayt 20"
              }
            },
            {
              "id": "cse309-e3-q12-r2",
              "textTr": "Daisy chain ve bus arbitration yöntemlerini açıklar",
              "termsEn": [
                "daisy chain",
                "bus arbitration"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #5.pptx",
                "location": "Slayt 20"
              }
            }
          ],
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 20"
          },
          "isNew": false
        },
        {
          "id": "cse309-e3-q13",
          "type": "problem",
          "topic": "IAS Instruction Decoding",
          "period": "midterm",
          "homeworkDerived": true,
          "points": 12,
          "question": "Given the following 40-bit hexadecimal memory contents of the IAS computer starting at address 090:\n090: 010FB210FC\n091: 050FD0F093\n092: 060FE210FC\nDecode each word into its two 20-bit IAS assembly instructions using Table 1.1 opcodes, and explain concisely what the program computes.",
          "finalAnswer": "090: LOAD M(0FB); STOR M(0FC). 091: ADD M(0FD); JUMP+ M(093,0:19). 092: SUB M(0FE); STOR M(0FC). Computes M(0FB)+M(0FD), stores M(0FB) if sum >= 0, else stores M(0FB)+M(0FD)-M(0FE) in M(0FC).",
          "solutionStepsTr": [
            "Her 10 hex basamaklık (40-bit) kelime iki 5 hex basamaklık (20-bit = 2 hex opcode + 3 hex adres) komuta bölünür.",
            "Adres `090`: sol `01 0FB` -> `LOAD M(0FB)` (`00000001`), sağ `21 0FC` -> `STOR M(0FC)` (`00100001`).",
            "Adres `091`: sol `05 0FD` -> `ADD M(0FD)` (`00000101`), sağ `0F 093` -> `JUMP+ M(093,0:19)` (`00001111`).",
            "Adres `092`: sol `06 0FE` -> `SUB M(0FE)` (`00000110`), sağ `21 0FC` -> `STOR M(0FC)` (`00100001`).",
            "İşlev: Başlangıçta `M(0FC) = M(0FB)` yapılır. `AC = M(0FB) + M(0FD)` hesaplanır; sonuç negatif değilse (`AC >= 0`) `093` sol komutuna atlanır (yani `M(0FC)` değeri `M(0FB)` olarak kalır). Negatifse `092`'ye devam edilip `AC - M(0FE)` değeri `M(0FC)`'ye yazılır."
          ],
          "explanationTr": "Table 1.1 IAS opcode tablosunda `01=LOAD`, `21=STOR`, `05=ADD`, `06=SUB`, `0F=JUMP+ (0:19)` olarak eşlenir.",
          "rubric": [
            {
              "id": "cse309-e3-q13-r1",
              "textTr": "090 ve 091 adreslerindeki 4 komutu doğru çözer",
              "termsEn": [
                "LOAD",
                "STOR",
                "ADD",
                "JUMP+"
              ],
              "points": 5,
              "source": [
                {
                  "file": "Homework #1.pdf",
                  "location": "Sayfa 1"
                },
                {
                  "file": "Lecture #1.pptx",
                  "location": "Slayt 28"
                }
              ]
            },
            {
              "id": "cse309-e3-q13-r2",
              "textTr": "092 adresindeki 2 komutu (`SUB M(0FE)`, `STOR M(0FC)`) doğru çözer",
              "termsEn": [
                "SUB",
                "STOR"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #1.pptx",
                "location": "Slayt 28"
              }
            },
            {
              "id": "cse309-e3-q13-r3",
              "textTr": "Programın koşullu dallanma mantığını ve `M(0FC)` sonucunu doğru açıklar",
              "termsEn": [
                "nonnegative",
                "M(0FC)"
              ],
              "points": 4,
              "source": {
                "file": "Homework #1.pdf",
                "location": "Sayfa 1"
              }
            }
          ],
          "source": [
            {
              "file": "Homework #1.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #1.pptx",
              "location": "Slayt 25, 28"
            }
          ],
          "isNew": false
        },
        {
          "id": "cse309-e3-q14",
          "type": "problem",
          "topic": "Hamming SEC Check Bits & Syndrome",
          "period": "midterm",
          "homeworkDerived": true,
          "points": 12,
          "question": "An 8-bit data word 10110100 (D8..D1) is to be stored in memory using the Hamming SEC algorithm (Figure 5.9-5.10). (a) Compute the check bits C8, C4, C2, C1 and write the 12-bit stored word (positions 12 down to 1). (b) If bit position 10 (D6) flips during read, compute the recomputed check bits and syndrome to locate the error.",
          "finalAnswer": "(a) C8C4C2C1 = 1001; stored 12-bit word (12..1) = 101110100001. (b) Recomputed check bits = 0011; syndrome = 1010 (position 10).",
          "solutionStepsTr": [
            "Veri bitleri (`D8..D1` = `10110100`): $D_8=1, D_7=0, D_6=1, D_5=1, D_4=0, D_3=1, D_2=0, D_1=0$.",
            "(a) Even-parity XOR check bitleri: $C_1 = D_1\\oplus D_2\\oplus D_4\\oplus D_5\\oplus D_7 = 0\\oplus 0\\oplus 0\\oplus 1\\oplus 0 = 1$; $C_2 = D_1\\oplus D_3\\oplus D_4\\oplus D_6\\oplus D_7 = 0\\oplus 1\\oplus 0\\oplus 1\\oplus 0 = 0$; $C_4 = D_2\\oplus D_3\\oplus D_4\\oplus D_8 = 0\\oplus 1\\oplus 0\\oplus 1 = 0$; $C_8 = D_5\\oplus D_6\\oplus D_7\\oplus D_8 = 1\\oplus 1\\oplus 0\\oplus 1 = 1$.",
            "12-bit yerleşim (`12..1`: `D8 D7 D6 D5 C8 D4 D3 D2 C4 D1 C2 C1`) = `1 0 1 1 1 0 1 0 0 0 0 1`.",
            "(b) Pozisyon 10 (`D6`) `1 -> 0` bozulunca yeniden hesaplananlar: $C_1'=1, C_2'=1, C_4'=0, C_8'=0$ (`0011`).",
            "Syndrome = saklanan `C` $\\oplus$ yeni `C'` = `1001` $\\oplus$ `0011` = `1010` $= 10$ (tam olarak hatalı pozisyon 10 bulunur ve terslenir)."
          ],
          "explanationTr": "Syndrome'da birden çok `1` biti bulunduğunda sayısal değeri doğrudan hatalı veri bit pozisyonunu işaret eder (`1010 = 10`).",
          "rubric": [
            {
              "id": "cse309-e3-q14-r1",
              "textTr": "Check bitlerini (`C8=1, C4=0, C2=0, C1=1`) doğru hesaplar",
              "termsEn": [
                "C8",
                "C4",
                "C2",
                "C1"
              ],
              "points": 5,
              "source": [
                {
                  "file": "Homework #3.pdf",
                  "location": "Sayfa 1"
                },
                {
                  "file": "Lecture #4.pptx",
                  "location": "Slayt 76–77"
                }
              ]
            },
            {
              "id": "cse309-e3-q14-r2",
              "textTr": "12-bit kelimeyi (`101110100001`) doğru sıralar",
              "termsEn": [
                "12-bit word",
                "positions"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #4.pptx",
                "location": "Slayt 76"
              }
            },
            {
              "id": "cse309-e3-q14-r3",
              "textTr": "Yeniden hesaplanan check bitlerini (`0011`) ve syndrome'u (`1010 = 10`) bulur",
              "termsEn": [
                "syndrome",
                "1010"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #4.pptx",
                "location": "Slayt 75, 77"
              }
            }
          ],
          "source": [
            {
              "file": "Homework #3.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #4.pptx",
              "location": "Slayt 75–77"
            }
          ],
          "isNew": false
        },
        {
          "id": "cse309-e3-q15",
          "type": "problem",
          "topic": "Little's Law & Amdahl's Law Combined",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 12,
          "question": "A steady-state single-core web server receives requests at an average rate of 200 requests/second, and each request spends an average of 0.04 s (40 ms) in the system. (a) Use Little's Law to find the average number of requests in the system. (b) Suppose 80% of request processing time is parallelizable and the server is upgraded to 4 cores with zero scheduling overhead. Find the Amdahl speedup, the new average time per request (assuming latency scales inversely with speedup), and the new average number of requests in the system.",
          "finalAnswer": "(a) L = 8 requests. (b) Speedup = 2.5, W_new = 0.016 s (16 ms), L_new = 3.2 requests.",
          "solutionStepsTr": [
            "(a) Little's Law: $L = \\lambda W = 200 \\times 0.04 = 8$ istek.",
            "(b) Amdahl's Law ($f = 0.80, N = 4$): $\\text{Speedup} = \\frac{1}{(1 - 0.80) + 0.80/4} = \\frac{1}{0.20 + 0.20} = \\frac{1}{0.40} = 2.5$.",
            "Yeni ortalama sistem süresi: $W_{\\text{new}} = 0.04 / 2.5 = 0.016$ s ($16$ ms).",
            "Aynı varış hızında yeni ortalama istek sayısı: $L_{\\text{new}} = \\lambda W_{\\text{new}} = 200 \\times 0.016 = 3.2$ istek."
          ],
          "explanationTr": "Little's Law ve Amdahl's Law birlikte kullanılarak çekirdek artışının ortalama kuyruk doluluğuna etkisi doğrudan hesaplanır.",
          "rubric": [
            {
              "id": "cse309-e3-q15-r1",
              "textTr": "Little's Law ile ilk ortalama istek sayısını (8) doğru hesaplar",
              "termsEn": [
                "Little's Law",
                "8 requests"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #1.pptx",
                "location": "Slayt 82"
              }
            },
            {
              "id": "cse309-e3-q15-r2",
              "textTr": "Amdahl speedup değerini (2.5) doğru bulur",
              "termsEn": [
                "Amdahl",
                "2.5"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #1.pptx",
                "location": "Slayt 80"
              }
            },
            {
              "id": "cse309-e3-q15-r3",
              "textTr": "Yeni W (0.016 s) ve yeni L (3.2 istek) değerlerini doğru hesaplar",
              "termsEn": [
                "0.016 s",
                "3.2"
              ],
              "points": 5,
              "source": {
                "file": "Lecture #1.pptx",
                "location": "Slayt 82"
              }
            }
          ],
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 80, 82"
          },
          "isNew": false
        }
      ]
    },
    {
      "id": "cse309-e4",
      "number": 4,
      "title": "Practice Exam 4 — Buses, Cache Mapping, Write Policy & Virtual Memory",
      "totalPoints": 100,
      "questions": [
        {
          "id": "cse309-e4-q01",
          "type": "mcq",
          "topic": "Computer Evolution & Cloud",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "In the IAS computer, which register holds the address of the NEXT instruction pair to be fetched from main memory?",
          "options": [
            "Program Counter (PC)",
            "Memory Buffer Register (MBR)",
            "Instruction Register (IR)",
            "Multiplier Quotient (MQ)"
          ],
          "correctIndex": 0,
          "explanationTr": "Slayt 26'ya göre IAS bilgisayarında `PC` (Program Counter), bellekten getirilecek sıradaki komut çiftinin adresini tutar.",
          "optionExplanationsTr": [
            null,
            "`MBR` bellek veya I/O ile aktarılan veri/komut kelimesini geçici tutar.",
            "`IR` yürütülmekte olan komutun 8-bit opcode'unu saklar.",
            "`MQ` ALU çarpma/bölme işlemlerinde operand/sonuç tutar."
          ],
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 26"
          },
          "isNew": false
        },
        {
          "id": "cse309-e4-q02",
          "type": "mcq",
          "topic": "Performance & Clock",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "Why does comparing clock frequencies alone between two different processor architectures NOT reliably indicate which processor runs programs faster?",
          "options": [
            "Clock frequency is always unrelated to quartz crystals",
            "Different architectures vary in instructions per program, cycles per instruction, and pipelining efficiency",
            "A higher clock frequency always reduces performance linearly",
            "Only memory-mapped I/O uses the system clock"
          ],
          "correctIndex": 1,
          "explanationTr": "Slayt 83'e göre komutların çoklu cycle gerektirmesi ve pipelining nedeniyle farklı işlemcilerde yalnızca saat hızına (Hz) bakmak yeterli performans karşılaştırması sağlamaz.",
          "optionExplanationsTr": [
            "Saat sinyalleri tipik olarak kuvars kristalden üretilir (Figure 2.5).",
            null,
            "Daha yüksek saat hızı tek başına performansı düşürmez; sadece tek başına yeterli ölçüt değildir.",
            "Sistem saati tüm işlemci adımlarını senkronize eder."
          ],
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 83"
          },
          "isNew": false
        },
        {
          "id": "cse309-e4-q03",
          "type": "mcq",
          "topic": "Digital Logic",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "Which two Boolean outputs does a single-bit half adder produce from two input bits X and Y?",
          "options": [
            "Quotient and Remainder",
            "Enable and Select",
            "Sum and Carry",
            "Set and Reset"
          ],
          "correctIndex": 2,
          "explanationTr": "Table 11.9a (Slayt 138)'e göre half adder iki giriş bitini toplayarak 1-bit `Sum` ve 1-bit `Carry` üretir.",
          "optionExplanationsTr": [
            "Bölüm ve kalan (quotient/remainder) bölme devresinin çıktılarıdır.",
            "Enable ve Select decoder/multiplexer kontrol girişleridir.",
            null,
            "Set ve Reset SR flip-flop girişleridir."
          ],
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 138"
          },
          "isNew": false
        },
        {
          "id": "cse309-e4-q04",
          "type": "mcq",
          "topic": "Computer Arithmetic",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "In Table 10.3, what is the storage width, exponent width, and bias of IEEE 754 binary128 (quadruple precision)?",
          "options": [
            "64 bits, 11-bit exponent, bias 1023",
            "128 bits, 16-bit exponent, bias 32767",
            "128 bits, 11-bit exponent, bias 1023",
            "128 bits, 15-bit exponent, bias 16383"
          ],
          "correctIndex": 3,
          "explanationTr": "Table 10.3 (Slayt 83)'e göre IEEE 754 `binary128` 128 bit toplam genişliğe, 15-bit üs alanına ve $2^{14}-1 = 16383$ bias değerine sahiptir.",
          "optionExplanationsTr": [
            "Bu değerler `binary64` (double precision) formatına aittir.",
            "Üs alanı 16 bit değil 15 bittir; işaret biti ayrıca 1 bittir.",
            "11-bit üs ve bias 1023 `binary64` parametreleridir.",
            null
          ],
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 83"
          },
          "isNew": false
        },
        {
          "id": "cse309-e4-q05",
          "type": "mcq",
          "topic": "Interconnections & PCIe",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "In PCI Express (PCIe), which packet group includes flow control, power management, and TLP ACK/NAK messages?",
          "options": [
            "Data Link Layer Packets (DLLPs)",
            "Transaction Layer Packets (TLPs)",
            "Memory Address Registers (MARs)",
            "IAS Instruction Buffer Packets (IBRs)"
          ],
          "correctIndex": 0,
          "explanationTr": "Slayt 45'e göre DLLP'lerin üç önemli grubu: flow control paketleri, power management paketleri ve TLP ACK/NAK paketleridir.",
          "optionExplanationsTr": [
            null,
            "TLP'ler uçtan uca bellek/IO/konfigürasyon işlem isteklerini ve en fazla 4096 B veriyi taşır.",
            "MAR bellek adresi tutan bir CPU kayıtçısıdır, PCIe paketi değildir.",
            "IBR IAS bilgisayarındaki sağ komut tampon kayıtçısıdır."
          ],
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 45"
          },
          "isNew": false
        },
        {
          "id": "cse309-e4-q06",
          "type": "mcq",
          "topic": "Cache Replacement",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "Which replacement algorithm evicts the cache line in a set that has gone the longest time without being referenced?",
          "options": [
            "First-In First-Out (FIFO)",
            "Least Recently Used (LRU)",
            "Least Frequently Used (LFU)",
            "Random replacement"
          ],
          "correctIndex": 1,
          "explanationTr": "Slayt 46'ya göre `Least Recently Used (LRU)`, en uzun süredir başvurulmamış (en eski son erişim zamanına sahip) bloğu cache'ten çıkarır.",
          "optionExplanationsTr": [
            "FIFO en eski erişilen değil, cache'e ilk yüklenen bloğu çıkarır.",
            null,
            "LFU en az sayıda referans alan bloğu çıkarır, en uzun süre dokunulmayanı değil.",
            "Random replacement rastgele seçim yapar."
          ],
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 46"
          },
          "isNew": false
        },
        {
          "id": "cse309-e4-q07-v2",
          "type": "mcq",
          "topic": "x86 Interrupts & Exceptions",
          "period": "final",
          "homeworkDerived": false,
          "points": 4,
          "question": "In x86 interrupt processing, what is the key distinction between an Interrupt and an Exception?",
          "options": [
            "Interrupts are generated by software instructions, whereas exceptions come from external hardware pins",
            "Interrupts are generated by a hardware signal at random times (maskable/nonmaskable), whereas exceptions are generated from software by instruction execution",
            "Exceptions use the interrupt vector table, whereas hardware interrupts bypass it",
            "Interrupts can only occur in real mode, whereas exceptions only occur in 64-bit mode"
          ],
          "correctIndex": 1,
          "explanationTr": "Sayfa 44'e göre Interrupts donanım sinyaliyle rastgele zamanlarda (maskable/nonmaskable) oluşur; Exceptions ise bir komutun yürütülmesiyle yazılımsal olarak (processor-detected veya programmed) tetiklenir.",
          "optionExplanationsTr": [
            "Tanımlar tam tersi verilmiştir: donanım kaynaklı olan interrupt, komut kaynaklı olan exception'dır.",
            null,
            "Hem interrupt hem exception türleri vector numarasıyla interrupt vector table'ı indeksler.",
            "Bu ayrım çalışma moduna göre değil, tetikleyici kaynağa (donanım vs. komut) göre yapılır."
          ],
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 44–45"
          },
          "isNew": true
        },
        {
          "id": "cse309-e4-q08",
          "type": "mcq",
          "topic": "I/O & DMA",
          "period": "both",
          "homeworkDerived": false,
          "points": 4,
          "question": "In the Intel 8237A DMA controller registers (Table 7.2), which register indicates whether channels 0-3 have reached their terminal count (TC) or have a DMA request pending?",
          "options": [
            "Command register",
            "Mode register",
            "Page table base register",
            "Status register"
          ],
          "correctIndex": 3,
          "explanationTr": "Table 7.2 (Slayt 31) konuşmacı notlarına göre Intel 8237A `Status` kayıtçısının D0–D3 bitleri terminal count (TC) bilgisini, D4–D7 bitleri bekleyen DMA isteğini gösterir.",
          "optionExplanationsTr": [
            "`Command` kayıtçısı DMA'yı etkinleştirir/devre dışı bırakır ve bellekten belleğe transferi kontrol eder.",
            "`Mode` kayıtçısı kanal seçimini ve okuma/yazma/verify çalışma kipini belirler.",
            "Page table base register sanal bellek yönetimi içindir, DMA kayıtçısı değildir.",
            null
          ],
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 31"
          },
          "isNew": false
        },
        {
          "id": "cse309-e4-q09",
          "type": "classic",
          "topic": "Cache Mapping & Write Policy Trade-offs",
          "period": "midterm",
          "homeworkDerived": true,
          "points": 8,
          "scenario": "An L1 cache design team is choosing among direct-mapped, fully associative, and 4-way set-associative organizations for a 4 KB cache with 32-byte lines, while also comparing write-through and write-back policies for main memory traffic.",
          "question": "Compare direct-mapped, fully associative, and k-way set-associative cache mapping in terms of placement flexibility, tag comparison hardware cost, and thrashing risk; then briefly state the main memory traffic trade-off between write-through and write-back.",
          "modelAnswerEn": "Direct mapping places each memory block into exactly one fixed cache line—simple and inexpensive, but prone to conflict-miss thrashing when two active blocks share a line. Fully associative mapping allows any block to occupy any cache line (maximizing flexibility and eliminating fixed-line conflicts), but requires complex hardware to compare all tags in parallel. Set-associative mapping (e.g., 4-way) is a compromise dividing the cache into sets of k lines: a block maps to one fixed set and can occupy any of its k lines, limiting parallel tag comparisons to k while lowering thrashing. For writes, write-through updates cache and main memory on every write (always valid memory, high traffic), whereas write-back updates only the cache and writes dirty lines back only on eviction (lower traffic, more complex coherency).",
          "explanationTr": "Set-associative mapping, direct mapping'in düşük maliyetini ve associative mapping'in esnekliğini birleştirir; write-through basit ama yüksek trafikli, write-back ise düşük trafikli ama dirty bit/coherency gerektiren politikadır.",
          "rubric": [
            {
              "id": "cse309-e4-q09-r1",
              "textTr": "Direct, associative ve set-associative mapping'i esneklik, donanım ve thrashing açısından karşılaştırır",
              "termsEn": [
                "direct mapping",
                "associative",
                "set-associative",
                "thrashing"
              ],
              "points": 5,
              "source": [
                {
                  "file": "Homework #3.pdf",
                  "location": "Sayfa 1"
                },
                {
                  "file": "Lecture #4.pptx",
                  "location": "Slayt 34, 38–42"
                }
              ]
            },
            {
              "id": "cse309-e4-q09-r2",
              "textTr": "Write-through ve write-back bellek trafiği farkını açıklar",
              "termsEn": [
                "write-through",
                "write-back",
                "dirty bit"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #4.pptx",
                "location": "Slayt 48"
              }
            }
          ],
          "source": [
            {
              "file": "Homework #3.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #4.pptx",
              "location": "Slayt 34, 38–42, 48"
            }
          ],
          "isNew": false
        },
        {
          "id": "cse309-e4-q10",
          "type": "classic",
          "topic": "External Data Bus Design Trade-offs",
          "period": "midterm",
          "homeworkDerived": true,
          "points": 8,
          "scenario": "Two microprocessor designs share the same clock frequency and internal architecture, but the team can either widen the external data bus (more pins/lines) or reduce the number of CPU cycles required per bus cycle.",
          "question": "Explain how both external data bus width and bus cycle duration affect maximum data transfer rate, and state one practical trade-off of simply widening the data bus.",
          "modelAnswerEn": "Maximum data transfer rate is proportional to (data bus width) / (CPU cycles per bus cycle). Widening the data bus transmits more bits per bus cycle, while shortening the bus cycle transfers words more frequently; either change raises peak throughput. A practical trade-off of widening the bus is increased hardware cost, extra package pins, PCB routing complexity, and higher power/signal integrity challenges compared with keeping a narrower bus running faster.",
          "explanationTr": "Veri yolu hızı genişlikle doğru, bus cycle süresiyle ters orantılıdır; ancak veri yolunu genişletmek daha fazla pin/hat ve maliyet gerektirir.",
          "rubric": [
            {
              "id": "cse309-e4-q10-r1",
              "textTr": "Genişlik ve bus cycle süresinin aktarım hızına etkisini doğru ilişkilendirir",
              "termsEn": [
                "data bus width",
                "bus cycle",
                "transfer rate"
              ],
              "points": 5,
              "source": [
                {
                  "file": "Homework #2.pdf",
                  "location": "Sayfa 2"
                },
                {
                  "file": "Lecture #3.pptx",
                  "location": "Slayt 26"
                }
              ]
            },
            {
              "id": "cse309-e4-q10-r2",
              "textTr": "Veri yolu genişletmenin donanım/maliyet/hat karmaşıklığı sakıncasını belirtir",
              "termsEn": [
                "cost",
                "width",
                "lines"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #3.pptx",
                "location": "Slayt 26"
              }
            }
          ],
          "source": [
            {
              "file": "Homework #2.pdf",
              "location": "Sayfa 2"
            },
            {
              "file": "Lecture #3.pptx",
              "location": "Slayt 26"
            }
          ],
          "isNew": false
        },
        {
          "id": "cse309-e4-q11",
          "type": "classic",
          "topic": "Hard Failures vs. Soft Errors",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 8,
          "scenario": "A mission-critical server experiences two memory anomalies within a month: one DRAM bit permanently sticks at logic 0 after years of wear, while another bit briefly flips from 1 to 0 and works normally after rewrite.",
          "question": "Classify each anomaly as a hard failure or soft error, identify the typical causes of each type, and explain how Hamming SEC/SEC-DED helps mitigate them.",
          "modelAnswerEn": "The permanently stuck-at-0 bit is a hard failure caused by physical defects, manufacturing flaws, harsh environmental abuse, or wear; affected cells cannot reliably store data again. The temporary flip that recovers after rewrite is a soft error—a random, nondestructive event typically caused by power supply problems or alpha particles from trace radioactive decay. Hamming error-correcting codes store K check bits with M data bits so that single-bit errors can be detected and corrected automatically via the syndrome (and double-bit errors detected with SEC-DED).",
          "explanationTr": "Kalıcı kusurlar hard failure, geçici tahribatsız bit değişimleri soft error'dur; Hamming kodu tek bitlik hataları syndrome yardımıyla otomatik düzeltebilir.",
          "rubric": [
            {
              "id": "cse309-e4-q11-r1",
              "textTr": "Hard failure ve soft error sınıflandırmasını ve tipik nedenlerini doğru verir",
              "termsEn": [
                "hard failure",
                "soft error",
                "alpha particles"
              ],
              "points": 5,
              "source": {
                "file": "Lecture #4.pptx",
                "location": "Slayt 72"
              }
            },
            {
              "id": "cse309-e4-q11-r2",
              "textTr": "Hamming SEC/SEC-DED'in hata tespit ve düzeltme rolünü açıklar",
              "termsEn": [
                "Hamming",
                "syndrome",
                "SEC-DED"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #4.pptx",
                "location": "Slayt 73–75"
              }
            }
          ],
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 72–75"
          },
          "isNew": false
        },
        {
          "id": "cse309-e4-q12",
          "type": "classic",
          "topic": "Segmentation vs. Paging",
          "period": "both",
          "homeworkDerived": false,
          "points": 8,
          "scenario": "An operating system architect on an x86-compatible system must explain to application engineers why the platform includes hardware support for both segmentation and paging.",
          "question": "Explain the core purpose and programmer visibility of paging versus segmentation, and list two advantages of segmentation highlighted in Lecture #5.",
          "modelAnswerEn": "Paging divides memory into fixed-size pages/frames and is normally invisible to the programmer; its main purpose is providing a larger virtual address space efficiently via demand paging. Segmentation divides memory into logical, variable-sized segments and is usually visible to the programmer for organizing code and data and assigning privilege/protection attributes. Advantages of segmentation include: (1) simplifying the handling of growing data structures, (2) allowing programs to be altered and recompiled independently without relinking everything, (3) facilitating sharing among processes, and (4) facilitating protection.",
          "explanationTr": "Paging saydamdır ve sanal bellek boyutu sağlar; segmentation görünürdür ve büyüyen veri yapıları, bağımsız derleme, paylaşım ve koruma avantajları sunar.",
          "rubric": [
            {
              "id": "cse309-e4-q12-r1",
              "textTr": "Paging (saydam) ve segmentation (görünür) ayrımını doğru açıklar",
              "termsEn": [
                "paging",
                "segmentation",
                "invisible",
                "visible"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #5.pptx",
                "location": "Slayt 89"
              }
            },
            {
              "id": "cse309-e4-q12-r2",
              "textTr": "Segmentation'ın en az iki avantajını (paylaşım, koruma, bağımsız derleme vb.) sayar",
              "termsEn": [
                "sharing",
                "protection",
                "growing data structures"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #5.pptx",
                "location": "Slayt 89"
              }
            }
          ],
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 89–92"
          },
          "isNew": false
        },
        {
          "id": "cse309-e4-q13",
          "type": "problem",
          "topic": "External Data Bus Transfer Rate Ratios",
          "period": "midterm",
          "homeworkDerived": true,
          "points": 12,
          "question": "Assuming identical CPU clock frequencies: (a) Processor P has a 16-bit external data bus with a 2-CPU-cycle bus cycle, and Processor Q has a 64-bit external data bus with a 5-CPU-cycle bus cycle. By what factor does Q's maximum data transfer rate exceed P's? (b) Processor R has a 48-bit external data bus with a 3-CPU-cycle bus cycle, and Processor S has a 64-bit external data bus with a 4-CPU-cycle bus cycle. Compare their maximum data transfer rates.",
          "finalAnswer": "(a) Q / P = 1.6 (Q is 1.6x faster than P). (b) R / S = 1.0 (equal maximum data transfer rates: 16 bits/CPU cycle each).",
          "solutionStepsTr": [
            "Genel bağıntı: $R \\propto \\frac{W}{C}$ ($W$: veri yolu genişliği bit, $C$: bir bus cycle'ın sürdüğü CPU cycle sayısı).",
            "(a) $R_P \\propto 16/2 = 8$ bit/CPU cycle; $R_Q \\propto 64/5 = 12.8$ bit/CPU cycle.",
            "Oran: $\\frac{R_Q}{R_P} = \\frac{64/5}{16/2} = \\frac{64 \\times 2}{16 \\times 5} = \\frac{128}{80} = \\frac{8}{5} = 1.6$.",
            "(b) $R_R \\propto 48/3 = 16$ bit/CPU cycle; $R_S \\propto 64/4 = 16$ bit/CPU cycle.",
            "Oran: $\\frac{R_R}{R_S} = \\frac{16}{16} = 1.0$; iki işlemcinin maksimum veri aktarım hızları eşittir."
          ],
          "explanationTr": "Daha geniş veri yolu her zaman daha hızlı demek değildir; bus cycle süresi de hesaba katılmalıdır ($48/3 = 64/4 = 16$ bit/cycle).",
          "rubric": [
            {
              "id": "cse309-e4-q13-r1",
              "textTr": "Doğru oran formülünü ($W/C$) yazar",
              "termsEn": [
                "bus width",
                "bus cycle"
              ],
              "points": 3,
              "source": [
                {
                  "file": "Homework #2.pdf",
                  "location": "Sayfa 2"
                },
                {
                  "file": "Lecture #3.pptx",
                  "location": "Slayt 26"
                }
              ]
            },
            {
              "id": "cse309-e4-q13-r2",
              "textTr": "(a) şıkkında Q/P = 1.6 sonucunu doğru hesaplar",
              "termsEn": [
                "1.6"
              ],
              "points": 5,
              "source": {
                "file": "Homework #2.pdf",
                "location": "Sayfa 2"
              }
            },
            {
              "id": "cse309-e4-q13-r3",
              "textTr": "(b) şıkkında R ve S hızlarının eşit (1.0) olduğunu gösterir",
              "termsEn": [
                "1.0",
                "equal"
              ],
              "points": 4,
              "source": {
                "file": "Homework #2.pdf",
                "location": "Sayfa 2"
              }
            }
          ],
          "source": [
            {
              "file": "Homework #2.pdf",
              "location": "Sayfa 2"
            },
            {
              "file": "Lecture #3.pptx",
              "location": "Slayt 26"
            }
          ],
          "isNew": false
        },
        {
          "id": "cse309-e4-q14",
          "type": "problem",
          "topic": "Comparing Cache Mapping Address Formats",
          "period": "midterm",
          "homeworkDerived": true,
          "points": 12,
          "question": "A byte-addressable main memory has a size of 256 MB, and the cache has a total capacity of 32 KB with 64-byte lines. Compute the main memory address field bit widths for: (a) Direct-mapped cache (Tag, Line, Word), (b) 4-way set-associative cache (Tag, Set, Word), and (c) Fully associative cache (Tag, Word).",
          "finalAnswer": "Address = 28 bits. (a) Direct: Tag=13, Line=9, Word=6. (b) 4-way Set-Assoc: Tag=15, Set=7, Word=6. (c) Associative: Tag=22, Word=6.",
          "solutionStepsTr": [
            "Toplam adres uzunluğu: $256\\text{ MB} = 2^8 \\times 2^{20} = 2^{28}$ bayt $\\Rightarrow 28$ bit.",
            "Word (offset) alanı: $64\\text{ B} = 2^6 \\Rightarrow w = 6$ bit (tüm haritalamalarda aynı).",
            "Toplam cache line sayısı: $m = 32\\text{ KB} / 64\\text{ B} = 32768 / 64 = 512 = 2^9$.",
            "(a) Direct-mapped: $r = 9$ bit Line, $\\text{Tag} = 28 - 9 - 6 = 13$ bit.",
            "(b) 4-way set-associative: set sayısı $v = 512 / 4 = 128 = 2^7 \\Rightarrow d = 7$ bit Set, $\\text{Tag} = 28 - 7 - 6 = 15$ bit.",
            "(c) Fully associative: line/set alanı yok $\\Rightarrow \\text{Tag} = 28 - 6 = 22$ bit."
          ],
          "explanationTr": "Associativity arttıkça Set alanı küçülür ve aynı miktarda bit Tag alanına kayar ($13 \\to 15 \\to 22$).",
          "rubric": [
            {
              "id": "cse309-e4-q14-r1",
              "textTr": "Toplam adres (28 bit), Word (6 bit) ve line sayısı (512) değerlerini bulur",
              "termsEn": [
                "28 bits",
                "6 bits",
                "512"
              ],
              "points": 3,
              "source": [
                {
                  "file": "Homework #3.pdf",
                  "location": "Sayfa 1"
                },
                {
                  "file": "Lecture #4.pptx",
                  "location": "Slayt 34"
                }
              ]
            },
            {
              "id": "cse309-e4-q14-r2",
              "textTr": "Direct mapping (13, 9, 6) bit genişliklerini doğru hesaplar",
              "termsEn": [
                "direct",
                "13",
                "9"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #4.pptx",
                "location": "Slayt 34"
              }
            },
            {
              "id": "cse309-e4-q14-r3",
              "textTr": "4-way set-associative (15, 7, 6) bit genişliklerini doğru hesaplar",
              "termsEn": [
                "set-associative",
                "15",
                "7"
              ],
              "points": 3,
              "source": [
                {
                  "file": "Homework #3.pdf",
                  "location": "Sayfa 1"
                },
                {
                  "file": "Lecture #4.pptx",
                  "location": "Slayt 42"
                }
              ]
            },
            {
              "id": "cse309-e4-q14-r4",
              "textTr": "Fully associative (22, 6) bit genişliklerini doğru hesaplar",
              "termsEn": [
                "associative",
                "22"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #4.pptx",
                "location": "Slayt 38"
              }
            }
          ],
          "source": [
            {
              "file": "Homework #3.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #4.pptx",
              "location": "Slayt 34, 38, 42"
            }
          ],
          "isNew": false
        },
        {
          "id": "cse309-e4-q15",
          "type": "problem",
          "topic": "Virtual Memory Address Translation & Inverted Page Table",
          "period": "both",
          "homeworkDerived": false,
          "points": 12,
          "question": "A byte-addressable system has a 32-bit virtual address space, 512 MB of physical main memory, and a 4 KB page size. Calculate: (a) the number of offset bits, virtual page number bits, and physical frame number bits; (b) the number of entries in an inverted page table vs. a conventional single-process page table; and (c) the physical address (in hex) corresponding to virtual address 0x0003A4F2 if virtual page 0x0003A maps to physical frame 0x0125C.",
          "finalAnswer": "(a) Offset = 12 bits, Page# = 20 bits, Frame# = 17 bits. (b) Inverted = 131,072 (2^17) entries; conventional = 1,048,576 (2^20) entries. (c) Physical address = 0x0125C4F2.",
          "solutionStepsTr": [
            "(a) Sayfa boyutu $4\\text{ KB} = 2^{12}$ bayt $\\Rightarrow$ Offset $= 12$ bit.",
            "Sanal sayfa numarası (Page #): $32 - 12 = 20$ bit.",
            "Fiziksel bellek $512\\text{ MB} = 2^9 \\times 2^{20} = 2^{29}$ bayt $\\Rightarrow$ fiziksel adres $29$ bit; Frame # $= 29 - 12 = 17$ bit.",
            "(b) Klasik sayfa tablosu sanal sayfa başına bir girdi tutar: $2^{20} = 1\\,048\\,576$ girdi. Inverted page table ise fiziksel frame başına bir girdi tutar: $2^{17} = 131\\,072$ girdi ($8\\times$ daha küçük).",
            "(c) `0x0003A4F2` adresinde son 3 hex basamak (12 bit) offset=`0x4F2`, üst kısım page=`0x0003A`. `0x0003A -> 0x0125C` eşleşmesiyle offset korunarak fiziksel adres `0x0125C4F2` elde edilir."
          ],
          "explanationTr": "Sanal-fiziksel adres çevirisinde offset bitleri değişmeden kopyalanır; inverted page table boyutu sanal değil fiziksel frame sayısına ($2^m$) bağlıdır.",
          "rubric": [
            {
              "id": "cse309-e4-q15-r1",
              "textTr": "Offset (12), Page# (20) ve Frame# (17) bitlerini doğru hesaplar",
              "termsEn": [
                "12 bits",
                "20 bits",
                "17 bits"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #5.pptx",
                "location": "Slayt 85"
              }
            },
            {
              "id": "cse309-e4-q15-r2",
              "textTr": "Klasik ($2^{20}$) ve inverted ($2^{17}$) tablo girdi sayılarını doğru bulur",
              "termsEn": [
                "inverted page table",
                "131,072"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #5.pptx",
                "location": "Slayt 86"
              }
            },
            {
              "id": "cse309-e4-q15-r3",
              "textTr": "Fiziksel adresi (`0x0125C4F2`) doğru birleştirir",
              "termsEn": [
                "0x0125C4F2",
                "offset"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #5.pptx",
                "location": "Slayt 85"
              }
            }
          ],
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 85–86"
          },
          "isNew": false
        }
      ]
    },
    {
      "id": "cse309-e5",
      "number": 5,
      "title": "Practice Exam 5 — Comprehensive Architecture, ECC, I/O & Disk",
      "totalPoints": 100,
      "questions": [
        {
          "id": "cse309-e5-q01-v2",
          "type": "mcq",
          "topic": "ARM RISC Architecture",
          "period": "final",
          "homeworkDerived": false,
          "points": 4,
          "question": "How does ARM's conditional execution of instructions improve pipeline efficiency?",
          "options": [
            "It eliminates the need for an ALU and shifter unit",
            "It converts all 32-bit instructions into variable-length x86 instructions",
            "It minimizes the need for conditional branch instructions, thereby reducing pipeline flushing",
            "It allows arithmetic operations to execute directly on main memory operands"
          ],
          "correctIndex": 2,
          "explanationTr": "Sayfa 46'ya göre ARM'daki conditional execution özelliği koşullu dallanma (conditional branch) ihtiyacını azaltarak pipeline flushing (boşaltma) sayısını düşürür ve verimliliği artırır.",
          "optionExplanationsTr": [
            "ARM'da ayrı ALU ve barrel shifter birimleri mevcuttur.",
            "ARM sabit uzunluklu komutlar (32-bit standart, 16-bit Thumb) kullanır.",
            null,
            "ARM bir load/store mimarisidir; veri işleme komutları yalnızca registerlar üzerinde çalışır."
          ],
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 46"
          },
          "isNew": true
        },
        {
          "id": "cse309-e5-q02",
          "type": "mcq",
          "topic": "ARM Architectures",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "Which instruction set(s) are supported by the ARM Cortex-M series microcontrollers?",
          "options": [
            "x86-64 only",
            "Thumb-2 only",
            "IAS 40-bit instruction set only",
            "PowerPC and SPARC"
          ],
          "correctIndex": 1,
          "explanationTr": "Slayt 62 konuşmacı notlarına göre Cortex-M ailesi düşük kapı sayısı ve düşük güç için yalnızca `Thumb-2` komut kümesini kullanır.",
          "optionExplanationsTr": [
            "x86-64 Intel/AMD ailesine aittir, ARM Cortex-M'ye değil.",
            null,
            "IAS tarihsel bir von Neumann makinesidir; ARM mikrodenetleyici ailesi değildir.",
            "PowerPC ve SPARC farklı RISC mimarileridir."
          ],
          "source": {
            "file": "Lecture #1.pptx",
            "location": "Slayt 62"
          },
          "isNew": false
        },
        {
          "id": "cse309-e5-q03",
          "type": "mcq",
          "topic": "Number Systems",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "What is the hexadecimal equivalent of the 12-bit binary string 101001101100?",
          "options": [
            "0xA5C",
            "0x96C",
            "0xA6C",
            "0xB6D"
          ],
          "correctIndex": 2,
          "explanationTr": "4'erli bit gruplamasıyla (Table 9.3, Slayt 29–30): `1010` = `A`, `0110` = `6`, `1100` = `C` dönüşümü sonucu `0xA6C` elde edilir.",
          "optionExplanationsTr": [
            "`5` ikili olarak `0101`'dir; orta grup `0110` = `6`'dır.",
            "`9` ikili olarak `1001`'dir; ilk grup `1010` = `A`'dır.",
            null,
            "`B` (`1011`) ve `D` (`1101`) verilen bit gruplarıyla eşleşmez."
          ],
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 29–30"
          },
          "isNew": false
        },
        {
          "id": "cse309-e5-q04",
          "type": "mcq",
          "topic": "Digital Logic & Registers",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "Which statement correctly describes a binary counter in Lecture #2?",
          "options": [
            "A combinational adder that ignores clock pulses",
            "An optical storage device for read-only data",
            "A cache coherency controller for shared buses",
            "A register whose value is easily incremented by 1 modulo its capacity"
          ],
          "correctIndex": 3,
          "explanationTr": "Slayt 159'a göre counter, değeri kapasitesi modulo'sunda kolayca 1 artırılabilen sequential bir kayıtçıdır.",
          "optionExplanationsTr": [
            "Counter sequential bir devredir; durumunu flip-flop elemanlarıyla saklar.",
            "Optik depolama CD-ROM gibi ikincil belleklerdir; counter değildir.",
            "Cache coherency çok çekirdekli önbellek tutarlılığı konusudur.",
            null
          ],
          "source": {
            "file": "Lecture #2.pptx",
            "location": "Slayt 159"
          },
          "isNew": false
        },
        {
          "id": "cse309-e5-q05",
          "type": "mcq",
          "topic": "Computer Function & Interrupts",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "In the hypothetical machine of Figure 3.4, which CPU register holds the instruction currently being executed?",
          "options": [
            "Instruction Register (IR)",
            "Accumulator (AC)",
            "Program Counter (PC)",
            "Memory Address Register (MAR)"
          ],
          "correctIndex": 0,
          "explanationTr": "Figure 3.4c (Slayt 10): `PC` sıradaki komut adresi, `IR` yürütülmekte olan komut, `AC` geçici veri saklama kayıtçısıdır.",
          "optionExplanationsTr": [
            null,
            "`AC` geçici veri/sonuç saklar.",
            "`PC` yürütülecek sıradaki komutun adresini tutar.",
            "`MAR` bellek adresini tutar; Figure 3.4c içindeki üç kayıtçıdan biri değildir."
          ],
          "source": {
            "file": "Lecture #3.pptx",
            "location": "Slayt 10"
          },
          "isNew": false
        },
        {
          "id": "cse309-e5-q06",
          "type": "mcq",
          "topic": "Main Memory Organization",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 4,
          "question": "In Lecture #4, what is the purpose of interleaved memory?",
          "options": [
            "To permanently replace optical drives with tape",
            "To organize DRAM banks so consecutive words can be accessed in parallel/overlapped to speed up block transfers",
            "To eliminate the need for parity or Hamming bits",
            "To disable caching for all CPU instructions"
          ],
          "correctIndex": 1,
          "explanationTr": "Interleaved memory (Slayt 71) ana belleği bağımsız bankalara bölerek ardışık kelimelerin eşzamanlı/örtüşmeli okunmasını sağlar ve blok aktarımını hızlandırır.",
          "optionExplanationsTr": [
            "Interleaved memory yarı iletken ana bellek (DRAM) organizasyonudur.",
            null,
            "Hata düzeltme kodları interleaved bellekten ayrı bir konudur.",
            "Cache devre dışı bırakılmaz; aksine cache satır dolguları hızlanır."
          ],
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 71, 93"
          },
          "isNew": false
        },
        {
          "id": "cse309-e5-q07",
          "type": "mcq",
          "topic": "I/O Techniques",
          "period": "both",
          "homeworkDerived": false,
          "points": 4,
          "question": "Which shared drawback affects BOTH programmed I/O and interrupt-driven I/O?",
          "options": [
            "Neither can transfer data to main memory",
            "Both require a dedicated I/O processor chip with its own instruction set",
            "Transfer rate is limited by CPU test/service speed and the CPU must execute instructions for every transfer",
            "Both automatically disable virtual memory paging"
          ],
          "correctIndex": 2,
          "explanationTr": "Slayt 25'e göre hem programmed hem interrupt-driven I/O'da hız CPU'nun test/servis hızıyla sınırlıdır ve CPU her aktarım için komut çalıştırmaya bağlıdır.",
          "optionExplanationsTr": [
            "Her iki yöntem de ana belleğe veri aktarımı gerçekleştirebilir.",
            "Kendi komut setine sahip bağımsız I/O işlemcisi evrimin en ileri (I/O processor/channel) aşamasıdır.",
            null,
            "I/O tekniği sanal bellek paging mekanizmasını devre dışı bırakmaz."
          ],
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 25"
          },
          "isNew": false
        },
        {
          "id": "cse309-e5-q08",
          "type": "mcq",
          "topic": "OS & Scheduling",
          "period": "both",
          "homeworkDerived": false,
          "points": 4,
          "question": "Which OS scheduler is directly part of the swapping function and decides when to swap processes back into main memory?",
          "options": [
            "Long-term scheduler",
            "Short-term scheduler",
            "Interrupt handler",
            "Medium-term scheduler"
          ],
          "correctIndex": 3,
          "explanationTr": "Slayt 73'e göre `medium-term scheduler` swapping işlevinin parçasıdır ve bellek gereksinimlerine/multiprogramming derecesine göre swap-in kararı verir.",
          "optionExplanationsTr": [
            "Long-term scheduler yeni işlerin sisteme kabulünü belirler.",
            "Short-term scheduler (dispatcher) hazır süreçler arasından sıradakini çalıştırır.",
            "Interrupt handler kesmeleri işleyen alt yordamdır; çizelgeleyici değildir.",
            null
          ],
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 73"
          },
          "isNew": false
        },
        {
          "id": "cse309-e5-q09",
          "type": "classic",
          "topic": "Architecture Compatibility Across Families",
          "period": "midterm",
          "homeworkDerived": true,
          "points": 8,
          "scenario": "A company released IBM System/360-inspired models ranging from budget entry-level servers to high-end enterprise servers. Software compiled for an entry model runs unchanged on higher-end models introduced years later.",
          "question": "Using the distinction between computer architecture and computer organization, explain how a family of processors preserves software compatibility while achieving vastly different cost and performance levels.",
          "modelAnswerEn": "All models in the family share the same computer architecture (ISA)—the same instruction set, data types, addressing modes, and programmer-visible behavior—so existing software binaries run unchanged across models. Meanwhile, each model varies its computer organization—such as cache sizes, bus widths, hardware execution units, control signal design, and memory technology—to trade off hardware cost against performance transparently to the programmer.",
          "explanationTr": "Aile uyumluluğu aynı ISA (architecture) korunarak sağlanır; hız/maliyet farklılıkları programcıya saydam organization değişiklikleriyle üretilir.",
          "rubric": [
            {
              "id": "cse309-e5-q09-r1",
              "textTr": "Yazılım uyumluluğunu aynı ISA (architecture) paylaşımına bağlar",
              "termsEn": [
                "architecture",
                "ISA",
                "compatibility"
              ],
              "points": 4,
              "source": [
                {
                  "file": "Homework #1.pdf",
                  "location": "Sayfa 1"
                },
                {
                  "file": "Lecture #1.pptx",
                  "location": "Slayt 10, 41–42"
                }
              ]
            },
            {
              "id": "cse309-e5-q09-r2",
              "textTr": "Farklı hız/maliyet hedeflerinin organization değişiklikleriyle sağlandığını açıklar",
              "termsEn": [
                "organization",
                "cost",
                "performance"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #1.pptx",
                "location": "Slayt 10, 41–42"
              }
            }
          ],
          "source": [
            {
              "file": "Homework #1.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #1.pptx",
              "location": "Slayt 10, 41–42"
            }
          ],
          "isNew": false
        },
        {
          "id": "cse309-e5-q10",
          "type": "classic",
          "topic": "I/O Techniques Evolution",
          "period": "both",
          "homeworkDerived": true,
          "points": 8,
          "scenario": "In Homework #2, the hypothetical CPU directly executes Load AC from I/O (0011) and Store AC to I/O (0111) instructions to move single words. A modern server instead transfers multi-megabyte disk blocks to memory.",
          "question": "Compare programmed I/O, interrupt-driven I/O, and DMA in terms of CPU involvement during a large block transfer, and explain why DMA replaces single-word I/O instructions like 0011/0111 for bulk data.",
          "modelAnswerEn": "In programmed I/O, the CPU executes explicit I/O commands (analogous to 0011/0111) and repeatedly polls device status until ready, wasting CPU cycles waiting for slow peripherals. In interrupt-driven I/O, the CPU performs other work while the device prepares data, yet it must still handle an interrupt and transfer every single word itself. In DMA, the I/O module takes control of the bus/memory path and moves an entire block directly to or from main memory, interrupting the CPU only at the start (setup) and completion of the block transfer—dramatically lowering CPU overhead for large transfers.",
          "explanationTr": "Tek kelimelik I/O komutları (`0011`/`0111`) büyük blok aktarımlarında CPU'yu kilitler; DMA yalnızca başlangıç ve bitişte CPU müdahalesiyle tüm bloğu doğrudan belleğe taşır.",
          "rubric": [
            {
              "id": "cse309-e5-q10-r1",
              "textTr": "Programmed I/O ve interrupt-driven I/O'daki CPU yükünü doğru karşılaştırır",
              "termsEn": [
                "programmed I/O",
                "interrupt-driven",
                "polling"
              ],
              "points": 4,
              "source": [
                {
                  "file": "Homework #2.pdf",
                  "location": "Sayfa 2"
                },
                {
                  "file": "Lecture #5.pptx",
                  "location": "Slayt 9, 16, 25"
                }
              ]
            },
            {
              "id": "cse309-e5-q10-r2",
              "textTr": "DMA'nın blok transfer avantajını ve başlangıç/bitiş CPU katılımını açıklar",
              "termsEn": [
                "DMA",
                "block transfer",
                "overhead"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #5.pptx",
                "location": "Slayt 25–28, 39"
              }
            }
          ],
          "source": [
            {
              "file": "Homework #2.pdf",
              "location": "Sayfa 2"
            },
            {
              "file": "Lecture #5.pptx",
              "location": "Slayt 9, 16, 25–28, 39"
            }
          ],
          "isNew": false
        },
        {
          "id": "cse309-e5-q11-v2",
          "type": "classic",
          "topic": "Condition Codes Trade-offs",
          "period": "final",
          "homeworkDerived": false,
          "points": 8,
          "scenario": "A CPU design team is debating whether to include hardware condition code flags (PSW flags) in a new pipelined processor ISA.",
          "question": "Provide two advantages and two disadvantages of using condition codes in a processor architecture, including their impact on pipelined implementations.",
          "modelAnswerEn": "Advantages: (1) Since normal arithmetic and data movement instructions set condition codes automatically, fewer explicit COMPARE and TEST instructions are needed; (2) conditional branches are simplified (and multiway branches are easier, e.g., a single TEST followed by two branches), and condition codes can be saved on the stack during subroutine calls. Disadvantages: (1) Condition codes add hardware/software complexity because different instructions modify flags differently, complicating microprogramming and compiler design, and they are irregular (outside the main data path, needing extra hardware connections); (2) in a pipelined implementation, condition codes require special synchronization to avoid conflicts.",
          "explanationTr": "Sayfa 7 tablosuna göre condition code'lar COMPARE/TEST ihtiyacını azaltır, dallanmaları ve alt program yığın kaydını kolaylaştırır; ancak donanım/derleyici karmaşıklığı, veri yolu dışı bağlantılar ve özellikle pipeline'da senkronizasyon zorunluluğu getirir.",
          "rubric": [
            {
              "id": "cse309-e5-q11-v2-r1",
              "textTr": "Condition codes için en az iki geçerli avantaj verir (daha az COMPARE/TEST, sade/çok yollu branch, stack'e kayıt)",
              "termsEn": [
                "COMPARE",
                "TEST",
                "multiway",
                "stack"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #6.pdf",
                "location": "Sayfa 7"
              }
            },
            {
              "id": "cse309-e5-q11-v2-r2",
              "textTr": "En az iki geçerli dezavantaj ve pipeline senkronizasyon etkisini açıklar",
              "termsEn": [
                "complexity",
                "irregular",
                "pipelined",
                "synchronization"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #6.pdf",
                "location": "Sayfa 7"
              }
            }
          ],
          "source": {
            "file": "Lecture #6.pdf",
            "location": "Sayfa 7"
          },
          "isNew": true
        },
        {
          "id": "cse309-e5-q12",
          "type": "classic",
          "topic": "Translation Lookaside Buffer & Demand Paging",
          "period": "both",
          "homeworkDerived": false,
          "points": 8,
          "scenario": "A paging system holds its page table in main memory, which causes every data access to potentially require two memory accesses (one for the page table entry, one for the target word).",
          "question": "Explain the role of the Translation Lookaside Buffer (TLB) in accelerating virtual-to-physical address translation, and describe how demand paging keeps unused pages out of main memory.",
          "modelAnswerEn": "The TLB is a small, fast hardware cache holding recent page-table entries (virtual page number to physical frame number mappings). On a TLB hit, the frame number is retrieved immediately without an extra main-memory page-table lookup, cutting translation latency sharply. Demand paging complements this by loading each page of a process into main memory only when it is actually referenced; unreferenced pages stay on secondary storage until a page fault triggers the OS to bring them in.",
          "explanationTr": "TLB yakın zamanda kullanılan sayfa tablosu eşlemelerini hızlı donanım önbelleğinde tutarak ekstra bellek erişimini önler; demand paging ise yalnızca ihtiyaç duyulan sayfaları belleğe alır.",
          "rubric": [
            {
              "id": "cse309-e5-q12-r1",
              "textTr": "TLB'nin sayfa tablosu erişim maliyetini azaltma rolünü açıklar",
              "termsEn": [
                "TLB",
                "page table",
                "address translation"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #5.pptx",
                "location": "Slayt 85, 87"
              }
            },
            {
              "id": "cse309-e5-q12-r2",
              "textTr": "Demand paging ve page fault ilişkisini açıklar",
              "termsEn": [
                "demand paging",
                "page fault"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #5.pptx",
                "location": "Slayt 84"
              }
            }
          ],
          "source": {
            "file": "Lecture #5.pptx",
            "location": "Slayt 84–87"
          },
          "isNew": false
        },
        {
          "id": "cse309-e5-q13",
          "type": "problem",
          "topic": "CPI & Amdahl Speedup (Memory Operations)",
          "period": "midterm",
          "homeworkDerived": true,
          "points": 12,
          "question": "A program consists of 20% load/store memory instructions taking 12 cycles each and 80% ALU/other instructions taking 1 cycle each. Calculate: (a) the baseline CPI, (b) the percentage of total execution time spent on memory instructions, and (c) the overall speedup if a cache upgrade speeds up memory instructions by 3x, by 6x, and if memory instructions became infinitely fast (0 cycles).",
          "finalAnswer": "(a) CPI = 3.2; (b) 75%; (c) 3x -> 2.00, 6x -> 2.67, infinite -> 4.00.",
          "solutionStepsTr": [
            "(a) Temel CPI: $\\text{CPI}_{\\text{base}} = 0.80(1) + 0.20(12) = 0.8 + 2.4 = 3.2$ cycle/komut.",
            "(b) Bellek komutlarının süre payı: $f = \\frac{2.4}{3.2} = 0.75 = 75\\%$.",
            "(c) 3x hızlanma: $\\text{CPI}_{3\\times} = 0.8 + 2.4/3 = 0.8 + 0.8 = 1.6 \\Rightarrow \\text{Speedup} = 3.2 / 1.6 = 2.00$.",
            "6x hızlanma: $\\text{CPI}_{6\\times} = 0.8 + 2.4/6 = 0.8 + 0.4 = 1.2 \\Rightarrow \\text{Speedup} = 3.2 / 1.2 = 8/3 \\approx 2.67$.",
            "Sonsuz (0 cycle): $\\text{CPI}_{\\infty} = 0.8 \\Rightarrow \\text{Speedup} = 3.2 / 0.8 = 4.00$."
          ],
          "explanationTr": "Toplam zamanın %75'i bellek komutlarına gitse de kalan %25'lik ALU payı nedeniyle maksimum hızlanma $1/0.25 = 4.00$ ile sınırlıdır.",
          "rubric": [
            {
              "id": "cse309-e5-q13-r1",
              "textTr": "Temel CPI'yi (3.2) ve bellek payını (%75) doğru hesaplar",
              "termsEn": [
                "CPI",
                "3.2",
                "75%"
              ],
              "points": 5,
              "source": {
                "file": "Homework #2.pdf",
                "location": "Sayfa 1"
              }
            },
            {
              "id": "cse309-e5-q13-r2",
              "textTr": "3x (2.00) ve 6x (2.67) speedup değerlerini doğru bulur",
              "termsEn": [
                "2.00",
                "2.67"
              ],
              "points": 4,
              "source": [
                {
                  "file": "Homework #2.pdf",
                  "location": "Sayfa 1"
                },
                {
                  "file": "Lecture #1.pptx",
                  "location": "Slayt 80"
                }
              ]
            },
            {
              "id": "cse309-e5-q13-r3",
              "textTr": "Sonsuz hızlanma sınırını (4.00) doğru hesaplar",
              "termsEn": [
                "4.00",
                "Amdahl"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #1.pptx",
                "location": "Slayt 81"
              }
            }
          ],
          "source": [
            {
              "file": "Homework #2.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #1.pptx",
              "location": "Slayt 80–81"
            }
          ],
          "isNew": false
        },
        {
          "id": "cse309-e5-q14",
          "type": "problem",
          "topic": "Hamming SEC: Check-Bit vs. Data-Bit Errors",
          "period": "midterm",
          "homeworkDerived": true,
          "points": 12,
          "question": "An 8-bit data word 01001101 (D8..D1) is encoded using Hamming SEC (Figure 5.9-5.10). (a) Compute C8, C4, C2, C1 and write the stored 12-bit word (positions 12 down to 1). (b) Compute the syndrome if check bit C4 (position 4) flips during read, and state the required action. (c) Compute the syndrome if data bit D4 (position 7) flips instead, and state the required action.",
          "finalAnswer": "(a) C8C4C2C1 = 1001; stored 12-bit word (12..1) = 010011100101. (b) Syndrome = 0100 (error in check bit C4; no data correction needed). (c) Syndrome = 0111 (position 7; invert D4).",
          "solutionStepsTr": [
            "Veri bitleri (`D8..D1` = `01001101`): $D_8=0, D_7=1, D_6=0, D_5=0, D_4=1, D_3=1, D_2=0, D_1=1$.",
            "(a) Even-parity XOR check bitleri: $C_1=1\\oplus 0\\oplus 1\\oplus 0\\oplus 1=1$; $C_2=1\\oplus 1\\oplus 1\\oplus 0\\oplus 1=0$; $C_4=0\\oplus 1\\oplus 1\\oplus 0=0$; $C_8=0\\oplus 0\\oplus 1\\oplus 0=1$ (`C8C4C2C1 = 1001`).",
            "12-bit yerleşim (`12..1`: `D8 D7 D6 D5 C8 D4 D3 D2 C4 D1 C2 C1`) = `0 1 0 0 1 1 1 0 0 1 0 1`.",
            "(b) Check bit `C4` (pozisyon 4) bozulursa yeniden hesaplanan veri check bitleri değişmez; syndrome $= 0100$ (tek `1` biti -> hata check bitinde, veri düzeltmesi gerekmez).",
            "(c) Veri biti `D4` (pozisyon 7) bozulursa `C1`, `C2`, `C4` etkilenir; syndrome $= 0111 = 7$ -> pozisyon 7 (`D4`) terslenerek düzeltilir."
          ],
          "explanationTr": "Syndrome'da tek `1` check bit hatasını (veri düzeltmesi gerekmez), birden çok `1` ise hatalı veri bit pozisyonunu işaret eder.",
          "rubric": [
            {
              "id": "cse309-e5-q14-r1",
              "textTr": "Check bitlerini (`C8, C4, C2, C1`) ve 12-bit kelimeyi doğru hesaplar",
              "termsEn": [
                "C8",
                "C4",
                "C2",
                "C1"
              ],
              "points": 5,
              "source": [
                {
                  "file": "Homework #3.pdf",
                  "location": "Sayfa 1"
                },
                {
                  "file": "Lecture #4.pptx",
                  "location": "Slayt 76–77"
                }
              ]
            },
            {
              "id": "cse309-e5-q14-r2",
              "textTr": "Check bit hatasında syndrome `0100` ve aksiyonunu doğru belirtir",
              "termsEn": [
                "0100",
                "check bit"
              ],
              "points": 3,
              "source": {
                "file": "Lecture #4.pptx",
                "location": "Slayt 75"
              }
            },
            {
              "id": "cse309-e5-q14-r3",
              "textTr": "Veri bit hatasında syndrome `0111` (pozisyon 7, D4 tersle) bulur",
              "termsEn": [
                "0111",
                "D4"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #4.pptx",
                "location": "Slayt 75, 77"
              }
            }
          ],
          "source": [
            {
              "file": "Homework #3.pdf",
              "location": "Sayfa 1"
            },
            {
              "file": "Lecture #4.pptx",
              "location": "Slayt 75–77"
            }
          ],
          "isNew": false
        },
        {
          "id": "cse309-e5-q15",
          "type": "problem",
          "topic": "High-RPM Disk Access & Transfer Time",
          "period": "midterm",
          "homeworkDerived": false,
          "points": 12,
          "question": "A 15,000 RPM magnetic disk drive has an average seek time of 5 ms and transfers data at 20 KB/ms. For a 40 KB read, calculate: (a) one full revolution time, (b) average rotational delay, (c) average access time, (d) transfer time, (e) total time without RPS miss, and (f) total time with one RPS miss.",
          "finalAnswer": "(a) 4 ms, (b) 2 ms, (c) 7 ms, (d) 2 ms, (e) 9 ms, (f) 13 ms.",
          "solutionStepsTr": [
            "(a) Bir tam tur süresi: $T_{\\text{rev}} = 60\\,000 / 15\\,000 = 4$ ms.",
            "(b) Ortalama rotational delay: $T_{\\text{rot}} = 4 / 2 = 2$ ms.",
            "(c) Ortalama access time: $T_{\\text{access}} = 5 + 2 = 7$ ms.",
            "(d) Veri transfer süresi: $T_{\\text{transfer}} = 40 / 20 = 2$ ms.",
            "(e) RPS miss olmadan toplam süre: $T_{\\text{total}} = 7 + 2 = 9$ ms.",
            "(f) 1 RPS miss ile (+1 tam tur $= 4$ ms): $9 + 4 = 13$ ms."
          ],
          "explanationTr": "Dönüş hızı arttıkça (10,000 -> 15,000 RPM) hem ortalama rotational delay hem olası RPS miss cezası düşer.",
          "rubric": [
            {
              "id": "cse309-e5-q15-r1",
              "textTr": "Tam tur (4 ms) ve ortalama rotational delay (2 ms) değerlerini bulur",
              "termsEn": [
                "4 ms",
                "2 ms"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #4.pptx",
                "location": "Slayt 106"
              }
            },
            {
              "id": "cse309-e5-q15-r2",
              "textTr": "Access time (7 ms) ve transfer time (2 ms) değerlerini bulur",
              "termsEn": [
                "7 ms",
                "transfer time"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #4.pptx",
                "location": "Slayt 106"
              }
            },
            {
              "id": "cse309-e5-q15-r3",
              "textTr": "Toplam süreleri (9 ms ve 13 ms) doğru hesaplar",
              "termsEn": [
                "9 ms",
                "13 ms",
                "RPS miss"
              ],
              "points": 4,
              "source": {
                "file": "Lecture #4.pptx",
                "location": "Slayt 106"
              }
            }
          ],
          "source": {
            "file": "Lecture #4.pptx",
            "location": "Slayt 106"
          },
          "isNew": false
        }
      ]
    }
  ],
  "cheatSheet": [
    {
      "id": "cse309-cs-001",
      "side": "front",
      "priority": 1,
      "period": "midterm",
      "category": "Performance, Clock & Table 2.1",
      "type": "formula",
      "content": "$\\tau = \\frac{1}{f}$ (cycle time), $1\\text{ GHz} \\Rightarrow \\tau = 1\\text{ ns}$\n$\\text{CPI} = \\sum_i p_i\\,\\text{CPI}_i$ (weighted instruction mix)\n$\\text{MIPS} = \\frac{I_c}{t \\cdot 10^6}$, $\\text{MFLOPS} = \\frac{\\text{FP ops}}{t \\cdot 10^6}$\n**Table 2.1** ($I_c, p, m, k, \\tau$): **ISA** $\\to I_c, p$ · **Compiler** $\\to I_c, p, m$ · **Processor** $\\to p, \\tau$ · **Cache/Mem** $\\to k, \\tau$.",
      "source": [
        {
          "file": "Lecture #1.pptx",
          "location": "Slayt 83–84"
        },
        {
          "file": "Homework #2.pdf",
          "location": "Sayfa 1"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-cs-002",
      "side": "front",
      "priority": 1,
      "period": "midterm",
      "category": "Amdahl's Law & Little's Law",
      "type": "formula",
      "content": "$\\text{Speedup} = \\frac{T(1-f)+Tf}{T(1-f)+Tf/N} = \\frac{1}{(1-f) + f/N}$\nAs $N \\to \\infty \\Rightarrow S_{\\max} = \\frac{1}{1-f}$ (serial fraction bound)\n**HW2 CPI Recipe:** $f = \\frac{p_{\\text{slow}}\\text{CPI}_{\\text{slow}}}{\\text{CPI}_{\\text{base}}}$, $\\text{CPI}_{\\text{new}} = \\text{CPI}_{\\text{other}} + \\frac{\\text{CPI}_{\\text{slow}}}{s}$, $S = \\frac{\\text{CPI}_{\\text{base}}}{\\text{CPI}_{\\text{new}}}$\n**HW2 Ex (10% div, 50 cyc):** $\\text{CPI}=0.9(1)+0.1(50)=5.9$, $f=5/5.9=84.75\\%$, $S_{\\max}=5.9/0.9=6.56$.\n**Little's Law:** $L = \\lambda W$ (steady-state queuing system, no leakage).",
      "source": [
        {
          "file": "Lecture #1.pptx",
          "location": "Slayt 80–82"
        },
        {
          "file": "Homework #2.pdf",
          "location": "Sayfa 1"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-cs-003",
      "side": "front",
      "priority": 1,
      "period": "midterm",
      "category": "AM / HM / GM & HW1 Benchmark Recipe",
      "type": "formula",
      "content": "$\\text{AM}=\\frac{1}{n}\\sum x_i$, $\\text{HM}=\\frac{n}{\\sum 1/x_i}$, $\\text{GM}=(\\prod x_i)^{1/n}$\n**Rule:** Time (s) $\\to$ **AM** · Rate (MIPS/MFLOPS) $\\to$ **HM** (AM misranks when one program is fast!) · Normalized ratios $\\to$ **GM** (reference-independent).\n**Table 2.2 Proof:** $T_A=2.75, T_B=3.0, T_C=4.75$ s $\\Rightarrow$ true order $A>B>C$; AM(rate) wrongly ranks $C>B$, HM(rate) $72.72>66.67>42.11$ matches!\n**HW1 Q3** ($10^8$ instr): $\\text{MIPS}_i = 100 / t_i$; compare AM vs HM ranks.",
      "source": [
        {
          "file": "Lecture #1.pptx",
          "location": "Slayt 85–90"
        },
        {
          "file": "Homework #1.pdf",
          "location": "Sayfa 1"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-cs-004",
      "side": "front",
      "priority": 1,
      "period": "midterm",
      "category": "IAS Architecture, Format & Registers",
      "type": "note",
      "content": "**Memory:** $4096 \\times 40$-bit words ($2^{12}$ addresses, `M(0..4095)`).\n**Number word:** bit `0` = sign, bits `1..39` = magnitude.\n**Instruction word:** Left `0..19` + Right `20..39` (each `8b opcode + 12b addr` = `2 hex + 3 hex`).\n**PC:** next instruction pair addr · **MAR:** memory addr · **MBR:** 40b data/instr buffer · **IBR:** right 20b instr buffer · **IR:** 8b opcode · **AC/MQ:** ALU (`MUL` 80b: MSB in AC, LSB in MQ; `DIV`: quotient in MQ, remainder in AC).\n**HW1 Q4 Decode Pattern:** Split 10 hex into `2+3 | 2+3` (`08A: 010FA210FB` $\\to$ `LOAD M(0FA); STOR M(0FB)` ... computes `M(0FB) = |M(0FA)|`).",
      "source": [
        {
          "file": "Lecture #1.pptx",
          "location": "Slayt 24–28"
        },
        {
          "file": "Homework #1.pdf",
          "location": "Sayfa 1"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-cs-005",
      "side": "front",
      "priority": 1,
      "period": "midterm",
      "category": "IAS Opcodes (Table 1.1 · 8-bit Hex)",
      "type": "table",
      "table": {
        "head": [
          "Hex",
          "Symbolic",
          "Operation"
        ],
        "rows": [
          [
            "01 / 02",
            "LOAD M / -M",
            "AC <- M(X) / -M(X)"
          ],
          [
            "03 / 04",
            "LOAD |M| / -|M|",
            "AC <- |M(X)| / -|M(X)|"
          ],
          [
            "09 / 0A",
            "LD MQ,M / MQ",
            "MQ <- M(X) / AC <- MQ"
          ],
          [
            "21",
            "STOR M(X)",
            "M(X) <- AC"
          ],
          [
            "05 / 06",
            "ADD / SUB M",
            "AC <- AC +- M(X)"
          ],
          [
            "07 / 08",
            "ADD / SUB |M|",
            "AC <- AC +- |M(X)|"
          ],
          [
            "0B / 0C",
            "MUL / DIV M",
            "AC,MQ<-MQ*M / AC/M"
          ],
          [
            "14 / 15",
            "LSH / RSH",
            "AC*2 / AC/2 (1-bit shift)"
          ],
          [
            "0D / 0E",
            "JUMP L / R",
            "Branch M(X, 0:19 / 20:39)"
          ],
          [
            "0F / 10",
            "JUMP+ L / R",
            "If AC>=0, branch L / R"
          ],
          [
            "12 / 13",
            "STOR addr L/R",
            "M(X) 8:19 / 28:39 <- AC"
          ]
        ]
      },
      "source": [
        {
          "file": "Lecture #1.pptx",
          "location": "Slayt 28"
        },
        {
          "file": "Homework #1.pdf",
          "location": "Sayfa 1"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-cs-006",
      "side": "front",
      "priority": 1,
      "period": "midterm",
      "category": "Fig 3.4 Hypothetical Machine & HW2 I/O",
      "type": "table",
      "table": {
        "head": [
          "Opcode",
          "Hex",
          "Operation (16-bit: 4b Op + 12b Addr)"
        ],
        "rows": [
          [
            "0001",
            "1xxx",
            "Load AC from Memory M[xxx]"
          ],
          [
            "0010",
            "2xxx",
            "Store AC to Memory M[xxx]"
          ],
          [
            "0101",
            "5xxx",
            "Add M[xxx] to AC"
          ],
          [
            "0011",
            "3xxx",
            "HW2: Load AC from I/O device xxx"
          ],
          [
            "0111",
            "7xxx",
            "HW2: Store AC to I/O device xxx"
          ]
        ]
      },
      "source": [
        {
          "file": "Lecture #3.pptx",
          "location": "Slayt 10–11"
        },
        {
          "file": "Homework #2.pdf",
          "location": "Sayfa 2"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-cs-007",
      "side": "front",
      "priority": 1,
      "period": "midterm",
      "category": "Fetch-Execute Trace Recipe (Fig 3.5)",
      "type": "note",
      "content": "**1. Fetch step (odd):** `IR <- M[PC]` (4 hex digits), `PC` increments after execute.\n**2. Execute step (even):** Decode opcode; update `AC`, `M[addr]`, or I/O device.\n**Fig 3.5:** `300:1940`, `301:5941`, `302:2941` (`940=0003, 941=0002`) $\\to$ `AC=0005`, `M[941]=0005`, `PC=303`.\n**HW2 Q3:** `300:3005`, `301:5940`, `302:7006` (dev5=3, M[940]=2) $\\to$ Step2 `AC=0003`, Step4 `AC=0005`, Step6 `dev6=0005`, `PC=303`.",
      "source": [
        {
          "file": "Lecture #3.pptx",
          "location": "Slayt 11"
        },
        {
          "file": "Homework #2.pdf",
          "location": "Sayfa 2"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-cs-008",
      "side": "front",
      "priority": 1,
      "period": "midterm",
      "category": "Hex/Binary Quick Table (Table 9.3)",
      "type": "table",
      "table": {
        "head": [
          "Hex",
          "Bin",
          "Hex",
          "Bin",
          "Hex",
          "Bin",
          "Hex",
          "Bin"
        ],
        "rows": [
          [
            "0",
            "0000",
            "4",
            "0100",
            "8",
            "1000",
            "C",
            "1100"
          ],
          [
            "1",
            "0001",
            "5",
            "0101",
            "9",
            "1001",
            "D",
            "1101"
          ],
          [
            "2",
            "0010",
            "6",
            "0110",
            "A",
            "1010",
            "E",
            "1110"
          ],
          [
            "3",
            "0011",
            "7",
            "0111",
            "B",
            "1011",
            "F",
            "1111"
          ]
        ]
      },
      "source": {
        "file": "Lecture #2.pptx",
        "location": "Slayt 29–30"
      },
      "isNew": false
    },
    {
      "id": "cse309-cs-009",
      "side": "front",
      "priority": 1,
      "period": "midterm",
      "category": "Number Systems & Twos Complement",
      "type": "formula",
      "content": "**Convert:** Integer $\\to$ repeated divide by 2 (read remainders bottom-up); Fraction $\\to$ repeated multiply by 2 (read integer parts top-down). **Complements:** Diminished radix $r^n-1-N$; Radix $r^n-N$.\n**Twos Comp** ($n$-bit): Range $[-2^{n-1},\\, 2^{n-1}-1]$ (8b: $-128..+127$), single `0`.\n**Negation:** $\\sim x + 1$ (`+18=00010010` $\\to$ `-18=11101110`).\n**Sign Extension:** Fill new leftmost bits with original sign bit (`0` pos / `1` neg).\n**Overflow Rule:** Occurs ONLY when adding two same-sign numbers yields opposite-sign result; opposite-sign addition never overflows!",
      "source": {
        "file": "Lecture #2.pptx",
        "location": "Slayt 23–36, 47–52"
      },
      "isNew": false
    },
    {
      "id": "cse309-cs-010",
      "side": "front",
      "priority": 1,
      "period": "midterm",
      "category": "Multiplication (Booth) & Restoring Division",
      "type": "note",
      "content": "**Unsigned Mul:** Init $C=0, A=0$; $n$ cycles: if $Q_0=1$, $C,A\\leftarrow A+M$; logical right shift `C,A,Q`.\n**Booth (Signed Twos Comp):** Init $A=0, Q_{-1}=0$; $n$ cycles: `00`/`11` $\\to$ shift only; `10` $\\to A\\leftarrow A-M$, shift; `01` $\\to A\\leftarrow A+M$, shift (**arithmetic right shift** `A,Q,Q-1`). Skips runs of 1s/0s.\n**Restoring Div:** Shift left `A,Q`; $A\\leftarrow A-M$; if $A<0$, set $Q_0=0$ and $A\\leftarrow A+M$ (restore), else $Q_0=1$. Signs: $\\text{sign}(R)=\\text{sign}(D)$, $\\text{sign}(Q)=\\text{sign}(D)\\cdot\\text{sign}(V)$.",
      "source": {
        "file": "Lecture #2.pptx",
        "location": "Slayt 62–68, 71"
      },
      "isNew": false
    },
    {
      "id": "cse309-cs-011",
      "side": "front",
      "priority": 1,
      "period": "midterm",
      "category": "Booth Worked Example: 7 x 3 (Fig 10.13)",
      "type": "table",
      "table": {
        "head": [
          "Step",
          "A",
          "Q",
          "Q-1",
          "Action (M=0111, -M=1001)"
        ],
        "rows": [
          [
            "Init",
            "0000",
            "0011",
            "0",
            "Initial state"
          ],
          [
            "1",
            "1100",
            "1001",
            "1",
            "10 -> A=A-M (1001), ASR"
          ],
          [
            "2",
            "1110",
            "0100",
            "1",
            "11 -> ASR only"
          ],
          [
            "3",
            "0010",
            "1010",
            "0",
            "01 -> A=A+M (0101), ASR"
          ],
          [
            "4",
            "0001",
            "0101",
            "0",
            "00 -> ASR; AQ=00010101=21"
          ]
        ]
      },
      "source": {
        "file": "Lecture #2.pptx",
        "location": "Slayt 67–68"
      },
      "isNew": false
    },
    {
      "id": "cse309-cs-012",
      "side": "front",
      "priority": 1,
      "period": "midterm",
      "category": "IEEE 754 Format Parameters (Table 10.3)",
      "type": "table",
      "table": {
        "head": [
          "Format",
          "S+E+F",
          "Bias",
          "Exp Range",
          "Base-10"
        ],
        "rows": [
          [
            "binary32",
            "1+8+23",
            "127",
            "-126..+127",
            "$10^{\\pm38}$"
          ],
          [
            "binary64",
            "1+11+52",
            "1023",
            "-1022..+1023",
            "$10^{\\pm308}$"
          ],
          [
            "binary128",
            "1+15+112",
            "16383",
            "-16382..+16383",
            "$10^{\\pm4932}$"
          ]
        ]
      },
      "source": {
        "file": "Lecture #2.pptx",
        "location": "Slayt 73, 82–83"
      },
      "isNew": false
    },
    {
      "id": "cse309-cs-013",
      "side": "front",
      "priority": 1,
      "period": "midterm",
      "category": "IEEE 754 Special Values & Arithmetic",
      "type": "formula",
      "content": "$\\text{Bias}=2^{k-1}-1$. Normal: $(-1)^S(1.F)_2\\cdot 2^{E-\\text{Bias}}$ (implied `1.`).\n`E=0,F=0` $\\to \\pm 0$ · `E=0,F!=0` $\\to$ **Subnormal** · `E=1..max-1` $\\to$ **Normal** · `E=all 1s,F=0` $\\to \\pm\\infty$ · `E=all 1s,F!=0` $\\to$ **NaN**.\n**Ops (Table 10.6):** $X\\pm Y$: align exp ($X_E\\le Y_E \\Rightarrow (X_S B^{X_E-Y_E}\\pm Y_S)B^{Y_E}$); $X\\times Y$: $X_S Y_S \\cdot B^{X_E+Y_E}$; $X/Y$: $(X_S/Y_S)B^{X_E-Y_E}$.",
      "source": {
        "file": "Lecture #2.pptx",
        "location": "Slayt 84–89"
      },
      "isNew": false
    },
    {
      "id": "cse309-cs-014",
      "side": "front",
      "priority": 1,
      "period": "midterm",
      "category": "Full Adder/Subtractor & Address Decoder",
      "type": "formula",
      "content": "**Precedence:** `NOT > AND > OR`. **Half Adder:** $S=X\\oplus Y$, $C=XY$.\n**Full Adder:** $S=(X\\oplus Y)\\oplus C_{\\text{in}}$, $C_{\\text{out}}=XY + C_{\\text{in}}(X\\oplus Y)$.\n**HW2 Subtractor** (Mode $M$): $B'_i=B_i\\oplus M$, $C_0=M$ ($M=0 \\Rightarrow A+B$, $M=1 \\Rightarrow A+\\overline{B}+1=A-B$).\n**Ripple-Carry:** gate delay accumulates LSB$\\to$MSB $\\to$ **Carry Lookahead** computes carries in parallel.\n**Decoder Ex (Slide 133):** 1 KB RAM = $4 \\times 256\\times 8$ chips $\\to$ low 8 bits on-chip, high 2 bits $\\to$ **2-to-4 decoder** (`0000-00FF`..`0300-03FF`). **MUX:** routes PC sources (counter, IR, ALU).",
      "source": [
        {
          "file": "Lecture #2.pptx",
          "location": "Slayt 104, 131–141"
        },
        {
          "file": "Homework #2.pdf",
          "location": "Sayfa 1"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-cs-015",
      "side": "front",
      "priority": 1,
      "period": "midterm",
      "category": "Full Adder Truth Table (Table 11.9)",
      "type": "table",
      "table": {
        "head": [
          "X",
          "Y",
          "Cin",
          "S",
          "Cout",
          "X",
          "Y",
          "Cin",
          "S",
          "Cout"
        ],
        "rows": [
          [
            "0",
            "0",
            "0",
            "0",
            "0",
            "1",
            "0",
            "0",
            "1",
            "0"
          ],
          [
            "0",
            "0",
            "1",
            "1",
            "0",
            "1",
            "0",
            "1",
            "0",
            "1"
          ],
          [
            "0",
            "1",
            "0",
            "1",
            "0",
            "1",
            "1",
            "0",
            "0",
            "1"
          ],
          [
            "0",
            "1",
            "1",
            "0",
            "1",
            "1",
            "1",
            "1",
            "1",
            "1"
          ]
        ]
      },
      "source": {
        "file": "Lecture #2.pptx",
        "location": "Slayt 138"
      },
      "isNew": false
    },
    {
      "id": "cse309-cs-016",
      "side": "front",
      "priority": 1,
      "period": "midterm",
      "category": "Cache Address Bit Split (L4 & HW3)",
      "type": "table",
      "table": {
        "head": [
          "Mapping",
          "Tag",
          "Line / Set",
          "Word"
        ],
        "rows": [
          [
            "Direct ($m=2^r$)",
            "$s-r$",
            "Line: $r$",
            "$w$"
          ],
          [
            "Associative",
            "$s$",
            "-- (none)",
            "$w$"
          ],
          [
            "k-way ($v=m/k=2^d$)",
            "$s-d$",
            "Set: $d$",
            "$w$"
          ]
        ]
      },
      "source": [
        {
          "file": "Lecture #4.pptx",
          "location": "Slayt 34, 38, 42"
        },
        {
          "file": "Homework #3.pdf",
          "location": "Sayfa 1"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-cs-017",
      "side": "front",
      "priority": 1,
      "period": "midterm",
      "category": "Cache Solve Order, HW3 Q4 & Avg Access",
      "type": "formula",
      "content": "**Order:** (1) $\\text{Addr}=\\log_2(\\text{MM B})=s+w$; (2) $w=\\log_2(\\text{Line B})$; (3) $m=\\text{Cache B}/\\text{Line B}$; (4) $v=m/k=2^d$; (5) $\\text{Tag}=\\text{Addr}-d-w$.\n**HW3 Q4 Check:** 32 MB ($25$b), 4 KB cache, 32 B line ($w=5$), 4-way $\\Rightarrow m=128, v=32=2^5 (d=5), \\text{Tag}=15$.\nTotal tag bits $= m \\times \\text{Tag bits}$; Cache size $= k \\cdot 2^{d+w}$.\n**2-Level Avg Access (Slide 12):** $T_{\\text{avg}} = H T_1 + (1-H)(T_1+T_2) = T_1 + (1-H)T_2$.\n**Locality:** **Temporal** (re-access soon) · **Spatial** (contiguous words in line).",
      "source": [
        {
          "file": "Lecture #4.pptx",
          "location": "Slayt 12, 18–23, 42"
        },
        {
          "file": "Homework #3.pdf",
          "location": "Sayfa 1"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-cs-018",
      "side": "front",
      "priority": 1,
      "period": "midterm",
      "category": "Hamming SEC / SEC-DED (Table 5.2)",
      "type": "table",
      "table": {
        "head": [
          "Data M",
          "SEC K",
          "+%",
          "SEC-DED",
          "+%"
        ],
        "rows": [
          [
            "8",
            "4",
            "50%",
            "5",
            "62.5%"
          ],
          [
            "16",
            "5",
            "31.25%",
            "6",
            "37.5%"
          ],
          [
            "32",
            "6",
            "18.75%",
            "7",
            "21.88%"
          ],
          [
            "64",
            "7",
            "10.94%",
            "8",
            "12.5%"
          ],
          [
            "128",
            "8",
            "6.25%",
            "9",
            "7.03%"
          ],
          [
            "256",
            "9",
            "3.52%",
            "10",
            "3.91%"
          ]
        ]
      },
      "source": {
        "file": "Lecture #4.pptx",
        "location": "Slayt 75"
      },
      "isNew": false
    },
    {
      "id": "cse309-cs-019",
      "side": "front",
      "priority": 1,
      "period": "midterm",
      "category": "Hamming M=8 Parity, Syndrome & Fig 5.10",
      "type": "formula",
      "content": "**Rule:** $2^K - 1 \\ge M + K$. Check pos ($2^j$): `1, 2, 4, 8`.\n**12..1:** `D8(12) D7(11) D6(10) D5(9) C8(8) D4(7) D3(6) D2(5) C4(4) D1(3) C2(2) C1(1)`\n$C_1 = D_1\\oplus D_2\\oplus D_4\\oplus D_5\\oplus D_7$ (pos bit0=1)\n$C_2 = D_1\\oplus D_3\\oplus D_4\\oplus D_6\\oplus D_7$ (pos bit1=1)\n$C_4 = D_2\\oplus D_3\\oplus D_4\\oplus D_8$ (pos bit2=1)\n$C_8 = D_5\\oplus D_6\\oplus D_7\\oplus D_8$ (pos bit3=1)\n**Syndrome** $= C_{\\text{stored}}\\oplus C_{\\text{new}}$: `0000` $\\to$ no error · **One** `1` $\\to$ check-bit error (no data fix) · **Multiple** `1`s $\\to$ binary value gives erroneous data **position** (invert it!).\n**Fig 5.10:** `D=00111001` $\\to C=0111$; flip pos 6 (`D3`) $\\Rightarrow C'=0001$, Syn=`0110`=6. **HW3 Q5:** `00010011` $\\to C=1111$.",
      "source": [
        {
          "file": "Lecture #4.pptx",
          "location": "Slayt 75–77"
        },
        {
          "file": "Homework #3.pdf",
          "location": "Sayfa 1"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-cs-020",
      "side": "front",
      "priority": 1,
      "period": "midterm",
      "category": "Magnetic Disk & External Bus Formulas",
      "type": "formula",
      "content": "**Disk:** $T_{\\text{rev}} = \\frac{60000}{\\text{RPM}}$ ms, $T_{\\text{rot,avg}} = \\frac{T_{\\text{rev}}}{2}$\n$T_{\\text{access}} = T_{\\text{seek}} + T_{\\text{rot}}$, $T_{\\text{xfer}} = \\frac{\\text{Bytes}}{\\text{Rate}}$\n$T_{\\text{total}} = T_{\\text{access}} + T_{\\text{xfer}}$ (**RPS miss:** add $+1\\times T_{\\text{rev}}$!)\nRandom sectors: new seek+rot each block; sequential: one access.\n**Bus Rate (HW2 Q4):** $R \\propto \\frac{W}{C} \\Rightarrow \\frac{R_1}{R_2} = \\frac{W_1 C_2}{W_2 C_1}$; (32b/3c vs 32b/5c $\\to 5/3=1.67$; 24b/3c vs 32b/5c $\\to 1.25$). Max locations $= 2^{w_{\\text{addr}}}$.",
      "source": [
        {
          "file": "Lecture #4.pptx",
          "location": "Slayt 106"
        },
        {
          "file": "Lecture #3.pptx",
          "location": "Slayt 26"
        },
        {
          "file": "Homework #2.pdf",
          "location": "Sayfa 2"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-cs-021",
      "side": "front",
      "priority": 1,
      "period": "both",
      "category": "Virtual Memory Paging & Inverted PT",
      "type": "formula",
      "content": "**Offset:** $w = \\log_2(\\text{Page Size})$ bits (unchanged VA$\\to$PA!)\n$\\text{Page\\#} = \\text{VA bits} - w$, $\\text{Frame\\#} = \\text{PA bits} - w$\n**Translate:** `[Page# | Offset]` $\\xrightarrow{\\text{Page Table}}$ `[Frame# | Offset]`\n**Conventional PT entries:** $2^{\\text{Page\\#}}$ (per process).\n**Inverted PT (Fig 8.17):** $2^m$ entries ($m$: Frame# bits; 1 entry per physical frame, hashed lookup + PID + chain).",
      "source": {
        "file": "Lecture #5.pptx",
        "location": "Slayt 85–86"
      },
      "isNew": false
    },
    {
      "id": "cse309-cs-022",
      "side": "front",
      "priority": 1,
      "period": "midterm",
      "category": "Powers of 2 & Metric Conversions",
      "type": "table",
      "table": {
        "head": [
          "Unit",
          "Value",
          "Time / Frequency"
        ],
        "rows": [
          [
            "1 KB",
            "$2^{10} = 1024$ B",
            "$1\\text{ ms} = 10^{-3}\\text{ s}$"
          ],
          [
            "1 MB",
            "$2^{20}$ B",
            "$1\\;\\mu\\text{s} = 10^{-6}\\text{ s}$"
          ],
          [
            "1 GB",
            "$2^{30}$ B",
            "$1\\text{ ns} = 10^{-9}\\text{ s}$"
          ],
          [
            "4 / 8 / 16 / 32 / 64",
            "$2^2 / 2^3 / 2^4 / 2^5 / 2^6$",
            "$1\\text{ MHz} = 10^6\\text{ Hz}$"
          ]
        ]
      },
      "source": [
        {
          "file": "Lecture #2.pptx",
          "location": "Slayt 14"
        },
        {
          "file": "Lecture #1.pptx",
          "location": "Slayt 83"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-cs-040",
      "side": "front",
      "priority": 1,
      "period": "final",
      "category": "Instruction Pipeline, Speedup & Hazards (L6)",
      "type": "formula",
      "content": "**6-Stage:** FI -> DI -> CO -> FO -> EI -> WO. **80486 (5-Stage):** Fetch -> D1 -> D2 -> EX -> WB.\n**Ideal Time:** $T_1 = nk\\tau$, $T_k = [k+(n-1)]\\tau$, $S_k = \\frac{nk}{k+(n-1)} \\to k$. **Branch Penalty (Fig 14.11):** +4 cycles.\n**Hazards (Bubble):** Resource | Data (**RAW** true, **WAR** anti, **WAW** output) | Control (branch).",
      "source": {
        "file": "Lecture #6.pdf",
        "location": "Sayfa 19–28, 38"
      },
      "isNew": true
    },
    {
      "id": "cse309-cs-024",
      "side": "back",
      "priority": 2,
      "period": "midterm",
      "category": "Arch vs. Org & Structure vs. Function",
      "type": "note",
      "content": "**Computer Architecture (ISA):** **programmer-visible** attributes with direct impact on logical program execution (instruction set, number of bits per data type, I/O mechanisms, memory addressing techniques).\n**Computer Organization:** **operational units & interconnections** transparent to the programmer (control signals, peripheral interfaces, memory technology). **Ex:** multiply instruction = Arch; multiplier unit vs. repeated add = Org.\n**Structure:** how components interrelate · **Function (4):** **Data processing**, **Data storage** (short/long-term), **Data movement** (I/O vs. data communications), **Control**.",
      "source": [
        {
          "file": "Lecture #1.pptx",
          "location": "Slayt 10–13, 41–42"
        },
        {
          "file": "Homework #1.pdf",
          "location": "Sayfa 1"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-cs-025",
      "side": "back",
      "priority": 2,
      "period": "midterm",
      "category": "CPU vs. Core, Moore & Speed Techniques",
      "type": "note",
      "content": "**Core:** individual processing unit on a silicon chip (ALU, control unit, registers; equivalent to a single CPU). **Processor:** physical piece of silicon containing one or more cores (**multicore processor**).\n**Moore's Law:** new chip generation every ~3 years with 4x transistors (4x DRAM capacity).\n**Microprocessor Speed:** **pipelining**, **branch prediction**, **data flow analysis**, **speculative execution**.\n**Performance Balance:** adjusting org/arch to compensate for mismatch between fast CPU and lagging main memory/I/O interface.\n**Power/Heat wall** $\\to$ **Multicore** & **MIC** (>50 homogeneous cores) vs. **GPGPU** (parallel vector/graphics + general compute).",
      "source": [
        {
          "file": "Lecture #1.pptx",
          "location": "Slayt 17, 40, 71–78"
        },
        {
          "file": "Homework #1.pdf",
          "location": "Sayfa 1"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-cs-026",
      "side": "back",
      "priority": 2,
      "period": "midterm",
      "category": "Embedded, Deeply Embedded & Cloud",
      "type": "note",
      "content": "**Embedded OS (2 approaches):** adapt existing OS (e.g., embedded Linux/Windows) or build dedicated embedded OS. **Application processor** (complex OS, e.g., smartphone) vs. **Dedicated processor**.\n**Deeply Embedded:** uses microcontroller, burned into ROM, not user-programmable, no user interaction, single-purpose sense-process-act.\n**Cloud Computing (NIST):** ubiquitous, on-demand network access to shared configurable pool, rapid provisioning, economies of scale.",
      "source": {
        "file": "Lecture #1.pptx",
        "location": "Slayt 55–65"
      },
      "isNew": false
    },
    {
      "id": "cse309-cs-027",
      "side": "back",
      "priority": 2,
      "period": "midterm",
      "category": "ARM Cortex-A / R / M (HW1 Q5)",
      "type": "table",
      "table": {
        "head": [
          "Family",
          "Hardware",
          "Target / HW1 Examples"
        ],
        "rows": [
          [
            "Cortex-A/A50",
            "32/64b, >1GHz, MMU",
            "Full OS (Linux/Android): smartphone, TV, console"
          ],
          [
            "Cortex-R",
            "200–800MHz, MPU (no MMU)",
            "Real-time/safety: car, aircraft, ECG, blood gas, switchboard, storage"
          ],
          [
            "Cortex-M",
            "MPU, Thumb-2 only",
            "MCU/IoT, ultra-low power/cost: sensor, keyboard, key finder"
          ]
        ]
      },
      "source": [
        {
          "file": "Lecture #1.pptx",
          "location": "Slayt 62"
        },
        {
          "file": "Homework #1.pdf",
          "location": "Sayfa 2"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-cs-028",
      "side": "back",
      "priority": 2,
      "period": "midterm",
      "category": "Benchmark Principles & SPEC CPU2017",
      "type": "note",
      "content": "**Desirable Benchmark (4):** (1) Written in high-level language (portable), (2) representative of a programming domain, (3) easily measurable, (4) wide distribution.\n**SPEC Terms:** **System Under Test (SUT)**, **Reference machine** (baseline times), **Base metric** (mandatory standard compiler flags) vs. **Peak metric** (per-benchmark compiler optimization + feedback-directed), **Speed metric** (single-task execution time) vs. **Rate metric** (multi-task throughput/capacity).",
      "source": {
        "file": "Lecture #1.pptx",
        "location": "Slayt 91–100"
      },
      "isNew": false
    },
    {
      "id": "cse309-cs-029",
      "side": "back",
      "priority": 2,
      "period": "midterm",
      "category": "von Neumann, Interrupts & Multiple Int.",
      "type": "note",
      "content": "**von Neumann (3 concepts):** (1) Data & instructions share one read-write memory, (2) addressable by location regardless of type, (3) sequential execution unless modified.\n**Interrupt Cycle:** after Execute, if interrupt pending, save context/PC and set PC $\\leftarrow$ **interrupt handler** start.\n**Multiple Interrupts:** (1) **Disable interrupts (Sequential):** simple, pending interrupts wait until handler finishes (risks starving fast comm link); (2) **Priority (Nested):** higher-priority interrupt **preempts** lower-priority handler immediately.",
      "source": {
        "file": "Lecture #3.pptx",
        "location": "Slayt 2–4, 13–20"
      },
      "isNew": false
    },
    {
      "id": "cse309-cs-030",
      "side": "back",
      "priority": 2,
      "period": "midterm",
      "category": "System Bus, QPI & PCIe Layers",
      "type": "note",
      "content": "**Shared Bus:** **Data lines** (width $\\to$ transfer rate), **Address lines** (width $\\to$ max memory capacity), **Control lines** (R/W, timing, bus req/grant).\n**Intel QPI (4 layers):** **Physical**, **Link**, **Routing**, **Protocol**.\n**PCI Express (3 layers):** **Physical** · **Data Link Layer (DLL):** adds 16b seq# + 32b **LCRC** checked at every hop; **DLLP** (flow control, power mgmt, ACK/NAK retransmission of buffered TLP) · **Transaction Layer (TL):** **TLP** core (Header + up to **4096B** Data + optional end-to-end **ECRC**).",
      "source": {
        "file": "Lecture #3.pptx",
        "location": "Slayt 24–45"
      },
      "isNew": false
    },
    {
      "id": "cse309-cs-031",
      "side": "back",
      "priority": 2,
      "period": "midterm",
      "category": "Cache Mapping Comparison (Classic)",
      "type": "table",
      "table": {
        "head": [
          "Mapping",
          "Pros (+)",
          "Cons (-)"
        ],
        "rows": [
          [
            "Direct",
            "Simple, inexpensive hardware",
            "Fixed line -> conflict thrashing (Victim Cache helps)"
          ],
          [
            "Associative",
            "Full placement flexibility, no conflict",
            "Complex parallel tag comparators for all lines"
          ],
          [
            "k-way Set",
            "Compromise: fixed set, k choices",
            "k parallel comparators + replacement logic"
          ]
        ]
      },
      "source": [
        {
          "file": "Lecture #4.pptx",
          "location": "Slayt 34–46"
        },
        {
          "file": "Homework #3.pdf",
          "location": "Sayfa 1"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-cs-032",
      "side": "back",
      "priority": 2,
      "period": "midterm",
      "category": "Replacement, Write Policy & Coherency",
      "type": "note",
      "content": "**Replacement:** **LRU** (longest unreferenced, exploits locality), **FIFO** (oldest loaded), **LFU** (fewest hits), **Random**.\n**Write-Through:** writes to cache + main memory every time (memory always valid, high bus traffic). **Write-Back:** updates cache only + sets **dirty bit**, writes back only on eviction (low traffic, I/O must go through cache).\n**Line size:** 8–64B optimal (too large $\\to$ fewer blocks, lower hit rate). **L2** needs $\\ge 2\\times$ L1; **Split L1** (I/D, superscalar) vs. **Unified L2/L3** (auto load balance).\n**Cache Coherency (3):** (1) **Bus watching** (write-through snooping), (2) **Hardware transparency**, (3) **Non-cacheable shared memory**.",
      "source": [
        {
          "file": "Lecture #4.pptx",
          "location": "Slayt 46–52"
        },
        {
          "file": "Homework #3.pdf",
          "location": "Sayfa 1"
        }
      ],
      "isNew": false
    },
    {
      "id": "cse309-cs-033",
      "side": "back",
      "priority": 2,
      "period": "midterm",
      "category": "Memory Hierarchy, SRAM/DRAM & ROM",
      "type": "note",
      "content": "**Down Hierarchy:** $\\downarrow$cost/bit, $\\uparrow$capacity, $\\uparrow$access time, $\\downarrow$CPU access frequency.\n**SRAM** (flip-flop, faster, costlier, no refresh $\\to$ cache) vs. **DRAM** (capacitor, denser, cheaper, needs periodic **refresh** $\\to$ main memory). **SDRAM** (clock-synchronized); **DDR** (2-bit prefetch buffer, transfers on both rising & falling clock edges).\n**ROM:** mask-programmed · **PROM:** electrical write-once · **EPROM:** UV-erase (~20 min) · **EEPROM:** byte-level electrical erase · **Flash:** block-level electrical erase.\n**Errors:** **Hard failure** (permanent physical wear/defect, stuck at 0/1) vs. **Soft error** (random nondestructive alpha particles / power noise).",
      "source": {
        "file": "Lecture #4.pptx",
        "location": "Slayt 8–10, 59–87"
      },
      "isNew": false
    },
    {
      "id": "cse309-cs-034",
      "side": "back",
      "priority": 2,
      "period": "midterm",
      "category": "RAID 0–6 Complete Comparison Table",
      "type": "table",
      "table": {
        "head": [
          "Lvl",
          "Access / Strip",
          "Redundancy / Fault",
          "Notes / Penalty"
        ],
        "rows": [
          [
            "0",
            "Stripe only",
            "None (0 faults)",
            "Max speed/capacity, no protection"
          ],
          [
            "1",
            "Mirroring",
            "2N disks (1/pair)",
            "Fast reads, 100% disk overhead"
          ],
          [
            "2",
            "Parallel, small",
            "Hamming ECC",
            "Multiple parity disks, sync spindles"
          ],
          [
            "3",
            "Parallel, small",
            "1 parity (N+1)",
            "High xfer rate, poor small txn"
          ],
          [
            "4",
            "Indep., large",
            "1 parity (N+1)",
            "Single parity bottleneck (**2R+2W**)"
          ],
          [
            "5",
            "Indep., large",
            "Distributed RR (N+1)",
            "1 disk fault, avoids RAID 4 bottleneck"
          ],
          [
            "6",
            "Indep., large",
            "Dual P+Q (N+2)",
            "**2 simultaneous faults**, heavy write"
          ]
        ]
      },
      "source": {
        "file": "Lecture #4.pptx",
        "location": "Slayt 107–117"
      },
      "isNew": false
    },
    {
      "id": "cse309-cs-035",
      "side": "back",
      "priority": 2,
      "period": "both",
      "category": "I/O Module, Techniques & DMA / DCA",
      "type": "note",
      "content": "**5 I/O Module Functions:** **Control & timing**, **Processor communication**, **Device communication**, **Data buffering**, **Error detection**.\n**Programmed I/O:** CPU polls status and waits (busy-wait). **Interrupt-Driven I/O:** CPU runs other work while waiting, but still executes instructions per word transferred (both limited by CPU service speed).\n**DMA:** Moves entire block directly to/from main memory via **cycle stealing**; CPU involved only at start & end (**Intel 8237A:** Command, Status [TC D0–D3, req D4–D7], Mode). **DCA:** Directs high-speed network packets straight into CPU cache to avoid memory latency & cache misses.\n**Device ID (4):** Multiple interrupt lines, Software poll, **Daisy chain** (HW poll), **Bus arbitration** (vectored).\n**Memory-Mapped:** shared addr space, all memory ops work · **Isolated I/O:** separate addr space, special IN/OUT.",
      "source": {
        "file": "Lecture #5.pptx",
        "location": "Slayt 7–39"
      },
      "isNew": false
    },
    {
      "id": "cse309-cs-036",
      "side": "back",
      "priority": 2,
      "period": "both",
      "category": "OS Types, Scheduling & Process States",
      "type": "note",
      "content": "**OS Types:** Simple Batch (CPU idle >96% waiting on I/O), **Multiprogramming** (multiple jobs in memory $\\to$ high utilization), **Time-Sharing** (interactive user sessions).\n**Schedulers:** **Long-term** (admits jobs, controls **degree of multiprogramming**), **Medium-term** (part of **swapping**, swap-in decisions), **Short-term / Dispatcher** (frequent fine-grained choice of next Ready process).\n**5 Process States (Fig 8.7):** **New** $\\to$ **Ready** $\\leftrightarrow$ **Running** $\\to$ **Exit**; Running $\\to$ **Waiting** (I/O) $\\to$ Ready.",
      "source": {
        "file": "Lecture #5.pptx",
        "location": "Slayt 59–78"
      },
      "isNew": false
    },
    {
      "id": "cse309-cs-037",
      "side": "back",
      "priority": 2,
      "period": "both",
      "category": "Swapping, Paging, Segmentation & TLB",
      "type": "note",
      "content": "**Swapping:** moves idle/waiting processes to disk when no process in memory is Ready. **Partitioning:** Fixed vs. Dynamic (leaves holes/fragmentation; Logical + Base $\\to$ Physical).\n**Demand Paging:** loads page only when referenced; missing page triggers **page fault**. Spending most time swapping pages instead of executing = **Thrashing**.\n**TLB (Translation Lookaside Buffer):** fast hardware cache of recent page-table entries avoiding 2x memory access per reference.\n**Paging** (invisible, fixed-size pages, larger virtual space) vs. **Segmentation** (programmer-visible, variable size; **4 pros:** growing data structures, independent recompile, sharing, protection). **x86:** 16b segment selector + 32b offset (segmentation disableable); **ARM:** AP access control bits.",
      "source": {
        "file": "Lecture #5.pptx",
        "location": "Slayt 79–103"
      },
      "isNew": false
    },
    {
      "id": "cse309-cs-041",
      "side": "back",
      "priority": 2,
      "period": "final",
      "category": "CPU Registers, PSW & Branch Handling (L6)",
      "type": "note",
      "content": "**Registers:** User-Visible (General, Data, Address, Condition Codes) vs. Control/Status (**PC, IR, MAR, MBR, PSW**).\n**PSW Flags:** Sign, Zero, Carry, Equal, Overflow, Interrupt Enable, Supervisor.\n**Branches:** Multiple Streams, Prefetch Target (IBM 360/91), Loop Buffer (256B sequential), Delayed Branch.\n**Prediction:** Static (never/always/opcode) vs. Dynamic (taken/not-taken switch, Branch History Table).",
      "source": {
        "file": "Lecture #6.pdf",
        "location": "Sayfa 5–9, 29–37"
      },
      "isNew": true
    },
    {
      "id": "cse309-cs-042",
      "side": "back",
      "priority": 3,
      "period": "final",
      "category": "x86 Registers/Interrupts & ARM Modes (L6)",
      "type": "note",
      "content": "**x86:** 32-bit (8 Gen, 6 Seg, EFLAGS, EIP); 64-bit (16 Gen, RFLAGS, RIP); FPU (8x80b, MMX mapped to FP).\n**x86 Int vs. Exc:** Interrupt = hardware (maskable/NMI); Exception = software instruction (fault/trap/programmed).\n**ARM (RISC, load/store, 32b/16b Thumb, conditional exec):** 7 modes = User + 6 Privileged (5 Exception: Supervisor, Abort, Undefined, IRQ, FIQ + System). FIQ has banked R8_fiq–R14_fiq, SPSR_fiq (fast switch, uninterruptible).",
      "source": {
        "file": "Lecture #6.pdf",
        "location": "Sayfa 40–52"
      },
      "isNew": true
    }
  ]
};
