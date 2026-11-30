/* Figures for d-bruna.github.io. Plain SVG, no dependencies.
   Real data: Fig 2 (DML coverage, read from Fig. 1 of the paper), Fig 3 (IPO sample), Fig 4 (qcml results).
   Fig 1 is illustrative and says so in its caption. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(p, t, a) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; }
  function tx(p, x, y, s, cls, anchor) { var e = el(p, "text", { x: x, y: y, "text-anchor": anchor || "start" }); if (cls) e.setAttribute("class", cls); e.textContent = s; return e; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function path(pts) { return "M" + pts.map(function (q) { return q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(" L"); }
  function line(p, x1, y1, x2, y2, cls, extra) { var a = { x1: x1, y1: y1, x2: x2, y2: y2, "class": cls || "grid" }; for (var k in extra) a[k] = extra[k]; return el(p, "line", a); }
  var seed = 1;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  function gauss() { var u = 0; for (var i = 0; i < 6; i++) u += rnd(); return u - 3; }

  /* reveal figures when they scroll into view */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: .25 }) : null;
  function watch(fig) { if (io && !reduce) io.observe(fig); else fig.classList.add("in"); }
  function svgOf(id) { var f = document.getElementById(id); return f ? { fig: f, svg: f.querySelector("svg") } : null; }

  /* ---------- Fig 1 · simulated ROI (illustrative) ---------- */
  (function () {
    var f = svgOf("fig-roi"); if (!f) return; var g = f.svg;
    seed = 33; var B = 36, x0 = 40, w = 16, base = 250, zero = 12, c = new Array(B).fill(0), pos = 0, N = 4000;
    for (var i = 0; i < N; i++) { var d = .55 + gauss() * .65 + (rnd() < .12 ? gauss() * .9 : 0); var b = clamp(Math.floor((d + 1.5) / 4.5 * B), 0, B - 1); c[b]++; if (b >= zero) pos++; }
    var mx = Math.max.apply(null, c);
    line(g, 30, base, 620, base, "axis");
    c.forEach(function (n, j) { var h = n / mx * 190; el(g, "rect", { x: x0 + j * w, y: base - h, width: w - 2, height: h, "class": "bar-in", fill: j < zero ? "var(--mute)" : "var(--accent)", opacity: j < zero ? .55 : .9, style: "transition-delay:" + (j * 14) + "ms" }); });
    line(g, x0 + zero * w - 1, 40, x0 + zero * w - 1, base, "axis", { "stroke-dasharray": "3 3" });
    tx(g, x0, 274, "loss"); tx(g, x0 + zero * w - 1, 274, "ROI = 0", null, "middle"); tx(g, x0 + B * w - 2, 274, "gain", null, "end");
    tx(g, 620, 36, "4,000 draws", "big", "end"); tx(g, 620, 56, "share with ROI > 0: " + (pos / N).toFixed(2), null, "end");
    watch(f.fig);
  })();

  /* ---------- Fig 2 · DML coverage (real) ---------- */
  (function () {
    var f = svgOf("fig-dml"); if (!f) return; var g = f.svg;
    var T = ["5", "2", "1", "0.5", "0.2", "0.1", "0.05", "0.01"];
    var D = {
      300: { L: [7, 3, 2, 3, 27, 65, 87, 93], R: [7, 6, 11, 17, 50, 74, 88, 93] },
      500: { L: [78, 67, 45, 27, 24, 56, 86, 95], R: [73, 45, 41, 44, 56, 83, 89, 95] },
      1000: { L: [89, 92, 88, 79, 49, 35, 66, 92], R: [87, 85, 78, 66, 60, 69, 85, 92] }
    };
    var X = function (i) { return 70 + i * 74; }, Y = function (v) { return 290 - v * 2.4; };
    [0, 25, 50, 75, 100].forEach(function (v) { line(g, 60, Y(v), 600, Y(v), "grid"); tx(g, 52, Y(v) + 4, v + "%", null, "end"); });
    line(g, 60, Y(95), 600, Y(95), "axis", { "stroke-dasharray": "4 4" }); tx(g, 600, Y(95) - 6, "nominal 95%", "ink", "end");
    T.forEach(function (t, i) { tx(g, X(i), 312, t, null, "middle"); }); tx(g, 600, 332, "signal strength τ, weaker →", null, "end");
    line(g, X(5), 40, X(5), 290, "grid", { "stroke-dasharray": "2 4" });
    var gap = el(g, "path", { fill: "var(--accent)", opacity: .1 });
    var lr = el(g, "path", { fill: "none", stroke: "var(--ink)", "stroke-width": 2.2 });
    var ll = el(g, "path", { fill: "none", stroke: "var(--accent)", "stroke-width": 2.2, "stroke-dasharray": "7 4" });
    var pr = [], pl = [];
    for (var i = 0; i < 8; i++) { pr.push(el(g, "circle", { r: 3.5, fill: "var(--ink)" })); pl.push(el(g, "rect", { width: 7, height: 7, fill: "var(--accent)" })); }
    var vr = tx(g, 0, 0, "", "ink"), vl = tx(g, 0, 0, "", "acc"), gl = tx(g, 0, 0, "", "acc", "end");
    el(g, "line", { x1: 70, x2: 92, y1: 22, y2: 22, stroke: "var(--ink)", "stroke-width": 2.2 }); tx(g, 98, 26, "DML-Ridge", "ink");
    el(g, "line", { x1: 200, x2: 222, y1: 22, y2: 22, stroke: "var(--accent)", "stroke-width": 2.2, "stroke-dasharray": "7 4" }); tx(g, 228, 26, "DML-Lasso", "acc");
    var cur = { R: D[1000].R.slice(), L: D[1000].L.slice() }, raf = 0;
    function render(R, L) {
      var a = R.map(function (v, i) { return [X(i), Y(v)]; }), b = L.map(function (v, i) { return [X(i), Y(v)]; });
      lr.setAttribute("d", path(a)); ll.setAttribute("d", path(b));
      gap.setAttribute("d", path(a) + " L" + b.slice().reverse().map(function (q) { return q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(" L") + " Z");
      a.forEach(function (q, i) { pr[i].setAttribute("cx", q[0]); pr[i].setAttribute("cy", q[1]); });
      b.forEach(function (q, i) { pl[i].setAttribute("x", q[0] - 3.5); pl[i].setAttribute("y", q[1] - 3.5); });
      var x = X(5) + 10;
      vr.setAttribute("x", x); vr.setAttribute("y", Y(R[5]) - 8); vr.textContent = "ridge " + Math.round(R[5]) + "%";
      vl.setAttribute("x", x); vl.setAttribute("y", Y(L[5]) + 18); vl.textContent = "lasso " + Math.round(L[5]) + "%";
      gl.setAttribute("x", X(5) - 10); gl.setAttribute("y", (Y(R[5]) + Y(L[5])) / 2 + 4); gl.textContent = "gap " + Math.round(R[5] - L[5]) + " pts";
    }
    function go(n) {
      var from = { R: cur.R.slice(), L: cur.L.slice() }, to = D[n], t0 = null; cancelAnimationFrame(raf);
      function step(t) {
        if (t0 === null) t0 = t; var k = reduce ? 1 : clamp((t - t0) / 450, 0, 1), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        cur.R = from.R.map(function (v, i) { return v + (to.R[i] - v) * e; }); cur.L = from.L.map(function (v, i) { return v + (to.L[i] - v) * e; });
        render(cur.R, cur.L); if (k < 1) raf = requestAnimationFrame(step);
      }
      raf = requestAnimationFrame(step);
    }
    var btns = Array.prototype.slice.call(f.fig.querySelectorAll("button[data-n]"));
    btns.forEach(function (b) { b.addEventListener("click", function () { btns.forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); }); go(+b.dataset.n); }); });
    render(cur.R, cur.L);
  })();

  /* ---------- Fig 3 · IPO sample (real, from assets/data/ipo.json) ---------- */
  (function () {
    var f = svgOf("fig-ipo"); if (!f) return; var g = f.svg;
    var X = function (v) { return 70 + (clamp(v, -30, 120) + 30) / 150 * 540; }, Y = function (v) { return 320 - (clamp(v, -100, 300) + 100) / 400 * 290; };
    [-100, 0, 100, 200, 300].forEach(function (v) { line(g, 60, Y(v), 620, Y(v), v === 0 ? "axis" : "grid"); tx(g, 52, Y(v) + 4, (v > 0 ? "+" : "") + v + "%", null, "end"); });
    line(g, X(0), 24, X(0), 320, "axis", { "stroke-dasharray": "3 3" });
    [-30, 0, 30, 60, 90, 120].forEach(function (v) { tx(g, X(v), 340, (v > 0 ? "+" : "") + v + "%", null, "middle"); });
    tx(g, 620, 366, "day-one excess return →", null, "end"); tx(g, 66, 18, "one-year excess return ↑");
    var dots = el(g, "g", {}); el(g, "rect", { x: 400, y: 252, width: 220, height: 52, fill: "var(--card)", opacity: .94 }); var s1 = tx(g, 614, 276, "", "big", "end"), s1b = tx(g, 614, 294, "", null, "end");
    fetch("assets/data/ipo.json").then(function (r) { return r.json(); }).then(function (d) {
      d.forEach(function (q) { el(dots, "circle", { cx: X(q[0]).toFixed(1), cy: Y(q[1]).toFixed(1), r: 2.6, fill: q[1] > 0 ? "var(--accent)" : "var(--mute)", opacity: .6 }); });
      var d1 = d.filter(function (q) { return q[0] > 0; }).length / d.length, y1 = d.filter(function (q) { return q[1] > 0; }).length / d.length;
      s1.textContent = Math.round(d1 * 100) + "% → " + Math.round(y1 * 100) + "%"; s1b.textContent = "beat the S&P 500: day one → year one";
    }).catch(function () { tx(g, 340, 180, "Data did not load.", null, "middle"); });
  })();

  /* ---------- Fig 4 · qcml benchmark (real: docs/results.md) ---------- */
  (function () {
    var f = svgOf("fig-qcml"); if (!f) return; var g = f.svg;
    var M = [["SVM, RBF kernel", .975, 0], ["random forest", .95, 0], ["MLP, PyTorch", .92, 0], ["logistic regression", .90, 0], ["quantum kernel SVM", .80, 1], ["VQC, 2 qubits", .725, 1]];
    var X = function (v) { return 190 + (v - .5) / .5 * 410; };
    [.5, .6, .7, .8, .9, 1].forEach(function (v) { line(g, X(v), 20, X(v), 252, "grid"); tx(g, X(v), 270, v.toFixed(1), null, "middle"); });
    tx(g, 600, 288, "test accuracy →", null, "end");
    M.forEach(function (m, i) {
      var y = 28 + i * 37; tx(g, 180, y + 15, m[0], m[2] ? "acc" : "ink", "end");
      el(g, "rect", { x: X(.5), y: y, width: X(m[1]) - X(.5), height: 22, fill: m[2] ? "var(--accent)" : "var(--ink)", opacity: m[2] ? .9 : .8, "class": "bar-x", style: "transition-delay:" + (i * 80) + "ms" });
      tx(g, X(m[1]) + 6, y + 15, m[1].toFixed(3), "ink");
    });
    tx(g, 20, 322, "quantum-kernel cache", "ink");
    el(g, "rect", { x: 190, y: 310, width: 410, height: 12, fill: "var(--mute)", opacity: .45, "class": "bar-x" }); tx(g, 196, 320, "cold 3.43 s", "ink");
    el(g, "rect", { x: 190, y: 328, width: Math.max(2, 410 * .024 / 3.43), height: 12, fill: "var(--accent)", "class": "bar-x", style: "transition-delay:300ms" }); tx(g, 202, 339, "warm 0.024 s · 141× faster", "acc");
    watch(f.fig);
  })();

  /* ---------- email: not in the page source; assembled only when a visitor clicks ---------- */
  (function () {
    var b = document.getElementById("mailBtn"), out = document.getElementById("mailOut"); if (!b) return;
    var k = [116, 118, 106, 53, 115, 112, 104, 116, 110, 71, 115, 108, 112, 117, 104, 107, 104, 117, 124, 121, 105, 104, 112, 106, 121, 104, 110];
    b.addEventListener("click", function () {
      var a = k.slice().reverse().map(function (c) { return String.fromCharCode(c - 7); }).join("");
      var l = document.createElement("a"); l.href = "mai" + "lto:" + a; l.textContent = a;
      out.innerHTML = ""; out.appendChild(l); b.hidden = true;
    });
  })();
})();
