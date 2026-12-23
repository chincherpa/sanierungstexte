/** Maßnahmen: wie sie den Zustand verändern und was sie kosten. Portiert aus massnahmen.py. */
import type { BauteilKey, Parameter } from "./parameter";
import { type Bilanz, type Haus, type Zustand, rundenAufGroesse, uMitDaemmung, daemmstaerkeFuerZiel } from "./physik";
import { z as zf } from "./format";

export type MassnahmeTyp = "fassade" | "dach" | "kellerdecke" | "fenster" | "hydraulischer_abgleich" | "waermepumpe" | "pv";
export type Kategorie = "huelle" | "optimierung" | "heizung" | "pv";

export const TYPEN: MassnahmeTyp[] = ["waermepumpe", "pv", "fenster", "fassade", "dach", "kellerdecke", "hydraulischer_abgleich"];

export const KATEGORIE: Record<MassnahmeTyp, Kategorie> = {
  fassade: "huelle", dach: "huelle", kellerdecke: "huelle", fenster: "huelle",
  hydraulischer_abgleich: "optimierung", waermepumpe: "heizung", pv: "pv",
};

export interface MassnahmeOptionen {
  // Dämmung
  system?: "wdvs" | "vhf" | "kern" | "innen";
  variante?: "zwischensparren" | "aufsparren" | "flachdach";
  daemmstaerke_cm?: number;
  lambda?: number;
  // Fenster
  uw?: number;
  g?: number;
  anzahl?: number;
  // WP
  quelle?: "luft" | "sole" | "wasser";
  natuerlich?: boolean;
  hk_faktor?: number;
  dringend?: boolean;
  leistung_kw?: number | null;
  // PV
  kwp?: number;
  speicher_kwh?: number;
  ausrichtung?: string;
}

export interface MassnahmeEingabe {
  typ: MassnahmeTyp;
  angebot: number | null;
  ohnehin: number;
  optionen: MassnahmeOptionen;
}

export interface Umsetzung {
  m: MassnahmeEingabe;
  titel: string;
  zustand: Zustand;
  kosten: number;
  richtwert: number;
  ausAngebot: boolean;
  ohnehin: number;
  foerderfaehig: boolean;
  lebensdauer: number;
  technik: string[];
  hinweise: string[];
  bauteil?: BauteilKey;
  uAlt?: number;
  uNeu?: number;
  anforderung?: number;
  daemmstaerkeFuerAnforderung?: number;
  wpLeistung?: number;
}

export function titel(typ: MassnahmeTyp, haus?: Pick<Haus, "dachtyp">): string {
  switch (typ) {
    case "fassade": return "Fassadendämmung";
    case "dach": return haus?.dachtyp === "unbeheizter_dachboden" ? "Oberste Geschossdecke" : haus?.dachtyp === "flachdach" ? "Flachdachdämmung" : "Dachdämmung";
    case "kellerdecke": return "Kellerdeckendämmung";
    case "fenster": return "Fenstertausch";
    case "hydraulischer_abgleich": return "Hydraulischer Abgleich";
    case "waermepumpe": return "Wärmepumpe";
    case "pv": return "Photovoltaik";
  }
}

const mit = (z: Zustand, p: Partial<Zustand>): Zustand => ({ ...z, ...p });
const mitBauteil = (z: Zustand, key: BauteilKey, u: number): Zustand => ({
  ...z, bauteile: { ...z.bauteile, [key]: { ...z.bauteile[key]!, u } },
});

