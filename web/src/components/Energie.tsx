import type { Ergebnis } from "../engine/fahrplan";
import type { Bilanz } from "../engine/physik";
import { BAUTEIL_NAMEN, type BauteilKey } from "../engine/parameter";
import { eur, z } from "../engine/format";

const NAMEN: Record<string, string> = { ...BAUTEIL_NAMEN, waermebruecken: "Wärmebrücken", lueftung: "Lüftung / Undichtheit" };

type VK = BauteilKey | "waermebruecken" | "lueftung";

/** Verluste beider Zustände mit dem Kalibrierfaktor des Ist-Zustands – sonst nicht vergleichbar. */
function verluste(b: Bilanz, faktor: number, gt: number): Record<string, number> {
  const out: Record<string, number> = {};
  for (const [k, h] of Object.entries(b.hBauteile)) out[k] = (h ?? 0) * gt * faktor;
  out.waermebruecken = b.hWb * gt * faktor;
  out.lueftung = b.hV * gt * faktor;
  return out;
}

export default function Energie({ r }: { r: Ergebnis }) {
  const gt = r.par.klima.heizgradstunden_kkh;
  const vIst = verluste(r.ist, r.ist.kalibrierung, gt);
  const vZiel = verluste(r.ziel, r.ist.kalibrierung, gt);
  const keys = Object.keys(vIst) as VK[];
  const max = Math.max(...keys.map((k) => vIst[k] ?? 0));
  const summeIst = keys.reduce((s, k) => s + (vIst[k] ?? 0), 0);
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="card p-5">
        <h3 className="font-semibold text-slate-900">Wo dein Haus Wärme verliert</h3>
        <p className="mb-4 text-xs text-slate-500">Wärmeverluste pro Jahr, heute <span className="inline-block size-2 rounded-sm bg-slate-400" /> und nach allen Maßnahmen <span className="inline-block size-2 rounded-sm bg-brand-500" /></p>
        <div className="space-y-3">
          {keys.sort((a, b) => (vIst[b] ?? 0) - (vIst[a] ?? 0)).map((k) => {
            const a = vIst[k] ?? 0;
            const b = vZiel[k] ?? 0;
            return (
              <div key={k}>
                <div className="flex justify-between text-xs"><span className="font-medium text-slate-700">{NAMEN[k]}</span><span className="text-slate-500">{z((a / summeIst) * 100)} % · {z(a)} → <b className="text-brand-700">{z(b)}</b> kWh</span></div>
                <div className="relative mt-1 h-3 overflow-hidden rounded-full bg-slate-100">
                  <div className="absolute inset-y-0 left-0 rounded-full bg-slate-300 transition-all duration-500" style={{ width: `${(a / max) * 100}%` }} />
                  <div className="absolute inset-y-0 left-0 rounded-full bg-brand-500 transition-all duration-500" style={{ width: `${(b / max) * 100}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="card p-5">
        <h3 className="font-semibold text-slate-900">Wirtschaftlichkeit über 25 Jahre</h3>
        <p className="mb-3 text-xs text-slate-500">Kumulierte Bilanz gegenüber „Nichts tun“: eingesparte Energiekosten minus Eigenanteil (ohne Ohnehin-Kosten). Energiepreise +4 %/a (Gas/Öl), +2 %/a (Strom).</p>
        <Cashflow r={r} />
      </div>
      <div className="card p-5 lg:col-span-2">
        <h3 className="mb-3 font-semibold text-slate-900">Jährliche Energiekosten</h3>
        <Kostenbalken r={r} />
      </div>
    </div>
  );
}

function Cashflow({ r }: { r: Ergebnis }) {
  const W = 560, H = 240, P = { l: 56, r: 12, t: 14, b: 26 };
  const d = r.cashflow;
  const vals = d.map((x) => x.kum);
  const lo = Math.min(0, ...vals), hi = Math.max(0, ...vals);
  const sx = (i: number) => P.l + (i / (d.length - 1)) * (W - P.l - P.r);
  const sy = (v: number) => P.t + (1 - (v - lo) / (hi - lo || 1)) * (H - P.t - P.b);
  const pfad = d.map((x, i) => `${i ? "L" : "M"}${sx(i).toFixed(1)},${sy(x.kum).toFixed(1)}`).join("");
  const flaeche = `${pfad}L${sx(d.length - 1)},${sy(0)}L${sx(0)},${sy(0)}Z`;
  const ticks = 4;
  const ende = d[d.length - 1];
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Kumulierte Bilanz">
        <defs>
          <linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#10b981" stopOpacity=".35" /><stop offset="1" stopColor="#10b981" stopOpacity="0" /></linearGradient>
          <clipPath id="oben"><rect x="0" y="0" width={W} height={sy(0)} /></clipPath>
          <clipPath id="unten"><rect x="0" y={sy(0)} width={W} height={H} /></clipPath>
        </defs>
        {Array.from({ length: ticks + 1 }, (_, i) => lo + ((hi - lo) * i) / ticks).map((v) => (
          <g key={v}>
            <line x1={P.l} x2={W - P.r} y1={sy(v)} y2={sy(v)} stroke="#e2e8f0" />
            <text x={P.l - 6} y={sy(v) + 4} textAnchor="end" fontSize="10" fill="#64748b">{z(v / 1000)}k</text>
          </g>
        ))}
        <line x1={P.l} x2={W - P.r} y1={sy(0)} y2={sy(0)} stroke="#94a3b8" />
        <path d={flaeche} fill="url(#g)" clipPath="url(#oben)" />
        <path d={flaeche} fill="#f43f5e" fillOpacity=".12" clipPath="url(#unten)" />
        <path d={pfad} fill="none" stroke="#059669" strokeWidth="2.5" strokeLinejoin="round" />
        {d.map((x, i) => (i % 4 === 0 || i === d.length - 1) && <text key={x.jahr} x={sx(i)} y={H - 8} textAnchor="middle" fontSize="10" fill="#64748b">{x.jahr}</text>)}
        {r.breakEven && (() => {
          const i = d.findIndex((x) => x.jahr === r.breakEven);
          return <g><circle cx={sx(i)} cy={sy(d[i].kum)} r="4.5" fill="#059669" stroke="white" strokeWidth="2" /><text x={sx(i)} y={sy(d[i].kum) - 10} textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">im Plus ab {r.breakEven}</text></g>;
        })()}
      </svg>
      <div className="mt-2 grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-lg bg-slate-50 p-2"><div className="text-slate-500">Bilanz nach 25 J.</div><div className={`text-sm font-bold ${ende.kum >= 0 ? "text-brand-700" : "text-rose-600"}`}>{eur(ende.kum)}</div></div>
        <div className="rounded-lg bg-slate-50 p-2"><div className="text-slate-500">Energiekosten gespart</div><div className="text-sm font-bold text-slate-900">{eur(d.reduce((s, x) => s + x.ref - x.plan, 0))}</div></div>
        <div className="rounded-lg bg-slate-50 p-2"><div className="text-slate-500">CO₂ vermieden</div><div className="text-sm font-bold text-slate-900">{z(d.reduce((s, x) => s + r.ist.co2 - x.co2, 0))} t</div></div>
      </div>
    </div>
  );
}

function Kostenbalken({ r }: { r: Ergebnis }) {
  const d = r.cashflow.filter((_, i) => i % 2 === 0);
  const max = Math.max(...d.map((x) => x.ref));
  return (
    <div>
      <div className="flex h-44 items-end gap-1.5">
        {d.map((x) => (
          <div key={x.jahr} className="group relative flex flex-1 items-end justify-center gap-0.5">
            <div className="w-1/2 rounded-t bg-slate-300 transition-all" style={{ height: `${(x.ref / max) * 160}px` }} />
            <div className="w-1/2 rounded-t bg-brand-500 transition-all" style={{ height: `${(Math.max(0, x.plan) / max) * 160}px` }} />
            <div className="pointer-events-none absolute bottom-full mb-1 hidden whitespace-nowrap rounded bg-slate-900 px-2 py-1 text-[10px] text-white group-hover:block">{x.jahr}: {eur(x.ref)} → {eur(x.plan)}</div>
          </div>
        ))}
      </div>
      <div className="mt-1 flex gap-1.5">{d.map((x) => <div key={x.jahr} className="flex-1 text-center text-[10px] text-slate-400">{String(x.jahr).slice(2)}</div>)}</div>
      <p className="mt-2 text-xs text-slate-500"><span className="inline-block size-2 rounded-sm bg-slate-300" /> Nichts tun · <span className="inline-block size-2 rounded-sm bg-brand-500" /> mit Fahrplan (inkl. Haushaltsstrom, Grundpreise, Wartung, abzüglich Einspeisevergütung)</p>
    </div>
  );
}
