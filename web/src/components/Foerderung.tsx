import { Landmark, Scale, ShieldAlert } from "lucide-react";
import type { Eingabe, Ergebnis } from "../engine/fahrplan";
import { KATEGORIE } from "../engine/massnahmen";
import { eur, pct } from "../engine/format";
import { FOERDER_REGELN } from "../content/ablauf";
import { MASSNAHME_ICON } from "./icons";
import { Badge } from "./ui";

const BAUSTEIN_FARBE = ["bg-brand-600", "bg-teal-500", "bg-sky-500", "bg-violet-500"];

export default function Foerderung({ e, r }: { e: Eingabe; r: Ergebnis }) {
  const summe35c = r.schritte.reduce((s, x) => s + x.f.steuer35c, 0);
  const zuschuss = r.schritte.reduce((s, x) => s + x.f.betrag, 0);
  return (
    <div className="space-y-5">
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Maßnahme</th>
              <th className="px-4 py-3">Programm</th>
              <th className="px-4 py-3">Fördersatz</th>
              <th className="px-4 py-3 text-right">Kosten</th>
              <th className="px-4 py-3 text-right">förderfähig</th>
              <th className="px-4 py-3 text-right">Zuschuss</th>
              <th className="px-4 py-3 text-right">Eigenanteil</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {r.schritte.map((s) => {
              const Icon = MASSNAHME_ICON[s.u.m.typ];
              return (
                <tr key={s.nr} className="align-top">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 font-semibold text-slate-900"><Icon className="size-4 text-brand-600" />{s.u.titel}</div>
                    <div className="text-xs text-slate-500">{s.jahr}{s.u.ausAngebot ? " · laut Angebot" : " · Richtwert"}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5"><Badge farbe={s.f.stelle === "KfW" ? "sky" : s.f.stelle === "BAFA" ? "violet" : "slate"}>{s.f.stelle}</Badge></div>
                    <div className="mt-1 text-xs text-slate-500">{s.f.programm}</div>
                  </td>
                  <td className="px-4 py-3">
                    {s.f.bausteine.length > 0 ? (
                      <div className="w-44 space-y-1">
                        <div className="flex h-2.5 overflow-hidden rounded-full bg-slate-100">
                          {s.f.bausteine.map((b, i) => <div key={b.label} className={BAUSTEIN_FARBE[i]} style={{ width: `${(Math.min(b.satz, Math.max(0, s.f.satz - s.f.bausteine.slice(0, i).reduce((x, y) => x + y.satz, 0))) / 0.8) * 100}%` }} />)}
                        </div>
                        {s.f.bausteine.map((b, i) => (
                          <div key={b.label} className="flex items-center gap-1.5 text-xs text-slate-600"><span className={`size-2 rounded-full ${BAUSTEIN_FARBE[i]}`} />{b.label} {pct(b.satz)}</div>
                        ))}
                        <div className="text-xs font-bold text-slate-900">= {pct(s.f.satz)}</div>
                      </div>
                    ) : <span className="text-xs text-slate-500">{s.f.hinweise[0]}</span>}
                    {s.f.hinweise.filter(() => s.f.bausteine.length > 0).map((h) => <p key={h} className="mt-1 max-w-xs text-xs text-amber-700">⚠ {h}</p>)}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">{eur(s.u.kosten)}</td>
                  <td className="px-4 py-3 text-right tabular-nums text-slate-500">{s.f.ff ? eur(s.f.ff) : "–"}</td>
                  <td className="px-4 py-3 text-right font-bold tabular-nums text-brand-700">{s.f.betrag ? eur(s.f.betrag) : "–"}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{eur(s.eigen)}</td>
                </tr>
              );
            })}
            {e.isfp === "geplant" && (
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-900">iSFP (Energieberatung)</td>
                <td className="px-4 py-3"><Badge farbe="violet">BAFA</Badge><div className="mt-1 text-xs text-slate-500">Energieberatung für Wohngebäude</div></td>
                <td className="px-4 py-3 text-xs text-slate-600">50 %, max. 650 €</td>
                <td className="px-4 py-3 text-right tabular-nums">{eur(r.par.foerderung.isfp_kosten)}</td>
                <td className="px-4 py-3 text-right text-slate-500">–</td>
                <td className="px-4 py-3 text-right font-bold text-brand-700">{eur(r.par.foerderung.isfp_kosten - r.isfpEigen)}</td>
                <td className="px-4 py-3 text-right">{eur(r.isfpEigen)}</td>
              </tr>
            )}
          </tbody>
          <tfoot className="bg-slate-50 font-bold text-slate-900">
            <tr>
              <td className="px-4 py-3" colSpan={3}>Summe</td>
              <td className="px-4 py-3 text-right">{eur(r.summe.invest)}</td>
              <td />
              <td className="px-4 py-3 text-right text-brand-700">{eur(r.summe.foerderung)}</td>
              <td className="px-4 py-3 text-right">{eur(r.summe.eigen)}</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card p-5">
          <h3 className="mb-2 flex items-center gap-2 font-semibold text-slate-900"><Scale className="size-4 text-brand-600" />Zuschuss oder Steuerbonus?</h3>
          <p className="text-sm text-slate-600">Alternativ zum Zuschuss kannst du als Selbstnutzer 20 % der Kosten über 3 Jahre von der Steuer abziehen (§ 35c EStG). Pro Maßnahme nur eins von beiden.</p>
          {e.haus.selbstnutzer ? (
            <ul className="mt-3 space-y-1.5 text-sm">
              {r.schritte.filter((s) => KATEGORIE[s.u.m.typ] !== "pv").map((s) => {
                const besser = s.f.steuer35c > s.f.betrag;
                return (
                  <li key={s.nr} className="flex items-center justify-between gap-2">
                    <span className="text-slate-700">{s.u.titel}</span>
                    <span className="text-right text-xs">
                      <span className={besser ? "text-slate-400" : "font-semibold text-brand-700"}>{eur(s.f.betrag)}</span>
                      <span className="text-slate-300"> vs. </span>
                      <span className={besser ? "font-semibold text-brand-700" : "text-slate-400"}>{eur(s.f.steuer35c)}</span>
                    </span>
                  </li>
                );
              })}
              <li className="border-t border-slate-100 pt-1.5 text-xs text-slate-500">Zuschüsse gesamt {eur(zuschuss)} · Steuerbonus gesamt {eur(summe35c)}. Der Steuerbonus setzt genügend Steuerlast voraus und kommt erst mit den Steuerbescheiden.</li>
            </ul>
          ) : <p className="mt-3 text-sm text-amber-700">Nur für selbstnutzende Eigentümer möglich.</p>}
        </div>
        <div className="card p-5">
          <h3 className="mb-2 flex items-center gap-2 font-semibold text-slate-900"><Landmark className="size-4 text-brand-600" />Weitere Bausteine</h3>
          <ul className="space-y-2 text-sm text-slate-600">
            <li><b className="text-slate-800">KfW-Ergänzungskredit 358/359:</b> zinsgünstiger Kredit zusätzlich zum Zuschuss (bis 120.000 € je Wohneinheit), bei zvE ≤ 90.000 € verbilligt.</li>
            <li><b className="text-slate-800">Fachplanung & Baubegleitung:</b> 50 % Zuschuss beim BAFA.</li>
            <li><b className="text-slate-800">PV:</b> 0 % Umsatzsteuer, steuerfreie Einnahmen bis 30 kWp, KfW 270 (Kredit).</li>
            <li><b className="text-slate-800">Land & Kommune:</b> oft zusätzliche Programme (PV, Speicher, Beratung) – vor Auftrag prüfen.</li>
          </ul>
        </div>
        <div className="card border-l-4 border-rose-400 p-5">
          <h3 className="mb-2 flex items-center gap-2 font-semibold text-slate-900"><ShieldAlert className="size-4 text-rose-500" />Goldene Förderregeln</h3>
          <ul className="space-y-2 text-sm">
            {FOERDER_REGELN.map((g) => (
              <li key={g.titel}><b className={g.wichtig ? "text-rose-700" : "text-slate-800"}>{g.titel}:</b> <span className="text-slate-600">{g.text}</span></li>
            ))}
          </ul>
        </div>
      </div>
      <p className="text-xs text-slate-500">Fördersätze Stand Ende 2026 (BEG Einzelmaßnahmen: Hülle 15 % + 5 % iSFP-Bonus, Heizung KfW 458 bis 70 %). Förderrichtlinien ändern sich häufig – vor dem Antrag bei BAFA/KfW bzw. mit dem Energieberater prüfen. Alle Angaben ohne Gewähr.</p>
    </div>
  );
}
