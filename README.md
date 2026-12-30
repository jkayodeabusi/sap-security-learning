# SAP Security, End to End

Learning notes on how security connects across **S/4HANA, SAP HANA, SAP BTP, and GRC / IAG governance**, with decks, a data flow diagram, article drafts, series scripts and a small website built from them.

**Author:** John Kayode-Abusi · Cybersecurity Engineering Practitioner | Security across AI, Cloud, Product, Platform, Infrastructure and ERP
LinkedIn: linkedin.com/in/johnkayode-abusi · YouTube: @SecureTechWithJKA

## Read it in your browser

**[Open the site](https://jkayodeabusi.github.io/sap-security-learning/)** or use **[BROWSE.md](BROWSE.md)**, a clickable list of every deck, study document, article and script as a web page. Each page links back to the original PowerPoint, PDF, Word or Markdown file.

## The model in one paragraph

S/4HANA sits above its embedded HANA database. BTP sits beside it, with its own SAP HANA Cloud. Identity (IAS signs in, IPS provisions) runs across S/4HANA and BTP. Governance (Access Control on-premise, IAG on BTP) spans all of it. HANA, BTP and GRC/IAG each use a five-stage pipeline: when something is wrong, name the stage that failed, then fix it there. S/4HANA uses seven jobs instead.

| Layer | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| HANA DB | Account | Role | Privilege | Object | Evidence |
| BTP | Tenant | Identity | Role | Connect | Evidence |
| GRC + IAG | Rules | Analyze | Request | Emergency | Review |

## What is here

| Folder | Contents |
|---|---|
| `docs/` | The website (GitHub Pages). Generated, do not edit by hand. |
| `decks/` | The four layer decks (PPTX and PDF), the fundamentals deck, and `archive/` for earlier editions. |
| `diagrams/` | The end-to-end data flow diagram (SVG and PNG), flows F1 to F19. |
| `cover/` | The article cover image. |
| `writing/` | `articles/` (four-part article drafts), `series-scripts/` (YouTube scripts and speaker notes). |
| `study-material/` | Module documents, study guide and the SU01 hands-on lab. |
| `src/` | Code that builds the decks, diagram, cover and site. |

## The website

Open `docs/index.html` locally, or publish it: **Settings → Pages → Deploy from a branch → `main` → `/docs`**.

Pages: map, S/4HANA, HANA, BTP, GRC + IAG, the diagram with its flow legend, and a Library of every deck (slide viewer with speaker notes), study document and article as a web page. The originals stay in `decks/`, `study-material/` and `writing/`.

## Rebuild

```bash
npm install
npm run build                      # HANA, BTP and S/4HANA decks → decks/ (make PDFs with soffice)
python3 src/diagrams/dfd.py        # diagram SVG → diagrams/
python3 src/diagrams/render_png.py # diagram PNG (needs Playwright + Chromium)
python3 src/cover/cover.py my_photo.png   # cover (you supply the photo)
python3 src/site/build_site.py     # website + library → docs/ and BROWSE.md (needs pandoc, pdftoppm; soffice for decks with no PDF)
python3 src/site/build_site.py --force   # also re-render every slide image
```

Site text lives in `src/site/content.py`; styles in `src/site/style.css`.
PDFs are made from the PPTX with LibreOffice: `soffice --headless --convert-to pdf <file>.pptx`.

## Conventions

- A dagger (†) marks a claim that was not fully confirmed. Confirm it in your own tenant before presenting it as fact.
- Menu paths, transaction codes and tool names change between releases and editions.
- Code-style text uses Courier New so it renders the same in every viewer.

## Publishing the site

The real site lives in `docs/`. GitHub Pages can serve either the repo root or `/docs`:

- **Preferred:** Settings → Pages → Deploy from a branch → `main` → `/docs`.
- **Either way works.** `python3 src/site/build_site.py` also writes small redirect pages at the repo root (`src/site/root_stubs.py`), so URLs such as `/decks/s4hana-security.html` reach the real page even when Pages serves the root.

## Known gaps

- The **GRC/IAG** deck builder was lost, so that deck has no full source here. The PPTX is the source of truth. Its landscape-note slide (slide 4) is added by `src/decks/add_grc_note.py`.
- The portrait photo used on the cover is not committed. The finished cover image is.

## Not in this repository, on purpose

Screenshots from shared SAP training systems, SAP's own training PDFs and certification decks, and raw working files. These are not mine to redistribute.

## Rights

© John Kayode-Abusi. All rights reserved. No license is granted yet. Choose one (for example CC BY-NC-SA 4.0 for the written material and MIT for the code) before inviting reuse.

These are my learning notes, not SAP documentation. SAP, S/4HANA, SAP HANA and SAP BTP are trademarks of SAP SE.
