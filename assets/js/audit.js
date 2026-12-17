/* Family Learn to Read: picture audit (audit.html, ours only). Draws every page of the chosen books exactly as the book
   shows it (scene, family cut-outs placed by the cartoon service's spots, and the words panel), then asks the cartoon
   service's checker whether the picture shows what the words say. Needs our art draft key (localStorage "flr-art"). */
(function () {
  "use strict";
  var F = window.FLR, L = F.layers, api = F.config.api;
  var NAMES = { child: "Sam", adult: "Mum", pet: "Pip" };
  function words(t) { return t.replace(/\{(\w+)\}/g, function (_, r) { return NAMES[r] || r; }); }
  function el(tag, html) { var e = document.createElement(tag); if (html != null) e.innerHTML = html; return e; }
  var out = document.getElementById("out"), sum = document.getElementById("sum");
  window.FLR.auditResults = [];

  function checkBook(b, art) {
    var plan = L.plan(b), u = L.exampleUrl(api, b.id), box = el("section"), fails = 0;
    box.className = "bk"; box.appendChild(el("h2", F.esc(b.id + ": " + b.title))); out.appendChild(box);
    return b.pages.reduce(function (prev, p, i) {
      return prev.then(function () {
        var row = el("div"), c = el("canvas"), note = el("div", "Checking…"); row.className = "pg";
        c.width = 1280; c.height = 720; row.appendChild(c); row.appendChild(note); box.appendChild(row);
        return L.paint(c, u.scene(i + 1), plan[i], u.pose).then(function () {
          L.words(c, words(p.t), plan[i].side);
          return fetch(api + "/api/setcheck", { method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ draft: art.id, token: art.token, story: b.id, n: i + 1, words: words(p.t), image: c.toDataURL("image/jpeg", 0.85) }) });
        }).then(function (r) { return r.json(); }).then(function (j) {
          var ch = j.check || {}, miss = ch.missing || [], ok = ch.ok !== false && !miss.length;
          if (!ok) fails++;
          window.FLR.auditResults.push({ book: b.id, page: i + 1, ok: ok, missing: miss, error: j.error || null });
          note.innerHTML = "<b>Page " + (i + 1) + "</b> " + F.esc(words(p.t)) + "<br>" + (ok ? '<span class="ok">Matches the words</span>' :
            '<span class="bad">' + F.esc(j.error || miss.join("; ") || ch.why || "Doesn't match") + "</span>");
        }).catch(function (e) { fails++; note.innerHTML = '<span class="bad">' + F.esc(e.message) + "</span>"; window.FLR.auditResults.push({ book: b.id, page: i + 1, ok: false, error: e.message }); });
      });
    }, Promise.resolve()).then(function () { return fails; });
  }

  document.getElementById("go").addEventListener("click", function () {
    var art = null; try { art = JSON.parse(localStorage.getItem("flr-art")); } catch (e) {}
    if (!art || !art.id) { sum.textContent = "This browser doesn't have our art key."; return; }
    var want = document.getElementById("ids").value.trim().split(/[\s,]+/).filter(Boolean);
    var books = F.readers.filter(function (b) { return !want.length || want[0] === "all" || want.indexOf(b.id) >= 0; });
    out.innerHTML = ""; window.FLR.auditResults = []; sum.textContent = "Checking " + books.length + " books…";
    // A few books at a time, so the checker isn't flooded.
    var queue = books.slice(), bad = 0, done = 0;
    function next() { var b = queue.shift(); if (!b) return Promise.resolve(); return checkBook(b, art).then(function (n) { bad += n; done++; sum.textContent = done + " of " + books.length + " books checked, " + bad + " pages to look at"; return next(); }); }
    Promise.all([next(), next(), next()]).then(function () { sum.textContent = "Done: " + books.length + " books, " + bad + " pages to look at"; window.FLR.auditDone = true; });
  });
})();
