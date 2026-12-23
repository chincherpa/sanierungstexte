/** Förderung, Fahrplan und Wirtschaftlichkeit. Portiert aus foerderung.py, fahrplan.py und eingabe.py. */
import { type BauteilKey, type Parameter, parameter, uTypisch } from "./parameter";
import {
  type Bauteil, type Bilanz, type Haus, type Heizung, type Kalibrierung, type Traeger, type Zustand,
  bilanz, endenergieWaerme, istFossil, jahreskosten, kalibrierfaktor,
} from "./physik";
import { type MassnahmeEingabe, type MassnahmeTyp, type Umsetzung, KATEGORIE, anwenden, TYPEN } from "./massnahmen";
import { eur, pct, z as zf } from "./format";

// ------------------------------------------------------------------ Eingabe
export type IsfpStatus = "nein" | "geplant" | "vorhanden";

export interface Eingabe {
  haus: {
    baujahr: number;
    wohnflaeche: number;
    geschosse: number;
    haustyp: "freistehend" | "doppelhaus" | "reihenendhaus" | "reihenmittelhaus";
    dachtyp: Haus["dachtyp"];
    keller: Haus["keller"];
    personen: number;
    wohneinheiten: number;
    selbstnutzer: boolean;
    einkommensbonus: boolean;
    stromHaushalt: number | null;
    eAuto: boolean;
    verbrauch: number | null;
    vorlauf: number | null;
    fussbodenheizung: boolean;
  };
  heizung: { traeger: Traeger; art: string; baujahr: number | null; abgleich: boolean };
  flaechen: Partial<Record<BauteilKey, number | null>>;
  uWerte: Partial<Record<BauteilKey, number | null>>;
  isfp: IsfpStatus;
  plan: { startjahr: number; modus: "empfohlen" | "sofort"; budget: number | null };
  preise: { gas_ct: number; oel_ct: number; strom_ct: number; wp_strom_ct: number };
  massnahmen: Record<MassnahmeTyp, MassnahmeEingabe & { aktiv: boolean }>;
}

const ANGEBAUT: Record<string, number> = { freistehend: 0, doppelhaus: 1, reihenendhaus: 1, reihenmittelhaus: 2 };

export function flaechenSchaetzen(e: Eingabe["haus"]): Partial<Record<BauteilKey, number>> {
  const grund = e.wohnflaeche / e.geschosse / 0.8;
  const a = Math.sqrt(grund * 1.25);
  const b = grund / a;
  const umfang = 2 * (a + b) - (ANGEBAUT[e.haustyp] ?? 0) * b;
  const fenster = 0.2 * e.wohnflaeche;
  const r: Partial<Record<BauteilKey, number>> = {
    aussenwand: Math.round(umfang * 2.75 * e.geschosse - fenster),
    fenster: Math.round(fenster),
  };
  if (e.keller !== "keiner") r.kellerdecke = Math.round(grund);
  else r.kellerdecke = Math.round(grund); // Bodenplatte
  if (e.dachtyp === "ausgebaut") r.dach = Math.round(grund / Math.cos((40 * Math.PI) / 180));
  else if (e.dachtyp === "flachdach") r.dach = Math.round(grund);
  else r.oberste_geschossdecke = Math.round(grund);
  return r;
}

export function vorlaufStandard(baujahr: number, fbh: boolean): number {
  if (fbh) return 35;
  if (baujahr <= 1978) return 70;
  if (baujahr <= 1994) return 65;
  if (baujahr <= 2009) return 55;
  return 45;
}

