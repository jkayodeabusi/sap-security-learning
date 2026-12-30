"""Library: turns the decks (PPTX), study documents (DOCX) and writing (MD) into pages you can open in a browser.

Called from build_site.py. Needs: pdftoppm, pandoc, python-pptx; soffice only for decks with no PDF yet.
    python3 src/site/build_site.py            # reuses slide images that already exist
    python3 src/site/build_site.py --force    # re-render every slide image
The original PPTX, PDF and DOCX files stay in the repo and are linked from each page.
"""
import glob
import html as H
import os
import re
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
DOCS = os.path.join(ROOT, "docs")
REPO = "https://github.com/jkayodeabusi/sap-security-learning"
e = H.escape

DECKS = [
    # slug, title, blurb, color, pptx, group
    ("s4hana-security", "Security in S/4HANA, end to end", "Seven jobs, six front doors, three editions.", "#3b39c9", "decks/S4HANA_Security_End_to_End.pptx", "Layer decks"),
    ("hana-security", "SAP HANA security, end to end", "Account, Role, Privilege, Object, Evidence.", "#0a7c86", "decks/HANA_Security_End_to_End.pptx", "Layer decks"),
    ("btp-security", "SAP BTP security, end to end", "Tenant, Identity, Role, Connect, Evidence.", "#c2410c", "decks/SAP_BTP_Security_End_to_End.pptx", "Layer decks"),
    ("grc-iag-security", "SAP GRC and IAG, end to end", "Rules, Analyze, Request, Emergency, Review.", "#15803d", "decks/SAP_GRC_IAG_Security_End_to_End.pptx", "Layer decks"),
    ("fundamentals", "SAP security fundamentals", "The overview deck for the series.", "#b4236b", "decks/SAP_Security_Fundamentals.pptx", "Overview"),
    ("archive-btp-10-step", "SAP BTP security: 10-step path (earlier edition)", "Superseded by the BTP end-to-end deck.", "#6b7886", "decks/archive/SAP_BTP_Security_10_Step_Path.pptx", "Archive"),
    ("archive-series-opener", "Cloud security architect series opener (earlier edition)", "First version of the series opener.", "#6b7886", "decks/archive/SAP_Cloud_Security_Architect_Series_Opener.pptx", "Archive"),
    ("archive-series-opener-v2", "Series opener, version 2 (earlier edition)", "Second version of the series opener.", "#6b7886", "decks/archive/SAP_Series_Opener_v2.pptx", "Archive"),
]

DOCX = [
    ("00-master-scaffold", "Master scaffold: Project Northstar", "study-material/00_Master_Scaffold_Project_Northstar.docx"),
    ("study-guide", "SAP Cloud Security Architect study guide", "study-material/SAP_Cloud_Security_Architect_Study_Guide.docx"),
    ("part1-platform-identity-access", "Part 1: Platform, identity and access foundations", "study-material/Part1_Platform_Identity_Access_Foundations.docx"),
    ("part2-federation-governance", "Part 2: Federation and governance", "study-material/Part2_Federation_Governance.docx"),
    ("part3-integration-application", "Part 3: Integration and application security", "study-material/Part3_Integration_Application_Security.docx"),
    ("part4-data-analytics-ai", "Part 4: Data, analytics and AI security", "study-material/Part4_Data_Analytics_AI_Security.docx"),
    ("part5-crosscloud-capstone", "Part 5: Cross-cloud capstone and consultant readiness", "study-material/Part5_CrossCloud_Capstone_Consultant_Readiness.docx"),
    ("module1-classic-authorization", "Module 1: SAP classic authorization (ADM940)", "study-material/Module1_SAP_Classic_Authorization_ADM940.docx"),
    ("module2-btp-security-architecture", "Module 2: SAP BTP security architecture", "study-material/Module2_SAP_BTP_Security_Architecture.docx"),
    ("module3-analytics-cloud-security", "Module 3: SAP Analytics Cloud security", "study-material/Module3_SAP_Analytics_Cloud_Security.docx"),
    ("lab-su01", "Hands-on lab: SU01 users (stage 0 and 1)", "study-material/Stage0_1_SU01_Hands_On_Lab.docx"),
]

