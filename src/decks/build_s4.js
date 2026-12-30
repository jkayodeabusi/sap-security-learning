process.env.DECK_NAME = "Security in S/4HANA, End to End";
const X = require("./lib2.js");
const { L, C, T, TAG, bullets, roadmapSlide, tilesSlide, checksSlide, phasesSlide, tieSlide, splitSlide, verifySlide, sourcesSlide, closeSlide } = X;
const { pptx, newSlide, footer, title, card, panel, stageHeader, strip, arrow, drawChips, SH, icon, INK, MUTED, GRAYBG, RULE, WHITE, FAINT } = L;

const JOBS = [
  { n: 1, q: "Who may do what?", icon: "user", short: "Identity and authorization",
    biz: "Give each person the access their job needs, and prove it", doors: "SAP GUI · Fiori (Public)",
    problem: "A new accounts-payable clerk starts Monday. She needs exactly the access her job requires, and an auditor must later be able to see why she has it.",
    panelDoors: ["SAP GUI: type a transaction code, such as /nSU01, in the command field", "Fiori Launchpad on Public Cloud: see the next slide"],
    sub: "Six tools to build, review and explain access.", tools: 8,
    cards: [
      ["SU01", ["ecc", "private"], "Create and maintain user accounts.", "SAP GUI: /nSU01"],
      ["PFCG", ["ecc", "private"], "Build roles from authorization objects. SAP ships business role templates to start from.", "SAP GUI: /nPFCG"],
      ["SU24 and SU25", ["ecc", "private"], "Decide which authorization checks a transaction proposes into roles, and refresh them after upgrades.", "SAP GUI: /nSU24 and /nSU25"],
      ["SUIM", ["ecc", "private"], "Report on who holds which roles. The first stop for an access review.", "SAP GUI: /nSUIM"],
      ["SU53, STAUTHTRACE, ST01", ["ecc", "private"], "Explain why a user was refused: the last failed check, or a full trace of every check.", "Run it right after the failure, as the same user"],
      ["SECPOL", ["private"], "Password and logon rules per group of users.", "SAP GUI: /nSECPOL"],
    ],
    strip: ["Rule of thumb", "Grant to roles, never to people. Use SU53 right after a failed check, as the same user."],
    notes: "Job one is the one everybody knows: who may do what. SU01 creates the user, PFCG builds the role, SU24 and SU25 control what the role proposes, SUIM is the report you run for an access review, and SU53, STAUTHTRACE and ST01 explain a refusal. SECPOL sets password rules per group. Say the clerk story out loud: the access she needs, and the proof an auditor can read later. On Public Cloud the same job is done in Fiori, which is the next slide." },
  { n: 2, q: "How do they connect?", icon: "link", short: "Authentication and connections",
    biz: "Keep unwanted callers out, encrypt every connection", doors: "SAP GUI",
    problem: "A bank interface and a partner portal need to call S/4HANA. Everything else must be kept out, and every connection must be encrypted.",
    panelDoors: ["SAP GUI. SAML2 and SOAUTH2 then open in a browser", "Public Cloud: SAP manages these settings"],
    sub: "Five tools for sign-in, encryption and callers.", tools: 5,
    cards: [
      ["SNC, STRUST, SM59 †", ["ecc", "private"], "SNC encrypts GUI and RFC sessions. STRUST holds certificates. SM59 defines RFC destinations.", "SAP GUI: /nSNCWIZARD, /nSTRUST, /nSM59"],
      ["SAML2 and SOAUTH2 †", ["private"], "Single sign-on with your identity provider, and OAuth 2.0 for API access.", "SAP GUI: /nSAML2 and /nSOAUTH2. Both open in a browser"],
      ["UCON", ["private"], "Allowlist the RFC functions and HTTP services outside callers may use. HTTP allowlist on by default since 2021.", "SAP GUI: /nUCONCOCKPIT and /nUCON_CHW"],
      ["Gateway files, MS ACL †", ["ecc", "private"], "Control which programs may register with or start through the RFC gateway, and which hosts reach the message server.", "Gateway monitor (SMGW). The files sit on the server"],
      ["S_RFC object", ["ecc", "private"], "Limits who may call which RFC functions, even over a trusted connection.", "SAP GUI: add it to roles in PFCG"],
    ],
    strip: ["Rule of thumb", "Allowlist what outside callers may reach (UCON). Encrypt what they send (SNC, TLS)."],
    notes: "Job two is about the door. Who may call in, and is the channel encrypted. SNC, STRUST and SM59 are the classic trio. SAML2 and SOAUTH2 give single sign-on and API access. UCON is the allowlist: since 2021 the HTTP allowlist is on by default. Gateway and message server access control files sit on the server, so you work with Basis. S_RFC still matters even on a trusted connection. The tools marked with a dagger are standard but I did not re-check them against the 2025 documentation." },
  { n: 3, q: "Is it hardened?", icon: "shield", short: "Hardening and secure by default",
    biz: "Remove the risk of default settings", doors: "SAP GUI · guides",
    problem: "A new system goes live with default settings. How exposed is it on day one, and how do you keep it that way?",
    panelDoors: ["SAP GUI, plus SAP's published security guides", "Public Cloud: SAP sets these, and customers cannot switch the audit log off"],
    sub: "Three tools, and a habit: record every deviation.", tools: 3,
    cards: [
      ["RZ10, RZ11 parameters †", ["ecc", "private"], "Password rules, logon limits and TLS behavior. SAP publishes recommended secure-by-default values.", "SAP GUI: /nRZ10 and /nRZ11"],
      ["Secure-by-default", ["private", "public"], "Newer releases ship stronger passwords, tighter RFC protection, the UCON HTTP allowlist, and audit logging switched on.", "Delivered with the release. Read the Security Guide"],
      ["Transport protection †", ["private"], "Secure transport defaults (2021), and roles delivered through transports so an import cannot grant higher access (2023).", "SAP GUI: transport management (STMS)"],
    ],
    strip: ["Rule of thumb", "Defaults are a risk. Start from SAP's secure-by-default values and record every deviation."],
    notes: "Job three is hardening. A system that goes live on defaults is exposed on day one. Profile parameters are where password rules and TLS behavior live. SAP now ships stronger defaults and publishes them, so the first question is where your system differs. Transport protection matters because transports move roles and code. On Public Cloud SAP sets these values and the audit log cannot be switched off by the customer." },
  { n: 4, q: "What was recorded?", icon: "list", short: "Logging and audit",
    biz: "Show who did what, and when", doors: "SAP GUI · HANA · Fiori (Public)",
    problem: "An auditor asks who changed vendor bank details last quarter, and an incident team needs a timeline of what happened.",
    panelDoors: ["SAP GUI and HANA tooling", "Fiori Launchpad on Public Cloud"],
    sub: "Five sources of evidence, from application to database.", tools: 5,
    cards: [
      ["Security Audit Log", ["ecc", "private"], "RSAU_CONFIG sets it up, RSAU_READ_LOG reads it. From SAP_BASIS 7.55 they replace SM19 and SM20 (still used on ECC).", "SAP GUI: /nRSAU_CONFIG and /nRSAU_READ_LOG"],
      ["RSAU_API_GET_LOG_DATA", ["private"], "Pull audit events out to a SIEM.", "No screen. An RFC function your SIEM connector calls"],
      ["Table change log, ICM †", ["ecc", "private"], "Record changes to chosen tables, and requests to the web server.", "SAP GUI: /nSCU3 and /nSMICM"],
      ["HANA audit log", ["private"], "Database-level access records. Basic policies are on by default under S/4HANA.", "HANA Cockpit or database tools. Private Cloud: depends on your RISE setup"],
      ["Audit apps F4204, F5461", ["public"], "Display Security Audit Log and Display Static System Audit give auditors their evidence. SAP keeps the logs on.", "Fiori Launchpad: search the app name"],
    ],
    strip: ["Rule of thumb", "An audit log nobody forwards is only storage. Send it to your SIEM."],
    notes: "Job four is evidence. The Security Audit Log is the core: RSAU_CONFIG to configure, RSAU_READ_LOG to read, and from SAP_BASIS 7.55 it replaces SM19 and SM20. RSAU_API_GET_LOG_DATA is how a SIEM pulls events out. Table change logging answers who changed which table. The HANA audit log sits below the application. On Public Cloud, two Fiori apps give auditors what they need and SAP keeps the logs on." },
  { n: 5, q: "Who saw sensitive data?", icon: "eye", short: "Data protection",
    biz: "Mask, track and delete sensitive data", doors: "SAP GUI · HANA tooling",
    problem: "A customer asks for their personal data to be deleted, and call-center agents can see full payment card numbers.",
    panelDoors: ["SAP GUI and HANA tooling", "Public Cloud: SAP runs the database layer"],
    sub: "Five tools: mask, log, retain and delete.", tools: 5,
    cards: [
      ["Read Access Logging", ["private"], "Logs who read configured sensitive fields, tied to a stated business purpose.", "SAP GUI: /nSRALMANAGER"],
      ["UI masking and logging", ["private"], "Mask values on screen unless authorized, and record what users displayed. SAP add-ons: check licensing.", "SAP GUI: SAP Easy Access, Cross-Application Components"],
      ["SAP ILM", ["private"], "Block, retain and delete personal data when its purpose ends.", "SAP GUI: the ILM entries in the SAP Easy Access menu"],
      ["Payment card protection", ["private"], "Security level \"Masked Display, and Encrypted When Saved\", with an access log of unmasked views.", "SAP GUI: payment card settings in SPRO"],
      ["HANA masking, encryption", ["private"], "Mask or anonymize in the database and encrypt at rest. On Public Cloud, SAP runs this layer.", "HANA Cockpit or database tools"],
    ],
    strip: ["Rule of thumb", "Mask for people, log for accountability, delete for purpose. Check licensing for the add-ons."],
    notes: "Job five is data protection, which is three verbs: mask, log, delete. Read Access Logging records who read a sensitive field and why. UI masking hides values on screen from people who do not need them. ILM blocks and deletes personal data when the purpose ends. Payment card protection has its own security level and an access log. The database adds masking and encryption. Several of these are separately licensed, so check before promising them." },
  { n: 6, q: "Is the code safe?", icon: "tool", short: "Code security",
    biz: "Stop custom code from bypassing controls", doors: "Eclipse ADT · SAP GUI",
    problem: "A custom report skips the authorization check, so anyone who can run it sees everything.",
    panelDoors: ["Eclipse ADT, the developer tool", "SAP GUI: /nATC and /nSCI"],
    sub: "Two checks that belong before the transport.", tools: 2,
    cards: [
      ["ATC and Code Inspector", ["private", "public"], "Run quality and security checks on custom code before it moves on to production.", "Eclipse ADT, or SAP GUI: /nATC and /nSCI"],
      ["SLIN_SEC and CVA", ["private", "public"], "Find injection flaws and missing authorization checks. Enable in report RSLIN_SEC_LICENSE_SETUP. A license is needed outside Public Cloud.", "Eclipse ADT, or through ATC"],
    ],
    strip: ["Rule of thumb", "Check custom code before transport, not after an incident."],
    notes: "Job six is the one people forget: custom code. A report that skips its authorization check bypasses every role you built. ATC and Code Inspector run the checks. SLIN_SEC and the Code Vulnerability Analyzer look for injection and missing authorization checks. Outside Public Cloud the analyzer needs a license. Make the check part of the transport path." },
  { n: 7, q: "Is it patched?", icon: "alert", short: "Patching and configuration analysis",
    biz: "Close new vulnerabilities, catch drift", doors: "Support Portal · Solution Manager",
    problem: "SAP released a critical security note on Tuesday. Is our system exposed, and has its configuration drifted from the baseline?",
    panelDoors: ["SAP Support Portal and Solution Manager", "Public Cloud: SAP applies the fixes"],
    sub: "Three sources: notes, monitoring and open-source checks.", tools: 3,
    cards: [
      ["Patch Day notes", ["ecc", "private", "public"], "SAP publishes security notes on the second Tuesday of every month.", "SAP Support Portal: the security notes page"],
      ["Solution Manager tools", ["ecc", "private"], "Early Watch Alert, Security Optimization Service, System Recommendations, Configuration Validation and a security dashboard.", "A separate Solution Manager system. It is not inside S/4HANA"],
      ["SAP security services tools", ["private"], "Open-source SAP reports that check settings, such as recommended profile parameter values.", "GitHub: SAP-samples/security-services-tools"],
    ],
    strip: ["Rule of thumb", "Patch Day is monthly. Set the review date once, then keep it."],
    notes: "Job seven closes the loop. Security notes arrive on the second Tuesday of every month. Solution Manager is a separate system that monitors, recommends and validates configuration against a baseline. The open-source security services tools are a quick way to compare settings with SAP's recommended values. On Public Cloud SAP applies the fixes, so the job shifts to knowing what changed." },
];

