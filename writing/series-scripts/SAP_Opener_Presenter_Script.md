# SAP Cloud Security Architect — Opener Deck
### Presenter Script (15 Slides)

**Prepared for:** John Kayode-Abusi | Product Security Leader | Multi-Cloud, AI & Data, Platform & Software, Governance & Assurance (GA)
**Use:** Read each slide's script while that slide is on screen. Every abbreviation is spelled out in brackets on its first use per slide, so viewers dropping into any single slide still get the full meaning. Scripts are written to be spoken naturally, not read word-for-word — adjust pacing to your own voice.

---

## Slide 1 — Title Slide

> "Welcome. This is SAP [Systems, Applications, and Products in Data Processing] Cloud Security Architect — a new series where we go end to end across the platform, identity, governance, integration, application security, data and AI [Artificial Intelligence], and the cross-cloud picture that ties it all together.
>
> I'm John Kayode-Abusi, Product Security Leader working across multi-cloud, AI and data, and platform and software, with a focus on Governance & Assurance. You can find me on LinkedIn and on YouTube at SecureTechWithJKA. Let's get into it."

---

## Slide 2 — Cold Open (The Scenario)

> "Here's a scenario that isn't hypothetical: a departed employee still has access to customer financials, and nobody notices for six weeks.
>
> This is exactly what happens when identity federation, access governance, and role design aren't wired together correctly across an SAP cloud landscape. It's not one broken control — it's a gap between several controls that were each configured correctly on their own.
>
> This series breaks down the eight domains that prevent exactly this — how they work, what tools implement them, and the actual business problems each one solves."

---

## Slide 3 — The 8-Domain Map

> "Here's the full territory — eight domains, sequenced the way a real implementation actually happens, not in some arbitrary order.
>
> We start with the platform and account model, because everything else sits on top of it. Then identity and access management, cloud identity services, and identity access governance — that's the whole identity and governance stack. From there we move into Integration Suite security, application security and DevSecOps [Development, Security, and Operations], data and AI [Artificial Intelligence] security, and we close with the cross-cloud capstone — where SAP meets AWS [Amazon Web Services], Azure, and GCP [Google Cloud Platform].
>
> Every episode in this series maps to one of these eight domains."

---

## Slide 4 — Domain 1: Platform & Account Model

> "Domain one is the platform and account model — the foundation everything else depends on.
>
> The core here is understanding your Global Account, your Directories, and your Subaccounts, plus the entitlements and environments — Cloud Foundry, Kyma, and the ABAP [Advanced Business Application Programming] environment — and the account model patterns real organizations actually use. You'll work directly in the BTP [Business Technology Platform] Cockpit, the BTP CLI [Command Line Interface], and the Terraform provider for BTP.
>
> The business problem this solves is real: it prevents entitlement sprawl and orphaned subaccounts that nobody can trace back to an owner during an incident.
>
> And here's why it's harder than it looks — there's no single 'correct' account model. The right pattern depends on your team structure and compliance boundaries, and those never show up in a diagram."

---

## Slide 5 — Domain 2: Identity & Access Management

> "Domain two is identity and access management on BTP [Business Technology Platform].
>
> The core concepts: Platform UAA [User Account and Authentication] versus XSUAA [Extended Services User Account and Authentication], the OAuth [Open Authorization] Authorization Code flow versus Client Credentials flow, and how role collections, AppRouter, and xs-security.json actually fit together. The tools are XSUAA itself, AppRouter, and the SAP BTP CLI [Command Line Interface].
>
> This domain stops over-broad application access — the exact gap that lets a single compromised credential reach far more than it ever should.
>
> Why it's harder than it looks: XSUAA and classic PFCG [Profile Generator — SAP's role maintenance tool] roles solve the same underlying problem with completely different mental models — and most teams only ever learn one of them."

---

## Slide 6 — Domain 2 Continued: The Classic-to-Cloud Identity Bridge

> "Let's stay on identity for one more slide, because this comparison matters.
>
> Every SAP shop already has decades of classic on-premise authorization running. XSUAA [Extended Services User Account and Authentication] didn't replace that — it sits alongside it, and the two are rarely taught together.
>
> On the classic side: SU01, the user master record with its five user types, PFCG [Profile Generator] role maintenance with derived and composite roles, authorization objects and fields and profiles — all enforced through transports and Central User Administration.
>
> On the cloud side: XSUAA as an OAuth [Open Authorization]-based service instance per application, role collections built from scopes the application itself defines, xs-security.json defining scopes rather than transactions — all enforced through AppRouter at the request layer.
>
> If you only know one side of this bridge, you're missing half the picture."

