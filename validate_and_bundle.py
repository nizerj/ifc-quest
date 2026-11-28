import json, os, sys

GAME = "/home/nizer/.gemini/antigravity/scratch/guia-ifc-2027/ifc-game"
DATA = f"{GAME}/data"

CANONICAL_TOPICS = {
    "L1":  ("Linguagens", "Gêneros Textuais e Interpretação"),
    "L2a": ("Linguagens", "Morfossintaxe, Fonologia e Ortografia"),
    "L2b": ("Linguagens", "Semântica, Conectivos e Figuras"),
    "L3":  ("Linguagens", "Coesão, Intertextualidade e Argumentação"),
    "L4":  ("Linguagens", "Variação e Preconceito Linguístico"),
    "M1a": ("Matemática", "Naturais e Inteiros (MMC, MDC, Sequências)"),
    "M1b": ("Matemática", "Porcentagem, Razão, Proporção e Frações"),
    "M1c": ("Matemática", "Reais, Potenciação, Radiciação e Expressões"),
    "M2a": ("Matemática", "Álgebra, Polinômios e Fatoração"),
    "M2b": ("Matemática", "Equações e Sistemas do 1º Grau"),
    "M2c": ("Matemática", "Equações do 2º Grau"),
    "M3a": ("Matemática", "Unidades de Medida (L, m³, tempo)"),
    "M3b": ("Matemática", "Geometria Plana e Pitágoras"),
    "M3c": ("Matemática", "Geometria Espacial e Volumes"),
    "M4":  ("Matemática", "Gráficos, Tabelas, Média e Probabilidade"),
    "H1":  ("Ciências Humanas", "Conceitos Gerais, Cartografia e Relevo"),
    "H2":  ("Ciências Humanas", "História e Geografia de Santa Catarina"),
    "H3a": ("Ciências Humanas", "Brasil Colônia, Império e Escravidão"),
    "H3b": ("Ciências Humanas", "Brasil República"),
    "H3c": ("Ciências Humanas", "Geografia do Brasil (Biomas, Urbanização, Campo)"),
    "H4":  ("Ciências Humanas", "Globalização, Capitalismo e Desigualdade"),
    "H5a": ("Ciências Humanas", "História Geral (Antiga à Rev. Francesa)"),
    "H5b": ("Ciências Humanas", "História Contemporânea (Guerras, Totalit., Guerra Fria)"),
    "N1a": ("Ciências da Natureza", "Mecânica e Unidades do SI"),
    "N1b": ("Ciências da Natureza", "Termodinâmica e Fontes de Energia"),
    "N1c": ("Ciências da Natureza", "Eletricidade e Circuitos"),
    "N1d": ("Ciências da Natureza", "Química e Matéria (Átomos, Estados, Reações)"),
    "N2a": ("Ciências da Natureza", "Citologia e Metabolismo (ATP, Fotossíntese)"),
    "N2b": ("Ciências da Natureza", "Ecologia e Meio Ambiente"),
    "N2c": ("Ciências da Natureza", "Genética e Biotecnologia"),
    "N2d": ("Ciências da Natureza", "Seres Vivos e Reinos"),
    "N2e": ("Ciências da Natureza", "Corpo Humano, Saúde, Vírus e ISTs"),
    "N2f": ("Ciências da Natureza", "Evolução Biológica"),
    "N3":  ("Ciências da Natureza", "Terra e Universo (Astronomia)"),
}

with open(f"{GAME}/gabaritos.json", encoding="utf-8") as f:
    GABARITOS = json.load(f)

SOURCES = {
    "2012": ["exam_2012_p1.json", "exam_2012_p2.json"],
    "2013": ["exam_2013_p1.json", "exam_2013_p2.json"],
    "2015": ["exam_2015.json"],
    "2016": ["exam_2016.json"],
    "2017": ["exam_2017.json"],
    "2018": ["exam_2018.json"],
    "2019": ["exam_2019.json"],
    "2020": ["exam_2020.json"],
    "2023": ["exam_2023.json"],
    "2024": ["exam_2024.json"],
    "2025": ["exam_2025.json"],
}

all_qs = []
errors = []
warnings = []

