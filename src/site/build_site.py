#!/usr/bin/env python3
"""Builds the static learning site into /docs (GitHub Pages: Settings > Pages > Deploy from branch > /docs).

    python3 src/site/build_site.py

Content lives in src/site/content.py. Styles live in src/site/style.css.
"""
import os
import shutil
import sys
from html import escape as e

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
DOCS = os.path.join(ROOT, "docs")
sys.path.insert(0, HERE)
import content as C  # noqa: E402

REPO = "https://github.com/jkayodeabusi/sap-security-learning"
LAYER = {"s4hana": C.S4, "hana": C.HANA, "btp": C.BTP, "grc": C.GRC}
ORDER = ["s4hana", "hana", "btp", "grc"]
STAGE_COLORS = {1: "var(--s1)", 2: "var(--s2)", 3: "var(--s3)", 4: "var(--s4)", 5: "var(--s5)"}
STAGE_TINTS = {1: "var(--t1)", 2: "var(--t2)", 3: "var(--t3)", 4: "var(--t4)", 5: "var(--t5)"}
BLURB = {
    "s4hana": "The business system. Seven jobs: who may do what, how they connect, hardening, logging, data protection, code safety, patching.",
    "hana": "The database. Account, Role, Privilege, Object, Evidence. The database sees one technical user from S/4HANA.",
    "btp": "The platform. Tenant, Identity, Role, Connect, Evidence. Three environments, three role models.",
    "grc": "The governance layer. Rules, Analyze, Request, Emergency, Review. Access Control on-premise, IAG in the cloud.",
}


def chips(keys):
    return "".join(f'<span class="chip {k}">{e(C.CHIP[k])}</span>' for k in keys)


def nav(current, prefix=""):
    items = [("index.html", "Map"), ("s4hana.html", "S/4HANA"), ("hana.html", "HANA"), ("btp.html", "BTP"),
             ("grc-iag.html", "GRC + IAG"), ("diagram.html", "Diagram"), ("library.html", "Library")]
    links = "".join(
        f'<a href="{prefix}{h}"{" aria-current=\"page\"" if h == current else ""}>{e(t)}</a>' for h, t in items)
    return (f'<header class="bar"><div class="wrap"><a class="brand" href="{prefix}index.html">SAP Security, End to End</a>'
            f'<nav aria-label="Pages">{links}</nav></div></header>')


def footer():
    return (f'<footer class="site"><div class="wrap"><p><b>John Kayode-Abusi</b><br>{e(C.CTA)}<br>'
            f'linkedin.com/in/johnkayode-abusi &middot; YouTube: @SecureTechWithJKA</p>'
            f'<p>A dagger (&dagger;) marks a claim I could not fully confirm. Confirm it in your own tenant before presenting it as fact. '
            f'Click paths, menu names and transaction codes change between releases. Learning notes, not SAP documentation.</p>'
            f'<p><a href="{REPO}">Source on GitHub</a></p></div></footer>')


def page(fname, title, desc, body, accent="#3b39c9", prefix="", extra_head=""):
    html = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<meta name="author" content="John Kayode-Abusi">
