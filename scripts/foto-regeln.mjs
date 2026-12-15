// Bilder-Strang (BACKLOG Phase 1, Punkt 26): reine Prüfregeln für Bildvorschläge, ohne Netz und ohne Dateien.
// scripts/foto-einbau.mjs nutzt sie; tests/foto-regeln.test.mjs prüft sie.

// Die Größen, in denen jedes Foto auf der Seite liegt (srcset in app/world-media.tsx).
export const BREITEN = [320, 640, 960];
// Schmalere Originale gehen nur mit Begründung (Feld mindestbreite_ok) und nie unter dieser Breite.
export const MINDESTBREITE = 640;
// Eine dritte Größe lohnt erst, wenn sie deutlich breiter ist als 640 (sonst zwei fast gleiche Dateien offline).
export const DRITTE_BREITE_AB = Math.ceil(MINDESTBREITE * 1.15);

// Ordner unter public/world/ je Welt der Karte.
export const ORDNER_JE_WELT = {
  animals: 'animals', people: 'people', inventions: 'inventions',
  history: 'history', buildings: 'buildings', science: 'science',
};

// Feld label im Vorschlag → so steht es in app/world-photos.json. Das Kennwort auf der Karte
// leitet app/kern/karte/karten-daten.ts (fotoKennwort) daraus ab. Im Bestand heißt ein späteres Bildnis „Darstellung“.
export const LABEL_IM_BESTAND = {
  'Foto': 'Foto',
  'Spätere Darstellung': 'Darstellung',
  'Darstellung': 'Darstellung',
  'Historischer Druck': 'Historischer Druck',
  'Gemälde': 'Gemälde',
  'Rekonstruktion': 'Rekonstruktion',
  'Teleskopbild': 'Teleskopbild',
};

const PFLICHTFELDER = ['karte', 'foto_id', 'commons_datei', 'author', 'license', 'license_url', 'source_page_url', 'alt_de'];