export function modell(e: Eingabe) {
  const par = parameter({ preise: e.preise });
  const h = e.haus;
  const haus: Haus = {
    baujahr: h.baujahr, wohnflaeche: h.wohnflaeche, personen: h.personen, wohneinheiten: h.wohneinheiten,
    keller: h.keller, dachtyp: h.dachtyp, selbstnutzer: h.selbstnutzer, einkommensbonus: h.einkommensbonus,
    stromHaushalt: h.stromHaushalt ?? 1000 + 800 * h.personen, eAuto: h.eAuto ? 2500 : 0,
    verbrauchIst: h.verbrauch || null, vorlaufIst: h.vorlauf ?? vorlaufStandard(h.baujahr, h.fussbodenheizung),
    fussbodenheizung: h.fussbodenheizung,
  };
  const geschaetzt = flaechenSchaetzen(h);
  const flaechen: Partial<Record<BauteilKey, number>> = {};
  for (const [k, v] of Object.entries(geschaetzt)) {
    const user = e.flaechen[k as BauteilKey];
    flaechen[k as BauteilKey] = user && user > 0 ? user : v;
  }
  const u = uTypisch(h.baujahr);
  for (const [k, v] of Object.entries(e.uWerte)) if (v && v > 0) u[k as BauteilKey] = v;
  const bauteile: Partial<Record<BauteilKey, Bauteil>> = {};
  for (const [k, fl] of Object.entries(flaechen)) {
    const key = k as BauteilKey;
    bauteile[key] = { key, flaeche: fl!, u: u[key], fx: par.klima.fx[key] };
  }
  if (h.keller === "beheizt" && bauteile.kellerdecke) {
    bauteile.kellerdecke = { ...bauteile.kellerdecke, flaeche: bauteile.kellerdecke.flaeche * 1.8, fx: 0.6 };
  }
  if (h.keller === "keiner" && bauteile.kellerdecke) bauteile.kellerdecke = { ...bauteile.kellerdecke, fx: 0.5 };
  const heizung: Heizung = {
    traeger: e.heizung.traeger, art: e.heizung.art, baujahr: e.heizung.baujahr, natuerlich: false,
  };
  const zustand: Zustand = {
    bauteile, heizung, luftwechsel: par.klima.luftwechsel_bestand, waermebruecken: par.klima.waermebruecken_bestand,
    gFenster: h.baujahr > 1994 ? 0.6 : 0.75, hkFaktor: 1, abgleich: e.heizung.abgleich, pvKwp: 0, pvFaktor: 1, speicher: 0,
    pvInvest: 0, erledigt: [],
  };
  return { par, haus, zustand, geschaetzt, flaechen };
}

// ---------------------------------------------------------------- Förderung
export interface Baustein { label: string; satz: number }
export interface Foerderung {
  betrag: number;
  satz: number;
  ff: number;
  programm: string;
  stelle: "BAFA" | "KfW" | "–";
  bausteine: Baustein[];
  hinweise: string[];
  steuer35c: number;
}

type Topf = Map<number, number>;

function heizungsSatz(haus: Haus, alt: Zustand, u: Umsetzung, par: Parameter) {
  const f = par.foerderung;
  const bs: Baustein[] = [{ label: "Grundförderung", satz: f.heizung_grund }];
  if (haus.selbstnutzer && istFossil(alt.heizung)) bs.push({ label: "Klimageschwindigkeitsbonus", satz: f.heizung_klimabonus });
  if (haus.selbstnutzer && haus.einkommensbonus) bs.push({ label: "Einkommensbonus", satz: f.heizung_einkommensbonus });
  const neu = u.zustand.heizung;
  if (neu.natuerlich || neu.art === "sole" || neu.art === "wasser") bs.push({ label: "Effizienzbonus", satz: f.heizung_effizienzbonus });
  const summe = bs.reduce((s, b) => s + b.satz, 0);
  return { satz: Math.min(summe, f.heizung_max_satz), summe, bs };
}

