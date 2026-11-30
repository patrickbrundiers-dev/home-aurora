# Aurora – UI & Design verbessern

Stand: 30.11.2026 (Build pz48). Grundlage: alle Ansichten und Fenster von Handy (412 × 915) und Wandtablet (1280 × 800), gerendert mit `node scripts/render-test.mjs --shots`, plus eine Auswertung von `src/core/03-styles.js`, `src/core/05-styles-2.js` und `src/wide.js`.

Aurora sieht schon sehr hochwertig aus: dunkles Glas, ruhige Farbverläufe, große, dünne Zahlen. Die Vorschläge unten machen das Design **ruhiger, lesbarer und einfacher zu pflegen**, ohne den Look zu ändern. Sie sind nach Nutzen sortiert; jeder Punkt ist ein eigener, kleiner PR.

Legende: **Aufwand** S = unter 1 h, M = ein Abend, L = mehrere Abende.

---

## Kurzüberblick

| # | Vorschlag | Wo | Aufwand | Nutzen |
|---|-----------|----|---------|--------|
| 1 | Design-Tokens für Farben, Schrift, Radien, Abstände | alle | L | Basis für alles Weitere, auch für Themes (Weihnachten) |
| 2 | Abgeschnittene Inhalte beheben | Tablet Start, Bildschirmschoner | S | sofort sichtbar |
| 3 | Kopfbereich auf dem Handy entschlacken | Handy Start | M | Uhr/Übersicht wieder „above the fold“ |
| 4 | Hinweise im Heizungsfenster ordnen | Heizung | M | weniger bunte Textliste |
| 5 | Kontrast der dritten Textfarbe anheben | alle | S | Lesbarkeit aus 2–3 m |
| 6 | Einheitliche Zahlen-Darstellung | Bad, Strom, Räume | S | ruhigeres Bild |
| 7 | Farben mit fester Bedeutung | alle | M | man erkennt Zustände ohne zu lesen |
| 8 | Sparmodus für Effekte (Tablet) | Tablet | M | flüssiger, weniger Akku/Wärme |
| 9 | Barrierefreiheit: Beschriftungen, Fokus | alle | M | Bedienung per Screenreader/Tastatur |
| 10 | Kleinere Feinschliffe | diverse | S | Politur |

---

## 1. Design-Tokens statt Einzelwerten (Priorität hoch)

**Befund**

- In den Styles stehen rund **300 verschiedene Farbwerte** direkt im CSS (z. B. `#5eead4` 37×, `#fb923c` 23×, `#fbbf24` 20×). Nur 16 davon sind als Variable (`--acc`, `--warm`, …) definiert.
- Es gibt **über 30 Schriftgrößen**, darunter viele Halbpixel-Stufen: 9 / 9,5 / 10 / 10,5 / 11 / 11,5 / 12 / 12,5 / 13 / 13,5 / 14 / 14,5 / 15 / 16 / 17 / 19 / 20 / 21 / 22 / 24 …
- Es gibt **rund 20 verschiedene Eckenradien** (2 bis 28 px, dazu 99 px und 999 px für Pillen).
- Der helle Modus (`.app.light`) muss deshalb viele Stellen einzeln überschreiben (`03-styles.js`, Zeilen ~257–264), und neue Komponenten sehen im hellen Modus schnell falsch aus.

**Vorschlag**

Ein kleiner, fester Satz Variablen in `:host`, auf den alle Komponenten zeigen:

```css
:host{
  /* Farben mit Bedeutung */
  --c-accent:#5eead4; --c-accent-2:#818cf8;
  --c-warn:#fbbf24;   --c-heat:#fb923c;   --c-bad:#fb7185;
  --c-ok:#34d399;     --c-info:#7dd3fc;   --c-cold:#38bdf8;
  /* Flächen */
  --surface-1:rgba(var(--wh),.06); --surface-2:rgba(var(--wh),.1); --surface-3:rgba(var(--wh),.16);
  /* Schrift: 7 Stufen */
  --fs-xs:11px; --fs-sm:12.5px; --fs-md:14px; --fs-lg:16px; --fs-xl:20px; --fs-2xl:26px; --fs-hero:clamp(64px,9vw,112px);
  /* Radien: 4 Stufen */
  --r-sm:10px; --r-md:14px; --r-lg:20px; --r-xl:28px; --r-pill:999px;
  /* Abstände: 4er-Raster */
  --sp-1:4px; --sp-2:8px; --sp-3:12px; --sp-4:16px; --sp-5:20px; --sp-6:24px;
}
```

**Umsetzung**: schrittweise, Datei für Datei. Erst die häufigsten Werte per Suchen/Ersetzen auf Variablen umstellen (Farben → Schriftgrößen → Radien), nach jedem Schritt `render-test` mit `--shots` und Vorher/Nachher vergleichen. Das Aussehen ändert sich dabei kaum; Halbpixel-Größen rücken auf die nächste Stufe.

