"""Fahrplan: Maßnahmen nacheinander anwenden, bewerten und wirtschaftlich auswerten."""
from __future__ import annotations

from dataclasses import dataclass, field

from .format import z as zf
from .foerderung import Foerderergebnis, FoerderTopf, berechne
from .massnahmen import Massnahme, Umsetzung, anwenden
from .modell import Bilanz, Haus, Zustand
from .physik import Kalibrierung, bilanz, jahreskosten, kalibrierfaktor


@dataclass
class Einstellungen:
    startjahr: int = 2027
    isfp: bool = True
    reihenfolge: str = "manuell"        # manuell | auto
    budget_pro_jahr: float | None = None
    betrachtungszeitraum: int = 25


@dataclass
class Schritt:
    nr: int
    jahr: int
    umsetzung: Umsetzung
    vorher: Bilanz
    nachher: Bilanz
    foerderung: Foerderergebnis
    eigenanteil: float
    netto_energetisch: float          # Eigenanteil abzüglich Ohnehin-Kosten
    ersparnis_jahr1: float
    endenergie_einsparung: float
    co2_einsparung: float
    amort_statisch: float | None
    amort_dynamisch: int | None
    ct_pro_kwh: float | None          # Kosten der eingesparten kWh (nur Hülle/Optimierung)
    hinweise: list[str] = field(default_factory=list)

    @property
    def massnahme(self) -> Massnahme:
        return self.umsetzung.massnahme


@dataclass
class Fahrplan:
    haus: Haus
    einstellungen: Einstellungen
    par: dict
    kalibrierung: Kalibrierung
    ist: Bilanz
    schritte: list[Schritt]
    einzel: list[Schritt]
    cashflow: list[dict]
    isfp_eigenanteil: float
    hinweise: list[str]

    @property
    def ziel(self) -> Bilanz:
        return self.schritte[-1].nachher if self.schritte else self.ist


def dynamische_amortisation(vorher: Bilanz, nachher: Bilanz, netto: float, t0: int,
                            par: dict) -> int | None:
    """Jahre, bis die abgezinsten Mehr-Einsparungen die Nettoinvestition decken."""
    if netto <= 0:
        return 0
    zins = par["wirtschaft"]["zins"]
    summe = 0.0
    for n in range(1, par["wirtschaft"]["horizont_max"] + 1):
        t = t0 + n - 1
        summe += (jahreskosten(vorher, par, t) - jahreskosten(nachher, par, t)) / (1 + zins) ** n
        if summe >= netto:
            return n
    return None


def _bewerte(nr: int, jahr: int, u: Umsetzung, vorher: Bilanz, nachher: Bilanz,
             f: Foerderergebnis, t0: int, par: dict) -> Schritt:
    eigen = u.kosten - f.betrag
    netto = eigen - u.ohnehin
    ersparnis = vorher.kosten_jahr1 - nachher.kosten_jahr1
    de = vorher.endenergie_waerme - nachher.endenergie_waerme
    amort_s = netto / ersparnis if ersparnis > 0 else None
    amort_d = dynamische_amortisation(vorher, nachher, netto, t0, par) if ersparnis > 0 else None
    ct = None
    if u.massnahme.kategorie in ("huelle", "optimierung") and de > 0:
        ct = netto / (de * u.lebensdauer) * 100
    return Schritt(nr, jahr, u, vorher, nachher, f, eigen, netto, ersparnis, de,
                   vorher.co2_t - nachher.co2_t, amort_s, amort_d, ct, list(u.hinweise))


def einzelbewertung(haus: Haus, ist_z: Zustand, ist: Bilanz, massnahmen: list[Massnahme],
                    par: dict, k: Kalibrierung, isfp: bool, startjahr: int) -> list[Schritt]:
    """Jede Maßnahme für sich allein auf den Ist-Zustand angewendet."""
    ergebnisse = []
    for i, m in enumerate(massnahmen, 1):
        u = anwenden(m, haus, ist_z, ist, par)
        nach = bilanz(haus, u.zustand, par, k, ist.heizlast_kw)
        f = berechne(u, haus, ist_z, startjahr, isfp, FoerderTopf(), par)
        ergebnisse.append(_bewerte(i, startjahr, u, ist, nach, f, 0, par))
    return ergebnisse


