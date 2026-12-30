process.env.DECK_NAME = "SAP BTP Security, End to End";
const X = require("./lib2.js");
const { L, C, T, titleSlide, roadmapSlide, tilesSlide, pipelineSlide, stageSlide, matrixSlide, lanesSlide, checksSlide, phasesSlide, tieSlide, splitSlide, verifySlide, sourcesSlide, closeSlide } = X;
const { pptx } = L;
const ICONS = ["cloud", "user", "users", "link", "eye"];

titleSlide({
  kicker: "SAP BTP SECURITY",
  headline: "From tenant to evidence",
  blurb: "The five-stage security pipeline on SAP BTP, the tools and entry points you work with, what a security consultant is expected to deliver, and how it ties to S/4HANA, HANA and governance.",
  stages: [["Tenant", "Where does it live?"], ["Identity", "Who are they?"], ["Role", "What may they do?"], ["Connect", "What can it reach?"], ["Evidence", "Can you prove it?"]],
  icons: ICONS,
}).addNotes("Open: this deck is standalone. The story is the platform layer, SAP BTP, and the five stages every request and every admin action crosses: tenant, identity, role, connect, evidence. These stage names are my teaching labels, not SAP's official terms. SAP organizes the same ideas under account administration, identity and trust, authorization, connectivity and auditing.");

roadmapSlide({
  items: [
    ["The model", "A five-stage pipeline. Every BTP security control fits one stage, so you always know where a gap lives.", "Slides 3–9"],
    ["The tools", "Where to open each tool, how to reach it, and which environment it applies to.", "Slides 10–12"],
    ["The job", "What a security consultant is expected to design, build, operate and prove on BTP.", "Slide 13"],
    ["The tie", "How BTP connects to S/4HANA, HANA and governance, and who does what on a public-cloud platform.", "Slides 14–17"],
  ],
  conv: "† marks a claim I could not fully confirm. Chips mark scope: CLOUD (SAP BTP) and † VERIFY (confirm in your tenant).",
  notes: "Four deliverables: the model, the tools, the job and the tie. Point out the dagger convention. Anything I could not fully confirm is marked, and the verification slide lists them.",
});

tilesSlide({
  heading: "Where SAP BTP sits: three environments, not one",
  sub: "BTP is a platform that hosts several runtimes. Each has its own authorization model.",
  tiles: [
    { icon: "cloud", title: "Cloud Foundry environment", bullets: ["Orgs and spaces sit under a subaccount.", "Apps in Node.js, Java or CAP.", "Access: XSUAA scopes grouped into role collections."], chips: ["cloud"], foot: "Most extension apps", color: C[0], tint: T[0] },
    { icon: "server", title: "Kyma environment", bullets: ["Kubernetes-based runtime for containers and functions.", "Cluster access uses Kubernetes RBAC †.", "Apps still check scopes from the identity service."], chips: ["cloud", "verify"], foot: "Container-first teams", color: C[1], tint: T[1] },
    { icon: "db", title: "ABAP environment", bullets: ["Cloud ABAP runtime for clean-core extensions.", "Not classic PFCG.", "Access: business roles that bundle business catalogs."], chips: ["cloud"], foot: "ABAP teams", color: C[3], tint: T[3] },
  ],
  stripLabel: "The point", stripText: "Do not ask is this BTP. Ask which environment you are administering right now.",
  notes: "Same theme as the series opener: BTP is a platform that hosts several runtimes. Cloud Foundry and Kyma are not ABAP. The ABAP environment is, but uses business roles and catalogs rather than classic PFCG. Kyma's access model has a dagger because the exact identity wiring varies. The consultant's first question is always which environment.",
});

pipelineSlide({
  heading: "The five-stage SAP BTP security pipeline",
  sub: "Every request and every admin action passes stages 1 to 4. Stage 5 records and proves what happened.",
  info: [
    ["Tenant", "Where does it live?", ["Global account", "Directories, subaccounts", "Entitlements"]],
    ["Identity", "Who are they?", ["IAS authentication", "IPS provisioning", "Trust configuration"]],
    ["Role", "What may they do?", ["Role collections", "Org and space roles", "Environment models"]],
    ["Connect", "What can it reach?", ["Destinations", "Cloud Connector", "Secrets and routes"]],
    ["Evidence", "Can you prove it?", ["Audit Log service", "Viewer and API", "SIEM forwarding"]],
  ],
  icons: ICONS, bracketLeft: ["STAGES 1–4  ·  DECIDE ACCESS AND REACH", "STAGE 5  ·  PROVES IT"],
  stripText: "When something is wrong on BTP, name the stage: wrong tenant, wrong identity, wrong role, wrong reach, or no evidence.",
  notes: "This is the mental model for the rest of the deck. Stage 1 is the account structure. Stage 2 is identity and trust. Stage 3 is roles, in whichever environment you are in. Stage 4 is what the app can reach and as whom. Stage 5 is evidence. When access is wrong, name the stage.",
});

