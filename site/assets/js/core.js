/* core.js — Store, Tema, Tarih, Dinamik Script Yükleyici, Rich Text + KaTeX, Hash Router */
(function () {
  "use strict";

  var App = (window.App = window.App || {});
  App.state = {
    route: null,
    usingFixture: false,
    mobileNavOpen: false,
    editingDateCode: null,
    a4Priority: 3,
    a4ShowSources: false
  };

  /* 1. Güvenli localStorage sarmalayıcı */
  App.store = {
    get: function (key, fallback) {
      try {
        var raw = window.localStorage.getItem("lesson:" + key);
        if (raw === null) return fallback;
        return JSON.parse(raw);
      } catch (_) {
        return fallback;
      }
    },
    set: function (key, val) {
      try {
        window.localStorage.setItem("lesson:" + key, JSON.stringify(val));
      } catch (_) {}
    },
    remove: function (key) {
      try {
        window.localStorage.removeItem("lesson:" + key);
      } catch (_) {}
    }
  };

  /* 2. Tema (Dark-First varsayılan) */
  App.theme = {
    current: function () {
      var saved = App.store.get("theme", null);
      return saved === "light" ? "light" : "dark";
    },
    apply: function (mode) {
      var m = mode === "light" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", m);
      var meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) meta.setAttribute("content", m);
    },
    toggle: function () {
      var next = App.theme.current() === "dark" ? "light" : "dark";
      App.store.set("theme", next);
      App.theme.apply(next);
      App.render();
    }
  };

  /* 3. Tarih ve kalan gün yardımcıları */
  var MONTHS_TR = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];

  App.dates = {
    getForCourse: function (course) {
      var overrides = App.store.get("examDates", {});
      if (overrides && Object.prototype.hasOwnProperty.call(overrides, course.code)) {
        return overrides[course.code] || null;
      }
      return course.examDate || null;
    },
    setForCourse: function (code, isoDate) {
      var overrides = App.store.get("examDates", {});
      if (!isoDate) {
        delete overrides[code];
      } else {
        overrides[code] = isoDate;
      }
      App.store.set("examDates", overrides);
    },
    daysLeft: function (isoDate) {
      if (!isoDate) return null;
      var parts = isoDate.split("-");
      if (parts.length !== 3) return null;
      var target = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
      var now = new Date();
      var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      return Math.round((target.getTime() - today.getTime()) / 86400000);
    },
    formatTr: function (isoDate) {
      if (!isoDate) return "Tarih girilmedi";
      var p = isoDate.split("-");
      if (p.length !== 3) return isoDate;
      var m = Number(p[1]) - 1;
      return Number(p[2]) + " " + (MONTHS_TR[m] || p[1]) + " " + p[0];
    }
  };

  /* 4. Tembel veri yükleyici (file:// uyumlu <script> enjeksiyonu) */
  var loadedScripts = {};
  var fixtureChecked = false;

  function loadScript(src, cb) {
    if (loadedScripts[src]) {
      cb(true);
      return;
    }
    var s = document.createElement("script");
    s.src = src;
    s.onload = function () {
      loadedScripts[src] = true;
      cb(true);
    };
    s.onerror = function () {
      cb(false);
    };
    document.head.appendChild(s);
  }

  function isEmptyCourseData(d) {
    if (!d) return true;
    var count =
      (d.summaries ? d.summaries.length : 0) +
      (d.exercises ? d.exercises.length : 0) +
      (d.exams ? d.exams.length : 0) +
      (d.cheatSheet ? d.cheatSheet.length : 0);
    return count === 0;
  }

  App.loader = {
    ensureFixture: function (cb) {
      if (fixtureChecked) {
        cb();
        return;
      }
      fixtureChecked = true;
      loadScript("data/_fixture.js", function () {
        cb();
      });
    },
    loadCourse: function (code, cb) {
      var course = App.getCourse(code);
      if (!course) {
        cb(null, false);
        return;
      }
      App.loader.ensureFixture(function () {
        loadScript(course.dataFile, function () {
          var realData = window.COURSE_DATA && window.COURSE_DATA[code];
          if (!isEmptyCourseData(realData)) {
            cb(realData, false);
            return;
          }
          var fx = window.FIXTURE_DATA && window.FIXTURE_DATA[code];
          if (fx) {
            cb(fx, true);
            return;
          }
          cb(realData || { schemaVersion: 1, summaries: [], exercises: [], exams: [], cheatSheet: [] }, false);
        });
      });
    },
    getCourseDataSync: function (code) {
      var realData = window.COURSE_DATA && window.COURSE_DATA[code];
      if (!isEmptyCourseData(realData)) return { data: realData, isFixture: false };
      var fx = window.FIXTURE_DATA && window.FIXTURE_DATA[code];
      if (fx) return { data: fx, isFixture: true };
      return { data: null, isFixture: false };
    }
  };

  App.getCourse = function (code) {
    var list = window.COURSES || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].code === code) return list[i];
    }
    return null;
  };

  /* 5. HTML-escape + Rich text + yerel KaTeX */
  App.esc = function (str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };

  App.renderRichText = function (container, text) {
    container.textContent = "";
    if (!text) return;
    var str = String(text);
    /* Önce $$...$$ ve $...$ matematik parçalarını ayır */
    var regex = /(\$\$[\s\S]+?\$\$|\$(?!\s)[^$\n]+?(?<!\s)\$)/g;
    var last = 0;
    var match;
    while ((match = regex.exec(str)) !== null) {
      if (match.index > last) {
        appendInlineMarkdown(container, str.slice(last, match.index));
      }
      var token = match[0];
      var isDisplay = token.slice(0, 2) === "$$";
      var expr = isDisplay ? token.slice(2, -2).trim() : token.slice(1, -1).trim();
      var holder = document.createElement(isDisplay ? "div" : "span");
      holder.className = isDisplay ? "math-display" : "math-inline";
      if (window.katex && typeof window.katex.render === "function") {
        try {
          window.katex.render(expr, holder, { displayMode: isDisplay, throwOnError: false });
        } catch (_) {
          holder.textContent = token;
        }
      } else {
        holder.textContent = token;
      }
      container.appendChild(holder);
      last = regex.lastIndex;
    }
    if (last < str.length) {
      appendInlineMarkdown(container, str.slice(last));
    }
  };

  function appendInlineMarkdown(parent, chunk) {
    var lines = chunk.split("\n");
    for (var li = 0; li < lines.length; li++) {
      if (li > 0) parent.appendChild(document.createElement("br"));
      var line = lines[li];
      var inlineRe = /(\*\*[^*]+\*\*|`[^`]+`)/g;
      var pos = 0;
      var m;
      while ((m = inlineRe.exec(line)) !== null) {
        if (m.index > pos) {
          parent.appendChild(document.createTextNode(line.slice(pos, m.index)));
        }
        var tok = m[0];
        if (tok.slice(0, 2) === "**") {
          var strong = document.createElement("strong");
          strong.textContent = tok.slice(2, -2);
          parent.appendChild(strong);
        } else {
          var code = document.createElement("code");
          code.className = "mono";
          code.textContent = tok.slice(1, -1);
          parent.appendChild(code);
        }
        pos = inlineRe.lastIndex;
      }
      if (pos < line.length) {
        parent.appendChild(document.createTextNode(line.slice(pos)));
      }
    }
  }

  /* 6. Kaynak normalizasyonu ve CSE309 period filtresi */
  App.normalizeSources = function (src) {
    if (!src) return [];
    return Array.isArray(src) ? src : [src];
  };

  App.matchesPeriod = function (itemPeriod, activePeriod) {
    if (!activePeriod || activePeriod === "all") return true;
    if (!itemPeriod || itemPeriod === "both") return true;
    return itemPeriod === activePeriod;
  };

  /* 7. Hash Router */
  App.parseRoute = function () {
    var raw = (window.location.hash || "#/").replace(/^#\/?/, "");
    var parts = raw.split("/").filter(Boolean);
    if (parts.length === 0) return { view: "home" };
    var code = parts[0].toLowerCase();
    var course = App.getCourse(code);
    if (!course) return { view: "home" };
    var tab = parts[1] || "summaries";
    if (tab === "cheatsheet" && !course.hasCheatSheet) tab = "summaries";
    if (["summaries", "exercises", "exams", "cheatsheet"].indexOf(tab) === -1) tab = "summaries";
    var examNum = tab === "exams" && parts[2] ? parseInt(parts[2], 10) : null;
    var qIndex = tab === "exams" && parts[3] === "q" && parts[4] ? parseInt(parts[4], 10) : null;
    return {
      view: "course",
      code: code,
      tab: tab,
      examNum: isNaN(examNum) ? null : examNum,
      qIndex: isNaN(qIndex) ? null : qIndex
    };
  };

  App.navigate = function (hash) {
    window.location.hash = hash;
  };
})();
