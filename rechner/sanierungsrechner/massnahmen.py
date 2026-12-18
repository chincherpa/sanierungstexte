"""Maßnahmen: wie sie den Zustand verändern und was sie kosten."""
from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any

from .modell import Bauteil, Bilanz, Haus, Heizung, Zustand
from .format import z as zf
from .physik import runden_auf_groesse, u_mit_daemmung

TYPEN = ("fassade", "dach", "oberste_geschossdecke", "kellerdecke", "fenster",
         "hydraulischer_abgleich", "waermepumpe", "pv")

TITEL = {
    "fassade": "Fassadendämmung",
    "dach": "Dachdämmung",
    "oberste_geschossdecke": "Dämmung oberste Geschossdecke",
    "kellerdecke": "Kellerdeckendämmung",
    "fenster": "Fenstertausch",
    "hydraulischer_abgleich": "Hydraulischer Abgleich",
    "waermepumpe": "Wärmepumpe",
    "pv": "Photovoltaik",
}

KATEGORIE = {
    "fassade": "huelle", "dach": "huelle", "oberste_geschossdecke": "huelle",
    "kellerdecke": "huelle", "fenster": "huelle",
    "hydraulischer_abgleich": "optimierung", "waermepumpe": "heizung", "pv": "pv",
}


@dataclass
class Massnahme:
    """Geplante Maßnahme aus der Eingabedatei."""
    typ: str
    jahr: int | None = None
    optionen: dict[str, Any] = field(default_factory=dict)

    def __post_init__(self) -> None:
        if self.typ not in TYPEN:
            raise ValueError(f"Unbekannter Maßnahmentyp '{self.typ}'. Erlaubt: {', '.join(TYPEN)}")

    @property
    def titel(self) -> str:
        return self.optionen.get("bezeichnung") or TITEL[self.typ]

    @property
    def kategorie(self) -> str:
        return KATEGORIE[self.typ]


@dataclass
class Umsetzung:
    """Ergebnis des Anwendens einer Maßnahme auf einen Zustand."""
    massnahme: Massnahme
    zustand: Zustand
    kosten: float
    ohnehin: float
    foerderfaehig: bool
    lebensdauer: int
    technik: list[str] = field(default_factory=list)   # technische Beschreibung
    hinweise: list[str] = field(default_factory=list)
    wp_leistung_kw: float | None = None


def _opt(m: Massnahme, par: dict, key: str, default_typ: str | None = None):
    std = par["massnahmen"][default_typ or m.typ]
    return m.optionen.get(key, std.get(key))