export function foerderung(u: Umsetzung, haus: Haus, alt: Zustand, jahr: number, isfp: boolean, topf: Topf, par: Parameter): Foerderung {
  const f = par.foerderung;
  const kat = KATEGORIE[u.m.typ];
  const steuer = haus.selbstnutzer && kat !== "pv" ? Math.min(u.kosten, 200000) * f.steuerbonus_35c : 0;
  if (kat === "huelle" || kat === "optimierung") {
    const programm = kat === "optimierung" ? "BEG EM – Heizungsoptimierung" : "BEG EM – Gebäudehülle";
    if (!u.foerderfaehig) return { betrag: 0, satz: 0, ff: 0, programm, stelle: "BAFA", bausteine: [], hinweise: ["Technische Mindestanforderung nicht erfüllt"], steuer35c: steuer };
    if (u.kosten < f.bagatellgrenze) return { betrag: 0, satz: 0, ff: 0, programm, stelle: "BAFA", bausteine: [], hinweise: ["Unter der Bagatellgrenze von 300 €"], steuer35c: steuer };
    const grenze = (isfp ? f.huelle_max_kosten_isfp : f.huelle_max_kosten) * haus.wohneinheiten;
    const frei = Math.max(0, grenze - (topf.get(jahr) ?? 0));
    const ff = Math.min(u.kosten, frei);
    topf.set(jahr, (topf.get(jahr) ?? 0) + ff);
    const bs: Baustein[] = [{ label: "Grundförderung", satz: f.huelle_grund }];
    if (isfp) bs.push({ label: "iSFP-Bonus", satz: f.isfp_bonus });
    const satz = bs.reduce((s, b) => s + b.satz, 0);
    const hinweise: string[] = [];
    if (ff < u.kosten) hinweise.push(`Höchstgrenze förderfähiger Kosten ${jahr} erreicht (${eur(grenze)} pro Jahr${isfp ? "" : " ohne iSFP"}) – ${eur(u.kosten - ff)} werden nicht gefördert. Tipp: auf mehrere Kalenderjahre verteilen${isfp ? "" : " oder iSFP nutzen (Grenze verdoppelt sich)"}.`);
    return { betrag: ff * satz, satz, ff, programm, stelle: "BAFA", bausteine: bs, hinweise, steuer35c: steuer };
  }
  if (kat === "heizung") {
    const { satz, summe, bs } = heizungsSatz(haus, alt, u, par);
    const gr = f.heizung_max_kosten;
    let grenze = 0;
    for (let i = 0; i < haus.wohneinheiten; i++) grenze += gr[Math.min(i, gr.length - 1)];
    const ff = Math.min(u.kosten, grenze);
    const hinweise: string[] = [];
    if (summe > satz) hinweise.push(`Boni summieren sich auf ${pct(summe)} – gedeckelt auf ${pct(f.heizung_max_satz)}.`);
    if (ff < u.kosten) hinweise.push(`Förderfähige Kosten auf ${eur(grenze)} begrenzt – ${eur(u.kosten - ff)} trägst du selbst.`);
    return { betrag: ff * satz, satz, ff, programm: "KfW 458 – Heizungsförderung", stelle: "KfW", bausteine: bs, hinweise, steuer35c: steuer };
  }
  return { betrag: 0, satz: 0, ff: 0, programm: "Kein Bundeszuschuss", stelle: "–", bausteine: [], hinweise: ["0 % Umsatzsteuer, steuerfreie Einnahmen, EEG-Vergütung; ggf. KfW 270 (Kredit) und regionale Programme"], steuer35c: 0 };
}

// ------------------------------------------------------------------ Fahrplan
export interface Schritt {
  nr: number;
  jahr: number;
  u: Umsetzung;
  vorher: Bilanz;
  nachher: Bilanz;
  f: Foerderung;
  eigen: number;
  netto: number;
  ersparnis: number;
  de: number;
  co2: number;
  amortS: number | null;
  amortD: number | null;
  ctKwh: number | null;
  hinweise: string[];
}

export interface CashflowZeile { jahr: number; ref: number; plan: number; invest: number; kum: number; co2: number }

