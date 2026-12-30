const L = require("./lib.js");
const { pptx, newSlide, footer, title, card, panel, stageHeader, strip, arrow, drawChips, CH, SH, icon, ST, INK, MUTED, GRAYBG, RULE, WHITE, FAINT } = L;

const C = ["3B39C9", "0A7C86", "C2410C", "15803D", "B4236B"];
const T = ["ECECFB", "E3F3F4", "FDEEE5", "E4F4E9", "FBE7F1"];
const NAMES = ["Account", "Role", "Privilege", "Object", "Evidence"];
const ICONS = ["user", "users", "lock", "db", "eye"];

/* ---------- 1. TITLE ---------- */
{
  const s = newSlide(WHITE);
  for (let i = 0; i < 5; i++) s.addShape(SH.rect, { x: 0, y: i * 1.5, w: 0.35, h: 1.5, fill: { color: C[i] }, line: { color: C[i], width: 0 } });
  s.addText("SAP HANA SECURITY", { x: 0.9, y: 0.9, w: 7.2, h: 0.35, fontFace: "Calibri", fontSize: 14, bold: true, color: MUTED, charSpacing: 4, margin: 0 });
  s.addText("From account to evidence", { x: 0.9, y: 1.35, w: 7.4, h: 1.7, fontFace: "Georgia", fontSize: 44, bold: true, color: INK, margin: 0, valign: "top" });
  s.addText("The five-stage security pipeline inside the database layer, the tools and entry points you work with, what a security consultant is expected to deliver, and how it ties to S/4HANA and BTP security.", {
    x: 0.9, y: 3.2, w: 6.9, h: 1.3, fontFace: "Calibri", fontSize: 16, color: MUTED, margin: 0, valign: "top",
  });
  s.addText("Standalone edition · annotated · built for practitioners", { x: 0.9, y: 4.7, w: 6.9, h: 0.35, fontFace: "Calibri", fontSize: 13, italic: true, color: FAINT, margin: 0 });
  s.addText(
    [
      { text: "John Kayode-Abusi", options: { bold: true, color: INK, breakLine: true } },
      { text: "Cybersecurity Engineering Practitioner | Security across AI, Cloud, Product, Platform, Infrastructure and ERP", options: { color: MUTED } },
    ],
    { x: 0.9, y: 5.9, w: 7.2, h: 0.95, fontFace: "Calibri", fontSize: 12.5, margin: 0, valign: "top" }
  );
  // pipeline graphic (right)
  const px = 8.75;
  for (let i = 0; i < 5; i++) {
    const y = 0.8 + i * 1.18;
    s.addShape(SH.roundRect, { x: px, y, w: 3.9, h: 0.92, rectRadius: 0.12, fill: { color: T[i] }, line: { color: C[i], width: 1.5 } });
    s.addShape(SH.ellipse, { x: px + 0.18, y: y + 0.14, w: 0.64, h: 0.64, fill: { color: C[i] }, line: { color: C[i], width: 0 } });
    s.addImage({ path: icon(ICONS[i], "white"), x: px + 0.33, y: y + 0.29, w: 0.34, h: 0.34 });
    s.addText(`${i + 1}  ${NAMES[i]}`, { x: px + 1.0, y: y + 0.08, w: 2.8, h: 0.4, fontFace: "Georgia", fontSize: 18, bold: true, color: C[i], margin: 0, valign: "middle" });
    s.addText(["Who gets in?", "What job do they do?", "What may they do?", "Which data can they touch?", "Can you prove it?"][i], {
      x: px + 1.0, y: y + 0.46, w: 2.8, h: 0.34, fontFace: "Calibri", fontSize: 12.5, color: MUTED, margin: 0, valign: "middle",
    });
    if (i < 4) s.addShape(SH.downArrow, { x: px + 1.82, y: y + 0.92, w: 0.26, h: 0.26, fill: { color: FAINT }, line: { color: FAINT, width: 0 } });
  }
  s.addNotes("Open: This deck is standalone. You do not need the S/4HANA or BTP decks to follow it. The story is the database layer, SAP HANA, and the security pipeline every request crosses: account, role, privilege, object, evidence. Say that the stage names are my teaching labels, not SAP's official terms. SAP's own documents organize this as user management, authorization, authentication, auditing and encryption.");
}