def auto_reihenfolge(massnahmen: list[Massnahme], einzel: list[Schritt], haus: Haus,
                     ist_z: Zustand, e: Einstellungen) -> list[Massnahme]:
    """Heuristische Reihenfolge, wie sie ein Energieberater typischerweise wählt.

    1. Hydraulischer Abgleich zuerst (billig, sofort wirksam).
    2. Wärmepumpe zuerst, wenn die Heizung ≥ 25 Jahre alt ist oder ``dringend = true``.
    3. Hüllmaßnahmen nach Kosten der eingesparten kWh (günstigste zuerst);
       Fenster direkt vor der Fassade; PV direkt nach dem Dach.
    4. Danach Wärmepumpe (auf reduzierte Heizlast ausgelegt), dann PV.
    """
    bewertung = {id(s.massnahme): s for s in einzel}
    abgleich = [m for m in massnahmen if m.typ == "hydraulischer_abgleich"]
    wp = [m for m in massnahmen if m.typ == "waermepumpe"]
    pv = [m for m in massnahmen if m.typ == "pv"]
    huelle = [m for m in massnahmen if m.kategorie == "huelle"]

    def schluessel(m: Massnahme) -> float:
        s = next((s for s in einzel if s.massnahme is m), None)
        return s.ct_pro_kwh if s and s.ct_pro_kwh is not None else 1e9

    huelle.sort(key=schluessel)
    # Fenster unmittelbar vor Fassade
    fassade = next((m for m in huelle if m.typ == "fassade"), None)
    fenster = next((m for m in huelle if m.typ == "fenster"), None)
    if fassade and fenster:
        huelle.remove(fenster)
        huelle.insert(huelle.index(fassade), fenster)

    alt = ist_z.heizung.baujahr
    dringend = any(m.optionen.get("dringend") for m in wp) or (
        alt is not None and e.startjahr - alt >= 25)
    reihe: list[Massnahme] = list(abgleich)
    if dringend:
        reihe += wp
    dach = next((m for m in huelle if m.typ in ("dach",)), None)
    for m in huelle:
        reihe.append(m)
        if m is dach:
            reihe += pv
    if not dringend:
        reihe += wp
    if not dach:
        reihe += pv
    del bewertung
    return reihe


def jahre_zuweisen(reihe: list[Massnahme], einzel: list[Schritt], e: Einstellungen) -> list[int]:
    """Weist jeder Maßnahme ein Umsetzungsjahr zu (Budget oder ein Schritt pro Jahr)."""
    eigen = {id(s.massnahme): s.eigenanteil for s in einzel}
    jahre: list[int] = []
    jahr = e.startjahr
    summe = 0.0
    vorher: Massnahme | None = None
    for m in reihe:
        gekoppelt = vorher is not None and (
            (vorher.typ == "fenster" and m.typ == "fassade")
            or (vorher.typ == "dach" and m.typ == "pv")
            or (vorher.typ == "hydraulischer_abgleich"))
        if e.budget_pro_jahr:
            kosten = eigen.get(id(m), 0.0)
            if jahre and summe + kosten > e.budget_pro_jahr and not gekoppelt and summe > 0:
                jahr += 1
                summe = 0.0
            summe += kosten
        elif jahre and not gekoppelt:
            jahr += 1
        jahre.append(jahr)
        vorher = m
    return jahre


