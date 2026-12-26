/* _fixture.js — Yalnızca arayüz ve şema doğrulaması için yer tutucu ÖRNEK veri.
 * Vercel deploy dışında tutulur (.vercelignore). Gerçek ders verileri geldikçe yerini onlara bırakır.
 */
window.FIXTURE_DATA = {
  cse309: {
    schemaVersion: 1,
    summaries: [
      {
        id: "fx-cse309-sum-1",
        file: "Presentations/Lecture #3.pptx (ÖRNEK)",
        title: "ÖRNEK — Lecture #3: Performance & Pipelining",
        period: "midterm",
        topics: [
          { text: "CPU execution time ve CPI bileşenleri", range: "Slayt 4–12", source: { file: "Lecture #3.pptx", location: "Slayt 4" }, isNew: false },
          { text: "Amdahl's Law ve paralel hızlanma sınırları", range: "Slayt 13–19", source: { file: "Lecture #3.pptx", location: "Slayt 14" }, isNew: true }
        ],
        definitions: [
          { termEn: "Pipeline Hazard", textTr: "Bir komutun bir sonraki saat vuruşunda (clock cycle) yürütülmesini engelleyen veri, yapısal veya kontrol bağımlılığı durumudur.", source: { file: "Lecture #3.pptx", location: "Slayt 22" }, isNew: false }
        ],
        formulas: [
          { expr: "$$\\text{Speedup} = \\frac{1}{(1 - f) + \\frac{f}{s}}$$", noteTr: "$f$: hızlandırılan pay, $s$: bu paydaki hızlanma çarpanı.", source: { file: "Lecture #3.pptx", location: "Slayt 14" }, isNew: false },
          { expr: "$$\\text{CPU Time} = \\text{IC} \\times \\text{CPI} \\times T_{\\text{clock}}$$", noteTr: "Instruction Count, ortalama CPI ve saat periyodu çarpımı.", source: { file: "Lecture #3.pptx", location: "Slayt 6" }, isNew: false }
        ],
        highlights: [
          { textTr: "Amdahl's Law sorularında $s \\to \\infty$ iken üst sınırın $\\frac{1}{1-f}$ olduğu sıkça sorulur.", source: { file: "Lecture #3.pptx", location: "Slayt 16" }, isNew: false }
        ]
      },
      {
        id: "fx-cse309-sum-2",
        file: "Presentations/Lecture #5.pptx (ÖRNEK)",
        title: "ÖRNEK — Lecture #5: Cache Memory & Virtual Memory",
        period: "final",
        topics: [
          { text: "Direct-mapped, set-associative ve fully-associative yerleşimler", range: "Slayt 8–24", source: { file: "Lecture #5.pptx", location: "Slayt 8" }, isNew: false }
        ],
        definitions: [
          { termEn: "Write-Back Policy", textTr: "Değiştirilen cache bloğunun yalnızca bellekten çıkarılırken (eviction) alt belleğe yazılması; dirty bit gerektirir.", source: { file: "Lecture #5.pptx", location: "Slayt 31" }, isNew: false }
        ],
        formulas: [
          { expr: "$$\\text{AMAT} = \\text{Hit Time} + \\text{Miss Rate} \\times \\text{Miss Penalty}$$", noteTr: "Average Memory Access Time denklemi.", source: { file: "Lecture #5.pptx", location: "Slayt 27" }, isNew: false }
        ],
        highlights: [
          { textTr: "Write-through ile write-back farkı ve dirty bit işlevi klasik sorularda sık çıkar.", source: { file: "Lecture #5.pptx", location: "Slayt 32" }, isNew: false }
        ]
      }
    ],
    exercises: [
      {
        id: "fx-cse309-ex-1",
        topic: "Performance & Amdahl's Law (ÖRNEK)",
        period: "midterm",
        type: "mcq",
        question: "[ÖRNEK] If 60% of a program's execution time can be accelerated by a factor of 3, what is the overall speedup according to Amdahl's Law?",
        options: ["1.25", "1.67", "2.00", "2.40"],
        correctAnswer: 1,
        explanationTr: "Amdahl's Law ile $\\text{Speedup} = \\frac{1}{(1-0.6) + 0.6/3} = \\frac{1}{0.4 + 0.2} = \\frac{1}{0.6} \\approx 1.67$ bulunur.",
        optionExplanationsTr: [
          "1.25 değeri $f=0.4$ ve $s=2$ gibi farklı bir varsayımdan gelir; burada hızlandırılan kısım $f=0.6$'dır.",
          null,
          "2.00 olması için $(1-f)+f/s = 0.5$ gerekir; $0.4 + 0.2 = 0.6$'dır.",
          "2.40 değeri hızlanmayan %40'lık seri payı ihmal eden hatalı bir yaklaşımdır."
        ],
        source: { file: "Lecture #3.pptx", location: "Slayt 14" },
        isNew: false
      }
    ],
    exams: [
      {
        id: "fx-cse309-e1",
        number: 1,
        title: "ÖRNEK — Practice Exam 1",
        totalPoints: 30,
        questions: [
          {
            id: "fx-cse309-e1-q01",
            type: "mcq",
            topic: "Pipelining",
            period: "midterm",
            homeworkDerived: false,
            points: 10,
            question: "[ÖRNEK] Which technique resolves a Read-After-Write (RAW) data hazard without stalling when the ALU result is ready at the end of the EX stage?",
            options: [
              "Branch prediction",
              "Write-back caching",
              "Forwarding (bypassing)",
              "Static instruction reordering only"
            ],
            correctIndex: 2,
            explanationTr: "Forwarding (bypassing), EX aşaması çıkışındaki ALU sonucunu register file'a yazılmasını beklemeden doğrudan bir sonraki komutun EX girişine iletir.",
            optionExplanationsTr: [
              "Branch prediction veri (RAW) değil, control hazard maliyetini azaltmak için kullanılır.",
              "Write-back caching bellek hiyerarşisi yazma politikasıdır; pipeline RAW bağımlılığını çözmez.",
              null,
              "Yalnızca statik yeniden sıralama her bağımlı çiftte stall'u ortadan kaldıramaz; donanımsal forwarding bunu çözer."
            ],
            source: { file: "Lecture #4.pptx", location: "Slayt 52" },
            isNew: false
          },
          {
            id: "fx-cse309-e1-q02",
            type: "classic",
            topic: "Cache Memory",
            period: "final",
            homeworkDerived: true,
            points: 10,
            scenario: "[ÖRNEK] A processor uses an L1 data cache connected to a slower main memory. The design team is comparing write-through and write-back policies.",
            question: "Compare write-through and write-back policies in terms of memory bandwidth and explain the role of the dirty bit.",
            modelAnswerEn: "Write-through updates both the cache and main memory on every write, keeping memory consistent at the cost of higher memory traffic. Write-back updates only the cache initially and writes the block back to main memory only upon eviction, reducing memory bandwidth. A dirty bit per cache block tracks whether the block was modified so clean blocks do not need to be written back.",
            explanationTr: "Write-through her yazmada alt belleğe trafik üretir; write-back ise yalnızca değiştirilmiş (dirty) blok cache'ten atılırken ana belleğe yazarak bant genişliğinden tasarruf eder.",
            rubric: [
              { id: "r1", textTr: "Write-through ve write-back politikalarının bellek trafiği farkını açıklar", termsEn: ["write-through", "write-back", "memory bandwidth"], points: 6, source: { file: "Lecture #5.pptx", location: "Slayt 31" } },
              { id: "r2", textTr: "Dirty bit'in eviction sırasındaki rolünü doğru belirtir", termsEn: ["dirty bit", "eviction"], points: 4, source: [{ file: "Homework #2.pdf", location: "Sayfa 1" }, { file: "Lecture #5.pptx", location: "Slayt 32" }] }
            ],
            source: [{ file: "Homework #2.pdf", location: "Sayfa 1" }, { file: "Lecture #5.pptx", location: "Slayt 31" }],
            isNew: true
          },
          {
            id: "fx-cse309-e1-q03",
            type: "problem",
            topic: "Cache AMAT",
            period: "final",
            homeworkDerived: true,
            points: 10,
            question: "[ÖRNEK] Calculate the Average Memory Access Time (AMAT) for a cache with Hit Time = 1 cycle, Miss Rate = 5%, and Miss Penalty = 40 cycles.",
            finalAnswer: "$$\\text{AMAT} = 1 + 0.05 \\times 40 = 3.0 \\text{ cycles}$$",
            solutionStepsTr: [
              "Temel denklem: $\\text{AMAT} = \\text{Hit Time} + \\text{Miss Rate} \\times \\text{Miss Penalty}$.",
              "Verilenler yerine konur: $1 + 0.05 \\times 40 = 1 + 2 = 3.0$ clock cycle."
            ],
            explanationTr: "Hit oranı değil miss oranı ($0.05$) miss cezası ile çarpılıp hit süresine eklenir.",
            rubric: [
              { id: "r1", textTr: "Doğru AMAT formülünü yazar", termsEn: ["AMAT", "Miss Rate", "Miss Penalty"], points: 4, source: { file: "Lecture #5.pptx", location: "Slayt 27" } },
              { id: "r2", textTr: "3.0 cycle sonucunu doğru hesaplar", termsEn: ["3.0 cycles"], points: 6, source: { file: "Homework #3.pdf", location: "Sayfa 1" } }
            ],
            source: [{ file: "Homework #3.pdf", location: "Sayfa 1" }, { file: "Lecture #5.pptx", location: "Slayt 27" }],
            isNew: false
          }
        ]
      }
    ],
    cheatSheet: [
      {
        id: "fx-cse309-cs-1",
        side: "front",
        priority: 1,
        period: "midterm",
        category: "Performance & Amdahl's Law",
        type: "formula",
        content: "$\\text{CPU Time} = \\text{IC} \\times \\text{CPI} \\times T_{\\text{clk}}$\n$\\text{Speedup} = \\frac{1}{(1-f) + f/s}$",
        source: { file: "Lecture #3.pptx", location: "Slayt 14" },
        isNew: false
      },
      {
        id: "fx-cse309-cs-2",
        side: "front",
        priority: 1,
        period: "final",
        category: "Cache AMAT",
        type: "formula",
        content: "$\\text{AMAT} = T_{\\text{hit}} + \\text{MR} \\times T_{\\text{penalty}}$\nIndex bit $= \\log_2(\\text{Sets})$, Offset $= \\log_2(\\text{Block Size})$",
        source: { file: "Lecture #5.pptx", location: "Slayt 27" },
        isNew: true
      },
      {
        id: "fx-cse309-cs-3",
        side: "back",
        priority: 2,
        period: "final",
        category: "Write Policies",
        type: "table",
        table: {
          head: ["Policy", "Memory Traffic", "Dirty Bit"],
          rows: [
            ["Write-Through", "Yüksek (her yazmada)", "Gerekmez"],
            ["Write-Back", "Düşük (yalnız eviction)", "Gerekli"]
          ]
        },
        source: { file: "Lecture #5.pptx", location: "Slayt 31" },
        isNew: false
      },
      {
        id: "fx-cse309-cs-4",
        side: "back",
        priority: 3,
        period: "midterm",
        category: "Hazard Özeti",
        type: "note",
        content: "**Structural:** donanım çakışması · **Data (RAW):** forwarding veya stall · **Control:** branch prediction.",
        source: { file: "Lecture #4.pptx", location: "Slayt 52" },
        isNew: false
      }
    ]
  },
  cse317: {
    schemaVersion: 1,
    summaries: [
      {
        id: "fx-cse317-sum-1",
        file: "Sunumlar/03_Errors_Linear_System.pdf (ÖRNEK)",
        title: "ÖRNEK — Errors & Linear Systems",
        topics: [{ text: "Absolute ve Relative Error tanımları", range: "Sayfa 5–9", source: { file: "03_Errors_Linear_System.pdf", location: "Sayfa 5" }, isNew: false }],
        definitions: [{ termEn: "Relative Error", textTr: "Mutlak hatanın gerçek değerin mutlak değerine oranıdır.", source: { file: "03_Errors_Linear_System.pdf", location: "Sayfa 6" }, isNew: false }],
        formulas: [{ expr: "$$\\varepsilon_r = \\frac{|x - \\tilde{x}|}{|x|}$$", noteTr: "$x$ gerçek değer, $\\tilde{x}$ yaklaşık değer.", source: { file: "03_Errors_Linear_System.pdf", location: "Sayfa 6" }, isNew: false }],
        highlights: [{ textTr: "Yakın iki sayının çıkarılmasında cancellation error oluşur.", source: { file: "03_Errors_Linear_System.pdf", location: "Sayfa 11" }, isNew: false }]
      }
    ],
    exercises: [],
    exams: [
      {
        id: "fx-cse317-e1",
        number: 1,
        title: "ÖRNEK — Practice Exam 1",
        totalPoints: 20,
        questions: [
          {
            id: "fx-cse317-e1-q01",
            type: "multipart",
            topic: "Error Analysis",
            points: 20,
            stem: "[ÖRNEK] Let the exact value be $x = 0.5$ and its approximation be $\\tilde{x} = 0.49$.",
            parts: [
              { label: "a", question: "Compute the absolute error.", answer: "$|0.5 - 0.49| = 0.01$", solutionTr: "Mutlak hata $|x - \\tilde{x}| = 0.01$ olarak bulunur.", points: 6, source: { file: "03_Errors_Linear_System.pdf", location: "Sayfa 6" } },
              { label: "b", question: "Compute the relative error.", answer: "$\\frac{0.01}{0.5} = 0.02 = 2\\%$", solutionTr: "Göreli hata $0.01 / 0.5 = 0.02$ (%2).", points: 7, source: { file: "03_Errors_Linear_System.pdf", location: "Sayfa 6" } },
              { label: "c", question: "State one cause of loss of significance.", answer: "Subtracting two nearly equal floating-point numbers (catastrophic cancellation).", solutionTr: "Birbirine çok yakın iki kayan noktalı sayının çıkarılması anlamlı basamak kaybına yol açar.", points: 7, source: { file: "03_Errors_Linear_System.pdf", location: "Sayfa 11" } }
            ],
            source: { file: "03_Errors_Linear_System.pdf", location: "Sayfa 6" },
            isNew: false
          }
        ]
      }
    ],
    cheatSheet: []
  }
};