stageSlide({
  n: 1, iconName: "cloud", question: "Where does it live, and who administers it?",
  problem: "Without a clear account structure, one over-powered admin can reach every environment, and nobody knows which subaccount holds production.",
  doors: ["BTP cockpit: Account Explorer", "btp CLI: btp list accounts/subaccount", "Global account and directory views"],
  heading: "Stage 1 · Tenant", sub: "Four building blocks. The subaccount is the security boundary.",
  cards: [
    { name: "GLOBAL ACCOUNT", chips: ["cloud"], desc: "Your contract with SAP. Holds entitlements, directories and subaccounts. Its administrator manages subaccounts, role collections, identity providers and regions.", check: "btp get accounts/global-account" },
    { name: "DIRECTORY", chips: ["cloud"], desc: "Optional grouping of subaccounts, such as by business unit or environment. Has its own Directory Administrator and Viewer role collections.", label: "Rule", check: "Group by risk level, not by org chart" },
    { name: "SUBACCOUNT", chips: ["cloud"], desc: "The security boundary. Trust configuration, role collections, destinations and environments live here. Subaccount Administrator runs it.", check: "btp list accounts/subaccount" },
    { name: "ENTITLEMENTS", chips: ["cloud"], desc: "Which services and quotas a subaccount may use. The gate before any service instance exists. Check regularly for deprecated entitlements.", label: "Rule", check: "Grant services per subaccount, not by default" },
  ],
  tilesLabel: "ADMINISTRATOR ROLE COLLECTIONS YOU WILL MEET",
  tiles: [
    ["Global Account Administrator", "Subaccounts, role collections, identity providers, entitlements."],
    ["Subaccount Administrator", "Plus Cloud Connector and Destination administration."],
    ["Viewer collections", "Read-only, and each includes an auditor role."],
    ["Defaults are fixed", "Default collections cannot be changed or deleted. Copy them."],
  ],
  notes: "Stage 1 is the tenant. The global account holds entitlements and subaccounts. Directories group subaccounts. The subaccount is the real security boundary: trust, role collections, destinations and environments are configured there. SAP delivers default administrator role collections such as Global Account Administrator and Subaccount Administrator, plus viewer collections. The default collections cannot be changed, so copy them if you need a variation.",
});

stageSlide({
  n: 2, iconName: "user", question: "Who are they, and who vouches for them?",
  problem: "Two user stores, one in BTP and one in your company, drift apart. Leavers keep access and nobody notices.",
  doors: ["Cloud Identity Services admin console", "Subaccount → Security → Trust Configuration", "IPS: source and target systems"],
  heading: "Stage 2 · Identity", sub: "One sign-in, one source of truth, and trust you chose on purpose",
  cards: [
    { name: "IDENTITY AUTHENTICATION", chips: ["cloud"], desc: "IAS signs users in and brokers trust to your corporate identity provider, so BTP and SAP apps share one sign-in. Keep it a broker, not a second user store.", label: "Open", check: "Cloud Identity Services admin console †" },
    { name: "IDENTITY PROVISIONING", chips: ["cloud"], desc: "IPS creates, updates and removes users across systems: joiners, movers, leavers. A source system feeds it; targets such as BTP and S/4HANA receive it.", label: "Rule", check: "A leaver must vanish from every target" },
    { name: "TRUST CONFIGURATION", chips: ["cloud"], desc: "Per subaccount, which identity providers BTP trusts. The SAP default provider stays available unless you change it. Administrators should come from your corporate IdP.", label: "Open", check: "Subaccount → Security → Trust Configuration" },
    { name: "SHADOW USERS", chips: ["cloud"], desc: "Adding someone to a Cloud Foundry org or space creates a user in the subaccount with no role collections. Clean up when people leave.", label: "Watch", check: "Origin identity provider on every member" },
  ],
  stripLabel: "Two kinds of user", stripText: "Platform users administer BTP. Business users use your apps. Keep their roles and identity providers separate.",
  notes: "Stage 2 is identity. IAS signs users in and brokers trust to your corporate IdP; IPS provisions identities across systems. Trust configuration is per subaccount and decides which identity providers BTP will accept. Watch shadow users: when someone is added to a Cloud Foundry org or space and does not exist in the subaccount, the platform creates them with no role collections. Those accounts need to be cleaned up at offboarding. Platform users and business users must stay separate. Menu names in the IAS and IPS consoles move between releases, so confirm them.",
});

