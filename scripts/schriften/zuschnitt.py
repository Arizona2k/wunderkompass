#!/usr/bin/env python3
"""Erzeugt die Textschrift „WunderKompass Text“ aus Andika 7.000 (SIL Global, SIL Open Font License 1.1).

Warum ein eigener Zuschnitt: Andika hat die geschützten Schriftnamen „Andika“ und „SIL“. Ein Zuschnitt ist eine
veränderte Fassung (OFL Punkt 3, OFL-FAQ 2.6) und muss anders heißen. Die vollen Dateien von SIL sind je rund 300 KB groß.
Bauplan: docs/entwurf/2026-11-30-umbau-schritt-2-bauplan.md (E1 bis E3).

Nur von Hand starten, nie im Build oder in der CI:
  python3 -m venv /tmp/wk-venv && /tmp/wk-venv/bin/pip install -r scripts/schriften/requirements.txt
  /tmp/wk-venv/bin/python scripts/schriften/zuschnitt.py [--zip <Andika-7.000.zip>]
Schreibt app/kern/schriften/wk-text-<teil>-<stärke>.woff2 und app/kern/schriften/schriften.json. Zwei Läufe ergeben
dieselben Bytes. Danach `pnpm test` (tests/schriften.test.mjs) und die Werte der Ersatzschrift in app/kern/kern.css
mit der Ausgabe vergleichen.
"""
import argparse
import hashlib
import io
import json
import pathlib
import re
import sys
import urllib.request
import zipfile

import brotli
import fontTools
from fontTools import subset
from fontTools.ttLib import TTFont

WURZEL = pathlib.Path(__file__).resolve().parents[2]
ZIEL = WURZEL / 'app' / 'kern' / 'schriften'
QUELLE = 'https://software.sil.org/downloads/r/andika/Andika-7.000.zip'
QUELLE_SHA256 = '88ba6ea41ef4a8e5214b090df8fa2983be1babe4843efaa99cdb6078b0e2c070'
NAME = 'WunderKompass Text'
NAME_PS = 'WunderKompassText'
STAERKEN = {500: 'Medium', 700: 'Bold'}
# latin: Bereich von Google Fonts und Fontsource (wie bisher bei Nunito), dazu Pfeile und zwei Rechenzeichen aus den Texten.
# latin-ext: lateinische Erweiterungen A und B und „Latin Extended Additional“; deckt ā ă ī ł ń ō ū ż ș Ṭ ạ. Dazu hoch- und
# tiefgestellte Zeichen (H₂O, CO₂): Sie kosten je Datei rund 2 KB und stehen selten, darum nicht in der Datei für den Start.
BEREICHE = {
    'latin': 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, '
             'U+2000-206F, U+20AC, U+2122, U+2190-2194, U+2212, U+2215, U+221A, U+2248, U+FEFF, U+FFFD',
    'latin-ext': 'U+0100-024F, U+1E00-1EFF, U+2020, U+2070-209F, U+2113',
}
# Diese Namenseinträge nennen den Schriftnamen; sie dürfen weder „Andika“ noch „SIL“ enthalten.
NAMENS_IDS = (1, 3, 4, 6, 16, 17, 21, 22)
VERBOTEN = re.compile(r'andika|\bsil\b', re.IGNORECASE)
TEXTORTE = ('app', 'components', 'lib')
# Diese Dateien außerhalb von app/ zeigt die Seite ebenfalls an (Bildnachweise mit Namen).
TEXTDATEIEN = ('public/world/photo-credits.json',)
TEXTENDUNGEN = {'.json', '.ts', '.tsx', '.mjs', '.css', '.html'}


def bereich_zu_zahlen(text):
    zahlen = set()
    for teil in text.split(','):
        teil = teil.strip().upper().removeprefix('U+')
        von, _, bis = teil.partition('-')
        zahlen.update(range(int(von, 16), int(bis or von, 16) + 1))
    return zahlen


