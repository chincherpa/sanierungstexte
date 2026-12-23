import { TriangleAlert, Lightbulb } from "lucide-react";
import type { Eingabe, Ergebnis } from "../engine/fahrplan";
import { endenergieWaerme } from "../engine/physik";
import { eur, z } from "../engine/format";
import { MASSNAHME_ICON } from "./icons";
import { Feld, KlasseChip, Segment, Zahl } from "./ui";

export default function Fahrplan({ e, r, set }: { e: Eingabe; r: Ergebnis; set: (f: (e: Eingabe) => Eingabe) => void }) {
  const jahre = [...new Set(r.schritte.map((s) => s.jahr))];
  const sp = (p: Partial<Eingabe["plan"]>) => set((x) => ({ ...x, plan: { ...x.plan, ...p } }));
  const alleHinweise = [...r.hinweise];
  return (
    <div className="space-y-5">
      <div className="card no-print grid gap-4 p-5 sm:grid-cols-[1fr_14rem]">
        <Feld label="Zeitliche Planung" hilfe="Empfohlen: Reihenfolge wie ein Energieberater sie wählen würde (günstigste Einsparung zuerst, Fenster+Fassade gemeinsam, PV nach dem Dach, Wärmepumpe je nach Alter der Heizung). Ein Schritt pro Jahr nutzt die jährlichen Förderobergrenzen mehrfach.">
          <Segment wert={e.plan.modus} onChange={(v) => sp({ modus: v })} optionen={[["empfohlen", "Schrittweise (empfohlen)"], ["sofort", "Alles in einem Jahr"]]} />
        </Feld>
        <Feld label="Max. Eigenanteil pro Jahr" hilfe="Optional. Maßnahmen werden dann so auf Jahre verteilt, dass dein Budget pro Jahr reicht.">
          <Zahl wert={e.plan.budget} onChange={(v) => sp({ budget: v })} einheit="€" placeholder="kein Limit" />
        </Feld>
      </div>

      <div className="card overflow-x-auto p-5">
        <div className="flex min-w-max gap-4">
          <Spalte titel="Heute" klasse={r.ist.klasse} kosten={r.ist.kosten} co2={r.ist.co2} dunkel />
          {jahre.map((j) => {
            const ss = r.schritte.filter((s) => s.jahr === j);
            const nach = ss[ss.length - 1].nachher;
            return (
              <div key={j} className="w-60 shrink-0 rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-lg font-bold text-slate-900">{j}</span>
                  <KlasseChip klasse={nach.klasse} />
                </div>
                <div className="space-y-2">
                  {ss.map((s) => {
                    const Icon = MASSNAHME_ICON[s.u.m.typ];
                    return (
                      <div key={s.nr} className="rounded-lg bg-white p-2.5 shadow-sm ring-1 ring-slate-200">
                        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900"><Icon className="size-4 text-brand-600" />{s.u.titel}</div>
                        <div className="mt-1 grid grid-cols-2 gap-x-2 text-[11px] text-slate-500">
                          <span>Kosten</span><span className="text-right text-slate-700">{eur(s.u.kosten)}</span>
                          <span>Förderung</span><span className="text-right font-semibold text-brand-700">{s.f.betrag ? eur(s.f.betrag) : "–"}</span>
                          <span>Ersparnis</span><span className="text-right text-slate-700">{s.ersparnis > 0 ? `${eur(s.ersparnis)}/a` : "–"}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-2 text-[11px] text-slate-500">Eigenanteil {j}: <b className="text-slate-700">{eur(ss.reduce((x, s) => x + s.eigen, 0))}</b></div>
              </div>
            );
          })}
          {jahre.length > 0 && <Spalte titel="Ziel" klasse={r.ziel.klasse} kosten={r.ziel.kosten} co2={r.ziel.co2} />}
        </div>
      </div>

      {r.schritte.length > 0 && (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-2.5">Zustand</th><th className="px-3 py-2.5">Klasse</th><th className="px-3 py-2.5 text-right">Endenergie</th>
                <th className="px-3 py-2.5 text-right">Heizlast</th><th className="px-3 py-2.5 text-right">Vorlauf</th><th className="px-3 py-2.5 text-right">JAZ</th>
                <th className="px-3 py-2.5 text-right">CO₂</th><th className="px-4 py-2.5 text-right">Kosten/Jahr</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums">
              {[{ name: "Heute", b: r.ist }, ...r.schritte.map((s) => ({ name: `nach ${s.u.titel} (${s.jahr})`, b: s.nachher }))].map(({ name, b }) => (
                <tr key={name}>
                  <td className="px-4 py-2 text-slate-800">{name}</td>
                  <td className="px-3 py-2"><KlasseChip klasse={b.klasse} /></td>
                  <td className="px-3 py-2 text-right">{z(endenergieWaerme(b))} kWh</td>
                  <td className="px-3 py-2 text-right">{z(b.heizlast, 1)} kW</td>
                  <td className="px-3 py-2 text-right">{z(b.vorlauf)} °C</td>
                  <td className="px-3 py-2 text-right">{b.jazHeiz ? z(b.jazHeiz, 1) : "–"}</td>
                  <td className="px-3 py-2 text-right">{z(b.co2, 1)} t</td>
                  <td className="px-4 py-2 text-right font-semibold">{eur(b.kosten)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {(alleHinweise.length > 0 || r.schritte.some((s) => s.hinweise.some((h) => h.includes("später") || h.includes("folgt")))) && (
        <div className="grid gap-3 md:grid-cols-2">
          {alleHinweise.map((h) => <Hinweis key={h} text={h} warn />)}
          {r.schritte.flatMap((s) => s.hinweise.filter((h) => h.includes("später") || h.includes("folgt")).map((h) => <Hinweis key={s.nr + h} text={`${s.u.titel}: ${h}`} />))}
        </div>
      )}
    </div>
  );
}

function Spalte({ titel, klasse, kosten, co2, dunkel }: { titel: string; klasse: string; kosten: number; co2: number; dunkel?: boolean }) {
  return (
    <div className={`flex w-36 shrink-0 flex-col justify-center rounded-xl p-4 text-center ${dunkel ? "bg-slate-800 text-white" : "bg-gradient-to-br from-brand-600 to-teal-600 text-white"}`}>
      <div className="text-xs font-semibold uppercase tracking-wide opacity-80">{titel}</div>
      <div className="my-2"><KlasseChip klasse={klasse} gross /></div>
      <div className="text-sm font-semibold">{eur(kosten)}/a</div>
      <div className="text-xs opacity-80">{z(co2, 1)} t CO₂</div>
    </div>
  );
}

function Hinweis({ text, warn }: { text: string; warn?: boolean }) {
  return (
    <div className={`flex gap-2 rounded-xl p-3 text-sm ${warn ? "bg-amber-50 text-amber-900 ring-1 ring-amber-200" : "bg-sky-50 text-sky-900 ring-1 ring-sky-200"}`}>
      {warn ? <TriangleAlert className="mt-0.5 size-4 shrink-0" /> : <Lightbulb className="mt-0.5 size-4 shrink-0" />}
      <span>{text}</span>
    </div>
  );
}
