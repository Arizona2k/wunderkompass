// Prüfregeln des Bilder-Strangs (scripts/foto-regeln.mjs): nur freie Lizenzen, nie eine Foto-ID doppelt,
// Urheber und Quelle passen zur Commons-Datei, nie hochskaliert.
import test from 'node:test';
import assert from 'node:assert/strict';
import {pruefeVorschlag, englischesZitat, vergleicheCommons, lizenzArt, zielBreiten, fokusGueltig, pruefeZuschnitt, pruefeZeilen, zeilenBreite, vereinfacht, pruefeLizenzLink, bildBearbeitung, commonsBearbeitungAus, ergaenzeNeuExport, unsereBearbeitung, LABEL_IM_BESTAND} from '../scripts/foto-regeln.mjs';
import alleFotos from '../app/world-photos.json' with {type: 'json'};
import {fotoKennwort} from '../app/kern/karte/karten-daten.ts';

const katalog = [
  {id: 'animal-orca', category: 'animals', image: 'orca'},
  {id: 'animal-okapi', category: 'animals'},
  {id: 'place-x', category: 'nature'},
];
const fotos = {orca: {id: 'orca', source_page_url: 'https://commons.wikimedia.org/wiki/File:Orca_breaching.jpg'}};
const bestand = {fotos, katalog};

function vorschlag(extra = {}) {
  return {
    karte: 'animal-okapi',
    foto_id: 'okapi',
    commons_datei: 'File:Okapi (Okapia johnstoni).jpg',
    author: 'Ji-Elle',
    license: 'CC BY-SA 4.0',
    license_url: 'https://creativecommons.org/licenses/by-sa/4.0/',
    source_page_url: 'https://commons.wikimedia.org/wiki/File:Okapi_(Okapia_johnstoni).jpg',
    alt_de: 'Ein Okapi steht im Wald.',
    ...extra,
  };
}

test('lizenzArt erkennt freie Lizenzen in allen Schreibweisen von Commons', () => {
  for (const name of ['CC BY-SA 4.0', 'cc-by-sa-4.0', 'CC BY-SA 4.0 International']) assert.equal(lizenzArt(name), 'cc by-sa 4.0', name);
  for (const name of ['CC BY 2.0', 'cc-by-2.0', 'CC_BY_2.0']) assert.equal(lizenzArt(name), 'cc by 2.0', name);
  for (const name of ['Public domain', 'PD-US-expired', 'Gemeinfrei', 'No restrictions']) assert.equal(lizenzArt(name), 'gemeinfrei', name);
  for (const name of ['CC0', 'CC0 1.0', 'Public Domain Dedication']) assert.equal(lizenzArt(name), 'cc0', name);
});

test('lizenzArt lehnt unfreie und unbekannte Lizenzen ab', () => {
  for (const name of ['CC BY-NC 4.0', 'CC BY-ND 2.0', 'CC BY-NC-SA 3.0', 'cc-by-nc-sa-2.0', 'Fair use', 'All rights reserved', 'GFDL', '', undefined]) {
    assert.equal(lizenzArt(name), null, String(name));
  }
});

test('pruefeVorschlag nimmt einen vollständigen Vorschlag an und gibt die Karte zurück', () => {
  assert.equal(pruefeVorschlag(vorschlag(), bestand).id, 'animal-okapi');
  assert.equal(pruefeVorschlag(vorschlag({label: 'Gemälde', focus: '50% 20%'}), bestand).id, 'animal-okapi');
  // Neu-Exporte übernehmen das Label „Foto“ aus dem Bestand.
  assert.equal(pruefeVorschlag(vorschlag({label: 'Foto'}), bestand).id, 'animal-okapi');
});

test('pruefeVorschlag lehnt fehlende Felder, unbekannte Karten und Welten ohne Bildordner ab', () => {
  assert.throws(() => pruefeVorschlag(vorschlag({author: ' '}), bestand), /Feld author fehlt/);
  assert.throws(() => pruefeVorschlag(vorschlag({alt_de: undefined}), bestand), /Feld alt_de fehlt/);
  assert.throws(() => pruefeVorschlag(vorschlag({karte: 'animal-gibt-es-nicht'}), bestand), /nicht im Katalog/);
  assert.throws(() => pruefeVorschlag(vorschlag({karte: 'place-x'}), bestand), /kein Bildordner/);
  assert.throws(() => pruefeVorschlag(vorschlag({foto_id: 'Okapi Foto'}), bestand), /Kebab-ID/);
});

