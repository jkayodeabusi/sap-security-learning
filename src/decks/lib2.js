// Data-driven slide builders on top of lib.js
const L = require("./lib.js");
const { pptx, newSlide, footer, title, card, panel, stageHeader, strip, arrow, drawChips, CH, SH, icon, ST, INK, MUTED, GRAYBG, RULE, WHITE, FAINT } = L;
const C = ["3B39C9", "0A7C86", "C2410C", "15803D", "B4236B"];
const T = ["ECECFB", "E3F3F4", "FDEEE5", "E4F4E9", "FBE7F1"];
const TAG = "Cybersecurity Engineering Practitioner | Security across AI, Cloud, Product, Platform, Infrastructure and ERP";
const bullets = (arr, size) => arr.map((b, j) => ({ text: b, options: { bullet: { indent: 12 }, breakLine: j < arr.length - 1 } }));

function titleSlide({ kicker, headline, blurb, stages, icons }) {
  const s = newSlide(WHITE);
  for (let i = 0; i < 5; i++) s.addShape(SH.rect, { x: 0, y: i * 1.5, w: 0.35, h: 1.5, fill: { color: C[i] }, line: { color: C[i], width: 0 } });
  s.addText(kicker, { x: 0.9, y: 0.9, w: 7.2, h: 0.35, fontFace: "Calibri", fontSize: 14, bold: true, color: MUTED, charSpacing: 4, margin: 0 });
  s.addText(headline, { x: 0.9, y: 1.35, w: 7.4, h: 1.7, fontFace: "Georgia", fontSize: 42, bold: true, color: INK, margin: 0, valign: "top" });
  s.addText(blurb, { x: 0.9, y: 3.2, w: 6.9, h: 1.4, fontFace: "Calibri", fontSize: 16, color: MUTED, margin: 0, valign: "top" });
  s.addText("Standalone edition · annotated · built for practitioners", { x: 0.9, y: 4.8, w: 6.9, h: 0.35, fontFace: "Calibri", fontSize: 13, italic: true, color: FAINT, margin: 0 });
  s.addText(
    [
      { text: "John Kayode-Abusi", options: { bold: true, color: INK, breakLine: true } },
      { text: TAG, options: { color: MUTED } },
    ],
    { x: 0.9, y: 5.85, w: 7.4, h: 0.95, fontFace: "Calibri", fontSize: 12.5, margin: 0, valign: "top" }
  );
  const px = 8.75;
  stages.forEach((st, i) => {
    const y = 0.8 + i * 1.18;
    s.addShape(SH.roundRect, { x: px, y, w: 3.9, h: 0.92, rectRadius: 0.12, fill: { color: T[i] }, line: { color: C[i], width: 1.5 } });
    s.addShape(SH.ellipse, { x: px + 0.18, y: y + 0.14, w: 0.64, h: 0.64, fill: { color: C[i] }, line: { color: C[i], width: 0 } });
    s.addImage({ path: icon(icons[i], "white"), x: px + 0.33, y: y + 0.29, w: 0.34, h: 0.34 });
    s.addText(`${i + 1}  ${st[0]}`, { x: px + 1.0, y: y + 0.08, w: 2.8, h: 0.4, fontFace: "Georgia", fontSize: 18, bold: true, color: C[i], margin: 0, valign: "middle" });
    s.addText(st[1], { x: px + 1.0, y: y + 0.46, w: 2.8, h: 0.34, fontFace: "Calibri", fontSize: 12.5, color: MUTED, margin: 0, valign: "middle" });
    if (i < 4) s.addShape(SH.downArrow, { x: px + 1.82, y: y + 0.92, w: 0.26, h: 0.26, fill: { color: FAINT }, line: { color: FAINT, width: 0 } });
  });
  return s;
}

