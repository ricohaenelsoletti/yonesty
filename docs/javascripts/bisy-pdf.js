/* BISY Ergebnis als PDF im yonesty CD. Wird erst beim Klick geladen. */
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
  font("bold", 10, INK); doc.text("Reifegrad deiner Organisation", L, y - 6);
  font("x", 30, MAG); doc.text(data.score, L, y + 6);
  font("bold", 10, PLUM); doc.text(doc.splitTextToSize(data.plus, 68), L, y + 14, { lineHeightFactor: 1.35 });
  font("normal", 9.5, INK);
  doc.text(doc.splitTextToSize("Von " + data.si + " auf " + data.sz + " von " + data.max + " Punkten. " + data.einordnung + ".", 68), L, y + 26, { lineHeightFactor: 1.4 });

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
      while (k2 < words.length && doc.getTextWidth((first ? first + " " : "") + words[k2]) <= W - 4 - lw) { first = (first ? first + " " : "") + words[k2]; k2++; }
      var rest = words.slice(k2).join(" ");
      var more = rest ? doc.splitTextToSize(rest, W - 4) : [];
      doc.setFillColor.apply(doc, color); doc.circle(L + 1.2, y - 1.2, 0.9, "F");
      font("bold", 9.5, INK); doc.text(lab, L + 4, y);
      font("normal", 9.5, INK); doc.text(first, L + 4 + lw, y);
      for (var m = 0; m < more.length; m++) doc.text(more[m], L + 4, y + (m + 1) * 4.6);
      y += (1 + more.length) * 4.6 + 2.2;
    }
  }
  block("So steht deine Organisation heute", data.istIntro, data.istTexte, GREY);
  y += 5;
  block("So sieht deine Organisation aus, wenn das Ziel erreicht ist", "Stell dir deine Organisation in 6 bis 12 Monaten vor:", data.zielTexte, MAG,
        data.ziel.map(function (z, i) { return z - data.ist[i]; }));
  font("bold", 9.5, PLUM); var zi = doc.splitTextToSize(data.zielIntro, W); doc.text(zi, L, y + 1, { lineHeightFactor: 1.4 }); y += zi.length * 4.9 + 6;

  /* Call to Action */
  var cy2 = Math.max(y, 222);
  doc.setFillColor.apply(doc, PLUM); doc.roundedRect(L, cy2, W, 48, 2.5, 2.5, "F");
  font("bold", 15, [255, 255, 255]); doc.text("Your next step: Erlebe yonesty in einer Demo", L + 8, cy2 + 11);
  font("normal", 9.8, [255, 255, 255]);
  doc.text(doc.splitTextToSize("Sieh dir an, wie yonesty deine Organisation vom heutigen Stand zu diesem Zielbild führt. Buche eine persönliche Demo auf www.yonesty.cloud oder sprich deinen yonesty Partner an.", W - 16), L + 8, cy2 + 19, { lineHeightFactor: 1.4 });
  doc.setFillColor.apply(doc, MAG); doc.roundedRect(L + 8, cy2 + 32, 42, 10, 2, 2, "F");
  font("bold", 10.5, [255, 255, 255]); doc.text("Demo buchen", L + 29, cy2 + 38.6, { align: "center" });
  doc.link(L + 8, cy2 + 32, 42, 10, { url: DEMO });
  font("normal", 9.5, [255, 255, 255]); doc.textWithLink("www.yonesty.cloud", L + 58, cy2 + 38.6, { url: "https://www.yonesty.cloud/" });

  var pages = doc.getNumberOfPages();
  for (var pg = 1; pg <= pages; pg++) { doc.setPage(pg); footer(pg, pages); }
  doc.save("yonesty-BISY-Kompass.pdf");
};