<link rel="stylesheet" href="{prefix}style.css">
{extra_head}
<style>:root{{--accent:{accent}}}</style>
</head>
<body>
{nav('library.html' if prefix else fname, prefix)}
{body}
{footer()}
</body>
</html>
'''
    out = os.path.join(DOCS, fname)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        f.write(html)


DECK_PAGE = {"S4HANA_Security_End_to_End": "s4hana-security", "HANA_Security_End_to_End": "hana-security",
             "SAP_BTP_Security_End_to_End": "btp-security", "SAP_GRC_IAG_Security_End_to_End": "grc-iag-security",
             "SAP_BTP_Security_10_Step_Path": "archive-btp-10-step"}


def deck_buttons(L):
    out = []
    for i, (base, label) in enumerate(L["decks"]):
        name = os.path.basename(base)
        pdf = f"downloads/{name}.pdf"
        out.append(f'<a class="btn{" solid" if i == 0 else ""}" href="decks/{DECK_PAGE[name]}.html">{e(label)} &middot; view in browser</a>')
        out.append(f'<a class="btn" href="{pdf}">PDF</a>')
        out.append(f'<a class="btn" href="{REPO}/raw/main/decks/{base}.pptx">PPTX</a>')
    return '<div class="btns">' + "".join(out) + "</div>"


def card(name, ch, desc, lab, chk):
    c = f'<div class="check"><b>{e(lab)}</b><code>{e(chk)}</code></div>' if lab else ""
    return (f'<article class="card"><h3>{e(name)}</h3><div class="chips">{chips(ch)}</div>'
            f'<p>{e(desc)}</p>{c}</article>')


def pipeline(L):
    li = []
    for s in L["stages"]:
        n = s["n"]
        li.append(f'<li style="--c:{STAGE_COLORS[n]};--t:{STAGE_TINTS[n]}"><a href="#stage-{n}"><span class="n">{n}</span>'
                  f'<span class="nm">{e(s["name"])}</span><span class="q">{e(s["q"])}</span><span class="ps">{e(s["sum"])}</span></a></li>')
    return f'<ol class="pipe" aria-label="Five-stage pipeline">{"".join(li)}</ol><p class="pipe-note">{e(L["pipeline_note"])}</p>'


def stage(L, s):
    n = s["n"]
    doors = "".join(f"<li>{e(d)}</li>" for d in s["doors"])
    cards = "".join(card(*c) for c in s["cards"])
    call = f'<div class="callout"><b>Note.</b> {e(s["callout"])}</div>' if s.get("callout") else ""
    return f'''<section class="stage" id="stage-{n}" data-n="{n}"><div class="wrap"><div class="stage-grid">
<aside class="rail"><div class="of">STAGE {n} OF 5</div><h2>{e(s["title"])}</h2>
<div class="lab">THE BUSINESS PROBLEM</div><p>{e(s["problem"])}</p>
<div class="lab">FRONT DOORS</div><ul>{doors}</ul></aside>
<div><h3 style="color:var(--c)">Stage {n} &middot; {e(s["name"])}</h3><div class="cards">{cards}</div>{call}</div>
</div></div></section>'''


def tools_table(L):
    rows = "".join(f"<tr><td>{e(a)}</td><td>{e(b)}</td><td>{e(c)}</td><td>{e(d)}</td></tr>" for a, b, c, d in L["tools"])
    return (f'<div class="tablewrap"><table><thead><tr><th>Tool</th><th>What you do there</th><th>How to open it</th><th>Applies to</th></tr></thead>'
            f'<tbody>{rows}</tbody></table></div>')


def entries(L):
    cols = []
    for i, (who, what, steps) in enumerate(L["entries"]):
        col = STAGE_COLORS[(i % 5) + 1]
        li = "".join(f"<li>{e(x)}</li>" for x in steps)
        cols.append(f'<div class="panel" style="--c:{col}"><h3>{e(who)}</h3><p class="role">{e(what)}</p><ol>{li}</ol></div>')
    return f'<div class="grid4">{"".join(cols)}</div>'


def first_hour(L):
    li = []
    for item in L["first_hour"]:
        if len(item) == 3:
            what, stg, look = item
        else:
            what, stg, look = item
        mono = f"<pre>{e(what)}</pre>" if "\n" in what or what.upper().startswith("SELECT") else f'<div class="what">{e(what)}</div>'
        li.append(f'<li>{mono}<div class="look"><b>{e(stg)}.</b> Look for: {e(look)}</div></li>')
    return f'<ol class="check-list">{"".join(li)}</ol><p class="pipe-note">{e(L["first_hour_note"])}</p>'


def phases(L):
    cols = []
    for i, (name, items) in enumerate(L["phases"]):
        col = STAGE_COLORS[(i % 5) + 1]
        li = "".join(f"<li>{e(x)}</li>" for x in items)
        cols.append(f'<div class="panel" style="--c:{col}"><h3>{e(name)}</h3><ul>{li}</ul></div>')
    return f'<div class="grid4">{"".join(cols)}</div><div class="callout" style="--c:var(--ink);--t:var(--gray)"><b>Deliverables you hand over.</b> {e(L["deliverables"])}</div>'


def ties(L):
    out = []
    for i, (name, head, pts) in enumerate(L["ties"]):
        li = "".join(f"<li>{e(p)}</li>" for p in pts)
        out.append(f'<div class="panel" style="--c:{STAGE_COLORS[(i % 5) + 1]}"><h3>Ties to {e(name)}</h3><p class="role" style="font-size:15px;color:var(--muted)">{e(head)}</p><ul>{li}</ul></div>')
    return f'<div class="grid4" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">{"".join(out)}</div>'


def checked_open(L):
    ok = "".join(f"<li>{e(x)}</li>" for x in L["checked"])
    op = "".join(f"<li>{e(x)}</li>" for x in L["open"])
    return (f'<div class="two"><div class="box ok"><h3>Checked in research</h3><ul>{ok}</ul></div>'
            f'<div class="box open"><h3>&dagger; Still open</h3><ul>{op}</ul></div></div>')


def prev_next(slug):
    i = ORDER.index(slug)
    p = LAYER[ORDER[i - 1]] if i > 0 else None
    n = LAYER[ORDER[i + 1]] if i < len(ORDER) - 1 else None
    a = f'<a class="btn" href="{p["file"]}">&larr; {e(p["short"])}</a>' if p else f'<a class="btn" href="index.html">&larr; The map</a>'
    b = f'<a class="btn solid" href="{n["file"]}">{e(n["short"])} &rarr;</a>' if n else f'<a class="btn solid" href="diagram.html">The diagram &rarr;</a>'
    return f'<div class="wrap"><div class="layers-nav">{a}{b}</div></div>'


def env_cards(L, heading):
    out = "".join(card(n, ch, d, None, None) for n, ch, d in L["envs"])
    return f'<section><div class="wrap"><h2>{e(heading)}</h2><div class="cards" style="--c:var(--accent)">{out}</div></div></section>'


def pipeline_layer_page(L, env_heading=None):
    color = L["color"]
    body = f'''<div class="hero"><div class="wrap"><p class="kicker">{e(L["kicker"])}</p><h1>{e(L["title"])}</h1>
