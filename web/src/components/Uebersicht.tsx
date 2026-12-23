import type * as React from "react";
import { ArrowRight, BadgeEuro, Leaf, PiggyBank, TrendingDown, Wallet, ExternalLink } from "lucide-react";
import type { Eingabe, Ergebnis } from "../engine/fahrplan";
import { endenergieWaerme } from "../engine/physik";
import { KLASSEN } from "../engine/parameter";
import { eur, pct, z } from "../engine/format";
import { ROLLEN } from "../content/ablauf";
import type { NaechsterSchritt } from "../lib/naechste";
import { KLASSE_FARBE, KlasseChip } from "./ui";
import { ROLLE_STIL } from "./Ablauf";

export default function Uebersicht({ e, r, schritte, isfp }: { e: Eingabe; r: Ergebnis; schritte: NaechsterSchritt[]; isfp: { vorteil: number; mit: number; ohne: number } }) {
  const s = r.summe;
  const quote = s.invest ? s.foerderung / s.invest : 0;
  return (
    <div className="space-y-6">
      {r.schritte.length > 0 && <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Kachel icon={<Wallet />} label="Investition gesamt" wert={eur(s.invest)} sub={`${r.schritte.length} Maßnahme${r.schritte.length === 1 ? "" : "n"}${e.isfp === "geplant" ? " + iSFP" : ""}`} />
        <Kachel icon={<BadgeEuro />} label="Förderung (Zuschüsse)" wert={eur(s.foerderung)} sub={`${pct(quote)} der Kosten`} akzent />
        <Kachel icon={<PiggyBank />} label="Dein Eigenanteil" wert={eur(s.eigen)} sub={r.breakEven ? `kumuliert im Plus ab ${r.breakEven}` : "über 25 Jahre gerechnet"} />
        <Kachel icon={<TrendingDown />} label="Energiekosten" wert={`−${eur(Math.max(0, s.ersparnis))}/a`} sub={`${eur(r.ist.kosten)} → ${eur(r.ziel.kosten)} pro Jahr`} akzent />
      </div>}

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="card p-5 lg:col-span-3">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-semibold text-slate-900">{r.schritte.length ? "Energieeffizienzklasse" : "Dein Haus heute (Schätzung)"}</h3>
            <div className="flex items-center gap-2 text-sm">
              <KlasseChip klasse={r.ist.klasse} gross /> <ArrowRight className="size-4 text-slate-400" /> <KlasseChip klasse={r.ziel.klasse} gross />
            </div>
          </div>
          <Skala ist={r.ist.kennwert} ziel={r.schritte.length ? r.ziel.kennwert : undefined} />
          <div className="mt-5 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            <Mini label="Endenergie Wärme" a={`${z(endenergieWaerme(r.ist))}`} b={`${z(endenergieWaerme(r.ziel))} kWh`} />
            <Mini label="Heizlast" a={z(r.ist.heizlast, 1)} b={`${z(r.ziel.heizlast, 1)} kW`} />
            <Mini label="Vorlauf (Auslegung)" a={z(r.ist.vorlauf)} b={`${z(r.ziel.vorlauf)} °C`} />
            <Mini label="CO₂" a={z(r.ist.co2, 1)} b={`${z(r.ziel.co2, 1)} t/a`} icon={<Leaf className="size-3.5 text-brand-600" />} />
          </div>
          {r.kal.k !== 1 && <p className="mt-4 text-xs text-slate-500">Auf deinen Verbrauch kalibriert (Faktor {z(r.kal.k, 2)}): Die Normrechnung liegt bei unsanierten Häusern meist über dem echten Verbrauch – die Einsparungen sind daher realistisch statt geschönt.</p>}
          {!e.haus.verbrauch && <p className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">Tipp: Trage oben deinen echten Verbrauch ein – ohne Kalibrierung werden Einsparungen bei Altbauten oft deutlich überschätzt.</p>}
        </div>

        <div className="card overflow-hidden lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 px-5 py-4 text-white">
            <h3 className="font-semibold">Deine nächsten Schritte</h3>
            <p className="text-xs text-slate-300">Was jetzt konkret zu tun ist – in dieser Reihenfolge</p>
          </div>
          <ol className="divide-y divide-slate-100">
            {schritte.map((n, i) => (
              <li key={i} className="flex gap-3 px-5 py-3">
                <span className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${n.dringend ? "bg-rose-500 text-white" : "bg-slate-100 text-slate-600"}`}>{i + 1}</span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-slate-900">{n.titel}</span>
                    <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${ROLLE_STIL[n.rolle].chip}`}>{ROLLEN[n.rolle].kurz}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600">{n.text}</p>
                  {n.link && <a href={n.link.href} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:underline">{n.link.label}<ExternalLink className="size-3" /></a>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {r.schritte.some((x) => x.f.stelle === "BAFA") && (
        <div className={`card flex flex-col gap-3 p-5 sm:flex-row sm:items-center ${e.isfp === "nein" ? "ring-2 ring-amber-300" : ""}`}>
          <div className="flex-1">
            <h3 className="font-semibold text-slate-900">{e.isfp === "nein" ? "Mit iSFP würdest du mehr Förderung bekommen" : "Dein iSFP-Bonus"}</h3>
            <p className="text-sm text-slate-600">Hüll- und Abgleichsförderung mit iSFP {eur(isfp.mit)} statt {eur(isfp.ohne)} ohne – Netto-Vorteil nach iSFP-Kosten: <b className="text-brand-700">{eur(isfp.vorteil)}</b>.</p>
          </div>
          <div className="text-3xl font-bold text-brand-700">+{eur(Math.max(0, isfp.vorteil))}</div>
        </div>
      )}
    </div>
  );
}

function Kachel({ icon, label, wert, sub, akzent }: { icon: React.ReactNode; label: string; wert: string; sub?: string; akzent?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl p-5 shadow-sm ring-1 ${akzent ? "bg-gradient-to-br from-brand-600 to-teal-600 text-white ring-brand-700" : "bg-white ring-slate-200"}`}>
      <div className={`mb-3 flex size-9 items-center justify-center rounded-lg [&>svg]:size-5 ${akzent ? "bg-white/15" : "bg-brand-50 text-brand-600"}`}>{icon}</div>
      <div className={`text-xs font-semibold uppercase tracking-wide ${akzent ? "text-brand-100" : "text-slate-500"}`}>{label}</div>
      <div className="mt-0.5 text-2xl font-bold tracking-tight">{wert}</div>
      {sub && <div className={`mt-0.5 text-xs ${akzent ? "text-brand-100" : "text-slate-500"}`}>{sub}</div>}
    </div>
  );
}

function Mini({ label, a, b, icon }: { label: string; a: string; b: string; icon?: React.ReactNode }) {
  return (
    <div className="rounded-xl bg-slate-50 p-3">
      <div className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">{icon}{label}</div>
      <div className="mt-1 text-slate-400 line-through decoration-slate-300">{a}</div>
      <div className="font-bold text-slate-900">{b}</div>
    </div>
  );
}

const GRENZEN = [0, 30, 50, 75, 100, 130, 160, 200, 250, 300];
function pos(kw: number) {
  const v = Math.min(299, Math.max(0, kw));
  const i = GRENZEN.findIndex((g, j) => v >= g && v < GRENZEN[j + 1]);
  return ((i + (v - GRENZEN[i]) / (GRENZEN[i + 1] - GRENZEN[i])) / KLASSEN.length) * 100;
}

export function Skala({ ist, ziel }: { ist: number; ziel?: number }) {
  return (
    <div className="relative pb-9 pt-9">
      <Marker p={pos(ist)} oben label={`Heute ${z(ist)} kWh/(m²a)`} />
      <div className="flex h-7 overflow-hidden rounded-lg">
        {KLASSEN.map((k) => (
          <div key={k} className="flex flex-1 items-center justify-center text-xs font-bold text-white" style={{ background: KLASSE_FARBE[k] }}>{k}</div>
        ))}
      </div>
      {ziel != null && <Marker p={pos(ziel)} label={`Ziel ${z(ziel)} kWh/(m²a)`} />}
    </div>
  );
}

function Marker({ p, label, oben }: { p: number; label: string; oben?: boolean }) {
  return (
    <div className={`absolute ${oben ? "top-0" : "bottom-0"} -translate-x-1/2 transition-all duration-500`} style={{ left: `${Math.min(92, Math.max(8, p))}%` }}>
      <div className={`flex flex-col items-center ${oben ? "" : "flex-col-reverse"}`}>
        <span className={`whitespace-nowrap rounded-md px-2 py-0.5 text-[11px] font-semibold ${oben ? "bg-slate-800 text-white" : "bg-brand-600 text-white"}`}>{label}</span>
        <span className={`h-2 w-0.5 ${oben ? "bg-slate-800" : "bg-brand-600"}`} />
      </div>
    </div>
  );
}