MD = [
    ("article-1-zero-trust", "Article 1: Zero Trust is an architecture decision", "writing/articles/Part1_Zero_Trust_SAP_Case_Study.md", "Part1_ZeroTrust_Banner.png", "Articles"),
    ("article-2-rbac", "Article 2: RBAC, three implementations", "writing/articles/Part2_RBAC_Three_Implementations.md", "Part2_RBAC_Banner.png", "Articles"),
    ("article-3-clean-core", "Article 3: Clean core and DevSecOps", "writing/articles/Part3_Clean_Core_DevSecOps.md", "Part3_CleanCore_Banner.png", "Articles"),
    ("article-4-governance", "Article 4: Governance and CIEM", "writing/articles/Part4_Governance_CIEM.md", "Part4_Governance_Banner.png", "Articles"),
    ("script-series", "YouTube series scripts", "writing/series-scripts/SAP_Cloud_Security_Architect_YouTube_Series_Scripts.md", None, "Scripts and speaker notes"),
    ("script-episode-1", "Episode 1: The Map (script)", "writing/series-scripts/Episode_01_The_Map.md", None, "Scripts and speaker notes"),
    ("script-opener", "Series opener: presenter script", "writing/series-scripts/SAP_Opener_Presenter_Script.md", None, "Scripts and speaker notes"),
    ("notes-fundamentals", "Fundamentals deck: speaker notes", "writing/series-scripts/SAP_Security_Fundamentals_Speaker_Notes.md", None, "Scripts and speaker notes"),
]


# ---------------------------------------------------------------- shared bits
def _page(fname, title, desc, body, accent, extra_head=""):
    import build_site as B
    B.page(fname, title, desc, body, accent, prefix="../", extra_head=extra_head)


def _raw(path):
    return f"{REPO}/raw/main/{path}"


def _pdf_for(pptx, tmp):
    pdf = os.path.join(ROOT, pptx[:-5] + ".pdf")
    if os.path.exists(pdf):
        return pdf
    subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", tmp, os.path.join(ROOT, pptx)],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return os.path.join(tmp, os.path.basename(pptx)[:-5] + ".pdf")


def _slide_info(pptx):
    from pptx import Presentation
    out = []
    for s in Presentation(os.path.join(ROOT, pptx)).slides:
        texts = []
        for sh in s.shapes:
            if sh.has_text_frame:
                t = " ".join(p.text.strip() for p in sh.text_frame.paragraphs if p.text.strip())
                if t:
                    texts.append(t)
            elif getattr(sh, "has_table", False) and sh.has_table:
                for r in sh.table.rows:
                    texts.append(" | ".join(c.text.strip() for c in r.cells))
        notes = ""
        if s.has_notes_slide:
            notes = s.notes_slide.notes_text_frame.text.strip()
        out.append((texts, notes))
    return out