// Ein Bildschirmleser liest `alt_de` mit deutscher Stimme vor; englische Wörter klingen dann nach Unsinn. Steht auf dem Bild
// eine fremde Aufschrift, sagt der Alt-Text, was dort steht („drei englische Wörter“), und die caption übersetzt
// (Zeitreise Z2, Nachtrag; „Toward United Nations“ im UNO-Entwurf, 15.12.2026). Erkannt wird ein Zitat in Anführungszeichen
// mit mindestens zwei Wörtern, von denen eines ein englisches Funktionswort ist, oder ganz in Großbuchstaben.
const ENGLISCH = new Set(['the', 'of', 'and', 'to', 'toward', 'towards', 'for', 'with', 'from', 'at', 'by', 'is', 'are', 'we', 'you', 'our', 'your', 'this', 'that', 'united', 'nations', 'states']);
export function englischesZitat(text) {
  for (const [, zitat] of String(text ?? '').matchAll(/[„"“]([^„"“”]+)[“”"]/g)) {
    const woerter = zitat.split(/[\s,.;:!?–-]+/).filter(Boolean);
    if (woerter.length < 2) continue;
    if (woerter.some(wort => ENGLISCH.has(wort.toLowerCase()))) return zitat;
    if (woerter.every(wort => /^[A-Z]{2,}$/.test(wort))) return zitat;
  }
  return null;
}

// Prüft einen Vorschlag gegen den Bestand. Gibt die Karte zurück oder wirft einen Fehler mit Grund.
// Neue Bilder brauchen eine neue Foto-ID. Mit neu_export wird ein vorhandenes Foto aus demselben Original
// größer neu gebaut; die Foto-ID bleibt dann, denn es ist dasselbe Bild.
export function pruefeVorschlag(vorschlag, {fotos, katalog}) {
  for (const feld of PFLICHTFELDER) {
    if (typeof vorschlag[feld] !== 'string' || !vorschlag[feld].trim()) throw new Error(`Feld ${feld} fehlt`);
  }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(vorschlag.foto_id)) throw new Error('foto_id ist keine kurze Kebab-ID');
  const zitat = englischesZitat(vorschlag.alt_de);
  if (zitat) throw new Error(`alt_de zitiert Englisch („${zitat}“); auf Deutsch sagen, was dort steht, und in der caption übersetzen`);
  if (vorschlag.label === 'KI-Bild') throw new Error('KI-Bilder kommen nicht über den Bilder-Strang');
  if (vorschlag.label != null && !Object.hasOwn(LABEL_IM_BESTAND, vorschlag.label)) throw new Error(`unbekanntes label „${vorschlag.label}“`);
  if (vorschlag.focus != null && !fokusGueltig(vorschlag.focus)) throw new Error(`focus „${vorschlag.focus}“ ist keine Angabe wie „50% 20%“`);
  if (vorschlag.zuschnitt != null) pruefeZuschnitt(vorschlag.zuschnitt);
  if (vorschlag.zeilen != null) pruefeZeilen(vorschlag.zeilen);
  if (vorschlag.commons_bearbeitung != null && !/^\S.*\.$/s.test(String(vorschlag.commons_bearbeitung).trim())) {
    throw new Error('commons_bearbeitung muss ein ganzer Satz mit Punkt am Ende sein');
  }
  pruefeLizenzLink(vorschlag.license, vorschlag.license_url);
  const karte = katalog.find(k => k.id === vorschlag.karte);
  if (!karte) throw new Error('Karte nicht im Katalog');
  if (!Object.hasOwn(ORDNER_JE_WELT, karte.category)) throw new Error(`kein Bildordner für Welt ${karte.category}`);
  if (commonsSeite(vorschlag.commons_datei) !== seitenName(vorschlag.source_page_url)) throw new Error('source_page_url passt nicht zu commons_datei');
  if (vorschlag.neu_export) {
    const alt = fotos[vorschlag.foto_id];
    if (!alt) throw new Error('neu_export braucht ein vorhandenes Foto mit dieser foto_id');
    if (karte.image !== vorschlag.foto_id) throw new Error('neu_export: die Karte zeigt dieses Foto nicht');
    if (seitenName(alt.source_page_url) !== seitenName(vorschlag.source_page_url)) throw new Error('neu_export nur aus demselben Original');
    // zeilen und zuschnitt holt ergaenzeNeuExport aus dem Feld bauplan des Fotoeintrags. Fehlt es dort, würde das Bild
    // still anders gebaut, etwa die Null wieder als langer Streifen (Code-Prüfung PR #159, Befund 3; Nachprüfung V1).
    const unserText = unsereBearbeitung(alt.transformations_de);
    if (/[Ii]n zwei Zeilen gesetzt \(/.test(unserText) && !vorschlag.zeilen) {
      throw new Error('neu_export: das Bild steht bisher in zwei Zeilen; zeilen angeben (der Fotoeintrag hat kein bauplan.zeilen)');
    }
    if (unserText.includes('Ausschnitt aus dem Original (') && !vorschlag.zuschnitt) {
      throw new Error('neu_export: das Bild ist bisher ein Ausschnitt; zuschnitt angeben (der Fotoeintrag hat kein bauplan.zuschnitt)');
    }
    if (!alterTextBleibt(alt, vorschlag)) {
      throw new Error('neu_export: der alte Bearbeitungstext hat eine ältere Form und ginge verloren; was davon bleibt, als commons_bearbeitung angeben (oder bearbeitung_alt_ok mit Grund)');
    }
  } else if (Object.hasOwn(fotos, vorschlag.foto_id)) {
    throw new Error('foto_id gibt es schon; Foto-IDs werden nie wiederverwendet');
  }
  return karte;
}

// Text für transformations_de: was auf Commons schon am Bild gemacht wurde (Feld commons_bearbeitung, z. B. ein
// Zuschnitt oder eine Restaurierung), dann was wir gemacht haben. Ein Neu-Export holt den Commons-Teil aus dem
// vorhandenen Eintrag (commonsBearbeitungAus), damit er beim Neubau nicht verloren geht.
export function bildBearbeitung(vorschlag, breiten) {
  const zahlen = breiten.length === 3 ? `${breiten[0]}, ${breiten[1]} und ${breiten[2]}` : `${breiten[0]} und ${breiten[1]}`;
  const schritte = [];
  if (vorschlag.zuschnitt) schritte.push(`Ausschnitt aus dem Original (${vorschlag.zuschnitt.grund})`);
  if (vorschlag.zeilen) schritte.push(`in zwei Zeilen gesetzt (${vorschlag.zeilen.grund}): Der rechte Teil steht unter dem linken, der freie Platz daneben hat die Papierfarbe des Bildes`);
  const vorne = schritte.length ? `${schritte.join(', dann ')}, dann ` : '';
  const rest = vorschlag.zuschnitt ? 'kein weiterer Beschnitt' : 'Bildinhalt nicht beschnitten';
  const unser = `${vorne[0]?.toUpperCase() ?? ''}${vorne.slice(1)}${vorne ? 'p' : 'P'}roportional auf ${zahlen} Pixel Breite verkleinert und als WebP gespeichert; ${rest}, keine KI-Bildänderung.`;
  const commons = vorschlag.commons_bearbeitung?.trim();
  if (!commons) return unser;
  return `${commons} Von uns ${vorne ? `bearbeitet: ${unser}` : `${unser[0].toLowerCase()}${unser.slice(1)}`}`;
}

// Unser eigener Teil enthält nie „ Von uns “; darum zählt die letzte Stelle (der Commons-Satz darf es enthalten).
export function commonsBearbeitungAus(transformations) {
  const stelle = String(transformations ?? '').lastIndexOf(' Von uns ');
  return stelle > 0 ? transformations.slice(0, stelle) : undefined;
}

// Unser Teil des Bearbeitungstexts: alles ab dem letzten „ Von uns “, ohne Commons-Teil der ganze Text.
export function unsereBearbeitung(transformations) {
  const text = String(transformations ?? '');
  const stelle = text.lastIndexOf(' Von uns ');
  return stelle > 0 ? text.slice(stelle) : text;
}

// Zuschnitt und zwei Zeilen lassen sich aus dem fertigen Bild nicht zurückrechnen. Darum stehen sie als bauplan im
// Fotoeintrag; ein Neubau nimmt sie von dort (Code-Nachprüfung PR #159, V1: der Bauplan der Null lag nur im Scratchpad).
export function bauplanAus(vorschlag) {
  const plan = Object.fromEntries(['zuschnitt', 'zeilen'].filter(f => vorschlag[f]).map(f => [f, vorschlag[f]]));
  return Object.keys(plan).length ? plan : undefined;
}

// Ein Neu-Export braucht nur foto_id, karte und neu_export: alles Übrige kommt aus dem vorhandenen Eintrag,
// auch der Commons-Teil der Bearbeitung.
export function ergaenzeNeuExport(vorschlag, fotos) {
  const alt = vorschlag.neu_export ? fotos[vorschlag.foto_id] : null;
  if (!alt) return vorschlag;
  const felder = ['author', 'license', 'license_url', 'source_page_url', 'alt_de', 'caption', 'fit', 'focus', 'label'];
  const vomBestand = Object.fromEntries(felder.filter(f => alt[f] != null).map(f => [f, alt[f]]));
  const commonsBearbeitung = commonsBearbeitungAus(alt.transformations_de);
  if (commonsBearbeitung) vomBestand.commons_bearbeitung = commonsBearbeitung;
  Object.assign(vomBestand, bauplanAus(alt.bauplan ?? {}));
  const seite = decodeURIComponent(new URL(alt.source_page_url).pathname.replace(/^\/wiki\//, ''));
  return {commons_datei: seite, ...vomBestand, ...vorschlag};
}

// Ältere Einträge haben andere Bearbeitungstexte, manche mit einem eigenen Satz („Der bereits vorhandene
// Commons-Ausschnitt bleibt erhalten.“). Ein Neu-Export darf ihn nicht still verlieren (Code-Prüfung PR #157, S1):
// Er geht nur, wenn der alte Text unsere heutige Form hat oder der Vorschlag selbst sagt, was bleibt.
function alterTextBleibt(alt, vorschlag) {
  const alterText = String(alt.transformations_de ?? '');
  if (!alterText || alterText.includes(' Von uns ')) return true;
  if (vorschlag.commons_bearbeitung != null) return true;
  if (typeof vorschlag.bearbeitung_alt_ok === 'string' && vorschlag.bearbeitung_alt_ok.trim().length > 10) return true;
  const alteBreiten = (alt.variants ?? []).map(v => v.width);
  return alteBreiten.length >= 2 && alterText === bildBearbeitung({zuschnitt: vorschlag.zuschnitt, zeilen: vorschlag.zeilen}, alteBreiten);
}

// Vergleicht den Vorschlag mit dem, was Commons heute sagt: Lizenz, Breite, Urheber. Gibt zurück, wie der Urheber
// passt, für die Ausgabe von --nur-pruefen (eine Ausnahme heißt dort nicht mehr „Urheber passt“, Nachprüfung PR #156, H6).
export function vergleicheCommons(vorschlag, commons) {
  const commonsLizenz = lizenzArt(commons.lizenz);
  if (!commonsLizenz) throw new Error(`Lizenz bei Commons nicht erlaubt: „${commons.lizenz}“`);
  const vorgeschlagen = lizenzArt(vorschlag.license);
  if (!vorgeschlagen) throw new Error(`Lizenz im Vorschlag nicht erlaubt: „${vorschlag.license}“`);
  if (commonsLizenz !== vorgeschlagen) throw new Error(`Lizenz weicht ab: Vorschlag „${vorschlag.license}“, Commons „${commons.lizenz}“`);
  zielBreiten(commons.breite, vorschlag.mindestbreite_ok);
  const autor = vereinfacht(vorschlag.author);
  const commonsAutor = vereinfacht(commons.urheber);
  const passt = autor && commonsAutor && (enthaeltWoerter(commonsAutor, autor) || enthaeltWoerter(autor, commonsAutor));
  if (!passt && !vorschlag.autor_abweichung_ok) {
    throw new Error(`Urheber weicht ab: Vorschlag „${vorschlag.author}“, Commons „${commons.urheber}“ (sonst autor_abweichung_ok mit Begründung)`);
  }
  return passt ? 'Urheber passt' : `Urheber weicht ab, Ausnahme: ${vorschlag.autor_abweichung_ok}`;
}

// Die Breiten, in denen ein Foto gebaut wird. Nie hochskalieren: Ein schmaleres Original (ab 640 px, nur mit
// Begründung) endet bei seiner eigenen Breite, z. B. 320, 640, 800.
export function zielBreiten(originalBreite, mindestbreiteOk) {
  if (originalBreite >= BREITEN.at(-1)) return [...BREITEN];
  if (!mindestbreiteOk) throw new Error(`Original nur ${originalBreite} px breit (mindestens ${BREITEN.at(-1)}, sonst mindestbreite_ok mit Begründung)`);
  if (originalBreite < MINDESTBREITE) throw new Error(`Original nur ${originalBreite} px breit, zu klein auch mit mindestbreite_ok (mindestens ${MINDESTBREITE})`);
  return originalBreite < DRITTE_BREITE_AB ? [320, MINDESTBREITE] : [320, MINDESTBREITE, originalBreite];
}

// Der Lizenz-Link muss zur Lizenz passen, z. B. CC BY-SA 4.0 → creativecommons.org/licenses/by-sa/4.0/.
// Gemeinfreie Bilder verweisen oft auf die Erklärung der Behörde (NASA, NPS), darum dort nur https.
export function pruefeLizenzLink(license, licenseUrl) {
  const art = lizenzArt(license);
  if (!art) return;
  const url = String(licenseUrl ?? '');
  let passt;
  if (art === 'cc0') passt = /^https:\/\/creativecommons\.org\/publicdomain\/zero\/1\.0(\/|$)/.test(url);
  else if (art === 'gemeinfrei') passt = /^https:\/\/\S+$/.test(url);
  else {
    const [, typ, version] = art.match(/^cc (by(?:-sa)?) (\d(?:\.\d)?)$/);
    passt = new RegExp(`^https://creativecommons\\.org/licenses/${typ}/${version.replace('.', '\\.')}(/|$)`).test(url);
  }
  if (!passt) throw new Error(`license_url passt nicht zur Lizenz „${license}“: ${url}`);
}

// Ganze Wörter: „ji elle“ steckt in „photo ji elle“, „ann“ aber nicht in „joanne“.
function enthaeltWoerter(text, teil) {
  return (' ' + text + ' ').includes(' ' + teil + ' ');
}

// Ordnet einen Lizenznamen einer erlaubten Art zu, z. B. „cc by-sa 4.0“ oder „gemeinfrei“; sonst null.
export function lizenzArt(name) {
  const text = String(name ?? '').toLowerCase().replace(/[_\s]+/g, ' ').trim();
  if (!text) return null;
  if (/\b(nc|nd)\b|non-?commercial|no ?deriv/.test(text)) return null;
  if (/^cc0\b|^cc zero|public domain dedication/.test(text)) return 'cc0';
  const cc = text.match(/^cc[ -]by(-sa)?[ -]?(\d(?:\.\d)?)/);
  if (cc) return `cc by${cc[1] ?? ''} ${cc[2]}`;
  if (/^(public domain|gemeinfrei|pd\b|pd-)|^no restrictions/.test(text)) return 'gemeinfrei';
  return null;
}

// Kleinbuchstaben ohne Akzente und Satzzeichen, damit „Ji-Elle“ und „ji elle“ gleich sind.
export function vereinfacht(text) {
  return String(text ?? '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

// CSS object-position wie „50% 20%“: wo im Bild der wichtige Teil liegt, wenn der Kartenkopf zuschneidet.
export function fokusGueltig(fokus) {
  const teile = String(fokus).match(/^(\d{1,3})% (\d{1,3})%$/);
  return Boolean(teile) && Number(teile[1]) <= 100 && Number(teile[2]) <= 100;
}

// Ein Ausschnitt aus dem Original in Anteilen (0 bis 1), z. B. {links: 0.3, oben: 0, breite: 0.4, hoehe: 1}.
export function pruefeZuschnitt(z) {
  const felder = ['links', 'oben', 'breite', 'hoehe'];
  if (!z || typeof z !== 'object' || !felder.every(f => typeof z[f] === 'number' && z[f] >= 0 && z[f] <= 1)) {
    throw new Error('zuschnitt braucht links, oben, breite und hoehe als Anteile zwischen 0 und 1');
  }
  if (z.breite === 0 || z.hoehe === 0 || z.links + z.breite > 1.0001 || z.oben + z.hoehe > 1.0001) throw new Error('zuschnitt liegt nicht ganz im Bild');
}

// Ein sehr breites Bild (z. B. ein Zahlenstreifen) in zwei Zeilen: Es wird bei schnitt (Anteil der Breite) senkrecht
// geteilt, der rechte Teil kommt links bündig unter den linken. So wird es am Handy doppelt so groß. abstand ist die
// Lücke zwischen den Zeilen als Anteil der Zeilenhöhe. Den Schnitt zwischen zwei Zeichen setzen und am Bild prüfen.
export function pruefeZeilen(z) {
  if (!z || typeof z !== 'object' || typeof z.schnitt !== 'number' || z.schnitt < 0.2 || z.schnitt > 0.8) {
    throw new Error('zeilen braucht schnitt als Anteil der Breite zwischen 0.2 und 0.8');
  }
  const fremd = Object.keys(z).filter(k => !['schnitt', 'grund', 'abstand'].includes(k));
  if (fremd.length) throw new Error(`zeilen kennt nur schnitt, grund und abstand, nicht ${fremd.join(', ')}`);
  if (typeof z.grund !== 'string' || !z.grund.trim()) throw new Error('zeilen braucht einen grund');
  if (z.abstand != null && (typeof z.abstand !== 'number' || z.abstand < 0 || z.abstand > 0.5)) throw new Error('zeilen.abstand ist ein Anteil der Zeilenhöhe zwischen 0 und 0.5');
}

// Breite nach dem Setzen in zwei Zeilen: die breitere der beiden Zeilen (gleich gerundet wie beim Bauen).
export function zeilenBreite(breite, zeilen) {
  const links = Math.round(breite * zeilen.schnitt);
  return Math.max(links, breite - links);
}

function commonsSeite(datei) {
  return datei.trim().replaceAll(' ', '_');
}

function seitenName(adresse) {
  const pfad = new URL(adresse).pathname;
  if (!pfad.startsWith('/wiki/')) return '';
  return decodeURIComponent(pfad.slice('/wiki/'.length)).replaceAll(' ', '_');
}