function daemmung(m: MassnahmeEingabe, z: Zustand, key: BauteilKey, par: Parameter, haus: Haus): Umsetzung {
  const bt = z.bauteile[key];
  if (!bt) throw new Error(`Bauteil ${key} existiert nicht`);
  const std = (par.massnahmen as any)[key in par.massnahmen ? key : m.typ];
  const o = m.optionen;
  const d = o.daemmstaerke_cm ?? std.daemmstaerke_cm;
  const lam = o.lambda ?? std.lambda;
  const uNeu = uMitDaemmung(bt.u, d, lam);
  let anforderung = par.foerderung.anforderung_u[key];
  let kostenM2: number = std.kosten_m2;
  let neu = mitBauteil(z, key, uNeu);
  const technik: string[] = [];
  const hinweise: string[] = [];

  if (m.typ === "fassade") {
    const system = o.system ?? "wdvs";
    technik.push({ wdvs: "Wärmedämm-Verbundsystem (WDVS)", vhf: "Vorgehängte hinterlüftete Fassade (VHF)", kern: "Kerndämmung (Einblasdämmung) im zweischaligen Mauerwerk", innen: "Innendämmung" }[system]);
    kostenM2 = { wdvs: std.kosten_m2, vhf: std.kosten_m2 * 1.45, kern: std.kosten_m2_kern, innen: std.kosten_m2 * 0.7 }[system];
    if (system === "innen") {
      anforderung = 0.45;
      hinweise.push("Innendämmung: Feuchteschutznachweis (z. B. kapillaraktives System) erforderlich.");
    }
    if (system === "wdvs" || system === "vhf") {
      neu = mit(neu, { waermebruecken: Math.min(z.waermebruecken, par.klima.waermebruecken_saniert) });
      if (!z.erledigt.includes("fenster")) hinweise.push("Fenster sind noch alt: Fenstertausch idealerweise zeitgleich, neue Fenster in die Dämmebene setzen.");
    }
  } else if (key === "dach") {
    const variante = o.variante ?? (haus.dachtyp === "flachdach" ? "flachdach" : "zwischensparren");
    technik.push({ zwischensparren: "Zwischensparrendämmung (+ ggf. Untersparren)", aufsparren: "Aufsparrendämmung mit Neueindeckung", flachdach: "Flachdachdämmung" }[variante]);
    if (variante === "aufsparren") {
      kostenM2 = std.kosten_m2_aufsparren;
      hinweise.push("Aufsparrendämmung: PV-Anlage im selben Zug planen (Gerüst nur einmal).");
    }
    neu = mit(neu, { luftwechsel: Math.max(0.3, z.luftwechsel - par.klima.luftwechsel_reduktion_dach) });
    hinweise.push("Luftdichte Ebene/Dampfbremse sorgfältig ausführen – häufigster Schadensfall.");
  } else if (key === "oberste_geschossdecke") {
    technik.push("Dämmung der obersten Geschossdecke (Dachboden bleibt unbeheizt)");
    hinweise.push("GEG § 47: Nachrüstpflicht bei Eigentümerwechsel prüfen.");
  } else if (key === "kellerdecke") {
    technik.push("Dämmplatten von unten an die Kellerdecke");
    hinweise.push("Kopfhöhe im Keller prüfen; Leitungen und Leuchten versetzen; Flankendämmung der Kellerwände (obere 50 cm) empfehlenswert.");
  }
  technik.push(`${zf(d)} cm Dämmung, λ = ${zf(lam, 3)} W/(mK)`);
  technik.push(`U-Wert ${zf(bt.u, 2)} → ${zf(uNeu, 2)} W/(m²K) (Förderanforderung ≤ ${zf(anforderung, 2)})`);

  let foerderfaehig = uNeu <= anforderung + 1e-9 || (m.typ === "fassade" && o.system === "kern" && lam <= 0.035);
  if (haus.keller === "beheizt" && key === "kellerdecke") {
    foerderfaehig = false;
    hinweise.push("Keller ist beheizt: Kellerdecke liegt nicht in der thermischen Hülle – keine Förderung. Stattdessen Kellerwände/-boden prüfen.");
  }
  const dNoetig = daemmstaerkeFuerZiel(bt.u, anforderung, lam);
  if (!foerderfaehig && !(haus.keller === "beheizt" && key === "kellerdecke")) {
    hinweise.push(`U-Wert ${zf(uNeu, 2)} verfehlt die Förderanforderung ${zf(anforderung, 2)} – keine BEG-Förderung! Nötig wären ca. ${zf(Math.ceil(dNoetig))} cm bei λ ${zf(lam, 3)}.`);
  }
  const richtwert = bt.flaeche * kostenM2;
  return {
    m, titel: titel(m.typ, haus), zustand: mit(neu, { erledigt: [...z.erledigt, key] }),
    kosten: m.angebot ?? richtwert, richtwert, ausAngebot: m.angebot != null, ohnehin: m.ohnehin,
    foerderfaehig, lebensdauer: std.lebensdauer, technik, hinweise, bauteil: key, uAlt: bt.u, uNeu, anforderung,
    daemmstaerkeFuerAnforderung: dNoetig,
  };
}

