"""Einlesen einer Hausbeschreibung (TOML) und Schätzung fehlender Angaben."""
from __future__ import annotations

import math
import tomllib
from pathlib import Path
from typing import Any

from .fahrplan import Einstellungen
from .massnahmen import Massnahme
from .modell import Bauteil, Haus, Heizung, Zustand
from .parameter import parameter, u_typisch

ANGEBAUTE_SEITEN = {"freistehend": 0, "doppelhaus": 1, "reihenendhaus": 1, "reihenmittelhaus": 2}


def flaechen_schaetzen(wohnflaeche: float, geschosse: int, haustyp: str, dachtyp: str) -> dict[str, float]:
    """Grobe Hüllflächen aus Wohnfläche und Geschosszahl (Rechteckgrundriss 1 : 1,25).

    Nur als Startwert gedacht – echte Werte aus Plänen oder Aufmaß verwenden!
    """
    grundflaeche = wohnflaeche / geschosse / 0.8           # brutto, 80 % Nutzflächenanteil
    a = math.sqrt(grundflaeche * 1.25)
    b = grundflaeche / a
    geschosshoehe = 2.75
    umfang = 2 * (a + b) - ANGEBAUTE_SEITEN.get(haustyp, 0) * b
    fenster = 0.2 * wohnflaeche
    wand = umfang * geschosshoehe * geschosse - fenster
    flaechen = {"aussenwand": round(wand), "fenster": round(fenster), "kellerdecke": round(grundflaeche)}
    if dachtyp == "ausgebaut":
        flaechen["dach"] = round(grundflaeche / math.cos(math.radians(40)))
    elif dachtyp == "flachdach":
        flaechen["dach"] = round(grundflaeche)
    else:
        flaechen["oberste_geschossdecke"] = round(grundflaeche)
    return flaechen


def _vorlauf_standard(baujahr: int, fbh: bool) -> float:
    if fbh:
        return 35.0
    if baujahr <= 1978:
        return 70.0
    if baujahr <= 1994:
        return 65.0
    if baujahr <= 2009:
        return 55.0
    return 45.0


def aus_dict(daten: dict[str, Any]) -> tuple[Haus, Zustand, list[Massnahme], dict, Einstellungen]:
    par = parameter(daten.get("parameter"))
    h = daten["haus"]
    baujahr = int(h["baujahr"])
    wohnflaeche = float(h["wohnflaeche"])
    personen = int(h.get("personen", 3))
    dachtyp = h.get("dachtyp", "unbeheizter_dachboden")
    fbh = bool(h.get("fussbodenheizung", False))
    haus = Haus(
        name=h.get("name", "Haus"),
        baujahr=baujahr,
        wohnflaeche=wohnflaeche,
        personen=personen,
        wohneinheiten=int(h.get("wohneinheiten", 1)),
        keller=h.get("keller", "unbeheizt"),
        dachtyp=dachtyp,
        selbstnutzer=bool(h.get("selbstnutzer", True)),
        zu_versteuerndes_einkommen=h.get("zu_versteuerndes_einkommen"),
        strom_haushalt_kwh=float(h.get("strom_haushalt_kwh", 1000 + 800 * personen)),
        e_auto_kwh=float(h.get("e_auto_kwh", 0.0)),
        verbrauch_ist_kwh=daten.get("verbrauch", {}).get("endenergie_kwh"),
        vorlauf_ist=float(h.get("vorlauf_ist", _vorlauf_standard(baujahr, fbh))),
        fussbodenheizung=fbh,
    )
    if "klima" in daten:
        par["klima"].update(daten["klima"])

    flaechen = flaechen_schaetzen(wohnflaeche, int(h.get("geschosse", 2)),
                                  h.get("haustyp", "freistehend"), dachtyp)
    flaechen.update(daten.get("flaechen", {}))
    if dachtyp == "unbeheizter_dachboden" and "dach" in flaechen and "oberste_geschossdecke" not in daten.get("flaechen", {}):
        flaechen["oberste_geschossdecke"] = flaechen.pop("dach")
    if dachtyp != "unbeheizter_dachboden":
        flaechen.pop("oberste_geschossdecke", None)
    else:
        flaechen.pop("dach", None)

    u = u_typisch(baujahr)
    u.update(daten.get("u_werte", {}))
    fx = par["klima"]["fx"]
    bauteile = {key: Bauteil(key, float(flaechen[key]), float(u[key]), float(fx[key]))
                for key in ("aussenwand", "dach", "oberste_geschossdecke", "kellerdecke", "fenster")
                if key in flaechen}
    if haus.keller == "beheizt" and "kellerdecke" in bauteile:
        # Kellerwände/-boden gegen Erdreich statt Kellerdecke gegen unbeheizten Keller
        bauteile["kellerdecke"] = Bauteil("kellerdecke", bauteile["kellerdecke"].flaeche * 1.8,
                                          bauteile["kellerdecke"].u, 0.6)

    hz = daten.get("heizung", {})
    traeger = hz.get("traeger", "gas")
    heizung = Heizung(traeger=traeger,
                      art=hz.get("art", "luft" if traeger == "waermepumpe" else "niedertemperatur"),
                      baujahr=hz.get("baujahr"), leistung_kw=hz.get("leistung_kw"),
                      kaeltemittel_natuerlich=bool(hz.get("kaeltemittel_natuerlich", False)))
    erledigt = tuple(daten.get("bestand", {}).get("bereits_saniert", ()))
    zustand = Zustand(
        bauteile=bauteile, heizung=heizung,
        luftwechsel=float(daten.get("lueftung", {}).get("luftwechsel", par["klima"]["luftwechsel_bestand"])),
        waermebruecken=float(daten.get("bestand", {}).get("waermebruecken",
                                                          par["klima"]["waermebruecken_bestand"])),
        g_fenster=float(daten.get("bestand", {}).get("g_fenster", 0.75)),
        abgleich=bool(hz.get("hydraulischer_abgleich", False)),
        erledigt=erledigt,
    )
    massnahmen = []
    for md in daten.get("massnahme", []):
        md = dict(md)
        typ = md.pop("typ")
        jahr = md.pop("jahr", None)
        massnahmen.append(Massnahme(typ, jahr, md))
    fp = daten.get("fahrplan", {})
    e = Einstellungen(startjahr=int(fp.get("startjahr", 2027)), isfp=bool(fp.get("isfp", True)),
                      reihenfolge=fp.get("reihenfolge", "manuell"),
                      budget_pro_jahr=fp.get("budget_pro_jahr"),
                      betrachtungszeitraum=int(fp.get("betrachtungszeitraum", 25)))
    return haus, zustand, massnahmen, par, e


def laden(pfad: str | Path) -> tuple[Haus, Zustand, list[Massnahme], dict, Einstellungen]:
    with open(pfad, "rb") as f:
        return aus_dict(tomllib.load(f))
