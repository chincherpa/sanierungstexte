import type { Eingabe } from "./fahrplan";
import type { MassnahmeTyp, MassnahmeEingabe } from "./massnahmen";

const leer = (typ: MassnahmeTyp, optionen: MassnahmeEingabe["optionen"] = {}) => ({ typ, aktiv: false, angebot: null, ohnehin: 0, optionen });

export function standardJahr(): number {
  const d = new Date();
  return d.getFullYear() + (d.getMonth() >= 9 ? 1 : 0);
}

export function standardEingabe(): Eingabe {
  return {
    haus: {
      baujahr: 1965, wohnflaeche: 140, geschosse: 2, haustyp: "freistehend", dachtyp: "unbeheizter_dachboden",
      keller: "unbeheizt", personen: 3, wohneinheiten: 1, selbstnutzer: true, einkommensbonus: false,
      stromHaushalt: null, eAuto: false, verbrauch: null, vorlauf: null, fussbodenheizung: false,
    },
    heizung: { traeger: "gas", art: "niedertemperatur", baujahr: 2000, abgleich: false },
    flaechen: {},
    uWerte: {},
    isfp: "geplant",
    plan: { startjahr: standardJahr(), modus: "empfohlen", budget: null },
    preise: { gas_ct: 11, oel_ct: 10, strom_ct: 35, wp_strom_ct: 26 },
    massnahmen: {
      waermepumpe: leer("waermepumpe", { quelle: "luft", natuerlich: true, hk_faktor: 1, dringend: false }),
      pv: leer("pv", { kwp: 8, speicher_kwh: 0, ausrichtung: "sued" }),
      fenster: leer("fenster", { uw: 0.9, g: 0.5 }),
      fassade: leer("fassade", { system: "wdvs", daemmstaerke_cm: 16, lambda: 0.035 }),
      dach: leer("dach", { daemmstaerke_cm: 24, lambda: 0.035, variante: "zwischensparren" }),
      kellerdecke: leer("kellerdecke", { daemmstaerke_cm: 12, lambda: 0.035 }),
      hydraulischer_abgleich: leer("hydraulischer_abgleich"),
    },
  };
}

/** Das Beispielhaus aus dem Wissensschatz (EFH 1956). */
export function beispielEingabe(): Eingabe {
  const e = standardEingabe();
  e.haus = { ...e.haus, baujahr: 1956, wohnflaeche: 140, stromHaushalt: 3500, verbrauch: 24000, vorlauf: 70 };
  e.heizung = { traeger: "gas", art: "niedertemperatur", baujahr: 1998, abgleich: false };
  e.flaechen = { aussenwand: 180, oberste_geschossdecke: 88, kellerdecke: 88, fenster: 28 };
  e.plan = { startjahr: 2027, modus: "empfohlen", budget: 30000 };
  const m = e.massnahmen;
  m.kellerdecke.aktiv = true;
  m.dach.aktiv = true;
  m.fassade = { ...m.fassade, aktiv: true, ohnehin: 12000 };
  m.fenster.aktiv = true;
  m.waermepumpe = { ...m.waermepumpe, aktiv: true, optionen: { ...m.waermepumpe.optionen, hk_faktor: 1.2 } };
  m.pv = { ...m.pv, aktiv: true, optionen: { ...m.pv.optionen, kwp: 9 } };
  return e;
}