---

## Slide 7 — Domain 3: Cloud Identity Services (IAS/IPS)

> "Domain three is Cloud Identity Services — IAS [Identity Authentication Service] and IPS [Identity Provisioning Service].
>
> The core here: SAML [Security Assertion Markup Language] and OIDC [OpenID Connect] federation with a corporate identity provider, the concept of shadow users, Proxy Mode versus Source and Target mode, and the Secure Login Service that brings SSO [Single Sign-On] to classic SAP GUI [Graphical User Interface]. The tools are Identity Authentication, Identity Provisioning, and the SAP Cloud Connector.
>
> This closes the federation gap between the corporate identity provider and every SAP application — cloud and on-premise alike.
>
> And here's the honest part: getting federation right is easy in a demo. It's genuinely hard the moment a real corporate identity provider with legacy quirks enters the picture."

---

## Slide 8 — Domain 4: Identity Access Governance

> "Domain four is Identity Access Governance.
>
> The core: Access Analysis and risk rulesets, Role Design, Access Request, Access Certification, and the IAG [Identity Access Governance] Bridge back to on-premise GRC [Governance, Risk, and Compliance]. The tools are SAP Cloud IAG, SAP GRC Access Control, and Cloud Connector.
>
> This domain replaces the abandoned spreadsheet-based segregation-of-duties process that most organizations are still quietly running today — you know the one.
>
> Why it's harder than it looks: IAG and classic GRC Access Control are not interchangeable. Knowing which risk lives in which tool is the actual skill — not just operating either one on its own."

---

## Slide 9 — Domain 4 Continued: Which Risk Lives in Which Tool

> "One more slide on governance, because this boundary trips people up constantly.
>
> IAG [Identity Access Governance] and SAP GRC [Governance, Risk, and Compliance] Access Control aren't competitors — they cover different layers of the same landscape. Knowing that boundary is what separates governance theater from a program an auditor actually trusts.
>
> On-premise ECC [ERP Central Component — SAP's earlier core ERP suite] and S/4HANA [SAP's High-performance ANalytic Appliance-based ERP suite] core segregation-of-duties risk — that's SAP GRC Access Control, specifically ARA [Access Risk Analysis], EAM [Emergency Access Management], and ARM [Access Request Management]. Cloud and hybrid landscape entitlements — that's SAP Cloud Identity Access Governance. Bridging both in one hybrid landscape — that's the IAG Bridge, via Cloud Connector. And if you need vendor-neutral language for a cross-cloud audience — that's CIEM [Cloud Infrastructure Entitlement Management]."

---

## Slide 10 — Domain 5: Integration Suite Security

> "Domain five is Integration Suite security.
>
> The core: iFlow authentication — Basic versus X-CSRF [Cross-Site Request Forgery] versus OAuth [Open Authorization] — API [Application Programming Interface] Management policies, and Event Mesh alongside Cloud Connector. The tools are SAP Integration Suite, API Management, and the Edge Integration Cell.
>
> This domain secures every iFlow and API doorway into the landscape — the exact surface most breaches actually enter through.
>
> Why it's harder than it looks: every integration needs its own authentication decision made deliberately. Copying the last integration's pattern is exactly how gaps get inherited silently."

---

## Slide 11 — Domain 6: AppSec & DevSecOps

> "Domain six is application security [AppSec] and DevSecOps [Development, Security, and Operations].
>
> The core: SAST [Static Application Security Testing] through Code Vulnerability Analyzer [CVA] and ABAP [Advanced Business Application Programming] Test Cockpit [ATC], Clean Core principles and transport quality gates, and Fiori launchpad and business role security. The tools are CVA and ATC, SAP Transport Management, and the SAP Fiori Launchpad.
>
> This blocks vulnerable code before it ships, instead of finding it in a post-incident review.
>
> And here's a fact most people don't know until it costs them: SAP has no native DAST [Dynamic Application Security Testing] tool. Most teams don't find that out until a compliance audit asks for one and there isn't a clean answer."

---

## Slide 12 — Domain 7: Data & AI Security

