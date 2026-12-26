/* views-cheatsheet.js — CSE309 Çift Yüz (Ön + Arka) Beyaz A4 Kopya Önizleme ve Baskı */
(function () {
  "use strict";

  var App = window.App;
  var C = App.components;

  function renderRich(tag, cls, text) {
    var el = C.el(tag, { class: cls });
    App.renderRichText(el, text);
    return el;
  }

  App.renderCheatSheetView = function (container, course, data, activePeriod) {
    var allItems = data.cheatSheet || [];
    if (!allItems.length) {
      container.appendChild(C.el("div", { class: "empty-state", text: "Henüz A4 kopya kağıdı maddesi eklenmedi." }));
      return;
    }

    var maxP = App.state.a4Priority || 3;
    var showSrc = Boolean(App.state.a4ShowSources);

    /* Araç çubuğu */
    var prioGroup = C.el(
      "div",
      { class: "segmented", role: "group", "aria-label": "Önem seviyesi filtresi" },
      [
        { p: 1, label: "Öncelik 1" },
        { p: 2, label: "Öncelik 1–2" },
        { p: 3, label: "Öncelik 1–2–3" }
      ].map(function (o) {
        return C.el("button", {
          type: "button",
          "aria-pressed": maxP === o.p ? "true" : "false",
          text: o.label,
          onclick: function () {
            App.state.a4Priority = o.p;
            App.render();
          }
        });
      })
    );

    var srcToggle = C.el("label", { class: "btn btn-sm", style: "gap:8px;" }, [
      C.el("input", {
        type: "checkbox",
        checked: showSrc,
        onchange: function (e) {
          App.state.a4ShowSources = e.target.checked;
          App.render();
        }
      }),
      "Kaynakları yazdır"
    ]);

    container.appendChild(
      C.el("div", { class: "a4-toolbar" }, [
        prioGroup,
        C.el("div", { style: "display:flex;gap:8px;align-items:center;flex-wrap:wrap;" }, [
          srcToggle,
          C.el("button", {
            type: "button",
            class: "btn btn-primary",
            text: "A4 Yazdır (Ön + Arka)",
            onclick: function () {
              window.print();
            }
          })
        ])
      ])
    );

    var filtered = allItems.filter(function (it) {
      return it.priority <= maxP && App.matchesPeriod(it.period, activePeriod);
    });

    var frontItems = filtered.filter(function (it) { return it.side === "front"; });
    var backItems = filtered.filter(function (it) { return it.side === "back"; });

    var desk = C.el("div", { class: "a4-desk" + (showSrc ? "" : " hide-a4-sources") });
    desk.appendChild(buildSheet("ÖN YÜZ — SAYFA 1/2 (ÖNCELİK 1 · KRİTİK)", frontItems, "front"));
    desk.appendChild(buildSheet("ARKA YÜZ — SAYFA 2/2 (ÖNCELİK 2–3)", backItems, "back"));
    container.appendChild(desk);

    /* Render sonrası A4 taşma ve doluluk kontrolü */
    window.requestAnimationFrame(function () {
      desk.querySelectorAll(".a4-page").forEach(function (page) {
        var wrap = page.parentElement;
        var warn = wrap && wrap.querySelector(".a4-overflow-warn");
        var fillEl = wrap && wrap.querySelector(".a4-fill-pct");
        var overflow = page.scrollHeight > page.clientHeight + 2 || page.scrollWidth > page.clientWidth + 2;
        if (warn) warn.hidden = !overflow;
        if (fillEl) {
          var cs = window.getComputedStyle(page);
          var padY = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
          var head = page.querySelector(".a4-page-head");
          var cols = page.querySelector(".a4-columns");
          var used = padY + (head ? head.offsetHeight + 5 : 0) + (cols ? cols.offsetHeight : 0);
          var pct = page.clientHeight ? Math.min(100, Math.round((used / page.clientHeight) * 100)) : 0;
          fillEl.textContent = "· %" + pct + " dolu";
        }
      });
    });
  };

  function buildSheet(title, items, side) {
    var warn = C.el("span", { class: "a4-overflow-warn", hidden: true, text: "TAŞMA VAR" });
    var fill = C.el("span", { class: "a4-fill-pct muted", text: "" });
    var label = C.el("div", { class: "a4-sheet-label" }, [
      C.el("span", {}, [
        (side === "front" ? "Ön Yüz (210×297 mm · 3 Sütun) " : "Arka Yüz (210×297 mm · 3 Sütun) "),
        fill
      ]),
      warn
    ]);

    var page = C.el("section", { class: "a4-page", "aria-label": title });
    page.appendChild(
      C.el("div", { class: "a4-page-head" }, [
        C.el("span", { text: "CSE309 · COMPUTER ARCHITECTURE" }),
        C.el("span", { text: title })
      ])
    );

    var cols = C.el("div", { class: "a4-columns" });
    if (!items.length) {
      cols.appendChild(C.el("p", { style: "color:#64748b;", text: "Seçili filtrede madde yok." }));
    } else {
      items.forEach(function (it) {
        var block = C.el("div", { class: "a4-item" }, [
          C.el("div", { class: "a4-item-cat", text: "[P" + it.priority + "] " + it.category })
        ]);
        if (it.type === "table" && it.table) {
          var tbl = C.el("table", { class: "a4-table" });
          if (it.table.head) {
            tbl.appendChild(
              C.el("thead", {}, [
                C.el(
                  "tr",
                  {},
                  it.table.head.map(function (h) { return C.el("th", { text: h }); })
                )
              ])
            );
          }
          var tb = C.el("tbody");
          (it.table.rows || []).forEach(function (row) {
            tb.appendChild(
              C.el(
                "tr",
                {},
                row.map(function (cell) { return renderRich("td", "", cell); })
              )
            );
          });
          tbl.appendChild(tb);
          block.appendChild(tbl);
        } else {
          block.appendChild(renderRich("div", "", it.content));
        }

        var srcs = App.normalizeSources(it.source);
        if (srcs.length) {
          block.appendChild(
            C.el("div", {
              class: "a4-source",
              text: srcs.map(function (s) { return s.file + " · " + s.location; }).join(" | ")
            })
          );
        }
        cols.appendChild(block);
      });
    }

    page.appendChild(cols);
    return C.el("div", { class: "a4-sheet-wrap" }, [label, page]);
  }
})();