<p class="lead">{e(L["lead"])}</p>{deck_buttons(L)}</div></div>'''
    if L.get("note"):
        body += f'<section><div class="wrap"><div class="callout" style="--c:var(--s3);--t:#fff7dc"><b>{e(L["note"][0])}.</b> {e(L["note"][1])}</div></div></section>'
    if L.get("envs"):
        body += env_cards(L, env_heading or "Where it sits")
    body += f'<section><div class="wrap"><h2>The five-stage pipeline</h2><p class="sub">Every request passes stages 1 to 4. Stage 5 records and proves what happened. Select a stage to jump to it.</p>{pipeline(L)}</div></section>'
    for s in L["stages"]:
        body += stage(L, s)
    body += f'<section><div class="wrap"><h2>The tools of the trade</h2><p class="sub">Where to open each tool, and which edition it applies to.</p>{tools_table(L)}</div></section>'
    body += f'<section><div class="wrap"><h2>Entry points: four ways in</h2><p class="sub">Same system, different front doors. Pick the door that matches your role.</p>{entries(L)}</div></section>'
    body += f'<section><div class="wrap"><h2>{e(L["first_hour_title"])}</h2><p class="sub">Annotated starting points for a security review.</p>{first_hour(L)}</div></section>'
    body += f'<section><div class="wrap"><h2>What a security consultant is expected to deliver</h2><p class="sub">Four phases. The same pipeline, seen as a job.</p>{phases(L)}</div></section>'
    body += f'<section><div class="wrap"><h2>How it ties to the other layers</h2>{ties(L)}</div></section>'
    if L.get("shared"):
        a, b = L["shared"]
        label_a, label_b = ("SAP runs", "You own") if L["slug"] != "grc" else ("SAP delivers", "You own")
        body += (f'<section><div class="wrap"><h2>Who does what</h2><div class="two"><div class="box ok"><h3>{label_a}</h3><p>{e(a)}</p></div>'
                 f'<div class="box" style="background:var(--t3);border:1px solid #f2c4a8"><h3>{label_b}</h3><p>{e(b)}</p></div></div></div></section>')
    if L.get("note") and L["slug"] == "grc":
        pass
    body += f'<section><div class="wrap"><h2>What I checked, and what is still open</h2><p class="sub">Honest edges. Confirm the open items in your own tenant before you present them as fact.</p>{checked_open(L)}</div></section>'
    read = "".join(f"<li>{e(x)}</li>" for x in L["reading"])
    body += f'<section><div class="wrap"><h2>Where to go deeper</h2><p class="sub">Search these titles on SAP Learning and the SAP Help Portal. Releases differ.</p><ul>{read}</ul><div class="callout" style="--c:var(--accent);--t:var(--gray)"><b>The takeaway.</b> {e(L["final"])}</div></div></section>'
    body += prev_next(L["slug"])
    page(L["file"], f'{L["kicker"]}: {L["title"]}', L["lead"], body, color)


def grc_page():
    L = C.GRC
    # same layout, with the landscape note placed after the pipeline intro
    note = L.pop("note")
    L["note"] = None
    pipeline_layer_page(L, "Two products, one job")
    L["note"] = note
    path = os.path.join(DOCS, L["file"])
    html = open(path, encoding="utf-8").read()
    box = (f'<section><div class="wrap"><div class="callout" style="--c:var(--s3);--t:#fff7dc"><b>{e(note[0])}.</b> {e(note[1])}</div></div></section>')
    marker = '<section><div class="wrap"><h2>The five-stage pipeline</h2>'
    html = html.replace(marker, box + marker, 1)
    open(path, "w", encoding="utf-8").write(html)


def s4_page():
    L = C.S4
    body = f'''<div class="hero"><div class="wrap"><p class="kicker">{e(L["kicker"])}</p><h1>{e(L["title"])}</h1>
