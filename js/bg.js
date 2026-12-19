/* ------------------------------------------------------------------
   Living background: a field of drifting cells.
   - Cells drift slowly and link up when they come close (signalling).
   - Cells near the pointer light up and link to it, but are not pulled.
   - Click or tap empty space and the nearest cell divides.
   Respects "reduce motion": draws one still frame and stops.
------------------------------------------------------------------ */
(function () {
  var canvas = document.createElement("canvas");
  canvas.id = "cellfield";
  canvas.setAttribute("aria-hidden", "true");
  document.body.insertBefore(canvas, document.body.firstChild);
  var ctx = canvas.getContext("2d");
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var W = 0, H = 0, dpr = 1, cells = [], cap = 0;
  var mouse = { x: -999, y: -999 };
  var rgb = "188,59,104", rgb2 = "168,97,28", frame = 0;

  function hexToRgb(h) {
    h = h.trim().replace("#", "");
    if (h.length === 3) h = h.replace(/(.)/g, "$1$1");
    var n = parseInt(h, 16);
    return isNaN(n) ? null : [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(",");
  }
  function readColours() {
    var cs = getComputedStyle(document.documentElement);
    rgb = hexToRgb(cs.getPropertyValue("--rose")) || rgb;
    rgb2 = hexToRgb(cs.getPropertyValue("--amber")) || rgb2;
  }
  function makeCell(x, y, r) {
    var a = Math.random() * Math.PI * 2, sp = 0.078 + Math.random() * 0.13;
    return {
      x: x, y: y, r: r || 7 + Math.random() * 11,
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, cruise: sp,
      nx: (Math.random() - 0.5) * 0.5, ny: (Math.random() - 0.5) * 0.5,
      ph: Math.random() * 6.28, born: 1, alt: Math.random() < 0.18
    };
  }
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cap = Math.max(14, Math.min(64, Math.round(W * H / 26000)));
    while (cells.length < cap) cells.push(makeCell(Math.random() * W, Math.random() * H));
    if (cells.length > cap + 12) cells.length = cap + 12;
    if (still) draw();
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    var i, j, c, d, dx, dy;
    // links between neighbouring cells
    for (i = 0; i < cells.length; i++) {
      for (j = i + 1; j < cells.length; j++) {
        dx = cells[i].x - cells[j].x; dy = cells[i].y - cells[j].y;
        d = Math.sqrt(dx * dx + dy * dy);
        if (d < 130) {
          ctx.strokeStyle = "rgba(" + rgb + "," + (0.13 * (1 - d / 130)) + ")";
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(cells[i].x, cells[i].y); ctx.lineTo(cells[j].x, cells[j].y); ctx.stroke();
        }
      }
    }
    for (i = 0; i < cells.length; i++) {
      c = cells[i];
      var col = c.alt ? rgb2 : rgb;
      var r = c.r * c.born * (1 + 0.04 * Math.sin(c.ph));
      dx = c.x - mouse.x; dy = c.y - mouse.y; d = Math.sqrt(dx * dx + dy * dy);
      var near = d < 170 ? 1 - d / 170 : 0;
      if (near) {
        ctx.strokeStyle = "rgba(" + col + "," + (0.35 * near) + ")";
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, 6.2832);
      ctx.fillStyle = "rgba(" + col + "," + (0.05 + 0.08 * near) + ")"; ctx.fill();
      ctx.strokeStyle = "rgba(" + col + "," + (0.2 + 0.3 * near) + ")"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.beginPath(); ctx.arc(c.x + c.nx * r, c.y + c.ny * r, r * 0.32, 0, 6.2832);
      ctx.fillStyle = "rgba(" + col + "," + (0.2 + 0.25 * near) + ")"; ctx.fill();
    }
  }
  var last = 0;
  function step(now) {
    // Move by elapsed time, so speed is the same on 60 Hz and 120 Hz screens.
    var k = last ? Math.min((now - last) / 16.67, 3) : 1;
    last = now;
    if (++frame % 90 === 0) readColours();
    for (var i = 0; i < cells.length; i++) {
      var c = cells[i];
      // After a division the two cells push apart, then ease back to cruising speed.
      var sp = Math.sqrt(c.vx * c.vx + c.vy * c.vy);
      if (sp > c.cruise) { var f = Math.pow(0.985, k); c.vx *= f; c.vy *= f; }
      c.x += c.vx * k; c.y += c.vy * k; c.ph += 0.02 * k;
      if (c.born < 1) c.born = Math.min(1, c.born + 0.03 * k);
      if (c.x < -30) c.x = W + 30; if (c.x > W + 30) c.x = -30;
      if (c.y < -30) c.y = H + 30; if (c.y > H + 30) c.y = -30;
    }
    draw();
    if (!document.hidden) requestAnimationFrame(step);
  }
  function divide(x, y) {
    var best = null, bd = 90;
    cells.forEach(function (c) {
      var d = Math.hypot(c.x - x, c.y - y);
      if (d < bd) { bd = d; best = c; }
    });
    if (!best) return;
    if (cells.length >= cap + 12) cells.shift();
    var a = Math.random() * 6.28, r = Math.max(6, best.r * 0.8);
    best.r = r; best.born = 0.6;
    var kid = makeCell(best.x + Math.cos(a) * r, best.y + Math.sin(a) * r, r);
    kid.born = 0.6; kid.alt = best.alt;
    kid.vx = Math.cos(a) * 0.5; kid.vy = Math.sin(a) * 0.5;
    best.vx = -kid.vx; best.vy = -kid.vy;
    cells.push(kid);
    if (still) draw();
  }

  readColours(); resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; if (still) draw(); });
  window.addEventListener("pointerleave", function () { mouse.x = mouse.y = -999; });
  window.addEventListener("click", function (e) {
    if (e.target.closest("a, button, input, textarea, [role=button], [role=tab]")) return;
    divide(e.clientX, e.clientY);
  });
  document.addEventListener("visibilitychange", function () { if (!document.hidden && !still) { last = 0; requestAnimationFrame(step); } });
  new MutationObserver(function () { readColours(); if (still) draw(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-palette"] });
  if (!still) requestAnimationFrame(step);
})();
