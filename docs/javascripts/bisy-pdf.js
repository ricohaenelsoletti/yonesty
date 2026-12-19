/* BISY Report als PDF im yonesty CD. Wird erst beim Klick geladen. */
window.bisyPdf = function (data) {
  var DEMO = "https://webforms.pipedrive.com/f/72xwRaWCia7uJ5VyrppImmJ08k0GkKNYUNahdGR2oKudbrHHwre46SoVJhAqdAD3aj";
  var A = window.BISY_ASSETS, J = window.jspdf.jsPDF;
  var doc = new J({ unit: "mm", format: "a4" });
  doc.addFileToVFS("Inter-Regular.ttf", A.regular); doc.addFont("Inter-Regular.ttf", "Inter", "normal");
  doc.addFileToVFS("Inter-Bold.ttf", A.bold); doc.addFont("Inter-Bold.ttf", "Inter", "bold");
  doc.addFileToVFS("Inter-ExtraBold.ttf", A.xbold); doc.addFont("Inter-ExtraBold.ttf", "InterX", "normal");
  var MAG = [184, 20, 160], PLUM = [99, 44, 91], INK = [34, 34, 34], GREY = [120, 120, 120], LIGHT = [230, 230, 230];
  var L = 20, R = 190, W = R - L;
  function font(style, size, color) { doc.setFont(style === "x" ? "InterX" : "Inter", style === "x" ? "normal" : style); doc.setFontSize(size); doc.setTextColor.apply(doc, color || INK); }
  var heute = new Date().toLocaleDateString("de-DE");

  function header() {
    doc.addImage(A.logo, "PNG", L, 14, 11, 13.1);
    font("bold", 18, PLUM); doc.text("Business Impact Score mit yonesty (BISY)", L + 16, 21.5);
    font("normal", 9.5, GREY); doc.text("BISY Kompass · Selbsteinschätzung deiner Organisation · Stand " + heute, L + 16, 27);
    doc.setDrawColor.apply(doc, MAG); doc.setLineWidth(0.8); doc.line(L, 32, R, 32);
  }
  function footer(p, n) {
    doc.setDrawColor.apply(doc, LIGHT); doc.setLineWidth(0.3); doc.line(L, 280, R, 280);
    font("normal", 7.5, GREY);
    doc.text("yonesty® · your next step with honesty", L, 285);
    var fx = L;
    doc.textWithLink("docs.yonesty.cloud/BISY", fx, 289, { url: "https://docs.yonesty.cloud/BISY/" }); fx += doc.getTextWidth("docs.yonesty.cloud/BISY");
    doc.text(" · Kontakt: ", fx, 289); fx += doc.getTextWidth(" · Kontakt: ");
    doc.textWithLink("www.yonesty.cloud/kontakt", fx, 289, { url: "https://www.yonesty.cloud/kontakt" });
    doc.text("Seite " + p + " von " + n, R, 285, { align: "right" });
    doc.text("Selbsteinschätzung, kein zertifiziertes Reifegradmodell", R, 289, { align: "right" });
  }

  /* Seite 1: Ergebnis */
  header();
  var y = 50;
  font("bold", 10, INK); doc.text("Reifegrad deiner Organisation in Punkten (max. " + data.max + ")", L, y - 6);
  font("x", 30, MAG); doc.text(data.score, L, y + 6);
  font("bold", 10, PLUM); doc.text(doc.splitTextToSize(data.plus, 68), L, y + 14, { lineHeightFactor: 1.35 });
  font("normal", 9.5, INK);
  doc.text(doc.splitTextToSize(data.einordnung + ".", 68), L, y + 26, { lineHeightFactor: 1.4 });

  /* Tabelle */
  y = 138;
  var TW = W, CI = L + 130, CZ = L + 152;
  font("bold", 9.5, INK); doc.text("Dimension", L, y); doc.text("Ist heute", CI, y, { align: "center" });
  font("bold", 9.5, MAG); doc.text("Ziel mit yonesty", CZ, y, { align: "center" });
  for (var i = 0; i < data.dims.length; i++) {
    var ry = y + 8 + i * 8;
    doc.setDrawColor.apply(doc, LIGHT); doc.setLineWidth(0.3); doc.line(L, ry - 5.5, L + TW, ry - 5.5);
    font("normal", 9.5, INK); doc.text(data.dims[i], L, ry); doc.text(String(data.ist[i]), CI, ry, { align: "center" });
    font("bold", 9.5, MAG); doc.text(String(data.ziel[i]), CZ, ry, { align: "center" });
  }
  var sy = y + 8 + data.dims.length * 8;
  doc.setDrawColor.apply(doc, GREY); doc.line(L, sy - 5.5, L + TW, sy - 5.5);
  font("bold", 9.5, INK); doc.text("Summe (max. " + data.max + ")", L, sy); doc.text(String(data.si), CI, sy, { align: "center" });
  font("bold", 9.5, MAG); doc.text(String(data.sz), CZ, sy, { align: "center" });

  /* Netzdiagramm */
  var cx = 143, cy = 78, rr = 24, n = data.dims.length;
  function pt(k, v) { var a = -Math.PI / 2 + k * 2 * Math.PI / n; return [cx + Math.cos(a) * rr * v / 5, cy + Math.sin(a) * rr * v / 5]; }
  function poly(vals, fill, stroke, alpha) {
    var p0 = pt(0, vals[0]), segs = [];
    for (var k = 1; k <= n; k++) { var q = pt(k % n, vals[k % n]), prev = pt(k - 1, vals[k - 1]); segs.push([q[0] - prev[0], q[1] - prev[1]]); }
    doc.saveGraphicsState();
    doc.setGState(new doc.GState({ opacity: alpha, "stroke-opacity": 1 }));
    doc.setFillColor.apply(doc, fill); doc.setDrawColor.apply(doc, stroke); doc.setLineWidth(0.6);
    doc.lines(segs, p0[0], p0[1], [1, 1], "FD", true);
    doc.restoreGraphicsState();
  }
  doc.setDrawColor.apply(doc, LIGHT); doc.setLineWidth(0.25);
  for (var lv = 1; lv <= 5; lv++) {
    var r0 = pt(0, lv), sg = [];
    for (var k = 1; k <= n; k++) { var a1 = pt(k % n, lv), a0 = pt(k - 1, lv); sg.push([a1[0] - a0[0], a1[1] - a0[1]]); }
    doc.lines(sg, r0[0], r0[1], [1, 1], "S", true);
  }
  font("normal", 7.5, INK);
  for (var j = 0; j < n; j++) {
    var e = pt(j, 5), lb = pt(j, 6.3);
    doc.setDrawColor.apply(doc, LIGHT); doc.line(cx, cy, e[0], e[1]);
    var al = Math.abs(lb[0] - cx) < 3 ? "center" : (lb[0] > cx ? "left" : "right");
    doc.text(data.kurz[j], lb[0], lb[1] + 1, { align: al });
  }
  poly(data.ist, [136, 136, 136], [120, 120, 120], 0.35);
  poly(data.ziel, MAG, MAG, 0.2);
  doc.setFillColor(136, 136, 136); doc.circle(121, 120, 1.6, "F"); font("normal", 8.5, INK); doc.text("Ist heute", 124.5, 121.2);
  doc.setFillColor.apply(doc, MAG); doc.circle(144, 120, 1.6, "F"); doc.text("Ziel mit yonesty", 147.5, 121.2);

  /* Bedeutung und Warum auf Seite 1 */
  font("normal", 9.8, INK);
  var t1 = doc.splitTextToSize(data.istIntro + " " + data.zielIntro, W - 12);
  var t2 = doc.splitTextToSize(data.warum, W - 12);
  var bh = 22 + (t1.length + t2.length) * 4.9 + 8;
  y = Math.max(sy + 10, 196);
  doc.setFillColor(248, 236, 246); doc.roundedRect(L, y, W, bh, 2, 2, "F");
  doc.setFillColor.apply(doc, MAG); doc.rect(L, y, 1.5, bh, "F");
  font("bold", 11.5, PLUM); doc.text("Was dieses Ergebnis für deine Organisation bedeutet", L + 6, y + 9);
  font("normal", 9.8, INK); doc.text(t1, L + 6, y + 16, { lineHeightFactor: 1.4 });
  var y2 = y + 16 + t1.length * 4.9 + 3;
  font("bold", 11.5, PLUM); doc.text("Warum der Reifezuwachs wichtig ist", L + 6, y2 + 2);
  font("normal", 9.8, INK); doc.text(t2, L + 6, y2 + 9, { lineHeightFactor: 1.4 });

  /* Seite 2: Heute und Zielbild */
  doc.addPage(); header();
  y = 44;
  function block(title, intro, items, color, ups) {
    font("bold", 12.5, color); doc.text(title, L, y); y += 6.5;
    if (intro) { font("normal", 9.5, INK); var it = doc.splitTextToSize(intro, W); doc.text(it, L, y, { lineHeightFactor: 1.4 }); y += it.length * 4.9 + 2; }
    for (var b = 0; b < items.length; b++) {
      var lab = data.kurz[b] + ": ";
      var txt = items[b] + (ups && ups[b] > 0 ? " (+" + ups[b] + ")" : "");
      font("bold", 9.5, INK); var lw = doc.getTextWidth(lab);
      font("normal", 9.5, INK);
      var words = txt.split(" "), first = "", k2 = 0;
      while (k2 < words.length && doc.getTextWidth((first ? first + " " : "") + words[k2]) <= W - lw) { first = (first ? first + " " : "") + words[k2]; k2++; }
      var rest = words.slice(k2).join(" ");
      var more = rest ? doc.splitTextToSize(rest, W - 5) : [];
      font("bold", 9.5, INK); doc.text(lab, L, y);
      font("normal", 9.5, INK); doc.text(first, L + lw, y);
      for (var m = 0; m < more.length; m++) doc.text(more[m], L + 5, y + (m + 1) * 4.6);
      y += (1 + more.length) * 4.6 + 2.2;
    }
  }
  block("So steht deine Organisation heute", data.istIntro, data.istTexte, GREY);
  y += 5;
  block("Richtungsanzeige: So wird deine Organisation aussehen", "Der BISY Kompass zeigt die Richtung, die du gewählt hast. Hält deine Organisation diesen Kurs, sieht sie in 6 bis 12 Monaten so aus:", data.zielTexte, MAG,
        data.ziel.map(function (z, i) { return z - data.ist[i]; }));
  font("bold", 9.5, PLUM); var zi = doc.splitTextToSize(data.zielIntro, W); doc.text(zi, L, y + 1, { lineHeightFactor: 1.4 }); y += zi.length * 4.9 + 6;
  font("normal", 9.5, INK); doc.text("Wie du dorthin kommst, zeigt dein Fahrplan in yonesty auf der nächsten Seite.", L, y + 2);

  /* Seite 3: Checkliste in yonesty */
  doc.addPage(); header();
  y = 44;
  font("bold", 12.5, PLUM); doc.text("Dein Fahrplan in yonesty: Top 10 Schritte zum Ziel", L, y); y += 6.5;
  font("normal", 9.5, INK);
  var ci = doc.splitTextToSize("In drei Phasen bringst du deine Organisation in Richtung deiner Zielwerte. Hake ab, was erledigt ist. Die Zahlen rechts zeigen, auf welche der sechs Erfolgsfähigkeiten ein Schritt einzahlt.", W);
  doc.text(ci, L, y, { lineHeightFactor: 1.4 }); y += ci.length * 4.9 + 3;
  var CHECK = [
    ["Phase 1: Evaluieren mit Demo", [
      ["Persönliche Demo buchen", ""],
      ["BISY Kompass im Führungskreis ausfüllen und Zielwerte festlegen", "1 bis 6"],
      ["Einen Startpfad wählen: Think BIG, start small", "1"]]],
    ["Phase 2: Einrichten und Vorbereiten", [
      ["Organisation anlegen und Mitarbeitende über Microsoft Entra synchronisieren", "6"],
      ["Strategie und Ziele mit Verantwortlichen einpflegen", "1"],
      ["Rollen und Prozesse anlegen und per RACI verbinden", "3, 5"],
      ["Fähigkeiten von Rollen mit Soll-Level anlegen und yonesty Navigator ausbilden", "2, 6"]]],
    ["Phase 3: Profitieren und dranbleiben", [
      ["Feedbackgespräche führen und nächste Schritte als Aktivitäten vereinbaren", "2, 4"],
      ["Fortschritte über automatische Reports verfolgen und mit Slides kommunizieren", "1, 2"],
      ["BISY Kompass nach 6 bis 12 Monaten erneut ausfüllen und Fortschritt feiern", "1 bis 6"]]]
  ];
  var nr = 0;
  for (var g = 0; g < CHECK.length; g++) {
    y += 2.5;
    font("bold", 10.5, MAG); doc.text(CHECK[g][0], L, y); y += 5.6;
    for (var c = 0; c < CHECK[g][1].length; c++) {
      var it2 = CHECK[g][1][c];
      doc.setDrawColor.apply(doc, PLUM); doc.setLineWidth(0.35); doc.roundedRect(L, y - 3.4, 3.8, 3.8, 0.6, 0.6, "S");
      nr++; font("normal", 9.5, INK); var il = doc.splitTextToSize(nr + ". " + it2[0], W - 24); doc.text(il, L + 6.5, y, { lineHeightFactor: 1.35 });
      font("bold", 8.5, MAG); doc.text(it2[1], R, y, { align: "right" });
      var ex = (il.length - 1) * 4.5;
      doc.setDrawColor.apply(doc, LIGHT); doc.setLineWidth(0.2); doc.line(L + 6.5, y + 1.8 + ex, R, y + 1.8 + ex);
      y += 6.4 + ex;
    }
  }
  font("normal", 8, GREY);
  var leg = doc.splitTextToSize("Erfolgsfähigkeiten: 1 Strategische Ausrichtung · 2 Situative Führung · 3 Klare Verantwortlichkeiten · 4 Proaktives Denken · 5 Effizientes Umsetzen · 6 Digitale Fähigkeiten", W);
  doc.text(leg, L, y + 2, { lineHeightFactor: 1.4 });
  y += leg.length * 4 + 7;

  /* Auf einen Blick: Warum, Was, Wie, Wozu */
  var QA = [["Warum handeln?", "Der Ist-Zustand zeigt, wo deine Organisation noch Luft nach oben hat."],
            ["Was ist zu tun?", "Zielzustand festlegen und daraus Maßnahmen ableiten."],
            ["Wie gehst du vor?", "Mit den Top 10 Schritten oben, Phase für Phase."],
            ["Wozu das Ganze?", "Die sechs Erfolgsfähigkeiten ausbauen, für mehr Anpassungs- und Wettbewerbsfähigkeit."]];
  var qh = 12 + QA.length * 7;
  doc.setFillColor(248, 236, 246); doc.roundedRect(L, y, W, qh, 2, 2, "F");
  doc.setFillColor.apply(doc, MAG); doc.rect(L, y, 1.5, qh, "F");
  font("bold", 11.5, PLUM); doc.text("Dein BISY Report auf einen Blick", L + 6, y + 8);
  for (var q = 0; q < QA.length; q++) {
    var qy = y + 15 + q * 7;
    font("bold", 9.5, PLUM); doc.text(QA[q][0], L + 6, qy);
    font("normal", 9.5, INK); doc.text(QA[q][1], L + 40, qy);
  }
  y += qh + 8;

  /* Call to Action */
  var cy2 = Math.max(y, 228);
  doc.setFillColor.apply(doc, PLUM); doc.roundedRect(L, cy2, W, 40, 2.5, 2.5, "F");
  font("bold", 15, [255, 255, 255]); doc.text("Your next step: Erlebe yonesty in einer Demo", L + 8, cy2 + 10);
  font("normal", 9.8, [255, 255, 255]);
  doc.text(doc.splitTextToSize("Sieh dir an, wie yonesty deine Organisation vom heutigen Stand in diese Richtung führt. Buche eine persönliche Demo auf www.yonesty.cloud oder sprich deinen yonesty Partner an.", W - 16), L + 8, cy2 + 17, { lineHeightFactor: 1.4 });
  doc.setFillColor.apply(doc, MAG); doc.roundedRect(L + 8, cy2 + 27, 42, 9, 2, 2, "F");
  font("bold", 10.5, [255, 255, 255]); doc.text("Demo buchen", L + 29, cy2 + 33.1, { align: "center" });
  doc.link(L + 8, cy2 + 27, 42, 9, { url: DEMO });
  font("normal", 9.5, [255, 255, 255]); doc.textWithLink("www.yonesty.cloud", L + 58, cy2 + 33.1, { url: "https://www.yonesty.cloud/" });

  var pages = doc.getNumberOfPages();
  for (var pg = 1; pg <= pages; pg++) { doc.setPage(pg); footer(pg, pages); }
  doc.save("yonesty-BISY-Report.pdf");
};
