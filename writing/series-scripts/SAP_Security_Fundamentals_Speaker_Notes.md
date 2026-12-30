# SAP Security Fundamentals — Speaker Notes
### Companion to: SAP_Security_Fundamentals.pptx (40 slides)

**For:** John Kayode-Abusi | Product Security Leader | Multi-Cloud, AI & Data, Platform & Software, Governance & Assurance (GA)
**Use:** One section per slide, matching the deck's slide numbers exactly. Notes are written to be spoken naturally while that slide is on screen — not read verbatim.

---

## SECTION 1 — Cold Open & Framing

### Slide 1 — Title
Open on this slide with a brief pause before speaking. State the title and subtitle plainly, then move straight into the hook on slide 2 — this slide is a visual anchor, not a talking point.

### Slide 2 — Why This Deck Exists
> "Almost everyone starting out with SAP security asks the same first question: 'is this BTP?' It feels like a reasonable question — but it's the wrong one. BTP isn't a single authorization model. It's a platform that hosts several different ones inside it. Ask the wrong question, and you build the wrong mental model — and a wrong mental model produces real security gaps in real projects.
>
> The right question is the one this entire deck is built to answer: which layer am I actually securing right now — the functional business system, or the platform underneath it — and what security model does that specific layer use?"

### Slide 3 — What This Deck Delivers
> "Here's the full map we're covering today: the Two-Layer Model itself, the Extension and Inheritance Rule that explains where Fiori and custom apps actually live, the Clean Core philosophy precisely defined, why Integration Suite has become non-optional knowledge, and a fact-check on BTP's evolution toward BAIP. By the end, you'll have one coherent model, not five disconnected facts."

---

## SECTION 2 — The Two-Layer Model

### Slide 4 — Section Divider
> "Let's start with the model itself."

### Slide 5 — SAP Security Today = Two Layers, Not Three
> "Here's the correction that matters most: this isn't a three-way split between traditional ABAP, BTP, and something in between. It's two layers — because BTP itself hosts more than one authorization model inside it.
>
> Layer 1, Functional — that's S/4HANA and ECC — protects the business system itself: transactions, master data, approvals. It runs on-prem, private cloud, or public cloud, governed by SU01, PFCG, and AUTHORITY-CHECK.
>
> Layer 2, Platform — BTP plus AI — protects the cloud platform, identity federation, integration, and the AI surface built on top of it. That's Role Collections in Cloud Foundry and Kyma, Business Roles and Catalogs in the ABAP Environment, and IAS/IPS for identity.
>
> Before you open any transaction or Fiori app, ask yourself: which of these two layers actually owns this decision?"

### Slide 6 — Layer 1 in Focus: Functional (S/4HANA/ECC) Defined
> "This is the business system itself — the ERP core running Finance, Materials Management, Sales and Distribution, Controlling, and every other business process. It exists identically whether it's on-premise, RISE-hosted private cloud, or — with one real exception we'll cover next — public cloud.
>
> Identity administration is SU01. Authorization design is PFCG, built from authorization objects. Runtime enforcement happens inside the ABAP application logic itself, via AUTHORITY-CHECK."

### Slide 7 — Layer 2 in Focus: Platform (BTP + AI) Defined
> "This is SAP's cloud platform — hosting integration, extension, identity federation, and an increasingly central AI layer: AI Core, Generative AI Hub, Joule. It is not one authorization model. It hosts several, depending on which environment inside it you're actually using — Cloud Foundry and Kyma use Role Collections; the ABAP Environment uses Business Roles and Business Catalogs instead.
>
> Even inside one single BTP subaccount, two different applications can be governed by two entirely different authorization models."

### Slide 8 — Quick Reference: Tools by Layer
> "Keep this table open during any lab or real project — every deep-dive slide that follows expands exactly one row of it. Identity, authorization design, enforcement point, troubleshooting, governance, and data protection — each mapped side by side, Functional versus Platform."

---

## SECTION 3 — Functional Layer Deep-Dive

### Slide 9 — Section Divider
> "Let's go deep on the Functional layer first — S/4HANA and ECC, where the classic authorization model lives."

### Slide 10 — Scope: What the Functional Layer Protects, and Where It Runs
> "The Functional layer protects the business system itself: financial postings, sales orders, master data, approval workflows — anything a business user actually does inside S/4HANA or ECC. This holds true regardless of hosting model: on-premise, RISE Private Cloud, or — as we're about to see — Public Cloud Edition, which is the one genuine exception."