const ED = { ecc: "—", };

// ---------- 1. title
(function () {
  const s = newSlide(WHITE);
  for (let i = 0; i < 5; i++) s.addShape(SH.rect, { x: 0, y: i * 1.5, w: 0.35, h: 1.5, fill: { color: C[i] }, line: { color: C[i], width: 0 } });
  s.addText("S/4HANA SECURITY", { x: 0.9, y: 0.9, w: 7.2, h: 0.35, fontFace: "Calibri", fontSize: 14, bold: true, color: MUTED, charSpacing: 4, margin: 0 });
  s.addText("Seven jobs, not one tool", { x: 0.9, y: 1.35, w: 7.4, h: 1.7, fontFace: "Georgia", fontSize: 42, bold: true, color: INK, margin: 0, valign: "top" });
  s.addText("Security in S/4HANA, end to end: the tools and services, how to open each one, the business problems they solve, and how they tie to HANA, BTP and governance.", { x: 0.9, y: 3.2, w: 6.9, h: 1.4, fontFace: "Calibri", fontSize: 16, color: MUTED, margin: 0, valign: "top" });
  s.addText("Standalone edition · annotated · built for practitioners", { x: 0.9, y: 4.8, w: 6.9, h: 0.35, fontFace: "Calibri", fontSize: 13, italic: true, color: FAINT, margin: 0 });
  s.addText([{ text: "John Kayode-Abusi", options: { bold: true, color: INK, breakLine: true } }, { text: TAG, options: { color: MUTED } }],
    { x: 0.9, y: 5.85, w: 7.4, h: 0.95, fontFace: "Calibri", fontSize: 12.5, margin: 0, valign: "top" });
  JOBS.forEach((j, i) => {
    const y = 0.55 + i * 0.86, col = C[i % 5], tint = T[i % 5], px = 8.75;
    s.addShape(SH.roundRect, { x: px, y, w: 3.9, h: 0.7, rectRadius: 0.12, fill: { color: tint }, line: { color: col, width: 1.5 } });
    s.addShape(SH.ellipse, { x: px + 0.15, y: y + 0.11, w: 0.48, h: 0.48, fill: { color: col }, line: { color: col, width: 0 } });
    s.addText(String(j.n), { x: px + 0.15, y: y + 0.11, w: 0.48, h: 0.48, fontFace: "Georgia", fontSize: 16, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
    s.addText(j.q, { x: px + 0.8, y: y + 0.04, w: 3.0, h: 0.34, fontFace: "Georgia", fontSize: 16, bold: true, color: col, margin: 0, valign: "middle" });
    s.addText(j.short, { x: px + 0.8, y: y + 0.38, w: 3.0, h: 0.26, fontFace: "Calibri", fontSize: 11.5, color: MUTED, margin: 0, valign: "middle" });
  });
  s.addText("31 tools  ·  6 front doors  ·  3 editions", { x: 8.75, y: 6.62, w: 3.9, h: 0.3, fontFace: "Calibri", fontSize: 12, bold: true, color: INK, align: "center", margin: 0 });
  s.addNotes("Open by stating the one idea: S/4HANA security is seven jobs, not one tool. This deck is standalone. Each job answers a business problem, has its own tools, is opened from its own front door, and depends on the edition. The seven job names are my own framing, built from SAP's security guides and learning content. They are not an SAP taxonomy.");
})();

roadmapSlide({
  items: [
    ["The model", "Seven jobs, three editions, six front doors. Every S/4HANA security tool fits one job, so you always know where a gap lives.", "Slides 3–5"],
    ["The tools", "Each job in turn: the business problem, the tools, how to open each one, and which editions have it.", "Slides 6–15"],
    ["The job", "Where to start, what to check in the first hour, and what a security consultant is expected to deliver.", "Slides 16–18"],
    ["The tie", "How S/4HANA connects to HANA, BTP and governance, and who does what on RISE and Public Cloud.", "Slides 19–22"],
  ],
  conv: "† marks a claim I could not fully confirm. Chips mark the edition: ECC, PRIVATE (on-premise and RISE Private Cloud) and PUBLIC (S/4HANA Cloud Public Edition).",
  notes: "Four deliverables: the model, the tools, the job and the tie. Point out the dagger convention. Anything I could not fully confirm is marked, and the verification slide lists them. The edition chips on every tool card are the other thing to learn early.",
});

// ---------- 3. seven jobs overview
(function () {
  const s = newSlide(WHITE);
  title(s, "S/4HANA security is seven jobs, not one tool", "Each job answers a business problem, uses its own tools, and is opened from its own front door.");
  JOBS.forEach((j, i) => {
    const col = C[i % 5], tint = T[i % 5], cx = i % 4, cy = Math.floor(i / 4);
    const x = 0.5 + cx * 3.1, y = 1.75 + cy * 2.55;
    s.addShape(SH.rect, { x, y, w: 2.9, h: 2.35, fill: { color: tint }, line: { color: col, width: 1.5 } });
    s.addShape(SH.rect, { x, y, w: 2.9, h: 0.08, fill: { color: col }, line: { color: col, width: 0 } });
    s.addShape(SH.ellipse, { x: x + 0.2, y: y + 0.25, w: 0.55, h: 0.55, fill: { color: col }, line: { color: col, width: 0 } });
    s.addText(String(j.n), { x: x + 0.2, y: y + 0.25, w: 0.55, h: 0.55, fontFace: "Georgia", fontSize: 18, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
    s.addText(j.q, { x: x + 0.9, y: y + 0.2, w: 1.9, h: 0.65, fontFace: "Georgia", fontSize: 16, bold: true, color: col, margin: 0, valign: "middle" });
    s.addText("BUSINESS PROBLEM", { x: x + 0.2, y: y + 1.0, w: 2.5, h: 0.22, fontFace: "Calibri", fontSize: 9, bold: true, color: FAINT, charSpacing: 2, margin: 0 });
    s.addText(j.biz, { x: x + 0.2, y: y + 1.25, w: 2.55, h: 0.95, fontFace: "Calibri", fontSize: 13, color: INK, margin: 0, valign: "top" });
  });
  const x = 0.5 + 3 * 3.1, y = 1.75 + 2.55;
  s.addShape(SH.rect, { x, y, w: 2.9, h: 2.35, fill: { color: INK }, line: { color: INK, width: 0 } });
  s.addText("Three editions decide which tools you can use", { x: x + 0.2, y: y + 0.2, w: 2.5, h: 1.0, fontFace: "Georgia", fontSize: 15, bold: true, color: WHITE, margin: 0, valign: "top" });
  s.addText("ECC, Private (on-premise and RISE Private Cloud), and Public Cloud. The next slides show each job in turn.", { x: x + 0.2, y: y + 1.25, w: 2.55, h: 1.0, fontFace: "Calibri", fontSize: 12.5, color: WHITE, margin: 0, valign: "top" });
  footer(s);
  s.addNotes("Walk left to right. For each job say the question, then the business problem in one breath. Do not explain tools yet. The point of this slide is that the audience can name the seven jobs. The dark tile is the second thing to remember: edition decides which tools exist.");
})();

// ---------- 4. how to read
(function () {
  const s = newSlide(WHITE);
  title(s, "How to read the rest of the deck", "Three editions, six front doors, and what every job slide gives you.");
  s.addText("THREE EDITIONS", { x: 0.5, y: 1.6, w: 4.0, h: 0.25, fontFace: "Calibri", fontSize: 10, bold: true, color: INK, charSpacing: 2, margin: 0 });
  [["ecc", "ECC", "SAP ERP 6.0, the classic predecessor. Shown only where the same tool exists there."],
   ["private", "Private", "S/4HANA on-premise and RISE Private Cloud. Full SAP GUI and the classic ABAP tools."],
   ["public", "Public", "S/4HANA Cloud Public Edition. Fiori apps only, and SAP manages the system settings."]].forEach((e, i) => {
    const y = 1.95 + i * 1.12;
    s.addShape(SH.rect, { x: 0.5, y, w: 4.0, h: 1.0, fill: { color: GRAYBG }, line: { color: RULE, width: 1 } });
    drawChips(s, [e[0]], 4.35, y + 0.1);
    s.addText(e[1], { x: 0.7, y: y + 0.05, w: 2.0, h: 0.35, fontFace: "Georgia", fontSize: 16, bold: true, color: INK, margin: 0, valign: "middle" });
    s.addText(e[2], { x: 0.7, y: y + 0.4, w: 3.7, h: 0.58, fontFace: "Calibri", fontSize: 11.5, color: INK, margin: 0, valign: "top" });
  });
  s.addText("SIX FRONT DOORS", { x: 4.9, y: 1.6, w: 4.0, h: 0.25, fontFace: "Calibri", fontSize: 10, bold: true, color: INK, charSpacing: 2, margin: 0 });
  [["SAP GUI", "Desktop client. Type a transaction code such as /nSU01 in the command field."],
   ["Fiori Launchpad", "Browser. Search for the app name."],
   ["HANA tooling", "HANA Cockpit or database tools, for the database layer."],
   ["Eclipse ADT", "The developer tool, used for code checks."],
   ["Solution Manager", "A separate monitoring system."],
   ["SAP Support Portal", "A website that publishes security notes."]].forEach((d, i) => {
    const col = i % 2, row = Math.floor(i / 2), x = 4.9 + col * 4.05, y = 1.95 + row * 1.12;
    s.addShape(SH.rect, { x, y, w: 3.9, h: 1.0, fill: { color: T[i % 5] }, line: { color: C[i % 5], width: 1.2 } });
    s.addText(d[0], { x: x + 0.15, y: y + 0.06, w: 3.6, h: 0.32, fontFace: "Georgia", fontSize: 14, bold: true, color: C[i % 5], margin: 0, valign: "middle" });
    s.addText(d[1], { x: x + 0.15, y: y + 0.4, w: 3.6, h: 0.56, fontFace: "Calibri", fontSize: 11.5, color: INK, margin: 0, valign: "top" });
  });
  s.addText("EVERY JOB SLIDE HAS", { x: 0.5, y: 5.45, w: 4.0, h: 0.25, fontFace: "Calibri", fontSize: 10, bold: true, color: INK, charSpacing: 2, margin: 0 });
  ["The business problem, in plain words", "The tools, and what each one does", "How to open each tool", "Which editions have it"].forEach((t, i) => {
    const x = 0.5 + i * 3.1;
    s.addShape(SH.ellipse, { x, y: 5.8, w: 0.42, h: 0.42, fill: { color: C[i] }, line: { color: C[i], width: 0 } });
    s.addText(String(i + 1), { x, y: 5.8, w: 0.42, h: 0.42, fontFace: "Georgia", fontSize: 14, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
    s.addText(t, { x: x + 0.52, y: 5.72, w: 2.4, h: 0.6, fontFace: "Calibri", fontSize: 12.5, color: INK, margin: 0, valign: "middle" });
  });
  s.addText("† marks a standard tool that was not re-checked against the 2025 documentation.", { x: 0.5, y: 6.55, w: 12.3, h: 0.3, fontFace: "Calibri", fontSize: 11, italic: true, color: FAINT, margin: 0 });
  footer(s);
  s.addNotes("Spend one minute here. Editions matter because Public Cloud has no SAP GUI. Front doors matter because the same job is opened in different places depending on the edition. Show the four things every job slide gives you, so the audience knows what to look for.");
})();

// ---------- 5. ecosystem matrix
(function () {
  const s = newSlide(WHITE);
  title(s, "The whole ecosystem on one page", "Read across: the problem, where you open the tools, and what each edition gives you.");
  const ED_MARK = { 1: ["You", "You", "You"], 2: ["You", "You", "SAP"], 3: ["You", "You", "SAP"], 4: ["You", "You", "You"], 5: ["–", "You", "SAP"], 6: ["–", "You", "You"], 7: ["You", "You", "SAP"] };
  const hdr = (t, al) => ({ text: t, options: { bold: true, color: WHITE, fill: { color: INK }, fontFace: "Calibri", fontSize: 11.5, valign: "middle", align: al || "left" } });
  const cell = (t, o = {}) => ({ text: t, options: Object.assign({ fontFace: "Calibri", fontSize: 11, color: INK, valign: "middle" }, o) });
  const mark = (m) => cell(m, { align: "center", bold: true, color: m === "You" ? "15803D" : m === "SAP" ? "7A4B00" : FAINT, fill: { color: m === "You" ? "E4F4E9" : m === "SAP" ? "FFF1C2" : WHITE } });
  const rows = JOBS.map((j, i) => [
    cell(`${j.n}  ${j.q}\n${j.tools} tools`, { bold: true, color: C[i % 5] }),
    cell(j.biz), cell(j.doors),
    mark(ED_MARK[j.n][0]), mark(ED_MARK[j.n][1]), mark(ED_MARK[j.n][2]),
  ]);
  s.addTable([[hdr("JOB"), hdr("BUSINESS PROBLEM"), hdr("FRONT DOORS"), hdr("ECC", "center"), hdr("PRIVATE", "center"), hdr("PUBLIC", "center")], ...rows],
    { x: 0.5, y: 1.55, w: 12.3, colW: [2.6, 4.0, 2.7, 1.0, 1.0, 1.0], rowH: [0.38, 0.62, 0.62, 0.62, 0.62, 0.62, 0.62, 0.62], border: { type: "solid", pt: 0.75, color: RULE }, margin: [0.04, 0.1, 0.04, 0.1] });
  s.addText([
    { text: "You  ", options: { bold: true, color: "15803D" } }, { text: "you operate the tools.   ", options: { color: INK } },
    { text: "SAP  ", options: { bold: true, color: "7A4B00" } }, { text: "SAP operates it for you.   ", options: { color: INK } },
    { text: "–  ", options: { bold: true, color: FAINT } }, { text: "no tool listed for that edition.", options: { color: INK } },
  ], { x: 0.5, y: 6.65, w: 12.3, h: 0.3, fontFace: "Calibri", fontSize: 11.5, margin: 0 });
  footer(s);
  s.addNotes("This is the slide to leave on screen during questions. Each row is one job. Read across: the business problem, where you open the tools, and what each edition gives you. A You means you operate the tools in that edition. SAP means SAP operates it for you. A dash means no tool is listed for that edition. Thirty-one tools in total.");
})();

// ---------- 6+. job slides
function jobSlide(j) {
  const s = newSlide(WHITE);
  panel(s, j.n, j.q, j.problem, j.panelDoors, j.icon, { label: `JOB ${j.n} OF 7`, total: 7, colorIdx: ((j.n - 1) % 5) + 1 });
  const col = C[(j.n - 1) % 5], tint = T[(j.n - 1) % 5];
  stageHeader(s, 1, j.short, j.sub);
  const many = j.cards.length >= 5, top = many ? 1.5 : 1.6, gap = many ? 0.15 : 0.2, bottom = 6.95 - 0.55 - 0.12;
  const cols = j.cards.length <= 3 ? 1 : 2, rows = Math.ceil(j.cards.length / cols);
  const cw = (8.5 - gap * (cols - 1)) / cols, ch = (bottom - top - gap * (rows - 1)) / rows;
  j.cards.forEach((c, i) => {
    const x = 4.4 + (i % cols) * (cw + gap), y = top + Math.floor(i / cols) * (ch + gap);
    card(s, { x, y, w: cw, h: Math.min(ch, 1.75), color: col, tint, name: c[0], chips: c[1], desc: c[2], check: c[3], checkLabel: "Open it", checkH: 0.5, descSize: many ? 10.5 : 11 });
  });
  strip(s, 4.4, 6.95 - 0.55, 8.5, 0.55, j.strip[0], j.strip[1], col, tint);
  footer(s, 4.4);
  s.addNotes(j.notes);
}
jobSlide(JOBS[0]);

// Job 1 on Public Cloud
(function () {
  const s = newSlide(WHITE);
  panel(s, 1, "Who may do what, on Public Cloud", "Public Cloud has no SAP GUI. The same clerk is set up through business roles in Fiori apps instead.",
    ["Fiori Launchpad: search for the app name in the launchpad search bar", "There is no SAP GUI on Public Cloud"], "user", { label: "JOB 1 OF 7", total: 7, colorIdx: 1 });
  stageHeader(s, 1, "Identity and authorization · Public Cloud", "Fiori apps that stand in for SU01, PFCG and the trace tools.");
  const cards = [
    ["Maintain Business Roles F1492", ["private", "public"], "Build business roles from templates and catalogs, then assign them to users. This is how Public Cloud replaces PFCG.", "Fiori Launchpad: search the app name"],
    ["Business Users, Role Templates", ["public"], "Business Users, Role Templates, Restriction Types and Authorization Trace. Public Cloud apps that stand in for SU01 and the trace tools. Also Display IAM Apps and the IAM Information System.", "Fiori Launchpad: search the app name. IAM apps are assigned through business roles"],
  ];
  cards.forEach((c, i) => card(s, { x: 4.4, y: 1.6 + i * 1.95, w: 8.5, h: 1.8, color: C[0], tint: T[0], name: c[0], chips: c[1], desc: c[2], check: c[3], checkLabel: "Open it", checkH: 0.5, descSize: 12 }));
  strip(s, 4.4, 5.65, 8.5, 0.55, "Rule of thumb", "Same job, different front door: the clerk gets a business role, not a PFCG role.", C[0], T[0]);
  s.addText("EDITIONS", { x: 4.4, y: 6.3, w: 1.2, h: 0.3, fontFace: "Calibri", fontSize: 10, bold: true, color: INK, charSpacing: 2, margin: 0, valign: "middle" });
  [["ecc", "SAP ERP 6.0", 5.5, 1.0], ["private", "On-premise and RISE Private Cloud", 7.3, 2.2], ["public", "S/4HANA Public Edition", 10.3, 2.0]].forEach((e) => {
    drawChips(s, [e[0]], e[2] + L.CH[e[0]].w, 6.33);
    s.addText(e[1], { x: e[2] + L.CH[e[0]].w + 0.1, y: 6.28, w: e[3], h: 0.34, fontFace: "Calibri", fontSize: 9.5, color: MUTED, margin: 0, valign: "middle" });
  });
  footer(s, 4.4);
  s.addNotes("Public Cloud replaces SU01 and PFCG with Fiori apps built around business roles and catalogs. Maintain Business Roles also exists in Private Cloud. The point for the audience: same job, same business problem, different front door and different objects.");
})();
JOBS.slice(1).forEach(jobSlide);

// ---------- BTP counterparts
(function () {
  const s = newSlide(WHITE);
  title(s, "On BTP, many of these jobs have a counterpart", "For apps that run on BTP. None of these replaces the S/4HANA tool for S/4HANA's own authorizations.");
  const cols = [
    ["Close match", 12, "15803D", "E4F4E9", ["SU01 → Cloud Identity Services, Identity Provisioning", "PFCG → Authorization and Trust Management", "SECPOL → IAS password and security policies", "Maintain Business Roles → ABAP Environment business roles", "Security Audit Log → Audit Log service", "RSAU_API_GET_LOG_DATA → Audit Log Retrieval API", "HANA audit log → HANA Cloud audit logging", "Gateway files → Cloud Connector access control", "SNC, STRUST, SAML2, SOAUTH2, SM59 → IAS trust, OAuth 2.0, Keystore, Destination", "HANA masking and encryption → HANA Cloud", "ATC and Code Inspector → Local ATC in the ABAP Environment", "SLIN_SEC and CVA → CVA, Application Vulnerability Report"]],
    ["Partial", 9, "B45309", "FFF1C2", ["SUIM → role-collection views, IAG analysis", "ICM log → Cloud Logging", "UCON → API Management policies", "S_RFC → XSUAA scopes", "Profile parameters → Custom Domain TLS settings only", "Transport protection → Cloud Transport Management", "Read Access Logging → Audit Log, if the app logs reads", "ILM → Data Privacy Integration", "UI Data Protection Masking → HANA Cloud masking, at database level"]],
    ["No counterpart", 7, "7A8794", "F4F6F9", ["SU24 and SU25 – ABAP-specific", "SU53, STAUTHTRACE, ST01 – no trace for XSUAA apps", "RFC and SICF usage logs – ABAP-specific", "Table change logging – ABAP-specific", "Message server ACL – no BTP service", "UI Data Protection Logging – no screen-level equivalent", "Payment card protection – S/4HANA-specific"]],
  ];
  const widths = [4.8, 3.8, 3.7];
  let x = 0.5;
  cols.forEach((c, i) => {
    const w = widths[i] - 0.15;
    s.addShape(SH.rect, { x, y: 1.65, w, h: 4.85, fill: { color: c[3] }, line: { color: c[2], width: 1.5 } });
    s.addShape(SH.rect, { x, y: 1.65, w, h: 0.6, fill: { color: c[2] }, line: { color: c[2], width: 0 } });
    s.addText(`${c[0]}`, { x: x + 0.2, y: 1.65, w: w - 1.0, h: 0.6, fontFace: "Georgia", fontSize: 17, bold: true, color: WHITE, margin: 0, valign: "middle" });
    s.addText(String(c[1]), { x: x + w - 0.8, y: 1.65, w: 0.6, h: 0.6, fontFace: "Georgia", fontSize: 24, bold: true, color: WHITE, align: "right", margin: 0, valign: "middle" });
    s.addText(bullets(c[4]), { x: x + 0.2, y: 2.4, w: w - 0.35, h: 4.0, fontFace: "Calibri", fontSize: i === 0 ? 11.5 : 12, color: INK, margin: 0, valign: "top", paraSpaceAfter: 4 });
    x += widths[i];
  });
  s.addText("This mapping is my judgment, not an SAP-published table †.", { x: 0.5, y: 6.62, w: 12.3, h: 0.3, fontFace: "Calibri", fontSize: 11, italic: true, color: FAINT, margin: 0 });
  footer(s);
  s.addNotes("Use this slide to link the S/4HANA layer to the platform layer. Twelve tools have a close counterpart on BTP, nine partial, seven none. This mapping is a judgment, not an SAP-published table, so it carries a dagger. It is useful for apps that run on BTP. It does not replace the S/4HANA tool for S/4HANA's own authorizations.");
})();

// ---------- beyond the core
tilesSlide({
  heading: "Beyond the core: separate products", sub: "These are not part of S/4HANA, but a real security program around it uses them.",
  tiles: [
    { icon: "users", color: C[0], tint: T[0], title: "SAP GRC Access Control", chips: ["ecc", "private"], bullets: ["Who holds conflicting access, such as creating and approving the same payment?", "Also access requests and emergency access."], foot: "Not native to S/4HANA" },
    { icon: "cloud", color: C[1], tint: T[1], title: "SAP Cloud IAG", chips: ["private", "public"], bullets: ["The same access governance for cloud and hybrid landscapes.", "Bridged to GRC where both exist."], foot: "Not native to S/4HANA" },
    { icon: "eye", color: C[2], tint: T[2], title: "Enterprise Threat Detection", chips: ["ecc", "private"], bullets: ["Spot attacks hidden in the logs.", "Includes the Security Audit Log."], foot: "Not native to S/4HANA" },
    { icon: "key", color: C[4], tint: T[4], title: "BTP identity and platform services", chips: ["private", "public"], bullets: ["Single sign-on, role collections and audit logging for the platform layer around S/4HANA."], foot: "Not native to S/4HANA" },
  ],
  stripLabel: "The point", stripText: "GRC and IAG answer who should have access. Enterprise Threat Detection answers what is happening. BTP supplies identity and platform services.",
  notes: "These four are what people usually mean when they say SAP security beyond the core. GRC and IAG answer who should have access. Enterprise Threat Detection answers what is happening. BTP supplies identity and platform services. None is part of S/4HANA itself, so licensing and scope are separate conversations.",
});

// ---------- entry points
tilesSlide({
  heading: "Entry points: four ways in", sub: "Same system, different front doors. Pick the door that matches your role.",
  tiles: [
    { icon: "user", color: C[0], tint: T[0], title: "Security admin", chips: ["ecc", "private"], bullets: ["SAP GUI: /nSU01, /nPFCG, /nSUIM", "Run SUIM for access reviews", "SU53 right after a refusal"], foot: "SAP GUI" },
    { icon: "server", color: C[1], tint: T[1], title: "Basis and operations", chips: ["ecc", "private"], bullets: ["SAP GUI: /nRZ11, /nSM59, /nSTRUST", "Audit log setup: /nRSAU_CONFIG", "Gateway monitor: /nSMGW"], foot: "SAP GUI" },
    { icon: "cloud", color: C[2], tint: T[2], title: "Public Cloud admin", chips: ["public"], bullets: ["Fiori Launchpad: search the app name", "Maintain Business Roles (F1492)", "Audit apps F4204 and F5461"], foot: "Fiori Launchpad" },
    { icon: "tool", color: C[4], tint: T[4], title: "Developer", chips: ["private", "public"], bullets: ["Eclipse ADT: ATC and code checks", "SLIN_SEC and CVA findings", "Fix before the transport"], foot: "Eclipse ADT" },
  ],
  stripLabel: "The point", stripText: "Pick the door by role and edition. Public Cloud has no SAP GUI, so the same job is a Fiori app.",
  notes: "Four people, four front doors. The security admin lives in SAP GUI on ECC and Private. Basis owns parameters, connections and the audit log configuration. On Public Cloud the same work is done in Fiori apps. Developers work in Eclipse ADT. When someone says I cannot find the tool, ask which edition and which door.",
});

// ---------- first hour
checksSlide({
  heading: "Your first hour: five checks", sub: "Annotated starting points for an S/4HANA security review on Private or ECC.",
  items: [
    ["SUIM → Users → By Complex Selection Criteria", "Job 1", "Users holding SAP_ALL or very broad roles; dialog users nobody recognizes.", "sans"],
    ["RZ11: login/min_password_lng, login/fails_to_session_end", "Job 3", "Password and lockout rules weaker than SAP's secure-by-default values.", "sans"],
    ["SM59 and UCONCOCKPIT", "Job 2", "RFC destinations with stored credentials; UCON not in use or in logging-only mode †.", "sans"],
    ["RSAU_CONFIG", "Job 4", "Is the Security Audit Log active, and which events does it record?", "sans"],
    ["Latest Security Patch Day notes against your support package level", "Job 7", "Critical notes not yet applied; no named owner for the monthly review.", "sans"],
  ],
  note: "Starting points only. Menu paths and parameter names vary by release and edition †. On Public Cloud, use the audit and IAM Fiori apps.", monoSize: 12.5,
  notes: "Five checks that give a first-hour picture. Who holds broad access, whether password and lockout rules match secure defaults, which connections store credentials and whether UCON is in use, whether the audit log is on, and how far behind the monthly security notes you are. Names and paths differ by release. The dagger on the UCON line is because the mode names are worth confirming in your own system.",
});

// ---------- phases
phasesSlide({
  heading: "What a security consultant is expected to deliver", sub: "Four phases. The seven jobs, seen as a job.",
  phases: [
    ["DESIGN", ["Confirm the edition and who operates what", "Draft the role concept: one role per job function, no SAP_ALL", "Decide the connection model: allowlists, SNC, single sign-on", "Agree audit scope and where logs go"]],
    ["BUILD", ["Build roles in PFCG or Maintain Business Roles", "Apply secure-by-default values; record each deviation", "Turn on the audit log and forward it to your SIEM", "Run code checks in ATC before transports"]],
    ["OPERATE", ["Run joiner, mover, leaver and emergency access", "Review the monthly Patch Day notes", "Re-run SUIM or the Fiori access reports on a schedule", "Review RFC destinations and callers"]],
    ["PROVE", ["Export role design, audit log extracts and parameter values", "Show masking and deletion for personal data", "Show patch status against the latest notes", "Answer: who can do what, who changed what, is it patched?"]],
  ],
  deliver: "Role concept  ·  Connection and allowlist design  ·  Hardening baseline with deviations  ·  Audit log plan  ·  Patch review calendar  ·  Evidence pack",
  notes: "The job on one slide. Design: edition, role concept, connection model, audit scope. Build: roles, secure defaults, audit log, code checks. Operate: joiner mover leaver, patch review, access reports, connection review. Prove: exports and answers an auditor can read. The same seven jobs, now seen as work you hand over.",
});

// ---------- ties
tieSlide({
  heading: "How S/4HANA ties to HANA", sub: "People are controlled above the database. The database sees one technical user.",
  chain: [
    ["Business user", "Signs in to Fiori or SAP GUI", C[0], T[0]],
    ["ABAP server", "PFCG roles and CDS access controls decide", C[3], T[3]],
    ["Technical DB user", "Typically SAPHANADB", C[2], T[2]],
    ["SAP HANA", "Roles, privileges and audit", C[4], T[4]],
  ],
  leftLabel: "PFCG and CDS decide here", rightLabel: "The database sees one user", leftW: 6.0,
  callout: "A direct database account skips PFCG and CDS access controls.",
  boxes: [
    ["Minimize DB accounts", "Few named people, no shared logins, no accounts nobody owns."],
    ["Audit the exceptions", "Enable HANA audit policies and review who connects directly."],
    ["Review DB access too", "Bring database users into access reviews and SoD. Direct SQL may carry licensing limits †."],
  ],
  foot: "The HANA deck covers the five stages from account to evidence.",
  notes: "This is the tie to the database. The ABAP server connects as one technical database user, typically SAPHANADB. PFCG roles and CDS access controls apply through ABAP only. A person with a direct database account runs SQL straight in, with no PFCG and no CDS access control. So the consultant minimizes those accounts, audits the exceptions, and reviews database access alongside application access. Licensing limits on direct SQL are worth confirming.",
});

tieSlide({
  heading: "How S/4HANA ties to BTP", sub: "BTP decides what the person may do in the app. S/4HANA decides what whoever arrives may do.",
  chain: [
    ["BTP app", "XSUAA scopes check the person", C[3], T[3]],
    ["Destination + connector", "Cloud Connector, or a communication arrangement on Public", C[2], T[2]],
    ["S/4HANA API", "UCON and S_RFC limit callers", C[1], T[1]],
    ["Roles", "PFCG or business roles decide", C[0], T[0]],
  ],
  leftLabel: "BTP authorizes the person here", rightLabel: "S/4HANA authorizes whoever arrives", leftW: 6.0,
  callout: "A technical user on the destination gives every BTP user that user's S/4HANA rights.",
  boxes: [
    ["Ask for principal propagation", "Forward the signed-in user so S/4HANA applies that person's own roles."],
    ["Keep technical users small", "One purpose per user, minimal roles, a named owner."],
    ["Know your inbound callers", "Use UCON and S_RFC so only listed functions and services answer."],
  ],
  foot: "The BTP deck shows the same chain from the platform side.",
  notes: "This is the same chain as on the BTP deck, from the S/4HANA side. A BTP app checks the person with scopes. The destination, often through Cloud Connector, calls S/4HANA, and S/4HANA checks whoever arrives. If the destination uses a technical user, everyone inherits it. So ask for principal propagation, keep technical users small and owned, and allowlist inbound callers with UCON and S_RFC.",
});

tieSlide({
  heading: "How S/4HANA ties to governance", sub: "SU01 and PFCG are where access is built. GRC and IAG are where it is judged.",
  chain: [
    ["SU01 and PFCG", "Access is built here", C[0], T[0]],
    ["Connector", "RFC, or an IAG connection", C[2], T[2]],
    ["GRC or IAG", "Rules, analysis, requests", C[4], T[4]],
    ["Review", "Owners confirm or remove", C[3], T[3]],
  ],
  leftLabel: "S/4HANA holds the access", rightLabel: "Governance holds the judgment", leftW: 6.0,
  callout: "Governance can only judge what it can read. No connector, no analysis.",
  boxes: [
    ["Connect every ABAP system", "Production first, then the rest. Read PFCG roles and the user master."],
    ["Map custom code to rules", "Custom transactions and objects need rules, or conflicts stay invisible."],
    ["Pick the product by edition", "ECC and Private: Access Control. Public Edition and cloud apps: IAG †."],
  ],
  foot: "The GRC and IAG deck covers rules, analysis, requests, emergency access and review.",
  notes: "The tie to governance. Access owners request, approve and review. GRC or IAG holds rules, analysis and workflow. A connector reads S/4HANA's PFCG roles and the user master. Governance can only judge what it can read. Pick the product by edition: Access Control for ECC and Private, IAG for Public Edition and cloud apps, marked with a dagger because the fit depends on your landscape.",
});

splitSlide({
  heading: "Who does what on RISE and Public Cloud", sub: "Shared responsibility depends on the edition. SAP runs the platform; you own the access model †.",
  left: { head: "SAP RUNS", color: "14202B", tint: "F4F6F9", items: ["Infrastructure and platform operations", "Patching of the platform and database on RISE †", "On Public Cloud: system settings, secure defaults and fixes", "On Public Cloud: the audit log stays switched on"] },
  right: { head: "YOU OWN", color: C[4], tint: T[4], items: ["Users, roles and business roles", "Who may connect, and the callers you allow", "Custom code and its checks (Private)", "Audit review, access reviews and evidence", "Data protection choices and licensing"] },
  flow: ["You design the access model", "Configure in SAP GUI or Fiori", "SAP runs the platform", "You verify with evidence"],
  notes: "Shared responsibility changes by edition. On RISE Private Cloud SAP runs the platform and you still own the access model. On Public Cloud SAP also sets the system settings and keeps the audit log on, so your job shifts to business roles, review and evidence. The exact split depends on your contract, which is why it carries a dagger. The habit is the same: you design, SAP runs, you verify.",
});

verifySlide({
  left: [
    "Seven jobs and 31 tools, each mapped to ECC, Private and Public",
    "Security Audit Log RSAU_* replaces SM19 and SM20 from SAP_BASIS 7.55",
    "UCON HTTP allowlist is on by default since 2021",
    "Public Cloud audit apps F4204 and F5461; Maintain Business Roles F1492",
    "Security notes arrive on the second Tuesday of each month",
    "Code Vulnerability Analyzer needs a license outside Public Cloud",
    "The ABAP server uses one technical DB user; PFCG and CDS apply through ABAP only",
  ],
  right: [
    "SNC wizard, STRUST, SM59, SAML2, SOAUTH2: not re-checked against 2025 docs",
    "Gateway files and message server ACL details",
    "RZ10 and RZ11 parameter names by release",
    "Transport protection defaults by release",
    "SCU3 and SMICM menu paths",
    "The BTP counterpart table is my judgment, not an SAP table",
    "Exact RISE responsibility split by contract",
    "Licensing for UI masking, ILM and direct SQL to the database",
    "Access Control versus IAG fit by edition",
  ],
  notes: "Be transparent. The left is what I checked against SAP guides, learning content and published articles. The right is what I could not fully confirm and marked with a dagger. Verify the right-hand items in your own system before you present them as fact.",
});

sourcesSlide({
  heading: "Where to read more", sub: "Search these titles on the SAP Help Portal, SAP Learning and GitHub. Releases differ.",
  src: [
    ["Security Guide for SAP S/4HANA", "2023 edition (PDF): the reference for every job in this deck."],
    ["Secure By Default: SAP S/4HANA 2025", "What changed in defaults, and which settings to compare."],
    ["SAP Fiori Apps Reference Library", "Find apps such as F1492, F4204 and F5461. The one link I could not fully confirm †."],
    ["Maintaining business roles in S/4HANA Public Cloud", "SAP Learning: business roles, templates and catalogs."],
    ["SAP Code Vulnerability Analyzer", "SAP Community: setup and licensing of SLIN_SEC and CVA."],
    ["SAP security services tools", "GitHub, SAP-samples: open-source checks. Pair with SAP Security Patch Day notes."],
  ],
  note: "Check the Fiori Apps Reference Library link opens before you share the deck.",
  notes: "Titles, not links, because help.sap.com paths change. The Fiori Apps Reference Library is the one I could not fully confirm. Open it before presenting.",
});

closeSlide({
  headline: "Seven jobs. Six front doors. Three editions.",
  line: "Start with the business problem, pick the job, find the tool, and check your edition before you plan the work.",
  ties: [
    ["HANA", "One technical DB user. A direct DB account skips PFCG and CDS.", C[1]],
    ["BTP", "BTP checks the person. S/4HANA checks whoever arrives.", C[2]],
    ["Governance", "SU01 and PFCG build access. GRC and IAG judge it.", C[4]],
  ],
  notes: "Close by repeating the structure, not the tools: problem, job, tool, edition. Then the three ties. Point people to the YouTube series for walkthroughs.",
});

pptx.writeFile({ fileName: require("path").join(__dirname, "..", "..", "decks", "S4HANA_Security_End_to_End.pptx") }).then((f) => console.log("wrote", f));
