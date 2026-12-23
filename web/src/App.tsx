import type * as React from "react";
import { useEffect, useMemo, useState } from "react";
import { BookOpen, ClipboardList, Compass, Euro, House, LineChart, ListChecks, Printer, RotateCcw, Route, Share2, Sparkles, Users, Wand2 } from "lucide-react";
import { berechne, isfpVorteil, type Eingabe } from "./engine/fahrplan";
import { beispielEingabe, standardEingabe } from "./engine/defaults";
import { eur, pct } from "./engine/format";
import { laden, speichern, teilenLink } from "./lib/speicher";
import { bereiche, naechsteSchritte } from "./lib/naechste";
import { GLOSSAR } from "./content/ablauf";
import HausForm from "./components/HausForm";
import Massnahmen from "./components/Massnahmen";
import Uebersicht from "./components/Uebersicht";
import Foerderung from "./components/Foerderung";
import Fahrplan from "./components/Fahrplan";
import Ablauf from "./components/Ablauf";
import Checklisten from "./components/Checklisten";
import Energie from "./components/Energie";
import { Abschnitt } from "./components/ui";

const NAV = [
  ["haus", "Haus"], ["massnahmen", "Maßnahmen"], ["ergebnis", "Ergebnis"], ["foerderung", "Förderung"], ["fahrplan", "Fahrplan"],
  ["ablauf", "Ablauf"], ["checklisten", "Checklisten"], ["wirtschaftlichkeit", "Kosten"],
] as const;

