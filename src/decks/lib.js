const pptxgen = require("pptxgenjs");
const pptx = new pptxgen();
pptx.layout = "LAYOUT_WIDE"; // 13.33 x 7.5
pptx.author = "John Kayode-Abusi";
const DECK = process.env.DECK_NAME || "SAP HANA Security, End to End";
pptx.title = DECK;

const INK = "14202B", MUTED = "3F4B57", GRAYBG = "F4F6F9", RULE = "D5DCE2", WHITE = "FFFFFF", FAINT = "7A8794";
const ST = {
  1: { c: "3B39C9", t: "ECECFB", ic: "s1", name: "Account" },
  2: { c: "0A7C86", t: "E3F3F4", ic: "s2", name: "Role" },
  3: { c: "C2410C", t: "FDEEE5", ic: "s3", name: "Privilege" },
  4: { c: "15803D", t: "E4F4E9", ic: "s4", name: "Object" },
  5: { c: "B4236B", t: "FBE7F1", ic: "s5", name: "Evidence" },
};
const ICON = { 1: "user", 2: "users", 3: "lock", 4: "db", 5: "eye" };
const SH = pptx.ShapeType;
const icon = (name, color) => require("path").join(__dirname, "icons", `${name}_${color}.png`);

let slideNo = 0;
function newSlide(bg) {
  const s = pptx.addSlide();
  slideNo++;
  s.background = { color: bg || WHITE };
  return s;
}
function footer(s, fromX = 0.5) {
  s.addText("John Kayode-Abusi · Cybersecurity Engineering Practitioner   |   " + DECK, {
    x: fromX, y: 7.12, w: 8.5, h: 0.28, fontFace: "Calibri", fontSize: 9, color: FAINT, margin: 0,
  });
  s.addText(String(slideNo), { x: 12.3, y: 7.12, w: 0.6, h: 0.28, align: "right", fontFace: "Calibri", fontSize: 9, color: FAINT, margin: 0 });
}
function title(s, t, sub, x = 0.5, w = 12.3) {
  s.addText(t, { x, y: 0.35, w, h: 0.7, fontFace: "Georgia", fontSize: 28, bold: true, color: INK, margin: 0, valign: "middle" });
  if (sub) s.addText(sub, { x, y: 1.05, w, h: 0.4, fontFace: "Calibri", fontSize: 14, color: MUTED, margin: 0, valign: "top" });
}
const CH = {
  cloud: { label: "CLOUD", w: 0.66, fill: "FFD84D", color: INK },
  onprem: { label: "ON-PREM", w: 0.82, fill: INK, color: WHITE },
  both: { label: "CLOUD + ON-PREM", w: 1.4, fill: "E8ECF0", color: INK },
  legacy: { label: "LEGACY", w: 0.7, fill: "FBD5D5", color: "9B1C1C" },
  verify: { label: "† VERIFY", w: 0.78, fill: "FFF1C2", color: "7A4B00" },
  ecc: { label: "ECC", w: 0.5, fill: "E8ECF0", color: INK },
  private: { label: "PRIVATE", w: 0.72, fill: INK, color: WHITE },
  public: { label: "PUBLIC", w: 0.66, fill: "FFD84D", color: INK },
};
function chipsWidth(kinds) { return kinds.reduce((a, k) => a + CH[k].w + 0.06, 0); }
function drawChips(s, kinds, rightX, y) {
  let cur = rightX;
  [...kinds].reverse().forEach((k) => {
    const c = CH[k];
    cur -= c.w;
    s.addText(c.label, {
      x: cur, y, w: c.w, h: 0.24, shape: SH.roundRect, rectRadius: 0.12, fill: { color: c.fill },
      line: { color: k === "both" ? "B8C2CC" : c.fill, width: 0.75 }, fontFace: "Calibri", fontSize: 8.5, bold: true,
      color: c.color, align: "center", valign: "middle", margin: 0,
    });
    cur -= 0.06;
  });
}
// A feature card with name, chips, description and an optional "check it" box
function card(s, o) {
  const { x, y, w, h, color, tint, name, chips = [], desc, check, checkLabel = "Check it", checkH = 0.5, descSize = 11 } = o;
  s.addShape(SH.rect, { x, y, w, h, fill: { color: WHITE }, line: { color: RULE, width: 1 } });
  s.addShape(SH.rect, { x, y, w: 0.08, h, fill: { color }, line: { color, width: 0 } });
  const cw = chipsWidth(chips);
  s.addText(name, { x: x + 0.22, y: y + 0.08, w: w - 0.34 - cw, h: 0.32, fontFace: "Courier New", fontSize: 12, bold: true, color, margin: 0, valign: "middle" });
  if (chips.length) drawChips(s, chips, x + w - 0.12, y + 0.12);
  const hasCheck = !!check;
  const dh = h - 0.45 - (hasCheck ? checkH + 0.14 : 0.1);
  s.addText(desc, { x: x + 0.22, y: y + 0.42, w: w - 0.36, h: dh, fontFace: "Calibri", fontSize: descSize, color: INK, margin: 0, valign: "top" });
  if (hasCheck) {
    s.addShape(SH.rect, { x: x + 0.22, y: y + h - checkH - 0.1, w: w - 0.34, h: checkH, fill: { color: tint }, line: { color: tint, width: 0 } });
    s.addText(
      [
        { text: checkLabel + "  ", options: { bold: true, fontFace: "Calibri", color } },
        { text: check, options: { fontFace: "Courier New", color: INK } },
      ],
      { x: x + 0.3, y: y + h - checkH - 0.1, w: w - 0.5, h: checkH, fontSize: 10, margin: 0, valign: "middle" }
    );
  }
}
function panel(s, n, question, problem, doors, iconName, opts = {}) {
  const st = ST[opts.colorIdx || n], total = opts.total || 5;
  s.addShape(SH.rect, { x: 0, y: 0, w: 4.0, h: 7.5, fill: { color: st.c }, line: { color: st.c, width: 0 } });
  s.addShape(SH.ellipse, { x: 0.5, y: 0.45, w: 0.85, h: 0.85, fill: { color: WHITE }, line: { color: WHITE, width: 0 } });
  s.addImage({ path: icon(iconName || ICON[n], st.ic), x: 0.72, y: 0.67, w: 0.41, h: 0.41 });
  s.addText(opts.label || `STAGE ${n} OF 5`, { x: 0.5, y: 1.5, w: 3.2, h: 0.28, fontFace: "Calibri", fontSize: 11, bold: true, color: WHITE, charSpacing: 3, margin: 0 });
  s.addText(question, { x: 0.5, y: 1.82, w: 3.2, h: 1.35, fontFace: "Georgia", fontSize: 21, bold: true, color: WHITE, margin: 0, valign: "top" });
  s.addText("THE BUSINESS PROBLEM", { x: 0.5, y: 3.3, w: 3.2, h: 0.25, fontFace: "Calibri", fontSize: 10, bold: true, color: WHITE, charSpacing: 2, margin: 0 });
  s.addText(problem, { x: 0.5, y: 3.58, w: 3.2, h: 1.55, fontFace: "Calibri", fontSize: 12.5, color: WHITE, margin: 0, valign: "top" });
  s.addText("FRONT DOORS", { x: 0.5, y: 5.2, w: 3.2, h: 0.25, fontFace: "Calibri", fontSize: 10, bold: true, color: WHITE, charSpacing: 2, margin: 0 });
  s.addText(
    doors.map((d, i) => ({ text: d, options: { bullet: { indent: 12 }, breakLine: i < doors.length - 1 } })),
    { x: 0.5, y: 5.47, w: 3.25, h: 1.3, fontFace: "Calibri", fontSize: 11.5, color: WHITE, margin: 0, valign: "top", paraSpaceAfter: 3 }
  );
  for (let i = 1; i <= total; i++) {
    s.addShape(SH.ellipse, {
      x: 0.5 + (i - 1) * 0.3, y: 7.1, w: 0.16, h: 0.16,
      fill: i === n ? { color: WHITE } : { color: st.c }, line: { color: WHITE, width: 1 },
    });
  }
}
function stageHeader(s, n, t, sub) {
  const st = ST[n];
  s.addText(t, { x: 4.4, y: 0.35, w: 8.5, h: 0.7, fontFace: "Georgia", fontSize: 26, bold: true, color: INK, margin: 0, valign: "middle" });
  s.addText(sub, { x: 4.4, y: 1.05, w: 8.5, h: 0.4, fontFace: "Calibri", fontSize: 13.5, color: MUTED, margin: 0, valign: "top" });
}
function strip(s, x, y, w, h, label, text, color, tint) {
  s.addShape(SH.rect, { x, y, w, h, fill: { color: tint }, line: { color: tint, width: 0 } });
  s.addShape(SH.rect, { x, y, w: 0.08, h, fill: { color }, line: { color, width: 0 } });
  s.addText(
    [
      { text: label + "  ", options: { bold: true, color } },
      { text, options: { color: INK } },
    ],
    { x: x + 0.22, y, w: w - 0.34, h, fontFace: "Calibri", fontSize: 11.5, margin: 0, valign: "middle" }
  );
}
function arrow(s, x, y, color = FAINT, w = 0.28, h = 0.26) {
  s.addShape(SH.rightArrow, { x, y, w, h, fill: { color }, line: { color, width: 0 } });
}
module.exports = { pptx, newSlide, footer, title, card, panel, stageHeader, strip, arrow, drawChips, chipsWidth, CH, SH, icon, ST, ICON, INK, MUTED, GRAYBG, RULE, WHITE, FAINT };
