# Webengineering-Projekt

Tradingdaten Downloadcenter: Kursdaten (Kerzen) von Kryptowährungen für einen frei wählbaren Zeitraum als CSV-Datei herunterladen.

Technik: Next.js, React, MUI. Datenquelle: Binance-API.


## Starten

```bash
cd projekt
npm install
npm run dev
```

Danach im Browser öffnen: http://localhost:3000


## Dateien

### Seiten

- **`projekt/app/layout.tsx`**
  Grundgerüst jeder Seite (Header, Inhalt, Footer).

- **`projekt/app/page.tsx`**
  Startseite mit der Übersicht der verfügbaren Märkte.

- **`projekt/app/tradingdaten/page.tsx`**
  Download-Seite mit dem Filterformular.

- **`projekt/app/ueber/page.tsx`**
  Seite „Über das Projekt“.

- **`projekt/app/api/kursdaten/route.ts`**
  API-Endpunkt: holt die Kerzen von Binance und gibt sie als CSV zurück.

- **`projekt/app/globals.css`**
  Globale Styles und Farben für Hell- und Dunkelmodus.

### Komponenten

- **`projekt/app/components/SiteHeader.tsx`**
  Kopfzeile mit Logo, Navigation und Theme-Schalter.

- **`projekt/app/components/ThemeToggle.tsx`**
  Button zum Wechseln zwischen Hell- und Dunkelmodus.

- **`projekt/app/components/MarketOverview.tsx`**
  Marktkarten auf der Startseite mit Kategorie-Filter.

- **`projekt/app/components/TradingFilter.tsx`**
  Filterformular (Startdatum, Enddatum, Kerzengröße, Asset) und CSV-Download.

- **`projekt/app/components/Footer.tsx`**
  Fußzeile mit aktuellem Jahr.

### Sonstiges

- **`projekt/public/logo.svg`**
  Logo der Seite.

- **`projekt/public/app.js`**
  Kleines Test-Skript, wird auf jeder Seite geladen.

- **`projekt/next.config.ts`**
  Next.js-Einstellungen.

- **`projekt/package.json`**
  Abhängigkeiten und npm-Befehle.

- **`projekt/tsconfig.json`**, **`projekt/eslint.config.mjs`**
  TypeScript- und Linter-Einstellungen.
