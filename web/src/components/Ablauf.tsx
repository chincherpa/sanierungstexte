import type * as React from "react";
import { useState } from "react";
import { Building2, HardHat, Landmark, PlugZap, User, Check, TriangleAlert } from "lucide-react";
import { PHASEN, ROLLEN, type Bereich, type Rolle } from "../content/ablauf";

export const ROLLE_STIL: Record<Rolle, { chip: string; dot: string; ring: string; icon: React.ComponentType<{ className?: string }> }> = {
  bauherr: { chip: "bg-sky-100 text-sky-800", dot: "bg-sky-500", ring: "ring-sky-200", icon: User },
  berater: { chip: "bg-violet-100 text-violet-800", dot: "bg-violet-500", ring: "ring-violet-200", icon: Building2 },
  handwerk: { chip: "bg-amber-100 text-amber-800", dot: "bg-amber-500", ring: "ring-amber-200", icon: HardHat },
  foerderstelle: { chip: "bg-emerald-100 text-emerald-800", dot: "bg-emerald-500", ring: "ring-emerald-200", icon: Landmark },
  netz: { chip: "bg-slate-200 text-slate-700", dot: "bg-slate-500", ring: "ring-slate-200", icon: PlugZap },
};

export default function Ablauf({ bereiche, erledigt, toggle }: { bereiche: Set<Bereich>; erledigt: Record<string, boolean>; toggle: (id: string) => void }) {
  const [filter, setFilter] = useState<Rolle | null>(null);
  const phasen = PHASEN.map((p) => ({ ...p, aufgaben: p.aufgaben.filter((a) => a.bereiche.some((b) => bereiche.has(b))) })).filter((p) => p.aufgaben.length);
  const zaehler = (r: Rolle) => phasen.reduce((s, p) => s + p.aufgaben.filter((a) => a.rolle === r).length, 0);

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {(Object.keys(ROLLEN) as Rolle[]).map((r) => {
          const St = ROLLE_STIL[r];
          const aktiv = filter === r;
          return (
            <button key={r} type="button" onClick={() => setFilter(aktiv ? null : r)}
              className={`card p-4 text-left transition hover:shadow-md ${aktiv ? `ring-2 ${St.ring}` : ""} ${filter && !aktiv ? "opacity-50" : ""}`}>
              <div className="flex items-center justify-between">
                <span className={`flex size-8 items-center justify-center rounded-lg ${St.chip}`}><St.icon className="size-4" /></span>
                <span className="text-xs font-semibold text-slate-400">{zaehler(r)} Aufgaben</span>
              </div>
              <div className="mt-2 text-sm font-semibold text-slate-900">{ROLLEN[r].name}</div>
              <p className="mt-0.5 text-xs leading-snug text-slate-500">{ROLLEN[r].beschreibung}</p>
            </button>
          );
        })}
      </div>
      {filter && <p className="no-print text-sm text-slate-500">Gefiltert: nur Aufgaben für <b>{ROLLEN[filter].name}</b>. <button className="font-semibold text-brand-700" onClick={() => setFilter(null)}>Alle zeigen</button></p>}

      <ol className="relative space-y-4 border-l-2 border-dashed border-slate-200 pl-6 sm:pl-8">
        {phasen.map((p, i) => {
          const sichtbar = p.aufgaben.filter((a) => !filter || a.rolle === filter);
          if (!sichtbar.length) return null;
          const fertig = p.aufgaben.filter((a) => erledigt[`${p.id}:${a.text}`]).length;
          return (
            <li key={p.id} className="relative">
              <span className={`absolute -left-[2.35rem] top-4 flex size-8 items-center justify-center rounded-full text-sm font-bold ring-4 ring-slate-50 sm:-left-[2.85rem] ${fertig === p.aufgaben.length ? "bg-brand-600 text-white" : "bg-white text-slate-700 shadow"}`}>
                {fertig === p.aufgaben.length ? <Check className="size-4" /> : i + 1}
              </span>
              <div className="card overflow-hidden">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 px-5 py-3">
                  <div>
                    <h3 className="font-semibold text-slate-900">{p.titel}</h3>
                    <p className="text-xs text-slate-500">Ziel: {p.ziel}</p>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span>⏱ {p.dauer}</span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 font-semibold">{fertig}/{p.aufgaben.length}</span>
                  </div>
                </div>
                <ul className="divide-y divide-slate-50">
                  {sichtbar.map((a) => {
                    const id = `${p.id}:${a.text}`;
                    const St = ROLLE_STIL[a.rolle];
                    const done = !!erledigt[id];
                    return (
                      <li key={id} className="flex gap-3 px-5 py-2.5">
                        <button type="button" onClick={() => toggle(id)} aria-label="erledigt"
                          className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded border transition ${done ? "border-brand-600 bg-brand-600 text-white" : "border-slate-300 bg-white hover:border-brand-500"}`}>
                          {done && <Check className="size-3.5" strokeWidth={3} />}
                        </button>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`text-sm ${done ? "text-slate-400 line-through" : "text-slate-800"}`}>{a.text}</span>
                            {a.kritisch && !done && <span className="inline-flex items-center gap-0.5 text-[10px] font-bold uppercase text-rose-600"><TriangleAlert className="size-3" />Förderkritisch</span>}
                          </div>
                          {a.detail && <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{a.detail}</p>}
                        </div>
                        <span className={`h-fit shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold ${St.chip}`}>{ROLLEN[a.rolle].kurz}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