stageSlide({
  n: 3, iconName: "users", question: "What may this person do, and where is that decided?",
  problem: "Three environments, three role models. Reviewing only one leaves the others unwatched.",
  doors: ["Subaccount → Security → Role Collections", "Cloud Foundry → Org and Space Members", "Kyma dashboard: RBAC †"],
  heading: "Stage 3 · Role", sub: "One pattern, three implementations. Know which one you are reviewing.", cols: 3,
  cards: [
    { name: "CLOUD FOUNDRY", chips: ["cloud"], desc: "The app defines scopes in xs-security.json. Role templates become roles, and roles are bundled into role collections you assign. The application router enforces scopes before the request reaches the app.", label: "Rule", check: "Assign role collections, not single roles", checkH: 0.65 },
    { name: "KYMA", chips: ["verify"], desc: "Kubernetes RBAC controls who can do what in the cluster, with identity coming from your provider †. The apps inside still check scopes from the identity service.", label: "Rule", check: "Review cluster bindings as well as app scopes", checkH: 0.65 },
    { name: "ABAP ENVIRONMENT", chips: ["cloud"], desc: "Runs ABAP, but not classic PFCG. Business roles bundle business catalogs, which grant access to launchpad apps and services.", label: "Rule", check: "SAP curates catalogs, you assign business roles", checkH: 0.65 },
  ],
  tilesLabel: "FOUR THINGS THAT CATCH PEOPLE OUT",
  tiles: [
    ["Org and space roles", "A separate membership layer: Org Manager, Space Developer and others. Hidden at subaccount level."],
    ["Default collections", "Cannot be changed or deleted. Copy them."],
    ["IdP group mapping", "Map identity provider groups to role collections so assignment scales."],
    ["Test as non-admin", "Admin access hides scope mistakes."],
  ],
  notes: "Stage 3 is roles, and this is where the three environments show up. In Cloud Foundry the app defines scopes in xs-security.json, role templates become roles, and role collections bundle roles for assignment. The application router enforces scopes before the request reaches the app. Kyma uses Kubernetes RBAC for the cluster, with the dagger because the identity wiring varies. The ABAP environment uses business roles and catalogs. Four traps: Cloud Foundry org and space roles are a separate membership layer that does not show at subaccount level; default role collections cannot be changed; map IdP groups so assignment scales; and always test with a non-admin user.",
});

stageSlide({
  n: 4, iconName: "link", question: "What can the app reach, and as whom?",
  problem: "An app that calls S/4HANA with one shared technical user quietly gives every BTP user that user's rights.",
  doors: ["Subaccount → Connectivity → Destinations", "Cloud Connector admin UI", "Credential Store service instance"],
  heading: "Stage 4 · Connect", sub: "Six pieces decide reach. Secrets and identity are the two that matter most.",
  cards: [
    { name: "DESTINATION SERVICE", chips: ["cloud"], desc: "Stores the target URL and how to authenticate to it.", label: "Role", check: "Destination Administrator", checkH: 0.34 },
    { name: "CLOUD CONNECTOR", chips: ["verify"], desc: "Outbound tunnel to on-premise systems. No inbound hole in your firewall.", label: "Role", check: "Cloud Connector Administrator", checkH: 0.34 },
    { name: "CREDENTIAL STORE", chips: ["cloud"], desc: "Holds passwords, keys and keyrings for runtime retrieval, not in config.", label: "Rule", check: "No secret in code or config", checkH: 0.34 },
    { name: "APPLICATION ROUTER", chips: ["cloud"], desc: "Front door of the app. Forces login and scope checks first.", label: "File", check: "xs-app.json routes", checkH: 0.34 },
    { name: "API MANAGEMENT", chips: ["cloud"], desc: "Policies, keys and rate limits on APIs you expose or consume.", label: "Where", check: "Integration Suite capability", checkH: 0.34 },
    { name: "SERVICE KEYS + BINDINGS", chips: ["cloud"], desc: "Credentials an app uses to call a service. Scope and rotate them.", label: "List", check: "cf service-keys <instance>", checkH: 0.34 },
  ],
  stripLabel: "Choose on purpose", stripText: "Principal propagation forwards the user to the backend. A shared technical user does not.", descSize: 10.5,
  notes: "Stage 4 is reach. Destinations store the target and the authentication. Cloud Connector is an outbound tunnel to on-premise systems, with its own administrator role. Credential Store keeps secrets out of code. The application router is the front door and enforces login and scope checks. API Management and Integration Suite apply policies to APIs. Service keys are credentials; scope and rotate them. The strip is the most important line: principal propagation forwards the person; a shared technical user does not.",
});

