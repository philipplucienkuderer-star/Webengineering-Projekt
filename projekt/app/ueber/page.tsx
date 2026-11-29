import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Über",
};

export default function AboutPage() {
  return (
    <main className="page-content about-page" aria-labelledby="filter-titel">
      <header className="download-hero">
        <h1>Über das Projekt</h1>
        <p>Das Ziel dieser Webseite ist es den Zugang von Chartdaten zu vereinfachen.
            Jeder sollte die Möglichkeit haben leicht an formatierte Kursdaten zu kommen, egal ob professioneller Trader (Wie wir), Studenten oder alle die automatisierte Datenverarbeitung betreiben wollen</p>
      </header>
    </main>
  );
}
