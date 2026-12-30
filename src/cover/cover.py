"""Usage: python3 src/cover/cover.py [path/to/portrait.png]. Without a photo a monogram placeholder is drawn."""
import sys, base64, mimetypes, subprocess, os
photo = sys.argv[1] if len(sys.argv) > 1 else None
OUT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "cover"))
INK, MUTED = "14202B", "3F4B57"
C = dict(s4="3B39C9", hana="0A7C86", btp="C2410C", grc="15803D", ids="B4236B")
SERIF = "Georgia, 'Liberation Serif', 'DejaVu Serif', serif"
SANS = "Calibri, Carlito, Arial, sans-serif"
MONO = "Consolas, 'DejaVu Sans Mono', monospace"
o = []
a = o.append
def t(x, y, s, size=14, w="normal", col=INK, anchor="start", fam=SANS, sp=None, st=None):
    e = (f' letter-spacing="{sp}"' if sp else "") + (f' font-style="{st}"' if st else "")
    a(f'<text x="{x}" y="{y}" font-family="{fam}" font-size="{size}" font-weight="{w}" fill="#{col}" text-anchor="{anchor}"{e}>{s}</text>')
W, H = 1200, 627
a(f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 {W} {H}" width="{W}" height="{H}">')
a('<defs><linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">'
  + "".join(f'<stop offset="{i/4}" stop-color="#{c}"/>' for i, c in enumerate([C["s4"], C["hana"], C["grc"], C["btp"], C["ids"]]))
  + '</linearGradient>'
  + '<marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#14202B"/></marker></defs>')
a(f'<rect width="{W}" height="{H}" fill="#F7F9FC"/>')
for i, c in enumerate([C["s4"], C["hana"], C["btp"], C["grc"], C["ids"]]):
    a(f'<rect x="{i*240}" y="0" width="240" height="9" fill="#{c}"/>')
# left column
t(60, 92, "SAP SECURITY  ·  END TO END", 15, "bold", C["s4"], sp=3.5)
for i, line in enumerate(["Connecting SAP Security", "Across BTP, S/4HANA, HANA,", "GRC and IAG"]):
    t(60, 152 + i * 56, line, 43, "bold", INK, fam=SERIF)
t(60, 336, "How I am learning it, one data flow diagram at a time", 21, "normal", MUTED, st="italic")
# layer pills
px = 60
for lab, c, w in [("S/4HANA", C["s4"], 104), ("HANA DB", C["hana"], 104), ("BTP", C["btp"], 66), ("GRC", C["grc"], 70), ("IAG", C["grc"], 66), ("IAS · IPS", C["ids"], 96)]:
    a(f'<rect x="{px}" y="372" width="{w}" height="30" rx="15" fill="#{c}"/>')
    t(px + w / 2, 392, lab, 13.5, "bold", "FFFFFF", "middle")
    px += w + 10
# footer block
a(f'<rect x="60" y="500" width="64" height="4" fill="#{C["btp"]}"/>')
t(60, 536, "John Kayode-Abusi", 22, "bold", INK, fam=SERIF)
t(60, 562, "Cybersecurity Engineering Practitioner", 14.5, "bold", MUTED)
t(60, 582, "Security across AI, Cloud, Product, Platform, Infrastructure and ERP", 13.5, "normal", MUTED)
t(60, 604, "linkedin.com/in/johnkayode-abusi   ·   YouTube @SecureTechWithJKA", 12.5, "normal", "5B6772")
# right: the four layers, as in the DFD
a(f'<rect x="735" y="48" width="410" height="318" rx="8" fill="#E4F4E9" fill-opacity="0.7" stroke="#{C["grc"]}" stroke-width="2.5" stroke-dasharray="9 6"/>')
t(755, 76, "GRC  +  IAG  GOVERNANCE", 12.5, "bold", C["grc"], sp=2)
def tile(x, y, w, h, c, name, sub):
    a(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="6" fill="#{c}"/>')
    t(x + w / 2, y + 38, name, 21, "bold", "FFFFFF", "middle", SERIF)
    t(x + w / 2, y + 62, sub, 12, "normal", "FFFFFF", "middle")
tile(760, 98, 160, 82, C["s4"], "S/4HANA", "ABAP  ·  Fiori")
tile(960, 98, 160, 82, C["btp"], "SAP BTP", "CF  ·  Kyma  ·  ABAP")
tile(760, 262, 160, 82, C["hana"], "HANA DB", "embedded database")
tile(960, 262, 160, 82, C["hana"], "HANA Cloud", "own DB, own admin")
a(f'<line x1="840" y1="180" x2="840" y2="262" stroke="#{INK}" stroke-width="2.5" marker-end="url(#ah)"/>')
a(f'<line x1="1040" y1="180" x2="1040" y2="262" stroke="#{INK}" stroke-width="2.5" marker-end="url(#ah)"/>')
a(f'<line x1="924" y1="139" x2="956" y2="139" stroke="#{INK}" stroke-width="2.5" marker-start="url(#ah)" marker-end="url(#ah)"/>')
a(f'<rect x="760" y="203" width="360" height="34" rx="6" fill="#{C["ids"]}"/>')
t(940, 226, "SAP Cloud Identity Services   ·   IAS  +  IPS", 13.5, "bold", "FFFFFF", "middle")
# portrait
PX, PY, PW, PH, RT, RB = 809, 388, 262, 204, 74, 10
def arch(x, y, w, h):
    return (f"M{x},{y+h-RB} A{RB},{RB} 0 0 0 {x+RB},{y+h} L{x+w-RB},{y+h} A{RB},{RB} 0 0 0 {x+w},{y+h-RB} "
            f"L{x+w},{y+RT} A{RT},{RT} 0 0 0 {x+w-RT},{y} L{x+RT},{y} A{RT},{RT} 0 0 0 {x},{y+RT} Z")
a(f'<clipPath id="clip"><path d="{arch(PX, PY, PW, PH)}"/></clipPath>')
a(f'<path d="{arch(PX, PY, PW, PH)}" fill="none" stroke="url(#ring)" stroke-width="12"/>')
if photo:
    mime = mimetypes.guess_type(photo)[0] or "image/png"
    b64 = base64.b64encode(open(photo, "rb").read()).decode()
    a(f'<image href="data:{mime};base64,{b64}" x="{PX}" y="{PY}" width="{PW}" height="{PH}" preserveAspectRatio="xMidYMid slice" clip-path="url(#clip)"/>')
else:
    a(f'<path d="{arch(PX, PY, PW, PH)}" fill="#ECECFB"/>')
    t(PX + PW/2, PY + PH/2 + 14, "JK", 44, "bold", C["s4"], "middle", SERIF)
a('</svg>')
svg = os.path.join(OUT, "SAP_Security_Article_Cover.svg")
open(svg, "w").write("\n".join(o))
png = os.path.join(OUT, "SAP_Security_Article_Cover.png")
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": W, "height": H}, device_scale_factor=2)
    pg.goto("file://" + svg); pg.screenshot(path=png); b.close()
print(png)