**Warum zuerst**: Ein saisonales Theme (z. B. Weihnachten vom 1. Advent bis 6. Januar), der helle Modus und künftige Farbanpassungen werden dann zu ein paar Zeilen Variablen statt zu Dutzenden Einzel-Overrides.

---

## 2. Abgeschnittene Inhalte beheben (Priorität hoch, schnell)

**Tablet, Startseite – Raumkacheln** (`wide.js`, Kachel „Räume“): Die dritte Zeile jeder Kachel (Luftfeuchte, Lichter, „heizt“) ist halb abgeschnitten. Vorschlag: Kachel mit `min-height` statt fester Höhe, oder die dritte Zeile auf eine Zeile mit Symbolen kürzen und Luftfeuchte nur zeigen, wenn sie auffällig ist (unter 40 % oder über 60 %).

**Tablet, Kopfleiste**: Bei vielen Hinweisen läuft die Chip-Leiste rechts aus dem Bild (ein Chip zeigt nur noch „T“). Vorschlag: rechts einen weichen Ausblend-Verlauf (`mask-image`) als Hinweis auf Scrollen, und Chips nach Wichtigkeit sortieren (Fehler → Warnung → Info → Szenen), damit das Wichtige nie hinten landet.

**Bildschirmschoner (Tablet)**: Bei vielen Hinweisen reicht die Höhe von 800 px nicht; die letzte Chip-Reihe wird abgeschnitten. Vorschlag: Uhr bei mehr als 4 Chips etwas kleiner (`clamp` an der Höhe statt der Breite ausrichten) und höchstens 5 Chips zeigen, Rest als „+3 weitere“.

---

## 3. Kopfbereich auf dem Handy entschlacken

**Befund**: Auf dem Handy stehen über der Begrüßung drei Reihen: Fehlermeldung, Status-Chips (Batterien, Druck …) und Szenen (Gute Nacht, TV schauen …). Uhr und Tageszusammenfassung rutschen dadurch nach unten.

**Vorschlag**

- Fehler und Status in **eine** Reihe zusammenführen (wichtigster Hinweis ausgeschrieben, Rest als Zähler „+2“, Tippen öffnet die Liste).
- Szenen-Chips unter die Begrüßungskarte verschieben oder in die Schnellaktionen.
- Ziel: Auf dem Handy sind Uhr, Zusammenfassung und Personen ohne Scrollen sichtbar.

---

## 4. Hinweise im Heizungsfenster ordnen

**Befund**: Unter dem Regler steht eine lange Liste farbiger Textzeilen (gelb, blau, rot, grau) ohne Symbole und ohne Gruppierung. Man muss jede Zeile lesen, um zu wissen, was wichtig ist.

**Vorschlag**

- Jede Zeile als kleine Zeile mit Symbol links (Warnung, Info, Fenster, Sensor) und gedämpftem Text; nur das Symbol trägt die Farbe.
- Reihenfolge: Probleme (rot/gelb) zuerst, danach Status, zuletzt Erklärungen („Mit – / + wechselt …“).
- Ab vier Hinweisen: die ersten drei zeigen, Rest unter „Weitere Hinweise“ einklappen.
- Erklärtexte wie „Mit – / + wechselt die Heizung auf Manuell“ nur einmal pro Gerät zeigen oder als ⓘ neben den Tasten.

---

## 5. Kontrast der dritten Textfarbe

**Befund**: `--tx3` ist Weiß mit 38 % Deckkraft. Auf dem dunklen Hintergrund ergibt das ein Kontrastverhältnis von etwa 3,4 : 1. Es wird für die kleinen Überschriften in Großbuchstaben (11 px, z. B. „RÄUME“, „TERMINE“) und für Untertitel genutzt. Am Wandtablet aus zwei, drei Metern ist das kaum lesbar. Empfohlen sind mindestens 4,5 : 1 für kleinen Text.

**Vorschlag**: `--tx3` auf etwa 52 % anheben (`rgba(244,247,255,.52)`, ergibt etwa 5,3 : 1) und die Kartenüberschriften von 11 px auf 12 px. Im hellen Modus entsprechend `rgba(15,23,42,.58)`. Gleiches gilt für die inaktiven Symbole in der Seitennavigation.

---

## 6. Einheitliche Zahlen-Darstellung

**Befund**

- Große Zahlen sind meist weiß und dünn (Gewicht 200). Ausnahmen: Strom (132 W) in Türkis, Badtemperatur (20,7) in kräftigem Grün, Bad-Status als großes Wort.
- Lange Dauern werden in Stunden angezeigt („seit 7985 Std. 49 Min.“), statt ab 24 h in Tagen.

**Vorschlag**