<p class="lead">{e(L["lead"])}</p>{deck_buttons(L)}</div></div>'''
    li = []
    for j in L["jobs"]:
        n = j["n"]
        li.append(f'<li style="--c:{STAGE_COLORS[(n - 1) % 5 + 1]};--t:{STAGE_TINTS[(n - 1) % 5 + 1]}"><a href="#job-{n}"><span class="n">JOB {n}</span><span class="nm" style="font-size:18px">{e(j["q"])}</span><span class="ps">{e(j["group"])}</span></a></li>')
    body += (f'<section><div class="wrap"><h2>Seven jobs</h2><p class="sub">Each job answers a business problem, uses its own tools, and is opened from its own front door. '
             f'Chips show the edition: ECC (SAP ERP 6.0), PRIVATE (on-premise and RISE Private Cloud), PUBLIC (S/4HANA Cloud Public Edition).</p>'
             f'<ol class="pipe" style="grid-template-columns:repeat(auto-fit,minmax(180px,1fr))">{"".join(li)}</ol></div></section>')
    for j in L["jobs"]:
        n = j["n"]
        k = (n - 1) % 5 + 1
        cards = "".join(card(nm, ch, d, "Open it", op) for nm, ch, d, op in j["tools"])
        body += f'''<section class="stage" id="job-{n}" style="--c:{STAGE_COLORS[k]};--t:{STAGE_TINTS[k]}"><div class="wrap"><div class="stage-grid">
