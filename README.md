<img src="public/assets/icons/icon-192x192.png" alt="" width="96" />

# MakroCalculator

Berechnet täglichen Energiebedarf, Makronährstoffe und BMI und zeigt den Gewichtsverlauf.
Installierbar, offline nutzbar, ohne Datenübertragung: Alle Eingaben bleiben im Browser.

Live: https://danny4927.github.io/MakroCalculatorPWA/

![Startseite, Ergebnis und BMI-Rechner](docs/uebersicht.png)

![Gewichtsverlauf hell und dunkel](docs/verlauf.png)

## Technik

Angular 22 mit Standalone Components, Signals, Signal Forms und ohne zone.js. Oberfläche mit
Angular Material 3 (hell und dunkel). Unit-Tests mit Vitest, End-to-End-Tests mit Playwright.

| Ordner                         | Inhalt                                                        |
| ------------------------------ | ------------------------------------------------------------- |
| `src/app/energy`               | Energiebedarf in drei Schritten                               |
| `src/app/bmi`                  | BMI-Rechner                                                   |
| `src/app/history`              | Gewichtsverlauf mit Diagrammen (reines SVG)                   |
| `src/app/services/calculation` | Formeln (`calculation.ts`) und daraus abgeleitete Signals     |
| `src/app/services/profile`     | Eingaben, die sich beide Rechner teilen                       |
| `src/app/services/history`     | Einträge, gleitender Durchschnitt, CSV                        |
| `src/app/services/storage`     | Speichern im `localStorage`                                   |
| `e2e`                          | Tests gegen den Produktionsbuild unter `/MakroCalculatorPWA/` |

## Berechnung

- **Grundumsatz:** `Faktor × Gewicht + Konstante`, je nach Geschlecht und Altersgruppe
- **Energiebedarf:** Grundumsatz × Aktivitätsfaktor (PAL)
- **Ziel:** Abnehmen −15 %, Halten, Zunehmen +10 %. Abnehmen ist für 10- bis 18-Jährige und bei
  Untergewicht gesperrt.
- **Makronährstoffe** (Kohlenhydrate/Fett/Eiweiß): ausgewogen 50/30/20, eiweißreich 40/30/30, Low
  Carb 25/45/30 oder Eiweiß in g pro kg Körpergewicht (höchstens 40 % der Energie, 30 % Fett)
- **7-Tage-Durchschnitt:** Mittel der Tagesmittel aus den letzten 7 Kalendertagen, fehlende Tage
  zählen nicht mit
- **CSV-Import:** liest eigene Exporte und die der App „Renpho Health“ (Gewicht in kg), auch
  mit mehreren Messungen am Tag. Gleiches Datum und gleiche Uhrzeit (Minute) ersetzt den Eintrag.
- **BMI:** Gewicht (kg) / Größe (m)², eingeordnet nach WHO für Erwachsene

## Entwicklung

Benötigt Node.js 22.22.3 oder neuer (22er-Reihe), 24.15 oder neuer, oder 26.

```bash
npm ci
npm start              # http://localhost:4200
npm test               # Unit-Tests
npm run lint
npm run format
npm run build
```

End-to-End-Tests, beim ersten Mal mit Browser-Installation:

```bash
npx playwright install chromium
npm run e2e
npx playwright show-report
```

## Logo

Das M ist ein einziger Strich, geteilt wie die Makronährstoffe: 50 % Kohlenhydrate (weiß), 30 % Fett
(gelb), 20 % Eiweiß (hellblau). Quelle ist `public/assets/icons/logo.svg`. Nach einer Änderung
erzeugt `npm run icons` daraus alle Icons und das Favicon.

## Veröffentlichen

Jeder Push auf `master` wird nach bestandenen Prüfungen automatisch veröffentlicht (Job `deploy` in
`.github/workflows/ci.yml`). Von Hand geht es mit `npm run deployGh`: Das baut die App und lädt sie in
den Branch `gh-pages`.
