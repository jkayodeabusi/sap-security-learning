# RBAC at Scale: What Three Different Implementations Taught Me
### An SAP Case Study | Part 2 of 4

---

Role-based access control is one of the oldest ideas in security engineering, and also one of the most consistently under-examined. Everyone knows the definition — bundle permissions into roles, assign roles to people instead of assigning permissions one at a time. Fewer people have had to watch the same organization implement RBAC three genuinely different ways, for three genuinely different reasons, inside a single technology ecosystem.

I have. Here's what it taught me about the difference between knowing a tool's name and understanding what it's actually for.

## The principle, stated plainly

RBAC exists to solve one specific tension: **granularity versus manageability.** Assign permissions individually, and you get perfect precision but an unmanageable sprawl the moment your user count grows past a few dozen people. Assign one broad "everyone gets everything" role, and you get manageability at the cost of every security principle RBAC was invented to protect.

Every real RBAC implementation is a negotiated answer to that tension — and the negotiation looks different depending on what's actually being protected, who's doing the provisioning, and how often the underlying system changes.

## The SAP case: three implementations, one underlying pattern

A modern SAP landscape genuinely runs three distinct RBAC implementations, often simultaneously, inside the same organization.

**Classic PFCG roles** exist on the traditional S/4HANA or ECC side — the actual business system. A role bundles authorization objects, each object grouping related permission fields (which company code, which activity — create, change, display) checked together as one unit. Roles come in three flavors: single roles built directly, derived roles that inherit a menu but vary organizational scope, and composite roles that bundle several single roles into one assignable unit for a broader job function.

**BTP Role Collections** exist on the cloud platform side, specifically in Cloud Foundry and Kyma environments. A Role Collection bundles scopes that an application itself defines — in a file called xs-security.json — and gets enforced not deep inside application code, but at the request layer, by a reverse proxy called AppRouter, before the request ever reaches the application.

**Business Roles and Business Catalogs** exist in a third place — BTP's ABAP Environment, and, notably, S/4HANA Cloud Public Edition. A Business Catalog is a curated bundle of authorization, and a Business Role assigns that bundle to a user. Conceptually, this borrows heavily from classic PFCG — bundle authorization, assign the bundle — but it is not PFCG. It's a distinct, purpose-built model for environments where SAP itself, not the customer, controls the underlying system.

## Same pattern, different negotiation

Here's the part that actually matters for a security engineer evaluating this landscape: all three are solving the identical underlying problem — bundle permissions, assign bundles, avoid one-permission-at-a-time sprawl. But each negotiates the granularity-versus-manageability tension differently, because each protects a different kind of resource.

Classic PFCG negotiates toward **precision**. It's built for a system where a single wrong authorization object can expose a company's entire financial ledger, so the tooling supports deep, field-level granularity — company code, activity type, organizational level — at the cost of real administrative complexity. Building a correct PFCG role from scratch, with the right authorization objects and the right field values, is genuinely difficult work, and that difficulty is a deliberate tradeoff for precision in a high-stakes system.

BTP Role Collections negotiate toward **developer velocity**. The scopes an application defines live in the same repository as its code, reviewed through the same pull request process, deployed through the same pipeline. This is RBAC built for a world where applications ship weekly, not RBAC built for a system where a single wrong field can misstate a balance sheet.

Business Roles and Catalogs negotiate toward **standardization at the cost of customer control**. SAP curates the catalog; the customer largely can't touch the underlying authorization definitions the way they could in classic PFCG. That's not a limitation — it's the explicit tradeoff SAP is making for public-cloud environments where thousands of customers share the same underlying release cycle, and no single customer can be allowed to build authorization objects so custom that a quarterly update breaks them.

## The mistake this prevents

The mistake I see most often — and made myself, early on — is treating these as three unrelated tools to memorize independently. Learn PFCG. Separately learn Role Collections. Separately learn Business Catalogs. Three flashcards, three definitions, no connective thread.

The moment you instead ask "what tension is this specific implementation negotiating, and why," the three stop being three things to memorize and become one pattern with three deliberate variations — each variation telling you something real about what the underlying system prioritizes.

That reframing is also, not coincidentally, exactly what a hiring panel is testing for when they ask an open-ended access-control question. They're rarely testing whether you know a tool's name. They're testing whether you can look at an unfamiliar RBAC implementation and correctly infer what tradeoff it's making — because that's the actual, transferable skill.

## The transferable lesson

This isn't really about SAP either. Every mature platform you'll ever secure — AWS IAM policies, Kubernetes RBAC, Azure role assignments — is running the same negotiation between granularity and manageability, tuned to what that specific platform is protecting and who's doing the provisioning.

The question worth asking, every time you meet a new RBAC implementation: **what is this system protecting, who provisions access to it, and what tradeoff did the designers make to reconcile that with sprawl?** Answer that, and the specific tool's syntax becomes a detail you can look up — not the thing you need to have memorized in advance.

The tool changes every few years. The pattern doesn't.

---

*Next in this series: Clean Core as a DevSecOps principle — why "keep the core untouchable, push change to the edges" is the same discipline any shift-left security program is already practicing, and where the pattern honestly breaks down.*

---

*John Kayode-Abusi | Product Security Leader | Multi-Cloud, AI & Data, Platform & Software, Governance & Assurance (GA)*
*linkedin.com/in/johnkayode-abusi | YouTube: @SecureTechWithJKA*