export interface Ergebnis {
  par: Parameter;
  haus: Haus;
  istZ: Zustand;
  kal: Kalibrierung;
  ist: Bilanz;
  ziel: Bilanz;
  schritte: Schritt[];
  einzel: Schritt[];
  cashflow: CashflowZeile[];
  isfpEigen: number;
  isfpGueltig: boolean;
  hinweise: string[];
  geschaetzt: Partial<Record<BauteilKey, number>>;
  flaechen: Partial<Record<BauteilKey, number>>;
  summe: { invest: number; foerderung: number; eigen: number; steuer35c: number; ersparnis: number; co2: number };
  breakEven: number | null;
}

function dynAmort(vorher: Bilanz, nachher: Bilanz, netto: number, t0: number, par: Parameter): number | null {
  if (netto <= 0) return 0;
  let s = 0;
  for (let n = 1; n <= par.wirtschaft.horizont_max; n++) {
    const t = t0 + n - 1;
    s += (jahreskosten(vorher, par, t) - jahreskosten(nachher, par, t)) / (1 + par.wirtschaft.zins) ** n;
    if (s >= netto) return n;
  }
  return null;
}

function bewerte(nr: number, jahr: number, u: Umsetzung, vorher: Bilanz, nachher: Bilanz, f: Foerderung, t0: number, par: Parameter): Schritt {
  const eigen = u.kosten - f.betrag;
  const netto = eigen - u.ohnehin;
  const ersparnis = vorher.kosten - nachher.kosten;
  const de = endenergieWaerme(vorher) - endenergieWaerme(nachher);
  const kat = KATEGORIE[u.m.typ];
  return {
    nr, jahr, u, vorher, nachher, f, eigen, netto, ersparnis, de, co2: vorher.co2 - nachher.co2,
    amortS: ersparnis > 0 ? Math.max(0, netto) / ersparnis : null,
    amortD: ersparnis > 0 ? dynAmort(vorher, nachher, netto, t0, par) : null,
    ctKwh: (kat === "huelle" || kat === "optimierung") && de > 0 ? (Math.max(0, netto) / (de * u.lebensdauer)) * 100 : null,
    hinweise: [...u.hinweise],
  };
}

function autoReihenfolge(ms: MassnahmeEingabe[], einzel: Schritt[], ist: Zustand, startjahr: number): MassnahmeEingabe[] {
  const ct = (m: MassnahmeEingabe) => einzel.find((s) => s.u.m === m)?.ctKwh ?? 1e9;
  const abgleich = ms.filter((m) => m.typ === "hydraulischer_abgleich");
  const wp = ms.filter((m) => m.typ === "waermepumpe");
  const pvs = ms.filter((m) => m.typ === "pv");
  const huelle = ms.filter((m) => KATEGORIE[m.typ] === "huelle").sort((a, b) => ct(a) - ct(b));
  const fassade = huelle.find((m) => m.typ === "fassade");
  const fenster = huelle.find((m) => m.typ === "fenster");
  if (fassade && fenster) {
    huelle.splice(huelle.indexOf(fenster), 1);
    huelle.splice(huelle.indexOf(fassade), 0, fenster);
  }
  const alt = ist.heizung.baujahr;
  const dringend = wp.some((m) => m.optionen.dringend) || (alt != null && startjahr - alt >= 25);
  const reihe: MassnahmeEingabe[] = [...abgleich];
  if (dringend) reihe.push(...wp);
  const dach = ist.bauteile.dach ? huelle.find((m) => m.typ === "dach") : undefined; // PV nur an echtes Dach koppeln
  for (const m of huelle) {
    reihe.push(m);
    if (m === dach) reihe.push(...pvs);
  }
  if (!dringend) reihe.push(...wp);
  if (!dach) reihe.push(...pvs);
  return reihe;
}

