import type * as React from "react";
import { useState } from "react";
import { Check, Clock, CalendarDays, HardHat, Hourglass, Target, BookOpen } from "lucide-react";
import type { Ergebnis, Schritt } from "../engine/fahrplan";
import { MASSNAHMEN_INFO } from "../content/massnahmen";
import { MASSNAHME_ICON } from "./icons";

const TABS = [
  ["woranDenken", "Woran denken"],
  ["angebotMussEnthalten", "Angebots-Check"],
  ["fehler", "Typische Fehler"],
  ["nachher", "Nach der Umsetzung"],
] as const;

const REPO = "https://github.com/chincherpa/sanierungstexte/blob/claude/fervent-meitner-ckwog4/";

export default function Checklisten({ r, erledigt, toggle }: { r: Ergebnis; erledigt: Record<string, boolean>; toggle: (id: string) => void }) {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      {r.schritte.map((s) => <Karte key={s.u.m.typ} s={s} erledigt={erledigt} toggle={toggle} />)}
    </div>
  );
}

function Karte({ s, erledigt, toggle }: { s: Schritt; erledigt: Record<string, boolean>; toggle: (id: string) => void }) {
  const [tab, setTab] = useState<(typeof TABS)[number][0]>("woranDenken");
  const info = MASSNAHMEN_INFO[s.u.m.typ];
  const Icon = MASSNAHME_ICON[s.u.m.typ];
  const situativ = s.hinweise.filter((h) => /noch|später|folgt|verfehlt|beheizt|bereits|Aufsparren|Wasserrechtliche/.test(h));
  const items = tab === "woranDenken" ? [...situativ, ...info.woranDenken] : info[tab];
  const done = (t: string) => !!erledigt[`${s.u.m.typ}:${tab}:${t}`];
  const anzahlDone = items.filter(done).length;

  return (
    <div className="card flex flex-col overflow-hidden">
      <div className="flex items-center gap-3 px-5 pt-5">
        <div className="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><Icon className="size-5" /></div>
        <div className="flex-1">
          <h3 className="font-semibold text-slate-900">{s.u.titel}</h3>
          <p className="text-xs text-slate-500">{info.kurz}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 px-5 py-4 text-xs sm:grid-cols-4">
        <Fakt icon={<Clock />} label="Dauer" text={info.dauer} />
        <Fakt icon={<CalendarDays />} label="Beste Zeit" text={info.saison} />
        <Fakt icon={<Hourglass />} label="Lebensdauer" text={info.lebensdauer} />
        <Fakt icon={<HardHat />} label="Wer führt aus" text={info.gewerk} />
      </div>
      <div className="mx-5 rounded-lg bg-brand-50/70 px-3 py-2 text-xs text-brand-900"><Target className="mr-1 inline size-3.5" /><b>Förderanforderung:</b> {info.anforderung}</div>
      <ul className="mx-5 mt-3 space-y-0.5 text-xs text-slate-600">
        {s.u.technik.map((t) => <li key={t}>• {t}</li>)}
      </ul>
      <div className="no-print mt-4 flex gap-1 overflow-x-auto border-b border-slate-100 px-5">
        {TABS.map(([k, l]) => (
          <button key={k} type="button" onClick={() => setTab(k)}
            className={`whitespace-nowrap border-b-2 px-3 py-2 text-xs font-semibold transition ${tab === k ? "border-brand-600 text-brand-700" : "border-transparent text-slate-500 hover:text-slate-800"}`}>{l}</button>
        ))}
      </div>
      <div className="flex-1 px-5 py-3">
        {tab === "angebotMussEnthalten" && <p className="mb-2 text-xs text-slate-500">Hake ab, was in deinem Angebot steht. Fehlt etwas, nachfragen – sonst sind Angebote nicht vergleichbar.</p>}
        <ul className="space-y-1.5">
          {items.map((t) => (
            <li key={t}>
              <button type="button" onClick={() => toggle(`${s.u.m.typ}:${tab}:${t}`)} className="flex w-full gap-2.5 text-left">
                <span className={`mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded border transition ${done(t) ? "border-brand-600 bg-brand-600 text-white" : "border-slate-300"}`}>
                  {done(t) && <Check className="size-3" strokeWidth={3} />}
                </span>
                <span className={`text-sm ${done(t) ? "text-slate-400 line-through" : "text-slate-700"}`}>{t}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex items-center justify-between border-t border-slate-100 px-5 py-2.5 text-xs text-slate-500">
        <span>{anzahlDone}/{items.length} erledigt</span>
        <a href={REPO + info.wissen} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-brand-700 hover:underline"><BookOpen className="size-3.5" />Mehr Wissen</a>
      </div>
    </div>
  );
}

function Fakt({ icon, label, text }: { icon: React.ReactNode; label: string; text: string }) {
  return (
    <div className="rounded-lg bg-slate-50 p-2">
      <div className="flex items-center gap-1 font-semibold text-slate-500 [&>svg]:size-3.5">{icon}{label}</div>
      <div className="mt-0.5 leading-snug text-slate-700">{text}</div>
    </div>
  );
}