def _daemmung(m: Massnahme, z: Zustand, key: str, par: dict, haus: Haus) -> Umsetzung:
    if key not in z.bauteile:
        raise ValueError(f"{m.titel}: Bauteil '{key}' existiert in diesem Haus nicht.")
    std_typ = key if key in par["massnahmen"] else m.typ
    std = par["massnahmen"][std_typ]
    bt: Bauteil = z.bauteile[key]
    d = m.optionen.get("daemmstaerke_cm", std["daemmstaerke_cm"])
    lam = m.optionen.get("lambda", std["lambda"])
    u_neu = m.optionen.get("u_neu") or u_mit_daemmung(bt.u, d, lam)
    anforderung = par["foerderung"]["anforderung_u"][key]
    technik = [f"{zf(d)} cm Dämmung, λ = {zf(lam, 3)} W/(mK)",
               f"U-Wert {zf(bt.u, 2)} → {zf(u_neu, 2)} W/(m²K) (Förderanforderung ≤ {zf(anforderung, 2)})"]
    hinweise: list[str] = []
    kosten_m2 = std["kosten_m2"]
    neu = z.mit_bauteil(key, u=u_neu)

    if m.typ == "fassade":
        system = m.optionen.get("system", "wdvs")
        technik.insert(0, {"wdvs": "Wärmedämm-Verbundsystem (WDVS)",
                           "vhf": "Vorgehängte hinterlüftete Fassade",
                           "kern": "Kerndämmung (Einblasdämmung) im zweischaligen Mauerwerk",
                           "innen": "Innendämmung"}.get(system, system))
        kosten_m2 = {"wdvs": std["kosten_m2"], "vhf": std["kosten_m2"] * 1.45,
                     "kern": std["kosten_m2_kern"], "innen": std["kosten_m2"] * 0.7}.get(system, kosten_m2)
        if system == "innen":
            anforderung = 0.45
            hinweise.append("Innendämmung: Feuchteschutznachweis (z. B. kapillaraktives System) erforderlich.")
        if system in ("wdvs", "vhf"):
            neu = neu.mit(waermebruecken=min(z.waermebruecken, par["klima"]["waermebruecken_saniert"]))
            if "fenster" not in z.erledigt:
                hinweise.append("Fenster sind noch nicht getauscht: Fenstertausch idealerweise zeitgleich, "
                                "neue Fenster in die Dämmebene setzen (Laibungen, Anschlüsse).")
    elif key == "dach":
        variante = m.optionen.get("variante", "zwischensparren")
        technik.insert(0, {"zwischensparren": "Zwischensparrendämmung (+ ggf. Untersparren)",
                           "aufsparren": "Aufsparrendämmung mit Neueindeckung",
                           "flachdach": "Flachdachdämmung"}.get(variante, variante))
        if variante == "aufsparren":
            kosten_m2 = std["kosten_m2_aufsparren"]
            hinweise.append("Aufsparrendämmung: PV-Anlage im selben Zug planen (Gerüst nur einmal).")
        neu = neu.mit(luftwechsel=max(0.3, z.luftwechsel - par["klima"]["luftwechsel_reduktion_dach"]))
        hinweise.append("Luftdichte Ebene/Dampfbremse sorgfältig ausführen (häufigster Schadensfall).")
    elif key == "oberste_geschossdecke":
        technik.insert(0, "Dämmung der obersten Geschossdecke (Dachboden bleibt unbeheizt)")
        hinweise.append("GEG § 47: Nachrüstpflicht bei Eigentümerwechsel prüfen.")
    elif key == "kellerdecke":
        technik.insert(0, "Dämmplatten von unten an die Kellerdecke")
        hinweise.append("Kopfhöhe im Keller prüfen; Leitungen und Leuchten versetzen; "
                        "Flankendämmung der Kellerwände (obere 50 cm) empfehlenswert.")

    foerderfaehig = u_neu <= anforderung + 1e-9 or (
        m.typ == "fassade" and m.optionen.get("system") == "kern" and lam <= 0.035)
    if haus.keller == "beheizt" and key == "kellerdecke":
        foerderfaehig = False
        hinweise.append("Keller ist beheizt: Kellerdecke liegt nicht in der thermischen Hülle – "
                        "keine Förderung, kaum Einsparung. Stattdessen Kellerwände/Boden prüfen.")
    if not foerderfaehig:
        hinweise.append(f"U-Wert {zf(u_neu, 2)} verfehlt die Förderanforderung {zf(anforderung, 2)} – "
                        f"keine BEG-Förderung. Dämmstärke erhöhen?")
    kosten = m.optionen.get("kosten", bt.flaeche * kosten_m2)
    technik.append(f"Fläche {zf(bt.flaeche)} m² × {zf(kosten_m2)} €/m²" if "kosten" not in m.optionen
                   else f"Fläche {zf(bt.flaeche)} m², Kosten laut Angebot")
    return Umsetzung(m, neu.mit(erledigt=z.erledigt + (key,)), kosten, m.optionen.get("ohnehin_kosten", 0.0),
                     foerderfaehig, std["lebensdauer"], technik, hinweise)


