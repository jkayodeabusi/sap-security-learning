import math
import os
from xml.sax.saxutils import escape as esc

W, H = 2000, 1660
OY = 100  # group offset
INK, MUTED, FAINT, RULE, BG = "14202B", "3F4B57", "7A8794", "D5DCE2", "F4F6F9"
ID, AP, SQL, GOV, AUD, BYP = "3B39C9", "0A7C86", "C2410C", "B4236B", "15803D", "B91C1C"
TINT = {ID: "ECECFB", AP: "E3F3F4", SQL: "FDEEE5", GOV: "FBE7F1", AUD: "E4F4E9"}
BTPC = "15803D"
out = []
add = out.append
r = 62

def circ(cx, cy, side, d):
    k = math.sqrt(r * r - d * d)
    if side == "top": return (cx + d, cy - k)
    if side == "bottom": return (cx + d, cy + k)
    if side == "left": return (cx - k, cy + d)
    if side == "right": return (cx + k, cy + d)

def pts(p): return " ".join(f"{x:.1f},{y:.1f}" for x, y in p)

markers = set()
def marker(color):
    if color in markers: return
    markers.add(color)
    add(f'<marker id="m{color}" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0,1 L11,6 L0,11 z" fill="#{color}"/></marker>')

def text(x, y, s, size=14, weight="normal", color=INK, anchor="middle", family="Calibri, Carlito, Arial, sans-serif", spacing=None, style=None):
    extra = (f' letter-spacing="{spacing}"' if spacing else "") + (f' font-style="{style}"' if style else "")
    add(f'<text x="{x:.1f}" y="{y:.1f}" font-family="{family}" font-size="{size}" font-weight="{weight}" fill="#{color}" text-anchor="{anchor}"{extra}>{esc(s)}</text>')

def zone(x, y, w, h, color, label, lx=None):
    add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="6" fill="#{TINT.get(color, "F4F6F9")}" fill-opacity="0.55" stroke="#{color}" stroke-width="2.5" stroke-dasharray="10 6"/>')
    text((x + 16) if lx is None else lx, y + 26, label, 15, "bold", color, "start", spacing=1.5)