test('pruefeVorschlag verwendet nie eine vergebene Foto-ID wieder', () => {
  assert.throws(() => pruefeVorschlag(vorschlag({karte: 'animal-orca', foto_id: 'orca', commons_datei: 'File:Killerwhales_jumping.jpg', source_page_url: 'https://commons.wikimedia.org/wiki/File:Killerwhales_jumping.jpg'}), bestand), /nie wiederverwendet/);
});

test('pruefeVorschlag erlaubt neu_export nur für dasselbe Original auf derselben Karte', () => {
  const neu = {karte: 'animal-orca', foto_id: 'orca', neu_export: true, commons_datei: 'File:Orca breaching.jpg', source_page_url: 'https://commons.wikimedia.org/wiki/File:Orca_breaching.jpg'};
  assert.equal(pruefeVorschlag(vorschlag(neu), bestand).id, 'animal-orca');
  assert.throws(() => pruefeVorschlag(vorschlag({...neu, commons_datei: 'File:Anderes.jpg', source_page_url: 'https://commons.wikimedia.org/wiki/File:Anderes.jpg'}), bestand), /demselben Original/);
  assert.throws(() => pruefeVorschlag(vorschlag({...neu, karte: 'animal-okapi'}), bestand), /zeigt dieses Foto nicht/);
  assert.throws(() => pruefeVorschlag(vorschlag({neu_export: true}), bestand), /vorhandenes Foto/);
});

test('pruefeVorschlag lehnt KI-Bilder, unbekannte Labels und eine fremde Quellseite ab', () => {
  assert.throws(() => pruefeVorschlag(vorschlag({label: 'KI-Bild'}), bestand), /KI-Bilder/);
  assert.throws(() => pruefeVorschlag(vorschlag({label: 'Schnappschuss'}), bestand), /unbekanntes label/);
  assert.throws(() => pruefeVorschlag(vorschlag({source_page_url: 'https://commons.wikimedia.org/wiki/File:Anderes.jpg'}), bestand), /passt nicht/);
  // Prozent-kodierte Seitennamen sind dieselbe Seite.
  assert.equal(pruefeVorschlag(vorschlag({source_page_url: 'https://commons.wikimedia.org/wiki/File:Okapi_%28Okapia_johnstoni%29.jpg'}), bestand).id, 'animal-okapi');
});

test('vergleicheCommons verlangt gleiche Lizenz, passenden Urheber und genug Breite', () => {
  const commons = {lizenz: 'CC BY-SA 4.0', urheber: 'Ji-Elle (own work)', breite: 3000};
  assert.equal(vergleicheCommons(vorschlag(), commons), 'Urheber passt');
  assert.throws(() => vergleicheCommons(vorschlag(), {...commons, lizenz: 'CC BY 4.0'}), /Lizenz weicht ab/);
  assert.throws(() => vergleicheCommons(vorschlag(), {...commons, lizenz: 'CC BY-NC 4.0'}), /bei Commons nicht erlaubt/);
  assert.throws(() => vergleicheCommons(vorschlag({license: 'Fair use'}), commons), /im Vorschlag nicht erlaubt/);
  assert.throws(() => vergleicheCommons(vorschlag(), {...commons, urheber: 'Jemand anderes'}), /Urheber weicht ab/);
  // Eine Ausnahme wird in der Ausgabe von --nur-pruefen genannt, nicht als „passt“ (Nachprüfung PR #156, H6).
  assert.equal(vergleicheCommons(vorschlag({autor_abweichung_ok: 'Commons nennt das Museum'}), {...commons, urheber: 'Jemand anderes'}), 'Urheber weicht ab, Ausnahme: Commons nennt das Museum');
  assert.throws(() => vergleicheCommons(vorschlag(), {...commons, breite: 800}), /nur 800 px/);
  // Urheber zählt nur als ganze Wörter: ein kurzer Name passt nicht in einen längeren.
  assert.throws(() => vergleicheCommons(vorschlag({author: 'Ann'}), {...commons, urheber: 'Joanne Smith'}), /Urheber weicht ab/);
  assert.doesNotThrow(() => vergleicheCommons(vorschlag({author: 'Joanne Smith'}), {...commons, urheber: 'Photo: Joanne Smith, 2019'}));
});

