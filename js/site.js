(function () {
  var S = window.SITE, D = window.DATA;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var all = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  };
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (S.showDraftMarks) document.body.classList.add("show-drafts");

  /* ---------- look: palette and heading font ---------- */
  var root = document.documentElement;
  var PALETTES = [
    ["teal", "Teal and rose", ["#1F6B63", "#A8506A", "#E3EEEB"]],
    ["navy", "Navy and rose", ["#2D3F73", "#A8506A", "#E9ECF4"]],
    ["plum", "Plum", ["#6B3F6E", "#8C6A3A", "#EFE8F0"]],
    ["rosewood", "Rosewood", ["#96475C", "#8A6A3B", "#F3EAEA"]]
  ];
  var HEADINGS = [["sans", "Modern sans (Manrope)"], ["serif", "Academic serif (system)"]];
  function stored(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function setLook(k, v, save) {
    root.setAttribute("data-" + k, v);
    if (save) { try { localStorage.setItem(k, v); } catch (e) {} }
  }
  setLook("palette", (S.showStylePicker && stored("palette")) || S.palette || "teal");
  setLook("headings", (S.showStylePicker && stored("headings")) || S.headings || "sans");
  if (S.showStylePicker) {
    var pk = document.createElement("div");
    pk.className = "picker";
    pk.innerHTML = '<div class="picker-panel" id="pickerPanel" hidden><h2>Colour</h2><div class="opts">' +
      PALETTES.map(function (p) {
        return '<button type="button" data-k="palette" data-v="' + p[0] + '"><span class="sw">' +
          p[2].map(function (c) { return '<b style="background:' + c + '"></b>'; }).join("") + "</span>" + p[1] + "</button>";
      }).join("") + '</div><h2>Headings</h2><div class="opts">' +
      HEADINGS.map(function (h) { return '<button type="button" data-k="headings" data-v="' + h[0] + '">' + h[1] + "</button>"; }).join("") +
      "</div><p>Draft tool. Put the winner in js/config.js, then switch this off there.</p></div>" +
      '<button class="picker-toggle" type="button" aria-expanded="false" aria-controls="pickerPanel"><i></i>Style</button>';
    document.body.appendChild(pk);
    var panel = pk.querySelector(".picker-panel"), tog = pk.querySelector(".picker-toggle");
    var mark = function () {
      all(".opts button", pk).forEach(function (b) {
        b.setAttribute("aria-pressed", root.getAttribute("data-" + b.getAttribute("data-k")) === b.getAttribute("data-v"));
      });
    };
    tog.addEventListener("click", function () { panel.hidden = !panel.hidden; tog.setAttribute("aria-expanded", !panel.hidden); });
    all(".opts button", pk).forEach(function (b) {
      b.addEventListener("click", function () { setLook(b.getAttribute("data-k"), b.getAttribute("data-v"), true); mark(); });
    });
    mark();
  }

  /* ---------- icons ---------- */
  var IC = {
    dna: '<path d="M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9s10 4 10 9M8.6 6.5h6.8M8.6 17.5h6.8M10 12h4"/>',
    cell: '<circle cx="12" cy="12" r="9"/><circle cx="10.5" cy="11" r="3"/><path d="M16 15.5h.01M15.5 8h.01M8 16.5h.01"/>',
    microscope: '<path d="M10 3h4v8h-4zM12 11v3M5 21h14M9 21a7 7 0 0 0 9.5-6.5M7 14h7"/>',
    gauge: '<path d="M3.5 17a8.5 8.5 0 1 1 17 0M12 17l4.5-6M3 20.5h18"/>',
    nano: '<circle cx="8" cy="9" r="3.2"/><circle cx="17" cy="7.5" r="2"/><circle cx="15" cy="16" r="4"/><path d="M5 18h.01"/>',
    chart: '<path d="M4 20V4M4 20h16M8.5 16v-4M12.5 16V8M16.5 16v-6"/>',
    degree: '<path d="M2.5 9 12 4l9.5 5-9.5 5zM6.5 11.5V16c2.5 2.5 8.5 2.5 11 0v-4.5M21.5 9v5"/>',
    lab: '<path d="M9 3h6M10 3v6.5L4.8 18.3A1.8 1.8 0 0 0 6.4 21h11.2a1.8 1.8 0 0 0 1.6-2.7L14 9.5V3M7.5 15h9"/>',
    work: '<path d="M3.5 8h17v11.5h-17zM9 8V4.5h6V8M3.5 13h17"/>',
    award: '<circle cx="12" cy="9" r="5.5"/><path d="m8.8 13.6-1.8 7.4 5-3 5 3-1.8-7.4"/>',
    talk: '<path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
    mail: '<path d="M3 5.5h18v13H3zM3.5 6l8.5 7 8.5-7"/>',
    link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><path d="M2.5 20c0-4 3-6.2 6.5-6.2s6.5 2.2 6.5 6.2"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16.5 13.9c3 0 5 2 5 5"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 5 3.2 8 7.5 9.5 4.3-1.5 7.5-4.5 7.5-9.5V6zM9 12l2.2 2.2L15.2 10"/>',
    send: '<path d="M21 3 3 10.5l7 3 3 7zM10 13.5 21 3"/>',
    building: '<path d="M4 21V6l8-3 8 3v15M2.5 21h19M9 9.5h.01M15 9.5h.01M9 13.5h.01M15 13.5h.01M10 21v-3.5h4V21"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[name] || "") + "</svg>";
  }
  all("[data-icon]").forEach(function (el) { el.innerHTML = icon(el.getAttribute("data-icon")); });

  /* ---------- small schematic drawings for projects ---------- */
  function pill(x, y, w, label, cls) {
    return '<rect class="n ' + (cls || "") + '" x="' + (x - w / 2) + '" y="' + (y - 15) + '" width="' + w + '" height="30" rx="15"/><text x="' + x + '" y="' + y + '">' + label + "</text>";
  }
  function ln(x1, y1, x2, y2, kind) {
    return '<line class="a ' + (kind === "stop" ? "b" : kind === "faint" ? "f" : "") + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" marker-end="url(#' + (kind === "stop" ? "vBar" : "vArr") + ')"/>';
  }
  var DEFS = '<defs><marker id="vArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1 9 5 1 9" fill="none"/></marker><marker id="vBar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M9 0V10"/></marker></defs>';
  var VIS = {
    liver:
      '<circle class="t" cx="55" cy="66" r="33"/><circle class="t" cx="160" cy="66" r="33"/><circle class="t" cx="265" cy="66" r="33"/>' +
      '<path class="scar" d="M138 54q22 10 44-2M136 68q24 12 48 0M142 82q18 8 36 0"/>' +
      '<path class="scar" d="M243 54q22 10 44-2M241 70q24 10 48 0"/><circle class="tum" cx="256" cy="60" r="8"/><circle class="tum" cx="276" cy="76" r="10"/><circle class="tum" cx="254" cy="82" r="5"/>' +
      ln(92, 66, 123, 66) + ln(197, 66, 228, 66) +
      '<text x="55" y="120">Healthy liver</text><text x="160" y="120">Fibrosis</text><text x="265" y="120">Liver cancer</text>' +
      '<text class="cap" x="160" y="152">Akt1 or Akt2 deleted in the liver at the start</text>',
    resist:
      pill(75, 34, 118, "Akt inhibitor", "alt") + pill(75, 112, 70, "Akt") + pill(245, 34, 86, "FOXM1", "hi") + pill(240, 112, 128, "Tumour survival") +
      ln(75, 50, 75, 95, "stop") + ln(112, 112, 174, 112, "faint") + ln(245, 50, 242, 95) +
      '<text class="cap" x="160" y="154">Blocked on one route, the tumour finds another</text>',
    axis:
      pill(62, 30, 96, "Dasatinib", "alt") + pill(258, 30, 104, "Verteporfin", "alt") + pill(62, 96, 64, "SRC", "hi") + pill(258, 96, 64, "YAP", "hi") +
      ln(62, 46, 62, 79, "stop") + ln(258, 46, 258, 79, "stop") + ln(96, 90, 224, 90) + ln(224, 102, 96, 102) +
      pill(160, 148, 130, "Drug resistance") + ln(80, 112, 118, 134) + ln(240, 112, 202, 134),
    variants: (function () {
      var s = '<text x="160" y="22">Variants across the PTEN gene</text>', hot = { 2: 1, 6: 1, 7: 1, 11: 1, 14: 1 };
      for (var i = 0; i < 17; i++) s += '<rect class="' + (hot[i] ? "sq on" : "sq") + '" x="' + (17 + i * 17) + '" y="36" width="13" height="22" rx="3"/>';
      return s + ln(160, 66, 160, 84) + pill(160, 102, 150, "8 prediction tools") + ln(160, 118, 160, 134) + pill(160, 152, 140, "Likely damaging", "hi");
    })(),
    enzyme: (function () {
      var s = '<circle class="t" cx="80" cy="74" r="30"/><text x="80" y="74">Particle</text>';
      for (var i = 0; i < 7; i++) { var a = i * 0.9; s += '<circle class="tum" cx="' + (80 + Math.cos(a) * 40).toFixed(1) + '" cy="' + (74 + Math.sin(a) * 40).toFixed(1) + '" r="5"/>'; }
      return s + ln(130, 74, 186, 74) + pill(245, 74, 104, "Biodiesel", "hi") +
        '<path class="a f" d="M245 92q-80 60-150 22" marker-end="url(#vArr)"/><text class="cap" x="172" y="152">enzyme recovered and reused</text>';
    })()
  };
  function vis(key) {
    return '<svg class="vis" viewBox="0 0 320 170" role="img" aria-label="Schematic of the project">' + DEFS + (VIS[key] || "") + "</svg>";
  }

  /* ---------- header and footer ---------- */
  var pages = [["index.html", "Home"], ["research.html", "Research"], ["publications.html", "Publications"], ["journey.html", "Journey"], ["cv.html", "CV"]];
  if (S.pages.teaching) pages.push(["teaching.html", "Teaching"]);
  if (S.pages.lab) pages.push(["lab.html", "Lab"]);
  pages.push(["contact.html", "Contact"]);
  var here = location.pathname.split("/").pop() || "index.html";
  var initials = S.name.split(" ").map(function (w) { return w[0]; }).join("");
  var header = $("#site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<div class="draft-banner">Draft preview. Highlighted text is placeholder copy to be replaced.</div>' +
      '<div class="wrap"><a class="site-name" href="index.html"><span class="mono">' + esc(initials) + "</span>" + esc(S.name) + "</a>" +
      '<nav class="site-nav" aria-label="Main">' +
      pages.map(function (p) {
        return '<a href="' + p[0] + '"' + (p[0] === here ? ' aria-current="page"' : "") + ">" + p[1] + "</a>";
      }).join("") +
      '</nav><button class="theme-btn" id="themeBtn" type="button" aria-label="Switch between light and dark">' +
      '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button></div>';
    $("#themeBtn").addEventListener("click", function () {
      var root = document.documentElement;
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }
  var footer = $("#site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="wrap"><div><a class="site-name" href="index.html"><span class="mono">' + esc(initials) + "</span>" + esc(S.name) + "</a>" +
      "<p>" + esc(S.role) + ", " + esc(S.institution) + "</p></div>" +
      '<nav aria-label="Footer">' + pages.map(function (p) { return '<a href="' + p[0] + '">' + p[1] + "</a>"; }).join("") + "</nav>" +
      '<p class="fine"><a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a><br>Updated " + esc(S.updated) + "</p></div>";
  }

  /* ---------- settings ---------- */
  all("[data-site]").forEach(function (el) { var v = S[el.getAttribute("data-site")]; if (v) el.textContent = v; });
  all("[data-email]").forEach(function (el) { el.href = "mailto:" + S.email; if (!el.textContent.trim()) el.textContent = S.email; });
  all("[data-href]").forEach(function (el) { var u = S.links[el.getAttribute("data-href")]; if (u) el.href = u; else el.hidden = true; });
  all("[data-photo]").forEach(function (el) { el.src = S.photo; });
  all("[data-cv]").forEach(function (el) {
    if (S.cvPdf) el.href = S.cvPdf;
    else { el.setAttribute("aria-disabled", "true"); el.removeAttribute("href"); el.textContent = "CV as PDF (to be added)"; }
  });
  all("[data-links]").forEach(function (ul) {
    var names = { uic: "UIC profile", linkedin: "LinkedIn", scholar: "Google Scholar", orcid: "ORCID" };
    ul.innerHTML = Object.keys(names).filter(function (k) { return S.links[k]; }).map(function (k) {
      return '<li><a href="' + esc(S.links[k]) + '" rel="noopener">' + names[k] + "</a></li>";
    }).join("");
  });
  all("[data-print]").forEach(function (el) { el.addEventListener("click", function () { window.print(); }); });

  /* ---------- lists ---------- */
  function pubItem(p) {
    var me = esc(p.authors).replace(/Ghazi M/g, "<b>Ghazi M</b>");
    var title = p.url ? '<a href="' + esc(p.url) + '" rel="noopener">' + esc(p.title) + "</a>" : esc(p.title);
    return '<li><span class="when">' + p.year + '</span><div><p class="what">' + title +
      (p.note ? '<span class="tag">' + esc(p.note) + "</span>" : "") + '</p><p class="where">' + me + " " + esc(p.venue) + ".</p></div></li>";
  }
  function row(r) {
    var d = r.draft ? " draft" : "";
    return '<li><span class="when' + d + '">' + esc(r.when) + '</span><div><p class="what' + d + '">' + esc(r.what) +
      '</p><p class="where' + d + '">' + esc(r.where) + (r.detail ? "<br>" + esc(r.detail) : "") + "</p></div></li>";
  }
  function li(items) { return items.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join(""); }
  function fill(sel, html) { all(sel).forEach(function (el) { el.innerHTML = html; }); }
  var byType = function (t) { return D.publications.filter(function (p) { return p.type === t; }); };

  fill("[data-list=pubs-all]", D.publications.map(pubItem).join(""));
  fill("[data-list=pubs-articles]", byType("article").map(pubItem).join(""));
  fill("[data-list=pubs-abstracts]", byType("abstract").map(pubItem).join(""));
  fill("[data-list=pubs-selected]", D.publications.slice(0, 2).map(pubItem).join(""));
  fill("[data-list=posters]", D.posters.map(row).join(""));
  fill("[data-list=talks]", D.talks.map(row).join(""));
  ["education", "employment", "internships", "awards"].forEach(function (k) { fill("[data-list=" + k + "]", D[k].map(row).join("")); });
  fill("[data-list=memberships]", li(D.memberships));
  fill("[data-list=languages]", li(D.languages));
  fill("[data-list=projects-brief]", D.projects.map(function (p) { return row({ when: p.when, what: p.title, where: p.area + ". " + p.status + "." }); }).join(""));

  fill("[data-list=skills]", D.skills.map(function (g) {
    return '<div class="method"><span class="method-icon">' + icon(g.icon) + "</span><h3>" + esc(g.group) + '</h3><ul class="ticks">' + li(g.items) + "</ul></div>";
  }).join(""));

  fill("[data-list=projects]", D.projects.map(function (p) {
    return '<article class="project"><div class="project-vis">' + vis(p.visual) + "</div>" +
      '<div class="project-body"><p class="project-meta"><span class="area">' + esc(p.area) + "</span><span>" + esc(p.status) + "</span><span>" + esc(p.when) + "</span></p>" +
      "<h3>" + esc(p.title) + "</h3><p>" + esc(p.text) + '</p><ul class="tags">' + li(p.tags) + "</ul></div></article>";
  }).join(""));

  var STAGES = ["Question", "Experiments", "Analysis", "Manuscript"];
  fill("[data-list=in-progress]", D.inProgress.map(function (w) {
    return '<article class="wip"><p class="project-meta"><span class="area">' + esc(w.status) + "</span></p><h3>" + esc(w.title) + "</h3>" +
      '<ol class="stages draft-stage" aria-label="Stage of the project">' + STAGES.map(function (s, i) {
        return '<li class="' + (i + 1 < w.stage ? "done" : i + 1 === w.stage ? "now" : "") + '"><span>' + s + "</span></li>";
      }).join("") + "</ol>" +
      '<dl class="wip-facts"><div><dt>Model</dt><dd>' + esc(w.model) + "</dd></div><div><dt>What I'm measuring</dt><dd><ul class=\"ticks\">" + li(w.measures) + "</ul></dd></div></dl></article>";
  }).join(""));
  fill("[data-list=in-progress-brief]", D.inProgress.map(function (w) { return row({ when: w.status, what: w.title, where: "In preparation" }); }).join(""));

  /* journey chapters */
  fill("[data-list=chapters]", D.chapters.map(function (ch, n) {
    var items = D.timeline.filter(function (t) { return t.chapter === ch.id; });
    return '<section class="chapter" id="ch-' + ch.id + '"><header class="chapter-head"><span class="chapter-no">' + (n + 1) + "</span><h2>" + esc(ch.place) +
      '</h2><p class="chapter-years">' + esc(ch.years) + "</p><p>" + esc(ch.text) + '</p></header><ol class="spine">' +
      items.map(function (t) {
        return '<li class="' + (t.mark ? "mark" : "") + '"><span class="spine-icon">' + icon(t.kind) + '</span><div class="spine-card"><p class="when">' + esc(t.when) +
          '</p><p class="what">' + esc(t.what) + '</p><p class="where">' + esc(t.where) + "</p></div></li>";
      }).join("") + "</ol></section>";
  }).join(""));
  fill("[data-list=award-cards]", D.awards.map(function (a) {
    return '<article class="card award"><span class="method-icon">' + icon("award") + '</span><p class="when">' + esc(a.when) + "</p><h3>" + esc(a.what) + "</h3><p>" + esc(a.where) + "</p></article>";
  }).join(""));

  /* logo strip */
  var strip = $("#logoTrack");
  if (strip) {
    var tiles = S.logos.map(function (l) {
      return l.file
        ? '<a class="logo-item" href="' + esc(l.url) + '" rel="noopener" target="_blank" style="--h:' + (l.h || 44) + 'px"><img src="assets/logos/' + esc(l.file) + '" alt="' + esc(l.name) + '"></a>'
        : '<a class="logo-item is-text" href="' + esc(l.url) + '" rel="noopener" target="_blank">' + esc(l.name) + "</a>";
    }).join("");
    strip.innerHTML = tiles + (calm ? "" : tiles.replace(/<a /g, '<a tabindex="-1" aria-hidden="true" '));
  }

  /* numbers */
  var counts = { pubs: D.publications.length, articles: byType("article").length, abstracts: byType("abstract").length, posters: D.posters.length, talks: D.talks.filter(function (t) { return !t.draft; }).length, citations: S.citations };
  all("[data-count]").forEach(function (el) {
    var target = counts[el.getAttribute("data-count")] || 0;
    el.textContent = target;
    if (!target && el.classList.contains("n")) el.hidden = true;
    if (calm || !("IntersectionObserver" in window) || !el.hasAttribute("data-up")) return;
    el.textContent = "0";
    new IntersectionObserver(function (en, ob) {
      if (!en[0].isIntersecting) return;
      ob.disconnect();
      var t0 = null;
      (function tick(t) {
        if (!t0) t0 = t;
        var k = Math.min(1, (t - t0) / 900);
        el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(tick);
      })(performance.now());
    }, { threshold: 0.6 }).observe(el);
  });

  /* ---------- typed "currently" line ---------- */
  var typeEl = $("#typeLine");
  if (typeEl && S.currently && S.currently.length) {
    typeEl.textContent = S.currently[0];
    if (!calm && S.currently.length > 1) {
      var pi = 0, ci = S.currently[0].length, del = true;
      var tick = function () {
        var wait = 45;
        if (del) { ci--; if (ci === 0) { del = false; pi = (pi + 1) % S.currently.length; wait = 350; } else wait = 22; }
        else { ci++; if (ci === S.currently[pi].length) { del = true; wait = 2600; } }
        typeEl.textContent = S.currently[pi].slice(0, ci);
        setTimeout(tick, wait);
      };
      setTimeout(tick, 2600);
    }
  }

  /* ---------- switches and tabs ---------- */
  all(".switch, .tabs").forEach(function (group) {
    var btns = all("button", group);
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        btns.forEach(function (b) {
          var on = b === btn;
          b.setAttribute(b.hasAttribute("aria-selected") ? "aria-selected" : "aria-pressed", on);
          var panel = document.getElementById(b.getAttribute("data-show"));
          if (panel) panel.hidden = !on;
        });
      });
    });
  });

  /* ---------- contact form: opens the visitor's email app ---------- */
  var send = $("#sendBtn");
  if (send) send.addEventListener("click", function () {
    var name = $("#fName").value.trim(), subj = $("#fSubject").value.trim(), msg = $("#fMsg").value.trim();
    location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent(subj || "Hello from your website") +
      "&body=" + encodeURIComponent(msg + (name ? "\n\n" + name : ""));
  });

  /* ---------- gentle reveal on scroll ---------- */
  if (!calm && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    all(".section > .wrap, .project, .wip, .chapter, .method, .cards > .card").forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }

  /* ---------- pathway ---------- */
  var NOTES = {
    start: ["The PI3K/Akt pathway", "This is the chain of signals my thesis is about. Select a step to see what it does and where my work touches it."],
    receptor: ["Growth factor receptor", "Growth signals from outside the cell arrive at receptors on its surface. This is where the pathway starts."],
    pi3k: ["PI3K", "An enzyme that passes the signal on by producing a lipid messenger, PIP3, at the cell membrane."],
    pten: ["PTEN", "A tumour suppressor that removes PIP3 and so switches the signal off. It is frequently lost in cancer. My master's research predicted which variants of this gene are likely to be damaging."],
    pip3: ["PIP3", "A lipid signal at the membrane. It recruits Akt and allows it to be switched on."],
    akt1: ["Akt1", "One of three closely related Akt isoforms. In my thesis I delete Akt1 specifically in the liver to see what it contributes to fibrosis and liver cancer."],
    akt2: ["Akt2", "The most abundant Akt isoform in liver cells, and central to how they handle glucose and fat. I delete it in the liver and compare the result with Akt1."],
    mtorc1: ["mTORC1", "Switched on downstream of Akt. It drives protein synthesis and cell growth."],
    foxo: ["FOXO", "Transcription factors that Akt holds back. Left free, they slow growth and can trigger cell death."],
    metab: ["Glucose use", "Akt raises glucose uptake and use, which supplies fuel that tumours depend on. Metabolic change is one of the things I measure."]
  };
  var note = $("#pathway-note");
  if (note) {
    var nodes = all(".node");
    var show = function (key) {
      var n = NOTES[key] || NOTES.start;
      note.innerHTML = "<strong>" + n[0] + "</strong>" + n[1];
      nodes.forEach(function (g) { g.classList.toggle("is-on", g.getAttribute("data-node") === key); });
    };
    nodes.forEach(function (g) {
      var key = g.getAttribute("data-node");
      ["mouseenter", "focus", "click"].forEach(function (ev) { g.addEventListener(ev, function () { show(key); }); });
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(key); } });
    });
    show("start");
  }
})();