# ---------------------------------------------------------------- decks
def build_deck(slug, title, blurb, color, pptx, force, tmp):
    out_dir = os.path.join(DOCS, "decks", slug)
    os.makedirs(out_dir, exist_ok=True)
    info = _slide_info(pptx)
    n = len(info)
    have = sorted(glob.glob(os.path.join(out_dir, "*.jpg")))
    if force or len(have) != n:
        for f in have:
            os.remove(f)
        pdf = _pdf_for(pptx, tmp)
        subprocess.run(["pdftoppm", "-jpeg", "-jpegopt", "quality=82", "-scale-to-x", "1600", "-scale-to-y", "-1",
                        pdf, os.path.join(out_dir, "s")], check=True)
        for f in glob.glob(os.path.join(out_dir, "s-*.jpg")):
            m = re.search(r"s-(\d+)\.jpg$", f)
            os.rename(f, os.path.join(out_dir, f"{int(m.group(1)):02d}.jpg"))
        have = sorted(glob.glob(os.path.join(out_dir, "*.jpg")))
    assert len(have) == n, (slug, len(have), n)

    pdf_rel = pptx[:-5] + ".pdf"
    has_pdf = os.path.exists(os.path.join(ROOT, pdf_rel))
    slides_html, thumbs, text_html = [], [], []
    for i, (texts, notes) in enumerate(info, 1):
        t0 = texts[0][:90] if texts else f"Slide {i}"
        alt = e(" ".join(texts)[:600])
        slides_html.append(
            f'<figure class="slide" id="s{i}" data-n="{i}"{"" if i == 1 else " hidden"}>'
            f'<img src="{slug}/{i:02d}.jpg" alt="{alt}" {"" if i <= 2 else "loading=\"lazy\" "}width="1600" height="900">'
            f'<template class="notes">{e(notes)}</template></figure>')
        thumbs.append(f'<button class="thumb" data-go="{i}" aria-label="Slide {i}: {e(t0)}"><img src="{slug}/{i:02d}.jpg" loading="lazy" alt="" width="160" height="90"><span>{i}</span></button>')
        body = "".join(f"<p>{e(t)}</p>" for t in texts)
        nt = f'<p class="note"><b>Speaker notes.</b> {e(notes)}</p>' if notes else ""
        text_html.append(f'<section class="tslide" id="t{i}"><h3>Slide {i}</h3>{body}{nt}</section>')

    dl = [f'<a class="btn solid" href="#" data-fs>Full screen</a>',
          f'<a class="btn" href="{_raw(pptx)}">Download PPTX</a>']
    if has_pdf:
        dl.append(f'<a class="btn" href="{_raw(pdf_rel)}">Download PDF</a>')
    body = f'''<div class="hero" style="padding:28px 0 18px"><div class="wrap"><p class="kicker"><a href="../library.html" style="color:inherit">Library</a> / Decks</p>
<h1 style="font-size:clamp(26px,4vw,38px)">{e(title)}</h1><p class="lead" style="margin-bottom:8px">{e(blurb)} {n} slides. Use the arrow keys, swipe, or click the strip below.</p>
<div class="btns">{"".join(dl)}</div></div></div>
<section class="viewer-sec"><div class="wrap"><div class="viewer" id="viewer" data-total="{n}">
<div class="stage-box">{"".join(slides_html)}
<button class="nav prev" aria-label="Previous slide" data-step="-1">&#8249;</button><button class="nav next" aria-label="Next slide" data-step="1">&#8250;</button></div>
<div class="bar2"><span id="count">1 / {n}</span><label class="chk"><input type="checkbox" id="shownotes" checked> Speaker notes</label></div>
<div class="notes-box" id="notesbox" aria-live="polite"></div>
<div class="strip" id="strip">{"".join(thumbs)}</div></div></div></section>
<section><div class="wrap"><details><summary><b>Read the whole deck as text</b> (searchable, copyable)</summary><div class="alltext">{"".join(text_html)}</div></details></div></section>
<script src="../viewer.js"></script>'''
    _page(f"decks/{slug}.html", f"{title} | SAP Security, End to End", blurb, body, color,
          '<link rel="stylesheet" href="../viewer.css">')
    return n


# ---------------------------------------------------------------- documents
def _fix_docx(src, tmp):
    """Some of these .docx files define the same style id twice (python-docx default plus a custom one),
    which stops pandoc from seeing headings. Keep the last definition of each id in a temporary copy."""
    import zipfile
    out = os.path.join(tmp, os.path.basename(src))
    with zipfile.ZipFile(os.path.join(ROOT, src)) as zin, zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as zout:
        for item in zin.infolist():
            data = zin.read(item.filename)
            if item.filename == "word/styles.xml":
                x = data.decode("utf8")
                blocks = list(re.finditer(r'<w:style [^>]*w:styleId="([^"]+)"[^>]*>.*?</w:style>', x, re.S))
                last = {}
                for m in blocks:
                    last[m.group(1)] = m.start()
                for m in reversed(blocks):
                    if last[m.group(1)] != m.start():
                        x = x[:m.start()] + x[m.end():]
                if 'w:styleId="Normal"' not in x:  # pandoc needs a default paragraph style to resolve headings
                    x = x.replace("</w:styles>", '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style></w:styles>')
                data = x.encode("utf8")
            zout.writestr(item, data)
    return out