> "Domain seven is data and AI [Artificial Intelligence] security.
>
> The core: row-level masking through DAC [Data Access Control] versus whole-model gating through MDP [Model Data Privacy], AI Core resource groups and the Generative AI Hub, and governed multi-model LLM [Large Language Model] access. The tools are HANA [High-performance ANalytic Appliance] Cloud, SAP Analytics Cloud, and AI Core with Joule.
>
> This keeps an AI assistant like Joule from surfacing data the person asking was never authorized to see in the first place.
>
> Why it's harder than it looks: data masking and access governance are usually built by two completely different teams — and Joule quietly inherits whatever gap sits between them."

---

## Slide 13 — Domain 7 Continued: Above the Data Layer

> "One more slide on data, because there's a layer sitting above everything we just covered.
>
> SAP Business Data Cloud is a managed SaaS [Software as a Service] layer that harmonizes SAP and non-SAP data into one trusted semantic layer — SAP now owns the replication, not the customer. SAP Databricks is the newest component here — AI [Artificial Intelligence] and ML [Machine Learning] model development sitting directly on governed, harmonized data instead of a separate export. And Foundation Services manages data products as governed assets — a security boundary as much as a data-modeling one.
>
> Worth knowing before you assume data security stops at masking and DAC [Data Access Control]."

---

## Slide 14 — Domain 8: Cross-Cloud Capstone

> "Domain eight, the capstone — where SAP meets the rest of the cloud world.
>
> The core: RISE with SAP shared responsibility, how SAP's identity model compares to AWS [Amazon Web Services], Azure, and GCP [Google Cloud Platform] entitlement models, and CIEM [Cloud Infrastructure Entitlement Management] framing applied to IAG [Identity Access Governance]. The tools are RISE with SAP itself, native hyperscaler IAM [Identity and Access Management], and the SAP Discovery Center.
>
> This answers the question every board eventually asks: if the hyperscaler underneath RISE has an incident, whose problem is it?
>
> Why it's harder than it looks: most SAP-only practitioners have never had to reconcile SAP's identity model against AWS or Azure's. This is the one domain that actually requires fluency in both."

---

## Slide 15 — Close / CTA (Call To Action)

> "That's the map — eight domains, one real implementation story, told the way an actual SAP cloud project actually unfolds.
>
> Every episode in this series follows the same shape: what the domain is, the screens you'll actually click through, the architecture decisions that matter, and what goes wrong in real projects when this isn't done right.
>
> Episode one starts right after this. Subscribe and turn on alerts so you don't miss it — I'll see you there."

---

## Quick-Reference: Every Abbreviation Used in This Script

| Abbreviation | Full Meaning |
|---|---|
| SAP | Systems, Applications, and Products in Data Processing |
| AI | Artificial Intelligence |
| BTP | Business Technology Platform |
| CLI | Command Line Interface |
| UAA | User Account and Authentication |
| XSUAA | Extended Services User Account and Authentication |
| OAuth | Open Authorization |
| PFCG | Profile Generator (SAP's role maintenance transaction) |
| ABAP | Advanced Business Application Programming |
| IAS | Identity Authentication Service |
| IPS | Identity Provisioning Service |
| SAML | Security Assertion Markup Language |
| OIDC | OpenID Connect |
| SSO | Single Sign-On |
| GUI | Graphical User Interface |
| IAG | Identity Access Governance |
| GRC | Governance, Risk, and Compliance |
| ECC | ERP Central Component |
| ARA | Access Risk Analysis |
| EAM | Emergency Access Management |
| ARM | Access Request Management |
| CIEM | Cloud Infrastructure Entitlement Management |
| API | Application Programming Interface |
| X-CSRF | Cross-Site Request Forgery (token) |
| DevSecOps | Development, Security, and Operations |
| SAST | Static Application Security Testing |
| CVA | Code Vulnerability Analyzer |
| ATC | ABAP Test Cockpit |
| DAST | Dynamic Application Security Testing |
| DAC | Data Access Control |
| MDP | Model Data Privacy |
| LLM | Large Language Model |
| HANA | High-performance ANalytic Appliance |
| SaaS | Software as a Service |
| ML | Machine Learning |
| AWS | Amazon Web Services |
| GCP | Google Cloud Platform |
| IAM | Identity and Access Management |
| CTA | Call To Action |
| GA (in presenter title) | Governance & Assurance |

---

*John Kayode-Abusi | Product Security Leader | Multi-Cloud, AI & Data, Platform & Software, Governance & Assurance (GA)*
*linkedin.com/in/johnkayode-abusi | YouTube: @SecureTechWithJKA*
