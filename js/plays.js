/* Play counter (api/stats.js): tells our server when a game starts, then "still playing" every minute while the
   game page is open, and how long it was played when the page closes. The Stats page (stats.html) shows the counts,
   and friends see which game you're in (js/friends.js). Signed out, the play still counts, without a name.
   L_countPlay(v, b) is called by play.html and launch.html. A reload of the same game in the same tab doesn't count again. */
(function () {
  if (window.L_countPlay) return;
  const send = (body, keep) => fetch("/api/stats", {method: "POST", credentials: "same-origin", keepalive: !!keep,
    headers: {"Content-Type": "application/json"}, body: JSON.stringify(body)}).then(r => r.ok ? r.json() : null).catch(() => null);
  window.L_countPlay = function (v, b) {
    try { window.EAG_PLAYING = {id: String(v.id), name: v.name}; document.dispatchEvent(new CustomEvent("eag-playing")); } catch (e) {}
    if (!b || !b.gid) return;
    const seen = "coalplay." + b.gid;
    let id = null; try { id = +sessionStorage.getItem(seen) || null; } catch (e) {}
    const t0 = Date.now();
    const start = id ? Promise.resolve(id) : send({acao: "inicio", jogo: b.gid}).then(d => {
      id = d && d.id; try { if (id) sessionStorage.setItem(seen, String(id)); } catch (e) {} return id;
    });
    start.then(pid => {
      if (!pid) return;
      if (id) send({acao: "vivo", id: pid});
      setInterval(() => { if (!document.hidden) send({acao: "vivo", id: pid}); }, 60000);
      addEventListener("pagehide", () => { try { sessionStorage.removeItem(seen); } catch (e) {} send({acao: "fim", id: pid, segundos: Math.round((Date.now() - t0) / 1000)}, true); });
    });
  };
})();
