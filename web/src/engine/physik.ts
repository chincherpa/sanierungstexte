/** Vereinfachtes Heizperiodenverfahren. Portiert aus rechner/sanierungsrechner/physik.py. */
import { type BauteilKey, type Parameter, effizienzklasse } from "./parameter";

export interface Haus {
  baujahr: number;
  wohnflaeche: number;
  personen: number;
  wohneinheiten: number;
  keller: "unbeheizt" | "beheizt" | "keiner";
  dachtyp: "unbeheizter_dachboden" | "ausgebaut" | "flachdach";
  selbstnutzer: boolean;
  einkommensbonus: boolean;
  stromHaushalt: number;
  eAuto: number;
  verbrauchIst: number | null;
  vorlaufIst: number;
  fussbodenheizung: boolean;
}

export interface Bauteil {
  key: BauteilKey;
  flaeche: number;
  u: number;
  fx: number;
}

export type Traeger = "gas" | "oel" | "waermepumpe";

export interface Heizung {
  traeger: Traeger;
  art: string;
  baujahr: number | null;
  natuerlich: boolean;
  leistung?: number;
}

export interface Zustand {
  bauteile: Partial<Record<BauteilKey, Bauteil>>;
  heizung: Heizung;
  luftwechsel: number;
  waermebruecken: number;
  gFenster: number;
  hkFaktor: number;
  abgleich: boolean;
  pvKwp: number;
  pvFaktor: number;
  speicher: number;
  pvInvest: number;
  erledigt: string[];
}

export interface Bilanz {
  hBauteile: Partial<Record<BauteilKey, number>>;
  hWb: number;
  hV: number;
  qHeiz: number;
  qWw: number;
  heizlast: number;
  vorlauf: number;
  jazHeiz: number | null;
  jazWw: number | null;
  endenergie: { gas?: number; oel?: number; strom_wp?: number };
  stromHaushalt: number;
  pvErtrag: number;
  pvEigenHaushalt: number;
  pvEigenWp: number;
  pvEinspeisung: number;
  kennwert: number;
  klasse: string;
  co2: number;
  kosten: number;
  zustand: Zustand;
  kalibrierung: number;
  verlusteKwh: Partial<Record<BauteilKey | "waermebruecken" | "lueftung", number>>;
}

export const istWp = (h: Heizung) => h.traeger === "waermepumpe";
export const istFossil = (h: Heizung) => h.traeger === "gas" || h.traeger === "oel";
export const endenergieWaerme = (b: Bilanz) =>
  (b.endenergie.gas ?? 0) + (b.endenergie.oel ?? 0) + (b.endenergie.strom_wp ?? 0);
export const netzstromWp = (b: Bilanz) => Math.max(0, (b.endenergie.strom_wp ?? 0) - b.pvEigenWp);
export const netzstromHaushalt = (b: Bilanz) => Math.max(0, b.stromHaushalt - b.pvEigenHaushalt);

export function uMitDaemmung(uAlt: number, dCm: number, lam: number): number {
  if (dCm <= 0) return uAlt;
  return 1 / (1 / uAlt + dCm / 100 / lam);
}

export function daemmstaerkeFuerZiel(uAlt: number, uZiel: number, lam: number): number {
  if (uZiel >= uAlt) return 0;
  return (1 / uZiel - 1 / uAlt) * lam * 100;
}

function ausnutzungsgrad(gamma: number, a: number): number {
  if (gamma <= 0) return 1;
  if (Math.abs(gamma - 1) < 1e-9) return a / (a + 1);
  return (1 - gamma ** a) / (1 - gamma ** (a + 1));
}

function verluste(haus: Haus, z: Zustand, par: Parameter) {
  const hB: Partial<Record<BauteilKey, number>> = {};
  let fl = 0;
  for (const b of Object.values(z.bauteile)) {
    if (!b) continue;
    hB[b.key] = b.u * b.flaeche * b.fx;
    fl += b.flaeche;
  }
  const hWb = z.waermebruecken * fl;
  const hV = 0.34 * z.luftwechsel * haus.wohnflaeche * par.klima.lichte_raumhoehe;
  const hGes = Object.values(hB).reduce((s, x) => s + (x ?? 0), 0) + hWb + hV;
  return { hB, hWb, hV, hGes };
}

function heizwaermeRoh(haus: Haus, z: Zustand, par: Parameter) {
  const k = par.klima;
  const v = verluste(haus, z, par);
  const qV = v.hGes * k.heizgradstunden_kkh;
  const qI = (k.interne_gewinne_w_m2 * haus.wohnflaeche * k.heizperiode_h) / 1000;
  const f = z.bauteile.fenster;
  const qS = f ? f.flaeche * z.gFenster * 0.7 * 0.6 * k.solar_vertikal_kwh_m2 : 0;
  const qG = qI + qS;
  const eta = ausnutzungsgrad(qV ? qG / qV : 0, k.ausnutzung_a);
  return { qH: Math.max(0, qV - eta * qG), v };
}