def proc(cx, cy, num, lines, color, caption=None):
    add(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#FFFFFF" stroke="#{color}" stroke-width="3.5"/>')
    text(cx, cy - 22, num, 12.5, "bold", color)
    n = len(lines)
    for i, l in enumerate(lines):
        text(cx, cy - 4 + i * 16.5, l, 14, "bold", INK)
    if caption:
        for i, c in enumerate(caption):
            text(cx, cy + r + 19 + i * 15, c, 12.5, "normal", MUTED)

def store(x, y, w, h, sid, lines, color):
    add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#FFFFFF"/>')
    add(f'<line x1="{x}" y1="{y}" x2="{x + w}" y2="{y}" stroke="#{color}" stroke-width="3"/>')
    add(f'<line x1="{x}" y1="{y + h}" x2="{x + w}" y2="{y + h}" stroke="#{color}" stroke-width="3"/>')
    add(f'<line x1="{x}" y1="{y}" x2="{x}" y2="{y + h}" stroke="#{color}" stroke-width="3"/>')
    add(f'<rect x="{x}" y="{y}" width="46" height="{h}" fill="#{color}"/>')
    text(x + 23, y + h / 2 + 5, sid, 14, "bold", "FFFFFF")
    m = len(lines)
    for i, l in enumerate(lines):
        text(x + 46 + (w - 46) / 2, y + h / 2 + 5 - (m - 1) * 8.5 + i * 17, l, 13.5, "normal", INK)

def ext(x, y, w, h, lines, color=INK, fill=BG):
    add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#{fill}" stroke="#{color}" stroke-width="2.5"/>')
    m = len(lines)
    for i, l in enumerate(lines):
        text(x + w / 2, y + h / 2 + 5 - (m - 1) * 9 + i * 18, l, 14, "bold", color)

badges = []
def flow(path, color, num=None, bx=None, by=None, dashed=False, both=False, width=3, label=None, lx=None, ly=None, lanchor="middle"):
    marker(color)
    dash = ' stroke-dasharray="9 6"' if dashed else ""
    ms = f' marker-start="url(#m{color})"' if both else ""
    add(f'<polyline points="{pts(path)}" fill="none" stroke="#{color}" stroke-width="{width}"{dash}{ms} marker-end="url(#m{color})"/>')
    if num:
        badges.append((num, bx, by, color))
    if label:
        text(lx, ly, label, 12.5, "bold", color, lanchor)

def draw_badges():
    for num, x, y, color in badges:
        w = 14 + 8.2 * len(num)
        add(f'<rect x="{x - w / 2:.1f}" y="{y - 11}" width="{w:.1f}" height="22" rx="11" fill="#{color}" stroke="#FFFFFF" stroke-width="2"/>')
        text(x, y + 4.5, num, 12.5, "bold", "FFFFFF")

# ------------------------------------------------------------------
add(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">')
add('<defs>')
for c in (ID, AP, SQL, GOV, AUD, BYP, "8A97A3"): marker(c)
add('</defs>')
add(f'<rect width="{W}" height="{H}" fill="#FFFFFF"/>')
for i, c in enumerate((ID, AP, SQL, BTPC, GOV)):
    add(f'<rect x="{i * 400}" y="0" width="400" height="12" fill="#{c}"/>')
text(40, 58, "End-to-end SAP security: Data Flow Diagram (Level 1)", 32, "bold", INK, "start", "Georgia, 'DejaVu Serif', serif")
text(40, 86, "S/4HANA sits above HANA. BTP sits beside it with its own HANA Cloud. Identity runs across both. Governance reviews all of it.", 16, "normal", MUTED, "start")

# notation key (top right)
kx = 1290
add(f'<circle cx="{kx + 14}" cy="44" r="11" fill="#fff" stroke="#{INK}" stroke-width="2.5"/>')
text(kx + 32, 49, "Process", 13, "normal", MUTED, "start")
add(f'<line x1="{kx + 100}" y1="33" x2="{kx + 128}" y2="33" stroke="#{INK}" stroke-width="2.5"/><line x1="{kx + 100}" y1="55" x2="{kx + 128}" y2="55" stroke="#{INK}" stroke-width="2.5"/>')
text(kx + 136, 49, "Data store", 13, "normal", MUTED, "start")
add(f'<rect x="{kx + 222}" y="33" width="28" height="22" fill="#{BG}" stroke="#{INK}" stroke-width="2.5"/>')
text(kx + 258, 49, "External entity", 13, "normal", MUTED, "start")
add(f'<rect x="{kx + 372}" y="33" width="30" height="22" fill="none" stroke="#{INK}" stroke-width="2" stroke-dasharray="6 4"/>')
text(kx + 410, 49, "Trust boundary", 13, "normal", MUTED, "start")
add(f'<line x1="{kx + 530}" y1="44" x2="{kx + 566}" y2="44" stroke="#{INK}" stroke-width="3" marker-end="url(#m{INK})"/>')
marker(INK)
text(kx + 574, 49, "Data flow", 13, "normal", MUTED, "start")
text(kx + 0, 76, "† = not fully confirmed. Red dashed = bypass path. Magenta dashed = gap.", 12.5, "normal", FAINT, "start", style="italic")

add(f'<g transform="translate(0,{OY})">')
# ---- zones
zone(290, 30, 1410, 190, ID, "IDENTITY LAYER · SAP CLOUD IDENTITY SERVICES")
zone(290, 290, 640, 310, AP, "S/4HANA · ECC · PRIVATE · PUBLIC", 552)
zone(1060, 290, 640, 310, BTPC, "SAP BTP · CF · KYMA · ABAP ENV.", 1342)
zone(290, 670, 640, 260, SQL, "SAP HANA DB · UNDER S/4HANA", 552)
zone(1060, 670, 640, 260, SQL, "SAP HANA CLOUD · UNDER BTP", 1342)
zone(290, 990, 1410, 200, GOV, "GOVERNANCE LAYER · GRC ACCESS CONTROL · SAP IAG")

P1, P2, P3, P4, P5, P6, P7, P8 = (480, 120), (1270, 120), (480, 455), (1270, 455), (480, 790), (1270, 790), (480, 1095), (860, 1095)

# ---- external entities
ext(40, 85, 190, 70, ["Corporate IdP", "(optional)"], ID)
ext(40, 420, 190, 70, ["Business user"], INK)
ext(40, 755, 190, 70, ["Person with a", "direct DB account"], BYP, "FDECEC")
ext(40, 1060, 190, 70, ["Access owner /", "security admin"], GOV)
ext(1760, 755, 200, 70, ["Auditor / SIEM"], AUD)

# ---- internal store links (gray, bidirectional)
G = "8A97A3"
flow([(circ(*P1, "right", 0)), (720, 120)], G, both=True, width=2.5)
flow([(960, 120), circ(*P2, "left", 0)], G, both=True, width=2.5)
flow([circ(*P3, "right", 25), (670, 500)], G, both=True, width=2.5)
flow([circ(*P4, "right", 25), (1440, 500)], G, both=True, width=2.5)
flow([circ(*P5, "right", 0), (670, 790)], G, both=True, width=2.5)
flow([circ(*P6, "right", 0), (1440, 790)], G, both=True, width=2.5)
flow([circ(*P7, "right", 0), (798, 1095)], G, width=2.5)
flow([circ(*P8, "right", 20), (1060, 1115)], G, both=True, width=2.5)

# ---- identity flows
flow([(230, 437), (262, 437), (262, 150), circ(*P1, "left", 30)], ID, "F1", 262, 300)
flow([(230, 105), circ(*P1, "left", -15)], ID, "F2", 322, 105)
flow([(442, 169), (442, 406)], ID, "F3", 442, 330)
flow([circ(*P1, "bottom", 40), (520, 248), (1252, 248), circ(*P4, "top", -18)], ID, "F4", 900, 248)
flow([circ(*P2, "bottom", -40), (1230, 268), (510, 268), circ(*P3, "top", 30)], ID, "F10", 780, 268)
flow([circ(*P2, "bottom", 40), circ(*P4, "top", 40)], ID, "F11", 1310, 300)

# ---- request flows
flow([(230, 455), (418, 455)], AP, "F5", 330, 455)
flow([(230, 475), (246, 475), (246, 640), (1240, 640), circ(*P4, "bottom", -30)], AP, "F6", 760, 640)
flow([circ(*P4, "left", -35), circ(*P3, "right", -35)], AP, "F7", 800, 420, label="API call (OData / REST)", lx=800, ly=406)

# ---- SQL flows
flow([circ(*P3, "bottom", 0), circ(*P5, "top", 0)], SQL, "F8", 480, 580)
flow([circ(*P4, "bottom", 30), circ(*P6, "top", 30)], SQL, "F9", 1300, 590)
flow([(230, 790), (418, 790)], BYP, "F12", 324, 790, dashed=True, width=3.5)

# ---- audit flows
flow([(790, 830), (790, 960), (1730, 960), (1730, 795), (1760, 795)], AUD, "F17", 1100, 960)
flow([(1670, 770), (1760, 770)], AUD, "F18", 1715, 770)

# ---- governance bus
marker(GOV)
add(f'<polyline points="{pts([circ(*P8, "right", -20), (995, 1075), (995, 340)])}" fill="none" stroke="#{GOV}" stroke-width="4"/>')
add(f'<line x1="995" y1="740" x2="995" y2="740" stroke="#{GOV}"/>')
flow([(995, 340), (932, 340)], GOV, "F13", 964, 340, width=3.5)
flow([(995, 340), (1058, 340)], GOV, "F14 †", 1030, 340, width=3.5)
flow([(995, 740), (932, 740)], GOV, "F15 †", 964, 740, dashed=True, width=3.5)
flow([(995, 740), (1058, 740)], GOV, "F16 †", 1030, 740, dashed=True, width=3.5)
flow([(230, 1095), (418, 1095)], GOV, "F19", 324, 1095)

# ---- processes
proc(*P1, "1.0", ["Authenticate", "+ issue token"], ID, ["IAS"])
proc(*P2, "2.0", ["Provision", "identities"], ID, ["IPS"])
proc(*P3, "3.0", ["Authorize", "in ABAP"], AP, None)
proc(*P4, "4.0", ["Authorize", "in the app"], BTPC, None)
text(560, 568, "3.0 checks PFCG roles (ECC, Private)", 12.5, "normal", MUTED, "start")
text(560, 585, "or business roles (Public)", 12.5, "normal", MUTED, "start")
text(1335, 568, "4.0 checks XSUAA scopes + role collections", 12.5, "normal", MUTED, "start")
text(1335, 585, "(ABAP environment: business roles)", 12.5, "normal", MUTED, "start")
proc(*P5, "5.0", ["Enforce DB", "access"], SQL, ["roles, privileges,", "analytic privileges"])
proc(*P6, "6.0", ["Enforce DB", "access"], SQL, ["HDI roles, privileges"])
proc(*P7, "7.0", ["Analyze", "access risk"], GOV, ["SoD rules"])
proc(*P8, "8.0", ["Requests,", "reviews"], GOV, ["emergency access"])

# ---- stores
store(720, 85, 240, 70, "D1", ["Identity directory", "(users, groups)"], ID)
store(670, 470, 240, 70, "D2", ["User master + roles", "(SU01, PFCG tables)"], AP)
store(1440, 470, 230, 70, "D3", ["Role collections", "+ app config"], BTPC)
store(670, 750, 240, 80, "D4", ["Business data, catalog,", "audit log"], SQL)
store(1440, 750, 230, 80, "D5", ["App data, catalog,", "audit log"], SQL)
store(1060, 1060, 240, 70, "D6", ["Rule set, requests,", "review evidence"], GOV)

# gap note
add(f'<rect x="1370" y="1030" width="310" height="130" fill="#FFF1C2" stroke="#E0A800" stroke-width="2"/>')
for i, l in enumerate(["Gap to close †", "HANA database users and", "BTP-only roles are not reviewed", "natively. Export them and put", "them into the review cycle."]):
    text(1385, 1056 + i * 21, l, 13.5, "bold" if i == 0 else "normal", "7A4B00" if i == 0 else INK, "start")

draw_badges()
add('</g>')

# ---- legend
LY = OY + 1190 + 60
text(40, LY, "READ THE FLOWS", 15, "bold", INK, "start", spacing=2)
legend = [
    (ID, "F1", ["User signs in (SSO) to Identity Authentication", "Service (IAS)"]),
    (ID, "F2", ["IAS federates to the corporate IdP, if you use one"]),
    (ID, "F3", ["IAS to S/4HANA: SAML or OIDC assertion for Fiori", "and GUI single sign-on"]),
    (ID, "F4", ["IAS to BTP: OIDC token (JWT) for the app and XSUAA"]),
    (AP, "F5", ["User to S/4HANA: Fiori request, checked by PFCG", "or business roles"]),
    (AP, "F6", ["User to BTP app: request plus JWT, checked by", "XSUAA scopes"]),
    (AP, "F7", ["BTP app to S/4HANA API: Destination + Cloud", "Connector (Public: communication arrangement)"]),
    (SQL, "F8", ["ABAP server to HANA: SQL as one technical DB user", "(typically SAPHANADB)"]),
    (SQL, "F9", ["BTP app to HANA Cloud: SQL as an HDI runtime user", "(JWT identity propagation optional †)"]),
    (ID, "F10", ["Identity Provisioning (IPS) provisions identities", "to the S/4HANA user master"]),
    (ID, "F11", ["IPS provisions identities and role collection", "assignments to BTP"]),
    (BYP, "F12", ["Direct SQL by a DB account: skips PFCG and CDS", "access controls. Review and audit it."]),
    (GOV, "F13", ["GRC Access Control or IAG to S/4HANA: users,", "roles and SoD analysis via connector"]),
    (GOV, "F14 †", ["SAP IAG to BTP: extracts BTP application roles and", "users for SoD. Role collections to confirm"]),
    (GOV, "F15 †", ["GRC to HANA DB users: no native coverage found.", "A gap, so handle it by export and review"]),
    (GOV, "F16 †", ["GRC to HANA Cloud DB users: same gap as F15"]),
    (AUD, "F17", ["HANA audit trail to SIEM or auditor", "(only if an audit policy is enabled)"]),
    (AUD, "F18", ["HANA Cloud audit trail to SIEM or auditor"]),
    (GOV, "F19", ["Access owner to GRC: requests, approvals and", "periodic reviews"]),
]
cols = 4
per = 5
colw = 480
for i, (c, n, lines) in enumerate(legend):
    col, row = i // per, i % per
    x = 40 + col * colw
    y = LY + 34 + row * 46
    w = 14 + 8.2 * len(n)
    add(f'<rect x="{x}" y="{y - 14}" width="{w:.1f}" height="22" rx="11" fill="#{c}"/>')
    text(x + w / 2, y + 1.5, n, 12.5, "bold", "FFFFFF")
    for j, l in enumerate(lines):
        text(x + 62, y + j * 17, l, 13.5, "normal", INK, "start")
text(40, H - 30, "John Kayode-Abusi · Cybersecurity Engineering Practitioner | Security across AI, Cloud, Product, Platform, Infrastructure and ERP   ·   linkedin.com/in/johnkayode-abusi   ·   YouTube: @SecureTechWithJKA", 13, "normal", FAINT, "start")
add('</svg>')
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "diagrams", "SAP_End_to_End_Security_DFD.svg"), "w").write("\n".join(out))
print("svg ok")