function roadmapSlide({ items, conv, notes }) {
  const s = newSlide(WHITE);
  title(s, "What this deck gives you", "Four things, in the order you would use them on a real engagement");
  const cols = [C[0], C[1], C[2], C[4]], tints = [T[0], T[1], T[2], T[4]];
  items.forEach((it, i) => {
    const x = 0.5 + i * 3.1;
    s.addShape(SH.rect, { x, y: 1.9, w: 2.9, h: 4.3, fill: { color: tints[i] }, line: { color: cols[i], width: 1.5 } });
    s.addShape(SH.ellipse, { x: x + 0.25, y: 2.15, w: 0.7, h: 0.7, fill: { color: cols[i] }, line: { color: cols[i], width: 0 } });
    s.addText(String(i + 1), { x: x + 0.25, y: 2.15, w: 0.7, h: 0.7, fontFace: "Georgia", fontSize: 24, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
    s.addText(it[0], { x: x + 0.25, y: 3.05, w: 2.5, h: 0.5, fontFace: "Georgia", fontSize: 22, bold: true, color: cols[i], margin: 0 });
    s.addText(it[1], { x: x + 0.25, y: 3.65, w: 2.45, h: 1.9, fontFace: "Calibri", fontSize: 13.5, color: INK, margin: 0, valign: "top" });
    s.addText(it[2], { x: x + 0.25, y: 5.6, w: 2.4, h: 0.4, fontFace: "Calibri", fontSize: 12, bold: true, color: cols[i], margin: 0 });
  });
  strip(s, 0.5, 6.4, 12.3, 0.5, "Convention", conv, INK, GRAYBG);
  footer(s);
  s.addNotes(notes);
}

function tilesSlide({ heading, sub, tiles, stripLabel, stripText, notes }) {
  const s = newSlide(WHITE);
  title(s, heading, sub);
  const n = tiles.length, w = (12.3 - 0.2 * (n - 1)) / n;
  tiles.forEach((t, i) => {
    const x = 0.5 + i * (w + 0.2), col = t.color, tint = t.tint;
    s.addShape(SH.rect, { x, y: 1.85, w, h: 4.1, fill: { color: tint }, line: { color: col, width: 1.5 } });
    s.addShape(SH.ellipse, { x: x + 0.25, y: 2.05, w: 0.75, h: 0.75, fill: { color: col }, line: { color: col, width: 0 } });
    s.addImage({ path: icon(t.icon, "white"), x: x + 0.45, y: 2.25, w: 0.35, h: 0.35 });
    drawChips(s, t.chips, x + w - 0.15, 2.1);
    s.addText(t.title, { x: x + 0.25, y: 2.95, w: w - 0.5, h: 0.65, fontFace: "Georgia", fontSize: 17, bold: true, color: col, margin: 0, valign: "top" });
    s.addText(bullets(t.bullets), { x: x + 0.25, y: 3.65, w: w - 0.5, h: 1.8, fontFace: "Calibri", fontSize: 12.5, color: INK, margin: 0, valign: "top", paraSpaceAfter: 5 });
    s.addText(t.foot, { x: x + 0.25, y: 5.5, w: w - 0.5, h: 0.3, fontFace: "Calibri", fontSize: 11, italic: true, color: MUTED, margin: 0 });
  });
  strip(s, 0.5, 6.15, 12.3, 0.65, stripLabel, stripText, INK, GRAYBG);
  footer(s);
  s.addNotes(notes);
}

function pipelineSlide({ heading, sub, info, bracketLeft, stripText, icons, notes }) {
  const s = newSlide(WHITE);
  title(s, heading, sub);
  info.forEach((it, i) => {
    const x = 0.5 + i * 2.5;
    s.addShape(SH.rect, { x, y: 1.75, w: 2.25, h: 3.75, fill: { color: WHITE }, line: { color: C[i], width: 1.5 } });
    s.addShape(SH.rect, { x, y: 1.75, w: 2.25, h: 1.0, fill: { color: C[i] }, line: { color: C[i], width: 0 } });
    s.addImage({ path: icon(icons[i], "white"), x: x + 0.18, y: 2.0, w: 0.5, h: 0.5 });
    s.addText(`${i + 1}`, { x: x + 0.8, y: 1.85, w: 0.4, h: 0.3, fontFace: "Calibri", fontSize: 11, bold: true, color: WHITE, margin: 0, charSpacing: 2 });
    s.addText(it[0], { x: x + 0.8, y: 2.12, w: 1.4, h: 0.45, fontFace: "Georgia", fontSize: 17, bold: true, color: WHITE, margin: 0, valign: "middle" });
    s.addText(it[1], { x: x + 0.15, y: 2.9, w: 1.95, h: 0.45, fontFace: "Georgia", fontSize: 13, italic: true, color: C[i], margin: 0, valign: "top" });
    s.addText(bullets(it[2]), { x: x + 0.15, y: 3.45, w: 1.98, h: 1.95, fontFace: "Calibri", fontSize: 12, color: INK, margin: 0, valign: "top", paraSpaceAfter: 6 });
    if (i < 4) arrow(s, x + 2.27, 3.5, FAINT, 0.2, 0.3);
  });
  s.addShape(SH.rect, { x: 0.5, y: 5.7, w: 9.75, h: 0.08, fill: { color: INK }, line: { color: INK, width: 0 } });
  s.addText(bracketLeft[0], { x: 0.5, y: 5.82, w: 9.75, h: 0.3, fontFace: "Calibri", fontSize: 11, bold: true, color: INK, align: "center", charSpacing: 2, margin: 0 });
  s.addShape(SH.rect, { x: 10.5, y: 5.7, w: 2.3, h: 0.08, fill: { color: C[4] }, line: { color: C[4], width: 0 } });
  s.addText(bracketLeft[1], { x: 10.5, y: 5.82, w: 2.3, h: 0.3, fontFace: "Calibri", fontSize: 11, bold: true, color: C[4], align: "center", charSpacing: 2, margin: 0 });
  strip(s, 0.5, 6.3, 12.3, 0.6, "Read it left to right", stripText, INK, GRAYBG);
  footer(s);
  s.addNotes(notes);
}

// Stage slide: left panel + grid of cards + optional mini tiles + optional strip
function stageSlide({ n, iconName, question, problem, doors, heading, sub, cols = 2, cards, tilesLabel, tiles, stripLabel, stripText, cardCheckH = 0.5, descSize = 11, notes }) {
  const st = ST[n], s = newSlide(WHITE);
  panel(s, n, question, problem, doors, iconName);
  stageHeader(s, n, heading, sub);
  let bottom = 6.95;
  if (stripText) bottom -= 0.55 + 0.12;
  if (tiles) bottom -= 1.2 + 0.3 + 0.1;
  const top = 1.6, gap = 0.2, rows = Math.ceil(cards.length / cols);
  const cw = (8.5 - gap * (cols - 1)) / cols, ch = (bottom - top - gap * (rows - 1)) / rows;
  cards.forEach((c, i) => {
    const x = 4.4 + (i % cols) * (cw + gap), y = top + Math.floor(i / cols) * (ch + gap);
    card(s, { x, y, w: cw, h: ch, color: st.c, tint: st.t, name: c.name, chips: c.chips || [], desc: c.desc, check: c.check, checkLabel: c.label || "Check it", checkH: c.checkH || cardCheckH, descSize });
  });
  let y = top + rows * ch + (rows - 1) * gap + 0.15;
  if (tiles) {
    s.addText(tilesLabel, { x: 4.4, y: y, w: 8.5, h: 0.25, fontFace: "Calibri", fontSize: 10, bold: true, color: st.c, charSpacing: 2, margin: 0 });
    const tw = (8.5 - 0.15 * (tiles.length - 1)) / tiles.length;
    tiles.forEach((t, i) => {
      const x = 4.4 + i * (tw + 0.15);
      s.addShape(SH.rect, { x, y: y + 0.3, w: tw, h: 1.2, fill: { color: st.t }, line: { color: st.t, width: 0 } });
      s.addText(t[0], { x: x + 0.1, y: y + 0.34, w: tw - 0.2, h: 0.32, fontFace: "Calibri", fontSize: 12, bold: true, color: st.c, margin: 0, valign: "middle" });
      s.addText(t[1], { x: x + 0.1, y: y + 0.68, w: tw - 0.2, h: 0.8, fontFace: "Calibri", fontSize: 10.5, color: INK, margin: 0, valign: "top" });
    });
    y += 1.55;
  }
  if (stripText) strip(s, 4.4, 6.95 - 0.55, 8.5, 0.55, stripLabel, stripText, st.c, st.t);
  footer(s, 4.4);
  s.addNotes(notes);
}

function matrixSlide({ heading, sub, rows, colW, rowH, notes, monoColors }) {
  const s = newSlide(WHITE);
  title(s, heading, sub);
  const hdr = (t) => ({ text: t, options: { bold: true, color: WHITE, fill: { color: INK }, fontFace: "Calibri", fontSize: 12, valign: "middle" } });
  const cell = (t, o = {}) => ({ text: t, options: Object.assign({ fontFace: "Calibri", fontSize: 11, color: INK, valign: "middle" }, o) });
  const body = rows.slice(1).map((r, i) => [
    cell(r[0], { fontFace: "Courier New", bold: true, color: monoColors[i % monoColors.length], fontSize: 11 }),
    cell(r[1]), cell(r[2]), cell(r[3]),
  ]);
  s.addTable([rows[0].map(hdr), ...body], { x: 0.5, y: 1.55, w: 12.3, colW, rowH, border: { type: "solid", pt: 0.75, color: RULE }, margin: [0.04, 0.1, 0.04, 0.1] });
  footer(s);
  s.addNotes(notes);
}

function lanesSlide({ heading, sub, lanes, note, notes, monoLane }) {
  const s = newSlide(WHITE);
  title(s, heading, sub);
  lanes.forEach((ln, i) => {
    const y = 1.6 + i * 1.33, col = C[ln.c], tint = T[ln.c];
    s.addShape(SH.rect, { x: 0.5, y, w: 2.2, h: 1.15, fill: { color: col }, line: { color: col, width: 0 } });
    s.addText(ln.name, { x: 0.62, y: y + 0.15, w: 2.0, h: 0.4, fontFace: "Calibri", fontSize: 13, bold: true, color: WHITE, charSpacing: 2, margin: 0, valign: "middle" });
    s.addText(ln.sub, { x: 0.62, y: y + 0.58, w: 2.0, h: 0.5, fontFace: "Calibri", fontSize: 11.5, color: WHITE, margin: 0, valign: "top" });
    ln.steps.forEach((t, j) => {
      const x = 2.95 + j * 1.98;
      s.addText(t, { x, y, w: 1.75, h: 1.15, shape: SH.rect, fill: { color: tint }, line: { color: col, width: 1 }, fontFace: ln.mono === j ? "Courier New" : "Calibri", fontSize: 11, color: INK, align: "center", valign: "middle", margin: 0.06 });
      if (j < 4) arrow(s, x + 1.78, y + 0.43, col, 0.18, 0.28);
    });
  });
  s.addText(note, { x: 0.5, y: 6.9, w: 12.3, h: 0.25, fontFace: "Calibri", fontSize: 10.5, italic: true, color: FAINT, margin: 0 });
  footer(s);
  s.addNotes(notes);
}

function checksSlide({ heading, sub, items, note, notes, monoSize = 10.5 }) {
  const s = newSlide(WHITE);
  title(s, heading, sub);
  const col = [C[0], C[2], C[1], C[4], C[3]], tint = [T[0], T[2], T[1], T[4], T[3]];
  items.forEach((r, i) => {
    const y = 1.6 + i * 1.04;
    s.addShape(SH.ellipse, { x: 0.5, y: y + 0.2, w: 0.55, h: 0.55, fill: { color: col[i] }, line: { color: col[i], width: 0 } });
    s.addText(String(i + 1), { x: 0.5, y: y + 0.2, w: 0.55, h: 0.55, fontFace: "Georgia", fontSize: 18, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
    s.addShape(SH.rect, { x: 1.2, y, w: 6.6, h: 0.95, fill: { color: tint[i] }, line: { color: tint[i], width: 0 } });
    s.addText(r[0], { x: 1.3, y, w: 6.4, h: 0.95, fontFace: r.length > 3 && r[3] === "sans" ? "Calibri" : "Courier New", fontSize: monoSize, color: INK, margin: 0, valign: "middle" });
    s.addText(r[1], { x: 8.0, y: y + 0.05, w: 1.3, h: 0.3, fontFace: "Calibri", fontSize: 11, bold: true, color: col[i], margin: 0, valign: "middle" });
    s.addText("LOOK FOR", { x: 8.0, y: y + 0.35, w: 1.3, h: 0.2, fontFace: "Calibri", fontSize: 8.5, bold: true, color: FAINT, charSpacing: 2, margin: 0 });
    s.addText(r[2], { x: 9.35, y, w: 3.45, h: 0.95, fontFace: "Calibri", fontSize: 11.5, color: INK, margin: 0, valign: "middle" });
  });
  s.addText(note, { x: 0.5, y: 6.85, w: 12.3, h: 0.25, fontFace: "Calibri", fontSize: 10.5, italic: true, color: FAINT, margin: 0 });
  footer(s);
  s.addNotes(notes);
}

function phasesSlide({ heading, sub, phases, deliver, notes }) {
  const s = newSlide(WHITE);
  title(s, heading, sub);
  const cols = [C[0], C[1], C[2], C[4]], tints = [T[0], T[1], T[2], T[4]], ics = ["user", "tool", "users", "eye"];
  phases.forEach((p, i) => {
    const x = 0.5 + i * 3.1;
    s.addShape(SH.rect, { x, y: 1.6, w: 2.9, h: 4.15, fill: { color: tints[i] }, line: { color: cols[i], width: 1.5 } });
    s.addShape(SH.rect, { x, y: 1.6, w: 2.9, h: 0.75, fill: { color: cols[i] }, line: { color: cols[i], width: 0 } });
    s.addImage({ path: icon(ics[i], "white"), x: x + 0.2, y: 1.78, w: 0.4, h: 0.4 });
    s.addText(p[0], { x: x + 0.75, y: 1.6, w: 2.0, h: 0.75, fontFace: "Georgia", fontSize: 20, bold: true, color: WHITE, margin: 0, valign: "middle" });
    s.addText(bullets(p[1]), { x: x + 0.2, y: 2.55, w: 2.55, h: 3.1, fontFace: "Calibri", fontSize: 13, color: INK, margin: 0, valign: "top", paraSpaceAfter: 10 });
  });
  strip(s, 0.5, 5.95, 12.3, 0.95, "Deliverables you hand over", deliver, INK, GRAYBG);
  footer(s);
  s.addNotes(notes);
}

// chain row + callout + three boxes
function tieSlide({ heading, sub, chain, leftLabel, rightLabel, leftW, callout, boxes, foot, notes }) {
  const s = newSlide(WHITE);
  title(s, heading, sub);
  const n = chain.length, bw = n === 4 ? 2.6 : 1.8, step = n === 4 ? 3.1 : 2.08;
  chain.forEach((c, i) => {
    const x = 0.5 + i * step;
    s.addShape(SH.rect, { x, y: 1.65, w: bw, h: 1.3, fill: { color: c[3] }, line: { color: c[2], width: 1.5 } });
    s.addText(c[0], { x: x + 0.05, y: 1.72, w: bw - 0.1, h: 0.55, fontFace: "Georgia", fontSize: n === 4 ? 15 : 13, bold: true, color: c[2], align: "center", valign: "middle", margin: 0 });
    s.addText(c[1], { x: x + 0.08, y: 2.3, w: bw - 0.16, h: 0.6, fontFace: "Calibri", fontSize: 11.5, color: INK, align: "center", valign: "top", margin: 0 });
    if (i < n - 1) arrow(s, x + bw + 0.03, 2.15, FAINT, n === 4 ? 0.38 : 0.2, 0.3);
  });
  s.addText(leftLabel, { x: 0.5, y: 3.05, w: leftW, h: 0.3, fontFace: "Calibri", fontSize: 11, bold: true, color: C[1], align: "center", margin: 0 });
  s.addText(rightLabel, { x: 0.5 + leftW + 0.1, y: 3.05, w: 12.3 - leftW - 0.1, h: 0.3, fontFace: "Calibri", fontSize: 11, bold: true, color: C[2], align: "center", margin: 0 });
  s.addShape(SH.rect, { x: 0.5, y: 3.55, w: 12.3, h: 0.85, fill: { color: "FFF1C2" }, line: { color: "E0A800", width: 1.5 } });
  s.addText(callout, { x: 0.7, y: 3.55, w: 11.9, h: 0.85, fontFace: "Georgia", fontSize: 16.5, bold: true, color: "5C3B00", margin: 0, valign: "middle" });
  s.addText("THEREFORE THE CONSULTANT MUST", { x: 0.5, y: 4.62, w: 12.3, h: 0.25, fontFace: "Calibri", fontSize: 10, bold: true, color: INK, charSpacing: 2, margin: 0 });
  boxes.forEach((m, i) => {
    const x = 0.5 + i * 4.15, col = [C[0], C[1], C[2]][i];
    s.addShape(SH.rect, { x, y: 4.92, w: 3.95, h: 1.6, fill: { color: GRAYBG }, line: { color: RULE, width: 1 } });
    s.addShape(SH.rect, { x, y: 4.92, w: 0.08, h: 1.6, fill: { color: col }, line: { color: col, width: 0 } });
    s.addText(m[0], { x: x + 0.25, y: 5.0, w: 3.55, h: 0.4, fontFace: "Georgia", fontSize: 15, bold: true, color: INK, margin: 0, valign: "middle" });
    s.addText(m[1], { x: x + 0.25, y: 5.42, w: 3.55, h: 1.05, fontFace: "Calibri", fontSize: 12, color: INK, margin: 0, valign: "top" });
  });
  if (foot) s.addText(foot, { x: 0.5, y: 6.65, w: 12.3, h: 0.3, fontFace: "Calibri", fontSize: 11, italic: true, color: FAINT, margin: 0 });
  footer(s);
  s.addNotes(notes);
}

function splitSlide({ heading, sub, left, right, flow, notes }) {
  const s = newSlide(WHITE);
  title(s, heading, sub);
  [left, right].forEach((c, i) => {
    const x = 0.5 + i * 6.25;
    s.addShape(SH.rect, { x, y: 1.65, w: 6.05, h: 3.7, fill: { color: c.tint }, line: { color: c.color, width: 1.5 } });
    s.addShape(SH.rect, { x, y: 1.65, w: 6.05, h: 0.65, fill: { color: c.color }, line: { color: c.color, width: 0 } });
    s.addText(c.head, { x: x + 0.25, y: 1.65, w: 5.5, h: 0.65, fontFace: "Georgia", fontSize: 20, bold: true, color: WHITE, margin: 0, valign: "middle", charSpacing: 2 });
    s.addText(bullets(c.items), { x: x + 0.25, y: 2.5, w: 5.55, h: 2.7, fontFace: "Calibri", fontSize: 14, color: INK, margin: 0, valign: "top", paraSpaceAfter: 8 });
  });
  s.addText("HOW CHANGES MOVE", { x: 0.5, y: 5.55, w: 12.3, h: 0.25, fontFace: "Calibri", fontSize: 10, bold: true, color: INK, charSpacing: 2, margin: 0 });
  flow.forEach((f, i) => {
    const x = 0.5 + i * 3.1;
    s.addText(f, { x, y: 5.85, w: 2.75, h: 0.85, shape: SH.rect, fill: { color: GRAYBG }, line: { color: RULE, width: 1 }, fontFace: "Calibri", fontSize: 12, bold: true, color: INK, align: "center", valign: "middle", margin: 0.08 });
    if (i < flow.length - 1) arrow(s, x + 2.8, 6.15, FAINT, 0.24, 0.26);
  });
  footer(s);
  s.addNotes(notes);
}

function verifySlide({ left, right, notes, sub }) {
  const s = newSlide(WHITE);
  title(s, "What I checked, and what is still open", sub || "Honest edges. Confirm the open items in your own tenant before you present them as fact.");
  s.addShape(SH.rect, { x: 0.5, y: 1.65, w: 6.05, h: 5.0, fill: { color: T[3] }, line: { color: C[3], width: 1.5 } });
  s.addText("CHECKED IN RESEARCH", { x: 0.75, y: 1.75, w: 5.5, h: 0.35, fontFace: "Calibri", fontSize: 12, bold: true, color: C[3], charSpacing: 2, margin: 0, valign: "middle" });
  s.addText(bullets(left), { x: 0.75, y: 2.2, w: 5.6, h: 4.3, fontFace: "Calibri", fontSize: 13.5, color: INK, margin: 0, valign: "top", paraSpaceAfter: 7 });
  s.addShape(SH.rect, { x: 6.75, y: 1.65, w: 6.05, h: 5.0, fill: { color: "FFF1C2" }, line: { color: "E0A800", width: 1.5 } });
  s.addText("† STILL OPEN", { x: 7.0, y: 1.75, w: 5.5, h: 0.35, fontFace: "Calibri", fontSize: 12, bold: true, color: "7A4B00", charSpacing: 2, margin: 0, valign: "middle" });
  s.addText(bullets(right), { x: 7.0, y: 2.2, w: 5.6, h: 4.3, fontFace: "Calibri", fontSize: 13.5, color: INK, margin: 0, valign: "top", paraSpaceAfter: 7 });
  footer(s);
  s.addNotes(notes);
}

function sourcesSlide({ heading, sub, src, note, notes }) {
  const s = newSlide(WHITE);
  title(s, heading, sub);
  src.forEach((r, i) => {
    const y = 1.6 + i * 0.86;
    s.addShape(SH.rect, { x: 0.5, y, w: 0.08, h: 0.7, fill: { color: C[i % 5] }, line: { color: C[i % 5], width: 0 } });
    s.addText(r[0], { x: 0.75, y, w: 4.8, h: 0.7, fontFace: "Georgia", fontSize: 14, bold: true, color: INK, margin: 0, valign: "middle" });
    s.addText(r[1], { x: 5.7, y, w: 7.1, h: 0.7, fontFace: "Calibri", fontSize: 12.5, color: MUTED, margin: 0, valign: "middle" });
  });
  s.addText(note, { x: 0.5, y: 6.8, w: 12.3, h: 0.3, fontFace: "Calibri", fontSize: 11, italic: true, color: FAINT, margin: 0 });
  footer(s);
  s.addNotes(notes);
}

function closeSlide({ headline, line, ties, notes }) {
  const s = newSlide(GRAYBG);
  for (let i = 0; i < 5; i++) s.addShape(SH.rect, { x: i * 2.666, y: 0, w: 2.667, h: 0.25, fill: { color: C[i] }, line: { color: C[i], width: 0 } });
  s.addText(headline, { x: 0.7, y: 1.1, w: 11.9, h: 0.8, fontFace: "Georgia", fontSize: 27, bold: true, color: INK, margin: 0, align: "center" });
  s.addText(line, { x: 0.7, y: 2.0, w: 11.9, h: 0.5, fontFace: "Calibri", fontSize: 18, color: MUTED, margin: 0, align: "center" });
  ties.forEach((t, i) => {
    const x = 0.7 + i * 4.0;
    s.addShape(SH.rect, { x, y: 2.9, w: 3.8, h: 1.7, fill: { color: WHITE }, line: { color: t[2], width: 1.5 } });
    s.addText(t[0], { x: x + 0.2, y: 2.98, w: 3.4, h: 0.4, fontFace: "Georgia", fontSize: 17, bold: true, color: t[2], margin: 0, valign: "middle" });
    s.addText(t[1], { x: x + 0.2, y: 3.42, w: 3.4, h: 1.1, fontFace: "Calibri", fontSize: 12.5, color: INK, margin: 0, valign: "top" });
  });
  s.addShape(SH.rect, { x: 0.7, y: 5.0, w: 11.9, h: 1.85, fill: { color: WHITE }, line: { color: RULE, width: 1 } });
  s.addText(
    [
      { text: "John Kayode-Abusi", options: { bold: true, fontSize: 18, fontFace: "Georgia", color: INK, breakLine: true } },
      { text: TAG, options: { fontSize: 12.5, color: MUTED, breakLine: true } },
      { text: "linkedin.com/in/johnkayode-abusi   ·   YouTube: @SecureTechWithJKA   ·   Spotify: BlackGreyWhite Cybersec Podcast", options: { fontSize: 12.5, color: C[0], bold: true } },
    ],
    { x: 1.0, y: 5.1, w: 11.3, h: 1.65, fontFace: "Calibri", margin: 0, valign: "middle", paraSpaceAfter: 6 }
  );
  s.addNotes(notes);
}

module.exports = { L, C, T, TAG, bullets, titleSlide, roadmapSlide, tilesSlide, pipelineSlide, stageSlide, matrixSlide, lanesSlide, checksSlide, phasesSlide, tieSlide, splitSlide, verifySlide, sourcesSlide, closeSlide };