stageSlide({
  n: 5, iconName: "eye", question: "Can you prove who did what on the platform?",
  problem: "Audit logs that are never retrieved, forwarded or kept long enough are just storage. The auditor asks for last quarter.",
  doors: ["Audit Log Viewer †", "Audit Log service API (OAuth 2.0)", "Cloud Logging"],
  heading: "Stage 5 · Evidence", sub: "Record it, retrieve it, keep it, forward it",
  cards: [
    { name: "AUDIT LOG SERVICE", chips: ["cloud"], desc: "Records logons and failures, role and permission changes, configuration changes and admin actions. Default retention is 90 days. Retrieve it through the API with OAuth 2.0.", label: "Plans", check: "Subaccount events: default plan. Global account: central plan †", checkH: 0.6 },
    { name: "AUDIT LOG VIEWER", chips: ["verify"], desc: "A viewer per subaccount and one for the global account in the cockpit †. It shows logs. It does not keep them longer.", label: "Rule", check: "Viewing is not retention" },
    { name: "CLOUD FOUNDRY AUDIT EVENTS", chips: ["cloud"], desc: "Platform-level events with a 31-day default retention. Read with a read-only identity holding Org Auditor and Space Auditor roles.", label: "Endpoint", check: "/v3/audit_events" },
    { name: "SIEM FORWARDING", chips: ["cloud"], desc: "Pull logs on a schedule into your SIEM so evidence outlives the retention window. Cloud Logging is the BTP-side option.", label: "Rule", check: "Forward before day 31 and day 90" },
  ],
  stripLabel: "What the auditor asks for", stripText: "Admin member lists · role collection assignments · trust settings · destination inventory · an audit log extract.", cardCheckH: 0.5,
  notes: "Stage 5 is evidence. The Audit Log service records logons, failures, role and permission changes and admin actions. Default retention is 90 days and you retrieve logs through the API using OAuth. Subaccount events come through the default plan; global account events need the central plan, which carries a dagger because it varies by region. Cloud Foundry audit events are separate with a 31-day default. The viewer is convenient but it is not retention. The practical rule: forward to your SIEM before the window closes.",
});

matrixSlide({
  heading: "The tools of the trade", sub: "Eight tools. You will live in the first three.",
  rows: [
    ["Tool", "What you do there", "How to open it", "Applies to"],
    ["BTP cockpit", "Account Explorer, subaccounts, entitlements, trust, role collections, destinations.", "Sign in to the cockpit for your region. Account Explorer, then the subaccount.", "Cloud"],
    ["btp CLI", "Scripted account inventory and evidence extracts.", "btp login, then btp get accounts/global-account and btp list accounts/subaccount.", "Cloud"],
    ["cf CLI", "Cloud Foundry orgs, spaces, services and keys.", "cf login to the API endpoint, then target the org and space.", "Cloud Foundry"],
    ["Cloud Identity console", "Corporate IdP trust, applications and provisioning.", "Open the IAS and IPS admin consoles of your tenant †.", "Cloud"],
    ["Cloud Connector UI", "Map on-premise systems and resources to a subaccount.", "Browser to the Cloud Connector host on your own network.", "Hybrid"],
    ["Destination editor", "Manage destinations, certificates and trust.", "Cockpit: subaccount, Connectivity, Destinations.", "Cloud"],
    ["Audit Log Viewer", "Browse audit events.", "Cockpit: subaccount or global account, audit log viewer †.", "Cloud"],
    ["Kyma dashboard", "Kubernetes RBAC, bindings and workloads.", "Cockpit: subaccount, Kyma environment, dashboard link †.", "Kyma"],
  ],
  colW: [2.35, 4.2, 4.35, 1.4], rowH: [0.38, 0.62, 0.6, 0.55, 0.55, 0.55, 0.5, 0.5, 0.5], monoColors: C,
  notes: "The toolbox. The cockpit is where you spend most of the time. The btp CLI turns it into repeatable evidence. The cf CLI covers Cloud Foundry orgs, spaces and service keys. The Cloud Identity consoles handle trust and provisioning. Cloud Connector is installed on your network, not in the cockpit. The Audit Log Viewer and Kyma dashboard links have daggers because the exact navigation changes between releases.",
});

