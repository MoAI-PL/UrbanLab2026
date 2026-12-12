"""Generuje makieta/dane/przychodnie.js: przychodnie, poradnie i szpitale w Lublinie z OpenStreetMap.

Dane wejściowe: JSON z Overpass API (zapytanie: narzedzia/przychodnie_osm.overpass), np.:
  curl -A "map-render-script/1.0" --data-urlencode "data@narzedzia/przychodnie_osm.overpass" \
       -o przychodnie.json https://maps.mail.ru/osm/tools/overpass/api/interpreter
Uruchomienie (z katalogu repo):  python -I narzedzia/przychodnie_osm.py przychodnie.json

Dane: © autorzy OpenStreetMap, licencja ODbL. Kompletność zależy od OpenStreetMap – to ilustracja, nie rejestr.
"""
import json
import sys
from pathlib import Path

POMIN = ("stomat", "dent", "ortodon", "weteryn", "vet")  # gabinety, które nie pomogą w tych 3 obszarach


def main(src, root):
    data = json.load(open(src, encoding="utf-8"))
    out = []
    for e in data["elements"]:
        t = e.get("tags", {})
        lat = e.get("lat") or e.get("center", {}).get("lat")
        lon = e.get("lon") or e.get("center", {}).get("lon")
        if lat is None:
            continue
        txt = (t.get("name", "") + " " + t.get("healthcare:speciality", "")).lower()
        if any(k in txt for k in POMIN):
            continue
        out.append([round(lat, 5), round(lon, 5), t.get("amenity", "")])
    out.sort()
    js = ("/* Przychodnie, poradnie i szpitale w Lublinie z OpenStreetMap (amenity=doctors|clinic|hospital, bez stomatologii).\n"
          "   Generowane przez narzedzia/przychodnie_osm.py, 12.12.2026. Dane: © autorzy OpenStreetMap, ODbL.\n"
          "   Ilustracja gęstości pomocy wokół Kuby – nie rejestr placówek. Format: [szer, dł, typ]. */\n"
          "window.PRZYCHODNIE = " + json.dumps(out, ensure_ascii=False) + ";\n")
    p = root / "makieta" / "dane" / "przychodnie.js"
    p.write_text(js, encoding="utf-8", newline="\n")
    print(p, len(out))


if __name__ == "__main__":
    main(sys.argv[1], Path(__file__).resolve().parent.parent)
