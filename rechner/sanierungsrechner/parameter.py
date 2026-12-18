"""Standardparameter des Sanierungsrechners.

Alle Werte sind Richtwerte (Stand Ende 2026, teils aus den dsb-Seiten, teils
allgemeines Fachwissen). Jeder Wert lässt sich in der Eingabedatei unter
``[parameter.<gruppe>]`` überschreiben, z. B.::

    [parameter.preise]
    gas_ct = 12.5

Förderhöhen und gesetzliche Grenzwerte ändern sich häufig – vor Verwendung
in einem echten Sanierungsfahrplan prüfen!
"""
from __future__ import annotations

import copy
from typing import Any

# --------------------------------------------------------------------------
# Typische U-Werte nach Baualtersklasse (W/m²K), angelehnt an die deutsche
# Wohngebäudetypologie (IWU/TABULA). Reihenfolge der Schlüssel: bis Baujahr.
# --------------------------------------------------------------------------
U_TYPOLOGIE: list[tuple[int, dict[str, float]]] = [
    (1918, {"aussenwand": 1.7, "dach": 1.4, "oberste_geschossdecke": 1.0, "kellerdecke": 1.2, "fenster": 2.8}),
    (1948, {"aussenwand": 1.7, "dach": 1.4, "oberste_geschossdecke": 1.0, "kellerdecke": 1.2, "fenster": 2.8}),
    (1957, {"aussenwand": 1.4, "dach": 1.4, "oberste_geschossdecke": 1.0, "kellerdecke": 1.2, "fenster": 2.8}),
    (1968, {"aussenwand": 1.2, "dach": 0.9, "oberste_geschossdecke": 0.8, "kellerdecke": 1.0, "fenster": 2.8}),
    (1978, {"aussenwand": 1.0, "dach": 0.6, "oberste_geschossdecke": 0.6, "kellerdecke": 1.0, "fenster": 2.8}),
    (1983, {"aussenwand": 0.8, "dach": 0.5, "oberste_geschossdecke": 0.5, "kellerdecke": 0.8, "fenster": 2.7}),
    (1994, {"aussenwand": 0.6, "dach": 0.4, "oberste_geschossdecke": 0.4, "kellerdecke": 0.6, "fenster": 2.7}),
    (2001, {"aussenwand": 0.4, "dach": 0.3, "oberste_geschossdecke": 0.3, "kellerdecke": 0.4, "fenster": 1.6}),
    (2009, {"aussenwand": 0.3, "dach": 0.25, "oberste_geschossdecke": 0.25, "kellerdecke": 0.35, "fenster": 1.3}),
    (9999, {"aussenwand": 0.24, "dach": 0.2, "oberste_geschossdecke": 0.2, "kellerdecke": 0.3, "fenster": 1.1}),
]


def u_typisch(baujahr: int) -> dict[str, float]:
    """Typische U-Werte für ein unsaniertes Gebäude des Baujahres."""
    for bis, werte in U_TYPOLOGIE:
        if baujahr <= bis:
            return dict(werte)
    return dict(U_TYPOLOGIE[-1][1])