### Slide 11 — The One Real Exception: Private/On-Prem vs. Public Cloud Edition
> "Hosting alone doesn't change the authorization model — except in this one specific case. S/4HANA Cloud, Public Edition is standardized SaaS. SAP controls the core directly, and customers don't get classic backend access.
>
> On Private Cloud or On-Prem: full SAP GUI access, SU01 for user administration, PFCG for role design, authorization objects and org levels, and Classic or Developer extensibility allowed.
>
> On Public Cloud Edition: no direct backend or SAP GUI access, Business Users provisioned via IPS, Business Roles and Business Catalogs instead of PFCG, and only Key User Extensibility — Clean Core is enforced, not just recommended.
>
> Worth remembering for later: Public Cloud Edition's authorization model is architecturally closer to BTP's ABAP Environment than to classic on-prem."

### Slide 12 — The Enforcement Principle: PFCG Configures, AUTHORITY-CHECK Enforces
> "PFCG builds the authorization profile — but it never runs at request time. The actual gate is the AUTHORITY-CHECK statement inside the ABAP application code, comparing the user's authorization buffer against what the running program requires, at the exact moment the action is attempted.
>
> Walk through the flow: a user is assigned a PFCG role, that role generates an authorization profile, the user attempts an action, AUTHORITY-CHECK runs at that exact moment, and only then is the action allowed or rejected.
>
> A role that looks correct in PFCG means nothing if the custom code it's meant to protect never actually calls AUTHORITY-CHECK at all."

### Slide 13 — Key Terms: CDS, Authorization Objects, and Organizational Levels
> "Four terms worth having cold: CDS — Core Data Services — reusable, semantically rich views on database tables with authorization checks built directly in. An Authorization Object groups related fields checked together as one unit. An Authorization Field is the smallest checkable unit inside an object. And an Organizational Level is a special authorization field — like company code or plant — used to scope a role without duplicating the whole thing."

---

## SECTION 4 — Platform Layer Deep-Dive

### Slide 14 — Section Divider
> "Now let's do the same deep-dive on the Platform layer — BTP, where identity, integration, and AI security live."

### Slide 15 — Scope: What the Platform Layer Protects
> "The Platform layer protects the cloud infrastructure itself — not business transactions directly, but the identity, integration, and AI surface everything else depends on. Cloud Foundry and Kyma use Role Collections. The BTP ABAP Environment uses Business Roles and Business Catalogs — the ABAP Cloud model. And AI Core plus Generative AI Hub bring resource group isolation and governed multi-model access into the picture."

### Slide 16 — Identity Direction: Why AuthN Flows from BTP/IAS Outward
> "SU01 was built to authenticate a user into one ABAP system. IAS was built as a federation hub — asserting identity outward to BTP, S/4HANA, IAG, SuccessFactors, and more. Trying to make SU01 the source of trust inverts a tool that was never designed for that role.
>
> The direction is: corporate identity provider, or IAS itself, authenticates first. That authenticated identity is then used by BTP to assign Role Collections or Business Roles, and trusted by S/4HANA via SAML or OIDC — where the SU01 record still exists, but purely for authorization, not authentication.
>
> One exception worth remembering: technical and system users — RFC connections, background jobs — still authenticate locally via SU01, because there's no human at a browser to federate."

### Slide 17 — Two Platform Models, Side by Side: Role Collections vs. Business Roles & Catalogs
> "Cloud Foundry and Kyma use Role Collections, built from scopes defined in xs-security.json, enforced by AppRouter at the request layer, assigned through the BTP Cockpit.
>
> The ABAP Environment uses Business Roles, built from curated Business Catalogs, enforced by ABAP Cloud runtime checks, assigned through dedicated Business Role assignment apps.
>
> Both borrow the same underlying concept — bundle authorizations into one assignable unit — but neither is PFCG, and neither is interchangeable with the other."

### Slide 18 — Key Terms: xs-security.json, AppRouter, OAuth, and Destinations
> "xs-security.json is where a BTP application defines its own scopes and role templates. AppRouter is the reverse proxy completing the OAuth handshake before a request ever reaches the app's own code. OAuth Client Credentials is the flow for machine-to-machine calls with no human involved. And a Destination is a stored, reusable connection configuration BTP uses to reach another system — on-premise, another cloud service, or a third party."

---

## SECTION 5 — Extension & the Custom Layer

### Slide 19 — Section Divider
> "This next section resolves the confusion almost everyone has about Fiori and custom apps — where do they actually live?"

### Slide 20 — The Rule That Resolves All Confusion: Extension Is Not a Third Layer
> "Custom and extension code — Fiori apps, CAP applications, ABAP Cloud extensions — has no independent security model of its own. It always inherits the security model of whichever layer it's actually built on and calls back into.
>
> Built on Functional — S/4HANA or ECC — it inherits PFCG authorization objects, enforced via backend OData and CDS checks, regardless of how modern the Fiori UI looks.
>
> Built on Platform — BTP — it inherits XSUAA scopes and Role Collections, or Business Catalogs if it's built in the ABAP Environment.
>
> The question is never 'what's Fiori's security model' — it's 'which backend does this Fiori app actually call.'"