test('pruefeLizenzLink verlangt einen Lizenz-Link, der zur Lizenz passt', () => {
  assert.doesNotThrow(() => pruefeLizenzLink('CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/deed.en'));
  assert.doesNotThrow(() => pruefeLizenzLink('CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0/'));
  assert.doesNotThrow(() => pruefeLizenzLink('CC0 1.0', 'https://creativecommons.org/publicdomain/zero/1.0/deed.en'));
  assert.doesNotThrow(() => pruefeLizenzLink('Public Domain', 'https://creativecommons.org/publicdomain/mark/1.0/'));
  assert.throws(() => pruefeLizenzLink('CC BY-SA 4.0', 'https://creativecommons.org/licenses/by/4.0/'), /passt nicht/);
  assert.throws(() => pruefeLizenzLink('CC BY 4.0', 'https://creativecommons.org/licenses/by/3.0/'), /passt nicht/);
  assert.doesNotThrow(() => pruefeLizenzLink('CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0'));
  assert.doesNotThrow(() => pruefeLizenzLink('Public Domain · US-Regierungswerk (NPS)', 'https://www.nps.gov/aboutus/disclaimer.htm'));
  assert.throws(() => pruefeLizenzLink('CC BY 4.0', 'https://creativecommons.org/licenses/by/4.01/'), /passt nicht/);
  assert.throws(() => pruefeLizenzLink('Public Domain', 'http://example.org/pd'), /passt nicht/);
  // pruefeVorschlag prüft den Link gleich mit.
  assert.throws(() => pruefeVorschlag(vorschlag({license_url: 'https://creativecommons.org/licenses/by/4.0/'}), bestand), /license_url passt nicht/);
});

test('zielBreiten skaliert nie hoch und lässt schmale Originale nur mit Begründung zu', () => {
  assert.deepEqual(zielBreiten(4000), [320, 640, 960]);
  assert.deepEqual(zielBreiten(960), [320, 640, 960]);
  assert.throws(() => zielBreiten(800), /mindestbreite_ok/);
  assert.deepEqual(zielBreiten(800, 'NOAA-Bild, kein größeres freies Original'), [320, 640, 800]);
  assert.deepEqual(zielBreiten(640, 'Begründung'), [320, 640]);
  // Eine dritte Größe kaum breiter als 640 wäre fast dieselbe Datei.
  assert.deepEqual(zielBreiten(650, 'Begründung'), [320, 640]);
  assert.deepEqual(zielBreiten(735, 'Begründung'), [320, 640]);
  assert.deepEqual(zielBreiten(736, 'Begründung'), [320, 640, 736]);
  assert.throws(() => zielBreiten(600, 'Begründung'), /zu klein/);
});

test('fokusGueltig und pruefeZuschnitt nehmen nur sinnvolle Angaben an', () => {
  assert.equal(fokusGueltig('50% 20%'), true);
  assert.equal(fokusGueltig('0% 100%'), true);
  for (const falsch of ['center', '50%', '120% 10%', '50% 20% ', '50px 20px']) assert.equal(fokusGueltig(falsch), false, falsch);
  assert.doesNotThrow(() => pruefeZuschnitt({links: 0.3, oben: 0, breite: 0.4, hoehe: 1}));
  assert.throws(() => pruefeZuschnitt({links: 0.7, oben: 0, breite: 0.4, hoehe: 1}), /nicht ganz im Bild/);
  assert.throws(() => pruefeZuschnitt({links: 0.3, oben: 0, breite: 0, hoehe: 1}), /nicht ganz im Bild/);
  assert.throws(() => pruefeZuschnitt({links: 0.3, oben: 0, breite: 0.4}), /Anteile/);
});