for yr in sorted(SOURCES.keys(), key=int, reverse=True):
    yr_qs = []
    for fn in SOURCES[yr]:
        path = f"{DATA}/{fn}"
        if not os.path.exists(path):
            errors.append(f"MISSING FILE: {fn}")
            continue
        with open(path, encoding="utf-8") as f:
            part = json.load(f)
        yr_qs.extend(part)

    yr_qs.sort(key=lambda x: int(x["numero"]))
    expected_nums = set(int(k) for k in GABARITOS[yr].keys())
    found_nums = set(int(q["numero"]) for q in yr_qs)
    if found_nums != expected_nums:
        errors.append(f"Year {yr}: expected {len(expected_nums)} questions, found {len(found_nums)} (missing: {sorted(expected_nums - found_nums)}, extra: {sorted(found_nums - expected_nums)})")

    for q in yr_qs:
        num = int(q["numero"])
        qid = f"{yr}-Q{num:02d}"
        q["id"] = qid
        q["ano"] = int(yr)
        q["numero"] = num

        # Verify gabarito
        exp_gab = GABARITOS[yr].get(str(num))
        if q.get("gabarito") != exp_gab:
            errors.append(f"{qid}: gabarito mismatch! got={q.get('gabarito')}, expected={exp_gab}")

        # Normalize area & topic using CANONICAL_TOPICS
        tc = q.get("topicoCodigo")
        if tc not in CANONICAL_TOPICS:
            errors.append(f"{qid}: unknown topicoCodigo '{tc}'")
        else:
            canon_area, canon_name = CANONICAL_TOPICS[tc]
            q["area"] = canon_area
            q["topico"] = canon_name

        # Normalize analiseAlternativas if provided as dict {A:..., B:...}
        aa = q.get("analiseAlternativas")
        if isinstance(aa, dict):
            lines = []
            for L in ["A", "B", "C", "D", "E"]:
                if L in aa and str(aa[L]).strip():
                    lines.append(f"({L}) {str(aa[L]).strip()}")
            q["analiseAlternativas"] = "\n".join(lines)

        # Check required text fields
        for field in ["enunciado", "correcao", "explicacaoConteudo", "analiseAlternativas", "dica"]:
            val = q.get(field)
            if not isinstance(val, str) or len(val.strip()) < 15:
                errors.append(f"{qid}: field '{field}' is missing or too short ({repr(val)[:40]})")

        # Check alternatives A-E
        alts = q.get("alternativas")
        if not isinstance(alts, dict) or set(alts.keys()) < {"A", "B", "C", "D", "E"}:
            errors.append(f"{qid}: missing alternatives A-E")
        else:
            for L in ["A", "B", "C", "D", "E"]:
                if not str(alts.get(L, "")).strip():
                    errors.append(f"{qid}: empty alternative {L}")

        # Check image exists if specified
        img = q.get("imagem")
        if img:
            if not os.path.exists(f"{GAME}/{img}"):
                warnings.append(f"{qid}: image file not found '{img}' -> clearing to null")
                q["imagem"] = None

        # Validate visual object
        vis = q.get("visual")
        if vis is not None:
            if not isinstance(vis, dict) or vis.get("type") not in ("table", "bar", "line", "formula", "timeline", "diagram"):
                warnings.append(f"{qid}: invalid visual type {vis} -> clearing")
                q["visual"] = None

    all_qs.extend(yr_qs)

print(f"Loaded {len(all_qs)} questions across {len(SOURCES)} exams.")
from collections import Counter
print("By area:", dict(Counter(q["area"] for q in all_qs)))
print("With real PDF image:", sum(1 for q in all_qs if q.get("imagem")))
print("With rich visual:", sum(1 for q in all_qs if q.get("visual")))
print("Anuladas:", sum(1 for q in all_qs if q.get("gabarito") == "ANULADA"))

if warnings:
    print(f"\nWARNINGS ({len(warnings)}):")
    for w in warnings[:20]:
        print("  WARN:", w)

if errors:
    print(f"\nERRORS ({len(errors)}):")
    for e in errors[:40]:
        print("  ERR:", e)
    sys.exit(1)

# Write bundle JS for zero-CORS direct file:// & HTTP usage
bundle_path = f"{DATA}/questions_bundle.js"
with open(bundle_path, "w", encoding="utf-8") as f:
    f.write("window.IFC_QUESTIONS = ")
    json.dump(all_qs, f, ensure_ascii=False)
    f.write(";\n")

print(f"\nSUCCESS! Wrote {bundle_path} ({os.path.getsize(bundle_path):,} bytes) with ALL {len(all_qs)} verified questions!")