function vorlauf(haus: Haus, z: Zustand, hl: number, hlIst: number, par: Parameter, spreizung: number): number {
  const k = par.klima;
  const n = haus.fussbodenheizung ? 1.1 : k.heizkoerper_exponent;
  const spreizIst = haus.fussbodenheizung ? 5 : 15;
  const ti = k.innentemperatur;
  const dtIst = haus.vorlaufIst - spreizIst / 2 - ti;
  const verh = hlIst ? hl / (hlIst * z.hkFaktor) : 1;
  let vl = ti + dtIst * verh ** (1 / n) + spreizung / 2;
  if (z.abgleich) vl -= par.anlagen.abgleich_vorlaufsenkung_k;
  return Math.max(30, vl);
}

function jaz(quelle: string, vl: number, par: Parameter): [number, number] {
  const a = par.anlagen;
  let j = a.jaz_luft_a - a.jaz_luft_b * vl;
  if (quelle === "sole") j += a.jaz_bonus_sole;
  else if (quelle === "wasser") j += a.jaz_bonus_wasser;
  j = Math.min(a.jaz_max, Math.max(a.jaz_min, j));
  return [j, a.jaz_ww[quelle] ?? a.jaz_ww.luft];
}

export function pvEigenverbrauchsquote(ertrag: number, last: number, speicher: number): number {
  if (ertrag <= 0 || last <= 0) return 0;
  const r = ertrag / last;
  const ohne = Math.min(0.8, 0.28 * r ** -0.6);
  if (speicher <= 0) return ohne;
  const s = speicher / (last / 1000);
  const zusatz = Math.min(0.6, (0.35 * s ** 0.6) / r ** 0.3);
  return Math.min(0.9, ohne + (1 - ohne) * zusatz);
}

export interface Kalibrierung {
  k: number;
  qSpezIst: number;
  grenze: number;
}
export const KEINE_KALIBRIERUNG: Kalibrierung = { k: 1, qSpezIst: 0, grenze: 40 };

export function kalBeta(c: Kalibrierung): number {
  if (c.k === 1 || c.qSpezIst <= c.grenze) return 1;
  return Math.max(0.2, 1 + Math.log(c.k) / Math.log(c.qSpezIst / c.grenze));
}

function kalFaktor(c: Kalibrierung, q: number): number {
  if (c.k === 1) return 1;
  if (c.qSpezIst <= c.grenze) return c.k;
  if (q <= c.grenze) return 1;
  return c.k * (q / c.qSpezIst) ** (kalBeta(c) - 1);
}

export function bilanz(haus: Haus, z: Zustand, par: Parameter, kal: Kalibrierung = KEINE_KALIBRIERUNG, hlIstIn?: number): Bilanz {
  const k = par.klima;
  const a = par.anlagen;
  const { qH: qRoh, v } = heizwaermeRoh(haus, z, par);
  const kf = kalFaktor(kal, qRoh / haus.wohnflaeche);
  const qH = qRoh * kf;
  const qWw = haus.personen * k.warmwasser_kwh_person;
  const hl = (v.hGes * (k.innentemperatur - k.norm_aussentemperatur)) / 1000 * kf;
  const hlIst = hlIstIn ?? hl;
  const endenergie: Bilanz["endenergie"] = {};
  let jH: number | null = null;
  let jW: number | null = null;
  let vl: number;
  if (istWp(z.heizung)) {
    vl = vorlauf(haus, z, hl, hlIst, par, a.wp_spreizung_k);
    [jH, jW] = jaz(z.heizung.art, vl, par);
    endenergie.strom_wp = (qH * (1 + a.wp_verteilverlust)) / jH + qWw / jW;
  } else {
    vl = vorlauf(haus, z, hl, hlIst, par, 15);
    let ng = a.nutzungsgrad[z.heizung.art] ?? 0.85;
    if (z.abgleich) ng = Math.min(0.95, ng * (1 + a.abgleich_effizienzgewinn));
    endenergie[z.heizung.traeger as "gas" | "oel"] = (qH + qWw) / ng;
  }
  const gt = k.heizgradstunden_kkh * kf;
  const verlusteKwh: Bilanz["verlusteKwh"] = {};
  for (const [key, h] of Object.entries(v.hB)) verlusteKwh[key as BauteilKey] = (h ?? 0) * gt;
  verlusteKwh.waermebruecken = v.hWb * gt;
  verlusteKwh.lueftung = v.hV * gt;

  const b: Bilanz = {
    hBauteile: v.hB, hWb: v.hWb, hV: v.hV, qHeiz: qH, qWw, heizlast: hl, vorlauf: vl, jazHeiz: jH, jazWw: jW,
    endenergie, stromHaushalt: haus.stromHaushalt + haus.eAuto, pvErtrag: 0, pvEigenHaushalt: 0, pvEigenWp: 0,
    pvEinspeisung: 0, kennwert: 0, klasse: "", co2: 0, kosten: 0, zustand: z, kalibrierung: kf, verlusteKwh,
  };
  if (z.pvKwp > 0) {
    const ertrag = z.pvKwp * par.massnahmen.pv.spez_ertrag * z.pvFaktor;
    const wp = endenergie.strom_wp ?? 0;
    const wpHeiz = jH ? (qH * (1 + a.wp_verteilverlust)) / jH : 0;
    const wpWw = wp - wpHeiz;
    const lastWp = 0.35 * wpHeiz + 0.9 * wpWw;
    const last = b.stromHaushalt + lastWp;
    const quote = pvEigenverbrauchsquote(ertrag, last, z.speicher);
    const eigen = Math.min(ertrag * quote, 0.75 * last);
    const anteilWp = last ? lastWp / last : 0;
    b.pvErtrag = ertrag;
    b.pvEigenWp = eigen * anteilWp;
    b.pvEigenHaushalt = eigen - b.pvEigenWp;
    b.pvEinspeisung = ertrag - eigen;
  }
  b.kennwert = endenergieWaerme(b) / (haus.wohnflaeche * k.an_faktor);
  b.klasse = effizienzklasse(b.kennwert, par);
  b.co2 = co2Tonnen(b, par);
  b.kosten = jahreskosten(b, par, 0);
  return b;
}

