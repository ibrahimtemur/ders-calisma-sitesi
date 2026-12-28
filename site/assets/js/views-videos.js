(function () {
  "use strict";
  const App = window.App;
  const el = App.components.el;
  const periods = { all: "Vize + Final", midterm: "Vize", final: "Final" };
  const periodOf = week => week < 8 ? "midterm" : "final";

  // YouTube API'sini yalnızca oynatma istendiğinde yükle.
  let playerReady;
  function followPlaylist(frame, onIndex) {
    if (!playerReady) {
      playerReady = new Promise(resolve => {
        if (window.YT && window.YT.Player) return resolve();
        window.onYouTubeIframeAPIReady = resolve;
        document.head.append(el("script", { src: "https://www.youtube.com/iframe_api" }));
      });
    }
    playerReady.then(() => {
      if (!frame.isConnected) return;
      new window.YT.Player(frame, { events: {
        onStateChange(event) {
          if (frame.isConnected && event.data === window.YT.PlayerState.PLAYING) {
            onIndex(event.target.getPlaylistIndex());
          }
        }
      } });
    });
  }

  function duration(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor(seconds / 60) % 60;
    return (hours ? hours + " sa " : "") + minutes + " dk";
  }

  App.renderVideos = function (root, course) {
    const key = "videos:" + course.code;
    const done = new Set(App.store.get(key, []));
    const local = location.protocol === "file:";
    const area = el("section", { class: "video-plan", "aria-label": "Çalışma videoları" });
    root.append(area);

    function render(period) {
      App.store.set(key + ":period", period);
      const weeks = App.videoWeeks[course.code].filter(w => period === "all" || periodOf(w.week) === period);
      const queue = weeks.flatMap(w => w.videos);
      const ids = queue.map(video => video.id).join(",");
      const filters = el("div", { class: "segmented", role: "group", "aria-label": "Video dönemi" },
        Object.entries(periods).map(([id, text]) => el("button", {
          text, "aria-pressed": String(period === id), onclick: () => render(id)
        })));
      const progress = el("progress", { max: queue.length, "aria-label": "İzlenen videolar" });
      const stats = el("span", { class: "mono", "aria-live": "polite" });
      const stage = el("div", { class: "video-stage" });
      const rows = new Map();
      const counts = new Map();
      let current;
      area.replaceChildren(
        el("div", { class: "video-line" }, [filters, stats]), progress,
        el("p", { text: "Vize 1–7. haftaları, final 9–14. haftaları gösterir. Ders planında finalin önceki haftaları kapsayıp kapsamadığı belirtilmiyor." }),
        stage,
        el("p", { text: "İzlediklerini kutucuklarla işaretle. İlerlemen bu tarayıcıda saklanır. Videolar internet gerektirir." })
      );

      function update() {
        const left = queue.filter(v => !done.has(v.id));
        progress.value = queue.length - left.length;
        stats.textContent = progress.value + " / " + queue.length + " izlendi · " +
          (left.length ? duration(left.reduce((sum, v) => sum + v.seconds, 0)) + " kaldı" : "Tamamlandı");
        for (const w of weeks) {
          counts.get(w).textContent = w.videos.filter(v => done.has(v.id)).length + "/" + w.videos.length;
        }
        for (const [v, row] of rows) row.querySelector("input").checked = done.has(v.id);
      }

      function mark(v, watched) {
        if (watched) done.add(v.id);
        else done.delete(v.id);
        App.store.set(key, Array.from(done));
        update();
      }

      function select(v, play, activeFrame) {
        if (current) rows.get(current).removeAttribute("aria-current");
        current = v;
        const index = queue.indexOf(v);
        const row = rows.get(v);
        row.setAttribute("aria-current", "true");
        row.closest("details").open = true;
        App.store.set(key + ":current:" + period, v.id);
        const link = el("a", {
          href: "https://www.youtube.com/watch_videos?video_ids=" + ids + "&index=" + index,
          target: "_blank", rel: "noopener noreferrer",
          class: local ? "btn btn-primary" : "btn", text: "YouTube’da listeyi aç ↗"
        });
        const start = el("button", { class: "btn btn-primary", text: "▶ Listeyi oynat", onclick: () => select(v, true) });
        const next = queue[index + 1];
        const controls = el("div", { class: "video-line" }, [
          !local && !play && start, link,
          el("button", { class: "btn", text: "Önceki", disabled: !index, onclick: () => select(queue[index - 1], play) }),
          el("button", { class: "btn", text: "Sonraki", disabled: !next, onclick: () => select(next, play) }),
          el("button", { class: "btn", text: "İzledim ✓", onclick: () => {
            mark(v, true);
            const remaining = queue.slice(index + 1).find(item => !done.has(item.id)) || queue.find(item => !done.has(item.id));
            select(remaining || v, play && !!remaining);
          } })
        ]);
        const info = (index + 1) + " / " + queue.length + " · " + v.channel + " · " + duration(v.seconds);
        if (activeFrame) {
          // Oynatıcı sıradaki videoya geçtiğinde iframe'i yeniden yükleme.
          stage.querySelector("small").textContent = info;
          stage.querySelector("h2").textContent = activeFrame.title = v.title;
          stage.querySelector(".video-line").replaceWith(controls);
          return;
        }
        stage.replaceChildren(el("small", { text: info }), el("h2", { text: v.title }), controls);
        if (play && !local) {
          const frame = el("iframe", {
            src: "https://www.youtube-nocookie.com/embed/" + v.id + "?enablejsapi=1&autoplay=1&index=" + index + "&playlist=" + ids,
            title: v.title, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
            referrerpolicy: "strict-origin-when-cross-origin"
          });
          stage.insertBefore(frame, controls);
          followPlaylist(frame, i => {
            if (queue[i] && queue[i] !== current) select(queue[i], true, frame);
          });
        }
      }

      for (const w of weeks) {
        const count = el("span", { class: "mono" });
        counts.set(w, count);
        const group = el("details", {}, [
          el("summary", {}, [periods[periodOf(w.week)] + " · " + w.week + ". hafta · " + w.title, count])
        ]);
        if (w.week === 5) group.append(el("p", {
          text: "Ölçekleme ve pivotlama üçüncü videoda. Scaled Row Pivoting adımlarının tamamı başlıktan doğrulanamıyor."
        }));
        if (w.week === 14) group.append(el("p", {
          text: "Destek videoları · Simetrik olmayan matrislerin sayısal çözümünü doğrudan ele alan Türkçe bir ders doğrulanamadı."
        }));
        for (const v of w.videos) {
          const check = el("input", { type: "checkbox", "aria-label": "İzledim · " + v.title,
            onchange: () => mark(v, check.checked) });
          const button = el("button", { onclick: () => {
            select(v, !local);
            stage.scrollIntoView({ block: "center" });
          } }, [v.title, el("small", { text: v.channel + " · " + duration(v.seconds) })]);
          const row = el("div", { class: "video-row" }, [check, button]);
          rows.set(v, row);
          group.append(row);
        }
        area.append(group);
      }
      area.append(el("p", { text: "Haftalık plan · 1-CSE317-Syllabus_2026.pdf, Sayfa 4 · 8. hafta vize, 15. hafta genel tekrar." }));
      update();
      const saved = App.store.get(key + ":current:" + period);
      select(queue.find(v => v.id === saved && !done.has(v.id)) || queue.find(v => !done.has(v.id)) || queue[0], false);
    }

    render(App.store.get(key + ":period", "all"));
  };
})();