lanesSlide({
  heading: "Entry points: four ways in", sub: "Same platform, different front doors. Pick the door that matches your role.",
  lanes: [
    { name: "PLATFORM ADMIN", sub: "Account and security", c: 0, steps: ["BTP cockpit", "Account Explorer", "Subaccount", "Security", "Trust Configuration or Role Collections"] },
    { name: "DEVELOPER", sub: "Cloud Foundry", c: 1, steps: ["Install cf CLI", "cf login", "Target org and space", "cf services", "cf service-keys <instance>"], mono: 4 },
    { name: "AUTOMATION", sub: "Repeatable evidence", c: 2, steps: ["Install btp CLI", "btp login", "btp get accounts/ global-account", "btp list accounts/ subaccount", "Save output as evidence"] },
    { name: "IDENTITY ADMIN", sub: "Trust and provisioning", c: 4, steps: ["IAS admin console", "Corporate Identity Providers †", "Applications and Resources †", "IPS source and targets", "Test a leaver end to end"] },
  ],
  note: "Click paths reflect current SAP interfaces and can change between releases. Confirm in your own tenant.",
  notes: "Four doors. A platform admin starts in the cockpit and works through Account Explorer to the subaccount's Security area. A developer uses the cf CLI. Automation uses the btp CLI so evidence is repeatable. An identity admin works in the Cloud Identity consoles; menu names carry daggers because they move.",
});

checksSlide({
  heading: "Your first hour: five checks", sub: "Annotated starting points for a BTP security review. No scripts needed, only the cockpit.",
  items: [
    ["Cockpit → Account Explorer → Members", "Stage 1", "Too many admins, or no named owner for the global account.", "sans"],
    ["Subaccount → Security → Trust Configuration", "Stage 2", "Default provider still enabled; identity providers nobody recognizes.", "sans"],
    ["Subaccount → Security → Role Collections and Users", "Stage 3", "Powerful collections on individuals; shadow users with no purpose.", "sans"],
    ["Subaccount → Connectivity → Destinations", "Stage 4", "Stored passwords; a technical user behind a shared destination.", "sans"],
    ["Audit Log Viewer and the Audit Log service API", "Stage 5", "Logs never fetched or forwarded; retention shorter than the audit period.", "sans"],
  ],
  note: "Starting points only. Navigation labels vary by release and by environment †.", monoSize: 13,
  notes: "Five checks that give a first-hour picture. Admins and owners, trust configuration, who holds powerful role collections, which destinations use stored credentials, and whether audit logs are retrievable and forwarded. Menu labels can differ by release.",
});

phasesSlide({
  heading: "What a security consultant is expected to deliver", sub: "Four phases. The same pipeline, seen as a job.",
  phases: [
    ["DESIGN", ["Structure subaccounts by risk and environment", "Make the corporate IdP the trust anchor", "Draft the role model per environment: Cloud Foundry, Kyma, ABAP", "Decide principal propagation versus technical users"]],
    ["BUILD", ["Configure trust, IPS and role collections", "Create destinations; move secrets into Credential Store", "Enable audit log retrieval and forwarding", "Test with a non-admin user"]],
    ["OPERATE", ["Run joiner, mover, leaver through IPS", "Review admins and role collection holders", "Rotate service keys and certificates", "Prune shadow users and unused destinations"]],
    ["PROVE", ["Extract admins, assignments and trust settings on demand", "Show audit logs are kept and reviewed", "Feed BTP roles into SoD analysis", "Answer: who administers this platform, and who reaches S/4HANA through it?"]],
  ],
  deliver: "Subaccount design  ·  Role model per environment  ·  Destination and secret inventory  ·  Audit retention plan  ·  Access-review pack  ·  Evidence pack",
  notes: "The job on one slide. Design: account structure, trust anchor, role model per environment, and the propagation decision. Build: trust and provisioning, role collections, destinations and secrets, audit retrieval. Operate: joiner mover leaver, reviews, rotation, pruning. Prove: evidence on demand, feeding BTP roles into SoD, and the two questions an auditor will ask.",
});

