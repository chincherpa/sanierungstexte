"""Sanierungsrechner: individuelle Sanierungsfahrpläne für Wohngebäude.

Beispiel::

    from sanierungsrechner import rechne
    fahrplan, markdown = rechne("beispiele/efh_1956.toml")
"""
from __future__ import annotations

from pathlib import Path

from .bericht import erzeuge
from .eingabe import aus_dict, laden
from .fahrplan import Fahrplan, erstelle

__all__ = ["rechne", "rechne_dict", "Fahrplan"]


def rechne(pfad: str | Path, reihenfolge: str | None = None) -> tuple[Fahrplan, str]:
    haus, zustand, massnahmen, par, e = laden(pfad)
    if reihenfolge:
        e.reihenfolge = reihenfolge
    fp = erstelle(haus, zustand, massnahmen, par, e)
    return fp, erzeuge(fp)


def rechne_dict(daten: dict) -> tuple[Fahrplan, str]:
    haus, zustand, massnahmen, par, e = aus_dict(daten)
    fp = erstelle(haus, zustand, massnahmen, par, e)
    return fp, erzeuge(fp)