def zahlen_zu_bereich(zahlen):
    aus, liste = [], sorted(zahlen)
    i = 0
    while i < len(liste):
        j = i
        while j + 1 < len(liste) and liste[j + 1] == liste[j] + 1:
            j += 1
        aus.append(f'U+{liste[i]:04X}' if i == j else f'U+{liste[i]:04X}-{liste[j]:04X}')
        i = j + 1
    return ', '.join(aus)


def archiv_lesen(pfad):
    daten = pathlib.Path(pfad).read_bytes() if pfad else urllib.request.urlopen(QUELLE, timeout=120).read()
    summe = hashlib.sha256(daten).hexdigest()
    if summe != QUELLE_SHA256:
        sys.exit(f'Prüfsumme falsch: {summe}, erwartet {QUELLE_SHA256}')
    return zipfile.ZipFile(io.BytesIO(daten))


def umbenennen(font, gewicht):
    stil = STAERKEN[gewicht]
    for rec in font['name'].names:
        if rec.nameID in (1, 4, 16):
            rec.string = rec.toUnicode().replace('Andika', NAME)
        elif rec.nameID == 6:
            rec.string = rec.toUnicode().replace('Andika', NAME_PS)
        elif rec.nameID == 3:
            rec.string = f'WunderKompass: {NAME} {stil}: 7.000'
    namen = {}
    for rec in font['name'].names:
        if rec.nameID in NAMENS_IDS:
            wert = rec.toUnicode()
            if VERBOTEN.search(wert):
                sys.exit(f'Namenseintrag {rec.nameID} nennt noch den geschützten Namen: {wert}')
            namen[str(rec.nameID)] = wert
    return namen


def zuschneiden(roh, bereich):
    optionen = subset.Options()
    optionen.flavor = 'woff2'
    optionen.hinting = False
    # Copyright, Namen, Version, Marke, Hersteller, Gestalter, Beschreibung, Adressen und Lizenz bleiben (0 bis 14, 16, 17);
    # die Namen der Zeichen-Varianten (ab 256) fallen mit den Varianten weg. Der Lizenztext (13) kostet je Datei rund 2 KB,
    # bleibt aber: Die OFL verlangt Copyright und Lizenz bei jeder Kopie, auch einzeln ausgelieferter Schriftdateien.
    optionen.name_IDs = [*range(15), 16, 17]
    optionen.name_languages = ['*']
    # Graphite-Tabellen (Silf, Glat, Gloc, Feat) wirft fonttools von selbst weg, „Silt“ gehört dazu. Ohne sie zeichnen alle
    # Browser mit denselben OpenType-Regeln, auch Firefox, das Graphite sonst nutzen würde.
    optionen.drop_tables += ['Silt']
    font = TTFont(io.BytesIO(roh), recalcTimestamp=False)
    s = subset.Subsetter(options=optionen)
    s.populate(unicodes=bereich_zu_zahlen(bereich))
    s.subset(font)
    return font


