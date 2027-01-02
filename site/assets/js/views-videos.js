(function () {
  "use strict";
  const App = window.App;
  const el = App.components.el;
  const periods = { all: "Tümü", midterm: "Vize ve tekrar", final: "Final", extra: "Ek örnekler" };
  function includesGroup(w, period) {
    if (period === "all") return w.period !== "extra";
    return w.period === period;
  }

  // YouTube bağlantılarını mümkün olduğunca konu sınırlarından böl.
  function youtubeParts(groups, id) {
    const limit = 50;
    const parts = [];
    let part = [];
    for (const group of groups.filter(w => includesGroup(w, id))) {
      if (part.length && part.length + group.videos.length > limit) {
        parts.push(part);
        part = [];
      }
      for (const video of group.videos) {
        if (part.length === limit) {
          parts.push(part);
          part = [];
        }
        part.push(video);
      }
    }
    if (part.length) parts.push(part);
    return parts.map((videos, i) => ({
      videos,
      label: periods[id] + (parts.length > 1 ? " " + (i + 1) + "/" + parts.length : ""),
      ids: videos.map(v => v.id).join(",")
    }));
  }

  // YouTube API'sini yalnızca oynatma istendiğinde yükle.
  let playerReady;
  function followPlaylist(frame, onIndex, onEnded) {
    if (!playerReady) {
      playerReady = new Promise(resolve => {
        if (window.YT && window.YT.Player) return resolve();
        window.onYouTubeIframeAPIReady = resolve;
        document.head.append(el("script", { src: "https://www.youtube.com/iframe_api" }));
      });
    }
    playerReady.then(() => {
      if (!frame.isConnected) return;
      let lastVideoId;
      let lastTime = 0;
      let lastDuration = 0;
      let endedId;
      const sync = player => {
        if (!frame.isConnected || !player) return;
        const state = typeof player.getPlayerState === "function" ? player.getPlayerState() : -1;
        const index = typeof player.getPlaylistIndex === "function" ? player.getPlaylistIndex() : -1;
        const data = typeof player.getVideoData === "function" ? player.getVideoData() : null;
        const videoId = data && data.video_id;
        const time = typeof player.getCurrentTime === "function" ? player.getCurrentTime() : 0;
        const dur = typeof player.getDuration === "function" ? player.getDuration() : 0;
        if (videoId && lastVideoId && videoId !== lastVideoId) {
          if (lastDuration > 0 && lastTime >= lastDuration - 5 && endedId !== lastVideoId) {
            endedId = lastVideoId;
            onEnded(lastVideoId);
          }
          lastTime = 0;
          lastDuration = 0;
        }
        if (videoId) {
          lastVideoId = videoId;
          if (dur > 0) lastDuration = dur;
          if (time > lastTime) lastTime = time;
        }
        if (state === window.YT.PlayerState.ENDED) {
          const targetId = videoId || lastVideoId;
          if (targetId && endedId !== targetId) {
            endedId = targetId;
            onEnded(targetId);
          }
        } else if (state === window.YT.PlayerState.PLAYING && index >= 0) {
          onIndex(index);
        }
      };
      const player = new window.YT.Player(frame, {
        host: "https://www.youtube-nocookie.com",
        events: {
          onReady(event) { sync(event.target); },
          onStateChange(event) { sync(event.target); }
        }
      });
      const timer = setInterval(() => {
        if (!frame.isConnected) {
          clearInterval(timer);
          return;
        }
        sync(player);
      }, 1000);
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

    const groups = App.videoWeeks[course.code];
    const queues = {};
    for (const id of Object.keys(periods)) {
      queues[id] = groups.filter(w => includesGroup(w, id)).flatMap(w => w.videos);
    }

    function render(period) {
      App.store.set(key + ":period", period);
      const weeks = groups.filter(w => includesGroup(w, period));
      const queue = queues[period];
      const lists = (period === "all" ? ["midterm", "final"] : [period])
        .flatMap(id => youtubeParts(groups, id));
      const ids = queue.map(video => video.id).join(",");
      const filters = el("div", { class: "segmented video-filters", role: "group", "aria-label": "Video dönemi" },
        Object.entries(periods).map(([id, text]) => el("button", {
          text, "aria-pressed": String(period === id), onclick: () => render(id)
        })));
      const progress = el("progress", { max: queue.length, "aria-label": "İzlenen videolar" });
      const stats = el("span", { class: "mono", "aria-live": "polite" });
      const stage = el("div", { class: "video-stage" });
      const rows = new Map();
      const counts = new Map();
      let current;
      let lastUndo;

      function bulkControls(getVideos, label) {
        const notice = el("small", { role: "status" });
        const undo = el("button", { class: "btn btn-sm", text: "Geri al" });
        const feedback = el("div", { class: "video-line" });
        function apply(watched) {
          const changed = getVideos().filter(v => done.has(v.id) !== watched);
          if (!changed.length) {
            if (!feedback.contains(undo)) feedback.replaceChildren(notice);
            notice.textContent = "Değişiklik yok.";
            return;
          }
          if (lastUndo) lastUndo.replaceChildren();
          saveMarks(changed, watched);
          notice.textContent = changed.length + (watched ? " video işaretlendi." : " işaret kaldırıldı.");
          undo.onclick = () => {
            saveMarks(changed, !watched);
            feedback.replaceChildren(notice);
            notice.textContent = "İşlem geri alındı.";
          };
          feedback.replaceChildren(notice, undo);
          lastUndo = feedback;
        }
        return el("div", { class: "video-line video-bulk", role: "group", "aria-label": label }, [
          el("button", { class: "btn btn-sm", text: "İzlendi olarak işaretle", onclick: () => apply(true) }),
          el("button", { class: "btn btn-sm", text: "İşaretleri kaldır", onclick: () => apply(false) }),
          feedback
        ]);
      }

      const scopes = [
        { label: periods[period] + " · Tüm liste (" + queue.length + ")", videos: () => queue },
        { label: "Seçili video dahil buraya kadar", videos: () => queue.slice(0, queue.indexOf(current) + 1) }
      ];
      if (lists.length > 1) {
        for (const list of lists) {
          scopes.push({ label: "YouTube · " + list.label + " (" + list.videos.length + ")", videos: () => list.videos });
        }
      }
      const scope = el("select", { "aria-label": "İşaretlenecek videolar" },
        scopes.map(item => el("option", { text: item.label })));
      area.replaceChildren(
        el("div", { class: "video-line" }, [filters, stats]), progress,
        el("details", { class: "video-actions" }, [
          el("summary", { text: "Toplu işaretleme" }),
          scope,
          bulkControls(() => scopes[scope.selectedIndex].videos(), "Seçilen videolar"),
          el("p", { text: "Her konuyu kendi başlığından da topluca işaretleyebilirsin." })
        ]),
        el("p", { text: period === "extra"
          ? "Ek uygulamalar ve sunumdan farklı çözüm yolları. Bu bölüm sınav ilerlemeni etkilemez."
          : "Vize bölünmüş farklarla biter. Final 9. haftada en küçük karelerle başlar. Ardından 10. haftada kök bulmaya geçilir." }),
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

      function saveMarks(videos, watched) {
        for (const v of videos) {
          if (watched) done.add(v.id);
          else done.delete(v.id);
        }
        App.store.set(key, Array.from(done));
        update();
        refreshLinks();
      }

      function mark(v, watched) {
        if (lastUndo) lastUndo.replaceChildren();
        saveMarks([v], watched);
      }

      function refreshLinks() {
        stage.querySelectorAll(".video-line a").forEach((link, i) => {
          const { videos, ids } = lists[i];
          const position = videos.indexOf(current);
          const offset = position >= 0 ? position : Math.max(0, videos.findIndex(item => !done.has(item.id)));
          link.href = "https://www.youtube.com/watch_videos?video_ids=" + ids + "&index=" + offset;
        });
      }

      function select(v, play, activeFrame) {
        if (current) rows.get(current).removeAttribute("aria-current");
        current = v;
        const index = queue.indexOf(v);
        const row = rows.get(v);
        row.setAttribute("aria-current", "true");
        row.closest("details").open = true;
        App.store.set(key + ":current:" + period, v.id);
        const links = lists.map(({ videos, label }) => {
          const position = videos.indexOf(v);
          return el("a", {
            target: "_blank", rel: "noopener noreferrer",
            class: position >= 0 ? "btn btn-primary" : "btn",
            title: videos[0].title + " → " + videos[videos.length - 1].title,
            text: "YouTube · " + label + " (" + videos.length + ") ↗"
          });
        });
        const start = el("button", { class: "btn btn-primary", text: "▶ Listeyi oynat", onclick: () => select(v, true) });
        const next = queue[index + 1];
        const controls = el("div", { class: "video-line" }, [
          !local && !play && start, ...links,
          el("button", { class: "btn", text: "Önceki", disabled: !index, onclick: () => select(queue[index - 1], play) }),
          el("button", { class: "btn", text: "Sonraki", disabled: !next, onclick: () => select(next, play) }),
          el("button", { class: "btn", text: "İzledim ✓", onclick: () => {
            mark(v, true);
            const remaining = queue.slice(index + 1).find(item => !done.has(item.id)) || queue.find(item => !done.has(item.id));
            select(remaining || v, play && !!remaining);
          } })
        ]);
        const info = (index + 1) + " / " + queue.length + " · " + v.channel + " · " + duration(v.seconds);
        const cue = el("p", { class: "video-cue", text: v.cue || "" });
        cue.hidden = !v.cue;
        const time = v.cue?.match(/(\d+):(\d{2})/);
        if (time) {
          const seconds = Number(time[1]) * 60 + Number(time[2]);
          cue.append(" ", el("a", {
            href: "https://www.youtube.com/watch?v=" + v.id + "&t=" + seconds + "s",
            target: "_blank", rel: "noopener noreferrer",
            text: "YouTube’da " + time[0] + " itibarıyla aç ↗"
          }));
        }
        if (activeFrame) {
          // Oynatıcı sıradaki videoya geçtiğinde iframe'i yeniden yükleme.
          stage.querySelector("small").textContent = info;
          stage.querySelector("h2").textContent = activeFrame.title = v.title;
          stage.querySelector(".video-cue").replaceWith(cue);
          stage.querySelector(".video-line").replaceWith(controls);
          refreshLinks();
          return;
        }
        stage.replaceChildren(el("small", { text: info }), el("h2", { text: v.title }), cue, controls);
        refreshLinks();
        if (play && !local) {
          const origin = location.origin && location.origin !== "null" ? "&origin=" + encodeURIComponent(location.origin) : "";
          const frame = el("iframe", {
            src: "https://www.youtube-nocookie.com/embed/" + v.id + "?enablejsapi=1&autoplay=1&index=" + index + "&playlist=" + ids + origin,
            title: v.title, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
            referrerpolicy: "strict-origin-when-cross-origin"
          });
          stage.insertBefore(frame, controls);
          followPlaylist(frame, i => {
            if (queue[i] && queue[i] !== current) select(queue[i], true, frame);
          }, videoId => {
            const finished = queue.find(item => item.id === videoId) || current;
            if (finished) mark(finished, true);
          });
        }
      }

      for (const w of weeks) {
        const count = el("span", { class: "mono" });
        counts.set(w, count);
        const label = w.week ? periods[w.period] + " · " + w.week + ". hafta" : "Ek örnekler";
        const group = el("details", {}, [
          el("summary", {}, [count, label + " · " + w.title]),
          bulkControls(() => w.videos, w.title + " · " + w.videos.length + " video")
        ]);
        if (w.note) group.append(el("p", { text: w.note }));
        for (const source of w.sources || []) group.append(el("p", { class: "video-source", text: source }));
        for (const v of w.videos) {
          const check = el("input", { type: "checkbox", "aria-label": "İzledim · " + v.title,
            onchange: () => mark(v, check.checked) });
          const button = el("button", { onclick: () => {
            select(v, !local);
            stage.scrollIntoView({ block: "center" });
          } }, [v.title, el("small", { text: v.channel + " · " + duration(v.seconds) +
            (v.pages ? " · PDF s. " + v.pages : "") }),
            v.cue && el("small", { text: v.cue })]);
          const row = el("div", { class: "video-row" }, [check, button]);
          rows.set(v, row);
          group.append(row);
        }
        // Tekrar bağlantısı oynatma listesine ve sayaca ikinci kez girmez.
        if (w.review && queue.some(v => v.id === w.review.id)) {
          const { id, start, label, note } = w.review;
          group.append(el("p", {}, [el("a", {
            href: "https://www.youtube.com/watch?v=" + id + "&t=" + start + "s",
            target: "_blank", rel: "noopener noreferrer", text: label + " ↗"
          })]), el("p", { text: note }));
        }
        area.append(group);
      }
      if (period !== "midterm") {
        area.append(el("p", { text: "Video dilleri · EN İngilizce · ES İspanyolca · HI Hintçe · AR Arapça · UR Urduca · RU Rusça" }));
      }
      update();
      const saved = App.store.get(key + ":current:" + period);
      select(queue.find(v => v.id === saved && !done.has(v.id)) || queue.find(v => !done.has(v.id)) || queue[0], false);
    }

    render(App.store.get(key + ":period", course.defaultPeriod || "all"));
  };
})();
