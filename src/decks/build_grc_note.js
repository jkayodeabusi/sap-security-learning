// One slide, built standalone, then merged into the GRC/IAG deck by add_grc_note.py
// (the GRC/IAG builder itself is not in this repo).
process.env.DECK_NAME = "SAP GRC and IAG, End to End";
const X = require("./lib2.js");
const { L, C, T } = X;
const { pptx, newSlide, title, strip, SH, INK, MUTED, GRAYBG, RULE, WHITE, FAINT } = L;
const s = newSlide(WHITE);
title(s, "Landscape note †: Access Control and its successor", "Dates and names below are reported by third parties. Confirm them on SAP's own pages before you advise on timing.");
const boxes = [
  [C[0], T[0], "SAP Access Control 12.0", ["On-premise ABAP add-on you run.", "Mainstream maintenance is reported to end on 31 Dec 2027 †.", "Extended maintenance is reported through 2030 †."]],
  [C[4], T[4], "GRC for SAP HANA †", ["Also called Access Control Edition for HANA.", "Reported as the successor to Access Control 12.0.", "Reported for general availability around Q3 2026. Check whether it has shipped."]],
  [C[1], T[1], "SAP Cloud IAG", ["Cloud and hybrid counterpart, on SAP BTP.", "Not a rename of Access Control, and not a replacement for it on on-premise core risk †.", "Runs alongside Access Control through the Manage Jobs sync."]],
];
boxes.forEach((b, i) => {
  const x = 0.5 + i * 4.15;
  s.addShape(SH.rect, { x, y: 1.75, w: 3.95, h: 3.4, fill: { color: b[1] }, line: { color: b[0], width: 1.5 } });
  s.addShape(SH.rect, { x, y: 1.75, w: 3.95, h: 0.7, fill: { color: b[0] }, line: { color: b[0], width: 0 } });
  s.addText(b[2], { x: x + 0.2, y: 1.75, w: 3.55, h: 0.7, fontFace: "Georgia", fontSize: 17, bold: true, color: WHITE, margin: 0, valign: "middle" });
  s.addText(b[3].map((t, j) => ({ text: t, options: { bullet: { indent: 12 }, breakLine: j < b[3].length - 1 } })), { x: x + 0.2, y: 2.65, w: 3.55, h: 2.4, fontFace: "Calibri", fontSize: 13.5, color: INK, margin: 0, valign: "top", paraSpaceAfter: 9 });
});
s.addText("THEREFORE THE CONSULTANT MUST", { x: 0.5, y: 5.35, w: 12.3, h: 0.25, fontFace: "Calibri", fontSize: 10, bold: true, color: INK, charSpacing: 2, margin: 0 });
["Ask which product the client runs today, and which release.", "Plan the move to the successor early, and keep rules and mitigations portable.", "Keep both products in scope while they run side by side."].forEach((t, i) => {
  const x = 0.5 + i * 4.15, col = [C[0], C[1], C[2]][i];
  s.addShape(SH.rect, { x, y: 5.65, w: 3.95, h: 0.95, fill: { color: GRAYBG }, line: { color: RULE, width: 1 } });
  s.addShape(SH.rect, { x, y: 5.65, w: 0.08, h: 0.95, fill: { color: col }, line: { color: col, width: 0 } });
  s.addText(t, { x: x + 0.25, y: 5.65, w: 3.6, h: 0.95, fontFace: "Calibri", fontSize: 12.5, color: INK, margin: 0, valign: "middle" });
});
s.addText("Sources: SAPinsider and IBsolution. Not confirmed on SAP's own pages.", { x: 0.5, y: 6.72, w: 12.3, h: 0.28, fontFace: "Calibri", fontSize: 11, italic: true, color: FAINT, margin: 0 });
s.addText("John Kayode-Abusi · Cybersecurity Engineering Practitioner   |   " + process.env.DECK_NAME, { x: 0.5, y: 7.12, w: 8.5, h: 0.28, fontFace: "Calibri", fontSize: 9, color: FAINT, margin: 0 });
s.addText("0", { x: 12.3, y: 7.12, w: 0.6, h: 0.28, align: "right", fontFace: "Calibri", fontSize: 9, color: FAINT, margin: 0 });
s.addNotes("A landscape note, marked with a dagger because it rests on third-party reporting. Access Control 12.0 is the on-premise product. Its mainstream maintenance is reported to end on 31 December 2027, with extended maintenance reported through 2030. A successor, called GRC for SAP HANA or Access Control Edition for HANA, was reported for general availability around the third quarter of 2026, so check whether it has shipped. SAP Cloud IAG is the cloud and hybrid counterpart. It is not a rename and not a replacement for on-premise core risk. The advice for a client: know the product and release, plan the move early, and keep both in scope while they run together.");
pptx.writeFile({ fileName: process.argv[2] || "/tmp/grc_note.pptx" }).then((f) => console.log("wrote", f));
