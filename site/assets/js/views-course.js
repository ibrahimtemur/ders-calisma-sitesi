/* views-course.js — Ders Kabuğu + Özetler + Alıştırmalar */
(function () {
  "use strict";

  var App = window.App;
  var C = App.components;

  function renderRichEl(tag, cls, text) {
    var el = C.el(tag, { class: cls });
    App.renderRichText(el, text);
    return el;
  }

  App.renderCourseShell = function (root, route, data) {
    var course = App.getCourse(route.code);
    var shell = C.el("div", { class: "course-shell" });
    shell.appendChild(C.renderLeftRail(course, route.tab));

    var rightCol = C.el("div", { style: "min-width:0;" });
    rightCol.appendChild(C.renderMobileBar(course, route.tab));

    var main = C.el("main", { class: "course-main", id: "main-content" });
    var inner = C.el("div", { class: "course-main-inner" });

    var iso = App.dates.getForCourse(course);
    var days = App.dates.daysLeft(iso);
    inner.appendChild(
      C.el("header", { class: "course-header" }, [
        C.el("div", {}, [
          C.el("span", { class: "course-code-tag", text: course.code.toUpperCase() }),
          C.el("h1", { text: course.title + " — " + course.titleTr })
        ]),
        C.el("div", { class: "mono muted", style: "font-size:13px;" }, [
          App.dates.formatTr(iso) + (course.examTime ? " · " + course.examTime : ""),
          days !== null ? " (" + (days >= 0 ? days + " gün kaldı" : Math.abs(days) + " gün geçti") + ")" : ""
        ])
      ])
    );

    var activePeriod = "all";
    if (route.tab === "exams" && course.examPeriod) {
      inner.appendChild(C.el("p", { class: "muted", text: course.periodLabels[course.examPeriod] + " · Her denemede 5 soru var. 1. ve 4. deneme en küçük karelerle başlıyor." }));
    } else if (course.hasPeriod && route.tab !== "videos") {
      inner.appendChild(C.renderPeriodFilter(course, function () { App.render(); }));
      activePeriod = App.store.get("period:" + course.code, course.defaultPeriod || "all");
    }

    if (route.tab === "videos") {
      App.renderVideos(inner, course);
    } else if (route.tab === "summaries") {
      renderSummaries(inner, data, activePeriod);
    } else if (route.tab === "exercises") {
      renderExercises(inner, course, data, activePeriod);
    } else if (route.tab === "exams") {
      App.renderExamsView(inner, course, route, data, activePeriod);
    } else if (route.tab === "cheatsheet") {
      App.renderCheatSheetView(inner, course, data, activePeriod);
    }

    main.appendChild(inner);
    rightCol.appendChild(main);
    shell.appendChild(rightCol);
    root.appendChild(shell);
  };

  function renderSummaries(container, data, activePeriod) {
    var list = (data.summaries || []).filter(function (s) {
      return App.matchesPeriod(s.period, activePeriod);
    });
    if (!list.length) {
      container.appendChild(
        C.el("div", { class: "empty-state", text: "Bu filtre veya ders için henüz özet eklenmedi." })
      );
      return;
    }

    var wrap = C.el("div", { class: "summary-list" });
    list.forEach(function (sum, idx) {
      var details = C.el("details", { class: "summary-card", open: idx === 0 });
      details.appendChild(
        C.el("summary", {}, [
          C.el("span", {}, [sum.title, C.renderNewBadge(sum.isNew)]),
          C.el("span", { class: "mono muted", style: "font-size:12px;", text: sum.file })
        ])
      );

      var body = C.el("div", { class: "summary-body reading-prose" });

      /* 1. Konu Başlıkları */
      if (sum.topics && sum.topics.length) {
        var tList = C.el(
          "ul",
          { class: "summary-items" },
          sum.topics.map(function (t) {
            return C.el("li", {}, [
              renderRichEl("span", "", t.text + (t.range ? " (" + t.range + ")" : "")),
              C.renderNewBadge(t.isNew),
              C.renderSourceTag(t.source)
            ]);
          })
        );
        body.appendChild(C.el("section", {}, [C.el("div", { class: "summary-section-title", text: "Konu Başlıkları" }), tList]));
      }

      /* 2. Tanımlar */
      if (sum.definitions && sum.definitions.length) {
        var dList = C.el(
          "ul",
          { class: "summary-items" },
          sum.definitions.map(function (d) {
            return C.el("li", {}, [
              C.el("strong", { text: d.termEn + ": " }),
              renderRichEl("span", "", d.textTr),
              C.renderNewBadge(d.isNew),
              C.renderSourceTag(d.source)
            ]);
          })
        );
        body.appendChild(C.el("section", {}, [C.el("div", { class: "summary-section-title", text: "Tanımlar" }), dList]));
      }

      /* 3. Formüller ve Kurallar */
      var fSec = C.el("section", {}, [C.el("div", { class: "summary-section-title", text: "Formüller ve Kurallar" })]);
      if (sum.noFormulas || !sum.formulas || !sum.formulas.length) {
        fSec.appendChild(C.el("p", { class: "muted", text: "Bu kaynakta formül bulunmamaktadır." }));
      } else {
        sum.formulas.forEach(function (f) {
          fSec.appendChild(
            C.el("div", { class: "formula-block" }, [
              renderRichEl("div", "", f.expr),
              f.noteTr ? renderRichEl("div", "muted", f.noteTr) : null,
              C.renderNewBadge(f.isNew),
              C.renderSourceTag(f.source)
            ])
          );
        });
      }
      body.appendChild(fSec);

      /* 4. Sınavda Çıkabilecek Noktalar */
      if (sum.highlights && sum.highlights.length) {
        var hList = C.el(
          "ul",
          { class: "summary-items" },
          sum.highlights.map(function (h) {
            return C.el("li", {}, [
              renderRichEl("span", "", h.textTr),
              C.renderNewBadge(h.isNew),
              C.renderSourceTag(h.source)
            ]);
          })
        );
        body.appendChild(
          C.el("section", {}, [C.el("div", { class: "summary-section-title", text: "Sınavda Çıkabilecek Noktalar" }), hList])
        );
      }

      details.appendChild(body);
      wrap.appendChild(details);
    });

    container.appendChild(wrap);
  }

  function renderExercises(container, course, data, activePeriod) {
    var list = (data.exercises || []).filter(function (ex) {
      return App.matchesPeriod(ex.period, activePeriod);
    });
    if (!list.length) {
      container.appendChild(
        C.el("div", { class: "empty-state", text: "Bu filtre veya ders için henüz alıştırma eklenmedi." })
      );
      return;
    }

    var stateKey = "ex:" + course.code;
    var saved = App.store.get(stateKey, { answers: {}, revealed: {} });

    /* Konuya göre grupla */
    var groups = {};
    var order = [];
    list.forEach(function (ex) {
      var topic = ex.topic || "Genel";
      if (!groups[topic]) {
        groups[topic] = [];
        order.push(topic);
      }
      groups[topic].push(ex);
    });

    order.forEach(function (topic) {
      container.appendChild(C.el("h2", { style: "margin:20px 0 12px;font-size:17px;", text: topic }));
      groups[topic].forEach(function (ex, i) {
        var progressKey = ex.revision ? ex.id + ":" + ex.revision : ex.id;
        var ans = saved.answers[progressKey];
        var isRevealed = Boolean(saved.revealed[progressKey]);
        var card = C.el("article", { class: "q-card" });

        card.appendChild(
          C.el("div", { class: "q-head" }, [
            C.el("span", {}, ["Alıştırma " + (i + 1) + " · " + ex.type.toUpperCase(), C.renderNewBadge(ex.isNew)]),
            C.el("span", { text: ex.id })
          ])
        );
        card.appendChild(renderRichEl("div", "q-stem", ex.question));

        if (ex.type === "mcq" && Array.isArray(ex.options)) {
          var optList = C.el("div", { class: "opt-list" });
          var letters = ["A", "B", "C", "D", "E"];
          ex.options.forEach(function (opt, oi) {
            var cls = "opt-btn";
            var answered = typeof ans === "number";
            if (answered) {
              if (oi === ex.correctAnswer) cls += " is-correct";
              else if (oi === ans) cls += " is-wrong";
            }
            var txtSpan = C.el("span", {});
            App.renderRichText(txtSpan, opt);
            optList.appendChild(
              C.el(
                "button",
                {
                  type: "button",
                  class: cls,
                  disabled: answered,
                  onclick: function () {
                    saved.answers[progressKey] = oi;
                    if (oi !== ex.correctAnswer) saved.revealed[progressKey] = true;
                    App.store.set(stateKey, saved);
                    App.render();
                  }
                },
                [C.el("span", { class: "opt-key", text: (letters[oi] || oi + 1) + ")" }), txtSpan]
              )
            );
          });
          card.appendChild(optList);
        } else {
          var inp = C.el("input", {
            type: "text",
            class: "date-input",
            style: "width:100%;max-width:420px;min-height:40px;margin-bottom:10px;",
            placeholder: "Cevabınızı yazın...",
            value: typeof ans === "string" ? ans : "",
            oninput: function (e) {
              saved.answers[progressKey] = e.target.value;
              App.store.set(stateKey, saved);
            }
          });
          card.appendChild(inp);
        }

        if (!isRevealed) {
          card.appendChild(
            C.el("div", { style: "margin-top:12px;" }, [
              C.el("button", {
                type: "button",
                class: "btn btn-sm",
                text: "Cevabı Göster",
                onclick: function () {
                  saved.revealed[progressKey] = true;
                  App.store.set(stateKey, saved);
                  App.render();
                }
              })
            ])
          );
        } else {
          var isWrong = ex.type === "mcq" && typeof ans === "number" && ans !== ex.correctAnswer;
          var fb = C.el("div", { class: "feedback-box " + (isWrong ? "is-wrong" : "is-correct") });
          if (ex.type === "mcq") {
            var L = ["A", "B", "C", "D", "E"];
            fb.appendChild(
              C.el("div", {
                class: "feedback-label",
                text: isWrong
                  ? "Yanlış Cevap — Doğru Şık: " + (L[ex.correctAnswer] || ex.correctAnswer)
                  : "Doğru Cevap: " + (L[ex.correctAnswer] || ex.correctAnswer)
              })
            );
            if (isWrong && ex.optionExplanationsTr && ex.optionExplanationsTr[ans]) {
              fb.appendChild(renderRichEl("p", "", "**Seçtiğiniz şık neden yanlış:** " + ex.optionExplanationsTr[ans]));
            }
          } else {
            fb.appendChild(C.el("div", { class: "feedback-label", text: "Doğru Cevap" }));
            fb.appendChild(renderRichEl("p", "mono", String(ex.correctAnswer)));
          }
          fb.appendChild(renderRichEl("div", "", ex.explanationTr));
          card.appendChild(fb);
        }

        var srcEl = C.renderSourceTag(ex.source);
        if (srcEl) card.appendChild(srcEl);
        container.appendChild(card);
      });
    });
  }
})();