def _fenster(m: Massnahme, zu: Zustand, par: dict, haus: Haus) -> Umsetzung:
    std = par["massnahmen"]["fenster"]
    bt = zu.bauteile["fenster"]
    uw = m.optionen.get("uw", std["uw"])
    g = m.optionen.get("g", std["g"])
    lw = min(zu.luftwechsel, par["klima"]["luftwechsel_nach_fenstertausch"])
    neu = zu.mit_bauteil("fenster", u=uw).mit(g_fenster=g, luftwechsel=lw,
                                             erledigt=zu.erledigt + ("fenster",))
    anforderung = par["foerderung"]["anforderung_u"]["fenster"]
    hinweise = ["Lüftungskonzept nach DIN 1946-6 erforderlich (dichtere Hülle).",
                "Einbau nach RAL-Leitfaden (3-Ebenen-Prinzip)."]
    if "aussenwand" not in zu.erledigt:
        hinweise.append("Fassade noch ungedämmt: bei späterer Außendämmung Fenster vorgesetzt in "
                        "Dämmebene montieren oder Fassade im selben Zug dämmen.")
    foerderfaehig = uw <= anforderung + 1e-9
    if not foerderfaehig:
        hinweise.append(f"Uw {zf(uw, 2)} verfehlt die Förderanforderung {zf(anforderung, 2)}.")
    kosten = m.optionen.get("kosten", bt.flaeche * std["kosten_m2"])
    technik = [f"3-fach-Verglasung, Uw {zf(bt.u, 2)} → {zf(uw, 2)} W/(m²K), g = {zf(g, 2)}",
               f"Luftwechsel {zf(zu.luftwechsel, 2)} → {zf(lw, 2)} 1/h",
               f"Fensterfläche {zf(bt.flaeche)} m²"]
    return Umsetzung(m, neu, kosten, m.optionen.get("ohnehin_kosten", 0.0), foerderfaehig,
                     std["lebensdauer"], technik, hinweise)


def _abgleich(m: Massnahme, z: Zustand, par: dict) -> Umsetzung:
    std = par["massnahmen"]["hydraulischer_abgleich"]
    hinweise = []
    if z.abgleich:
        hinweise.append("Abgleich ist bereits erfolgt.")
    technik = ["Hydraulischer Abgleich (Verfahren B) inkl. Heizlastberechnung, voreinstellbare Ventile",
               f"Vorlauf −{par['anlagen']['abgleich_vorlaufsenkung_k']:.0f} K, "
               f"Nutzungsgrad +{par['anlagen']['abgleich_effizienzgewinn'] * 100:.0f} % (fossil)"]
    return Umsetzung(m, z.mit(abgleich=True, erledigt=z.erledigt + ("abgleich",)),
                     m.optionen.get("kosten", std["kosten"]), m.optionen.get("ohnehin_kosten", 0.0),
                     True, std["lebensdauer"], technik, hinweise)


def _waermepumpe(m: Massnahme, z: Zustand, b: Bilanz, par: dict, haus: Haus) -> Umsetzung:
    std = par["massnahmen"]["waermepumpe"]
    a = par["anlagen"]
    quelle = m.optionen.get("quelle", std["quelle"])
    natuerlich = m.optionen.get("kaeltemittel_natuerlich", True)
    hk_faktor = m.optionen.get("heizkoerper_faktor", 1.0)
    bedarf_kw = b.heizlast_kw + a["wp_ww_zuschlag_kw_person"] * haus.personen
    leistung = m.optionen.get("leistung_kw") or runden_auf_groesse(bedarf_kw, a["wp_groessen_kw"])
    kosten_geraet = std["kosten_basis"] + std["kosten_kw"] * leistung
    if quelle in ("sole", "wasser"):
        kosten_geraet += std["sole_zusatz_basis"] + std["sole_zusatz_kw"] * leistung
    kosten_hk = 0.0
    if hk_faktor > 1.0:
        anzahl = m.optionen.get("heizkoerper_anzahl", round(haus.wohnflaeche / 20))
        kosten_hk = anzahl * std["heizkoerper_stueck"] * min(1.0, (hk_faktor - 1.0) / 0.5)
    kosten_abgleich = 0.0 if z.abgleich else std["abgleich_inklusive"]
    zaehler = m.optionen.get("zaehlerschrank", std["zaehlerschrank"])
    kosten = m.optionen.get("kosten", kosten_geraet + kosten_hk + kosten_abgleich + zaehler)
    neu = z.mit(heizung=Heizung("waermepumpe", quelle, leistung_kw=leistung,
                                kaeltemittel_natuerlich=natuerlich),
                abgleich=True, heizkoerper_faktor=z.heizkoerper_faktor * hk_faktor,
                erledigt=z.erledigt + ("waermepumpe",))
    quellname = {"luft": "Luft-Wasser", "sole": "Sole-Wasser", "wasser": "Wasser-Wasser"}.get(quelle, quelle)
    technik = [f"{quellname}-Wärmepumpe {zf(leistung)} kW (Heizlast {zf(b.heizlast_kw, 1)} kW + Warmwasser)",
               "Kältemittel natürlich (z. B. R290)" if natuerlich else "Kältemittel synthetisch",
               f"Gerät inkl. Montage {zf(kosten_geraet)} €; Zählerschrank {zf(zaehler)} €"]
    if kosten_hk:
        technik.append(f"Heizflächen +{zf((hk_faktor - 1) * 100)} % ({zf(kosten_hk)} €)")
    if kosten_abgleich:
        technik.append(f"Hydraulischer Abgleich inklusive ({zf(kosten_abgleich)} €)")
    hinweise = ["Raumweise Heizlastberechnung nach DIN EN 12831 durch Fachplaner vor Bestellung."]
    if quelle == "luft":
        hinweise.append("Aufstellort Außengerät: Schall (TA Lärm, nachts 35–40 dB(A) beim Nachbarn) prüfen.")
    if quelle in ("sole", "wasser"):
        hinweise.append("Wasserrechtliche Genehmigung für Bohrung/Brunnen erforderlich.")
    return Umsetzung(m, neu, kosten, m.optionen.get("ohnehin_kosten", 0.0), True,
                     std["lebensdauer"], technik, hinweise, wp_leistung_kw=leistung)


