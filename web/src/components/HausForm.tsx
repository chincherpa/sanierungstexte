import { useState } from "react";
import { ChevronDown, Flame, House, Ruler, Users } from "lucide-react";
import type { Eingabe } from "../engine/fahrplan";
import type { BauteilKey } from "../engine/parameter";
import { BAUTEIL_NAMEN, uTypisch } from "../engine/parameter";
import { vorlaufStandard } from "../engine/fahrplan";
import { z } from "../engine/format";
import { Auswahl, Feld, Schalter, Segment, Zahl } from "./ui";

interface Props {
  e: Eingabe;
  set: (f: (e: Eingabe) => Eingabe) => void;
  geschaetzt: Partial<Record<BauteilKey, number>>;
}

export default function HausForm({ e, set, geschaetzt }: Props) {
  const [mehr, setMehr] = useState(false);
  const h = e.haus;
  const sh = (p: Partial<Eingabe["haus"]>) => set((x) => ({ ...x, haus: { ...x.haus, ...p } }));
  const sz = (p: Partial<Eingabe["heizung"]>) => set((x) => ({ ...x, heizung: { ...x.heizung, ...p } }));
  const ut = uTypisch(h.baujahr);
  const artOptionen: [string, string][] = e.heizung.traeger === "waermepumpe"
    ? [["luft", "Luft-Wasser"], ["sole", "Sole-Wasser"], ["wasser", "Wasser-Wasser"]]
    : [["brennwert", "Brennwertkessel"], ["niedertemperatur", "Niedertemperaturkessel"], ["konstanttemperatur", "Konstanttemperaturkessel (alt)"]];
  const einheit = e.heizung.traeger === "oel" ? "kWh/a (1 l ≈ 10 kWh)" : e.heizung.traeger === "waermepumpe" ? "kWh Strom/a" : "kWh/a";

  return (
    <div className="card p-5 sm:p-6">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-3">
          <h3 className="flex items-center gap-2 font-semibold text-slate-900"><House className="size-4 text-brand-600" />Gebäude</h3>
          <div className="grid grid-cols-2 gap-3">
            <Feld label="Baujahr"><Zahl wert={h.baujahr} onChange={(v) => v && v > 1800 && sh({ baujahr: v })} /></Feld>
            <Feld label="Wohnfläche"><Zahl wert={h.wohnflaeche} einheit="m²" onChange={(v) => v && v > 20 && sh({ wohnflaeche: v })} /></Feld>
          </div>
          <Feld label="Haustyp">
            <Auswahl wert={h.haustyp} onChange={(v) => sh({ haustyp: v })} optionen={[["freistehend", "Freistehendes Haus"], ["doppelhaus", "Doppelhaushälfte"], ["reihenendhaus", "Reihenendhaus"], ["reihenmittelhaus", "Reihenmittelhaus"]]} />
          </Feld>
          <div className="grid grid-cols-2 gap-3">
            <Feld label="Vollgeschosse"><Auswahl wert={h.geschosse} onChange={(v) => sh({ geschosse: v })} optionen={[[1, "1"], [2, "2"], [3, "3"]]} /></Feld>
            <Feld label="Wohneinheiten" hilfe="Förderhöchstgrenzen gelten pro Wohneinheit."><Auswahl wert={h.wohneinheiten} onChange={(v) => sh({ wohneinheiten: v })} optionen={[[1, "1"], [2, "2"], [3, "3"], [4, "4"]]} /></Feld>
          </div>
          <Feld label="Dach">
            <Auswahl wert={h.dachtyp} onChange={(v) => sh({ dachtyp: v })} optionen={[["unbeheizter_dachboden", "Dachboden unbeheizt"], ["ausgebaut", "Dach ausgebaut / bewohnt"], ["flachdach", "Flachdach"]]} />
          </Feld>
          <Feld label="Keller">
            <Auswahl wert={h.keller} onChange={(v) => sh({ keller: v })} optionen={[["unbeheizt", "Keller unbeheizt"], ["beheizt", "Keller beheizt"], ["keiner", "Kein Keller (Bodenplatte)"]]} />
          </Feld>
        </div>

        <div className="space-y-3">
          <h3 className="flex items-center gap-2 font-semibold text-slate-900"><Flame className="size-4 text-brand-600" />Heizung & Verbrauch</h3>
          <Feld label="Heizung heute">
            <Segment wert={e.heizung.traeger} onChange={(v) => sz({ traeger: v, art: v === "waermepumpe" ? "luft" : e.heizung.traeger === "waermepumpe" ? "niedertemperatur" : e.heizung.art })} optionen={[["gas", "Gas"], ["oel", "Öl"], ["waermepumpe", "Wärmepumpe"]]} />
          </Feld>
          <div className="grid grid-cols-2 gap-3">
            <Feld label="Art"><Auswahl wert={e.heizung.art} onChange={(v) => sz({ art: v })} optionen={artOptionen} /></Feld>
            <Feld label="Baujahr Heizung"><Zahl wert={e.heizung.baujahr} onChange={(v) => sz({ baujahr: v })} placeholder="z. B. 2001" /></Feld>
          </div>
          <Feld label="Verbrauch Heizung + Warmwasser" hilfe="Durchschnitt der letzten 3 Jahre laut Abrechnung. Damit wird die Rechnung auf dein Haus kalibriert – ohne werden Einsparungen oft überschätzt.">
            <Zahl wert={h.verbrauch} onChange={(v) => sh({ verbrauch: v })} einheit={einheit} placeholder="empfohlen, z. B. 22000" />
          </Feld>
          <Feld label="Nötige Vorlauftemperatur heute" hilfe="Am kältesten Tag. Weißt du es nicht, nimm den Standardwert nach Baujahr. Test: Vorlauf im Winter auf 55 °C begrenzen – bleibt es warm?">
            <Zahl wert={h.vorlauf} onChange={(v) => sh({ vorlauf: v })} einheit="°C" placeholder={`Standard ${vorlaufStandard(h.baujahr, h.fussbodenheizung)} °C`} />
          </Feld>
          <Schalter label="Fußbodenheizung" wert={h.fussbodenheizung} onChange={(v) => sh({ fussbodenheizung: v })} />
          <Schalter label="Hydraulischer Abgleich bereits gemacht" wert={e.heizung.abgleich} onChange={(v) => sz({ abgleich: v })} />
        </div>

        <div className="space-y-3">
          <h3 className="flex items-center gap-2 font-semibold text-slate-900"><Users className="size-4 text-brand-600" />Haushalt & Förderstatus</h3>
          <div className="grid grid-cols-2 gap-3">
            <Feld label="Personen"><Auswahl wert={h.personen} onChange={(v) => sh({ personen: v })} optionen={[1, 2, 3, 4, 5, 6].map((n) => [n, String(n)] as [number, string])} /></Feld>
            <Feld label="Startjahr"><Auswahl wert={e.plan.startjahr} onChange={(v) => set((x) => ({ ...x, plan: { ...x.plan, startjahr: v } }))} optionen={[2026, 2027, 2028, 2029].map((n) => [n, String(n)] as [number, string])} /></Feld>
          </div>
          <Schalter label="Ich wohne selbst im Haus" hilfe="Klimageschwindigkeits- und Einkommensbonus gibt es nur für selbstnutzende Eigentümer. Der Steuerbonus § 35c ebenfalls." wert={h.selbstnutzer} onChange={(v) => sh({ selbstnutzer: v })} />
          <Schalter label="Haushaltseinkommen ≤ 40.000 € (zvE)" hilfe="Zu versteuerndes Haushaltseinkommen im Mittel des 2. und 3. Jahres vor Antrag. Bringt +30 % Förderung auf die Heizung." wert={h.einkommensbonus} onChange={(v) => sh({ einkommensbonus: v })} />
          <Schalter label="E-Auto vorhanden / geplant" wert={h.eAuto} onChange={(v) => sh({ eAuto: v })} />
          <Feld label="Individueller Sanierungsfahrplan (iSFP)" hilfe="Ein iSFP vom Energieberater bringt +5 % auf alle Hüllmaßnahmen und verdoppelt die förderfähigen Kosten auf 60.000 € pro Jahr.">
            <Segment wert={e.isfp} onChange={(v) => set((x) => ({ ...x, isfp: v }))} optionen={[["nein", "Kein iSFP"], ["geplant", "Geplant"], ["vorhanden", "Vorhanden"]]} />
          </Feld>
        </div>
      </div>

      <button type="button" onClick={() => setMehr(!mehr)} className="no-print mt-5 flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-900">
        <Ruler className="size-4" /> Flächen, U-Werte & Energiepreise anpassen
        <ChevronDown className={`size-4 transition ${mehr ? "rotate-180" : ""}`} />
      </button>
      {mehr && (
        <div className="fade-in mt-4 grid gap-6 rounded-xl bg-slate-50 p-4 lg:grid-cols-3">
          <div className="space-y-2 lg:col-span-2">
            <p className="text-sm text-slate-600">Leer lassen = Schätzung aus Wohnfläche und Baujahr. Echte Werte aus Plänen, Aufmaß oder Angebot machen die Rechnung genauer.</p>
            <div className="grid gap-x-4 gap-y-2 sm:grid-cols-2">
              {(Object.keys(geschaetzt) as BauteilKey[]).map((k) => (
                <div key={k} className="grid grid-cols-[1fr_6.5rem_6.5rem] items-end gap-2">
                  <span className="pb-2 text-sm text-slate-700">{BAUTEIL_NAMEN[k]}</span>
                  <Feld label="Fläche"><Zahl wert={e.flaechen[k] ?? null} placeholder={z(geschaetzt[k] ?? 0)} einheit="m²" onChange={(v) => set((x) => ({ ...x, flaechen: { ...x.flaechen, [k]: v } }))} /></Feld>
                  <Feld label="U-Wert"><Zahl wert={e.uWerte[k] ?? null} placeholder={z(ut[k], 2)} onChange={(v) => set((x) => ({ ...x, uWerte: { ...x.uWerte, [k]: v } }))} /></Feld>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium text-slate-700">Energiepreise (brutto, heute)</p>
            <div className="grid grid-cols-2 gap-2">
              <Feld label="Gas"><Zahl wert={e.preise.gas_ct} einheit="ct/kWh" onChange={(v) => v != null && set((x) => ({ ...x, preise: { ...x.preise, gas_ct: v } }))} /></Feld>
              <Feld label="Öl"><Zahl wert={e.preise.oel_ct} einheit="ct/kWh" onChange={(v) => v != null && set((x) => ({ ...x, preise: { ...x.preise, oel_ct: v } }))} /></Feld>
              <Feld label="Haushaltsstrom"><Zahl wert={e.preise.strom_ct} einheit="ct/kWh" onChange={(v) => v != null && set((x) => ({ ...x, preise: { ...x.preise, strom_ct: v } }))} /></Feld>
              <Feld label="WP-Strom"><Zahl wert={e.preise.wp_strom_ct} einheit="ct/kWh" onChange={(v) => v != null && set((x) => ({ ...x, preise: { ...x.preise, wp_strom_ct: v } }))} /></Feld>
            </div>
            <Feld label="Haushaltsstrom pro Jahr"><Zahl wert={h.stromHaushalt} einheit="kWh" placeholder={z(1000 + 800 * h.personen)} onChange={(v) => sh({ stromHaushalt: v })} /></Feld>
          </div>
        </div>
      )}
    </div>
  );
}
