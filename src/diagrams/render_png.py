"""Render the DFD SVG to PNG at 2x with Playwright (python -m pip install playwright; playwright install chromium)."""
import os, sys
from playwright.sync_api import sync_playwright
here = os.path.dirname(os.path.abspath(__file__))
svg = os.path.abspath(os.path.join(here, "..", "..", "diagrams", "SAP_End_to_End_Security_DFD.svg"))
png = svg.replace(".svg", ".png")
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 2000, "height": 1660}, device_scale_factor=2)
    pg.goto("file://" + svg)
    pg.screenshot(path=png)
    b.close()
print(png)