def _pv(m: Massnahme, z: Zustand, par: dict) -> Umsetzung:
    std = par["massnahmen"]["pv"]
    kwp = m.optionen.get("kwp", std["kwp"])
    ausrichtung = m.optionen.get("ausrichtung", "sued")
    faktor = std["ausrichtung_faktor"].get(ausrichtung, 1.0)
    speicher = m.optionen.get("speicher_kwh", 0.0)
    kosten = m.optionen.get("kosten", std["kosten_fix"] + std["kosten_kwp"] * kwp
                            + std["kosten_speicher_kwh"] * speicher)
    neu = z.mit(pv_kwp=z.pv_kwp + kwp, pv_faktor=faktor, speicher_kwh=z.speicher_kwh + speicher,
                pv_investition=z.pv_investition + kosten, erledigt=z.erledigt + ("pv",))
    technik = [f"{zf(kwp, 1)} kWp, Ausrichtung {ausrichtung.replace('_', '/')} "
               f"(≈ {zf(kwp * std['spez_ertrag'] * faktor)} kWh/a)",
               f"Batteriespeicher {zf(speicher, 1)} kWh" if speicher else "ohne Batteriespeicher",
               "0 % Umsatzsteuer (bis 30 kWp), Einspeisevergütung 20 Jahre"]
    hinweise = ["Anmeldung beim Netzbetreiber und im Marktstammdatenregister."]
    dach_key = "dach" if "dach" in z.bauteile else None
    if dach_key and "dach" not in z.erledigt:
        hinweise.append("Dach ist noch nicht saniert: Zustand der Eindeckung prüfen – "
                        "spätere Demontage der PV kostet 1.500–3.000 €.")
    return Umsetzung(m, neu, kosten, m.optionen.get("ohnehin_kosten", 0.0), False,
                     std["lebensdauer"], technik, hinweise)


def anwenden(m: Massnahme, haus: Haus, z: Zustand, b: Bilanz, par: dict) -> Umsetzung:
    """Wendet eine Maßnahme auf den Zustand an (``b`` = Bilanz vor der Maßnahme)."""
    if m.typ == "fassade":
        return _daemmung(m, z, "aussenwand", par, haus)
    if m.typ == "dach":
        key = "dach" if "dach" in z.bauteile else "oberste_geschossdecke"
        u = _daemmung(m, z, key, par, haus)
        if key == "oberste_geschossdecke":
            u.hinweise.insert(0, "Dachboden ist unbeheizt: Gedämmt wird die oberste Geschossdecke.")
        return u
    if m.typ == "oberste_geschossdecke":
        return _daemmung(m, z, "oberste_geschossdecke", par, haus)
    if m.typ == "kellerdecke":
        return _daemmung(m, z, "kellerdecke", par, haus)
    if m.typ == "fenster":
        return _fenster(m, z, par, haus)
    if m.typ == "hydraulischer_abgleich":
        return _abgleich(m, z, par)
    if m.typ == "waermepumpe":
        return _waermepumpe(m, z, b, par, haus)
    if m.typ == "pv":
        return _pv(m, z, par)
    raise ValueError(m.typ)