function fenster(m: MassnahmeEingabe, z: Zustand, par: Parameter): Umsetzung {
  const std = par.massnahmen.fenster;
  const bt = z.bauteile.fenster!;
  const uw = m.optionen.uw ?? std.uw;
  const g = m.optionen.g ?? std.g;
  const lw = Math.min(z.luftwechsel, par.klima.luftwechsel_nach_fenstertausch);
  const neu = mit(mitBauteil(z, "fenster", uw), { gFenster: g, luftwechsel: lw, erledigt: [...z.erledigt, "fenster"] });
  const anforderung = par.foerderung.anforderung_u.fenster;
  const hinweise = ["Lüftungskonzept nach DIN 1946-6 erforderlich (dichtere Hülle).", "Einbau nach RAL-Leitfaden (3-Ebenen-Prinzip)."];
  if (!z.erledigt.includes("aussenwand")) hinweise.push("Fassade noch ungedämmt: Fenster bei späterer Außendämmung vorgesetzt in die Dämmebene montieren – oder Fassade im selben Zug dämmen.");
  const foerderfaehig = uw <= anforderung + 1e-9;
  if (!foerderfaehig) hinweise.push(`Uw ${zf(uw, 2)} verfehlt die Förderanforderung ${zf(anforderung, 2)} – keine BEG-Förderung.`);
  const richtwert = bt.flaeche * std.kosten_m2;
  return {
    m, titel: titel("fenster"), zustand: neu, kosten: m.angebot ?? richtwert, richtwert, ausAngebot: m.angebot != null,
    ohnehin: m.ohnehin, foerderfaehig, lebensdauer: std.lebensdauer, bauteil: "fenster", uAlt: bt.u, uNeu: uw, anforderung,
    technik: [`Uw ${zf(bt.u, 2)} → ${zf(uw, 2)} W/(m²K), g = ${zf(g, 2)}`, `Luftwechsel ${zf(z.luftwechsel, 2)} → ${zf(lw, 2)} 1/h`, `Fensterfläche ${zf(bt.flaeche)} m²`],
    hinweise,
  };
}

function abgleich(m: MassnahmeEingabe, z: Zustand, par: Parameter): Umsetzung {
  const std = par.massnahmen.hydraulischer_abgleich;
  return {
    m, titel: titel("hydraulischer_abgleich"), zustand: mit(z, { abgleich: true, erledigt: [...z.erledigt, "abgleich"] }),
    kosten: m.angebot ?? std.kosten, richtwert: std.kosten, ausAngebot: m.angebot != null, ohnehin: m.ohnehin,
    foerderfaehig: true, lebensdauer: std.lebensdauer,
    technik: ["Hydraulischer Abgleich (Verfahren B) inkl. raumweiser Heizlastberechnung, voreinstellbare Ventile",
      `Vorlauf −${par.anlagen.abgleich_vorlaufsenkung_k} K, Nutzungsgrad +${par.anlagen.abgleich_effizienzgewinn * 100} % (Kessel)`],
    hinweise: z.abgleich ? ["Abgleich ist laut Angabe bereits erfolgt."] : [],
  };
}