/* ---------- 2. ROADMAP ---------- */
{
  const s = newSlide(WHITE);
  title(s, "What this deck gives you", "Four things, in the order you would use them on a real HANA security engagement");
  const items = [
    ["1", "The model", "A five-stage pipeline. Every control in HANA security fits one stage, so you always know where a gap lives.", "Slides 3–9", C[0], T[0]],
    ["2", "The tools", "Where to open each tool, which door it sits behind, and which edition it applies to.", "Slides 10–12", C[1], T[1]],
    ["3", "The job", "What a security consultant is expected to design, build, operate and prove.", "Slide 13", C[2], T[2]],
    ["4", "The tie", "How HANA connects to S/4HANA and BTP security, and where RISE changes who does what.", "Slides 14–16", C[4], T[4]],
  ];
  items.forEach((it, i) => {
    const x = 0.5 + i * 3.1;
    s.addShape(SH.rect, { x, y: 1.9, w: 2.9, h: 4.3, fill: { color: it[5] }, line: { color: it[4], width: 1.5 } });
    s.addShape(SH.ellipse, { x: x + 0.25, y: 2.15, w: 0.7, h: 0.7, fill: { color: it[4] }, line: { color: it[4], width: 0 } });
    s.addText(it[0], { x: x + 0.25, y: 2.15, w: 0.7, h: 0.7, fontFace: "Georgia", fontSize: 24, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
    s.addText(it[1], { x: x + 0.25, y: 3.05, w: 2.5, h: 0.5, fontFace: "Georgia", fontSize: 22, bold: true, color: it[4], margin: 0 });
    s.addText(it[2], { x: x + 0.25, y: 3.65, w: 2.45, h: 1.9, fontFace: "Calibri", fontSize: 13.5, color: INK, margin: 0, valign: "top" });
    s.addText(it[3], { x: x + 0.25, y: 5.6, w: 2.4, h: 0.4, fontFace: "Calibri", fontSize: 12, bold: true, color: it[4], margin: 0 });
  });
  strip(s, 0.5, 6.4, 12.3, 0.5, "Convention", "† marks a claim I could not fully confirm. Chips mark the edition: CLOUD (HANA Cloud on BTP), ON-PREM (HANA under S/4HANA, including RISE Private), LEGACY (still seen, no longer recommended).", INK, GRAYBG);
  footer(s);
  s.addNotes("Frame the deck as four deliverables. The model is the five-stage pipeline. The tools are what you actually open. The job is what an employer expects you to deliver. The tie is how it all connects to the S/4HANA and BTP security work. Point out the dagger convention: anything I could not fully confirm is marked, and the verification slide near the end lists them.");
}

/* ---------- 3. WHERE HANA SITS ---------- */
{
  const s = newSlide(WHITE);
  title(s, "Where SAP HANA sits in the landscape", "One database technology, three places you will meet it. The concepts are the same; the front door and the administrator differ.");
  const tiles = [
    ["server", "S4", "S/4HANA and Suite on HANA", ["The application database under the ABAP server.", "ABAP connects with one technical DB user. People have no DB accounts.", "Admins: your Basis team, or SAP under RISE."], ["onprem"], "ECC, Private, RISE Private"],
    ["cloud", "BTP", "SAP HANA Cloud on BTP", ["The database for apps you build on BTP (CAP, HDI containers).", "Apps bind to the database through generated technical users.", "Admins: you, in HANA Cloud Central and the Cockpit."], ["cloud"], "BTP subaccount"],
    ["db", "OTH", "Other HANA-based data services", ["BW/4HANA runs on a HANA database underneath.", "SAP Datasphere has its own space and role model on top of HANA technology †.", "Same pipeline logic, different front door."], ["verify"], "Data and analytics"],
  ];
  const cols = ["3B39C9", "0A7C86", "B4236B"];
  const tints = ["ECECFB", "E3F3F4", "FBE7F1"];
  tiles.forEach((t, i) => {
    const x = 0.5 + i * 4.15;
    s.addShape(SH.rect, { x, y: 1.85, w: 3.95, h: 4.1, fill: { color: tints[i] }, line: { color: cols[i], width: 1.5 } });
    s.addShape(SH.ellipse, { x: x + 0.25, y: 2.05, w: 0.75, h: 0.75, fill: { color: cols[i] }, line: { color: cols[i], width: 0 } });
    s.addImage({ path: icon(t[0], "white"), x: x + 0.45, y: 2.25, w: 0.35, h: 0.35 });
    drawChips(s, t[4], x + 3.8, 2.1);
    s.addText(t[2], { x: x + 0.25, y: 2.95, w: 3.5, h: 0.65, fontFace: "Georgia", fontSize: 17, bold: true, color: cols[i], margin: 0, valign: "top" });
    s.addText(
      t[3].map((b, j) => ({ text: b, options: { bullet: { indent: 12 }, breakLine: j < t[3].length - 1 } })),
      { x: x + 0.25, y: 3.65, w: 3.5, h: 1.8, fontFace: "Calibri", fontSize: 12.5, color: INK, margin: 0, valign: "top", paraSpaceAfter: 5 }
    );
    s.addText(t[5], { x: x + 0.25, y: 5.5, w: 3.5, h: 0.3, fontFace: "Calibri", fontSize: 11, italic: true, color: MUTED, margin: 0 });
  });
  strip(s, 0.5, 6.15, 12.3, 0.65, "The point", "You secure the same five stages in all three. What changes is who holds the admin keys and where you open the tools.", INK, GRAYBG);
  footer(s);
  s.addNotes("Make the standalone point: HANA is a database technology that appears in three places. Under S/4HANA it is the application database and is mostly invisible to business users. On BTP, HANA Cloud is a service you provision and administer. In other data products it sits underneath a different front end. The same five-stage pipeline applies. What changes is who administers it and where you click. The dagger on the third tile is because Datasphere's exact relationship to HANA Cloud and its role model should be confirmed per tenant.");
}

/* ---------- 4. PIPELINE OVERVIEW ---------- */
{
  const s = newSlide(WHITE);
  title(s, "The five-stage HANA security pipeline", "Every request to the database passes stages 1 to 4. Stage 5 records and proves what happened.");
  const info = [
    ["Account", "Who gets in?", ["Standard, restricted, technical users", "Predefined and HDI users", "Password, SAML, JWT login"]],
    ["Role", "What job do they do?", ["Catalog roles (SQL)", "HDI roles (.hdbrole)", "Repository roles (legacy)"]],
    ["Privilege", "What may they do?", ["System, object, analytic", "Package, application", "Privileges on users"]],
    ["Object", "Which data is touched?", ["Schemas, tables, views", "Information views", "HDI container isolation"]],
    ["Evidence", "Can you prove it?", ["Audit policies and log", "Encryption at rest, in transit", "Masking, anonymization"]],
  ];
  info.forEach((it, i) => {
    const x = 0.5 + i * 2.5;
    s.addShape(SH.rect, { x, y: 1.75, w: 2.25, h: 3.75, fill: { color: WHITE }, line: { color: C[i], width: 1.5 } });
    s.addShape(SH.rect, { x, y: 1.75, w: 2.25, h: 1.0, fill: { color: C[i] }, line: { color: C[i], width: 0 } });
    s.addImage({ path: icon(ICONS[i], "white"), x: x + 0.18, y: 2.0, w: 0.5, h: 0.5 });
    s.addText(`${i + 1}`, { x: x + 0.8, y: 1.85, w: 0.4, h: 0.35, fontFace: "Calibri", fontSize: 11, bold: true, color: WHITE, margin: 0, charSpacing: 2 });
    s.addText(it[0], { x: x + 0.8, y: 2.12, w: 1.4, h: 0.45, fontFace: "Georgia", fontSize: 18, bold: true, color: WHITE, margin: 0, valign: "middle" });
    s.addText(it[1], { x: x + 0.15, y: 2.9, w: 1.95, h: 0.4, fontFace: "Georgia", fontSize: 13, italic: true, color: C[i], margin: 0, valign: "top" });
    s.addText(
      it[2].map((b, j) => ({ text: b, options: { bullet: { indent: 10 }, breakLine: j < 2 } })),
      { x: x + 0.15, y: 3.4, w: 1.98, h: 1.95, fontFace: "Calibri", fontSize: 12, color: INK, margin: 0, valign: "top", paraSpaceAfter: 6 }
    );
    if (i < 4) arrow(s, x + 2.27, 3.5, FAINT, 0.2, 0.3);
  });
  // brackets
  s.addShape(SH.rect, { x: 0.5, y: 5.7, w: 9.75, h: 0.08, fill: { color: INK }, line: { color: INK, width: 0 } });
  s.addText("STAGES 1–4  ·  DECIDE ACCESS", { x: 0.5, y: 5.82, w: 9.75, h: 0.3, fontFace: "Calibri", fontSize: 11, bold: true, color: INK, align: "center", charSpacing: 2, margin: 0 });
  s.addShape(SH.rect, { x: 10.5, y: 5.7, w: 2.3, h: 0.08, fill: { color: C[4] }, line: { color: C[4], width: 0 } });
  s.addText("STAGE 5  ·  PROVES IT", { x: 10.5, y: 5.82, w: 2.3, h: 0.3, fontFace: "Calibri", fontSize: 11, bold: true, color: C[4], align: "center", charSpacing: 2, margin: 0 });
  strip(s, 0.5, 6.3, 12.3, 0.6, "Read it left to right", "When access is wrong, ask which stage failed: the wrong account, the wrong role, too much privilege, the wrong object, or no evidence.", INK, GRAYBG);
  footer(s);
  s.addNotes("This is the mental model for the rest of the deck. Walk left to right. Stage 1 is the account and how it authenticates. Stage 2 bundles access into roles. Stage 3 is what the privileges inside a role actually permit. Stage 4 is which database objects those privileges point at. Stage 5 is the evidence: audit, encryption, masking. Stress that these are my labels for teaching. SAP documents the same ideas under user management, authorization, authentication, auditing and encryption. The useful habit is diagnostic: when something is wrong, name the stage.");
}

/* ---------- 5. STAGE 1 ACCOUNT ---------- */
{
  const n = 1, st = ST[n], s = newSlide(WHITE);
  panel(s, n, "Who gets in, and how do they prove it?",
    "Shared logins and forgotten technical accounts are how most database breaches start, and nobody can say whose they are.",
    ["HANA Cockpit: user management apps", "Database Explorer: SYS.USERS", "hdbsql: CREATE USER …"]);
  stageHeader(s, n, "Stage 1 · Account", "Four kinds of database user, three ways to authenticate");
  const W = 4.2, H = 1.85, X = [4.4, 8.7];
  card(s, { x: X[0], y: 1.6, w: W, h: H, color: st.c, tint: st.t, name: "STANDARD USER", chips: ["both"], desc: "A named person who can log on and run SQL within their roles. Use for DBAs and analysts, never for applications.", check: "SELECT USER_NAME, USER_DEACTIVATED, LAST_SUCCESSFUL_CONNECT FROM SYS.USERS", checkH: 0.6 });
  card(s, { x: X[1], y: 1.6, w: W, h: H, color: st.c, tint: st.t, name: "RESTRICTED USER", chips: ["both"], desc: "Starts with almost nothing. Meant for end users who reach data through an application, not a SQL console.", checkLabel: "Create it", check: "CREATE RESTRICTED USER …", checkH: 0.45 });
  card(s, { x: X[0], y: 3.55, w: W, h: H, color: st.c, tint: st.t, name: "TECHNICAL USER", chips: ["both"], desc: "Owned by an app or interface; nobody logs on as it. Password lifetime is usually switched off, so rotation must be a process.", checkLabel: "Watch it", check: "ALTER USER … DISABLE PASSWORD LIFETIME needs an owner", checkH: 0.6 });
  card(s, { x: X[1], y: 3.55, w: W, h: H, color: st.c, tint: st.t, name: "PREDEFINED + HDI USERS", chips: ["both"], desc: "SYSTEM and SYS on-prem. HANA Cloud starts with DBADMIN. HDI generates #DI, #OO and bind users. RISE Private: customer user admin runs through CUST_USER_ROLE_ADMIN.", checkLabel: "Rule", check: "Name your own admins. Lock the defaults.", checkH: 0.45, descSize: 10.5 });
  s.addText("HOW THEY PROVE WHO THEY ARE", { x: 4.4, y: 5.62, w: 8.5, h: 0.25, fontFace: "Calibri", fontSize: 10, bold: true, color: st.c, charSpacing: 2, margin: 0 });
  const auth = [
    ["Password", "Built in. Policy and lockout apply.", ["both"]],
    ["SAML SSO", "Federate to your identity provider.", ["both"]],
    ["JWT", "Token from an app or BTP identity.", ["both"]],
    ["Kerberos, X.509, LDAP", "On-prem for sure. HANA Cloud †", ["onprem", "verify"]],
  ];
  auth.forEach((a, i) => {
    const x = 4.4 + i * 2.15;
    s.addShape(SH.rect, { x, y: 5.9, w: 2.0, h: 1.05, fill: { color: st.t }, line: { color: st.t, width: 0 } });
    s.addText(a[0], { x: x + 0.1, y: 5.95, w: 1.85, h: 0.3, fontFace: "Calibri", fontSize: 12, bold: true, color: st.c, margin: 0, valign: "middle" });
    s.addText(a[1], { x: x + 0.1, y: 6.27, w: 1.85, h: 0.65, fontFace: "Calibri", fontSize: 10.5, color: INK, margin: 0, valign: "top" });
  });
  footer(s, 4.4);
  s.addNotes("Stage 1 is who gets in. Four user types: standard for people, restricted for end users who only reach data via an application, technical for apps and interfaces, and predefined or HDI users that the platform generates. The practitioner point: technical users have no human owner by default, so create an owner register and a rotation process. For authentication, password, SAML and JWT are the safe statement for HANA Cloud. The longer list including Kerberos, X.509 and LDAP is certain for on-premise; whether each applies to HANA Cloud is marked with a dagger. Under RISE Private the customer's user administration runs through the delivered role CUST_USER_ROLE_ADMIN rather than DBADMIN, which is a HANA Cloud concept.");
}

/* ---------- 6. STAGE 2 ROLE ---------- */
{
  const n = 2, st = ST[n], s = newSlide(WHITE);
  panel(s, n, "What job function is this person doing?",
    "Granting rights to people one at a time makes access impossible to review. Roles turn a hundred grants into one decision.",
    ["BAS: .hdbrole in a database project", "HANA Cockpit: role management", "SQL: CREATE ROLE (catalog role)"]);
  stageHeader(s, n, "Stage 2 · Role", "Three role models. Know which one you are looking at before you review it.");
  const W = 2.72, H = 3.5, Y = 1.6;
  const roles = [
    ["CATALOG ROLE", ["both"], "Created at runtime with SQL. Fast, and tied to the user who created it: the grants it makes depend on that grantor. Drop the creator and the grants can fall with them.", "Fine for admin work. Weak for governed change."],
    ["HDI ROLE (.hdbrole)", ["both"], "A design-time file in a database project, deployed by HDI. Lives in Git, reviewed like code, owned by the container's object owner. No dependency on a person.", "The recommended model for apps."],
    ["REPOSITORY ROLE", ["legacy"], "Design-time role from the XS classic repository. Still seen in older content and migrations. Do not build new ones.", "Plan migration to HDI roles."],
  ];
  roles.forEach((r, i) => {
    const x = 4.4 + i * 2.88;
    s.addShape(SH.rect, { x, y: Y, w: W, h: H, fill: { color: WHITE }, line: { color: RULE, width: 1 } });
    s.addShape(SH.rect, { x, y: Y, w: W, h: 0.08, fill: { color: st.c }, line: { color: st.c, width: 0 } });
    s.addText(r[0], { x: x + 0.15, y: Y + 0.2, w: W - 0.3, h: 0.35, fontFace: "Courier New", fontSize: 12, bold: true, color: st.c, margin: 0, valign: "middle" });
    drawChips(s, r[1], x + W - 0.12, Y + 0.6);
    s.addText(r[2], { x: x + 0.15, y: Y + 0.95, w: W - 0.3, h: 1.65, fontFace: "Calibri", fontSize: 11.5, color: INK, margin: 0, valign: "top" });
    s.addShape(SH.rect, { x: x + 0.15, y: Y + H - 0.8, w: W - 0.3, h: 0.65, fill: { color: st.t }, line: { color: st.t, width: 0 } });
    s.addText(r[3], { x: x + 0.22, y: Y + H - 0.8, w: W - 0.44, h: 0.65, fontFace: "Calibri", fontSize: 11, bold: true, color: st.c, margin: 0, valign: "middle" });
  });
  s.addText("OTHER ROLES YOU WILL MEET", { x: 4.4, y: 5.28, w: 8.5, h: 0.25, fontFace: "Calibri", fontSize: 10, bold: true, color: st.c, charSpacing: 2, margin: 0 });
  const mini = [
    ["PUBLIC", "Every user gets it. Check what it carries."],
    ["Predefined roles", "e.g. CONTENT_ADMIN, MODELING, MONITORING. Full list †"],
    ["Nested roles", "Roles inside roles. Depth makes review hard."],
    ["ADMIN OPTION", "Lets the holder pass the role on. Flag it."],
  ];
  mini.forEach((m, i) => {
    const x = 4.4 + i * 2.15;
    s.addShape(SH.rect, { x, y: 5.55, w: 2.0, h: 1.4, fill: { color: st.t }, line: { color: st.t, width: 0 } });
    s.addText(m[0], { x: x + 0.1, y: 5.6, w: 1.85, h: 0.32, fontFace: "Courier New", fontSize: 10.5, bold: true, color: st.c, margin: 0, valign: "middle" });
    s.addText(m[1], { x: x + 0.1, y: 5.95, w: 1.85, h: 0.95, fontFace: "Calibri", fontSize: 10.5, color: INK, margin: 0, valign: "top" });
  });
  footer(s, 4.4);
  s.addNotes("Stage 2 is where governance either works or collapses. Three role models exist. Catalog roles are created with SQL at runtime and are tied to the grantor. HDI roles are design-time files, deployed by the container, reviewed in Git, and are the recommended model. Repository roles are the XS classic model and are legacy. In a review, the first question is which model a given role belongs to. Also look at PUBLIC, the predefined roles like CONTENT_ADMIN and MODELING, nested roles, and anything granted with admin option. The full predefined role list varies by release and platform, so the dagger.");
}

/* ---------- 7. STAGE 3 PRIVILEGE ---------- */
{
  const n = 3, st = ST[n], s = newSlide(WHITE);
  panel(s, n, "Exactly what is each role allowed to do?",
    "One system privilege such as DATA ADMIN can outrank every business rule above the database.",
    ["SQL: GRANT … TO <role>", "HANA Cockpit: role editor", "SYS.GRANTED_PRIVILEGES"]);
  stageHeader(s, n, "Stage 3 · Privilege", "Six privilege types. Four are current; two belong to the XS classic world.");
  const W = 4.2, H = 1.62, X = [4.4, 8.7], Y = [1.55, 3.27, 4.99];
  const P = [
    ["SYSTEM PRIVILEGE", ["both"], "Instance-wide powers: USER ADMIN, ROLE ADMIN, DATA ADMIN, CATALOG READ, AUDIT ADMIN, BACKUP ADMIN.", "OBJECT_TYPE = 'SYSTEMPRIVILEGE'"],
    ["OBJECT PRIVILEGE", ["both"], "SELECT, INSERT, UPDATE, DELETE, EXECUTE on a schema, table, view or procedure. Grant to roles, on views where you can.", "SYS.GRANTED_PRIVILEGES by SCHEMA_NAME"],
    ["ANALYTIC PRIVILEGE", ["both"], "Row filter on information views, such as one company code only. Watch the catch-all _SYS_BI_CP_ALL.", "analytic-privilege rows in GRANTED_PRIVILEGES"],
    ["PACKAGE PRIVILEGE", ["legacy"], "Rights on repository packages such as REPO.READ. Only relevant while XS classic content remains.", "REPO.* grants per package"],
    ["APPLICATION PRIVILEGE", ["legacy"], "A named permission an XS classic app checks in its own code. Not a SQL right. On BTP, scopes do this job.", "defined in .xsprivileges"],
    ["PRIVILEGE ON USERS", ["both"], "Rights over another user, such as ATTACH DEBUGGER. Small, but a debugger can read data a role would block.", "grants where the object is a user"],
  ];
  P.forEach((p, i) => {
    const x = X[i % 2], y = Y[Math.floor(i / 2)];
    card(s, { x, y, w: W, h: H, color: st.c, tint: st.t, name: p[0], chips: p[1], desc: p[2], check: p[3], checkLabel: "Look", checkH: 0.34, descSize: 10.5 });
  });
  strip(s, 4.4, 6.7, 8.5, 0.32, "Flag in every review", "WITH GRANT OPTION and WITH ADMIN OPTION, which let a holder hand rights on.", st.c, st.t);
  footer(s, 4.4);
  s.addNotes("Stage 3 is the content of the roles. Six privilege types. System privileges are instance-wide powers, and DATA ADMIN and USER ADMIN are the ones to hunt for. Object privileges are the everyday SELECT and EXECUTE grants. Analytic privileges filter rows in information views; the legacy _SYS_BI_CP_ALL is a catch-all to find and remove from people. Package and application privileges belong to XS classic. On BTP, XSUAA scopes play the role of application privileges. Privileges on users include ATTACH DEBUGGER. In every review flag grant option and admin option because they let a holder pass access on. The check column names the system view or filter, but column and value names can vary by release, so test them in your own system.");
}

/* ---------- 8. STAGE 4 OBJECT ---------- */
{
  const n = 4, st = ST[n], s = newSlide(WHITE);
  panel(s, n, "Which data can it touch, and how isolated is it?",
    "Giving access to the table instead of the governed view leaks rows the business never meant to share.",
    ["Database Explorer: catalog browser", "BAS: HDI container in a project", "System views: SYS.SCHEMAS, SYS.TABLES"]);
  stageHeader(s, n, "Stage 4 · Object", "What privileges point at, and how containers keep apps apart");
  const W = 4.2, H = 2.2;
  card(s, { x: 4.4, y: 1.6, w: W, h: H, color: st.c, tint: st.t, name: "CATALOG OBJECTS", chips: ["both"], desc: "Schemas, tables, views, procedures, functions, sequences. This is the layer that object privileges attach to. Know who owns each schema.", check: "SELECT SCHEMA_NAME, SCHEMA_OWNER FROM SYS.SCHEMAS", checkLabel: "Check it", checkH: 0.5 });
  card(s, { x: 8.7, y: 1.6, w: W, h: H, color: st.c, tint: st.t, name: "INFORMATION VIEWS", chips: ["both"], desc: "Calculation views give the business a governed shape of the data. This is the right place to apply row filters with analytic privileges.", check: "Give people the view, not the table", checkLabel: "Rule", checkH: 0.5 });
  card(s, { x: 4.4, y: 3.95, w: W, h: H, color: st.c, tint: st.t, name: "HDI CONTAINER", chips: ["both"], desc: "Each container is its own schema, owned by a generated object owner (#OO). No cross-container access unless you create a synonym and a grant on purpose.", check: "One container per app and per environment", checkLabel: "Rule", checkH: 0.5 });
  card(s, { x: 8.7, y: 3.95, w: W, h: H, color: st.c, tint: st.t, name: "OWNERSHIP", chips: ["both"], desc: "An object's owner can usually grant on it. Objects owned by a person, not a generated owner, are a risk when that person leaves.", check: "Prefer generated owners over named people", checkLabel: "Rule", checkH: 0.5 });
  strip(s, 4.4, 6.35, 8.5, 0.55, "Rule of thumb", "Grant to roles, not users. Grant on the view, not the table. Keep apps in separate containers.", st.c, st.t);
  footer(s, 4.4);
  s.addNotes("Stage 4 is what the privileges point at. Catalog objects are schemas, tables, views and procedures. Information views, mainly calculation views, are where you shape data for the business and apply row filters. HDI containers isolate each application in its own schema with a generated owner, and cross-container access has to be created deliberately with a synonym plus a grant. The ownership point matters at offboarding: if an object is owned by a named person, you have a dependency on that person. The rule of thumb at the bottom is the practical summary: roles not users, views not tables, one container per app and environment.");
}

/* ---------- 9. STAGE 5 EVIDENCE ---------- */
{
  const n = 5, st = ST[n], s = newSlide(WHITE);
  panel(s, n, "Can you prove all of this to an auditor?",
    "Controls you cannot evidence do not count. Audit, encryption and masking are what an auditor can actually inspect.",
    ["HANA Cockpit: audit policies and log", "SQL: CREATE AUDIT POLICY …", "SYS.AUDIT_POLICIES, SYS.AUDIT_LOG"]);
  stageHeader(s, n, "Stage 5 · Evidence", "Record it, protect it, and show it");
  const W = 4.2, H = 2.2;
  card(s, { x: 4.4, y: 1.6, w: W, h: H, color: st.c, tint: st.t, name: "AUDIT POLICY", chips: ["both"], desc: "Defines what is recorded: grants and revokes, user and role changes, failed logons, reads of sensitive tables. Nothing is audited until a policy is enabled.", check: "CREATE AUDIT POLICY … then ALTER AUDIT POLICY … ENABLE", checkLabel: "Syntax †", checkH: 0.5 });
  card(s, { x: 8.7, y: 1.6, w: W, h: H, color: st.c, tint: st.t, name: "AUDIT TRAIL", chips: ["both", "verify"], desc: "Where records go (system log or a database table; targets differ by platform †). Restrict who can read or clear it and forward it to your SIEM.", check: "SELECT * FROM SYS.AUDIT_LOG (needs audit rights)", checkLabel: "Read it", checkH: 0.5 });
  card(s, { x: 4.4, y: 3.95, w: W, h: H, color: st.c, tint: st.t, name: "ENCRYPTION", chips: ["both"], desc: "Data at rest, log, backups, and traffic in transit. The question is who holds the root keys. On RISE, key changes go through a request process.", check: "Ask: who owns the keys, and how are they rotated?", checkLabel: "Rule", checkH: 0.5 });
  card(s, { x: 8.7, y: 3.95, w: W, h: H, color: st.c, tint: st.t, name: "MASKING + ANONYMIZATION", chips: ["both"], desc: "Hide column values from users who need the row but not the content, and anonymize data for analytics and test use.", check: "Mask for people. Anonymize for datasets.", checkLabel: "Rule", checkH: 0.5 });
  strip(s, 4.4, 6.35, 8.5, 0.55, "What the auditor asks for", "User list with last logon · who holds powerful roles · grant change log · audit policy export · encryption status.", st.c, st.t);
  footer(s, 4.4);
  s.addNotes("Stage 5 is evidence. The most common failure is that audit is simply off, because nothing is audited until a policy is created and enabled. Cover the four parts: audit policy, where the trail goes and who can read or clear it, encryption and key ownership, and masking or anonymization. On RISE the audit evidence and key changes are an assisted service request rather than something you do alone. The audit target options differ between on-premise and HANA Cloud so I have marked that with a dagger. The strip at the bottom is the evidence pack you should be able to produce on demand.");
}

/* ---------- 10. TOOLS MATRIX ---------- */
{
  const s = newSlide(WHITE);
  title(s, "The tools of the trade", "Eight tools. You will live in the first four.");
  const hdr = (t) => ({ text: t, options: { bold: true, color: WHITE, fill: { color: INK }, fontFace: "Calibri", fontSize: 12, valign: "middle" } });
  const cell = (t, o = {}) => ({ text: t, options: Object.assign({ fontFace: "Calibri", fontSize: 11, color: INK, valign: "middle" }, o) });
  const mono = (t, c) => cell(t, { fontFace: "Courier New", bold: true, color: c, fontSize: 11 });
  const rows = [
    [hdr("Tool"), hdr("What you do there"), hdr("How to open it"), hdr("Applies to")],
    [mono("SAP HANA Cockpit", C[0]), cell("Manage users, roles and audit policies. Read the audit log. Check security status."), cell("HANA Cloud Central, then the instance, Actions, Open in SAP HANA Cockpit. On-prem: the Cockpit URL from your Basis team."), cell("Cloud + on-prem")],
    [mono("Database Explorer", C[1]), cell("Browse the catalog, run SQL, inspect grants and objects."), cell("HANA Cloud Central, Actions, Open in SAP HANA Database Explorer. Also built into Business Application Studio."), cell("Cloud + on-prem")],
    [mono("hdbsql + hdbuserstore", C[2]), cell("Scripted checks and evidence extracts. Store credentials once; run queries without typing a password."), cell("Install the SAP HANA client. hdbuserstore SET <key> <host:port> <user>, then hdbsql -U <key>."), cell("Cloud + on-prem")],
    [mono("HANA Cloud Central", C[3]), cell("Create, start and stop instances. Set allowed connections. Launch the tools above."), cell("BTP cockpit, subaccount, Instances and Subscriptions, SAP HANA Cloud."), cell("Cloud")],
    [mono("Business App Studio", C[4]), cell("Write HDI roles (.hdbrole) and grants as code; deploy database projects."), cell("BTP cockpit, Instances and Subscriptions, Business Application Studio, dev space with HANA tools."), cell("Cloud")],
    [mono("SYS system views", C[0]), cell("Evidence queries: users, roles, grants, audit policies."), cell("Any SQL console above. Needs the right catalog read rights."), cell("Cloud + on-prem")],
    [mono("DBA Cockpit", C[1]), cell("ABAP-side window onto the HANA database next to your SAP system."), cell("SAP GUI, transaction DBACOCKPIT."), cell("S/4HANA, ECC, Private")],
    [mono("SAP HANA Studio", "9B1C1C"), cell("Older Eclipse-based admin console, replaced by Cockpit."), cell("Desktop install. Seen on older on-prem landscapes."), cell("On-prem, legacy")],
  ];
  s.addTable(rows, {
    x: 0.5, y: 1.55, w: 12.3, colW: [2.35, 4.2, 4.35, 1.4], rowH: [0.38, 0.66, 0.6, 0.66, 0.55, 0.6, 0.5, 0.5, 0.5],
    border: { type: "solid", pt: 0.75, color: RULE }, margin: [0.04, 0.1, 0.04, 0.1],
  });
  footer(s);
  s.addNotes("This is the toolbox. The four you will use most: the Cockpit for administration and security status, the Database Explorer for SQL and the catalog, hdbsql with hdbuserstore for scripted evidence, and HANA Cloud Central as the front door to the first two on BTP. Business Application Studio is where you author HDI roles as code. SYS system views are not a tool but the evidence source you query from any console. DBA Cockpit is the ABAP-side window. HANA Studio is legacy. Menu names move between releases, so treat the click paths as the current shape and confirm in your tenant.");
}

/* ---------- 11. ENTRY POINTS ---------- */
{
  const s = newSlide(WHITE);
  title(s, "Entry points: four ways in", "Same database, different front doors. Pick the door that matches your role and your edition.");
  const lanes = [
    ["CLOUD ADMIN", "HANA Cloud on BTP", ["BTP cockpit", "Subaccount → Instances and Subscriptions", "SAP HANA Cloud Central", "Instance → Actions", "Open in Cockpit or Database Explorer"], C[0], T[0]],
    ["DEVELOPER", "Roles and grants as code", ["BTP cockpit", "Business Application Studio", "Dev space with HANA tools", "Database project (HDI)", "Deploy .hdbrole and grants"], C[1], T[1]],
    ["EVIDENCE SCRIPT", "Repeatable checks", ["Install SAP HANA client", "hdbuserstore SET <key> …", "hdbsql -U <key> \"<query>\"", "Run the five queries", "Save output as evidence"], C[2], T[2]],
    ["S/4HANA SIDE", "ECC, Private, RISE", ["SAP GUI", "Transaction DBACOCKPIT", "HANA database views", "Or request Cockpit access", "RISE: assisted service request"], C[4], T[4]],
  ];
  lanes.forEach((ln, i) => {
    const y = 1.6 + i * 1.33;
    s.addShape(SH.rect, { x: 0.5, y, w: 2.2, h: 1.15, fill: { color: ln[3] }, line: { color: ln[3], width: 0 } });
    s.addText(ln[0], { x: 0.62, y: y + 0.15, w: 2.0, h: 0.4, fontFace: "Calibri", fontSize: 13, bold: true, color: WHITE, charSpacing: 2, margin: 0, valign: "middle" });
    s.addText(ln[1], { x: 0.62, y: y + 0.58, w: 2.0, h: 0.45, fontFace: "Calibri", fontSize: 11.5, color: WHITE, margin: 0, valign: "top" });
    ln[2].forEach((st, j) => {
      const x = 2.95 + j * 1.98;
      s.addText(st, {
        x, y, w: 1.75, h: 1.15, shape: SH.rect, fill: { color: ln[4] }, line: { color: ln[3], width: 1 },
        fontFace: j === 2 && i === 2 ? "Courier New" : "Calibri", fontSize: 11, color: INK, align: "center", valign: "middle", margin: 0.06,
      });
      if (j < 4) arrow(s, x + 1.78, y + 0.43, ln[3], 0.18, 0.28);
    });
  });
  strip(s, 0.5, 6.9, 12.3, 0.0001, "", "", INK, GRAYBG);
  s.addText("Click paths reflect the current SAP interfaces and can change between releases. Confirm in your own tenant.", { x: 0.5, y: 6.9, w: 12.3, h: 0.25, fontFace: "Calibri", fontSize: 10.5, italic: true, color: FAINT, margin: 0 });
  footer(s);
  s.addNotes("Four doors. A cloud administrator starts in the BTP cockpit, goes to the subaccount, opens Instances and Subscriptions, launches SAP HANA Cloud Central, picks the instance and uses the Actions menu to open the Cockpit or the Database Explorer. A developer takes the Business Application Studio route and delivers roles as code. An evidence script uses the HANA client: store credentials once with hdbuserstore, then run hdbsql with the key, so no passwords sit in scripts. On the S/4HANA side, DBACOCKPIT is the ABAP-side window, and under RISE you will often request access or evidence from SAP through an assisted service request. Say clearly that menu names change by release.");
}

/* ---------- 12. FIRST FIVE QUERIES ---------- */
{
  const s = newSlide(WHITE);
  title(s, "Your first hour: five queries", "Annotated starting points for a HANA security review. Run them from Database Explorer or hdbsql.");
  const q = [
    ["SELECT USER_NAME, USER_DEACTIVATED, LAST_SUCCESSFUL_CONNECT\nFROM SYS.USERS ORDER BY LAST_SUCCESSFUL_CONNECT;", "Stage 1", "Dormant accounts, defaults still active, names nobody recognizes."],
    ["SELECT GRANTEE, PRIVILEGE, IS_GRANTABLE FROM SYS.GRANTED_PRIVILEGES\nWHERE OBJECT_TYPE = 'SYSTEMPRIVILEGE' ORDER BY GRANTEE;", "Stage 3", "DATA ADMIN or USER ADMIN on people or apps. IS_GRANTABLE = TRUE."],
    ["SELECT GRANTEE, ROLE_NAME FROM SYS.GRANTED_ROLES\nWHERE ROLE_NAME IN ('CONTENT_ADMIN','MODELING');", "Stage 2", "Broad predefined roles sitting on named individuals."],
    ["SELECT * FROM SYS.AUDIT_POLICIES;", "Stage 5", "Is any policy enabled? Does it cover grants, user changes and failed logons?"],
    ["SELECT * FROM SYS.EFFECTIVE_PRIVILEGES WHERE USER_NAME = '<USER>';", "Stages 2–4", "What can this one person really do, through every role and nesting level?"],
  ];
  const col = [C[0], C[2], C[1], C[4], C[3]], tint = [T[0], T[2], T[1], T[4], T[3]];
  q.forEach((r, i) => {
    const y = 1.6 + i * 1.04;
    s.addShape(SH.ellipse, { x: 0.5, y: y + 0.2, w: 0.55, h: 0.55, fill: { color: col[i] }, line: { color: col[i], width: 0 } });
    s.addText(String(i + 1), { x: 0.5, y: y + 0.2, w: 0.55, h: 0.55, fontFace: "Georgia", fontSize: 18, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
    s.addShape(SH.rect, { x: 1.2, y, w: 6.6, h: 0.95, fill: { color: tint[i] }, line: { color: tint[i], width: 0 } });
    s.addText(r[0], { x: 1.3, y, w: 6.4, h: 0.95, fontFace: "Courier New", fontSize: 10.5, color: INK, margin: 0, valign: "middle" });
    s.addText(r[1], { x: 8.0, y: y + 0.05, w: 1.3, h: 0.3, fontFace: "Calibri", fontSize: 11, bold: true, color: col[i], margin: 0, valign: "middle" });
    s.addText("LOOK FOR", { x: 8.0, y: y + 0.35, w: 1.3, h: 0.2, fontFace: "Calibri", fontSize: 8.5, bold: true, color: FAINT, charSpacing: 2, margin: 0 });
    s.addText(r[2], { x: 9.35, y, w: 3.45, h: 0.95, fontFace: "Calibri", fontSize: 11.5, color: INK, margin: 0, valign: "middle" });
  });
  s.addText("Starting points only. Column names and permitted values vary by release and platform †. You need catalog read and audit rights to see all rows.", { x: 0.5, y: 6.85, w: 12.3, h: 0.25, fontFace: "Calibri", fontSize: 10.5, italic: true, color: FAINT, margin: 0 });
  footer(s);
  s.addNotes("These five queries give you a first-hour picture. Query one finds dormant and default accounts. Query two finds the dangerous system privileges and anything grantable. Query three finds broad predefined roles on named people. Query four shows whether audit is even on. Query five is the effective view for one person, which is the answer to the auditor's question: what can this person actually do. Be honest that these are starting points: view and column names and allowed values can differ by release and platform, and you need the right catalog read and audit privileges to see everything.");
}

/* ---------- 13. CONSULTANT ---------- */
{
  const s = newSlide(WHITE);
  title(s, "What a security consultant is expected to deliver", "Four phases. The same pipeline, seen as a job.");
  const ph = [
    ["DESIGN", C[0], T[0], "user", ["Choose the user-type strategy: named, restricted, technical", "Draft the role concept: one role per job function, no direct grants to people", "Agree naming, ownership and a break-glass procedure for admin accounts"]],
    ["BUILD", C[1], T[1], "tool", ["Write HDI roles and grants as code in Git", "Set password, lockout and login policy; turn off what is unused", "Enable audit policies and send the trail to your SIEM; set TLS and encryption"]],
    ["OPERATE", C[2], T[2], "users", ["Run joiner, mover and leaver for database users", "Run access reviews that include DB roles and privileges", "Rotate technical-user secrets and keys on a schedule"]],
    ["PROVE", C[4], T[4], "eye", ["Produce user, role, privilege and audit evidence on demand", "Include DB users in SoD rules and governance tooling", "Answer: who can see all the data, and how do you know?"]],
  ];
  ph.forEach((p, i) => {
    const x = 0.5 + i * 3.1;
    s.addShape(SH.rect, { x, y: 1.6, w: 2.9, h: 4.15, fill: { color: p[2] }, line: { color: p[1], width: 1.5 } });
    s.addShape(SH.rect, { x, y: 1.6, w: 2.9, h: 0.75, fill: { color: p[1] }, line: { color: p[1], width: 0 } });
    s.addImage({ path: icon(p[3], "white"), x: x + 0.2, y: 1.78, w: 0.4, h: 0.4 });
    s.addText(p[0], { x: x + 0.75, y: 1.6, w: 2.0, h: 0.75, fontFace: "Georgia", fontSize: 20, bold: true, color: WHITE, margin: 0, valign: "middle" });
    s.addText(
      p[4].map((b, j) => ({ text: b, options: { bullet: { indent: 12 }, breakLine: j < 2 } })),
      { x: x + 0.2, y: 2.55, w: 2.55, h: 3.1, fontFace: "Calibri", fontSize: 12.5, color: INK, margin: 0, valign: "top", paraSpaceAfter: 9 }
    );
  });
  strip(s, 0.5, 5.95, 12.3, 0.95, "Deliverables you hand over", "Role concept  ·  Grant matrix  ·  Audit policy design  ·  Access-review pack  ·  Break-glass procedure  ·  Evidence pack for the auditor", INK, GRAYBG);
  footer(s);
  s.addNotes("This is the job in one slide. Design: user-type strategy, role concept, naming and ownership, and a break-glass procedure. Build: roles as code, password and login policy, audit policies and SIEM forwarding, encryption and TLS. Operate: joiner mover leaver for database users, access reviews that include DB roles, and secret and key rotation. Prove: evidence on demand and including database users in SoD and governance tooling. The strip at the bottom lists the documents a client will expect to receive.");
}

/* ---------- 14. TIE TO S/4HANA ---------- */
{
  const s = newSlide(WHITE);
  title(s, "How HANA ties to S/4HANA security", "People are controlled above the database. The database sees one technical user.");
  const chain = [
    ["Business user", "Fiori or SAP GUI", C[0], T[0]],
    ["ABAP server", "PFCG roles, CDS access controls", C[1], T[1]],
    ["Technical DB user", "Typically SAPHANADB", C[2], T[2]],
    ["SAP HANA database", "All clients, all company codes", C[4], T[4]],
  ];
  chain.forEach((c, i) => {
    const x = 0.5 + i * 3.1;
    s.addShape(SH.rect, { x, y: 1.65, w: 2.6, h: 1.2, fill: { color: c[3] }, line: { color: c[2], width: 1.5 } });
    s.addText(c[0], { x: x + 0.1, y: 1.72, w: 2.4, h: 0.45, fontFace: "Georgia", fontSize: 15, bold: true, color: c[2], margin: 0, valign: "middle", align: "center" });
    s.addText(c[1], { x: x + 0.1, y: 2.17, w: 2.4, h: 0.6, fontFace: "Calibri", fontSize: 11.5, color: INK, margin: 0, valign: "top", align: "center" });
    if (i < 3) arrow(s, x + 2.65, 2.13, FAINT, 0.38, 0.3);
  });
  s.addText("S/4HANA authorization lives here  ←→", { x: 0.5, y: 2.95, w: 5.7, h: 0.3, fontFace: "Calibri", fontSize: 11, bold: true, color: C[1], align: "center", margin: 0 });
  s.addText("HANA security lives here  ←→", { x: 6.7, y: 2.95, w: 6.1, h: 0.3, fontFace: "Calibri", fontSize: 11, bold: true, color: C[4], align: "center", margin: 0 });
  // bypass
  s.addShape(SH.rect, { x: 0.5, y: 3.45, w: 2.6, h: 0.95, fill: { color: "FBD5D5" }, line: { color: "9B1C1C", width: 1.5 } });
  s.addText("A person with a direct DB account", { x: 0.6, y: 3.45, w: 2.4, h: 0.95, fontFace: "Calibri", fontSize: 12, bold: true, color: "9B1C1C", align: "center", valign: "middle", margin: 0 });
  s.addShape(SH.rightArrow, { x: 3.2, y: 3.7, w: 8.6, h: 0.45, fill: { color: "9B1C1C" }, line: { color: "9B1C1C", width: 0 } });
  s.addText("SQL straight in. No PFCG. No CDS access control.", { x: 3.5, y: 3.7, w: 8.0, h: 0.45, fontFace: "Calibri", fontSize: 12.5, bold: true, color: WHITE, margin: 0, valign: "middle" });
  s.addShape(SH.rect, { x: 11.9, y: 3.45, w: 0.9, h: 0.95, fill: { color: T[4] }, line: { color: C[4], width: 1 } });
  s.addText("HANA", { x: 11.9, y: 3.45, w: 0.9, h: 0.95, fontFace: "Georgia", fontSize: 13, bold: true, color: C[4], align: "center", valign: "middle", margin: 0 });
  s.addText("THEREFORE THE CONSULTANT MUST", { x: 0.5, y: 4.65, w: 12.3, h: 0.25, fontFace: "Calibri", fontSize: 10, bold: true, color: INK, charSpacing: 2, margin: 0 });
  const must = [
    ["Minimize DB accounts", "Few named admins. No standing SELECT on the application schema for people."],
    ["Audit the exceptions", "Audit policy on direct reads of sensitive tables and on every grant change."],
    ["Review DB access too", "Put DB users and roles into access reviews and SoD, not only PFCG roles."],
  ];
  must.forEach((m, i) => {
    const x = 0.5 + i * 4.15;
    s.addShape(SH.rect, { x, y: 4.95, w: 3.95, h: 1.55, fill: { color: GRAYBG }, line: { color: RULE, width: 1 } });
    s.addShape(SH.rect, { x, y: 4.95, w: 0.08, h: 1.55, fill: { color: C[i === 0 ? 0 : i === 1 ? 1 : 2] }, line: { color: C[i], width: 0 } });
    s.addText(m[0], { x: x + 0.25, y: 5.03, w: 3.55, h: 0.4, fontFace: "Georgia", fontSize: 15, bold: true, color: INK, margin: 0, valign: "middle" });
    s.addText(m[1], { x: x + 0.25, y: 5.45, w: 3.55, h: 1.0, fontFace: "Calibri", fontSize: 12, color: INK, margin: 0, valign: "top" });
  });
  s.addText("Direct SQL access to the S/4HANA database may also carry licensing limits †. Check with your SAP contract before granting it.", { x: 0.5, y: 6.65, w: 12.3, h: 0.3, fontFace: "Calibri", fontSize: 11, italic: true, color: FAINT, margin: 0 });
  footer(s);
  s.addNotes("This is the tie to the functional layer. In S/4HANA the ABAP application server connects to HANA with one technical database user, typically SAPHANADB. End users have no database accounts. Everything we build in PFCG on ECC and Private, or in business roles on Public, and the CDS access controls, is enforced in the ABAP layer. That means anybody with a direct database account and SELECT can bypass all of it and see every client and company code. So the consultant minimizes database accounts, audits the exceptions, and puts database users and roles into access reviews and segregation of duties. The licensing remark has a dagger: direct SQL access to the S/4HANA database can be restricted by contract, so confirm before granting it.");
}

/* ---------- 15. TIE TO BTP ---------- */
{
  const s = newSlide(WHITE);
  title(s, "How HANA ties to BTP security", "The app knows the person. HANA usually knows only the app's technical user.");
  const chain = [
    ["User", "Signs in", C[0], T[0]],
    ["Identity service", "IAS authenticates", C[1], T[1]],
    ["XSUAA + scopes", "Role collections decide app access", C[2], T[2]],
    ["Your app", "CAP, Node or Java", C[3], T[3]],
    ["HDI runtime user", "Technical identity", C[4], T[4]],
    ["HANA Cloud", "Roles + privileges", INK, GRAYBG],
  ];
  chain.forEach((c, i) => {
    const x = 0.5 + i * 2.08;
    s.addShape(SH.rect, { x, y: 1.65, w: 1.8, h: 1.45, fill: { color: c[3] }, line: { color: c[2], width: 1.5 } });
    s.addText(c[0], { x: x + 0.05, y: 1.72, w: 1.7, h: 0.55, fontFace: "Georgia", fontSize: 13, bold: true, color: c[2], align: "center", valign: "middle", margin: 0 });
    s.addText(c[1], { x: x + 0.08, y: 2.3, w: 1.64, h: 0.75, fontFace: "Calibri", fontSize: 11, color: INK, align: "center", valign: "top", margin: 0 });
    if (i < 5) arrow(s, x + 1.83, 2.25, FAINT, 0.2, 0.28);
  });
  s.addText("Person-level control", { x: 0.5, y: 3.2, w: 8.2, h: 0.3, fontFace: "Calibri", fontSize: 11, bold: true, color: C[2], align: "center", margin: 0 });
  s.addText("Database-level control", { x: 8.8, y: 3.2, w: 4.0, h: 0.3, fontFace: "Calibri", fontSize: 11, bold: true, color: INK, align: "center", margin: 0 });
  // callout
  s.addShape(SH.rect, { x: 0.5, y: 3.7, w: 12.3, h: 0.8, fill: { color: "FFF1C2" }, line: { color: "E0A800", width: 1.5 } });
  s.addText("HANA sees the technical runtime user, not the person, unless you design for it.", { x: 0.7, y: 3.7, w: 11.9, h: 0.8, fontFace: "Georgia", fontSize: 17, bold: true, color: "5C3B00", margin: 0, valign: "middle" });
  // two options
  const opts = [
    ["App-enforced limits", C[2], T[2], ["The app reads scopes from the token and filters rows in code or CDS.", "Simple and common. The database trusts the app.", "Risk: any other path to the database skips the filter."]],
    ["Database-enforced limits", C[4], T[4], ["Pass the user's token to HANA through JWT login.", "Use analytic privileges so HANA filters rows per user.", "Stronger. The exact XSUAA to HANA setup needs confirming †."]],
  ];
  opts.forEach((o, i) => {
    const x = 0.5 + i * 6.25;
    s.addShape(SH.rect, { x, y: 4.7, w: 6.05, h: 2.15, fill: { color: o[2] }, line: { color: o[1], width: 1.5 } });
    s.addText(o[0], { x: x + 0.2, y: 4.78, w: 5.65, h: 0.4, fontFace: "Georgia", fontSize: 16, bold: true, color: o[1], margin: 0, valign: "middle" });
    s.addText(
      o[3].map((b, j) => ({ text: b, options: { bullet: { indent: 12 }, breakLine: j < 2 } })),
      { x: x + 0.2, y: 5.22, w: 5.65, h: 1.55, fontFace: "Calibri", fontSize: 12.5, color: INK, margin: 0, valign: "top", paraSpaceAfter: 5 }
    );
  });
  footer(s);
  s.addNotes("This is the tie to the platform layer. A user signs in through the identity service. XSUAA scopes and role collections decide what the person can do in the application. The application then talks to HANA Cloud through a generated HDI runtime user, so HANA sees the technical user, not the human. Two design options for per-user data limits. App-enforced: the app reads scopes from the token and filters in code or CDS. Simple, common, but any other path to the database skips the filter. Database-enforced: propagate the user's token through JWT login and use analytic privileges. Stronger, but the exact setup between XSUAA and HANA has a dagger and should be confirmed in your tenant. Same lesson as S/4HANA: person-level control lives above the database unless you deliberately push it down.");
}

/* ---------- 16. RISE SPLIT ---------- */
{
  const s = newSlide(WHITE);
  title(s, "Who does what under RISE", "SAP runs the platform. You still own the access model. Changes arrive as requests, not root access.");
  const cols = [
    ["SAP RUNS", INK, GRAYBG, ["Infrastructure and operating system", "HANA patching and upgrades", "Platform availability and operations"]],
    ["YOU OWN", C[4], T[4], ["Database users and roles", "Privileges and who holds powerful ones", "Audit policy design and review of the evidence", "Access reviews and segregation of duties", "Key ownership decisions (changes by request)"]],
  ];
  cols.forEach((c, i) => {
    const x = 0.5 + i * 6.25;
    s.addShape(SH.rect, { x, y: 1.65, w: 6.05, h: 3.7, fill: { color: c[2] }, line: { color: c[1], width: 1.5 } });
    s.addShape(SH.rect, { x, y: 1.65, w: 6.05, h: 0.65, fill: { color: c[1] }, line: { color: c[1], width: 0 } });
    s.addText(c[0], { x: x + 0.25, y: 1.65, w: 5.5, h: 0.65, fontFace: "Georgia", fontSize: 20, bold: true, color: WHITE, margin: 0, valign: "middle", charSpacing: 2 });
    s.addText(
      c[3].map((b, j) => ({ text: b, options: { bullet: { indent: 14 }, breakLine: j < c[3].length - 1 } })),
      { x: x + 0.25, y: 2.5, w: 5.55, h: 2.7, fontFace: "Calibri", fontSize: 14, color: INK, margin: 0, valign: "top", paraSpaceAfter: 8 }
    );
  });
  // request flow
  s.addText("HOW CHANGES MOVE", { x: 0.5, y: 5.55, w: 12.3, h: 0.25, fontFace: "Calibri", fontSize: 10, bold: true, color: INK, charSpacing: 2, margin: 0 });
  const flow = ["You design the access model", "Raise an assisted service request where needed", "SAP applies it on the platform", "You verify with evidence queries"];
  flow.forEach((f, i) => {
    const x = 0.5 + i * 3.1;
    s.addText(f, { x, y: 5.85, w: 2.75, h: 0.85, shape: SH.rect, fill: { color: GRAYBG }, line: { color: RULE, width: 1 }, fontFace: "Calibri", fontSize: 12, bold: true, color: INK, align: "center", valign: "middle", margin: 0.08 });
    if (i < 3) arrow(s, x + 2.8, 6.15, FAINT, 0.24, 0.26);
  });
  footer(s);
  s.addNotes("Under RISE, SAP runs the infrastructure, the operating system, and HANA patching and upgrades. The customer still owns the access model: database users and roles, privileges, audit policy design, access reviews and SoD, and key ownership decisions. Because you do not have root, many changes and some audit evidence retrieval go through an assisted service request. Key changes are by request. The consultant's habit is to design the model, raise the request, then verify with the evidence queries from slide 12. The exact scope of an assisted request varies by contract and service tier, so confirm with your SAP agreement.");
}

/* ---------- 17. VERIFICATION ---------- */
{
  const s = newSlide(WHITE);
  title(s, "What I checked, and what is still open", "Honest edges. Confirm the open items in your own tenant before you present them as fact.");
  s.addShape(SH.rect, { x: 0.5, y: 1.65, w: 6.05, h: 5.0, fill: { color: T[3] }, line: { color: C[3], width: 1.5 } });
  s.addText("CHECKED IN RESEARCH", { x: 0.75, y: 1.75, w: 5.5, h: 0.35, fontFace: "Calibri", fontSize: 12, bold: true, color: C[3], charSpacing: 2, margin: 0, valign: "middle" });
  s.addText(
    [
      "User types and the predefined users",
      "Role models: catalog, HDI, repository (legacy)",
      "The six privilege types",
      "HDI container isolation",
      "Cockpit, Database Explorer, Cloud Central, hdbsql, BAS, Studio",
      "S/4HANA uses one technical DB user; PFCG and CDS apply through ABAP only",
      "DBADMIN is a HANA Cloud concept; RISE Private differs",
      "RISE split: SAP infra and patching; customer access model",
    ].map((b, j, a) => ({ text: b, options: { bullet: { indent: 12 }, breakLine: j < a.length - 1 } })),
    { x: 0.75, y: 2.2, w: 5.6, h: 4.3, fontFace: "Calibri", fontSize: 12.5, color: INK, margin: 0, valign: "top", paraSpaceAfter: 5 }
  );
  s.addShape(SH.rect, { x: 6.75, y: 1.65, w: 6.05, h: 5.0, fill: { color: "FFF1C2" }, line: { color: "E0A800", width: 1.5 } });
  s.addText("† STILL OPEN", { x: 7.0, y: 1.75, w: 5.5, h: 0.35, fontFace: "Calibri", fontSize: 12, bold: true, color: "7A4B00", charSpacing: 2, margin: 0, valign: "middle" });
  s.addText(
    [
      "Kerberos and X.509 login on HANA Cloud",
      "The full list of predefined roles per release",
      "SAP Data Custodian status and key-management options",
      "Exact XSUAA to HANA JWT propagation setup",
      "Licensing limits on direct SQL to the S/4HANA database",
      "Audit target options on HANA Cloud versus on-prem",
      "System view column names and values by release",
      "Menu and app names in Cockpit and Cloud Central",
    ].map((b, j, a) => ({ text: b, options: { bullet: { indent: 12 }, breakLine: j < a.length - 1 } })),
    { x: 7.0, y: 2.2, w: 5.6, h: 4.3, fontFace: "Calibri", fontSize: 12.5, color: INK, margin: 0, valign: "top", paraSpaceAfter: 5 }
  );
  footer(s);
  s.addNotes("Be transparent. The left side is what I checked in research against SAP documentation. The right side is what I could not fully confirm and have marked with a dagger throughout. If you present this publicly, verify the right-hand list in your own tenant or against the current SAP Help Portal first. The aim is that the deck is trustworthy because it shows its edges.");
}

/* ---------- 18. SOURCES ---------- */
{
  const s = newSlide(WHITE);
  title(s, "Where to go deeper", "SAP Help Portal documents to read alongside this deck. Search by these titles; releases differ.");
  const src = [
    ["SAP HANA Security Guide", "User types, roles, privileges, authentication, auditing, encryption (on-prem platform)."],
    ["SAP HANA Cloud Security Guide", "The same topics for HANA Cloud, including what differs from on-prem."],
    ["SAP HANA SQL Reference: System Views", "Column-level definitions for USERS, GRANTED_PRIVILEGES, AUDIT_POLICIES, AUDIT_LOG and more."],
    ["SAP HANA Cockpit documentation", "Security and user management apps, audit configuration."],
    ["SAP HANA Cloud Administration + Developer Guides", "Cloud Central, allowed connections, HDI containers and roles as code."],
    ["SAP Business Application Studio documentation", "Dev spaces, database projects and deployment."],
  ];
  src.forEach((r, i) => {
    const y = 1.6 + i * 0.86;
    s.addShape(SH.rect, { x: 0.5, y, w: 0.08, h: 0.7, fill: { color: C[i % 5] }, line: { color: C[i % 5], width: 0 } });
    s.addText(r[0], { x: 0.75, y, w: 4.8, h: 0.7, fontFace: "Georgia", fontSize: 14, bold: true, color: INK, margin: 0, valign: "middle" });
    s.addText(r[1], { x: 5.7, y, w: 7.1, h: 0.7, fontFace: "Calibri", fontSize: 12.5, color: MUTED, margin: 0, valign: "middle" });
  });
  s.addText("Pair this deck with a hands-on system: a HANA Cloud trial or a sandbox instance is enough to practice every query on slide 12.", { x: 0.5, y: 6.8, w: 12.3, h: 0.3, fontFace: "Calibri", fontSize: 11, italic: true, color: FAINT, margin: 0 });
  footer(s);
  s.addNotes("These are document titles, not links, because help.sap.com paths change. Search the title and pick your release. The SQL Reference system views chapter is the one to keep open while you write evidence queries.");
}

/* ---------- 19. CLOSE ---------- */
{
  const s = newSlide(GRAYBG);
  for (let i = 0; i < 5; i++) s.addShape(SH.rect, { x: i * 2.666, y: 0, w: 2.667, h: 0.25, fill: { color: C[i] }, line: { color: C[i], width: 0 } });
  s.addText("Account → Role → Privilege → Object → Evidence", { x: 0.7, y: 1.1, w: 11.9, h: 0.8, fontFace: "Georgia", fontSize: 32, bold: true, color: INK, margin: 0, align: "center" });
  s.addText("When HANA access is wrong, name the stage that failed. Then fix it there.", { x: 0.7, y: 2.0, w: 11.9, h: 0.5, fontFace: "Calibri", fontSize: 18, color: MUTED, margin: 0, align: "center" });
  const tie = [
    ["S/4HANA", "People are controlled in ABAP. The database sees one technical user. Review direct DB access.", C[1]],
    ["BTP", "Scopes govern the app. HANA sees the runtime user unless you propagate identity.", C[2]],
    ["RISE", "SAP runs the platform. You own the access model and the evidence.", C[4]],
  ];
  tie.forEach((t, i) => {
    const x = 0.7 + i * 4.0;
    s.addShape(SH.rect, { x, y: 2.9, w: 3.8, h: 1.7, fill: { color: WHITE }, line: { color: t[2], width: 1.5 } });
    s.addText(t[0], { x: x + 0.2, y: 2.98, w: 3.4, h: 0.4, fontFace: "Georgia", fontSize: 17, bold: true, color: t[2], margin: 0, valign: "middle" });
    s.addText(t[1], { x: x + 0.2, y: 3.42, w: 3.4, h: 1.1, fontFace: "Calibri", fontSize: 12.5, color: INK, margin: 0, valign: "top" });
  });
  s.addShape(SH.rect, { x: 0.7, y: 5.0, w: 11.9, h: 1.85, fill: { color: WHITE }, line: { color: RULE, width: 1 } });
  s.addText(
    [
      { text: "John Kayode-Abusi", options: { bold: true, fontSize: 18, fontFace: "Georgia", color: INK, breakLine: true } },
      { text: "Cybersecurity Engineering Practitioner | Security across AI, Cloud, Product, Platform, Infrastructure and ERP", options: { fontSize: 12.5, color: MUTED, breakLine: true } },
      { text: "linkedin.com/in/johnkayode-abusi   ·   YouTube: @SecureTechWithJKA   ·   Spotify: BlackGreyWhite Cybersec Podcast", options: { fontSize: 12.5, color: C[0], bold: true } },
    ],
    { x: 1.0, y: 5.1, w: 11.3, h: 1.65, fontFace: "Calibri", margin: 0, valign: "middle", paraSpaceAfter: 6 }
  );
  s.addNotes("Close on the diagnostic habit: name the stage that failed, then fix it there. Then the three ties: S/4HANA controls people in ABAP and the database sees a technical user; BTP scopes govern the app and HANA sees the runtime user unless you propagate identity; RISE means SAP runs the platform and you own the access model and the evidence. Point to the channels.");
}

pptx.writeFile({ fileName: require("path").join(__dirname, "..", "..", "decks", "HANA_Security_End_to_End.pptx") }).then((f) => console.log("wrote", f));
