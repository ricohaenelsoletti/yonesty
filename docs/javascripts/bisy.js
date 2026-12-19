/* BISY Analyzer: Ist- und Zielwerte je Dimension, Summe, Steigerung und Netzdiagramm */
(function () {
  var DIMS = ["Zieltransparenz", "Rollenklärung", "Prozessklarheit", "Feedbackkultur",
              "Mitarbeiterentwicklung", "Führungsqualität", "Organisationsanpassungsfähigkeit"];
  var START = [[1, 4], [1, 5], [1, 4], [2, 4], [2, 4], [2, 4], [1, 4]];

  function slider(i) {
    var d = DIMS[i];
    var ticks = "";
    for (var t = 0; t <= 5; t++) ticks += "<span>" + t + "</span>";
    return '<div class="bisy-row"><div class="bisy-dim">' + d + '<span class="bisy-val" id="val-' + i + '"></span></div>' +
      '<div class="bisy-slider"><div class="bisy-track"><div class="bisy-fill" id="fill-' + i + '"></div></div>' +
      '<input type="range" min="0" max="5" step="1" value="' + START[i][0] + '" id="Ist ' + d + '" class="bisy-ist" aria-label="Ist heute: ' + d + '">' +
      '<input type="range" min="0" max="5" step="1" value="' + START[i][1] + '" id="Ziel ' + d + '" class="bisy-ziel" aria-label="Ziel mit yonesty: ' + d + '">' +
      '</div><div class="bisy-ticks">' + ticks + '</div></div>';
  }

  function einordnung(p) {
    if (p < 50) return "Punktuelle Verbesserung, einzelne Bereiche profitieren";
    if (p <= 100) return "Deutlicher Reifesprung, mehrere Kernprozesse professionalisiert";
    if (p <= 200) return "Organisationsweiter Kulturwandel messbar";
    return "Ausgangslage war sehr gering strukturiert; realistisch bei Start-ups oder sehr jungen Organisationen";
  }

  function radar(ist, ziel) {
    var cx = 210, cy = 190, r = 140, n = DIMS.length, s = "";
    function pt(i, v) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n;
      return [cx + Math.cos(a) * r * v / 5, cy + Math.sin(a) * r * v / 5];
    }
    for (var lvl = 1; lvl <= 5; lvl++) {
      var ring = [];
      for (var i = 0; i < n; i++) ring.push(pt(i, lvl).join(","));
      s += '<polygon points="' + ring.join(" ") + '" fill="none" stroke="#ddd"/>';
    }
    for (var j = 0; j < n; j++) {
      var e = pt(j, 5), l = pt(j, 6.1);
      s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + e[0] + '" y2="' + e[1] + '" stroke="#ddd"/>';
      var anchor = Math.abs(l[0] - cx) < 10 ? "middle" : (l[0] > cx ? "start" : "end");
      s += '<text x="' + l[0] + '" y="' + (l[1] + 4) + '" font-size="11" text-anchor="' + anchor + '" fill="currentColor">' + (DIMS[j] === "Organisationsanpassungsfähigkeit" ? "Anpassungsfähigkeit" : DIMS[j]) + "</text>";
    }
    function poly(vals, fill, stroke) {
      var p = [];
      for (var k = 0; k < n; k++) p.push(pt(k, vals[k]).join(","));
      return '<polygon points="' + p.join(" ") + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>';
    }
    s += poly(ist, "rgba(120,120,120,.25)", "#888");
    s += poly(ziel, "rgba(184,20,160,.18)", "#B814A0");
    return '<svg viewBox="-80 0 580 380" role="img" aria-label="Netzdiagramm Ist und Ziel" style="width:100%;max-width:560px">' + s + "</svg>";
  }

  function init() {
    var box = document.getElementById("bisy-analyzer");
    if (!box || box.dataset.ready) return;
    box.dataset.ready = "1";
    var rows = "";
    for (var i = 0; i < DIMS.length; i++) rows += slider(i);
    box.innerHTML =
      '<div class="bisy-legend"><span class="bisy-dot" style="background:#888"></span> Ist heute <span class="bisy-dot" style="background:#B814A0"></span> Ziel mit yonesty</div>' +
      rows +
      '<div class="bisy-sum">Summe (max. 35): Ist <strong id="bisy-ist"></strong> → Ziel <strong id="bisy-ziel"></strong></div>' +
      '<div class="bisy-result"><div class="bisy-score" id="bisy-score"></div><div id="bisy-text"></div></div>' +
      '<div id="bisy-radar"></div>';
    function calc() {
      var ist = [], ziel = [], si = 0, sz = 0;
      for (var i = 0; i < DIMS.length; i++) {
        var a = +document.getElementById("Ist " + DIMS[i]).value;
        var b = +document.getElementById("Ziel " + DIMS[i]).value;
        ist.push(a); ziel.push(b); si += a; sz += b;
        document.getElementById("val-" + i).textContent = "Ist " + a + " → Ziel " + b;
        var lo = Math.min(a, b) * 20, hi = Math.max(a, b) * 20;
        var f = document.getElementById("fill-" + i);
        f.style.left = lo + "%"; f.style.width = (hi - lo) + "%";
        f.style.background = b >= a ? "#B814A0" : "#888";
      }
      document.getElementById("bisy-ist").textContent = si;
      document.getElementById("bisy-ziel").textContent = sz;
      var score = document.getElementById("bisy-score"), text = document.getElementById("bisy-text");
      if (si === 0) {
        score.textContent = "–";
        text.textContent = "Setze mindestens einen Ist-Wert größer 0, damit sich die Steigerung berechnen lässt.";
      } else {
        var p = Math.round((sz - si) / si * 100);
        score.textContent = (p > 0 ? "+" : "") + p.toLocaleString("de-DE") + " %";
        text.textContent = "BISY-Score: von " + si + " auf " + sz + " Punkte. " + einordnung(p) + ".";
      }
      document.getElementById("bisy-radar").innerHTML = radar(ist, ziel);
    }
    box.addEventListener("input", calc);
    calc();
  }

  if (typeof document$ !== "undefined") document$.subscribe(init);
  else document.addEventListener("DOMContentLoaded", init);
})();
