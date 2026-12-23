import type * as React from "react";
import { Check, Plus, Sparkles, X } from "lucide-react";
import type { Eingabe, Ergebnis } from "../engine/fahrplan";
import { KATEGORIE, TYPEN, titel, type MassnahmeOptionen, type MassnahmeTyp } from "../engine/massnahmen";
import { eur, pct, z } from "../engine/format";
import { MASSNAHMEN_INFO } from "../content/massnahmen";
import { KAT_LABEL, MASSNAHME_ICON } from "./icons";
import { Auswahl, Badge, Feld, Schalter, Segment, Tipp, Zahl } from "./ui";

interface Props {
  e: Eingabe;
  r: Ergebnis;
  set: (f: (e: Eingabe) => Eingabe) => void;
}

export function preisCheck(kosten: number, richtwert: number): { farbe: string; text: string } {
  const q = kosten / richtwert;
  if (q < 0.65) return { farbe: "amber", text: "auffällig günstig – Leistungsumfang prüfen" };
  if (q <= 1.3) return { farbe: "green", text: "im üblichen Rahmen" };
  if (q <= 1.7) return { farbe: "amber", text: "eher hoch – Vergleichsangebot einholen" };
  return { farbe: "red", text: "deutlich über Richtwert – unbedingt vergleichen" };
}