test('zeilen: ein breiter Streifen in zwei Zeilen, mit Prüfung und Bearbeitungstext', () => {
  const zeilen = {schnitt: 0.49, grund: 'damit die Zeichen am Handy größer sind'};
  assert.doesNotThrow(() => pruefeZeilen(zeilen));
  assert.doesNotThrow(() => pruefeZeilen({...zeilen, abstand: 0.1}));
  for (const falsch of [{grund: 'x'}, {schnitt: 0.1, grund: 'x'}, {schnitt: 0.9, grund: 'x'}, {schnitt: 0.5}, {schnitt: 0.5, grund: ' '}]) {
    assert.throws(() => pruefeZeilen(falsch), /zeilen/, JSON.stringify(falsch));
  }
  assert.throws(() => pruefeZeilen({...zeilen, abstand: 0.8}), /abstand/);
  // Ein Tippfehler im Schlüssel fällt auf, statt still ohne Abstand zu bauen (Code-Prüfung PR #159, Befund 4).
  assert.throws(() => pruefeZeilen({...zeilen, abstandt: 0.1}), /nur schnitt, grund und abstand, nicht abstandt/);
  assert.throws(() => pruefeVorschlag(vorschlag({zeilen: {schnitt: 0.95, grund: 'x'}}), bestand), /zeilen/);
  // Die breitere Zeile bestimmt die Breite: 1958 px bei 0,49 → 959 oben, 999 unten.
  assert.equal(zeilenBreite(1958, zeilen), 999);
  assert.equal(zeilenBreite(2000, {schnitt: 0.6, grund: 'x'}), 1200);
  // Der Text sagt, was wir gemacht haben; mit Zuschnitt in der Reihenfolge der Schritte.
  const text = bildBearbeitung(vorschlag({zeilen}), [320, 640, 960]);
  assert.match(text, /^In zwei Zeilen gesetzt \(damit die Zeichen am Handy größer sind\): Der rechte Teil steht unter dem linken, der freie Platz daneben hat die Papierfarbe des Bildes, dann proportional auf 320, 640 und 960 Pixel/);
  assert.match(text, /Bildinhalt nicht beschnitten, keine KI-Bildänderung\.$/);
  const beides = bildBearbeitung(vorschlag({zuschnitt: {links: 0, oben: 0, breite: 1, hoehe: 0.8, grund: 'Rand'}, zeilen, commons_bearbeitung: 'Auf Commons gedreht.'}), [320, 640]);
  assert.match(beides, /^Auf Commons gedreht\. Von uns bearbeitet: Ausschnitt aus dem Original \(Rand\), dann in zwei Zeilen gesetzt/);
});

test('vereinfacht macht Schreibweisen von Namen vergleichbar', () => {
  assert.equal(vereinfacht('Ji-Elle'), 'ji elle');
  assert.equal(vereinfacht('José Reynaldo da Fonseca'), 'jose reynaldo da fonseca');
});

test('bildBearbeitung nennt erst die Bearbeitung auf Commons, dann unsere, und commonsBearbeitungAus holt sie zurück', () => {
  const ohne = bildBearbeitung(vorschlag(), [320, 640, 960]);
  assert.equal(ohne, 'Proportional auf 320, 640 und 960 Pixel Breite verkleinert und als WebP gespeichert; Bildinhalt nicht beschnitten, keine KI-Bildänderung.');
  const mit = bildBearbeitung(vorschlag({commons_bearbeitung: 'Auf Commons restauriert (Kratzer entfernt).'}), [320, 640]);
  assert.equal(mit, 'Auf Commons restauriert (Kratzer entfernt). Von uns proportional auf 320 und 640 Pixel Breite verkleinert und als WebP gespeichert; Bildinhalt nicht beschnitten, keine KI-Bildänderung.');
  assert.equal(commonsBearbeitungAus(mit), 'Auf Commons restauriert (Kratzer entfernt).');
  assert.equal(commonsBearbeitungAus(ohne), undefined);
  assert.equal(commonsBearbeitungAus(undefined), undefined);
  assert.throws(() => pruefeVorschlag(vorschlag({commons_bearbeitung: 'ohne Punkt'}), bestand), /commons_bearbeitung/);
  assert.throws(() => pruefeVorschlag(vorschlag({commons_bearbeitung: ' '}), bestand), /commons_bearbeitung/);
  assert.equal(pruefeVorschlag(vorschlag({commons_bearbeitung: 'Auf Commons gedreht.'}), bestand).id, 'animal-okapi');
  // Steht „ Von uns “ schon im Commons-Satz, zählt die letzte Stelle (Code-Prüfung PR #157, S2).
  const doppelt = bildBearbeitung(vorschlag({commons_bearbeitung: 'Auf Commons von uns weg gedreht. Von uns aus gesehen links ergänzt.'}), [320, 640]);
  assert.equal(commonsBearbeitungAus(doppelt), 'Auf Commons von uns weg gedreht. Von uns aus gesehen links ergänzt.');
  // Mit Zuschnitt beginnt unser Teil mit einem Nomen; es bleibt groß.
  const zuschnitt = {links: 0, oben: 0, breite: 0.5, hoehe: 1, grund: 'Rand'};
  assert.match(bildBearbeitung(vorschlag({commons_bearbeitung: 'Auf Commons gedreht.', zuschnitt}), [320, 640]), /^Auf Commons gedreht\. Von uns bearbeitet: Ausschnitt aus dem Original \(Rand\), dann proportional/);
});

