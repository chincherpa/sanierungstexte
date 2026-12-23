import { type ReactNode, useEffect, useState } from "react";
import { Info } from "lucide-react";

export function Feld({ label, hilfe, children, className = "" }: { label: string; hilfe?: string; children: ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 flex items-center gap-1 text-sm font-medium text-slate-700">
        {label}
        {hilfe && <Tipp text={hilfe} />}
      </span>
      {children}
    </label>
  );
}

export function Tipp({ text }: { text: string }) {
  return (
    <span className="group relative inline-flex cursor-help text-slate-400">
      <Info className="size-3.5" />
      <span className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 w-64 -translate-x-1/2 rounded-lg bg-slate-900 px-3 py-2 text-xs font-normal leading-snug text-white opacity-0 shadow-lg transition group-hover:opacity-100">
        {text}
      </span>
    </span>
  );
}

export function parseZahl(t: string): number | null {
  const s = t.trim();
  if (s === "") return null;
  // deutsches Format: "12.000" = 12000, "0,9" = 0.9; "0.9" (1–2 Nachkommastellen) wird als Dezimalzahl gelesen
  const norm = /^-?\d+\.\d{1,2}$/.test(s) ? s : s.replace(/\./g, "").replace(",", ".");
  const n = Number(norm);
  return Number.isNaN(n) ? null : n;
}

export function Zahl({ wert, onChange, einheit, placeholder, gross }: {
  wert: number | null | undefined; onChange: (v: number | null) => void; einheit?: string; placeholder?: string; gross?: boolean;
}) {
  const [text, setText] = useState(wert == null ? "" : String(wert).replace(".", ","));
  const [letzter, setLetzter] = useState<number | null | undefined>(wert);
  useEffect(() => {
    if (wert !== letzter) {
      setText(wert == null ? "" : String(wert).replace(".", ","));
      setLetzter(wert);
    }
  }, [wert, letzter]);
  return (
    <div className="relative">
      <input
        className={`input ${einheit ? "pr-16" : ""} ${gross ? "py-2.5 text-lg font-semibold" : ""}`}
        inputMode="decimal"
        value={text}
        placeholder={placeholder}
        onChange={(ev) => {
          const t = ev.target.value.replace(/[^\d.,-]/g, "");
          setText(t);
          const n = parseZahl(t);
          setLetzter(n);
          onChange(n);
        }}
      />
      {einheit && <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-slate-400">{einheit}</span>}
    </div>
  );
}

export function Auswahl<T extends string | number>({ wert, onChange, optionen }: { wert: T; onChange: (v: T) => void; optionen: [T, string][] }) {
  return (
    <select className="input pr-8" value={String(wert)} onChange={(e) => {
      const o = optionen.find(([v]) => String(v) === e.target.value);
      if (o) onChange(o[0]);
    }}>
      {optionen.map(([v, l]) => <option key={String(v)} value={String(v)}>{l}</option>)}
    </select>
  );
}

export function Segment<T extends string>({ wert, onChange, optionen }: { wert: T; onChange: (v: T) => void; optionen: [T, string][] }) {
  return (
    <div className="inline-flex w-full rounded-lg bg-slate-100 p-1">
      {optionen.map(([v, l]) => (
        <button key={v} type="button" onClick={() => onChange(v)}
          className={`flex-1 rounded-md px-2 py-1.5 text-xs font-semibold transition sm:text-sm ${wert === v ? "bg-white text-brand-700 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}>
          {l}
        </button>
      ))}
    </div>
  );
}

export function Schalter({ wert, onChange, label, hilfe }: { wert: boolean; onChange: (v: boolean) => void; label: string; hilfe?: string }) {
  return (
    <button type="button" onClick={() => onChange(!wert)} className="flex w-full items-center justify-between gap-3 rounded-lg px-1 py-1.5 text-left">
      <span className="flex items-center gap-1 text-sm text-slate-700">{label}{hilfe && <Tipp text={hilfe} />}</span>
      <span className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition ${wert ? "bg-brand-500" : "bg-slate-300"}`}>
        <span className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition ${wert ? "left-5.5" : "left-0.5"}`} />
      </span>
    </button>
  );
}

const BADGE: Record<string, string> = {
  green: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  amber: "bg-amber-50 text-amber-800 ring-amber-600/20",
  red: "bg-rose-50 text-rose-700 ring-rose-600/20",
  slate: "bg-slate-100 text-slate-600 ring-slate-500/20",
  sky: "bg-sky-50 text-sky-700 ring-sky-600/20",
  violet: "bg-violet-50 text-violet-700 ring-violet-600/20",
};
export function Badge({ farbe = "slate", children }: { farbe?: string; children: ReactNode }) {
  return <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${BADGE[farbe]}`}>{children}</span>;
}

export function Abschnitt({ id, icon, titel, untertitel, children }: { id: string; icon: ReactNode; titel: string; untertitel?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <div className="mb-5 flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm shadow-brand-600/30">{icon}</div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">{titel}</h2>
          {untertitel && <p className="mt-0.5 text-slate-500">{untertitel}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

export const KLASSE_FARBE: Record<string, string> = {
  "A+": "#047857", A: "#16a34a", B: "#65a30d", C: "#a3a30d", D: "#ca8a04", E: "#ea8a0c", F: "#ea580c", G: "#dc2626", H: "#b91c1c",
};

export function KlasseChip({ klasse, gross }: { klasse: string; gross?: boolean }) {
  return (
    <span className={`inline-flex items-center justify-center rounded-md font-bold text-white ${gross ? "h-9 min-w-11 px-2 text-lg" : "h-6 min-w-8 px-1.5 text-xs"}`} style={{ background: KLASSE_FARBE[klasse] }}>
      {klasse}
    </span>
  );
}