export default function Massnahmen({ e, r, set }: Props) {
  const wpVorhanden = e.heizung.traeger === "waermepumpe";
  const sm = (typ: MassnahmeTyp, p: Partial<Eingabe["massnahmen"][MassnahmeTyp]>) =>
    set((x) => ({ ...x, massnahmen: { ...x.massnahmen, [typ]: { ...x.massnahmen[typ], ...p } } }));
  const so = (typ: MassnahmeTyp, p: Partial<MassnahmeOptionen>) =>
    set((x) => ({ ...x, massnahmen: { ...x.massnahmen, [typ]: { ...x.massnahmen[typ], optionen: { ...x.massnahmen[typ].optionen, ...p } } } }));
  const aktive = TYPEN.filter((t) => e.massnahmen[t].aktiv && !(t === "waermepumpe" && wpVorhanden));

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {TYPEN.map((t) => {
          const Icon = MASSNAHME_ICON[t];
          const an = e.massnahmen[t].aktiv;
          const gesperrt = t === "waermepumpe" && wpVorhanden;
          return (
            <button key={t} type="button" disabled={gesperrt} onClick={() => sm(t, { aktiv: !an })}
              className={`group relative flex flex-col items-center gap-2 rounded-2xl p-4 text-center ring-1 transition ${gesperrt ? "cursor-not-allowed bg-slate-100 opacity-50 ring-slate-200" : an ? "bg-brand-600 text-white shadow-lg shadow-brand-600/25 ring-brand-600" : "bg-white text-slate-700 ring-slate-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-brand-300"}`}>
              <span className={`absolute right-2 top-2 flex size-5 items-center justify-center rounded-full ${an ? "bg-white text-brand-700" : "bg-slate-100 text-slate-400 group-hover:bg-brand-50 group-hover:text-brand-600"}`}>
                {an ? <Check className="size-3.5" strokeWidth={3} /> : <Plus className="size-3.5" strokeWidth={3} />}
              </span>
              <Icon className={`size-7 ${an ? "text-white" : "text-brand-600"}`} strokeWidth={1.6} />
              <span className="text-sm font-semibold leading-tight">{titel(t, e.haus)}</span>
              <span className={`text-[11px] ${an ? "text-brand-100" : "text-slate-400"}`}>{gesperrt ? "schon vorhanden" : KAT_LABEL[KATEGORIE[t]]}</span>
            </button>
          );
        })}
      </div>

      {aktive.length === 0 && (
        <div className="card flex flex-col items-center gap-2 p-10 text-center text-slate-500">
          <Sparkles className="size-8 text-brand-500" />
          <p className="font-medium text-slate-700">Wähle oben die Maßnahmen, die du planst oder für die du Angebote hast.</p>
          <p className="text-sm">Du siehst sofort Förderung, Eigenanteil, Reihenfolge, Ablauf und alle Checklisten.</p>
        </div>
      )}

      <div className="grid gap-4 xl:grid-cols-2">
        {aktive.map((t) => {
          const m = e.massnahmen[t];
          const s = r.schritte.find((x) => x.u.m.typ === t);
          if (!s) return null;
          const Icon = MASSNAHME_ICON[t];
          const o = m.optionen;
          const u = s.u;
          const check = m.angebot ? preisCheck(m.angebot, u.richtwert) : null;
          const fl = u.bauteil ? r.flaechen[u.bauteil] : undefined;
          let einheitspreis = "";
          if (m.angebot && fl) einheitspreis = `${z(m.angebot / fl)} €/m²`;
          if (m.angebot && t === "pv" && o.kwp) einheitspreis = `${z(m.angebot / o.kwp)} €/kWp`;
          if (m.angebot && t === "waermepumpe" && u.wpLeistung) einheitspreis = `${z(m.angebot / u.wpLeistung)} €/kW`;
          return (
            <div key={t} className="card fade-in overflow-hidden">
              <div className="flex items-center gap-3 border-b border-slate-100 bg-gradient-to-r from-brand-50 to-white px-5 py-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-white text-brand-600 ring-1 ring-brand-100"><Icon className="size-5" /></div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-slate-900">{u.titel}</h3>
                  <p className="truncate text-xs text-slate-500">{MASSNAHMEN_INFO[t].kurz}</p>
                </div>
                <button type="button" onClick={() => sm(t, { aktiv: false })} className="no-print rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700" aria-label="Entfernen"><X className="size-4" /></button>
              </div>
              <div className="grid gap-4 p-5 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Feld label="Angebotspreis (brutto, inkl. aller Nebenarbeiten)">
                    <Zahl gross wert={m.angebot} onChange={(v) => sm(t, { angebot: v })} einheit="€" placeholder={`Richtwert ≈ ${eur(u.richtwert)}`} />
                  </Feld>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    {!m.angebot && <span>Noch kein Angebot? Gerechnet wird mit dem Richtwert <b className="text-slate-700">{eur(u.richtwert)}</b>.</span>}
                    {check && <Badge farbe={check.farbe}>{check.text}</Badge>}
                    {m.angebot && <span>Richtwert {eur(u.richtwert)}{einheitspreis && ` · dein Angebot: ${einheitspreis}`}</span>}
                  </div>
                </div>

                {(t === "fassade" || t === "dach" || t === "kellerdecke" || t === "fenster") && u.bauteil && (
                  <Feld label={t === "fenster" ? "Fensterfläche" : "Fläche"} hilfe="Aus dem Angebot übernehmen – bestimmt die Einsparung.">
                    <Zahl wert={e.flaechen[u.bauteil] ?? null} placeholder={z(r.geschaetzt[u.bauteil] ?? 0)} einheit="m²" onChange={(v) => set((x) => ({ ...x, flaechen: { ...x.flaechen, [u.bauteil!]: v } }))} />
                  </Feld>
                )}
                {t === "fassade" && (
                  <Feld label="System"><Auswahl wert={o.system ?? "wdvs"} onChange={(v) => so(t, { system: v })} optionen={[["wdvs", "WDVS (Dämmputz)"], ["vhf", "Vorhangfassade"], ["kern", "Kerndämmung (Einblas)"], ["innen", "Innendämmung"]]} /></Feld>
                )}
                {t === "dach" && e.haus.dachtyp === "ausgebaut" && (
                  <Feld label="Variante"><Auswahl wert={o.variante ?? "zwischensparren"} onChange={(v) => so(t, { variante: v })} optionen={[["zwischensparren", "Zwischensparren (von innen)"], ["aufsparren", "Aufsparren (mit Neueindeckung)"]]} /></Feld>
                )}
                {(t === "fassade" || t === "dach" || t === "kellerdecke") && (
                  <>
                    <Feld label="Dämmstärke" hilfe={u.daemmstaerkeFuerAnforderung ? `Für die Förderung nötig: ca. ${z(Math.ceil(u.daemmstaerkeFuerAnforderung))} cm bei diesem λ.` : undefined}>
                      <Zahl wert={o.daemmstaerke_cm ?? null} einheit="cm" onChange={(v) => v != null && so(t, { daemmstaerke_cm: v })} />
                    </Feld>
                    <Feld label="Wärmeleitfähigkeit λ" hilfe="Steht im Angebot (WLG 035 = 0,035). Kleiner ist besser.">
                      <Auswahl wert={o.lambda ?? 0.035} onChange={(v) => so(t, { lambda: v })} optionen={[[0.022, "0,022 (PIR/PU)"], [0.032, "0,032 (EPS grau)"], [0.035, "0,035 (Mineralwolle/EPS)"], [0.04, "0,040 (Holzfaser/Zellulose)"], [0.045, "0,045"]]} />
                    </Feld>
                  </>
                )}
                {t === "fenster" && (
                  <Feld label="Uw-Wert laut Angebot" hilfe="Uw = ganzes Fenster (nicht Ug!). Förderfähig bis 0,95.">
                    <Auswahl wert={o.uw ?? 0.9} onChange={(v) => so(t, { uw: v })} optionen={[[0.7, "0,7 (Passivhaus)"], [0.8, "0,8"], [0.9, "0,9 (3-fach)"], [0.95, "0,95"], [1.1, "1,1 (2-fach)"], [1.3, "1,3"]]} />
                  </Feld>
                )}
                {t === "waermepumpe" && (
                  <>
                    <Feld label="Wärmequelle"><Segment wert={o.quelle ?? "luft"} onChange={(v) => so(t, { quelle: v })} optionen={[["luft", "Luft"], ["sole", "Erdwärme"], ["wasser", "Grundwasser"]]} /></Feld>
                    <Feld label="Heizkörper" hilfe="Größere Heizflächen senken die Vorlauftemperatur und verbessern die Effizienz deutlich.">
                      <Auswahl wert={o.hk_faktor ?? 1} onChange={(v) => so(t, { hk_faktor: v })} optionen={[[1, "bleiben wie sie sind"], [1.2, "einige vergrößern (+20 %)"], [1.4, "viele vergrößern (+40 %)"]]} />
                    </Feld>
                    <Feld label="Leistung laut Angebot" hilfe={`Leer = Auslegung durch den Rechner (${z(r.einzel.find((x) => x.u.m.typ === "waermepumpe")?.u.wpLeistung ?? 0)} kW). Die genaue Leistung ergibt die Heizlastberechnung.`}>
                      <Zahl wert={o.leistung_kw ?? null} einheit="kW" onChange={(v) => so(t, { leistung_kw: v })} placeholder="automatisch" />
                    </Feld>
                    <div className="space-y-1">
                      <Schalter label="Natürliches Kältemittel (R290)" hilfe="+5 % Effizienzbonus" wert={o.natuerlich ?? true} onChange={(v) => so(t, { natuerlich: v })} />
                      <Schalter label="Alte Heizung defekt / dringend" wert={o.dringend ?? false} onChange={(v) => so(t, { dringend: v })} />
                    </div>
                  </>
                )}
                {t === "pv" && (
                  <>
                    <Feld label="Anlagengröße"><Zahl wert={o.kwp ?? null} einheit="kWp" onChange={(v) => v != null && so(t, { kwp: v })} /></Feld>
                    <Feld label="Batteriespeicher"><Zahl wert={o.speicher_kwh ?? 0} einheit="kWh" onChange={(v) => so(t, { speicher_kwh: v ?? 0 })} /></Feld>
                    <Feld label="Ausrichtung"><Auswahl wert={o.ausrichtung ?? "sued"} onChange={(v) => so(t, { ausrichtung: v })} optionen={[["sued", "Süd"], ["suedost", "Südost"], ["suedwest", "Südwest"], ["ost_west", "Ost/West"], ["nord", "Nord (flach)"]]} /></Feld>
                  </>
                )}
                {KATEGORIE[t] !== "pv" && (
                  <Feld label="davon Ohnehin-Kosten" hilfe="Was ohnehin fällig wäre (z. B. neuer Putz, Gerüst, neue Eindeckung, kaputter Kessel). Wird bei der Amortisation abgezogen.">
                    <Zahl wert={m.ohnehin || null} einheit="€" placeholder="0" onChange={(v) => sm(t, { ohnehin: v ?? 0 })} />
                  </Feld>
                )}
              </div>
              <div className="grid grid-cols-3 divide-x divide-slate-100 border-t border-slate-100 bg-slate-50/60 text-center">
                <Kennzahl label="Förderung" wert={s.f.betrag > 0 ? eur(s.f.betrag) : "–"} sub={s.f.betrag > 0 ? `${pct(s.f.satz)} · ${s.f.stelle}` : s.f.programm} gut={s.f.betrag > 0} />
                <Kennzahl label="Eigenanteil" wert={eur(s.eigen)} sub={s.f.steuer35c > 0 ? <span className="inline-flex items-center gap-1">alt. § 35c: {eur(s.f.steuer35c)} <Tipp text="Statt Zuschuss: 20 % Steuerbonus über 3 Jahre. Nicht kombinierbar." /></span> : undefined} />
                <Kennzahl label="Ersparnis" wert={s.ersparnis > 0 ? `${eur(s.ersparnis)}/a` : "–"} sub={s.amortD ? `Amortisation ≈ ${s.amortD} J.` : s.ersparnis > 0 ? "Amortisation > 40 J." : undefined} />
              </div>
              {!u.foerderfaehig && KATEGORIE[t] !== "pv" && (
                <div className="border-t border-rose-100 bg-rose-50 px-5 py-2 text-xs font-medium text-rose-700">⚠ {u.hinweise.find((h) => h.includes("Förderanforderung") || h.includes("beheizt")) ?? "Förderanforderung nicht erfüllt"}</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Kennzahl({ label, wert, sub, gut }: { label: string; wert: string; sub?: React.ReactNode; gut?: boolean }) {
  return (
    <div className="px-2 py-3">
      <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">{label}</div>
      <div className={`text-base font-bold ${gut ? "text-brand-700" : "text-slate-900"}`}>{wert}</div>
      {sub && <div className="text-[11px] text-slate-500">{sub}</div>}
    </div>
  );
}