test('ergaenzeNeuExport holt die Felder und den Commons-Teil der Bearbeitung aus dem Bestand', () => {
  const unser = bildBearbeitung({}, [320, 640]);
  const quelle = 'https://commons.wikimedia.org/wiki/File:Orca_breaching.jpg';
  const alt = extra => ({orca: {id: 'orca', author: 'A. Fotograf', license: 'CC BY 4.0', license_url: 'https://creativecommons.org/licenses/by/4.0/',
    source_page_url: quelle, alt_de: 'Ein Orca springt.', caption: 'Ein Orca.', fit: 'contain', variants: [{width: 320}, {width: 640}], ...extra}});
  const neu = {karte: 'animal-orca', foto_id: 'orca', neu_export: true};
  // mit Vorspann (wie first-flight-1903): Er kommt mit und steht wieder vor unserem Teil
  const mitFotos = alt({transformations_de: `Auf Commons restauriert. Von uns ${unser[0].toLowerCase()}${unser.slice(1)}`});
  const mit = ergaenzeNeuExport(neu, mitFotos);
  assert.equal(mit.commons_bearbeitung, 'Auf Commons restauriert.');
  assert.equal(mit.commons_datei, 'File:Orca_breaching.jpg');
  assert.equal(mit.author, 'A. Fotograf');
  assert.equal(mit.fit, 'contain');
  assert.match(bildBearbeitung(mit, [320, 640, 960]), /^Auf Commons restauriert\. Von uns proportional auf 320, 640 und 960 Pixel/);
  assert.equal(pruefeVorschlag(mit, {fotos: mitFotos, katalog}).id, 'animal-orca');
  // ohne Vorspann: kein commons_bearbeitung, und der Vorschlag selbst gewinnt gegen den Bestand
  const ohneFotos = alt({transformations_de: unser});
  const ohne = ergaenzeNeuExport({...neu, caption: 'Neu.'}, ohneFotos);
  assert.equal(ohne.commons_bearbeitung, undefined);
  assert.equal(ohne.caption, 'Neu.');
  assert.equal(pruefeVorschlag(ohne, {fotos: ohneFotos, katalog}).id, 'animal-orca');
  // kein Neu-Export: unverändert
  const neuesBild = vorschlag();
  assert.equal(ergaenzeNeuExport(neuesBild, mitFotos), neuesBild);
});

test('ein Neu-Export verliert keinen Satz eines älteren Bearbeitungstexts still', () => {
  const quelle = 'https://commons.wikimedia.org/wiki/File:Orca_breaching.jpg';
  const fotosAlt = {orca: {id: 'orca', author: 'NPS', license: 'Public Domain', license_url: 'https://creativecommons.org/publicdomain/mark/1.0/',
    source_page_url: quelle, alt_de: 'Ein Orca.', variants: [{width: 320}, {width: 640}],
    transformations_de: 'Auf höchstens 800 Pixel verkleinert. Kein eigener Urheberrechtsanspruch am ursprünglichen US-Regierungswerk.'}};
  const alt = {fotos: fotosAlt, katalog};
  const neu = {karte: 'animal-orca', foto_id: 'orca', neu_export: true};
  assert.throws(() => pruefeVorschlag(ergaenzeNeuExport(neu, fotosAlt), alt), /ältere Form/);
  assert.throws(() => pruefeVorschlag(ergaenzeNeuExport({...neu, bearbeitung_alt_ok: 'kurz'}, fotosAlt), alt), /ältere Form/);
  assert.equal(pruefeVorschlag(ergaenzeNeuExport({...neu, commons_bearbeitung: 'Kein eigener Urheberrechtsanspruch am ursprünglichen US-Regierungswerk.'}, fotosAlt), alt).id, 'animal-orca');
  assert.equal(pruefeVorschlag(ergaenzeNeuExport({...neu, bearbeitung_alt_ok: 'Der alte Satz betraf nur die alte Größe.'}, fotosAlt), alt).id, 'animal-orca');
});

