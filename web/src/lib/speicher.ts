import type { Eingabe } from "../engine/fahrplan";
import { standardEingabe } from "../engine/defaults";

const KEY = "sanierungskompass:v1";

function mergeDefaults(x: Partial<Eingabe>): Eingabe {
  const d = standardEingabe();
  return {
    ...d, ...x,
    haus: { ...d.haus, ...x.haus }, heizung: { ...d.heizung, ...x.heizung }, plan: { ...d.plan, ...x.plan },
    preise: { ...d.preise, ...x.preise }, flaechen: { ...x.flaechen }, uWerte: { ...x.uWerte },
    massnahmen: Object.fromEntries(Object.entries(d.massnahmen).map(([k, v]) => {
      const u = (x.massnahmen as any)?.[k] ?? {};
      return [k, { ...v, ...u, optionen: { ...v.optionen, ...u.optionen } }];
    })) as Eingabe["massnahmen"],
  };
}

export function laden(): { e: Eingabe; erledigt: Record<string, boolean> } {
  try {
    const h = new URLSearchParams(location.hash.slice(1)).get("s");
    if (h) {
      const e = mergeDefaults(JSON.parse(decodeURIComponent(escape(atob(h)))));
      history.replaceState(null, "", location.pathname);
      return { e, erledigt: {} };
    }
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return { e: mergeDefaults(p.e), erledigt: p.erledigt ?? {} };
    }
  } catch { /* ignorieren */ }
  return { e: standardEingabe(), erledigt: {} };
}

export function speichern(e: Eingabe, erledigt: Record<string, boolean>) {
  try { localStorage.setItem(KEY, JSON.stringify({ e, erledigt })); } catch { /* voll */ }
}

export function teilenLink(e: Eingabe): string {
  const s = btoa(unescape(encodeURIComponent(JSON.stringify(e))));
  return `${location.origin}${location.pathname}#s=${s}`;
}