def _pandoc(src, fmt):
    if fmt == "docx":
        with tempfile.TemporaryDirectory() as tmp:
            r = subprocess.run(["pandoc", "-f", fmt, "-t", "html5", "--wrap=none", _fix_docx(src, tmp)],
                               check=True, capture_output=True, text=True)
            return r.stdout
    r = subprocess.run(["pandoc", "-f", fmt, "-t", "html5", "--wrap=none", os.path.join(ROOT, src)],
                       check=True, capture_output=True, text=True)
    return r.stdout


def _toc(h):
    items = re.findall(r'<h([12]) id="([^"]+)">(.*?)</h\1>', h, re.S)
    items = [(i, re.sub(r"<[^>]+>", "", t).strip()) for lvl, i, t in items if lvl == "1" or len(items) < 30]
    if len(items) < 4:
        return ""
    li = "".join(f'<li><a href="#{i}">{e(t)}</a></li>' for i, t in items)
    return f'<details class="toc"><summary>Contents ({len(items)} sections)</summary><ol>{li}</ol></details>'


def _clean(h):
    h = re.sub(r"<colgroup>.*?</colgroup>", "", h, flags=re.S)
    h = re.sub(r'<h1 id="table-of-contents">.*?</h1>', "", h, flags=re.S)
    h = h.replace("<table>", '<div class="tablewrap"><table>').replace("</table>", "</table></div>")
    return h


def build_docx(slug, title, src):
    h = _clean(_pandoc(src, "docx"))
    body = f'''<div class="hero" style="padding:28px 0 18px"><div class="wrap"><p class="kicker"><a href="../library.html" style="color:inherit">Library</a> / Study material</p>
<h1 style="font-size:clamp(26px,4vw,38px)">{e(title)}</h1>
<div class="btns"><a class="btn" href="{_raw(src)}">Download the .docx</a></div></div></div>
<section><div class="wrap">{_toc(h)}<article class="reading">{h}</article></div></section>'''
    _page(f"reading/{slug}.html", f"{title} | SAP Security, End to End", title, body, "#3b39c9",
          '<link rel="stylesheet" href="../viewer.css">')


def build_md(slug, title, src, banner):
    h = _clean(_pandoc(src, "gfm"))
    # the first <h1> duplicates the page title
    h = re.sub(r"<h1[^>]*>.*?</h1>", "", h, count=1, flags=re.S)
    ban = ""
    if banner:
        shutil.copy(os.path.join(ROOT, "writing/articles", banner), os.path.join(DOCS, "reading", banner))
        ban = f'<img class="banner" src="{banner}" alt="" width="1200" height="400">'
    body = f'''<div class="hero" style="padding:28px 0 18px"><div class="wrap"><p class="kicker"><a href="../library.html" style="color:inherit">Library</a> / Writing</p>
<h1 style="font-size:clamp(26px,4vw,38px)">{e(title)}</h1>
<div class="btns"><a class="btn" href="{_raw(src)}">Download the .md</a><a class="btn" href="{REPO}/blob/main/{src}">View on GitHub</a></div></div></div>
<section><div class="wrap">{ban}{_toc(h)}<article class="reading">{h}</article></div></section>'''
    _page(f"reading/{slug}.html", f"{title} | SAP Security, End to End", title, body, "#0a7c86",
          '<link rel="stylesheet" href="../viewer.css">')


