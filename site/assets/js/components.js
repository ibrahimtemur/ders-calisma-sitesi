/* components.js — Ortak UI parçaları: Topbar, Sol Ray, Mobil Çubuk, Period, SourceTag */
(function () {
  "use strict";

  var App = window.App;
  var C = (App.components = {});

  C.el = function (tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v == null || v === false) return;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k === "style" && typeof v === "string") node.setAttribute("style", v);
        else if (k.slice(0, 2) === "on" && typeof v === "function") node.addEventListener(k.slice(2), v);
        else node.setAttribute(k, v === true ? "" : String(v));
      });
    }
    if (children) {
      (Array.isArray(children) ? children : [children]).forEach(function (ch) {
        if (ch == null || ch === false) return;
        node.appendChild(typeof ch === "string" ? document.createTextNode(ch) : ch);
      });
    }
    return node;
  };

  C.renderTopbar = function (route) {
    var topbar = document.getElementById("topbar");
    if (!topbar) return;
    topbar.textContent = "";

    var course = route.view === "course" ? App.getCourse(route.code) : null;
    var crumbs = [];
    if (course) {
      crumbs.push("/ " + course.code.toUpperCase());
      var tabLabels = {
        summaries: "Özetler",
        exercises: "Alıştırmalar",
        videos: "Videolar",
        exams: "Örnek Sınavlar",
        cheatsheet: "A4 Kopya"
      };
      crumbs.push("/ " + (tabLabels[route.tab] || route.tab));
      if (route.examNum) crumbs.push("/ Sınav " + route.examNum);
    }

    var left = C.el("div", { class: "topbar-left" }, [
      C.el("a", { class: "brand-link", href: "#/" }, [
        C.el("span", { class: "brand-dot", "aria-hidden": "true" }),
        "DERS ÇALIŞMA KONSOLU"
      ]),
      crumbs.length ? C.el("span", { class: "breadcrumb", text: crumbs.join(" ") }) : null
    ]);

    var isDark = App.theme.current() === "dark";
    var right = C.el("div", { class: "topbar-right" }, [
      App.state.usingFixture
        ? C.el("span", {
            class: "fixture-pill",
            title: "Bu görünümde yer tutucu örnek veri gösteriliyor",
            text: "ÖRNEK VERİ"
          })
        : null,
      C.el("button", {
        type: "button",
        class: "btn theme-btn",
        "aria-label": isDark ? "Açık temaya geç" : "Koyu temaya geç",
        text: isDark ? "KOYU / AÇIK" : "AÇIK / KOYU",
        onclick: function () {
          App.theme.toggle();
        }
      })
    ]);

    topbar.appendChild(left);
    topbar.appendChild(right);
  };

  C.tabsForCourse = function (course) {
    var tabs = [
      { id: "summaries", label: "Özetler" },
      { id: "exercises", label: "Alıştırmalar" },
      { id: "exams", label: "Örnek Sınavlar" }
    ];
    if (course.hasCheatSheet) tabs.push({ id: "cheatsheet", label: "A4 Kopya" });
    if (App.videoWeeks[course.code]) tabs.push({ id: "videos", label: "Videolar" });
    return tabs;
  };

  C.renderLeftRail = function (course, activeTab) {
    var courses = window.COURSES || [];
    var courseLinks = courses.map(function (c) {
      var active = c.code === course.code;
      return C.el(
        "a",
        {
          class: "rail-link",
          href: "#/" + c.code + "/" + (activeTab === "cheatsheet" && !c.hasCheatSheet ? "summaries" : activeTab),
          "aria-current": active ? "page" : null
        },
        [
          C.el("span", { class: "mono", text: c.code.toUpperCase() }),
          C.el("span", {
            class: "rail-dot",
            style: "background: var(--accent-" + c.code + ")",
            "aria-hidden": "true"
          })
        ]
      );
    });

    var tabLinks = C.tabsForCourse(course).map(function (t) {
      return C.el("a", {
        class: "rail-link",
        href: "#/" + course.code + "/" + t.id,
        "aria-current": t.id === activeTab ? "page" : null,
        text: t.label
      });
    });

    return C.el("aside", { class: "left-rail", "aria-label": "Ders ve bölüm gezintisi" }, [
      C.el("div", {}, [
        C.el("div", { class: "rail-section-label", text: "Bölümler" }),
        C.el("nav", { class: "rail-list" }, tabLinks)
      ]),
      C.el("div", {}, [
        C.el("div", { class: "rail-section-label", text: "Dersler" }),
        C.el("nav", { class: "rail-list" }, courseLinks)
      ]),
      C.el("div", { style: "margin-top:auto" }, [
        C.el("a", { class: "rail-link mono", href: "#/", text: "← Ana Sayfa" })
      ])
    ]);
  };

  C.renderMobileBar = function (course, activeTab) {
    var sel = C.el(
      "select",
      {
        "aria-label": "Ders değiştir",
        class: "date-input",
        style: "width:100%;min-height:38px;",
        onchange: function (e) {
          var nextCode = e.target.value;
          var nextCourse = App.getCourse(nextCode);
          var nextTab = activeTab === "cheatsheet" && !nextCourse.hasCheatSheet ? "summaries" : activeTab;
          App.navigate("#/" + nextCode + "/" + nextTab);
        }
      },
      (window.COURSES || []).map(function (c) {
        return C.el("option", {
          value: c.code,
          selected: c.code === course.code,
          text: c.code.toUpperCase() + " — " + c.titleTr
        });
      })
    );

    var tabs = C.el(
      "nav",
      { class: "mobile-tabs", "aria-label": "Ders sekmeleri" },
      C.tabsForCourse(course).map(function (t) {
        return C.el("a", {
          href: "#/" + course.code + "/" + t.id,
          "aria-current": t.id === activeTab ? "page" : null,
          text: t.label
        });
      })
    );

    return C.el("div", { class: "mobile-course-bar" }, [sel, tabs]);
  };

  C.renderPeriodFilter = function (course, onChange) {
    if (!course.hasPeriod) return null;
    var active = App.store.get("period:" + course.code, course.defaultPeriod || "all");
    var labels = course.periodLabels || {};
    var opts = [
      { id: "all", label: "Tümü" },
      { id: "midterm", label: labels.midterm || "Vize Öncesi" },
      { id: "final", label: labels.final || "Vize Sonrası" }
    ];
    return C.el("div", { class: "period-bar" }, [
      C.el("span", { class: "mono muted", style: "font-size:12px;", text: "Dönem:" }),
      C.el(
        "div",
        { class: "segmented", role: "group", "aria-label": "Dönem filtresi" },
        opts.map(function (o) {
          return C.el("button", {
            type: "button",
            "aria-pressed": active === o.id ? "true" : "false",
            text: o.label,
            onclick: function () {
              App.store.set("period:" + course.code, o.id);
              onChange(o.id);
            }
          });
        })
      )
    ]);
  };

  C.renderSourceTag = function (src) {
    var list = App.normalizeSources(src);
    if (!list.length) return null;
    var text = list
      .map(function (s) {
        return s.file + " · " + s.location;
      })
      .join("  |  ");
    return C.el("div", { class: "source-tag", text: "Kaynak: " + text });
  };

  C.renderNewBadge = function (isNew) {
    return isNew ? C.el("span", { class: "new-tag", text: "YENİ" }) : null;
  };
})();