tieSlide({
  heading: "How BTP ties to S/4HANA security", sub: "BTP decides what the person may do in the app. S/4HANA decides what whoever arrives may do in the business system.",
  chain: [
    ["Business user", "Signs in through IAS", C[0], T[0]],
    ["BTP app", "XSUAA scopes and role collections", C[3], T[3]],
    ["Destination + connector", "Cloud Connector, or a communication arrangement on Public", C[2], T[2]],
    ["S/4HANA", "PFCG or business roles decide", C[1], T[1]],
  ],
  leftLabel: "BTP authorizes the person here", rightLabel: "S/4HANA authorizes whoever arrives", leftW: 6.0,
  callout: "A technical user on the destination gives every BTP user that user's S/4HANA rights.",
  boxes: [
    ["Prefer principal propagation", "Forward the signed-in user so S/4HANA applies that person's own roles."],
    ["Design both sides together", "A BTP scope does not grant S/4HANA access. Map the two in one table."],
    ["Inventory every destination", "Know which use a technical user, what it can do, and who owns it."],
  ],
  foot: "A side-by-side app is not a Fiori app: the S/4HANA front door is checked by PFCG or business roles, the BTP front door by scopes.",
  notes: "This is the tie to the functional layer. A BTP app calls S/4HANA through a destination, often via Cloud Connector, or through a communication arrangement on Public Edition. BTP authorizes the person in the app. S/4HANA authorizes whoever arrives. If the destination uses a shared technical user, every BTP user inherits that user's S/4HANA rights. The fix is principal propagation, or a deliberately narrow technical user, plus an inventory of destinations. Also restate: a side-by-side app is not a Fiori app; the two front doors are checked by different models.",
});

tieSlide({
  heading: "How BTP ties to HANA", sub: "The app knows the person. HANA Cloud usually knows only the app's technical user.",
  chain: [
    ["User", "Signs in through IAS", C[0], T[0]],
    ["BTP app", "Scopes decide app access", C[3], T[3]],
    ["HDI runtime user", "Technical identity", C[2], T[2]],
    ["SAP HANA Cloud", "Roles and privileges", C[4], T[4]],
  ],
  leftLabel: "Person-level control", rightLabel: "Database-level control", leftW: 6.0,
  callout: "HANA sees the runtime user, not the person, unless you design for it.",
  boxes: [
    ["Choose where limits live", "App-enforced filters are simple. Database-enforced filters need identity passed through †."],
    ["Own the HDI roles", "Keep role files in Git and review who can deploy them."],
    ["Lock the front door", "Set allowed connections and treat service keys as secrets."],
  ],
  foot: "The database detail is in the SAP HANA Security deck of this series.",
  notes: "The tie to the data layer. The app authenticates the person and checks scopes. It then reaches HANA Cloud through a generated HDI runtime user. HANA sees that technical user. To enforce per-user limits in the database you pass identity through and use analytic privileges; the exact setup has a dagger. Otherwise the filter lives in the app. Either way, own the HDI role files, set allowed connections, and treat service keys as secrets.",
});

tieSlide({
  heading: "How BTP ties to governance", sub: "SAP IAG can bring BTP application roles and users into SoD analysis.",
  chain: [
    ["BTP apps", "Roles and users †", C[3], T[3]],
    ["IAG access analysis", "Extracts and checks", C[4], T[4]],
    ["Risk found", "SoD rules for BTP apps", C[2], T[2]],
    ["Request or review", "Remediate or certify", C[0], T[0]],
  ],
  leftLabel: "Platform layer", rightLabel: "Governance layer", leftW: 3.0,
  callout: "IAG extracts BTP application roles and users for SoD. Role collections themselves are not confirmed †.",
  boxes: [
    ["Feed BTP into governance", "Connect BTP so platform roles are reviewed with the rest of the estate."],
    ["Provision through IPS", "Joiner, mover, leaver stays in one flow across BTP and your other systems."],
    ["Send events to audit", "IAG can send security and configuration events to the SAP Audit Log service."],
  ],
  foot: "The governance detail is in the SAP GRC and IAG deck of this series.",
  notes: "The tie to the governance layer. According to a July 2025 SAP user-group update, IAG can synchronize BTP authorizations and run SoD checks by extracting data-level authorizations for BTP application roles and users. It does not specifically mention role collections, which is why that point carries a dagger. IAG can also send security and configuration events to the SAP Audit Log service. The practical advice: treat BTP as in scope for access reviews, not as a separate world.",
});

