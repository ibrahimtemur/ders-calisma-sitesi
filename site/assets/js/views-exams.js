/* views-exams.js — 5 Deneme Seçici, 4 Soru Tipi, Anında Geri Bildirim, Keypad Gezgin */
(function () {
  "use strict";

  var App = window.App;
  var C = App.components;
  var LETTERS = ["A", "B", "C", "D", "E"];

  function renderRich(tag, cls, text) {
    var el = C.el(tag, { class: cls });
    App.renderRichText(el, text);
    return el;
  }

  function defaultExamState() {
    return { answers: {}, written: {}, rubric: {}, multiChecks: {}, revealed: {}, flags: {}, lastScore: null };
  }

  function computeScores(exam, state, activePeriod) {
    var autoEarned = 0, autoMax = 0, selfEarned = 0, selfMax = 0;
    var fEarned = 0, fMax = 0;

    (exam.questions || []).forEach(function (q) {
      var inPeriod = App.matchesPeriod(q.period, activePeriod);
      var qEarned = 0;
      var qMax = q.points || 0;

      if (q.type === "mcq") {
        autoMax += qMax;
        if (state.answers[q.id] === q.correctIndex) qEarned = qMax;
        autoEarned += qEarned;
      } else if (q.type === "classic" || q.type === "problem") {
        selfMax += qMax;
        var checked = state.rubric[q.id] || [];
        (q.rubric || []).forEach(function (r) {
          if (checked.indexOf(r.id) !== -1) qEarned += r.points || 0;
        });
        selfEarned += qEarned;
      } else if (q.type === "multipart") {
        (q.parts || []).forEach(function (p) {
          var pMax = p.points || 0;
          selfMax += pMax;
          var key = q.id + ":" + p.label;
          if (state.multiChecks && state.multiChecks[key]) {
            qEarned += pMax;
          }
        });
        selfEarned += qEarned;
        if (!qMax) {
          qMax = (q.parts || []).reduce(function (s, p) { return s + (p.points || 0); }, 0);
        }
      }

      if (inPeriod) {
        fEarned += qEarned;
        fMax += qMax;
      }
    });

    return {
      autoEarned: autoEarned,
      autoMax: autoMax,
      selfEarned: selfEarned,
      selfMax: selfMax,
      totalEarned: autoEarned + selfEarned,
      totalMax: exam.totalPoints || autoMax + selfMax,
      filteredEarned: fEarned,
      filteredMax: fMax
    };
  }

  App.renderExamsView = function (container, course, route, data, activePeriod) {
    var exams = (data.exams || []).slice().sort(function (a, b) {
      return (a.number || 0) - (b.number || 0);
    });
    if (!exams.length) {
      container.appendChild(C.el("div", { class: "empty-state", text: "Bu ders için henüz örnek sınav eklenmedi." }));
      return;
    }

    if (!route.examNum) {
      renderExamPicker(container, course, exams);
      return;
    }

    var exam = exams.find(function (e) { return e.number === route.examNum; }) || exams[0];
    renderExamPlayer(container, course, route, exam, activePeriod);
  };

  function renderExamPicker(container, course, exams) {
    var grid = C.el("div", { class: "exam-picker" });
    exams.forEach(function (ex) {
      var st = App.store.get(App.examKey(course, ex.id), defaultExamState());
      var answered = Object.keys(st.answers || {}).length + Object.keys(st.revealed || {}).length;
      var totalQ = (ex.questions || []).length;
      grid.appendChild(
        C.el("a", { class: "exam-tile", href: "#/" + course.code + "/exams/" + ex.number + "/q/1" }, [
          C.el("span", { class: "mono", style: "font-size:12px;color:var(--accent);", text: "DENEME 0" + ex.number }),
          C.el("strong", { text: ex.title }),
          C.el("span", { class: "mono muted", style: "font-size:12.5px;", text: totalQ + " soru · " + (ex.totalPoints || 100) + " puan" }),
          C.el("span", {
            class: "mono muted",
            style: "font-size:12px;",
            text: st.lastScore !== null ? "Son puan: " + st.lastScore + "/" + (ex.totalPoints || 100) : answered + " ilerleme"
          })
        ])
      );
    });
    container.appendChild(grid);
  }

  function renderExamPlayer(container, course, route, exam, activePeriod) {
    var stateKey = App.examKey(course, exam.id);
    var state = App.store.get(stateKey, defaultExamState());
    var questions = exam.questions || [];
    var activeIdx = Math.max(0, Math.min(questions.length - 1, (route.qIndex || 1) - 1));
    var scores = computeScores(exam, state, activePeriod);
    state.lastScore = scores.totalEarned;
    App.store.set(stateKey, state);

    /* Aktif sınav bağlamı (klavye kısayolları ← → F için) */
    App.activeExamCtx = {
      courseCode: course.code,
      examNumber: exam.number,
      examId: exam.id,
      questions: questions,
      activeIdx: activeIdx,
      toggleFlag: function () {
        var q = questions[activeIdx];
        if (!q) return;
        state.flags[q.id] = !state.flags[q.id];
        App.store.set(stateKey, state);
        App.render();
      }
    };

    /* Üst puan telemetri çubuğu */
    var metrics = C.el("div", { class: "score-metrics" }, [
      C.el("span", {}, ["Otomatik: ", C.el("strong", { text: scores.autoEarned + "/" + scores.autoMax })]),
      scores.selfMax > 0
        ? C.el("span", {}, ["Öz Değ.: ", C.el("strong", { text: scores.selfEarned + "/" + scores.selfMax })])
        : null,
      C.el("span", {}, ["Toplam: ", C.el("strong", { text: scores.totalEarned + "/" + scores.totalMax })]),
      course.hasPeriod && activePeriod !== "all"
        ? C.el("span", { class: "muted", text: "Filtreli: " + scores.filteredEarned + "/" + scores.filteredMax })
        : null
    ]);

    container.appendChild(
      C.el("div", { class: "score-bar" }, [
        C.el("div", { style: "display:flex;align-items:center;gap:10px;flex-wrap:wrap;" }, [
          C.el("a", { class: "btn btn-sm btn-ghost mono", href: "#/" + course.code + "/exams", text: "← Sınavlar" }),
          C.el("strong", { text: exam.title })
        ]),
        metrics,
        C.el("button", {
          type: "button",
          class: "btn btn-sm",
          text: "İlerlemeyi Sıfırla",
          onclick: function () {
            App.store.remove(stateKey);
            App.render();
          }
        })
      ])
    );

    /* 2 Sütun: Sol aktif soru + Sağ keypad gezgini */
    var layout = C.el("div", { class: "exam-layout" });
    var qCol = C.el("div", { style: "min-width:0;" });

    var q = questions[activeIdx];
    if (q) {
      qCol.appendChild(renderQuestionCard(q, activeIdx, questions.length, state, stateKey, activePeriod, course));
      qCol.appendChild(
        C.el("div", { style: "display:flex;justify-content:space-between;gap:10px;margin-top:12px;" }, [
          C.el("button", {
            type: "button",
            class: "btn",
            disabled: activeIdx === 0,
            text: "← Önceki Soru",
            onclick: function () {
              App.navigate("#/" + course.code + "/exams/" + exam.number + "/q/" + activeIdx);
            }
          }),
          C.el("button", {
            type: "button",
            class: "btn btn-primary",
            disabled: activeIdx >= questions.length - 1,
            text: "Sonraki Soru →",
            onclick: function () {
              App.navigate("#/" + course.code + "/exams/" + exam.number + "/q/" + (activeIdx + 2));
            }
          })
        ])
      );
    }

    var keypad = renderKeypad(questions, activeIdx, state, activePeriod, course.code, exam.number, false);
    layout.appendChild(qCol);
    layout.appendChild(keypad);
    container.appendChild(layout);

    /* Mobil alt tetikleyici + çekmece */
    container.appendChild(
      C.el("div", { class: "mobile-nav-trigger" }, [
        C.el("span", {
          class: "mono",
          style: "font-size:12.5px;",
          text: "Soru " + (activeIdx + 1) + "/" + questions.length + " · " + scores.totalEarned + "/" + scores.totalMax + "p"
        }),
        C.el("button", {
          type: "button",
          class: "btn btn-sm btn-primary",
          text: "Soru Gezgini",
          onclick: function () {
            App.state.mobileNavOpen = true;
            App.render();
          }
        })
      ])
    );

    if (App.state.mobileNavOpen) {
      var drawer = C.el("div", { class: "mobile-drawer" }, [
        C.el("div", { class: "keypad-title" }, [
          C.el("span", { text: "SORU GEZGİNİ (" + questions.length + ")" }),
          C.el("button", {
            type: "button",
            class: "btn btn-sm",
            text: "Kapat",
            onclick: function () {
              App.state.mobileNavOpen = false;
              App.render();
            }
          })
        ]),
        renderKeypad(questions, activeIdx, state, activePeriod, course.code, exam.number, true)
      ]);
      var backdrop = C.el(
        "div",
        {
          class: "mobile-drawer-backdrop",
          onclick: function (e) {
            if (e.target === backdrop) {
              App.state.mobileNavOpen = false;
              App.render();
            }
          }
        },
        [drawer]
      );
      container.appendChild(backdrop);
    }
  }

  function renderQuestionCard(q, idx, total, state, stateKey, activePeriod, course) {
    var inPeriod = App.matchesPeriod(q.period, activePeriod);
    var card = C.el("article", { class: "q-card" + (inPeriod ? "" : " out-of-period") });
    var isFlagged = Boolean(state.flags[q.id]);

    var typeNames = { mcq: "Çoktan Seçmeli", classic: "Klasik", problem: "Problem", multipart: "Çok Parçalı (a-b-c)" };
    card.appendChild(
      C.el("div", { class: "q-head" }, [
        C.el("span", {}, [
          "Soru " + (idx + 1) + "/" + total + " · " + (typeNames[q.type] || q.type) + " · " + (q.points || 0) + " puan",
          q.homeworkDerived ? " · Ödev Türevi" : "",
          !inPeriod ? " · (Filtre dışı)" : "",
          C.renderNewBadge(q.isNew)
        ]),
        C.el("button", {
          type: "button",
          class: "btn btn-sm " + (isFlagged ? "btn-primary" : "btn-ghost"),
          text: isFlagged ? "★ İşaretli" : "☆ İşaretle (F)",
          onclick: function () {
            state.flags[q.id] = !state.flags[q.id];
            App.store.set(stateKey, state);
            App.render();
          }
        })
      ])
    );

    if (q.scenario) card.appendChild(renderRich("div", "q-scenario", q.scenario));
    if (q.stem) card.appendChild(renderRich("div", "q-stem", q.stem));
    if (q.question) card.appendChild(renderRich("div", "q-stem", q.question));

    if (q.type === "mcq") {
      renderMcqBody(card, q, state, stateKey);
    } else if (q.type === "classic" || q.type === "problem") {
      renderOpenBody(card, q, state, stateKey);
    } else if (q.type === "multipart") {
      renderMultipartBody(card, q, state, stateKey);
    }

    var srcEl = C.renderSourceTag(q.source);
    if (srcEl) card.appendChild(srcEl);
    return card;
  }

  function renderMcqBody(card, q, state, stateKey) {
    var picked = state.answers[q.id];
    var answered = typeof picked === "number";
    var optList = C.el("div", { class: "opt-list" });

    (q.options || []).forEach(function (opt, oi) {
      var cls = "opt-btn";
      if (answered) {
        if (oi === q.correctIndex) cls += " is-correct";
        else if (oi === picked) cls += " is-wrong";
      }
      var textEl = C.el("span", {});
      App.renderRichText(textEl, opt);
      optList.appendChild(
        C.el(
          "button",
          {
            type: "button",
            class: cls,
            disabled: answered,
            onclick: function () {
              state.answers[q.id] = oi;
              App.store.set(stateKey, state);
              App.render();
            }
          },
          [C.el("span", { class: "opt-key", text: (LETTERS[oi] || oi + 1) + ")" }), textEl]
        )
      );
    });
    card.appendChild(optList);

    /* Anında geri bildirim — DOM'a yalnızca cevaplandığında basılır */
    if (answered) {
      var isCorrect = picked === q.correctIndex;
      var fb = C.el("div", { class: "feedback-box " + (isCorrect ? "is-correct" : "is-wrong") });
      fb.appendChild(
        C.el("div", {
          class: "feedback-label",
          text: isCorrect
            ? "Doğru! (" + LETTERS[q.correctIndex] + ")"
            : "Yanlış — Seçtiğiniz: " + LETTERS[picked] + " · Doğru: " + LETTERS[q.correctIndex]
        })
      );
      if (!isCorrect && q.optionExplanationsTr && q.optionExplanationsTr[picked]) {
        fb.appendChild(
          renderRich("p", "", "**Seçtiğiniz şık (" + LETTERS[picked] + ") neden yanlış:** " + q.optionExplanationsTr[picked])
        );
      }
      if (q.explanationTr) {
        fb.appendChild(
          renderRich("p", "", "**Doğru cevap (" + LETTERS[q.correctIndex] + ") neden doğru:** " + q.explanationTr)
        );
      }
      card.appendChild(fb);
    }
  }

  function renderOpenBody(card, q, state, stateKey) {
    var ta = C.el("textarea", {
      class: "answer-textarea",
      placeholder: "Cevabınızı buraya yazın (otomatik kaydedilir)...",
      oninput: function (e) {
        state.written[q.id] = e.target.value;
        App.store.set(stateKey, state);
      }
    });
    ta.value = state.written[q.id] || "";
    card.appendChild(ta);

    var revealed = Boolean(state.revealed[q.id]);
    if (!revealed) {
      card.appendChild(
        C.el("button", {
          type: "button",
          class: "btn btn-primary",
          text: "Cevabımı Kontrol Et",
          onclick: function () {
            state.revealed[q.id] = true;
            App.store.set(stateKey, state);
            App.render();
          }
        })
      );
      return;
    }

    var fb = C.el("div", { class: "feedback-box is-correct" });
    if (q.modelAnswerEn) {
      fb.appendChild(C.el("div", { class: "feedback-label", text: "Model Answer (EN)" }));
      fb.appendChild(renderRich("div", "", q.modelAnswerEn));
    }
    if (q.finalAnswer) {
      fb.appendChild(C.el("div", { class: "feedback-label", style: "margin-top:10px;", text: "Final Answer" }));
      fb.appendChild(renderRich("div", "formula-block", q.finalAnswer));
    }
    if (q.solutionStepsTr && q.solutionStepsTr.length) {
      fb.appendChild(C.el("div", { class: "feedback-label", style: "margin-top:12px;", text: "Adım Adım Çözüm (TR)" }));
      var ol = C.el("ol", { style: "margin:4px 0 0;padding-left:20px;" });
      q.solutionStepsTr.forEach(function (step) {
        ol.appendChild(renderRich("li", "", step));
      });
      fb.appendChild(ol);
    }
    if (q.explanationTr) {
      fb.appendChild(C.el("div", { class: "feedback-label", style: "margin-top:12px;", text: "Türkçe Açıklama" }));
      fb.appendChild(renderRich("div", "", q.explanationTr));
    }

    if (q.rubric && q.rubric.length) {
      fb.appendChild(
        C.el("div", { class: "feedback-label", style: "margin-top:14px;", text: "Öz Değerlendirme (Puanlama Maddeleri)" })
      );
      var checkedIds = state.rubric[q.id] || [];
      var rList = C.el("div", { class: "rubric-list" });
      q.rubric.forEach(function (r) {
        var isChecked = checkedIds.indexOf(r.id) !== -1;
        var cb = C.el("input", {
          type: "checkbox",
          checked: isChecked,
          onchange: function () {
            var arr = (state.rubric[q.id] || []).slice();
            var pos = arr.indexOf(r.id);
            if (cb.checked && pos === -1) arr.push(r.id);
            else if (!cb.checked && pos !== -1) arr.splice(pos, 1);
            state.rubric[q.id] = arr;
            App.store.set(stateKey, state);
            App.render();
          }
        });
        var content = C.el("div", { style: "flex:1;" }, [
          renderRich("div", "", r.textTr),
          r.termsEn && r.termsEn.length
            ? C.el("div", { class: "mono muted", style: "font-size:11.5px;", text: "Terimler: " + r.termsEn.join(", ") })
            : null,
          C.renderSourceTag(r.source)
        ]);
        rList.appendChild(
          C.el("label", { class: "rubric-item" }, [
            cb,
            content,
            C.el("span", { class: "rubric-pts", text: "+" + r.points + "p" })
          ])
        );
      });
      fb.appendChild(rList);
    }

    card.appendChild(fb);
  }

  function renderMultipartBody(card, q, state, stateKey) {
    (q.parts || []).forEach(function (part) {
      var pKey = q.id + ":" + part.label;
      var box = C.el("div", { style: "padding:14px 0;border-top:1px solid var(--border-subtle);" });
      box.appendChild(
        renderRich("div", "q-stem", "**(" + part.label + ")** [" + (part.points || 0) + "p] " + part.question)
      );
      var ta = C.el("textarea", {
        class: "answer-textarea",
        style: "min-height:72px;",
        placeholder: "(" + part.label + ") için çözümünüz...",
        oninput: function (e) {
          state.written[pKey] = e.target.value;
          App.store.set(stateKey, state);
        }
      });
      ta.value = state.written[pKey] || "";
      box.appendChild(ta);

      if (!state.revealed[pKey]) {
        box.appendChild(
          C.el("button", {
            type: "button",
            class: "btn btn-sm",
            text: "(" + part.label + ") Cevabını Göster",
            onclick: function () {
              state.revealed[pKey] = true;
              App.store.set(stateKey, state);
              App.render();
            }
          })
        );
      } else {
        var fb = C.el("div", { class: "feedback-box is-correct" }, [
          C.el("div", { class: "feedback-label", text: "Doğrulanmış Cevap" }),
          renderRich("div", "formula-block", part.answer),
          renderRich("div", "", part.solutionTr),
          C.el("label", { class: "rubric-item", style: "margin-top:10px;" }, [
            C.el("input", {
              type: "checkbox",
              checked: Boolean(state.multiChecks && state.multiChecks[pKey]),
              onchange: function (e) {
                state.multiChecks = state.multiChecks || {};
                state.multiChecks[pKey] = e.target.checked;
                App.store.set(stateKey, state);
                App.render();
              }
            }),
            C.el("span", { text: "Bu alt şıkkı doğru çözdüm (+" + (part.points || 0) + " puan)" })
          ]),
          C.renderSourceTag(part.source)
        ]);
        box.appendChild(fb);
      }
      card.appendChild(box);
    });
  }

  function renderKeypad(questions, activeIdx, state, activePeriod, courseCode, examNum, inlineOnly) {
    var grid = C.el("div", { class: "keypad-grid" });
    questions.forEach(function (q, i) {
      var cls = "key-btn";
      if (i === activeIdx) cls += " is-current";
      if (!App.matchesPeriod(q.period, activePeriod)) cls += " is-dim";
      if (state.flags[q.id]) cls += " is-flagged";
      if (q.type === "mcq" && typeof state.answers[q.id] === "number") {
        cls += state.answers[q.id] === q.correctIndex ? " is-correct" : " is-wrong";
      } else if (state.revealed[q.id] || (state.written[q.id] && state.written[q.id].trim())) {
        cls += " is-answered";
      }

      grid.appendChild(
        C.el("button", {
          type: "button",
          class: cls,
          "aria-label": "Soru " + (i + 1),
          text: String(i + 1).padStart(2, "0"),
          onclick: function () {
            App.state.mobileNavOpen = false;
            App.navigate("#/" + courseCode + "/exams/" + examNum + "/q/" + (i + 1));
          }
        })
      );
    });

    var hints = C.el("div", { class: "kbd-hints" }, [
      C.el("span", {}, [C.el("kbd", { text: "←" }), " Önceki"]),
      C.el("span", {}, [C.el("kbd", { text: "→" }), " Sonraki"]),
      C.el("span", {}, [C.el("kbd", { text: "F" }), " İşaretle"])
    ]);

    if (inlineOnly) return C.el("div", {}, [grid, hints]);

    return C.el("aside", { class: "keypad-panel", "aria-label": "Soru gezgini" }, [
      C.el("div", { class: "keypad-title" }, [
        C.el("span", { text: "SORU GEZGİNİ" }),
        C.el("span", { text: activeIdx + 1 + "/" + questions.length })
      ]),
      grid,
      hints
    ]);
  }
})();