export function co2Tonnen(b: Bilanz, par: Parameter): number {
  const f = par.co2_kg_kwh;
  return ((b.endenergie.gas ?? 0) * f.gas + (b.endenergie.oel ?? 0) * f.oel + (netzstromWp(b) + netzstromHaushalt(b)) * f.strom) / 1000;
}

export function jahreskosten(b: Bilanz, par: Parameter, jahr: number): number {
  const p = par.preise;
  const g = par.teuerung;
  const f = (key: string) => (1 + g[key]) ** jahr;
  let kosten = 0;
  if ((b.endenergie.gas ?? 0) > 0) {
    kosten += ((b.endenergie.gas! * p.gas_ct) / 100) * f("gas") + p.gas_grundpreis * f("gas") + p.wartung.gas * f("wartung");
  }
  if ((b.endenergie.oel ?? 0) > 0) {
    kosten += ((b.endenergie.oel! * p.oel_ct) / 100) * f("oel") + p.oel_grundpreis + p.wartung.oel * f("wartung");
  }
  if ((b.endenergie.strom_wp ?? 0) > 0) {
    if (p.wp_eigener_zaehler) kosten += ((netzstromWp(b) * p.wp_strom_ct) / 100) * f("wp_strom") + p.wp_grundpreis;
    else kosten += ((netzstromWp(b) * p.strom_ct) / 100) * f("strom");
    kosten += p.wartung.waermepumpe * f("wartung");
  }
  kosten += ((netzstromHaushalt(b) * p.strom_ct) / 100) * f("strom") + p.strom_grundpreis;
  if (jahr < 20) kosten -= (b.pvEinspeisung * p.einspeisung_ct) / 100;
  if (b.zustand.pvInvest) kosten += b.zustand.pvInvest * p.pv_betrieb_anteil;
  return kosten;
}

export function kalibrierfaktor(haus: Haus, z: Zustand, par: Parameter): Kalibrierung {
  if (!haus.verbrauchIst) return KEINE_KALIBRIERUNG;
  const roh = bilanz(haus, z, par);
  let qHGemessen: number;
  if (istWp(z.heizung)) {
    qHGemessen = ((haus.verbrauchIst - roh.qWw / roh.jazWw!) * roh.jazHeiz!) / (1 + par.anlagen.wp_verteilverlust);
  } else {
    let ng = par.anlagen.nutzungsgrad[z.heizung.art] ?? 0.85;
    if (z.abgleich) ng = Math.min(0.95, ng * (1 + par.anlagen.abgleich_effizienzgewinn));
    qHGemessen = haus.verbrauchIst * ng - roh.qWw;
  }
  if (roh.qHeiz <= 0) return KEINE_KALIBRIERUNG;
  const k = Math.min(1.5, Math.max(0.4, qHGemessen / roh.qHeiz));
  return { k, qSpezIst: roh.qHeiz / haus.wohnflaeche, grenze: par.klima.prebound_grenze_kwh_m2 };
}

export function rundenAufGroesse(kw: number, groessen: number[]): number {
  for (const g of groessen) if (g >= kw) return g;
  return Math.ceil(kw);
}