splitSlide({
  heading: "Who does what on BTP", sub: "Shared responsibility on a public-cloud platform. SAP runs it; you secure how it is used.",
  left: { head: "SAP RUNS", color: "14202B", tint: "F4F6F9", items: ["Platform infrastructure and availability", "Service patching and upgrades", "Operation of managed services such as Audit Log and Cloud Identity Services"] },
  right: { head: "YOU OWN", color: C[4], tint: T[4], items: ["Account structure and entitlements", "Trust, users and provisioning", "Role collections and who holds them", "Destinations, secrets and keys", "Audit retention, forwarding and review"] },
  flow: ["You design the model", "Configure in cockpit, IAS and IPS", "SAP runs the service", "You verify with evidence"],
  notes: "Shared responsibility. SAP runs the platform and the managed services. You own how it is used: account structure, trust, users, role collections, destinations, secrets, and audit retention. The habit is the same as on the other layers: design the model, configure it, let SAP run the service, and verify with evidence.",
});

verifySlide({
  left: [
    "Account model and administrator role collections",
    "Role collections group application roles per subaccount",
    "Cloud Foundry org and space roles, and shadow users",
    "Trust configuration at subaccount level, SAP default provider",
    "Audit Log service: 90-day default, OAuth retrieval",
    "Cloud Foundry audit events: 31-day default",
    "btp CLI: login, account and subaccount commands",
    "IAG extracts BTP application roles and users for SoD",
  ],
  right: [
    "Kyma access model with IAS and Kubernetes RBAC",
    "btp CLI command names for the security group",
    "Audit Log Viewer availability and retention by region",
    "Menu names in the IAS and IPS admin consoles",
    "Whether IAG reads role collections or application roles only",
    "ABAP environment role details",
    "Principal propagation setup for each scenario",
    "Cloud Logging plan limits and retention",
  ],
  notes: "Be transparent. The left is what I checked against SAP Learning, SAP user-group material and published articles. The right is what I could not fully confirm and marked with a dagger. Verify the right-hand list in your own tenant or on the current SAP Help Portal before presenting it as fact.",
});

sourcesSlide({
  heading: "Where to go deeper", sub: "Search these titles on SAP Learning and the SAP Help Portal. Releases differ.",
  src: [
    ["Architecting Security for SAP BTP", "SAP Learning course: account model, administrator roles, trust, role collections."],
    ["SAP BTP Fundamentals Level 2", "SAP Learning: role collections and environment-specific access, Cloud Foundry orgs and spaces."],
    ["SAP BTP Security Guide", "SAP Help Portal: platform security, identity and trust, data protection."],
    ["SAP Audit Log service documentation", "SAP Help Portal: events, retention, retrieval API, plans."],
    ["Account Administration with the btp CLI", "SAP Developers tutorial: login, global account and subaccount commands."],
    ["What's new in SAP Cloud Identity Access Governance", "SAP user-group update, July 2025: BTP extraction for SoD."],
  ],
  note: "Pair this deck with a free trial subaccount: every cockpit check on slide 12 can be practiced there.",
  notes: "Titles, not links, because help.sap.com paths change. Search the title and pick your release.",
});

closeSlide({
  headline: "Tenant → Identity → Role → Connect → Evidence",
  line: "When BTP access is wrong, name the stage that failed. Then fix it there.",
  ties: [
    ["S/4HANA", "BTP checks the person in the app. S/4HANA checks whoever arrives. Avoid shared technical users.", C[1]],
    ["HANA", "HANA Cloud sees the runtime user. Decide where per-user limits live.", C[2]],
    ["Governance", "IAG can bring BTP application roles and users into SoD and review.", C[4]],
  ],
  notes: "Close on the diagnostic habit: name the stage that failed, then fix it there. Then the three ties. Point to the channels.",
});

pptx.writeFile({ fileName: require("path").join(__dirname, "..", "..", "decks", "SAP_BTP_Security_End_to_End.pptx") }).then((f) => console.log("wrote", f));
