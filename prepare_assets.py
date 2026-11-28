import json, os, pymupdf

BASE = "/home/nizer/.gemini/antigravity/scratch/guia-ifc-2027"
GAME = f"{BASE}/ifc-game"
os.makedirs(f"{GAME}/data", exist_ok=True)
os.makedirs(f"{GAME}/img", exist_ok=True)

GABARITOS = {
    "2012": {
        "1":"ANULADA","2":"ANULADA","3":"A","4":"ANULADA","5":"B","6":"D","7":"B","8":"D","9":"B","10":"E",
        "11":"A","12":"C","13":"ANULADA","14":"B","15":"B","16":"B","17":"E","18":"A","19":"B","20":"A",
        "21":"E","22":"ANULADA","23":"E","24":"D","25":"B","26":"E","27":"B","28":"B","29":"B","30":"E",
        "31":"B","32":"E","33":"C","34":"C","35":"C","36":"B","37":"D","38":"D","39":"A","40":"B",
        "41":"E","42":"E","43":"C","44":"B","45":"D","46":"A","47":"A","48":"D","49":"B","50":"B"
    },
    "2013": {
        "1":"C","2":"E","3":"B","4":"C","5":"D","6":"D","7":"A","8":"E","9":"C","10":"B",
        "11":"D","12":"A","13":"E","14":"B","15":"C","16":"D","17":"C","18":"E","19":"D","20":"E",
        "21":"C","22":"B","23":"E","24":"A","25":"D","26":"B","27":"D","28":"C","29":"A","30":"B",
        "31":"E","32":"C","33":"A","34":"E","35":"C","36":"D","37":"A","38":"C","39":"B","40":"D",
        "41":"C","42":"B","43":"E","44":"D","45":"C","46":"B","47":"A","48":"D","49":"B","50":"E"
    },
    "2015": {
        "1":"B","2":"E","3":"C","4":"A","5":"D","6":"A","7":"E","8":"C","9":"B","10":"C",
        "11":"A","12":"D","13":"E","14":"B","15":"D","16":"A","17":"E","18":"A","19":"B","20":"D",
        "21":"C","22":"A","23":"E","24":"B","25":"A","26":"E","27":"D","28":"A","29":"C","30":"A"
    },
    "2016": {
        "1":"A","2":"C","3":"B","4":"E","5":"D","6":"D","7":"E","8":"A","9":"B","10":"C",
        "11":"D","12":"A","13":"D","14":"B","15":"E","16":"E","17":"B","18":"D","19":"A","20":"C",
        "21":"A","22":"B","23":"C","24":"C","25":"D","26":"ANULADA","27":"E","28":"E","29":"D","30":"B"
    },
    "2017": {
        "1":"E","2":"B","3":"A","4":"E","5":"D","6":"C","7":"C","8":"A","9":"D","10":"ANULADA",
        "11":"B","12":"ANULADA","13":"ANULADA","14":"B","15":"ANULADA","16":"B","17":"A","18":"A","19":"D","20":"A",
        "21":"B","22":"C","23":"D","24":"B","25":"C","26":"E","27":"E","28":"D","29":"C","30":"E"
    },
    "2018": {
        "1":"D","2":"B","3":"A","4":"D","5":"C","6":"A","7":"E","8":"E","9":"B","10":"D",
        "11":"B","12":"A","13":"A","14":"E","15":"D","16":"C","17":"D","18":"E","19":"C","20":"A",
        "21":"B","22":"D","23":"C","24":"B","25":"C","26":"E","27":"D","28":"A","29":"D","30":"E"
    },
    "2019": {
        "1":"B","2":"A","3":"D","4":"E","5":"B","6":"C","7":"D","8":"E","9":"C","10":"D",
        "11":"D","12":"ANULADA","13":"C","14":"A","15":"E","16":"A","17":"ANULADA","18":"C","19":"C","20":"ANULADA",
        "21":"D","22":"B","23":"D","24":"C","25":"A","26":"A","27":"B","28":"D","29":"E","30":"C"
    },
    "2020": {
        "1":"D","2":"D","3":"B","4":"D","5":"E","6":"A","7":"C","8":"D","9":"B","10":"E",
        "11":"E","12":"A","13":"E","14":"B","15":"A","16":"E","17":"B","18":"E","19":"D","20":"A",
        "21":"D","22":"D","23":"B","24":"D","25":"D","26":"ANULADA","27":"A","28":"C","29":"C","30":"E"
    },
    "2023": {
        "1":"E","2":"A","3":"C","4":"E","5":"B","6":"A","7":"E","8":"D","9":"B","10":"B",
        "11":"C","12":"D","13":"A","14":"E","15":"A","16":"D","17":"E","18":"A","19":"E","20":"E",
        "21":"C","22":"D","23":"B","24":"A","25":"D","26":"D","27":"D","28":"A","29":"A","30":"E"
    },
    "2024": {
        "1":"E","2":"A","3":"D","4":"B","5":"D","6":"E","7":"E","8":"B","9":"A","10":"ANULADA",
        "11":"D","12":"B","13":"B","14":"E","15":"D","16":"E","17":"B","18":"E","19":"B","20":"C",
        "21":"A","22":"A","23":"B","24":"E","25":"A","26":"ANULADA","27":"D","28":"D","29":"C","30":"C"
    },
    "2025": {
        "1":"C","2":"A","3":"A","4":"E","5":"D","6":"E","7":"C","8":"D","9":"D","10":"E",
        "11":"A","12":"E","13":"C","14":"B","15":"A","16":"E","17":"C","18":"D","19":"B","20":"C",
        "21":"A","22":"B","23":"C","24":"E","25":"C","26":"B","27":"D","28":"B"
    }
}