- Große Zahlen immer in `--tx`; Farbe nur über einen kleinen Punkt oder Balken daneben (wie bei den Temperaturringen).
- `_sinceMin()` in `16-einstellungen-bildschirmschoner.js` ab 24 h als „seit 2 Tagen“, ab 7 Tagen als „seit 3. Nov.“ ausgeben.
- `tabular-nums` (`font-variant-numeric`) für alle Zahlen, die sich laufend ändern (Uhr, Watt, Prozent), damit nichts springt.

---

## 7. Farben mit fester Bedeutung

**Befund**: Grün steht mal für „Temperatur angenehm“ (Ringe, Heizungsbogen), mal für „OK“ (Häkchen), mal für Strom. Orange steht für „heizt“, aber auch für die Ein/Aus-Taste der Heizung, auch wenn sie nicht heizt. Gelb steht für Warnung und für Lichter.

**Vorschlag** einer festen Zuordnung (passt zu Punkt 1):

| Bedeutung | Farbe | Beispiele |
|-----------|-------|-----------|
| Akzent / Auswahl | Türkis `--c-accent` | aktiver Reiter, Schalter an |
| Wärme / heizt | Orange `--c-heat` | „Heizt gerade“, Heizungsbogen während des Heizens |
| Licht | Warmgelb (heller als Warnung) | Lichter an |
| Warnung | Bernstein `--c-warn` | Batterie schwach, Gerät fehlt |
| Fehler | Rosa-Rot `--c-bad` | Druckerfehler, Sensor offline |
| Kälte / Wasser / Info | Hellblau `--c-info` | Luftfeuchte, Regen, Frost |
| OK | Grün `--c-ok` | erledigt, alles zu |

Die Ein/Aus-Taste der Heizung wäre dann neutral, solange nicht geheizt wird.

---

## 8. Sparmodus für Effekte (Wandtablet)

**Befund**: Jede Karte nutzt `backdrop-filter: blur(26px)`, dazu vier große, unscharfe, animierte Hintergrund-Blobs und den Regen-Canvas. Auf einem Tab A9+ im Dauerbetrieb kostet das Rechenzeit, Akku und Wärme.

**Vorschlag**: In den Einstellungen unter „Darstellung“ einen Schalter **„Effekte reduzieren“** (pro Gerät, wie Putzplan/Einkauf per localStorage). Er schaltet Blur auf eine halbtransparente Fläche um, hält die Blobs an und blendet den Regen aus. Im Bildschirmschoner automatisch an. `scripts/render-test.mjs --perf` kann den Unterschied messen.

---

## 9. Barrierefreiheit

- Von rund 250 Schaltflächen haben nur etwa 46 Stellen eine `aria-label`/`role`. Reine Symbol-Tasten (Navigation, +/−, Schließen, Ein/Aus) brauchen eine Beschriftung.
- Sichtbaren Fokusrahmen ergänzen (`:focus-visible{outline:2px solid var(--c-accent);outline-offset:2px}`), damit man mit Tastatur/Fernbedienung sieht, wo man ist.
- Kleine Chips auf dem Handy sind teils nur ~30 px hoch; Tippfläche mindestens 40 px (Innenabstand vergrößern, Optik bleibt).
- `prefers-reduced-motion` wird schon beachtet – gut.

---

## 10. Kleinere Feinschliffe

- **Raumkarten (Räume)**: Alle Temperaturkurven sind grün; die Kurvenfarbe könnte der Temperatur folgen (kühl blau → angenehm grün → warm orange), dann sieht man ohne Zahl, welcher Raum aus der Reihe fällt.
- **Klima-Ansicht (Tablet)**: Die sechs großen Regler füllen jeweils eine halbe Bildschirmhöhe; die zweite Reihe ist abgeschnitten. Eine kompaktere Variante (kleinerer Bogen, Tasten neben dem Bogen) würde alle Räume auf einen Blick zeigen.
- **Einstellungen**: Die Segmentschalter füllen die ganze Breite, auch bei zwei Optionen („An / Aus“). Für Ja/Nein einen normalen Schalter verwenden, Segmente nur ab drei Optionen.
- **Bad-Status**: Fällt die Übersetzung durch Home Assistant aus, steht der Rohwert (z. B. „shower“) groß da. Eine kleine Fallback-Tabelle (free → Frei, shower → Dusche, toilet → WC) verhindert das.
- **Leere Zustände**: Einheitlicher Text mit Symbol („Keine Termine heute“, „Liste ist leer“) statt leerer Kacheln.

---

## Vorgehen

1. Punkt 2 und 5 als schnelle Verbesserungen zuerst (je ein kleiner PR).
2. Punkt 1 (Tokens) in mehreren kleinen PRs, jeweils mit Vorher/Nachher-Screenshots von Handy und Tablet. Ein saisonales Theme kann danach einfach die Token-Werte überschreiben.
3. Danach 3, 4, 6, 7 nach Wunsch; 8–10 nebenbei.

Jede Änderung wie gewohnt in `src/`, dann `node scripts/build.mjs`, `node scripts/render-test.mjs --chaos` und Screenshots prüfen.
