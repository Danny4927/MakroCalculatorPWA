# MakroCalculator

Berechnet täglichen Energiebedarf, Makronährstoffe und BMI. Installierbar, offline nutzbar, ohne
Datenübertragung: Alle Eingaben bleiben im Browser.

Live: https://danny4927.github.io/MakroCalculatorPWA/

![Startseite, Ergebnis und BMI-Rechner](docs/uebersicht.png)

## Technik

Angular 22 mit Standalone Components, Signals, Signal Forms und ohne zone.js. Oberfläche mit
Angular Material 3 (hell und dunkel). Unit-Tests mit Vitest, End-to-End-Tests mit Playwright.

| Ordner                         | Inhalt                                                        |
| ------------------------------ | ------------------------------------------------------------- |
| `src/app/energy`               | Energiebedarf in drei Schritten                               |
| `src/app/bmi`                  | BMI-Rechner                                                   |
| `src/app/services/calculation` | Formeln (`calculation.ts`) und daraus abgeleitete Signals     |
| `src/app/services/profile`     | Eingaben, die sich beide Rechner teilen                       |
| `e2e`                          | Tests gegen den Produktionsbuild unter `/MakroCalculatorPWA/` |

## Berechnung

- **Grundumsatz:** `Faktor × Gewicht + Konstante`, je nach Geschlecht und Altersgruppe
- **Energiebedarf:** Grundumsatz × Aktivitätsfaktor (PAL)
- **Makronährstoffe:** 50 % Kohlenhydrate, 30 % Fett, 20 % Eiweiß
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

## Veröffentlichen

```bash
npm run deployGh
```

Baut die App und lädt sie in den Branch `gh-pages`.