with open(f"{GAME}/gabaritos.json", "w", encoding="utf-8") as f:
    json.dump(GABARITOS, f, indent=2)

total_q = sum(len(v) for v in GABARITOS.values())
total_an = sum(1 for v in GABARITOS.values() for g in v.values() if g == "ANULADA")
print(f"Saved gabaritos.json: {len(GABARITOS)} exams, {total_q} total questions ({total_an} anuladas, {total_q - total_an} válidas)")

# Extract non-header embedded images from each exam PDF into img/<year>/
img_index = {}
for yr in sorted(GABARITOS.keys()):
    doc = pymupdf.open(f"{BASE}/provas/prova-{yr}.pdf")
    yr_dir = f"{GAME}/img/{yr}"
    os.makedirs(yr_dir, exist_ok=True)
    # Count how many pages each image xref appears on (headers/logos repeat on many pages)
    xref_pages = {}
    for pno in range(len(doc)):
        for info in doc[pno].get_images(full=True):
            xref = info[0]
            xref_pages.setdefault(xref, set()).add(pno + 1)
    saved = []
    for pno in range(len(doc)):
        page = doc[pno]
        imgs = page.get_images(full=True)
        idx = 0
        for info in imgs:
            xref = info[0]
            if len(xref_pages[xref]) >= 4:
                continue  # skip repeating header/footer logos
            w, h = info[2], info[3]
            if w < 120 or h < 70:
                continue  # skip tiny icons/decorative bars
            try:
                base_img = doc.extract_image(xref)
                ext = base_img["ext"]
                if ext not in ("png", "jpg", "jpeg"):
                    pix = pymupdf.Pixmap(doc, xref)
                    if pix.n - pix.alpha > 3:
                        pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
                    fname = f"p{pno+1:02d}_{idx}.png"
                    pix.save(f"{yr_dir}/{fname}")
                else:
                    fname = f"p{pno+1:02d}_{idx}.{ext}"
                    with open(f"{yr_dir}/{fname}", "wb") as out:
                        out.write(base_img["image"])
                saved.append({"page": pno + 1, "file": f"img/{yr}/{fname}", "w": w, "h": h})
                idx += 1
            except Exception as e:
                pass
    img_index[yr] = saved
    print(f"  {yr}: extracted {len(saved)} unique content images")

with open(f"{GAME}/img_index.json", "w", encoding="utf-8") as f:
    json.dump(img_index, f, indent=2)
