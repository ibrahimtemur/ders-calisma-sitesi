/* main.js — Uygulama başlangıcı, hash routing ve klavye kısayolları (← → F) */
(function () {
  "use strict";

  var App = window.App;

  App.render = function () {
    var route = App.parseRoute();
    App.state.route = route;
    App.activeExamCtx = null;

    var root = document.getElementById("app-root");
    if (!root) return;

    if (route.view === "home") {
      document.body.removeAttribute("data-course");
      App.loader.ensureFixture(function () {
        App.state.usingFixture = Boolean(window.FIXTURE_DATA);
        App.components.renderTopbar(route);
        root.textContent = "";
        App.renderHome(root);
      });
      return;
    }

    document.body.setAttribute("data-course", route.code);
    App.loader.loadCourse(route.code, function (data, isFixture) {
      App.state.usingFixture = isFixture;
      App.components.renderTopbar(route);
      root.textContent = "";
      App.renderCourseShell(root, route, data);
    });
  };

  /* Sınav klavye kısayolları: ← Önceki, → Sonraki, F İşaretle */
  document.addEventListener("keydown", function (e) {
    var ctx = App.activeExamCtx;
    if (!ctx) return;
    var tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    if (e.key === "ArrowLeft" && ctx.activeIdx > 0) {
      e.preventDefault();
      App.navigate("#/" + ctx.courseCode + "/exams/" + ctx.examNumber + "/q/" + ctx.activeIdx);
    } else if (e.key === "ArrowRight" && ctx.activeIdx < ctx.questions.length - 1) {
      e.preventDefault();
      App.navigate("#/" + ctx.courseCode + "/exams/" + ctx.examNumber + "/q/" + (ctx.activeIdx + 2));
    } else if (e.key === "f" || e.key === "F") {
      e.preventDefault();
      ctx.toggleFlag();
    }
  });

  window.addEventListener("hashchange", function () {
    App.state.mobileNavOpen = false;
    App.render();
  });

  window.addEventListener("DOMContentLoaded", function () {
    App.theme.apply(App.theme.current());
    App.render();
  });
})();
