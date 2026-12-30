#!/usr/bin/env python3
"""Insert the landscape-note slide into the GRC/IAG deck (after 'Two products, one job') and renumber footers.
    node src/decks/build_grc_note.js /tmp/grc_note.pptx
    python3 src/decks/add_grc_note.py decks/SAP_GRC_IAG_Security_End_to_End.pptx /tmp/grc_note.pptx
Safe to re-run: it does nothing if the note slide is already present."""
import copy, sys
from pptx import Presentation
from pptx.util import Emu

dst_path, src_path = sys.argv[1], sys.argv[2]
dst, src = Presentation(dst_path), Presentation(src_path)
HEAD = "Landscape note"
if any(HEAD in (sh.text_frame.text if sh.has_text_frame else "") for s in dst.slides for sh in s.shapes):
    print("note already present"); sys.exit(0)

after = next(i for i, s in enumerate(dst.slides) if any(sh.has_text_frame and sh.text_frame.text.startswith("Two products, one job") for sh in s.shapes))
pos = after + 1            # zero-based index of the new slide
new_no = pos + 1           # displayed number

def num_box(slide):
    for sh in slide.shapes:
        if sh.has_text_frame and sh.text_frame.text.strip().isdigit() and Emu(sh.top).inches > 7 and Emu(sh.left).inches > 12:
            return sh

# renumber later slides first
for i, s in enumerate(dst.slides):
    if i >= pos:
        b = num_box(s)
        if b is not None:
            b.text_frame.paragraphs[0].runs[0].text = str(i + 2)

# the roadmap slide quotes slide ranges; everything from the old slide 4 onward moved by one
RANGES = {"Slides 3–9": "Slides 3–10", "Slides 10–12": "Slides 11–13", "Slide 13": "Slide 14", "Slides 14–18": "Slides 15–19"}
for sh in dst.slides[1].shapes:
    if sh.has_text_frame:
        for para in sh.text_frame.paragraphs:
            for r in para.runs:
                if r.text in RANGES:
                    r.text = RANGES[r.text]

layout = dst.slides[after].slide_layout
ns = dst.slides.add_slide(layout)
for ph in list(ns.placeholders):
    ph._element.getparent().remove(ph._element)
s0 = src.slides[0]
for el in s0.shapes._spTree:
    if el.tag.endswith("}sp") or el.tag.endswith("}graphicFrame") or el.tag.endswith("}pic") or el.tag.endswith("}cxnSp"):
        ns.shapes._spTree.append(copy.deepcopy(el))
# background
bg = s0._element.cSld.find("{http://schemas.openxmlformats.org/presentationml/2006/main}bg")
if bg is not None:
    ns._element.cSld.insert(0, copy.deepcopy(bg))
ns.notes_slide.notes_text_frame.text = s0.notes_slide.notes_text_frame.text
b = num_box(ns); b.text_frame.paragraphs[0].runs[0].text = str(new_no)

# move to position
lst = dst.slides._sldIdLst
ids = list(lst)
el = ids[-1]
lst.remove(el)
lst.insert(pos, el)
dst.save(dst_path)
print("inserted note as slide", new_no, "of", len(dst.slides))
