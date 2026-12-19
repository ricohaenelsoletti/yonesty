/* BISY Analyzer: Ist- und Zielwerte je Dimension, Summe, Steigerung und Netzdiagramm */
(function () {
  var DIMS = ["Zieltransparenz", "Rollenklärung", "Prozessklarheit", "Feedbackkultur",
              "Mitarbeiterentwicklung", "Führungsqualität", "Organisationsanpassungsfähigkeit"];
  var START = [[1, 4], [1, 5], [1, 4], [2, 4], [2, 4], [2, 4], [1, 4]];

  var STUFEN = [
    ["Ziele sind nicht greifbar, jeder arbeitet nach eigenem Verständnis.",
     "Ziele existieren vor allem in den Köpfen einzelner Personen.",
     "Ziele sind teilweise aufgeschrieben, aber verstreut und uneinheitlich.",
     "Ziele sind dokumentiert, aber noch nicht mit Verantwortlichen und Prozessen verbunden.",
     "Ziele sind dokumentiert, mit Verantwortlichen verbunden und weitgehend aktuell.",
     "Alle kennen die Ziele, wissen, wer sie verantwortet, und sehen jederzeit den aktuellen Stand."],
    ["Zuständigkeiten sind unklar, manches bleibt liegen oder wird doppelt gemacht.",
     "Wer wofür zuständig ist, wissen nur einzelne Personen.",
     "Rollen sind teilweise beschrieben, etwa in verteilten Listen, aber nicht einheitlich.",
     "Rollen sind beschrieben, aber noch nicht mit Personen und Prozessen verbunden.",
     "Rollen sind beschrieben, Personen zugeordnet und weitgehend aktuell.",
     "Alle wissen ohne Rückfrage, wer wofür zuständig ist, auch bei Urlaub oder einem Wechsel."],
    ["Abläufe sind nicht beschrieben und laufen je nach Person anders.",
     "Abläufe stecken in den Köpfen erfahrener Kolleginnen und Kollegen.",
     "Einige Abläufe sind dokumentiert, aber verstreut und uneinheitlich.",
     "Zentrale Abläufe sind dokumentiert, aber noch nicht mit Rollen und Zielen verbunden.",
     "Zentrale Abläufe sind dokumentiert, mit Rollen und Zielen verbunden und weitgehend aktuell.",
     "Alle finden jeden Ablauf in Sekunden, mit Verantwortlichen, Zweck und aktuellem Stand."],
    ["Feedback findet kaum statt.",
     "Feedback gibt es eher zufällig, je nach Führungskraft.",
     "Es gibt einzelne Gesprächsformate, aber ohne einheitliche Struktur.",
     "Feedbackgespräche sind strukturiert, die Ergebnisse werden aber selten weiterverfolgt.",
     "Feedbackgespräche finden regelmäßig und strukturiert statt, mit vereinbarten nächsten Schritten.",
     "Ehrliches Feedback ist selbstverständlich, regelmäßig und endet immer mit einem nächsten Schritt."],
    ["Weiterbildung passiert nicht oder rein zufällig.",
     "Weiterbildung entsteht auf Zuruf einzelner Personen.",
     "Weiterbildungen werden teilweise erfasst, aber nicht an Rollen und Ziele gekoppelt.",
     "Weiterbildungen sind dokumentiert, aber noch nicht mit Fähigkeiten und Rollen verbunden.",
     "Weiterbildungen sind gezielt an Rollen, Fähigkeiten und Ziele gekoppelt.",
     "Jede Person kennt ihren nächsten Entwicklungsschritt, abgeleitet aus Rolle, Skill Gap und Zielen."],
    ["Führungskräfte haben kaum Überblick über Verantwortung und Fähigkeiten im Team.",
     "Den Überblick haben einzelne Führungskräfte im Kopf.",
     "Führungskräfte werten verstreute Excel-Listen von Hand aus.",
     "Übersichten gibt es, sie sind aber nicht verbunden und schnell veraltet.",
     "Führungskräfte haben Matrizen und RACI weitgehend aktuell im Blick.",
     "Führungskräfte sehen auf einen Blick, wer was kann, wer wofür verantwortlich ist und wo Lücken sind."],
    ["Veränderungen wie Rollenwechsel oder Reorganisation bringen viel Unruhe.",
     "Veränderungen hängen am Wissen einzelner Personen.",
     "Veränderungen werden mit verstreuten Unterlagen mühsam umgesetzt.",
     "Veränderungen sind planbar, ihre Auswirkungen aber schwer zu überblicken.",
     "Veränderungen lassen sich weitgehend sauber planen und umsetzen.",
     "Die Organisation reagiert schnell und sicher auf Veränderungen, weil alle Zusammenhänge sichtbar sind."]
  ];
  var KURZ = ["Zieltransparenz", "Rollenklärung", "Prozessklarheit", "Feedbackkultur",
              "Mitarbeiterentwicklung", "Führungsqualität", "Anpassungsfähigkeit"];

  function istIntro(avg) {
    if (avg < 1.5) return "Heute steckt vieles in einzelnen Köpfen. Das ist ein guter Ausgangspunkt, denn genau hier ist der Hebel am größten.";
    if (avg < 2.5) return "Heute ist schon einiges dokumentiert, aber verteilt und wenig verbunden. Die Grundlagen sind da, jetzt geht es ums Verbinden.";
    if (avg < 3.5) return "Heute gibt es eine solide Basis. Der nächste Schritt ist, Ziele, Rollen und Abläufe miteinander zu verbinden und aktuell zu halten.";
    return "Heute ist deine Organisation schon weit. Jetzt geht es darum, das Erreichte zu halten und gezielt weiterzuentwickeln.";
  }

  function zielIntro(avg) {
    if (avg >= 4) return "So wird yonesty zum Navigationssystem deiner Organisation: Alle wissen, wohin es geht, wer wofür zuständig ist und was der nächste Schritt ist.";
    if (avg >= 3) return "Deine Organisation hat dann ein verbundenes Bild von sich selbst und kann darauf weiter aufbauen.";
    return "Jeder Schritt zählt. Auch kleine Fortschritte machen die Organisation spürbar klarer.";
  }

  function summary(ist, ziel, si, sz) {
    var n = DIMS.length, h = "";
    h += '<div class="bisy-state bisy-state-ist"><h3>So steht deine Organisation heute</h3><p>' + istIntro(si / n) + "</p><ul>";
    for (var i = 0; i < n; i++) h += "<li><strong>" + KURZ[i] + ":</strong> " + STUFEN[i][ist[i]] + "</li>";
    h += "</ul></div>";
    h += '<div class="bisy-state bisy-state-ziel"><h3>So sieht deine Organisation aus, wenn das Ziel erreicht ist</h3><p>Stell dir deine Organisation in 6 bis 12 Monaten vor:</p><ul>';
    for (var k = 0; k < n; k++) {
      var t = STUFEN[k][ziel[k]];
      if (ziel[k] > ist[k]) t += ' <span class="bisy-up">(+' + (ziel[k] - ist[k]) + ")</span>";
      h += "<li><strong>" + KURZ[k] + ":</strong> " + t + "</li>";
    }
    h += "</ul><p>" + zielIntro(sz / n) + "</p></div>";
    return h;
  }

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

  function radar(ist, ziel, color) {
    color = color || "currentColor";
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
      s += '<text x="' + l[0] + '" y="' + (l[1] + 4) + '" font-size="11" text-anchor="' + anchor + '" fill="' + color + '">' + (DIMS[j] === "Organisationsanpassungsfähigkeit" ? "Anpassungsfähigkeit" : DIMS[j]) + "</text>";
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

  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  function download() {
    var ist = [], ziel = [], si = 0, sz = 0;
    for (var i = 0; i < DIMS.length; i++) {
      var a = +document.getElementById("Ist " + DIMS[i]).value, b = +document.getElementById("Ziel " + DIMS[i]).value;
      ist.push(a); ziel.push(b); si += a; sz += b;
    }
    var W = 1200, H = 760, F = 'font-family="Inter, Arial, Helvetica, sans-serif"';
    var g = '<rect width="' + W + '" height="' + H + '" fill="#fff"/>';
    g += '<text x="50" y="70" ' + F + ' font-size="34" font-weight="700" fill="#632C5B">Business Impact Score (BISY)</text>';
    g += '<text x="50" y="105" ' + F + ' font-size="18" fill="#666">Selbsteinschätzung: Ist heute und Ziel mit yonesty in 6 bis 12 Monaten</text>';
    g += '<text x="50" y="150" ' + F + ' font-size="16" font-weight="700" fill="#222">Dimension</text>';
    g += '<text x="450" y="150" ' + F + ' font-size="16" font-weight="700" fill="#222" text-anchor="middle">Ist</text>';
    g += '<text x="520" y="150" ' + F + ' font-size="16" font-weight="700" fill="#B814A0" text-anchor="middle">Ziel</text>';
    for (var k = 0; k < DIMS.length; k++) {
      var y = 190 + k * 42;
      g += '<line x1="50" y1="' + (y - 28) + '" x2="560" y2="' + (y - 28) + '" stroke="#eee"/>';
      g += '<text x="50" y="' + y + '" ' + F + ' font-size="17" fill="#222">' + esc(DIMS[k]) + '</text>';
      g += '<text x="450" y="' + y + '" ' + F + ' font-size="17" fill="#222" text-anchor="middle">' + ist[k] + '</text>';
      g += '<text x="520" y="' + y + '" ' + F + ' font-size="17" font-weight="700" fill="#B814A0" text-anchor="middle">' + ziel[k] + '</text>';
    }
    var ys = 190 + DIMS.length * 42;
    g += '<line x1="50" y1="' + (ys - 28) + '" x2="560" y2="' + (ys - 28) + '" stroke="#999"/>';
    g += '<text x="50" y="' + ys + '" ' + F + ' font-size="17" font-weight="700" fill="#222">Summe (max. 35)</text>';
    g += '<text x="450" y="' + ys + '" ' + F + ' font-size="17" font-weight="700" fill="#222" text-anchor="middle">' + si + '</text>';
    g += '<text x="520" y="' + ys + '" ' + F + ' font-size="17" font-weight="700" fill="#B814A0" text-anchor="middle">' + sz + '</text>';
    var sc = document.getElementById("bisy-score").textContent;
    g += '<text x="305" y="' + (ys + 95) + '" ' + F + ' font-size="64" font-weight="800" fill="#B814A0" text-anchor="middle">' + esc(sc) + '</text>';
    g += '<text x="305" y="' + (ys + 130) + '" ' + F + ' font-size="17" fill="#222" text-anchor="middle">Organisationsreife (BISY-Score)</text>';
    var r = radar(ist, ziel, "#222").replace(/<svg[^>]*>/, "").replace("</svg>", "");
    g += '<g transform="translate(640,150) scale(1.05)" ' + F + '>' + r + '</g>';
    g += '<circle cx="760" cy="' + (H - 45) + '" r="8" fill="#888"/><text x="775" y="' + (H - 39) + '" ' + F + ' font-size="16" fill="#222">Ist heute</text>';
    g += '<circle cx="890" cy="' + (H - 45) + '" r="8" fill="#B814A0"/><text x="905" y="' + (H - 39) + '" ' + F + ' font-size="16" fill="#222">Ziel mit yonesty</text>';
    g += '<text x="50" y="' + (H - 39) + '" ' + F + ' font-size="14" fill="#999">docs.yonesty.cloud/BISY · Selbsteinschätzung, kein zertifiziertes Reifegradmodell</text>';
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '">' + g + '</svg>';
    var img = new Image();
    img.onload = function () {
      var c = document.createElement("canvas"); c.width = W * 2; c.height = H * 2;
      var ctx = c.getContext("2d"); ctx.scale(2, 2); ctx.drawImage(img, 0, 0);
      c.toBlob(function (blob) {
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob); a.download = "yonesty-BISY-Ergebnis.png";
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      }, "image/png");
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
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
      '<div id="bisy-radar"></div>' +
      '<div id="bisy-summary"></div>' +
      '<div class="bisy-download"><button type="button" class="md-button md-button--primary" id="bisy-dl">Ergebnis als Bild herunterladen</button></div>';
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
      document.getElementById("bisy-summary").innerHTML = summary(ist, ziel, si, sz);
    }
    box.addEventListener("input", calc);
    document.getElementById("bisy-dl").addEventListener("click", download);
    calc();
  }

  if (typeof document$ !== "undefined") document$.subscribe(init);
  else document.addEventListener("DOMContentLoaded", init);
})();