<aside class="rail"><div class="of">JOB {n} OF 7</div><h2>{e(j["q"])}</h2><div class="lab">THE BUSINESS PROBLEM</div><p>{e(j["problem"])}</p>
<div class="lab">FRONT DOORS</div><p>{e(j["door"])}</p></aside>
<div><h3 style="color:var(--c)">{e(j["group"])}</h3><div class="cards">{cards}</div></div></div></div></section>'''
    body += f'<section><div class="wrap"><h2>Entry points: four ways in</h2><p class="sub">Same system, different front doors. Pick the door that matches your role.</p>{entries(L)}</div></section>'
    body += f'<section><div class="wrap"><h2>{e(L["first_hour_title"])}</h2><p class="sub">Annotated starting points for a security review on Private or ECC.</p>{first_hour(L)}</div></section>'
    body += f'<section><div class="wrap"><h2>What a security consultant is expected to deliver</h2><p class="sub">Four phases. The seven jobs, seen as a job.</p>{phases(L)}</div></section>'
    body += f'<section><div class="wrap"><h2>How it ties to the other layers</h2>{ties(L)}</div></section>'
    a, b = L["shared"]
    body += (f'<section><div class="wrap"><h2>Who does what on RISE and Public Cloud</h2><p class="sub">Shared responsibility depends on the edition. The exact split depends on your contract &dagger;.</p><div class="two"><div class="box ok"><h3>SAP runs</h3><p>{e(a)}</p></div>'
             f'<div class="box" style="background:var(--t3);border:1px solid #f2c4a8"><h3>You own</h3><p>{e(b)}</p></div></div></div></section>')
    body += f'<section><div class="wrap"><h2>What I checked, and what is still open</h2><p class="sub">Honest edges. Confirm the open items in your own system before you present them as fact.</p>{checked_open(L)}</div></section>'
    read = "".join(f"<li>{e(x)}</li>" for x in L["reading"])
    body += f'<section><div class="wrap"><h2>Where to read more</h2><p class="sub">Search these titles on the SAP Help Portal, SAP Learning and GitHub. Releases differ.</p><ul>{read}</ul><div class="callout" style="--c:var(--accent);--t:var(--gray)"><b>The takeaway.</b> {e(L["final"])}</div></div></section>'
    body += prev_next("s4hana")
    page(L["file"], f'{L["kicker"]}: {L["title"]}', L["lead"], body, L["color"])


def diagram_page():
    colors = {"id": "var(--s1)", "ap": "var(--s2)", "sql": "var(--s3)", "gov": "var(--s5)", "aud": "var(--s4)", "byp": "#b91c1c"}
    li = "".join(f'<li style="--c:{colors[k]}"><b>{e(n)}</b>{e(t)}</li>' for k, n, t in C.FLOWS)
    body = f'''<div class="hero"><div class="wrap"><p class="kicker">Data flow diagram</p><h1>All four layers on one page</h1>
<p class="lead">Governance judges. Identity signs in. S/4HANA and BTP run the work. HANA holds the data. Follow a request from the sign-in at the left through every layer to the evidence at the bottom.</p>
<div class="btns"><a class="btn solid" href="assets/SAP_End_to_End_Security_DFD.png">PNG (full size)</a><a class="btn" href="assets/SAP_End_to_End_Security_DFD.svg">SVG</a></div></div></div>
<section><div class="wrap"><div class="map"><a href="assets/SAP_End_to_End_Security_DFD.svg"><img src="assets/SAP_End_to_End_Security_DFD.png" width="2000" height="1660" alt="Data flow diagram: identity services across S/4HANA and BTP, each over its own HANA database, with GRC and IAG governance around them and numbered flows F1 to F19."></a></div></div></section>
<section><div class="wrap"><h2>Read the flows</h2><p class="sub">Colours match the diagram: identity (blue), application checks (teal), SQL (orange), governance (pink), audit (green), and the bypass in red. A dagger marks a flow I could not fully confirm.</p>
<ul class="flows">{li}</ul></div></section>'''
    body += prev_next("grc").replace('<a class="btn solid" href="diagram.html">The diagram &rarr;</a>', '<a class="btn solid" href="index.html">Back to the map &rarr;</a>')
    page("diagram.html", "Data flow diagram: SAP security across four layers", "S/4HANA, HANA, BTP and GRC/IAG on one data flow diagram.", body)


def index_page():
    cards = []
    for i, slug in enumerate(ORDER):
        L = LAYER[slug]
        cards.append(f'<a class="layer-card" style="--c:{L["color"]}" href="{L["file"]}"><h3>{e(L["short"])}</h3><p>{e(BLURB[slug])}</p><span class="go">Open the page &rarr;</span></a>')
    body = f'''<div class="hero"><div class="wrap"><p class="kicker">SAP security &middot; end to end</p><h1>Connecting SAP security across BTP, S/4HANA, HANA, GRC and IAG</h1>
