"""Generuje mapę Lublina dla makiety PIT STOP z danych OpenStreetMap.

Wynik:
  makieta/assets/mapa-lublin.svg  – statyczna mapa w kolorach aplikacji (działa offline)
  makieta/dane/mapa.js            – parametry rzutowania (lat/lon -> współrzędne mapy)

Dane wejściowe: plik JSON z Overpass API (zapytanie w narzedzia/mapa_osm.overpass).
Pobranie, np.:
  curl -A "map-render-script/1.0" --data-urlencode "data@narzedzia/mapa_osm.overpass" \
       -o lublin.json https://maps.mail.ru/osm/tools/overpass/api/interpreter
Uruchomienie (z katalogu repo):
  python -I narzedzia/mapa_osm.py lublin.json

Dane: © autorzy OpenStreetMap, licencja ODbL (https://www.openstreetmap.org/copyright).
"""
import json
import math
import sys
from pathlib import Path

# Obszar mapy (S, W, N, E) – cały Lublin z Zalewem Zemborzyckim
BBOX = (51.180, 22.450, 51.300, 22.680)
WIDTH = 2000.0

LAT_MID = (BBOX[0] + BBOX[2]) / 2
KX = WIDTH / (BBOX[3] - BBOX[1])
KY = KX / math.cos(math.radians(LAT_MID))
HEIGHT = round((BBOX[2] - BBOX[0]) * KY, 1)


def proj(lat, lon):
    return ((lon - BBOX[1]) * KX, (BBOX[2] - lat) * KY)


def rdp(points, eps):
    """Upraszczanie linii (Ramer–Douglas–Peucker), żeby plik był mały."""
    if len(points) < 3:
        return points
    (x1, y1), (x2, y2) = points[0], points[-1]
    dx, dy = x2 - x1, y2 - y1
    norm = math.hypot(dx, dy) or 1e-9
    idx, dmax = 0, -1.0
    for i in range(1, len(points) - 1):
        x0, y0 = points[i]
        d = abs(dy * x0 - dx * y0 + x2 * y1 - y2 * x1) / norm
        if d > dmax:
            idx, dmax = i, d
    if dmax > eps:
        return rdp(points[: idx + 1], eps)[:-1] + rdp(points[idx:], eps)
    return [points[0], points[-1]]


def path_d(points, closed=False, eps=0.6):
    pts = rdp([proj(p["lat"], p["lon"]) for p in points], eps)
    if len(pts) < 2:
        return ""
    s = "M" + " ".join("%.1f %.1f" % p for p in pts)
    return s + ("Z" if closed else "")


def bbox_size(points):
    xs = [p["lon"] for p in points]
    ys = [p["lat"] for p in points]
    return (max(xs) - min(xs)) * KX, (max(ys) - min(ys)) * KY


def rings(members):
    """Składa zewnętrzne odcinki multipoligonu w zamknięte pierścienie."""
    segs = [list(m["geometry"]) for m in members if m.get("role") == "outer" and m.get("geometry")]
    out = []
    while segs:
        ring = segs.pop(0)
        changed = True
        while changed and (ring[0]["lat"], ring[0]["lon"]) != (ring[-1]["lat"], ring[-1]["lon"]):
            changed = False
            for i, s in enumerate(segs):
                end = (ring[-1]["lat"], ring[-1]["lon"])
                if (s[0]["lat"], s[0]["lon"]) == end:
                    ring += s[1:]; segs.pop(i); changed = True; break
                if (s[-1]["lat"], s[-1]["lon"]) == end:
                    ring += s[::-1][1:]; segs.pop(i); changed = True; break
        out.append(ring)
    return out


ROADS = {
    "motorway": "r5", "trunk": "r5", "primary": "r4", "secondary": "r3", "tertiary": "r2",
    "motorway_link": "r3", "trunk_link": "r3", "primary_link": "r3", "secondary_link": "r2", "tertiary_link": "r2",
    "unclassified": "r1", "residential": "r1", "living_street": "r1", "pedestrian": "r1",
}
GREEN_DARK = {"forest", "wood"}
GREEN = {"park", "garden", "grass", "meadow", "recreation_ground", "scrub", "grassland"}

CSS = """
.bg{fill:#0D1720}
.g1{fill:#12291F}.g2{fill:#153326}.cem{fill:#18262E}
.wa{fill:#1B3A52}
.wr{fill:none;stroke:#1F4A68;stroke-linecap:round;stroke-linejoin:round}
.rail{fill:none;stroke:#2C3B49;stroke-width:1.6;stroke-dasharray:6 5}
.r1,.r2,.r3,.r4,.r5{fill:none;stroke-linecap:round;stroke-linejoin:round}
.r1{stroke:#223241;stroke-width:1.5}
.r2{stroke:#26384A;stroke-width:2.6}
.r3{stroke:#2F4559;stroke-width:3.6}
.r4{stroke:#3A5269;stroke-width:5}
.r5{stroke:#46607A;stroke-width:6}
.lbl{fill:#6F8396;font:700 15px system-ui,"Segoe UI",Roboto,sans-serif;letter-spacing:.08em;text-anchor:middle;paint-order:stroke;stroke:#0D1720;stroke-width:4px;stroke-linejoin:round}
.lbl.big{fill:#AFC0D0;font-size:18px}
.lbl.water{fill:#5E8DAF;font-style:italic;letter-spacing:.04em}
"""