function jahreZuweisen(reihe: MassnahmeEingabe[], einzel: Schritt[], startjahr: number, budget: number | null, dachEcht: boolean): number[] {
  const eigen = (m: MassnahmeEingabe) => einzel.find((s) => s.u.m === m)?.eigen ?? 0;
  const jahre: number[] = [];
  let jahr = startjahr;
  let summe = 0;
  let vorher: MassnahmeEingabe | null = null;
  for (const m of reihe) {
    const gekoppelt = vorher != null && ((vorher.typ === "fenster" && m.typ === "fassade") || (vorher.typ === "dach" && m.typ === "pv" && dachEcht) || vorher.typ === "hydraulischer_abgleich");
    if (budget) {
      const k = eigen(m);
      if (jahre.length && summe + k > budget && !gekoppelt && summe > 0) {
        jahr++;
        summe = 0;
      }
      summe += k;
    } else if (jahre.length && !gekoppelt) jahr++;
    jahre.push(jahr);
    vorher = m;
  }
  return jahre;
}

export function berechne(e: Eingabe): Ergebnis {
  const { par, haus, zustand: istZ, geschaetzt, flaechen } = modell(e);
  const kal = kalibrierfaktor(haus, istZ, par);
  const ist = bilanz(haus, istZ, par, kal);
  const hlIst = ist.heizlast;
  const isfpGueltig = e.isfp !== "nein";
  const ms = TYPEN.map((t) => e.massnahmen[t]).filter((m) => m.aktiv)
    .filter((m) => !(m.typ === "waermepumpe" && istZ.heizung.traeger === "waermepumpe"))
    .map(({ aktiv: _a, ...m }) => m as MassnahmeEingabe);

  const einzel = ms.map((m, i) => {
    const u = anwenden(m, haus, istZ, ist, par);
    const nach = bilanz(haus, u.zustand, par, kal, hlIst);
    const f = foerderung(u, haus, istZ, e.plan.startjahr, isfpGueltig, new Map(), par);
    return bewerte(i + 1, e.plan.startjahr, u, ist, nach, f, 0, par);
  });

  let reihe: MassnahmeEingabe[];
  let jahre: number[];
  if (e.plan.modus === "sofort") {
    reihe = autoReihenfolge(ms, einzel, istZ, e.plan.startjahr);
    jahre = reihe.map(() => e.plan.startjahr);
  } else {
    reihe = autoReihenfolge(ms, einzel, istZ, e.plan.startjahr);
    jahre = jahreZuweisen(reihe, einzel, e.plan.startjahr, e.plan.budget, !!istZ.bauteile.dach);
  }

  const topf: Topf = new Map();
  let z = istZ;
  let b = ist;
  const schritte: Schritt[] = [];
  reihe.forEach((m, i) => {
    const jahr = jahre[i];
    const u = anwenden(m, haus, z, b, par);
    const nach = bilanz(haus, u.zustand, par, kal, hlIst);
    const f = foerderung(u, haus, z, jahr, isfpGueltig, topf, par);
    const s = bewerte(i + 1, jahr, u, b, nach, f, jahr - e.plan.startjahr, par);
    const noch = new Set(reihe.slice(i + 1).map((x) => x.typ));
    if (m.typ === "fenster" && noch.has("fassade") && jahre[reihe.findIndex((x) => x.typ === "fassade")] !== jahr)
      s.hinweise.push("Die Fassadendämmung folgt später: Fensterposition schon jetzt auf die künftige Dämmebene abstimmen.");
    if (m.typ === "pv" && noch.has("dach")) s.hinweise.push("Die Dachsanierung folgt nach der PV: Demontage/Neumontage einplanen oder Reihenfolge tauschen.");
    schritte.push(s);
    z = u.zustand;
    b = nach;
  });

  const hinweise: string[] = [];
  const ziel = schritte.length ? schritte[schritte.length - 1].nachher : ist;
  for (const s of schritte) {
    if (s.u.wpLeistung) {
      const bedarf = ziel.heizlast + par.anlagen.wp_ww_zuschlag_kw_person * haus.personen;
      if (s.u.wpLeistung > par.anlagen.wp_ueberdimensionierung_warnung * bedarf)
        hinweise.push(`Die Wärmepumpe (${zf(s.u.wpLeistung)} kW) ist nach Abschluss aller Dämmmaßnahmen deutlich überdimensioniert (Bedarf dann ≈ ${zf(bedarf, 1)} kW). Stark modulierendes Gerät wählen oder Dämmung vorziehen.`);
    }
  }
  if (istZ.heizung.art === "konstanttemperatur" && istZ.heizung.baujahr && e.plan.startjahr - istZ.heizung.baujahr >= 30)
    hinweise.push("GEG § 72: Konstanttemperaturkessel älter als 30 Jahre müssen ausgetauscht werden.");
  if (haus.dachtyp === "unbeheizter_dachboden" && !ms.some((m) => m.typ === "dach") && (istZ.bauteile.oberste_geschossdecke?.u ?? 0) > 0.24)
    hinweise.push("GEG § 47: Die oberste Geschossdecke ist vermutlich ungedämmt. Bei Eigentümerwechsel besteht eine Nachrüstpflicht (2 Jahre) – und es ist meist die wirtschaftlichste Dämmmaßnahme überhaupt.");

  const fo = par.foerderung;
  const isfpEigen = e.isfp === "geplant" ? fo.isfp_kosten - Math.min(fo.isfp_kosten * fo.isfp_zuschuss_satz, fo.isfp_zuschuss_max) : 0;

  const cashflow: CashflowZeile[] = [];
  let kum = -isfpEigen;
  let breakEven: number | null = null;
  for (let t = 0; t < 25; t++) {
    const jahr = e.plan.startjahr + t;
    let aktiv = ist;
    for (const s of schritte) if (s.jahr < jahr) aktiv = s.nachher;
    const invest = schritte.filter((s) => s.jahr === jahr).reduce((x, s) => x + s.eigen - s.u.ohnehin, 0);
    const ref = jahreskosten(ist, par, t);
    const plan = jahreskosten(aktiv, par, t);
    kum += ref - plan - invest;
    if (breakEven == null && kum >= 0 && t > 0 && schritte.length) breakEven = jahr;
    cashflow.push({ jahr, ref, plan, invest, kum, co2: aktiv.co2 });
  }
  if (breakEven != null && cashflow.some((c) => c.jahr > breakEven! && c.kum < 0)) breakEven = null;

  const summe = {
    invest: schritte.reduce((s, x) => s + x.u.kosten, 0) + (e.isfp === "geplant" ? fo.isfp_kosten : 0),
    foerderung: schritte.reduce((s, x) => s + x.f.betrag, 0) + (e.isfp === "geplant" ? fo.isfp_kosten - isfpEigen : 0),
    eigen: 0,
    steuer35c: schritte.reduce((s, x) => s + x.f.steuer35c, 0),
    ersparnis: ist.kosten - ziel.kosten,
    co2: ist.co2 - ziel.co2,
  };
  summe.eigen = summe.invest - summe.foerderung;
  return { par, haus, istZ, kal, ist, ziel, schritte, einzel, cashflow, isfpEigen, isfpGueltig, hinweise, geschaetzt, flaechen, summe, breakEven };
}

/** Vergleich: Förderung mit vs. ohne iSFP für die gleiche Auswahl. */
export function isfpVorteil(e: Eingabe): { mit: number; ohne: number; kostenEigen: number; vorteil: number } {
  const hat = e.isfp;
  const mit = berechne({ ...e, isfp: hat === "nein" ? "geplant" : hat });
  const ohne = berechne({ ...e, isfp: "nein" });
  const fm = mit.schritte.reduce((s, x) => s + x.f.betrag, 0);
  const fo = ohne.schritte.reduce((s, x) => s + x.f.betrag, 0);
  const kostenEigen = hat === "vorhanden" ? 0 : mit.isfpEigen;
  return { mit: fm, ohne: fo, kostenEigen, vorteil: fm - fo - kostenEigen };
}