# ---------------------------------------------------------------- index
def build_index(counts):
    import build_site as B

    def card(href, title, sub, color):
        return (f'<a class="lib-item" style="--c:{color}" href="{href}"><b>{e(title)}</b><span>{e(sub)}</span></a>')

    secs = []
    groups = {}
    for slug, title, blurb, color, pptx, grp in DECKS:
        groups.setdefault(grp, []).append(card(f"decks/{slug}.html", title, f"{blurb} {counts[slug]} slides.", color))
    for grp in ("Layer decks", "Overview", "Archive"):
        secs.append(f'<section><div class="wrap"><h2>{"Decks: " + grp.lower() if grp != "Layer decks" else "Decks: the four layers"}</h2><div class="lib-grid">{"".join(groups[grp])}</div></div></section>')
    secs.append('<section><div class="wrap"><h2>Study material</h2><div class="lib-grid">' +
                "".join(card(f"reading/{s}.html", t, "Opens in your browser. The .docx is linked on the page.", "#3b39c9") for s, t, _ in DOCX) +
                '</div></div></section>')
    wg = {}
    for slug, title, src, ban, grp in MD:
        wg.setdefault(grp, []).append(card(f"reading/{slug}.html", title, "Opens in your browser.", "#0a7c86"))
    for grp, items in wg.items():
        secs.append(f'<section><div class="wrap"><h2>Writing: {grp.lower()}</h2><div class="lib-grid">{"".join(items)}</div></div></section>')
    body = f'''<div class="hero"><div class="wrap"><p class="kicker">Library</p><h1>Everything, readable in the browser</h1>
<p class="lead">Every deck, study document and article is here as a web page. Nothing to download first. The original PowerPoint, PDF, Word and Markdown files are still in the repository and linked from each page.</p></div></div>
{"".join(secs)}'''
    B.page("library.html", "Library | SAP Security, End to End", "Decks, study material and writing as web pages.", body, "#3b39c9",
           extra_head='<link rel="stylesheet" href="viewer.css">')


SITE = "https://jkayodeabusi.github.io/sap-security-learning/"


def build_browse_md(counts):
    """BROWSE.md: one clickable list of every page. Generated, so it never drifts from the site."""
    L = [
        "# Read it in your browser", "",
        "Click a link and it opens as a web page. No download, no install. Original PowerPoint, PDF, Word and Markdown files are linked at the top of each page.", "",
        f"**Start here:** [{SITE}]({SITE})", "",
        "> If a link shows a GitHub 404, the site is not switched on yet. In the repo go to **Settings → Pages → Build and deployment → Deploy from a branch → `main` → `/docs` → Save**. Links work after about a minute.", "",
        "## The four layers", "",
        f"- [The map and the four layers]({SITE}index.html)",
        f"- [S/4HANA: seven jobs]({SITE}s4hana.html)",
        f"- [SAP HANA: Account → Role → Privilege → Object → Evidence]({SITE}hana.html)",
        f"- [SAP BTP: Tenant → Identity → Role → Connect → Evidence]({SITE}btp.html)",
        f"- [GRC and IAG: Rules → Analyze → Request → Emergency → Review]({SITE}grc-iag.html)",
        f"- [The data flow diagram with flows F1 to F19]({SITE}diagram.html)", "",
        "## Decks (slide viewer with speaker notes)", "",
    ]
    for slug, title, blurb, color, pptx, grp in DECKS:
        L.append(f"- [{title}]({SITE}decks/{slug}.html) · {counts[slug]} slides" + (" · archive" if grp == "Archive" else ""))
    L += ["", "## Study material", ""]
    for slug, title, src in DOCX:
        L.append(f"- [{title}]({SITE}reading/{slug}.html)")
    L += ["", "## Writing", ""]
    for slug, title, src, ban, grp in MD:
        L.append(f"- [{title}]({SITE}reading/{slug}.html)")
    L += ["", f"Everything on one page: [Library]({SITE}library.html)", "",
          "*Generated by `python3 src/site/build_site.py`. Do not edit by hand.*", ""]
    with open(os.path.join(ROOT, "BROWSE.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(L))


def build(argv):
    force = "--force" in argv
    for f in ("viewer.css", "viewer.js"):
        shutil.copy(os.path.join(HERE, f), os.path.join(DOCS, f))
    os.makedirs(os.path.join(DOCS, "decks"), exist_ok=True)
    os.makedirs(os.path.join(DOCS, "reading"), exist_ok=True)
    for old in glob.glob(os.path.join(DOCS, "decks", "*.html")) + glob.glob(os.path.join(DOCS, "reading", "*.html")):
        os.remove(old)
    counts = {}
    with tempfile.TemporaryDirectory() as tmp:
        for slug, title, blurb, color, pptx, _ in DECKS:
            counts[slug] = build_deck(slug, title, blurb, color, pptx, force, tmp)
    for slug, title, src in DOCX:
        build_docx(slug, title, src)
    for slug, title, src, ban, _ in MD:
        build_md(slug, title, src, ban)
    build_index(counts)
    build_browse_md(counts)
    print("library built:", counts)
