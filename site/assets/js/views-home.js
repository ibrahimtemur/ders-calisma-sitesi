/* views-home.js — Sıradaki Sınav Odak Şeridi + 5 Dersin Yatay Çalışma Satırları */
(function () {
  "use strict";

  var App = window.App;
  var C = App.components;

  function getExamStats(course) {
    var code = course.code;
    var sync = App.loader.getCourseDataSync(code);
    var d = sync.data;
    var counts = course.counts || {};
    var summaries = d && d.summaries ? d.summaries.length : (counts.summaries || 0);
    var exercises = d && d.exercises ? d.exercises.length : (counts.exercises || 0);
    var exams = d && d.exams ? d.exams : null;
    var examCount = exams ? exams.length : (counts.exams || 0);
    var best = null;
    if (exams) {
      exams.forEach(function (ex) {
        var saved = App.store.get(App.examKey(course, ex.id), null);
        if (saved && typeof saved.lastScore === "number") {
          if (best === null || saved.lastScore > best) best = saved.lastScore;
        }
      });
    } else {
      for (var i = 1; i <= examCount; i++) {
        var saved = App.store.get(App.examKey(course, code + "-e" + i), null);
        if (saved && typeof saved.lastScore === "number") {
          if (best === null || saved.lastScore > best) best = saved.lastScore;
        }
      }
    }
    return { summaries: summaries, exercises: exercises, examCount: examCount, best: best };
  }

  function sortCourses(courses, mode) {
    return courses.slice().sort(function (a, b) {
      if (mode === "code") return a.code.localeCompare(b.code);
      var da = App.dates.getForCourse(a);
      var db = App.dates.getForCourse(b);
      if (!da && !db) return a.code.localeCompare(b.code);
      if (!da) return 1;
      if (!db) return -1;
      return da.localeCompare(db);
    });
  }

  function formatDaysText(days) {
    if (days === null) return "Tarih yok";
    if (days < 0) return Math.abs(days) + " gün geçti";
    if (days === 0) return "BUGÜN";
    return days + " gün kaldı";
  }

  App.renderHome = function (root) {
    var courses = window.COURSES || [];
    var sortMode = App.store.get("sort", "date");
    var byDate = sortCourses(courses, "date");
    var nextCourse = byDate.find(function (c) {
      var d = App.dates.daysLeft(App.dates.getForCourse(c));
      return d !== null && d >= 0;
    }) || byDate[0];

    var wrap = C.el("div", { class: "home-wrap" });

    /* 1. Sıradaki Sınav Odak Şeridi */
    if (nextCourse) {
      var nextIso = App.dates.getForCourse(nextCourse);
      var nextDays = App.dates.daysLeft(nextIso);
      var nextStats = getExamStats(nextCourse);

      wrap.appendChild(
        C.el(
          "section",
          {
            class: "focus-strip",
            style: "--row-accent: var(--accent-" + nextCourse.code + ")",
            "aria-label": "Sıradaki sınav"
          },
          [
            C.el("div", {}, [
              C.el("div", { class: "focus-kicker", text: "SIRADAKİ SINAV · " + nextCourse.code.toUpperCase() }),
              C.el("h1", { class: "focus-title", text: nextCourse.title + " — " + nextCourse.titleTr }),
              C.el("div", { class: "focus-meta" }, [
                C.el("span", { text: App.dates.formatTr(nextIso) + (nextCourse.examTime ? " · " + nextCourse.examTime : "") }),
                C.el("span", {
                  text: nextStats.best !== null ? "En iyi deneme: " + nextStats.best + "/100" : "Henüz çözülen deneme yok"
                })
              ])
            ]),
            C.el("div", { class: "focus-right" }, [
              C.el("div", { class: "countdown-box" }, [
                C.el("span", { class: "countdown-num", text: nextDays === null ? "—" : String(Math.max(0, nextDays)) }),
                C.el("span", { class: "countdown-label", text: nextDays === null ? "TARİH YOK" : "GÜN KALDI" })
              ]),
              C.el("div", { class: "focus-actions" }, [
                C.el("a", {
                  class: "btn btn-primary",
                  href: "#/" + nextCourse.code + "/summaries",
                  text: "Çalışmaya Devam Et"
                }),
                C.el("a", {
                  class: "btn",
                  href: "#/" + nextCourse.code + "/exams",
                  text: "Örnek Sınavlar"
                })
              ])
            ])
          ]
        )
      );
    }

    /* 2. Sıralama araç çubuğu */
    wrap.appendChild(
      C.el("div", { class: "list-toolbar" }, [
        C.el("h2", { class: "list-heading", text: "DERSLER (5)" }),
        C.el("div", { class: "segmented", role: "group", "aria-label": "Ders sıralama" }, [
          C.el("button", {
            type: "button",
            "aria-pressed": sortMode === "date" ? "true" : "false",
            text: "Sınav Tarihine Göre",
            onclick: function () {
              App.store.set("sort", "date");
              App.render();
            }
          }),
          C.el("button", {
            type: "button",
            "aria-pressed": sortMode === "code" ? "true" : "false",
            text: "Ders Koduna Göre",
            onclick: function () {
              App.store.set("sort", "code");
              App.render();
            }
          })
        ])
      ])
    );

    /* 3. Yatay Çalışma Satırları */
    var sorted = sortCourses(courses, sortMode);
    var rows = C.el("div", { class: "course-rows" });

    sorted.forEach(function (course, idx) {
      var iso = App.dates.getForCourse(course);
      var days = App.dates.daysLeft(iso);
      var st = getExamStats(course);
      var pct = st.best !== null ? Math.min(100, Math.max(0, st.best)) : 0;
      var isEditing = App.state.editingDateCode === course.code;

      var dateCol = C.el("div", { class: "row-date-col" });
      if (isEditing) {
        var inp = C.el("input", {
          type: "date",
          class: "date-input",
          value: iso || "",
          "aria-label": course.code.toUpperCase() + " sınav tarihi"
        });
        dateCol.appendChild(
          C.el("div", { class: "row-date-line" }, [
            inp,
            C.el("button", {
              type: "button",
              class: "btn btn-sm",
              text: "Kaydet",
              onclick: function () {
                App.dates.setForCourse(course.code, inp.value || null);
                App.state.editingDateCode = null;
                App.render();
              }
            }),
            C.el("button", {
              type: "button",
              class: "btn btn-sm btn-ghost",
              text: "İptal",
              onclick: function () {
                App.state.editingDateCode = null;
                App.render();
              }
            })
          ])
        );
      } else {
        dateCol.appendChild(
          C.el("div", { class: "row-date-line" }, [
            C.el("span", { text: App.dates.formatTr(iso) + (course.examTime ? " · " + course.examTime : "") }),
            C.el("button", {
              type: "button",
              class: "date-edit-btn",
              "aria-label": course.code.toUpperCase() + " sınav tarihini düzenle",
              text: "Düzenle",
              onclick: function () {
                App.state.editingDateCode = course.code;
                App.render();
              }
            })
          ])
        );
        dateCol.appendChild(C.el("span", { class: "row-days", text: formatDaysText(days) }));
      }

      var shortcuts = C.el("div", { class: "row-shortcuts" }, [
        C.el("a", { class: "btn btn-sm", href: "#/" + course.code + "/summaries", text: "Özetler" }),
        C.el("a", { class: "btn btn-sm", href: "#/" + course.code + "/exercises", text: "Alıştırmalar" }),
        C.el("a", { class: "btn btn-sm", href: "#/" + course.code + "/exams", text: "Sınavlar" }),
        course.hasCheatSheet
          ? C.el("a", { class: "btn btn-sm", href: "#/" + course.code + "/cheatsheet", text: "A4" })
          : null
      ]);

      rows.appendChild(
        C.el(
          "article",
          {
            class: "course-row",
            style: "--row-accent: var(--accent-" + course.code + ")"
          },
          [
            C.el("span", { class: "row-idx", text: String(idx + 1).padStart(2, "0") }),
            C.el("a", {
              class: "row-code",
              href: "#/" + course.code + "/summaries",
              text: course.code.toUpperCase()
            }),
            C.el("div", { class: "row-titles" }, [
              C.el("a", { class: "row-title-en", href: "#/" + course.code + "/summaries", text: course.title }),
              C.el("span", { class: "row-title-tr", text: course.titleTr }),
              C.el("div", { class: "row-progress" }, [
                C.el("div", { class: "meter", "aria-hidden": "true" }, [C.el("span", { style: "width:" + pct + "%" })]),
                C.el("span", {
                  text: st.summaries + " özet · " + st.exercises + " alıştırma · " + st.examCount + " sınav"
                })
              ])
            ]),
            dateCol,
            shortcuts
          ]
        )
      );
    });

    wrap.appendChild(rows);
    root.appendChild(wrap);
  };
})();