### Slide 21 — Use Cases: Fiori Extending the Functional Layer
> "Three concrete cases. Key User Extensibility: adding a Regional Tax Code field to Manage Purchase Orders — no new backend code, visibility governed by the same PFCG objects already protecting that data.
>
> Classic Extensibility: a new Vendor Risk Dashboard app on a custom CDS view — the developer must explicitly define an authorization check, or the app silently exposes data with zero backend enforcement. That's a real, common audit finding.
>
> Launchpad Wrapping: wrapping an existing classic transaction like VA01 in a Fiori tile. Nothing changes at the backend — the same PFCG role still gates it; only the frontend catalog and tile are new."

### Slide 22 — Use Cases: Fiori Extending the Platform Layer
> "On the Platform side: a Side-by-Side app on CAP — say, a Shipment Exception Handler — built entirely on BTP. Security is XSUAA: scopes in xs-security.json, Role Collections in the Cockpit. S/4HANA's PFCG never enters the picture.
>
> A BTP ABAP Environment app — a cloud-native approval workflow, exposed via Fiori. Still 'ABAP,' but authorization is Business Roles and Catalogs, not PFCG, because it's ABAP Cloud.
>
> And Cross-System Aggregation — a 360 Customer View pulling S/4HANA and Salesforce data together through Integration Suite. Layered security: S/4HANA keeps its own backend authorization; the BTP aggregation layer is OAuth, API Management, and Role Collections."

### Slide 23 — One UI, Two Precise Caveats
> "All current SAP UI is Fiori — standard delivered apps and your customizations of them, currently in the Horizon theme era. But not every screen is native Fiori — some older Web Dynpro screens are embedded inside the Launchpad rather than rebuilt. Wrapped, not converted.
>
> And on Custom Fields and Logic: the real rule isn't 'new data needs the tool, existing data doesn't.' It's — changing what data exists or how it's validated needs the Custom Fields and Logic app; changing only how existing data is presented needs just Launchpad or catalog configuration."

### Slide 24 — Scope & Data, Side by Side
> "This table is the clean summary: what 'new' means, what data gets touched, where the logic runs, what authorization gets inherited, and how each relates to Clean Core. And CDS in one line — reusable, semantically rich views on top of database tables, with authorization checks built directly in, consumed by Fiori and OData instead of raw tables."

---

## SECTION 6 — The Clean Core Philosophy

### Slide 25 — Section Divider
> "Now the architectural mandate reshaping how every extension gets built: Clean Core."

### Slide 26 — Definition, Precisely: What Clean Core Means — and Doesn't
> "Clean Core is a philosophy, not a place. It means: keep the S/4HANA core unmodified, push custom logic to side-by-side extensions on BTP instead. There is no separate system called 'the clean core' — it describes the state you're protecting: an untouched core.
>
> What it IS: a principle guiding where new logic gets built. What it is NOT: a product, a separate database, or a single destination system to migrate everything into."

### Slide 27 — The Execution & Storage Boundary
> "You never modify S/4HANA or the third-party system directly. Retrieval happens via API at runtime. If the extension needs to persist anything, it persists in its own store — commonly a dedicated HANA Cloud instance on the BTP side — never by writing back into the S/4HANA core's own tables.
>
> A common misconception is 'retrieve at runtime, store nothing.' In practice, most real extensions do need their own storage — just never inside the S/4HANA core."

### Slide 28 — Does Every Business Case Align? Honestly — No
> "Three real exceptions worth knowing. Deep structural process changes: if core transaction logic itself must change, not just a field or validation, Key User Extensibility can't do it — and re-engineering into a multi-system flow is sometimes right, sometimes genuinely more fragile.
>
> Latency-sensitive, high-volume logic: an API round-trip for every line-item calculation in a high-volume posting process introduces real performance cost in-core ABAP logic wouldn't have had.
>
> Existing legacy customizations: most real landscapes carry years of Classic or Developer extensibility already living in the core, built before Clean Core was a named philosophy. Migrating it all is a genuine, sometimes multi-year project — not a switch you flip."

### Slide 29 — Why Public Cloud Makes This Mandatory
> "On S/4HANA Cloud Public Edition, Clean Core isn't a recommendation — it's an enforced constraint. If every customer could freely modify the shared core, SAP could never safely ship a quarterly or yearly update without breaking someone's customization.
>
> Public Cloud's core value proposition — always-current, no separate upgrade projects — only works because the core is untouchable. Everything customer-specific lives on the side, on BTP, where it never collides with SAP's own release cycle."

