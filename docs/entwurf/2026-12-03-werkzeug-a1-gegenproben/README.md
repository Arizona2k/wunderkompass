# Gegenprobe aus Werkzeug-PR A1

Vorlage für `scripts/gegenprobe.mjs` (Bauplan, A6). Gesichert am 07.12.2026, weil das Arbeitsprotokoll beim Chatwechsel verloren geht ([Vorausdenken A1](../2026-12-03-technik-vorausdenken-a1.md), Vorschlag 3).

- `gegenprobe-a1.py` baut 34 absichtliche Fehler in die CI-Skripte und Workflows von A1 ein, je mit dem Test, der dann rot werden muss. Vorher läuft der unveränderte Stand dreimal grün.
- Nur in einer Kopie des Repositorys starten: `python3 -I gegenprobe-a1.py <kopie>`. Das Skript wechselt in diesen Ordner, ändert dort je eine Datei und stellt sie nach dem Testlauf wieder her.
- `ergebnis.txt` ist die Ausgabe des letzten Laufs vor PR #137: 33 der 34 Fehler vom erwarteten Test erkannt; der 34. ist eine bekannte Lücke (Tausch ohne `|| return 0`, im Skript als erwartet markiert).
