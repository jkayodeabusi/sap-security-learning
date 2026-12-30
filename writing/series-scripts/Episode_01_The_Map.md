# SAP Cloud Security Architect 101
## Episode 1 — The Map: Why "Is This BTP?" Is the Wrong Question

**Runtime target:** 10:00 (including 3-min demo)
**Screens confirmed current as of this script:** SAP BTP Cockpit (Account Explorer / Service Marketplace / Security / Role Collections — verified current structure), SAP Fiori Launchpad tile-based navigation, SAP GRC 2026/12.0 now runs on Fiori as its primary front end (not just NWBC — GRC ships dedicated Business Catalogs and Business Roles for its Fiori apps, replicated from the backend)

---

### [0:00–0:30] Hook

> "If you've ever tried to learn SAP security and walked away thinking 'BTP replaced the old stuff' — you're not alone, and you're not entirely wrong either. But that one wrong assumption is the single biggest thing that trips people up when they move from classic SAP into the cloud side. So before we touch a single transaction code, we're fixing the map. Welcome to episode one of SAP Cloud Security Architect 101."

### [0:30–2:30] What It Is — The Three-Way Split

> "Here's the mistake almost everyone makes, including me when I started digging into this: treating it as a two-way choice. Traditional ABAP on one side, BTP on the other. Pick one. That's wrong, and here's why.
>
> BTP isn't one thing you can put on one side of a comparison. BTP is a platform — and it hosts several different environments inside it. Two of those environments — Cloud Foundry and Kyma — are genuinely not ABAP at all. They use a completely different authorization model built around Role Collections.
>
> But BTP also offers a third environment — the ABAP Environment — and that one *does* run ABAP. Just a modern, cloud-native flavor of it, with its own restricted authorization model built around Business Roles and Business Catalogs, not classic PFCG.
>
> So the real picture isn't two boxes. It's three:
> - Traditional ABAP — on-premise or private-cloud-hosted ECC or S/4HANA — governed by SU01 and PFCG
> - BTP platform services — Cloud Foundry and Kyma — governed by Role Collections
> - BTP's ABAP Environment — governed by Business Roles and Business Catalogs
>
> Same underlying question — who can do what — three genuinely different answers depending on where you're standing."

### [2:30–3:30] AuthN vs. AuthZ — The Second Axis

> "There's a second distinction sitting underneath all of this, and it's easy to blur if you're new to security: authentication and authorization are two completely different questions.
>
> Authentication asks: who are you? Authorization asks: what are you allowed to do?
>
> Here's the part that surprises people — even in a fully traditional, on-premise S/4HANA system, authentication isn't locked into SU01. It can be as simple as a password check against what's stored in the user master record, or it can be SSO federated in from a corporate identity provider through SAP Cloud Identity Services. SU01 and PFCG are about identity administration and authorization — not authentication itself. We'll come back to this distinction hard in episode two."

### [3:30–4:00] The One Rule to Remember

> "Here's the rule that replaces the wrong two-way assumption: don't ask 'is this BTP?' Ask: 'which specific environment or system am I actually administering right now?' That question has three possible answers in this series, and getting the right one is what separates someone who's memorized transaction codes from someone who actually understands the architecture."

### [4:00–7:00] Demo — Three Worlds, Side by Side (3 min)

> "Let me show you these three worlds exist as genuinely separate places you navigate to — not just a theoretical diagram."

**[Screen: SAP Logon connection list]**
> "This is SAP Logon — the launcher for classic SAP GUI. Every one of these entries is a traditional ABAP system. Notice there's no BTP here at all — SAP Logon doesn't know BTP exists. This is world one."

**[Screen: SAP Fiori Launchpad, reached via /UI2/FLP or a browser URL]**
> "Now here's the Fiori Launchpad — tile-based, browser-native. This can actually be serving content from two different places depending on what you click: a Fiori app calling back into a traditional S/4HANA backend, or an app native to a BTP service. Same launchpad, potentially two different worlds underneath."

**[Screen: BTP Cockpit — Account Explorer]**
> "And this is the BTP Cockpit — Global Account, Directories, Subaccounts. This is world two and three combined — a subaccount here might be running Cloud Foundry role collections, or it might have the ABAP Environment provisioned inside it, running Business Roles instead."

**[Screen: BTP Cockpit — Security > Role Collections, briefly]**
> "One more thing worth planting now, since we'll dig into it properly later — GRC itself has moved onto this same Fiori-based navigation model in its current version. Even governance and compliance tooling isn't stuck on old-style menus anymore — it's tiles, business catalogs, business roles, same pattern you'll see everywhere else in this series."

### [7:00–9:30] Why This Matters — Setting Up the Rest of the Series

> "Every episode after this one lives inside one of these three worlds, or in the bridge between them. Episode two and three go deep into traditional ABAP — SU01 and PFCG. Episode five covers Fiori specifically, including the part most people get wrong: hiding a button in Fiori is not security, the real check happens in the backend. Episodes six through nine cover BTP identity and both of its authorization models. Episode seven is the one I'm most excited about — actually configuring S/4HANA to trust BTP's identity service, which is the real answer to 'how do these worlds connect.' And we close with GRC and a full capstone tracing one identity across everything.
>
> If you remember nothing else from this episode: three worlds, not two, and the question is never 'is this BTP' — it's 'which environment am I in.'"

### [9:30–10:00] Close

> "Next episode, we go deep on SU01 — the user master record — and I'm going to correct a mistake I made myself early on: SU01 is not your authentication model, it's your identity administration tool. There's a real difference, and it matters. Subscribe, and I'll see you there."

---

*John Kayode-Abusi | Product Security Leader | Multi-Cloud, AI & Data, Platform & Software, Governance & Assurance (GA)*
*linkedin.com/in/johnkayode-abusi | YouTube: @SecureTechWithJKA*