def erstelle(haus: Haus, ist_z: Zustand, massnahmen: list[Massnahme], par: dict,
             e: Einstellungen) -> Fahrplan:
    k = kalibrierfaktor(haus, ist_z, par)
    ist = bilanz(haus, ist_z, par, k)
    hl_ist = ist.heizlast_kw
    einzel = einzelbewertung(haus, ist_z, ist, massnahmen, par, k, e.isfp, e.startjahr)

    if e.reihenfolge == "auto":
        reihe = auto_reihenfolge(massnahmen, einzel, haus, ist_z, e)
        jahre = jahre_zuweisen(reihe, einzel, e)
    else:
        paare = [(m.jahr if m.jahr is not None else e.startjahr + i, i, m)
                 for i, m in enumerate(massnahmen)]
        paare.sort(key=lambda p: (p[0], p[1]))
        reihe = [p[2] for p in paare]
        jahre = [p[0] for p in paare]

    topf = FoerderTopf()
    z = ist_z
    b = ist
    schritte: list[Schritt] = []
    hinweise: list[str] = []
    for nr, (m, jahr) in enumerate(zip(reihe, jahre), 1):
        u = anwenden(m, haus, z, b, par)
        nach = bilanz(haus, u.zustand, par, k, hl_ist)
        isfp_gueltig = e.isfp and jahr <= e.startjahr + 15
        f = berechne(u, haus, z, jahr, isfp_gueltig, topf, par)
        s = _bewerte(nr, jahr, u, b, nach, f, jahr - e.startjahr, par)
        # Reihenfolge-Hinweise
        noch = {x.typ for x in reihe[nr:]}
        if m.typ == "fenster" and "fassade" in noch:
            s.hinweise.append("Fassadendämmung folgt erst später: Fensterposition bereits auf die "
                              "künftige Dämmebene abstimmen.")
        if m.typ == "pv" and "dach" in noch:
            s.hinweise.append("Dachsanierung folgt nach der PV: Demontage/Neumontage einplanen "
                              "oder Reihenfolge tauschen.")
        schritte.append(s)
        z, b = u.zustand, nach

    # WP-Überdimensionierung
    for s in schritte:
        if s.umsetzung.wp_leistung_kw:
            final = schritte[-1].nachher.heizlast_kw
            bedarf = final + par["anlagen"]["wp_ww_zuschlag_kw_person"] * haus.personen
            if s.umsetzung.wp_leistung_kw > par["anlagen"]["wp_ueberdimensionierung_warnung"] * bedarf:
                hinweise.append(
                    f"Die Wärmepumpe ({zf(s.umsetzung.wp_leistung_kw)} kW) ist nach Abschluss aller "
                    f"Maßnahmen deutlich überdimensioniert (Bedarf dann ≈ {zf(bedarf, 1)} kW). "
                    f"Hüllmaßnahmen vorziehen oder stark modulierendes Gerät wählen.")

    fo = par["foerderung"]
    isfp_eigen = 0.0
    if e.isfp:
        isfp_eigen = fo["isfp_kosten"] - min(fo["isfp_kosten"] * fo["isfp_zuschuss_satz"],
                                             fo["isfp_zuschuss_max"])
    cashflow = _cashflow(ist, schritte, e, par, isfp_eigen)
    return Fahrplan(haus, e, par, k, ist, schritte, einzel, cashflow, isfp_eigen, hinweise)


def _cashflow(ist: Bilanz, schritte: list[Schritt], e: Einstellungen, par: dict,
              isfp_eigen: float) -> list[dict]:
    """Jahresweiser Vergleich Fahrplan vs. „Nichts tun“ (Maßnahme wirkt ab Folgejahr)."""
    zeilen = []
    kum = -isfp_eigen
    for t in range(e.betrachtungszeitraum):
        jahr = e.startjahr + t
        aktiv = ist
        for s in schritte:
            if s.jahr < jahr:
                aktiv = s.nachher
        invest = sum(s.eigenanteil for s in schritte if s.jahr == jahr)
        ohnehin = sum(s.umsetzung.ohnehin for s in schritte if s.jahr == jahr)
        k_ref = jahreskosten(ist, par, t)
        k_plan = jahreskosten(aktiv, par, t)
        kum += (k_ref - k_plan) - invest + ohnehin
        zeilen.append({"jahr": jahr, "kosten_ref": k_ref, "kosten_plan": k_plan,
                       "invest": invest, "ohnehin": ohnehin, "kumuliert": kum,
                       "co2_plan": aktiv.co2_t})
    return zeilen