test('ein Neu-Export verlangt zeilen und zuschnitt wieder, wenn das Bild bisher so gebaut war', () => {
  // ergaenzeNeuExport übernimmt beide nur aus dem Feld bauplan des Fotoeintrags; fehlt es, würde die Null ohne sie
  // still wieder ein langer Streifen (Code-Prüfung PR #159, Befund 3; Nachprüfung V1).
  const quelle = 'https://commons.wikimedia.org/wiki/File:Orca_breaching.jpg';
  const zeilen = {schnitt: 0.49, grund: 'damit die Zeichen am Handy größer sind'};
  const zuschnitt = {links: 0, oben: 0, breite: 1, hoehe: 0.8, grund: 'Rand'};
  const bestandMit = (bauplan, commons) => {
    const unser = bildBearbeitung(bauplan, [320, 640]);
    const text = commons ? `${commons} Von uns bearbeitet: ${unser}` : unser;
    return {fotos: {orca: {id: 'orca', author: 'A. Fotograf', license: 'CC BY 4.0', license_url: 'https://creativecommons.org/licenses/by/4.0/',
      source_page_url: quelle, alt_de: 'Ein Orca.', variants: [{width: 320}, {width: 640}], transformations_de: text}}, katalog};
  };
  const neu = {karte: 'animal-orca', foto_id: 'orca', neu_export: true};
  const pruefe = (b, extra = {}) => pruefeVorschlag(ergaenzeNeuExport({...neu, ...extra}, b.fotos), b);
  const zweiZeilen = bestandMit({zeilen});
  assert.throws(() => pruefe(zweiZeilen), /bisher in zwei Zeilen; zeilen/);
  assert.throws(() => pruefe(zweiZeilen, {bearbeitung_alt_ok: 'Der alte Text darf weg, er betraf nur die Größe.'}), /bisher in zwei Zeilen/);
  assert.equal(pruefe(zweiZeilen, {zeilen}).id, 'animal-orca');
  // auch mit Commons-Vorspann (dort wird „Von uns bearbeitet: In zwei Zeilen …“ groß geschrieben)
  const mitVorspann = bestandMit({zeilen}, 'Auf Commons gedreht.');
  assert.throws(() => pruefe(mitVorspann), /bisher in zwei Zeilen/);
  assert.equal(pruefe(mitVorspann, {zeilen}).id, 'animal-orca');
  const ausschnitt = bestandMit({zuschnitt, zeilen});
  assert.throws(() => pruefe(ausschnitt, {zeilen}), /bisher ein Ausschnitt; zuschnitt/);
  assert.throws(() => pruefe(ausschnitt, {zuschnitt}), /bisher in zwei Zeilen/);
  assert.equal(pruefe(ausschnitt, {zuschnitt, zeilen}).id, 'animal-orca');
  // Steht „Ausschnitt aus dem Original“ nur im Commons-Teil, zählt es nicht als unser Ausschnitt.
  const nurCommons = bestandMit({}, 'Auf Commons ein Ausschnitt aus dem Original (Rand weg).');
  assert.equal(pruefe(nurCommons).id, 'animal-orca');
  // Mit bauplan im Fotoeintrag holt der Neu-Export beides von dort (Code-Nachprüfung PR #159, V1).
  const mitBauplan = bestandMit({zuschnitt, zeilen});
  mitBauplan.fotos.orca.bauplan = {zuschnitt, zeilen};
  assert.equal(pruefe(mitBauplan).id, 'animal-orca');
  assert.deepEqual(ergaenzeNeuExport(neu, mitBauplan.fotos).zeilen, zeilen);
  assert.deepEqual(ergaenzeNeuExport(neu, mitBauplan.fotos).zuschnitt, zuschnitt);
  const andereZeilen = {schnitt: 0.3, grund: 'anders'};
  assert.deepEqual(ergaenzeNeuExport({...neu, zeilen: andereZeilen}, mitBauplan.fotos).zeilen, andereZeilen, 'der Vorschlag geht vor');
});