<p class="lead">How I am learning it, one data flow diagram at a time. Four layers, one request: a visual, annotated pipeline for each layer, the tools and entry points, what a security consultant delivers, and how each layer ties to the others.</p>
<div class="btns"><a class="btn solid" href="diagram.html">See the diagram</a><a class="btn" href="{REPO}">Source on GitHub</a></div></div></div>
<section><div class="wrap"><h2>The four layers</h2><p class="sub">S/4HANA sits above its embedded HANA database. BTP sits beside S/4HANA, not below HANA, and has its own SAP HANA Cloud, so there are two HANA instances with two admin models. Identity (SAP Cloud Identity Services: IAS signs in, IPS provisions) runs across S/4HANA and BTP. Governance (GRC Access Control on-premise, SAP IAG on BTP) sits across all of it.</p>
<div class="layer-cards">{"".join(cards)}</div></div></section>
<section><div class="wrap"><h2>The map</h2><div class="map"><a href="diagram.html"><img src="assets/SAP_End_to_End_Security_DFD.png" width="2000" height="1660" alt="Data flow diagram of the four SAP security layers and their flows."></a></div>
<p class="pipe-note"><a href="diagram.html">Open the diagram with the legend for all flows F1 to F19.</a></p></div></section>
<section><div class="wrap"><h2>How to read the pipelines</h2><p class="sub">HANA, BTP and GRC/IAG each use a five-stage pipeline. When access or governance is wrong, name the stage that failed, then fix it there. S/4HANA uses seven jobs instead.</p>
<div class="tablewrap"><table><thead><tr><th>Layer</th><th>Stage 1</th><th>Stage 2</th><th>Stage 3</th><th>Stage 4</th><th>Stage 5</th></tr></thead><tbody>
<tr><td>HANA DB</td><td>Account</td><td>Role</td><td>Privilege</td><td>Object</td><td>Evidence</td></tr>
<tr><td>BTP</td><td>Tenant</td><td>Identity</td><td>Role</td><td>Connect</td><td>Evidence</td></tr>
<tr><td>GRC + IAG</td><td>Rules</td><td>Analyze</td><td>Request</td><td>Emergency</td><td>Review</td></tr></tbody></table></div></div></section>
<section><div class="wrap"><h2>Decks, scripts and notes</h2><p class="sub">Everything on these pages is built from the decks. They are in the repository, with speaker notes.</p>
<ul><li><a href="{REPO}/tree/main/decks">Decks</a>: the four layer decks (PPTX and PDF), the fundamentals deck, and an archive of earlier editions.</li>
<li><a href="{REPO}/tree/main/writing">Writing</a>: article drafts and YouTube series scripts.</li>
<li><a href="{REPO}/tree/main/study-material">Study material</a>: modules, labs and the study guide.</li>
<li><a href="{REPO}/tree/main/src">Source</a>: the code that builds the decks, the diagram, the cover and this site.</li></ul></div></section>'''
    page("index.html", "SAP Security, End to End", "Learning notes on SAP security across S/4HANA, HANA, BTP, GRC and IAG, with a data flow diagram.", body)


def main():
    if os.path.isdir(DOCS):
        for f in os.listdir(DOCS):
            if f.endswith(".html"):
                os.remove(os.path.join(DOCS, f))
    os.makedirs(os.path.join(DOCS, "assets"), exist_ok=True)
    os.makedirs(os.path.join(DOCS, "downloads"), exist_ok=True)
    shutil.copy(os.path.join(HERE, "style.css"), os.path.join(DOCS, "style.css"))
    for f in ("SAP_End_to_End_Security_DFD.png", "SAP_End_to_End_Security_DFD.svg"):
        shutil.copy(os.path.join(ROOT, "diagrams", f), os.path.join(DOCS, "assets", f))
    shutil.copy(os.path.join(ROOT, "cover", "SAP_Security_Article_Cover.png"), os.path.join(DOCS, "assets", "cover.png"))
    for L in LAYER.values():
        for base, _ in L["decks"]:
            src = os.path.join(ROOT, "decks", base + ".pdf")
            if os.path.exists(src):
                shutil.copy(src, os.path.join(DOCS, "downloads", os.path.basename(base) + ".pdf"))
    open(os.path.join(DOCS, ".nojekyll"), "w").close()
    import library
    library.build(sys.argv[1:])
    import root_stubs
    root_stubs.build()
    index_page()
    s4_page()
    pipeline_layer_page(C.HANA, "Where SAP HANA sits")
    pipeline_layer_page(C.BTP, "Three environments, not one")
    grc_page()
    diagram_page()
    import root_stubs
    n = len(root_stubs.build())
    print("root redirect pages:", n)
    print("site built:", sorted(os.listdir(DOCS)))


if __name__ == "__main__":
    main()
