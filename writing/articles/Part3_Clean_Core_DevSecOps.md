# DevSecOps for Legacy-Adjacent Systems: The Clean Core Lesson
### An SAP Case Study | Part 3 of 4

---

Shift security left. Minimize blast radius. Keep your stable core untouchable, push new change to the edges where it can be tested, deployed, and rolled back independently. Every DevSecOps program worth its name is built on some version of that discipline.

What's harder to find is a clean, forced example of what happens when an entire industry-scale platform is *architecturally required* to follow it — not as aspiration, but as enforced constraint. SAP's "Clean Core" philosophy is exactly that example, and it's worth understanding even if you never touch SAP, because it shows what this discipline looks like when a vendor removes the option to cheat.

## The principle, stated plainly

Any mature DevSecOps program eventually arrives at the same realization: the riskiest code in your environment isn't the new feature you shipped last week. It's the decade-old customization nobody remembers the reasoning for, sitting inside your most critical system, modified by three different people who've all since left the company, with no test coverage and no one confident enough to touch it.

The discipline that prevents this from compounding is simple to state and hard to enforce: **don't modify the core. Extend around it.** New logic lives in a separate, independently deployable, independently testable location. The core stays stable enough that everyone can reason about it confidently, indefinitely.

## The SAP case: an enforced version of shift-left

SAP calls its version of this "Clean Core," and the core insight is architectural, not motivational: **keep the S/4HANA core unmodified, and push all custom logic to side-by-side extensions on SAP BTP instead.**

This isn't a naming convention or a coding standard someone wrote in a wiki nobody reads. On S/4HANA Cloud Public Edition specifically, it's an enforced platform constraint — customers genuinely cannot modify the shared core directly, full stop. And the reason is the same reason any DevSecOps engineer would recognize immediately: **if every customer could freely modify a shared core, the vendor could never safely ship a quarterly update without breaking someone.** Clean Core is what makes "always-current, no separate upgrade project" commercially possible at all. Remove the constraint, and the entire value proposition collapses.

What extension actually looks like under this constraint: retrieve data from the core via API at runtime — never write back into its internal tables directly. If the extension needs to persist anything of its own, it persists in its own data store, typically a dedicated cloud database instance, entirely separate from the core's storage. The core stays untouched in both directions — read via a defined interface, never written to directly, and never required to hold anything on the extension's behalf.

## Where this becomes an integration security problem, not just an architecture one

Here's the part that made me pay closer attention: the moment you push logic outside the core, **every meaningful business process now involves at least one API call crossing a genuine security boundary.** Before this discipline, custom logic lived inside one system, with one authorization model to secure. After it, logic is split across two systems, and every connection between them is a boundary someone has to deliberately secure — not assume is fine because it "used to be internal."

This is exactly the point at which integration tooling — for SAP, that's Integration Suite, but the principle generalizes to any API gateway or service mesh — stops being a nice-to-have platform skill and becomes load-bearing security infrastructure. Authentication pattern choice per integration (not copied blindly from the last one), credential rotation policy, rate limiting, per-client scoped access — none of this was optional before the core was locked down; it's just that a monolithic system let you get away with skipping it for longer.

## The part most people skip: naming where the discipline actually breaks

A credible DevSecOps take on any principle includes its limits, and Clean Core genuinely has them. Deep structural process changes — not a field addition, an actual change to core transaction logic — sometimes cannot be cleanly achieved through an external extension at all, and forcing the attempt produces a more fragile, more complex system than the "dirty" alternative would have been. Latency-sensitive, high-volume logic pays a real performance cost on every API round-trip that in-core execution wouldn't have incurred. And most real organizations are carrying years of legacy customization already living inside their core, built long before this discipline had a name — migrating all of it is a genuine, sometimes multi-year modernization effort, not a policy you flip on a Tuesday.

Pretending a shift-left principle has no exceptions is how you lose the trust of the engineers you're trying to convince to follow it. The honest version of this argument is stronger than the absolute one.

## The transferable lesson

Strip away the SAP-specific vocabulary and this is a pattern every security engineer already recognizes: **a stable, hard-to-change core paired with a fast-moving, independently deployable extension layer, connected only through defined, monitored interfaces.** It's the same reasoning behind keeping a monolith's core untouchable while new features ship as separate services. It's the same reasoning behind never letting a CI/CD pipeline write directly into a production database instead of going through an API.

What SAP's version demonstrates, uniquely clearly, is what happens when a vendor removes the *option* to skip the discipline — and it's worth studying specifically because most of us only ever see this principle half-enforced, with an escape hatch left open "just this once." Watching a platform where that escape hatch has been architecturally removed shows you what the fully-committed version of shift-left actually costs, and actually buys you.

The tool changes every few years. The pattern doesn't.

---

*Next in this series: governance and CIEM — why "who actually has access to what" is the access review nobody wants to own, and how two different SAP tools answer that question for two different deployment models.*

---

*John Kayode-Abusi | Product Security Leader | Multi-Cloud, AI & Data, Platform & Software, Governance & Assurance (GA)*
*linkedin.com/in/johnkayode-abusi | YouTube: @SecureTechWithJKA*
