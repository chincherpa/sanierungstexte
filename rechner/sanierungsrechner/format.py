"""Deutsche Zahlformatierung."""
from __future__ import annotations


def z(x: float | None, n: int = 0) -> str:
    if x is None:
        return "–"
    s = f"{x:,.{n}f}"
    return s.replace(",", "X").replace(".", ",").replace("X", ".")


def eur(x: float | None) -> str:
    return "–" if x is None else f"{z(x)} €"


def pct(x: float, n: int = 0) -> str:
    return f"{z(x * 100, n)} %"
