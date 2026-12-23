"""Plausibilitäts- und Regressionstests für den Sanierungsrechner."""
from __future__ import annotations

import math
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from sanierungsrechner import rechne, rechne_dict  # noqa: E402
from sanierungsrechner.physik import (Kalibrierung, ausnutzungsgrad,  # noqa: E402
                                      daemmstaerke_fuer_ziel, pv_eigenverbrauchsquote, u_mit_daemmung)

BEISPIELE = Path(__file__).resolve().parents[1] / "beispiele"


def minimal(**massnahmen) -> dict:
    daten = {
        "haus": {"name": "Test", "baujahr": 1960, "wohnflaeche": 140, "personen": 3,
                 "zu_versteuerndes_einkommen": 60000},
        "flaechen": {"aussenwand": 180, "oberste_geschossdecke": 88, "kellerdecke": 88, "fenster": 28},
        "heizung": {"traeger": "gas", "art": "niedertemperatur", "baujahr": 2005},
        "verbrauch": {"endenergie_kwh": 24000},
        "fahrplan": {"startjahr": 2027, "isfp": True, "reihenfolge": "manuell"},
        "massnahme": [dict(typ=t, **o) for t, o in massnahmen.items()],
    }
    return daten


# ------------------------------------------------------------------ Physik
def test_u_wert_wand():
    # 36 cm Ziegel U = 1,6 + 16 cm WLG 035 → ≈ 0,19
    assert u_mit_daemmung(1.6, 16, 0.035) == pytest.approx(0.193, abs=0.002)


def test_daemmstaerke_umkehrung():
    d = daemmstaerke_fuer_ziel(1.4, 0.20, 0.035)
    assert u_mit_daemmung(1.4, d, 0.035) == pytest.approx(0.20)


def test_ausnutzungsgrad_grenzen():
    assert ausnutzungsgrad(0.0, 4) == 1.0
    assert ausnutzungsgrad(1.0, 4) == pytest.approx(0.8)
    assert 0 < ausnutzungsgrad(2.0, 4) < 0.5


def test_kalibrierung_monoton():
    kal = Kalibrierung(0.5, 300.0, 40.0)
    werte = [q * kal.faktor(q) for q in range(10, 301, 10)]
    assert all(b >= a for a, b in zip(werte, werte[1:]))
    assert kal.faktor(300.0) == pytest.approx(0.5)
    assert kal.faktor(40.0) == pytest.approx(1.0)


def test_pv_quote_plausibel():
    ohne = pv_eigenverbrauchsquote(4000, 4000, 0)
    mit = pv_eigenverbrauchsquote(4000, 4000, 4)
    assert 0.25 < ohne < 0.32
    assert 0.5 < mit < 0.65
    assert pv_eigenverbrauchsquote(8000, 4000, 0) < ohne


# ------------------------------------------------------------------ Gesamtrechnung
def test_kalibrierung_trifft_verbrauch():
    fp, _ = rechne_dict(minimal())
    assert fp.ist.endenergie_waerme == pytest.approx(24000, rel=1e-6)


@pytest.mark.parametrize("typ", ["fassade", "oberste_geschossdecke", "kellerdecke", "fenster"])
def test_daemmung_spart(typ):
    fp, _ = rechne_dict(minimal(**{typ: {}}))
    s = fp.schritte[0]
    assert s.endenergie_einsparung > 0
    assert s.ersparnis_jahr1 > 0
    assert s.foerderung.satz == pytest.approx(0.20)       # 15 % + 5 % iSFP


def test_einsparungen_im_erwarteten_bereich():
    """Grobe Übereinstimmung mit den dsb-Richtwerten (Fassade 25–30 %, Keller 5–10 %)."""
    fp, _ = rechne_dict(minimal(fassade={}))
    anteil = fp.schritte[0].endenergie_einsparung / fp.ist.endenergie_waerme
    assert 0.2 < anteil < 0.4
    fp, _ = rechne_dict(minimal(kellerdecke={}))
    anteil = fp.schritte[0].endenergie_einsparung / fp.ist.endenergie_waerme
    assert 0.03 < anteil < 0.12


def test_foerderung_zu_duenne_daemmung():
    fp, _ = rechne_dict(minimal(fassade={"daemmstaerke_cm": 8}))
    assert fp.schritte[0].foerderung.betrag == 0


def test_heizungsfoerderung_boni():
    d = minimal(waermepumpe={})
    fp, _ = rechne_dict(d)
    assert fp.schritte[0].foerderung.satz == pytest.approx(0.55)  # 30 + 20 + 5
    d["haus"]["zu_versteuerndes_einkommen"] = 35000
    fp, _ = rechne_dict(d)
    assert fp.schritte[0].foerderung.satz == pytest.approx(0.70)  # gedeckelt
    assert fp.schritte[0].foerderung.betrag == pytest.approx(21000)


def test_huelle_foerderdeckel_pro_jahr():
    d = minimal(fassade={"kosten": 50000}, fenster={"kosten": 30000})
    for m in d["massnahme"]:
        m["jahr"] = 2027
    fp, _ = rechne_dict(d)
    gefoerdert = sum(s.foerderung.foerderfaehige_kosten for s in fp.schritte)
    assert gefoerdert == pytest.approx(60000)
    for m, j in zip(d["massnahme"], (2027, 2028)):
        m["jahr"] = j
    fp, _ = rechne_dict(d)
    assert sum(s.foerderung.foerderfaehige_kosten for s in fp.schritte) == pytest.approx(80000)


def test_waermepumpe_nach_daemmung_kleiner_und_effizienter():
    vorher, _ = rechne_dict(minimal(waermepumpe={}))
    d = minimal(fassade={}, waermepumpe={})
    nachher, _ = rechne_dict(d)
    wp_allein = vorher.schritte[0]
    wp_nach = nachher.schritte[1]
    assert wp_nach.umsetzung.wp_leistung_kw <= wp_allein.umsetzung.wp_leistung_kw
    assert wp_nach.nachher.jaz_heiz > wp_allein.nachher.jaz_heiz


def test_beheizter_keller_keine_foerderung():
    d = minimal(kellerdecke={})
    d["haus"]["keller"] = "beheizt"
    fp, _ = rechne_dict(d)
    assert fp.schritte[0].foerderung.betrag == 0


@pytest.mark.parametrize("datei", sorted(BEISPIELE.glob("*.toml")), ids=lambda p: p.stem)
def test_beispiele_laufen(datei):
    fp, md = rechne(datei)
    assert fp.schritte
    assert "# Sanierungsfahrplan" in md
    assert fp.ziel.endenergie_waerme < fp.ist.endenergie_waerme
    assert all(math.isfinite(c["kumuliert"]) for c in fp.cashflow)