function waermepumpe(m: MassnahmeEingabe, z: Zustand, b: Bilanz, par: Parameter, haus: Haus): Umsetzung {
  const std = par.massnahmen.waermepumpe;
  const a = par.anlagen;
  const o = m.optionen;
  const quelle = o.quelle ?? "luft";
  const natuerlich = o.natuerlich ?? true;
  const hk = o.hk_faktor ?? 1;
  const bedarf = b.heizlast + a.wp_ww_zuschlag_kw_person * haus.personen;
  const leistung = o.leistung_kw || rundenAufGroesse(bedarf, a.wp_groessen_kw);
  let geraet = std.kosten_basis + std.kosten_kw * leistung;
  if (quelle !== "luft") geraet += std.sole_zusatz_basis + std.sole_zusatz_kw * leistung;
  let kHk = 0;
  if (hk > 1) kHk = Math.round(haus.wohnflaeche / 20) * std.heizkoerper_stueck * Math.min(1, (hk - 1) / 0.5);
  const kAbg = z.abgleich ? 0 : std.abgleich_inklusive;
  const richtwert = geraet + kHk + kAbg + std.zaehlerschrank;
  const neu = mit(z, {
    heizung: { traeger: "waermepumpe", art: quelle, baujahr: null, natuerlich, leistung },
    abgleich: true, hkFaktor: z.hkFaktor * hk, erledigt: [...z.erledigt, "waermepumpe"],
  });
  const qn = { luft: "Luft-Wasser", sole: "Sole-Wasser (Erdwärme)", wasser: "Wasser-Wasser (Grundwasser)" }[quelle];
  const technik = [`${qn}-Wärmepumpe ca. ${zf(leistung)} kW (Heizlast ≈ ${zf(b.heizlast, 1)} kW + Warmwasser)`,
    natuerlich ? "Natürliches Kältemittel (z. B. R290/Propan)" : "Synthetisches Kältemittel"];
  if (kHk) technik.push(`Heizflächen vergrößern (+${zf((hk - 1) * 100)} %)`);
  if (kAbg) technik.push("Hydraulischer Abgleich inklusive");
  technik.push("Zählerschrank-Anpassung, Demontage Altanlage");
  const hinweise = ["Raumweise Heizlastberechnung nach DIN EN 12831 vor der Bestellung verlangen."];
  if (quelle === "luft") hinweise.push("Aufstellort Außengerät: Schall (TA Lärm, nachts 35–40 dB(A) beim Nachbarn) prüfen.");
  else hinweise.push("Wasserrechtliche Genehmigung für Bohrung/Brunnen erforderlich (Untere Wasserbehörde).");
  return {
    m, titel: titel("waermepumpe"), zustand: neu, kosten: m.angebot ?? richtwert, richtwert, ausAngebot: m.angebot != null,
    ohnehin: m.ohnehin, foerderfaehig: true, lebensdauer: std.lebensdauer, technik, hinweise, wpLeistung: leistung,
  };
}

function pv(m: MassnahmeEingabe, z: Zustand, par: Parameter): Umsetzung {
  const std = par.massnahmen.pv;
  const kwp = m.optionen.kwp ?? std.kwp;
  const ausr = m.optionen.ausrichtung ?? "sued";
  const f = std.ausrichtung_faktor[ausr] ?? 1;
  const sp = m.optionen.speicher_kwh ?? 0;
  const richtwert = std.kosten_fix + std.kosten_kwp * kwp + std.kosten_speicher_kwh * sp;
  const kosten = m.angebot ?? richtwert;
  const neu = mit(z, { pvKwp: z.pvKwp + kwp, pvFaktor: f, speicher: z.speicher + sp, pvInvest: z.pvInvest + kosten, erledigt: [...z.erledigt, "pv"] });
  const hinweise = ["Anmeldung beim Netzbetreiber und im Marktstammdatenregister (binnen 1 Monat)."];
  if (z.bauteile.dach && !z.erledigt.includes("dach")) hinweise.push("Dach noch unsaniert: Zustand der Eindeckung prüfen – eine spätere Demontage der PV kostet 1.500–3.000 €.");
  return {
    m, titel: titel("pv"), zustand: neu, kosten, richtwert, ausAngebot: m.angebot != null, ohnehin: m.ohnehin,
    foerderfaehig: false, lebensdauer: std.lebensdauer, hinweise,
    technik: [`${zf(kwp, 1)} kWp (≈ ${zf(kwp * std.spez_ertrag * f)} kWh/a)`, sp ? `Batteriespeicher ${zf(sp, 1)} kWh` : "ohne Batteriespeicher", "0 % Umsatzsteuer (bis 30 kWp), Einspeisevergütung 20 Jahre"],
  };
}

export function anwenden(m: MassnahmeEingabe, haus: Haus, z: Zustand, b: Bilanz, par: Parameter): Umsetzung {
  switch (m.typ) {
    case "fassade": return daemmung(m, z, "aussenwand", par, haus);
    case "dach": {
      const key: BauteilKey = z.bauteile.dach ? "dach" : "oberste_geschossdecke";
      return daemmung(m, z, key, par, haus);
    }
    case "kellerdecke": return daemmung(m, z, "kellerdecke", par, haus);
    case "fenster": return fenster(m, z, par);
    case "hydraulischer_abgleich": return abgleich(m, z, par);
    case "waermepumpe": return waermepumpe(m, z, b, par, haus);
    case "pv": return pv(m, z, par);
  }
}
