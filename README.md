# Webengineering-Projekt – Tradingdaten Downloadcenter

Web-App, mit der man Kursdaten (Kerzen) von Kryptowährungen für einen Zeitraum als CSV-Datei herunterladen kann. Gebaut mit **Next.js**, **React** und **MUI**; die Daten kommen von der **Binance-API**.

## Starten

```bash
cd projekt
npm install
npm run dev      # http://localhost:3000
```

## Dateien

### Seiten (`projekt/app/`)
| Datei                     | Beschreibung 
| `layout.tsx`              | Grundgerüst jeder Seite: Header, Inhalt, Footer, MUI-Provider 
| `page.tsx`                | Startseite mit Übersicht der verfügbaren Märkte 
| `tradingdaten/page.tsx`   | Download-Seite mit dem Filterformular 
| `ueber/page.tsx`          | „Über das Projekt“-Seite 
| `api/kursdaten/route.ts`  | API-Endpunkt: holt Kerzen von Binance und liefert sie als CSV 
| `theme.ts`                | MUI-Theme (Feld-, Auswahl- und Menü-Styling, nutzt die CSS-Farbvariablen) 
| `globals.css`             | Globale Styles und Farbvariablen für Hell-/Dunkelmodus 

### Komponenten (`projekt/app/components/`)
| Datei | Beschreibung 
| `SiteHeader.tsx`      | Kopfzeile mit Logo, Navigation und Theme-Schalter 
| `ThemeToggle.tsx`     | Button zum Wechseln zwischen Hell- und Dunkelmodus (wird gespeichert) 
| `ThemeRegistry.tsx`   | Stellt das MUI-Theme allen Komponenten bereit 
| `MarketOverview.tsx`  | Marktkarten auf der Startseite inkl. Kategorie-Filter 
| `TradingFilter.tsx`   | Filterformular (Start-/Enddatum, Kerzengröße, Asset) und CSV-Download 
| `Footer.tsx`          | Fußzeile mit aktuellem Jahr 

### Sonstiges (`projekt/`)
| Datei             | Beschreibung 
| `public/logo.svg` | Logo der Seite 
| `public/app.js`   | Kleines Test-Skript, wird auf jeder Seite geladen 
| `next.config.ts`  | Next.js-Konfiguration (u. a. `cacheComponents`) 
| `package.json`    | Abhängigkeiten und npm-Skripte
| `eslint.config.mjs`, `tsconfig.json` | Linter- und TypeScript-Einstellungen 
