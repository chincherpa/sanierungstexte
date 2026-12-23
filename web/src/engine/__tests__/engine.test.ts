import { describe, expect, it } from "vitest";
import { berechne, isfpVorteil } from "../fahrplan";
import { beispielEingabe, standardEingabe } from "../defaults";
import { endenergieWaerme } from "../physik";

describe("Abgleich mit dem Python-Rechner (EFH 1956)", () => {
  const r = berechne(beispielEingabe());
  it("Ist-Zustand", () => {
    expect(r.kal.k).toBeCloseTo(0.488, 2);
    expect(Math.round(r.ist.qHeiz)).toBe(17430);
    expect(r.ist.heizlast).toBeCloseTo(9.2, 1);
    expect(r.ist.klasse).toBe("E");
    expect(Math.round(r.ist.kosten)).toBe(4445);
    expect(r.ist.co2).toBeCloseTo(7.1, 1);
  });
  it("Fahrplan-Reihenfolge, Jahre und Förderung", () => {
    expect(r.schritte.map((s) => s.u.m.typ)).toEqual(["waermepumpe", "fenster", "fassade", "dach", "kellerdecke", "pv"]);
    expect(r.schritte.map((s) => s.jahr)).toEqual([2027, 2028, 2028, 2029, 2029, 2029]);
    expect(Math.round(r.schritte[0].u.kosten)).toBe(36020);
    expect(Math.round(r.schritte[0].f.betrag)).toBe(16500);
    expect(r.schritte.map((s) => Math.round(s.f.betrag))).toEqual([16500, 3640, 6480, 1056, 1408, 0]);
    expect(Math.round(r.summe.eigen)).toBe(83706);
  });
  it("Endzustand", () => {
    expect(Math.round(endenergieWaerme(r.ziel))).toBe(2588);
    expect(r.ziel.klasse).toBe("A+");
    expect(Math.round(r.ziel.kosten)).toBe(1338);
    expect(r.ziel.co2).toBeCloseTo(1.7, 1);
    expect(r.breakEven).toBe(2045);
  });
  it("Einzelbewertung", () => {
    const f = r.einzel.find((s) => s.u.m.typ === "fassade")!;
    expect(Math.round(f.ersparnis)).toBe(744);
    expect(f.ctKwh).toBeCloseTo(5.1, 1);
    expect(f.amortD).toBe(17);
  });
});

describe("Förderlogik", () => {
  it("Angebotspreis ersetzt Richtwert", () => {
    const e = beispielEingabe();
    e.massnahmen.fassade.angebot = 40000;
    const s = berechne(e).schritte.find((x) => x.u.m.typ === "fassade")!;
    expect(s.u.kosten).toBe(40000);
    expect(s.f.betrag).toBeCloseTo(8000);
  });
  it("Deckel ohne iSFP und Bonus mit iSFP", () => {
    const e = beispielEingabe();
    e.plan.modus = "sofort";
    const v = isfpVorteil(e);
    expect(v.mit).toBeGreaterThan(v.ohne);
    expect(v.vorteil).toBeGreaterThan(0);
  });
  it("Einkommensbonus wird auf 70 % gedeckelt", () => {
    const e = beispielEingabe();
    e.haus.einkommensbonus = true;
    const s = berechne(e).schritte.find((x) => x.u.m.typ === "waermepumpe")!;
    expect(s.f.satz).toBeCloseTo(0.7);
    expect(Math.round(s.f.betrag)).toBe(21000);
  });
  it("leere Auswahl rechnet ohne Fehler", () => {
    const r = berechne(standardEingabe());
    expect(r.schritte).toHaveLength(0);
    expect(r.ist.heizlast).toBeGreaterThan(0);
  });
});
