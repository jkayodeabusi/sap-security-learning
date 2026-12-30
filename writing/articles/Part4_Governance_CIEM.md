# Governance Isn't Optional: CIEM, SoD, and the Access Review Nobody Wants to Own
### An SAP Case Study | Part 4 of 4

---

There's a statistic that circulates in cloud security circles often enough that it's become almost a cliché, and it's alarming precisely because it keeps turning out to be true: most organizations use only a small fraction of the permissions they've actually granted across their environments. The rest just sits there — unreviewed, unrevoked, and functionally invisible until an auditor, or an attacker, goes looking for it.

The industry has a name for the discipline that's supposed to catch this: CIEM, Cloud Infrastructure Entitlement Management. Most conversations about it happen entirely in hyperscaler language — AWS IAM Access Analyzer, Azure entitlement management, GCP Policy Intelligence. I want to close this series by showing what the identical problem — and the identical discipline — looks like when the "cloud infrastructure" in question is an ERP landscape most cloud security engineers have never had reason to look at.

## The principle, stated plainly

Access control answers "can this identity do this action." Governance answers a harder, slower, less glamorous question: **should this identity still be able to do this action, and can we prove, on demand, that someone actually checked?**

That second question doesn't get answered by a well-designed RBAC model alone. It requires an ongoing process — periodic review, conflict detection, an audit trail — layered on top of whatever access-control mechanism is already in place. Skip it, and even a perfectly designed permission model degrades silently over time as people change roles, leave projects, and simply accumulate access nobody thinks to remove.

## The SAP case: two governance tools, two deployment realities

A real SAP landscape today typically needs two distinct governance tools, and understanding why requires understanding that they're not solving the same deployment problem.

**SAP GRC Access Control** governs the traditional on-premise or private-cloud S/4HANA and ECC estate. It's built from four components working together: Access Risk Analysis, which runs segregation-of-duties detection against a rule set defining which combinations of access constitute a genuine conflict; Access Request Management, the self-service provisioning workflow with built-in approval routing; Business Role Management, which bridges the gap between technical, PFCG-level roles and the business-facing job functions people actually think in; and Emergency Access Management, the break-glass mechanism for temporarily elevated, heavily logged access during an incident.

**SAP Cloud Identity Access Governance (IAG)** governs the cloud and hybrid side — BTP entitlements, and increasingly, cloud-native S/4HANA deployments. It covers the same four functional needs — Access Analysis, Role Design, Access Request, Access Certification — but built cloud-native, integrated with BTP's own identity services, and using machine-learning-assisted, usage-data-driven role design rather than the traditional bottom-up SoD ruleset approach alone.

## The mistake this framing prevents

The mistake I see most often — from people who genuinely know their SAP tooling, not just newcomers — is treating these two as sequential: GRC Access Control as "the old one," IAG as "the new one that replaces it." That's wrong, and it's wrong in a way that has real consequences if you design a governance program around it.

They're not sequential. They're **solving the identical governance problem for two different deployment realities that most real organizations run simultaneously.** An enterprise with meaningful on-premise or private-cloud S/4HANA footprint still needs GRC Access Control's SoD analysis and emergency access controls for that estate — no cloud-native tool reaches into that layer. The same enterprise's BTP subaccounts and cloud-native entitlements need IAG, because GRC Access Control was never built to understand BTP's role-collection or business-catalog authorization models. Where both estates exist together — which, for most real organizations, is the normal case, not the exception — a bridging integration connects the two, so risk data and access requests can flow between them without forcing an all-or-nothing migration from one tool to the other.

Position IAG as "GRC Access Control's replacement," and you'll eventually make the wrong sourcing decision for a hybrid landscape — either buying a cloud governance tool that can't see your on-premise risk, or clinging to an on-premise tool that has no visibility into your BTP entitlements. Position both correctly as CIEM instruments for two different layers, and the sourcing decision becomes obvious: you need whichever tool actually reaches the layer you're trying to govern, and quite possibly both.

## Why the vendor-neutral framing matters

I've found real value in translating "IAG" and "GRC Access Control" into "CIEM" whenever I'm speaking to a security audience that doesn't have SAP-specific context — which, for most of my career, is most audiences. The underlying problem — detecting over-provisioned, un-reviewed, conflicting access before an auditor or attacker finds it first — is identical to the one AWS IAM Access Analyzer, Entra ID Governance, and GCP's Policy Intelligence are all built to solve. The tool names differ; the discipline is the same industry-wide concern with a different vendor's syntax layered on top.

This translation matters practically, not just rhetorically. It's what lets a security architecture conversation about a hybrid SAP-and-hyperscaler estate happen in one coherent governance strategy, instead of two disconnected conversations that happen to use different words for the same risk.

## The transferable lesson, and the close of this series

Across all four parts of this series, the same underlying claim keeps resurfacing in a different costume each time: Zero Trust, RBAC, Clean Core, and CIEM are not SAP concepts that happen to exist elsewhere too. They're security engineering disciplines that exist everywhere, and SAP happens to be one particularly rigorous, particularly well-documented place to watch them get implemented under real constraints — legacy debt, regulatory pressure, a genuinely enormous install base that can't simply be rewritten from scratch.

If there's one thing worth carrying out of this whole series, it's this: the moment you stop asking "what does this SAP tool do" and start asking "what security engineering discipline is this an instance of, and what tradeoff is this specific implementation making" — the unfamiliar platform stops being unfamiliar. It becomes one more system speaking a dialect of a language you already know fluently.

The tool changes every few years. The pattern doesn't.

---

*This closes the four-part series. Part 1 covered Zero Trust and identity direction; Part 2 covered RBAC across three implementations; Part 3 covered Clean Core as enforced shift-left; and this final part covered governance and CIEM. Full video walkthroughs of each concept, demonstrated live in SAP GUI, the BTP Cockpit, and the Fiori Launchpad, are coming to my YouTube channel next.*

---

*John Kayode-Abusi | Product Security Leader | Multi-Cloud, AI & Data, Platform & Software, Governance & Assurance (GA)*
*linkedin.com/in/johnkayode-abusi | YouTube: @SecureTechWithJKA*