test('der Bauplan jedes Bilds mit Zuschnitt oder zwei Zeilen steht im Fotoeintrag', () => {
  // Beides lässt sich aus dem fertigen Bild nicht zurückrechnen. Lag der Bauplan nur in einer Vorschlagsdatei im
  // Scratchpad, müsste ein Neubau ihn nach einem Chatwechsel raten (Code-Nachprüfung PR #159, V1).
  let mitPlan = 0;
  for (const [id, foto] of Object.entries(alleFotos)) {
    const unser = unsereBearbeitung(foto.transformations_de);
    const zeilenGrund = /[Ii]n zwei Zeilen gesetzt \(([^)]*)\)/.exec(unser)?.[1];
    const zuschnittGrund = /Ausschnitt aus dem Original \(([^)]*)\)/.exec(unser)?.[1];
    assert.equal(foto.bauplan?.zeilen?.grund, zeilenGrund, `${id}: bauplan.zeilen passt nicht zum Bearbeitungstext`);
    assert.equal(foto.bauplan?.zuschnitt?.grund, zuschnittGrund, `${id}: bauplan.zuschnitt passt nicht zum Bearbeitungstext`);
    if (!foto.bauplan) continue;
    mitPlan += 1;
    assert.deepEqual(Object.keys(foto.bauplan).filter(f => f !== 'zuschnitt' && f !== 'zeilen'), [], `${id}: bauplan kennt nur zuschnitt und zeilen`);
    if (foto.bauplan.zeilen) assert.doesNotThrow(() => pruefeZeilen(foto.bauplan.zeilen), id);
    if (foto.bauplan.zuschnitt) assert.doesNotThrow(() => pruefeZuschnitt(foto.bauplan.zuschnitt), id);
  }
  assert.ok(mitPlan >= 1, 'mindestens die Null hat einen Bauplan');
});

// Die erlaubten label (LABEL_IM_BESTAND) und die Schilder auf der Karte (KENNWOERTER in app/kern/karte/karten-daten.ts)
// werden an zwei Stellen gepflegt; „Teleskopbild“ musste in beide (Code-Prüfung PR #159, Befund 9). Nur ein Foto
// bleibt ohne Schild.
test('jedes erlaubte label außer „Foto“ bekommt auf der Karte ein Schild', () => {
  for (const [label, imBestand] of Object.entries(LABEL_IM_BESTAND)) {
    if (label === 'Foto') assert.equal(fotoKennwort(imBestand), undefined, 'ein Foto bekommt kein Schild');
    else assert.ok(fotoKennwort(imBestand), `label „${label}“ (im Bestand „${imBestand}“) hat kein Kennwort`);
  }
});

// Bildschirmleser lesen `alt_de` deutsch vor (Ideen der kinder-redaktion, UNO und GPS, 15.12.2026). Feste Fälle und der Bestand.
test('alt_de zitiert keine englischen Aufschriften', () => {
  assert.equal(englischesZitat('Oben steht „Toward United Nations“.'), 'Toward United Nations');
  assert.equal(englischesZitat('Auf dem Schild steht „NEW YORK“.'), 'NEW YORK');
  assert.equal(englischesZitat('Darauf steht "the end".'), 'the end');
  assert.equal(englischesZitat('Oben stehen drei englische Wörter.'), null);
  assert.equal(englischesZitat('Das Schild sagt „Frieden für alle“.'), null, 'deutsches Zitat');
  assert.equal(englischesZitat('Auf der Kiste steht „NASA“.'), null, 'ein Name allein');
  assert.throws(() => pruefeVorschlag({karte: 'x', foto_id: 'x', commons_datei: 'x', author: 'x', license: 'x', license_url: 'x', source_page_url: 'x', alt_de: 'Oben steht „Toward United Nations“.'}, {fotos: {}, katalog: []}), /alt_de zitiert Englisch/);
  const funde = Object.entries(alleFotos).filter(([, foto]) => englischesZitat(foto.alt_de)).map(([id]) => id);
  assert.deepEqual(funde, []);
});
