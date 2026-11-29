import type { Metadata } from "next";
import { Suspense } from "react";
import TradingFilter from "../components/TradingFilter";

export const metadata: Metadata = {
  title: "Tradingdaten",
};

type TradingDataPageProps = {
  searchParams: Promise<{ asset?: string | string[] }>;
};

async function TradingDataContent({
  searchParams,
}: TradingDataPageProps) {
  const params = await searchParams;
  const asset = Array.isArray(params.asset) ? params.asset[0] : params.asset;

  return (
    <>
      <TradingFilter initialAsset={asset} />
    </>
  );
}

export default function TradingDataPage(props: TradingDataPageProps) {
  return (
    <main className="page-content download-page" aria-labelledby="filter-titel">
      <header className="download-hero">
        <h1>Tradingdaten herunterladen</h1>
        <p>
          Wähle einen Markt, einen Zeitraum und die gewünschte Kerzengröße aus.
          Anschließend kannst du die Daten als CSV-Datei herunterladen.
        </p>
      </header>
      <Suspense fallback={<TradingFilter />}>
        <TradingDataContent {...props} />
      </Suspense>
    </main>
  );
}