export default function App() {
  const start = useMemo(laden, []);
  const [e, setE] = useState<Eingabe>(start.e);
  const [erledigt, setErledigt] = useState<Record<string, boolean>>(start.erledigt);
  const [meldung, setMeldung] = useState<string | null>(null);

  useEffect(() => speichern(e, erledigt), [e, erledigt]);
  useEffect(() => { if (meldung) { const t = setTimeout(() => setMeldung(null), 2500); return () => clearTimeout(t); } }, [meldung]);

  const r = useMemo(() => berechne(e), [e]);
  const iv = useMemo(() => isfpVorteil(e), [e]);
  const ber = useMemo(() => bereiche(e, r), [e, r]);
  const next = useMemo(() => naechsteSchritte(e, r, iv.vorteil), [e, r, iv]);
  const hat = r.schritte.length > 0;
  const toggle = (id: string) => setErledigt((x) => ({ ...x, [id]: !x[id] }));

  const teilen = async () => {
    const url = teilenLink(e);
    try { await navigator.clipboard.writeText(url); setMeldung("Link kopiert – damit kannst du deine Planung teilen (z. B. mit dem Energieberater)."); }
    catch { prompt("Link zum Teilen:", url); }
  };

  return (
    <div className="min-h-screen">
      <header className="no-print sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-2.5 sm:px-6">
          <a href="#top" className="flex items-center gap-2 font-bold text-slate-900">
            <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-teal-600 text-white"><Compass className="size-5" /></span>
            <span className="hidden sm:inline">Sanierungs<span className="text-brand-600">kompass</span></span>
          </a>
          <nav className="hidden flex-1 items-center gap-0.5 xl:flex">
            {NAV.map(([id, l]) => <a key={id} href={`#${id}`} className="whitespace-nowrap rounded-md px-2.5 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900">{l}</a>)}
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <Knopf onClick={() => { setE(beispielEingabe()); setMeldung("Beispielhaus (EFH 1956) geladen"); }} icon={<Wand2 />} label="Beispiel" />
            <Knopf onClick={teilen} icon={<Share2 />} label="Teilen" />
            <Knopf onClick={() => window.print()} icon={<Printer />} label="PDF" />
            <Knopf onClick={() => { if (confirm("Alle Eingaben zurücksetzen?")) { setE(standardEingabe()); setErledigt({}); } }} icon={<RotateCcw />} label="" />
          </div>
        </div>
      </header>

      <div id="top" className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-brand-900 text-white">
        <div className="absolute -right-24 -top-24 size-96 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 size-96 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-brand-100 ring-1 ring-white/15"><Sparkles className="size-3.5" />Für Bauherren · kostenlos · ohne Anmeldung</span>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">Dein Weg durch die Sanierung – <span className="bg-gradient-to-r from-brand-200 to-teal-200 bg-clip-text text-transparent">mit allen Zahlen, Fristen und Zuständigkeiten.</span></h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">Maßnahmen anklicken, Angebotspreise eintragen – und sofort sehen: Förderhöhe, Eigenanteil, sinnvolle Reihenfolge, wer was wann tun muss und worauf du achten solltest.</p>
          <div className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-3">
            {[["1", "Haus beschreiben", "Baujahr, Heizung, Verbrauch"], ["2", "Maßnahmen & Angebote", "anklicken, Preise eintragen"], ["3", "Fahrplan erhalten", "Förderung, Ablauf, Checklisten"]].map(([n, t, s]) => (
              <a key={n} href={n === "1" ? "#haus" : n === "2" ? "#massnahmen" : "#ergebnis"} className="flex items-center gap-3 rounded-xl bg-white/5 p-3 ring-1 ring-white/10 transition hover:bg-white/10">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-500 text-sm font-bold">{n}</span>
                <span><span className="block text-sm font-semibold">{t}</span><span className="block text-xs text-slate-400">{s}</span></span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6">
        <Abschnitt id="haus" icon={<House className="size-5" />} titel="1 · Dein Haus" untertitel="Je genauer, desto besser – aber alles hat sinnvolle Standardwerte.">
          <HausForm e={e} set={setE} geschaetzt={r.geschaetzt} />
        </Abschnitt>

        <Abschnitt id="massnahmen" icon={<ListChecks className="size-5" />} titel="2 · Maßnahmen & Angebote" untertitel="Klicke an, was du planst, und trage deine Angebotspreise ein.">
          <Massnahmen e={e} r={r} set={setE} />
        </Abschnitt>

        <Abschnitt id="ergebnis" icon={<Sparkles className="size-5" />} titel="3 · Dein Ergebnis" untertitel={hat ? "Alles auf einen Blick – und was jetzt zu tun ist." : "Wähle Maßnahmen, um dein Ergebnis zu sehen."}>
          <Uebersicht e={e} r={r} schritte={next} isfp={iv} />
        </Abschnitt>

        {hat && (
          <>
            <Abschnitt id="foerderung" icon={<Euro className="size-5" />} titel="Förderung im Detail" untertitel="Welche Töpfe, welche Sätze, welche Grenzen – und die Alternative Steuerbonus.">
              <Foerderung e={e} r={r} />
            </Abschnitt>
            <Abschnitt id="fahrplan" icon={<Route className="size-5" />} titel="Dein Sanierungsfahrplan" untertitel="Sinnvolle Reihenfolge und wie sich dein Haus Schritt für Schritt verbessert.">
              <Fahrplan e={e} r={r} set={setE} />
            </Abschnitt>
            <Abschnitt id="ablauf" icon={<Users className="size-5" />} titel="Ablauf & Rollen – wer macht was?" untertitel="Alle Schritte von der Idee bis zur Auszahlung, passend zu deiner Auswahl. Abhaken erlaubt – wird gespeichert.">
              <Ablauf bereiche={ber} erledigt={erledigt} toggle={toggle} />
            </Abschnitt>
            <Abschnitt id="checklisten" icon={<ClipboardList className="size-5" />} titel="Checklisten je Maßnahme" untertitel="Woran du denken musst, was ins Angebot gehört und welche Fehler du vermeidest.">
              <Checklisten r={r} erledigt={erledigt} toggle={toggle} />
            </Abschnitt>
            <Abschnitt id="wirtschaftlichkeit" icon={<LineChart className="size-5" />} titel="Energie & Wirtschaftlichkeit" untertitel="Wo die Wärme bleibt und wann sich alles rechnet.">
              <Energie r={r} />
            </Abschnitt>
          </>
        )}

        <section className="grid gap-5 lg:grid-cols-3">
          <div className="card p-5 lg:col-span-2">
            <h3 className="mb-3 flex items-center gap-2 font-semibold text-slate-900"><BookOpen className="size-4 text-brand-600" />Kleines Glossar</h3>
            <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {GLOSSAR.map(([k, v]) => <div key={k}><dt className="text-sm font-semibold text-slate-800">{k}</dt><dd className="text-sm text-slate-600">{v}</dd></div>)}
            </dl>
          </div>
          <div className="card p-5 text-sm text-slate-600">
            <h3 className="mb-2 font-semibold text-slate-900">So wird gerechnet</h3>
            <p>Vereinfachtes Heizperiodenverfahren (DIN V 4108-6 / EN ISO 13790), kalibriert auf deinen Verbrauch. Wärmepumpen-JAZ aus der Vorlauftemperatur, PV-Eigenverbrauch nach empirischer Näherung, Förderlogik BEG EM / KfW 458 / § 35c (Stand Ende 2026).</p>
            <p className="mt-2 rounded-lg bg-amber-50 p-2 text-xs text-amber-900">Orientierungshilfe – kein Ersatz für Energieberatung (iSFP), Heizlastberechnung nach DIN EN 12831 oder verbindliche Förderauskunft. Alle Angaben ohne Gewähr.</p>
            <p className="mt-2 text-xs">Daten bleiben in deinem Browser (localStorage). Quellcode & Wissensbasis: <a className="font-semibold text-brand-700 hover:underline" href="https://github.com/chincherpa/sanierungstexte" target="_blank" rel="noreferrer">GitHub</a>.</p>
          </div>
        </section>
      </main>

      {hat && (
        <div className="no-print sticky bottom-3 z-30 mx-auto mb-3 w-fit max-w-[calc(100%-1.5rem)]">
          <a href="#ergebnis" className="flex items-center gap-4 rounded-2xl bg-slate-900/95 px-5 py-3 text-white shadow-2xl ring-1 ring-white/10 backdrop-blur transition hover:bg-slate-900 sm:gap-6">
            <Stat label="Investition" wert={eur(r.summe.invest)} />
            <Stat label="Förderung" wert={eur(r.summe.foerderung)} sub={pct(r.summe.invest ? r.summe.foerderung / r.summe.invest : 0)} gruen />
            <Stat label="Eigenanteil" wert={eur(r.summe.eigen)} />
            <span className="hidden sm:block"><Stat label="Ersparnis" wert={`${eur(Math.max(0, r.summe.ersparnis))}/a`} gruen /></span>
          </a>
        </div>
      )}

      {meldung && <div className="no-print fixed left-1/2 top-16 z-50 -translate-x-1/2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm text-white shadow-xl fade-in">{meldung}</div>}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">Sanierungskompass · Orientierungshilfe für die energetische Sanierung von Wohngebäuden · Stand {new Date().getFullYear()}</footer>
    </div>
  );
}

function Knopf({ onClick, icon, label }: { onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button type="button" onClick={onClick} title={label || "Zurücksetzen"} className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 [&>svg]:size-4">
      {icon}<span className="hidden md:inline">{label}</span>
    </button>
  );
}

function Stat({ label, wert, sub, gruen }: { label: string; wert: string; sub?: string; gruen?: boolean }) {
  return (
    <span className="block leading-tight">
      <span className="block text-[10px] uppercase tracking-wide text-slate-400">{label}</span>
      <span className={`text-sm font-bold sm:text-base ${gruen ? "text-brand-300" : ""}`}>{wert}{sub && <span className="ml-1 text-xs font-medium text-slate-400">{sub}</span>}</span>
    </span>
  );
}
