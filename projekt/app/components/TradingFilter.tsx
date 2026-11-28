"use client";

import { FormEvent, useRef, useState, useSyncExternalStore } from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DateField } from "@mui/x-date-pickers/DateField";
import { de } from "date-fns/locale/de";
import { format } from "date-fns";

const INITIAL_RESULT = "Hier werden später Kursdaten angezeigt.";

function toIsoDate(date: Date | null): string {
  return date ? format(date, "yyyy-MM-dd") : "";
}

// Gibt an, ob die Komponente gerade im Browser läuft (true) oder auf dem Server
// vorgerendert wird (false). Grund: MUIs DateField ruft intern `new Date()` auf.
// Durch `cacheComponents` würde dieses Datum sonst beim Build eingefroren werden,
// deshalb zeigen wir die Datumsfelder erst im Browser an.
const subscribeNoop = () => () => {};
function useIsClient() {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
}

// Zählt, wie viele Ziffern im Jahr-Abschnitt hintereinander getippt wurden.
// Ab 4 Ziffern werden weitere ignoriert, statt dass MUI das Jahr neu beginnt.
let yearDigitsTyped = 0;

function resetYearCounter() {
  yearDigitsTyped = 0;
}

function handleDateKeyDown(event: React.KeyboardEvent<HTMLElement>) {
  const target = event.target as HTMLElement;
  const isYearSection =
    target.getAttribute("role") === "spinbutton" &&
    target.getAttribute("aria-valuemax") === "9999";

  if (!isYearSection || !/^\d$/.test(event.key)) {
    resetYearCounter();
    return;
  }

  if (yearDigitsTyped >= 4) {
    event.preventDefault();
    return;
  }
  yearDigitsTyped += 1;
}

export default function TradingFilter() {
  const isClient = useIsClient();
  const formRef = useRef<HTMLFormElement>(null);
  const [result, setResult] = useState(INITIAL_RESULT);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  function recomputeResult(startValue: Date | null, endValue: Date | null) {
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const start = toIsoDate(startValue);
    const end = toIsoDate(endValue);
    const candleSize = String(formData.get("kerzengroesse") || "");

    if (start && end && start > end) {
      setResult("Fehler: Startdatum liegt nach dem Enddatum.");
      return;
    }

    setResult(
      `Filter: ${start || "(kein Startdatum)"} bis ${end || "(kein Enddatum)"} - Kerze: ${candleSize || "(keine Kerzengröße)"}`,
    );
  }

  function updateResult() {
    recomputeResult(startDate, endDate);
  }

async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);

  const start = toIsoDate(startDate);
  const end = toIsoDate(endDate);
  const candleSize = String(formData.get('kerzengroesse') || '');
  const asset = String(formData.get('asset') || '');

  if (!start || !end || !candleSize || !asset) {
    setResult('Bitte alle Felder ausfüllen.');
    return;
  }

  if (start > end) {
    setResult('Fehler: Startdatum liegt nach dem Enddatum.');
    return;
  }

  setResult('Daten werden geladen ...');

  const params = new URLSearchParams({
    asset,
    startdatum: start,
    enddatum: end,
    kerzengroesse: candleSize,
  });

  try {
    const response = await fetch(`/api/kursdaten?${params.toString()}`);

    if (!response.ok) {
      const errorMessage = await response.text();
      setResult(`Fehler: ${errorMessage}`);
      return;
    }

    const csvFile = await response.blob();
    const downloadUrl = URL.createObjectURL(csvFile);

    const downloadLink = document.createElement('a');
    downloadLink.href = downloadUrl;
    downloadLink.download = `${asset.replace('/', '-')}_${start}_${end}.csv`;

    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();

    URL.revokeObjectURL(downloadUrl);

    setResult('Die Daten wurden erfolgreich heruntergeladen.');
  } catch {
    setResult('Die Daten konnten nicht geladen werden.');
  }
}

  return (
    <>
      <section aria-labelledby="filter-titel">
        <h2 id="filter-titel">Filter</h2>

        <form
          ref={formRef}
          className="filter-form"
          onChange={updateResult}
          onSubmit={handleSubmit}
        >
          <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={de}>
            <div className="filter-field">
              <label htmlFor="startdatum">Startdatum</label>
              {isClient ? (
                <DateField
                  id="startdatum"
                  format="dd.MM.yyyy"
                  onKeyDown={handleDateKeyDown}
                  onFocus={resetYearCounter}
                  onMouseDown={resetYearCounter}
                  fullWidth
                  value={startDate}
                  onChange={(newValue) => {
                    setStartDate(newValue);
                    recomputeResult(newValue, endDate);
                  }}
                />
              ) : (
                <input id="startdatum" disabled placeholder="TT.MM.JJJJ" />
              )}
            </div>

            <div className="filter-field">
              <label htmlFor="enddatum">Enddatum</label>
              {isClient ? (
                <DateField
                  id="enddatum"
                  format="dd.MM.yyyy"
                  onKeyDown={handleDateKeyDown}
                  onFocus={resetYearCounter}
                  onMouseDown={resetYearCounter}
                  fullWidth
                  value={endDate}
                  onChange={(newValue) => {
                    setEndDate(newValue);
                    recomputeResult(startDate, newValue);
                  }}
                />
              ) : (
                <input id="enddatum" disabled placeholder="TT.MM.JJJJ" />
              )}
            </div>
          </LocalizationProvider>

          <div className="filter-field">
            <label htmlFor="kerzengroesse">Kerzengröße</label>
            <select id="kerzengroesse" name="kerzengroesse" defaultValue="1m">
              <option value="1m">1 Minute</option>
              <option value="5m">5 Minuten</option>
              <option value="1h">1 Stunde</option>
              <option value="1d">1 Tag</option>
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="asset">Asset</label>
            <select id="asset" name="asset" defaultValue="ETH/USD">
              <option value="BTC/USD">BTC/USD</option>
              <option value="ETH/USD">ETH/USD</option>
              <option value="XRP/USD">XRP/USD</option>
              <option value="SOL/USD">SOL/USD</option>

            </select>
          </div>

          <button id="filter-anwenden"
                  className="button button--primary"
                  type="submit">
            Anwenden
          </button>
        </form>
      </section>

      <section aria-labelledby="kursdaten-titel">
        <h2 id="kursdaten-titel">Kursdaten</h2>
        <div role="status" aria-live="polite" className="kursdaten">
          {result}
        </div>
      </section>
    </>
  );
}