STANDARD: dict[str, dict[str, Any]] = {
    # ------------------------------------------------------------- Klima/Physik
    "klima": {
        "heizgradstunden_kkh": 70.0,      # Gt20/15, deutsches Mittel ≈ 66–84 kKh/a
        "norm_aussentemperatur": -12.0,   # °C, Auslegung Heizlast (regional -8 … -16)
        "innentemperatur": 20.0,
        "heizperiode_h": 4440,            # ≈ 185 Tage
        "solar_vertikal_kwh_m2": 250.0,   # Einstrahlung auf Fenster in der Heizperiode (Mittel)
        "interne_gewinne_w_m2": 5.0,      # bezogen auf Wohnfläche
        "ausnutzung_a": 4.0,              # Parameter a nach DIN EN ISO 13790
        "lichte_raumhoehe": 2.5,
        "fx": {"aussenwand": 1.0, "dach": 1.0, "oberste_geschossdecke": 0.8,
               "kellerdecke": 0.6, "fenster": 1.0},
        "waermebruecken_bestand": 0.10,   # W/m²K Zuschlag
        "waermebruecken_saniert": 0.05,   # nach Fassadendämmung mit Detailplanung
        "luftwechsel_bestand": 0.7,       # 1/h, undichter Altbau
        "luftwechsel_nach_fenstertausch": 0.55,
        "luftwechsel_reduktion_dach": 0.05,
        "warmwasser_kwh_person": 750.0,   # Nutzwärme pro Person und Jahr
        "an_faktor": 1.2,
        "prebound_grenze_kwh_m2": 40.0,   # unterhalb davon keine Kalibrierung mehr (Faktor 1)                 # Gebäudenutzfläche A_N ≈ Faktor × Wohnfläche
        "heizkoerper_exponent": 1.3,
    },
    # ----------------------------------------------------------------- Anlagen
    "anlagen": {
        "nutzungsgrad": {                 # Jahresnutzungsgrad inkl. Verteil-/Speicherverluste
            "brennwert": 0.90, "niedertemperatur": 0.82, "konstanttemperatur": 0.75,
        },
        "abgleich_effizienzgewinn": 0.05,  # relative Verbesserung fossile Anlage
        "abgleich_vorlaufsenkung_k": 3.0,
        "wp_verteilverlust": 0.05,
        "wp_spreizung_k": 7.0,
        "jaz_luft_a": 6.6,                # JAZ ≈ a - b·Vorlauf(Auslegung), Luft-Wasser
        "jaz_luft_b": 0.065,
        "jaz_bonus_sole": 0.9,
        "jaz_bonus_wasser": 1.2,
        "jaz_min": 2.0, "jaz_max": 5.5,
        "jaz_ww": {"luft": 2.8, "sole": 3.3, "wasser": 3.5},
        "wp_groessen_kw": [4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 18, 20, 25, 30],
        "wp_ww_zuschlag_kw_person": 0.25,
        "wp_ueberdimensionierung_warnung": 1.5,
    },
    # ------------------------------------------------------------------ Preise
    "preise": {
        "gas_ct": 11.0, "gas_grundpreis": 180.0,
        "oel_ct": 10.0, "oel_grundpreis": 0.0,
        "strom_ct": 35.0, "strom_grundpreis": 150.0,
        "wp_strom_ct": 26.0, "wp_grundpreis": 100.0,
        "wp_eigener_zaehler": True,
        "einspeisung_ct": 7.86,
        "wartung": {"gas": 250.0, "oel": 330.0, "waermepumpe": 150.0},
        "pv_betrieb_anteil": 0.01,        # Versicherung/Wartung, Anteil an Investition pro Jahr
    },
    "teuerung": {                          # Preissteigerung pro Jahr
        "gas": 0.04, "oel": 0.04, "strom": 0.02, "wp_strom": 0.02, "wartung": 0.02,
    },
    "wirtschaft": {
        "zins": 0.02,                     # Kalkulationszins für dynamische Amortisation
        "horizont_max": 40,
    },
    # ------------------------------------------------------------------- CO2
    "co2_kg_kwh": {"gas": 0.24, "oel": 0.31, "strom": 0.38},
    # ----------------------------------------------------- Standard-Maßnahmen
    "massnahmen": {
        "fassade": {"daemmstaerke_cm": 16, "lambda": 0.035, "kosten_m2": 180.0,
                    "kosten_m2_kern": 35.0, "lebensdauer": 40},
        "dach": {"daemmstaerke_cm": 24, "lambda": 0.035, "kosten_m2": 140.0,
                 "kosten_m2_aufsparren": 300.0, "lebensdauer": 40},
        "oberste_geschossdecke": {"daemmstaerke_cm": 24, "lambda": 0.035,
                                  "kosten_m2": 60.0, "lebensdauer": 40},
        "kellerdecke": {"daemmstaerke_cm": 12, "lambda": 0.035, "kosten_m2": 80.0,
                        "lebensdauer": 35},
        "fenster": {"uw": 0.9, "g": 0.5, "kosten_m2": 650.0, "lebensdauer": 30},
        "hydraulischer_abgleich": {"kosten": 1200.0, "lebensdauer": 15},
        "waermepumpe": {"quelle": "luft", "kosten_basis": 20000.0, "kosten_kw": 1000.0,
                        "sole_zusatz_basis": 3000.0, "sole_zusatz_kw": 1500.0,
                        "zaehlerschrank": 2500.0, "heizkoerper_stueck": 900.0,
                        "abgleich_inklusive": 1000.0, "lebensdauer": 18},
        "pv": {"kwp": 8.0, "spez_ertrag": 950.0, "kosten_fix": 1500.0, "kosten_kwp": 1300.0,
               "kosten_speicher_kwh": 600.0, "lebensdauer": 25,
               "ausrichtung_faktor": {"sued": 1.0, "suedost": 0.95, "suedwest": 0.95,
                                      "ost_west": 0.85, "ost": 0.85, "west": 0.85, "nord": 0.65}},
    },
    # -------------------------------------------------------------- Förderung
    "foerderung": {
        "huelle_grund": 0.15,             # BAFA BEG EM Gebäudehülle
        "isfp_bonus": 0.05,
        "huelle_max_kosten": 30000.0,     # förderfähige Kosten pro WE und Jahr
        "huelle_max_kosten_isfp": 60000.0,
        "bagatellgrenze": 300.0,
        "heizung_grund": 0.30,            # KfW 458
        "heizung_klimabonus": 0.20,
        "heizung_einkommensbonus": 0.30,
        "heizung_einkommensgrenze": 40000.0,
        "heizung_effizienzbonus": 0.05,
        "heizung_max_satz": 0.70,         # dsb nennt 2026 „bis zu 80 %“ → ggf. auf 0.80 setzen
        "heizung_max_kosten": [30000.0, 15000.0, 15000.0, 15000.0, 15000.0, 15000.0, 8000.0],
        "steuerbonus_35c": 0.20,
        "isfp_kosten": 1300.0,            # Honorar Energieberatung
        "isfp_zuschuss_satz": 0.50,
        "isfp_zuschuss_max": 650.0,
        "anforderung_u": {"aussenwand": 0.20, "dach": 0.14, "oberste_geschossdecke": 0.14,
                          "kellerdecke": 0.25, "fenster": 0.95},
    },
    # -------------------------------------------- Effizienzklassen (GEG Anl. 10)
    "effizienzklassen": [
        ("A+", 30), ("A", 50), ("B", 75), ("C", 100), ("D", 130),
        ("E", 160), ("F", 200), ("G", 250), ("H", float("inf")),
    ],
}


def _deep_merge(basis: dict, update: dict) -> dict:
    for key, wert in update.items():
        if isinstance(wert, dict) and isinstance(basis.get(key), dict):
            _deep_merge(basis[key], wert)
        else:
            basis[key] = wert
    return basis


def parameter(overrides: dict | None = None) -> dict[str, Any]:
    """Liefert eine (tiefe) Kopie der Standardparameter mit Überschreibungen."""
    par = copy.deepcopy(STANDARD)
    if overrides:
        _deep_merge(par, overrides)
    return par


def effizienzklasse(kennwert: float, par: dict) -> str:
    for klasse, grenze in par["effizienzklassen"]:
        if kennwert < grenze:
            return klasse
    return "H"
