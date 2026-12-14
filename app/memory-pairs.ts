// Die zwölf Länder der Länder-Spiele an einer Stelle (Memory-PR, 14.12.2026): Länder-Memory (Land und Hauptstadt),
// Flaggen-Memory (Flagge und Land) und die Fragen zu Flaggen, Hauptstädten und Umrissen (app/advanced-games.tsx). Vorher
// standen sie zweimal in verschiedener Reihenfolge. Gespeicherte Runden tragen ihre Texte selbst (app/game-state.ts);
// eine Änderung hier ändert nur neue Runden. Die Reihenfolge zählt für die Vorschau im Spielplatz (Deutschland, Japan).
// Die Kartenbreite im Memory ist auf den längsten Namen gemessen („Deutschland“, tests/browser/umbruch.mjs).
export const LAENDER=[
 {iso:"DE",land:"Deutschland",hauptstadt:"Berlin"},{iso:"FR",land:"Frankreich",hauptstadt:"Paris"},{iso:"IT",land:"Italien",hauptstadt:"Rom"},
 {iso:"ES",land:"Spanien",hauptstadt:"Madrid"},{iso:"JP",land:"Japan",hauptstadt:"Tokio"},{iso:"AU",land:"Australien",hauptstadt:"Canberra"},
 {iso:"EG",land:"Ägypten",hauptstadt:"Kairo"},{iso:"BR",land:"Brasilien",hauptstadt:"Brasília"},{iso:"CA",land:"Kanada",hauptstadt:"Ottawa"},
 {iso:"IR",land:"Iran",hauptstadt:"Teheran"},{iso:"IN",land:"Indien",hauptstadt:"Neu-Delhi"},{iso:"KE",land:"Kenia",hauptstadt:"Nairobi"},
] as const;

export const MEMORY_PAIRS=LAENDER.map(({land,hauptstadt})=>[land,hauptstadt] as const);
