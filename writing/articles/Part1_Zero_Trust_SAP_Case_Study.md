# Zero Trust Isn't a Product — It's an Architecture Decision
### An SAP Case Study | Part 1 of 4

---

Zero Trust gets treated like a checkbox in a lot of vendor decks. Buy this product, enable that feature, tick the box. It isn't a product. It's a design discipline — one principle, applied consistently at every boundary a request crosses: **never trust a system's own proximity to a resource as a substitute for verifying identity at that exact moment.**

I want to walk through what that principle actually looks like when you apply it to a real enterprise platform — not in the abstract, but in a system most security engineers have never had to reason about directly: SAP.

## The principle, stated plainly

Zero Trust doesn't care what vendor you're running. The same question applies whether you're securing a Kubernetes cluster, an AWS VPC, or a twenty-year-old ERP system: **at this specific boundary, who is actually asking, and how do we know?**

Most security engineers already apply this instinctively in cloud-native environments. Service mesh mTLS, short-lived tokens instead of static credentials, identity federation instead of shared secrets — none of that is SAP-specific. It's just Zero Trust, applied.

What's interesting is watching the same principle get applied to a system that predates the term by decades.

## The SAP case: two layers, one trust boundary between them

Every real SAP implementation today spans two architecturally distinct layers. The **Functional layer** — S/4HANA or ECC, whether on-premise, private-cloud-hosted, or public cloud — is the actual business system: financial postings, sales orders, approvals. The **Platform layer** — SAP BTP — is where identity federation, integration, and increasingly AI workloads live.

Here's where the Zero Trust question gets genuinely interesting: **which side authenticates the user first, and does the other side simply trust that decision, or does it re-verify?**

The naive assumption — and one I've seen made by people otherwise sharp about security — is that it doesn't matter which direction trust flows, as long as *something* authenticates the user. That's wrong, and it's wrong for the same reason it would be wrong in any distributed system: **the direction of trust determines your actual blast radius.**

## Why the direction matters

SAP's classic on-premise identity tool, SU01, was built to authenticate a user into exactly one system. It has no concept of asserting identity outward to anything else. SAP's Identity Authentication Service (IAS), by contrast, was purpose-built as a federation hub — designed from day one to assert identity outward to BTP, to S/4HANA, to governance tooling, to HR systems, to whatever else needs to trust it.

Trying to make SU01 the source of trust — having modern cloud services somehow defer to a decades-old, single-system identity store — inverts a tool that was never designed to carry that responsibility. It's the equivalent of trying to make a single microservice's local session store the trust anchor for an entire service mesh. It technically "authenticates a user," but it was never built to be trusted by anything else, and treating it that way creates exactly the kind of fragile, undocumented trust dependency Zero Trust exists to eliminate.

The correct direction: the corporate identity provider — or IAS acting on its behalf — authenticates first. That authenticated identity is then used by BTP to assign the appropriate access, and separately trusted by the S/4HANA side via SAML or OIDC federation. The legacy system's own local user record still exists — but purely for authorization, not authentication. It answers "what can this person do," never "is this really them."

## The exception that proves the principle

Not every identity in this system is a human sitting at a browser. Technical and system users — RFC connections, scheduled background jobs — still authenticate locally, because there's no human to federate through an identity provider in the first place.

This isn't a violation of the principle. It's the principle working correctly: Zero Trust doesn't mean "always use the modern path regardless of context." It means "verify appropriately for what's actually being verified." A background job calling an internal RFC endpoint is a genuinely different trust boundary than a human logging into a business application, and treating them identically would be its own kind of security theater — applying a pattern because it's fashionable, not because the boundary actually calls for it.

## The transferable lesson

None of this is really about SAP. It's about a question every security engineer should be asking at every system boundary they touch, regardless of vendor:

**Which side is the actual source of trust, and is the direction of that trust deliberate — or just whatever happened to be built first?**

Legacy systems accumulate identity mechanisms the way old houses accumulate wiring — added in whatever order made sense at the time, rarely with a unifying plan. The security engineer's job isn't to rip all of it out. It's to identify which piece should actually be the trust anchor going forward, and make every other system defer to it deliberately — not accidentally, and never in the direction the system's original age might suggest.

The tool changes every few years. The pattern doesn't.

---

*Next in this series: RBAC at scale — what three different implementations of the same access-control pattern taught me about the difference between memorizing tool names and understanding what they're actually for.*

---

*John Kayode-Abusi | Product Security Leader | Multi-Cloud, AI & Data, Platform & Software, Governance & Assurance (GA)*
*linkedin.com/in/johnkayode-abusi | YouTube: @SecureTechWithJKA*