def texte_der_app():
    zeichen = set()
    for ort in TEXTORTE:
        for pfad in (WURZEL / ort).rglob('*'):
            if pfad.suffix in TEXTENDUNGEN and pfad.is_file():
                zeichen.update(ord(c) for c in pfad.read_text(encoding='utf-8'))
    for datei in TEXTDATEIEN:
        zeichen.update(ord(c) for c in (WURZEL / datei).read_text(encoding='utf-8'))
    # Steuerzeichen (Zeilenende, Tabulator) zeichnet keine Schrift.
    return {c for c in zeichen if c >= 0x20 and not 0x7F <= c <= 0x9F}


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument('--zip', help='schon geladenes Andika-7.000.zip statt Download')
    args = parser.parse_args()

    archiv = archiv_lesen(args.zip)
    ZIEL.mkdir(parents=True, exist_ok=True)
    dateien, abgedeckt = [], {teil: set() for teil in BEREICHE}
    for gewicht, stil in STAERKEN.items():
        roh = archiv.read(f'Andika-7.000/web/Andika-{stil}.woff2')
        for teil, bereich in BEREICHE.items():
            font = zuschneiden(roh, bereich)
            namen = umbenennen(font, gewicht)
            puffer = io.BytesIO()
            font.save(puffer)
            daten = puffer.getvalue()
            name = f'wk-text-{teil}-{gewicht}.woff2'
            (ZIEL / name).write_bytes(daten)
            cmap = set(font.getBestCmap())
            abgedeckt[teil] |= cmap
            dateien.append({
                'datei': name, 'teil': teil, 'gewicht': gewicht, 'bytes': len(daten),
                'sha256': hashlib.sha256(daten).hexdigest(), 'namen': namen, 'zeichen': zahlen_zu_bereich(cmap),
            })

    # Jedes Zeichen der App aus einem der Bereiche muss in der Schrift stehen, sonst zeigt der Browser die Ersatzschrift.
    app = texte_der_app()
    fehlt = sorted(c for teil, bereich in BEREICHE.items()
                   for c in app & bereich_zu_zahlen(bereich) if c not in abgedeckt[teil])
    if fehlt:
        sys.exit('Nicht in der Schrift: ' + ' '.join(f'{chr(c)} (U+{c:04X})' for c in fehlt))

    lizenz = archiv.read('Andika-7.000/OFL.txt').decode('utf-8')
    if 'Reserved Font Names "Andika" and "SIL"' not in lizenz:
        sys.exit('OFL.txt im Archiv hat den Satz zu den geschützten Namen nicht mehr; Lizenz neu prüfen.')
    beschreibung = {
        'name': NAME,
        'quelle': {'url': QUELLE, 'sha256': QUELLE_SHA256, 'schrift': 'Andika 7.000', 'urheber': 'SIL Global',
                   'lizenz': 'OFL-1.1', 'lizenzdatei': 'public/licenses/wunderkompass-text-OFL.txt'},
        'werkzeug': {'fonttools': fontTools.version, 'brotli': brotli.version},
        'aenderungen': 'zugeschnitten auf die Bereiche unten, ohne Hinting, umbenannt',
        'bereiche': BEREICHE,
        'dateien': dateien,
    }
    (ZIEL / 'schriften.json').write_text(json.dumps(beschreibung, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    for d in dateien:
        print(f"{d['datei']}: {d['bytes']} Bytes")
    ersatz_ausgeben(archiv)


def ersatz_ausgeben(archiv):
    """Werte für die Ersatzschrift (Arial mit angepassten Maßen), gerechnet an den Kartentexten."""
    arial = pathlib.Path('/usr/share/fonts/truetype/liberation')
    if not arial.exists():
        print('Liberation Sans fehlt: Ersatzschrift-Werte nicht gerechnet.')
        return
    katalog = json.loads((WURZEL / 'app' / 'world-catalog.json').read_text(encoding='utf-8'))
    probe = ' '.join(k.get(feld, '') for k in katalog for feld in ('title', 'intro', 'summary') if isinstance(k.get(feld), str))

    def breite(font):
        cmap, hmtx, einheiten = font.getBestCmap(), font['hmtx'], font['head'].unitsPerEm
        werte = [hmtx[cmap[ord(c)]][0] / einheiten for c in probe if ord(c) in cmap]
        return sum(werte) / len(werte)

    for gewicht, stil in STAERKEN.items():
        font = TTFont(io.BytesIO(archiv.read(f'Andika-7.000/Andika-{stil}.ttf')))
        ersatz = TTFont(arial / ('LiberationSans-Bold.ttf' if gewicht >= 600 else 'LiberationSans-Regular.ttf'))
        faktor = breite(font) / breite(ersatz)
        hhea, einheiten = font['hhea'], font['head'].unitsPerEm
        print(f'Ersatz {gewicht}: size-adjust {100 * faktor:.2f}%; ascent-override {100 * hhea.ascent / einheiten / faktor:.2f}%; '
              f'descent-override {100 * abs(hhea.descent) / einheiten / faktor:.2f}%; '
              f'line-gap-override {100 * hhea.lineGap / einheiten / faktor:.2f}%')


if __name__ == '__main__':
    main()