### Slide 30 — Security Responsibility, Side by Side
> "Non-Clean-Core: explicit AUTHORITY-CHECK in every new transaction, SU24 default value maintenance, SAP CVA and ATC for code scanning, classic transport governance, and you personally own upgrade risk since the code lives inside SAP's core.
>
> Clean-Core, Side-by-Side: XSUAA scope design, AppRouter route enforcement, SonarQube or ESLint for CAP/Node.js/Java since there's no native SAP tool, CI/CD pipeline governance, and you own your own data store's security.
>
> One-line summary: non-Clean-Core security contains risk inside a shared core; Clean-Core security bounds a new system and secures every connection it makes."

### Slide 31 — Key Terms: Extensibility Tiers and Clean Core Vocabulary
> "Key User Extensibility is business-user-accessible customization using standard tools — always Clean Core-compliant. Classic Extensibility is developer-level customization via custom CDS views — still inside the core, requires explicit authorization checks. Developer Extensibility is deeper, code-level modification directly in the core — the tier Clean Core actively discourages. And Side-by-Side Extension is an application built entirely outside the core, on BTP, reaching back in only via API — the preferred pattern."

---

## SECTION 7 — Integration Suite: The New Load-Bearing Skill

### Slide 32 — Section Divider
> "Here's why Clean Core makes this the next essential skill for any security engineer."

### Slide 33 — Why This Became Essential
> "Once extension logic moves off-core, every meaningful business process now involves at least one API call crossing a security boundary. Integration Suite is very often the tool mediating that call — which makes it load-bearing infrastructure, not an optional add-on skill.
>
> Before Clean Core: custom logic lived inside S/4HANA — one system, one authorization model to secure. After Clean Core: logic is split across S/4HANA and BTP — every connection between them is now a place a security architect must deliberately secure."

### Slide 34 — The Skill Checklist
> "Six things worth knowing cold: iFlow authentication patterns, chosen deliberately per integration. API Management policies at the proxy layer. Event Mesh security with per-client scoped credentials. Cloud Connector for reaching on-prem systems without exposing them directly. Edge Integration Cell for compliance-mandated on-premise execution. And credential and key lifecycle management — a static, never-rotated key is one of the most common real findings in integration security reviews."

### Slide 35 — Closing the Governance Loop
> "On-prem or private-cloud S/4HANA SoD risk goes to SAP GRC Access Control — ARA, ARM, EAM, BRM. Cloud and hybrid entitlements go to SAP Cloud IAG. Bridging both in one hybrid landscape is the IAG Bridge, via Cloud Connector. And for vendor-neutral language with a cross-cloud audience, the term is CIEM — Cloud Infrastructure Entitlement Management.
>
> IAG and GRC Access Control are not competitors — they cover different layers of the same landscape."

---

## SECTION 8 — BTP → BAIP: The Naming Evolution

### Slide 36 — Section Divider
> "One more thing worth getting exactly right before we close: what's actually happened with BTP's name."

### Slide 37 — The Fact-Check
> "What actually happened: effective June 30, 2026, SAP renamed its BTP partner competency label to SAP Business AI Platform, BAIP. This is a competency and certification framework change — not a completed product rename.
>
> What did NOT happen: SAP BTP is not being retired or phased out. Existing investments, integrations, and competencies carry forward with no forced migration.
>
> What BAIP represents: a strategic direction — consolidating BTP, SAP Business Data Cloud, and SAP Business AI into one governed, AI-first framework, with further changes planned for October 2026 and January 2027."

### Slide 38 — Why the Distinction Matters
> "Everything taught in this deck — the two-layer model, the inheritance rule, Clean Core, Integration Suite security — remains true under BAIP exactly as it is under BTP. Names change; architecture and security principles change far more slowly.
>
> Learn the architecture, not the acronym of the month — the acronym will change again before your next certification renewal."

---

## SECTION 9 — Close

### Slide 39 — The Full Map
> "Here's everything in this deck, on one slide. Functional — S/4HANA and ECC — with SU01, PFCG, and AUTHORITY-CHECK, governed by GRC Access Control. Platform — BTP and AI — with IAS/IPS, Role Collections, Business Roles and Catalogs, and AI Core, governed by Cloud IAG. Extension and Custom — Fiori, CAP, the ABAP Environment — inheriting whichever of the two rows above it's actually built on.
>
> The one rule to keep: don't ask 'is this BTP?' Ask 'which layer owns this decision, and what does it inherit?'"

### Slide 40 — Close / CTA
> "That's the foundation. Next, we take every concept in this deck and validate it live — in SAP GUI, the BTP Cockpit, and the Fiori Launchpad. Subscribe and follow along as we go hands-on. I'll see you there."

---

*John Kayode-Abusi | Product Security Leader | Multi-Cloud, AI & Data, Platform & Software, Governance & Assurance (GA)*
*linkedin.com/in/johnkayode-abusi | YouTube: @SecureTechWithJKA*