LABELS_BIG = {"Stare Miasto"}
LABEL_SHIFT = {"Śródmieście": (-40, 34)}  # rozsunięcie nachodzących etykiet


def main(src, root):
    data = json.load(open(src, encoding="utf-8"))
    layers = {k: [] for k in ("g1", "g2", "cem", "wa", "wr", "rail", "r1", "r2", "r3", "r4", "r5")}
    labels = []

    for e in data["elements"]:
        t = e.get("tags", {})
        if e["type"] == "node":
            if t.get("place") == "suburb" and t.get("name"):
                x, y = proj(e["lat"], e["lon"])
                dx, dy = LABEL_SHIFT.get(t["name"], (0, 0))
                labels.append((x + dx, y + dy, t["name"]))
            continue
        if e["type"] == "relation":
            if t.get("natural") == "water":
                for ring in rings(e.get("members", [])):
                    w, h = bbox_size(ring)
                    if w * h > 30:
                        layers["wa"].append(path_d(ring, True))
            continue
        geom = e.get("geometry")
        if not geom:
            continue
        hw, ww, nat, lu, le = t.get("highway"), t.get("waterway"), t.get("natural"), t.get("landuse"), t.get("leisure")
        if hw in ROADS:
            layers[ROADS[hw]].append(path_d(geom, eps=0.5))
        elif ww:
            width = 5 if ww == "river" else 2
            d = path_d(geom, eps=0.6)
            if d:
                layers["wr"].append((width, d))
        elif t.get("railway") == "rail":
            layers["rail"].append(path_d(geom, eps=0.8))
        elif nat == "water":
            w, h = bbox_size(geom)
            if w * h > 30:
                layers["wa"].append(path_d(geom, True))
        else:
            w, h = bbox_size(geom)
            if w * h < 60:  # pomijamy drobne trawniki – nie widać ich, a ważą
                continue
            if nat in GREEN_DARK or lu in GREEN_DARK:
                layers["g2"].append(path_d(geom, True, eps=1.0))
            elif lu == "cemetery":
                layers["cem"].append(path_d(geom, True, eps=1.0))
            elif lu in GREEN or le in GREEN or nat in GREEN:
                layers["g1"].append(path_d(geom, True, eps=1.0))

    def group(cls, ds):
        ds = [d for d in ds if d]
        return '<path class="%s" d="%s"/>' % (cls, "".join(ds)) if ds else ""

    rivers = "".join('<path class="wr" stroke-width="%d" d="%s"/>' % (w, d) for w, d in layers["wr"])
    lx, ly = proj(51.2045, 22.5280)  # Zalew Zemborzycki
    lab = "".join('<text class="lbl%s" x="%.0f" y="%.0f">%s</text>' % (" big" if n in LABELS_BIG else "", x, y, n.upper()) for x, y, n in labels)
    lab += '<text class="lbl water" x="%.0f" y="%.0f">Zalew Zemborzycki</text>' % (lx, ly)

    svg = (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %.0f %.1f" width="%.0f" height="%.1f">'
        "<title>Lublin – mapa (dane © autorzy OpenStreetMap, ODbL)</title><style>%s</style>"
        '<rect class="bg" width="100%%" height="100%%"/>' % (WIDTH, HEIGHT, WIDTH, HEIGHT, CSS)
        + group("g1", layers["g1"]) + group("g2", layers["g2"]) + group("cem", layers["cem"])
        + group("wa", layers["wa"]) + rivers + group("rail", layers["rail"])
        + group("r1", layers["r1"]) + group("r2", layers["r2"]) + group("r3", layers["r3"])
        + group("r4", layers["r4"]) + group("r5", layers["r5"]) + lab + "</svg>"
    )
    out_svg = root / "makieta" / "assets" / "mapa-lublin.svg"
    out_svg.write_text(svg, encoding="utf-8", newline="\n")

    meta = {
        "bbox": list(BBOX), "szer": WIDTH, "wys": HEIGHT,
        "latMid": LAT_MID, "kx": KX, "ky": KY,
        "plik": "assets/mapa-lublin.svg",
        "atrybucja": "© autorzy OpenStreetMap (ODbL)",
    }
    js = ("/* Parametry mapy Lublina – generowane przez narzedzia/mapa_osm.py. Nie edytować ręcznie.\n"
          "   Dane mapy: © autorzy OpenStreetMap, licencja ODbL. */\nwindow.MAPA = " + json.dumps(meta, ensure_ascii=False, indent=2) + ";\n")
    (root / "makieta" / "dane" / "mapa.js").write_text(js, encoding="utf-8", newline="\n")
    print("SVG: %s (%.0f kB), %d etykiet" % (out_svg, out_svg.stat().st_size / 1024, len(labels)))
    print({k: len(v) for k, v in layers.items()})


if __name__ == "__main__":
    main(sys.argv[1], Path(__file__).resolve().parent.parent)
