"""Förderberechnung (BEG Einzelmaßnahmen, KfW-Heizungsförderung, § 35c EStG).

Vereinfachte Abbildung der Förderlogik – Sätze und Grenzen stehen in den
Parametern (``par['foerderung']``) und müssen aktuell gehalten werden.
"""
from __future__ import annotations

from collections import defaultdict
from dataclasses import dataclass, field

from .format import eur, pct
from .massnahmen import Umsetzung
from .modell import Haus, Zustand


@dataclass
class Foerderergebnis:
    betrag: float
    satz: float
    foerderfaehige_kosten: float
    programm: str
    erlaeuterung: list[str] = field(default_factory=list)
    steuerbonus_35c: float = 0.0


@dataclass
class FoerderTopf:
    """Merkt sich die je Kalenderjahr ausgeschöpften förderfähigen Kosten der Hülle."""
    huelle: dict[int, float] = field(default_factory=lambda: defaultdict(float))


def heizungsfoerdersatz(haus: Haus, alt: Zustand, u: Umsetzung, par: dict) -> tuple[float, list[str]]:
    f = par["foerderung"]
    satz = f["heizung_grund"]
    text = [f"Grundförderung {pct(f['heizung_grund'])}"]
    if haus.selbstnutzer and alt.heizung.ist_fossil:
        satz += f["heizung_klimabonus"]
        text.append(f"Klimageschwindigkeitsbonus {pct(f['heizung_klimabonus'])} (Austausch fossiler Heizung)")
    zve = haus.zu_versteuerndes_einkommen
    if haus.selbstnutzer and zve is not None and zve <= f["heizung_einkommensgrenze"]:
        satz += f["heizung_einkommensbonus"]
        text.append(f"Einkommensbonus {pct(f['heizung_einkommensbonus'])} "
                    f"(zvE ≤ {eur(f['heizung_einkommensgrenze'])})")
    neu = u.zustand.heizung
    if neu.kaeltemittel_natuerlich or neu.art in ("sole", "wasser"):
        satz += f["heizung_effizienzbonus"]
        text.append(f"Effizienzbonus {pct(f['heizung_effizienzbonus'])}")
    if satz > f["heizung_max_satz"]:
        text.append(f"gedeckelt auf {pct(f['heizung_max_satz'])}")
        satz = f["heizung_max_satz"]
    return satz, text


def berechne(u: Umsetzung, haus: Haus, alt: Zustand, jahr: int, isfp_gueltig: bool,
             topf: FoerderTopf, par: dict) -> Foerderergebnis:
    f = par["foerderung"]
    kat = u.massnahme.kategorie
    steuer = 0.0
    if haus.selbstnutzer and kat in ("huelle", "optimierung", "heizung"):
        steuer = u.kosten * f["steuerbonus_35c"]

    if kat in ("huelle", "optimierung"):
        if not u.foerderfaehig:
            return Foerderergebnis(0.0, 0.0, 0.0, "–", ["technische Mindestanforderung nicht erfüllt"], steuer)
        if u.kosten < f["bagatellgrenze"]:
            return Foerderergebnis(0.0, 0.0, 0.0, "–", ["unter Bagatellgrenze"], steuer)
        grenze = (f["huelle_max_kosten_isfp"] if isfp_gueltig else f["huelle_max_kosten"]) * haus.wohneinheiten
        frei = max(0.0, grenze - topf.huelle[jahr])
        ff = min(u.kosten, frei)
        topf.huelle[jahr] += ff
        satz = f["huelle_grund"] + (f["isfp_bonus"] if isfp_gueltig else 0.0)
        text = [f"BAFA-Zuschuss {pct(f['huelle_grund'])}"]
        if isfp_gueltig:
            text.append(f"+ iSFP-Bonus {pct(f['isfp_bonus'])}")
        if ff < u.kosten:
            text.append(f"Höchstgrenze förderfähiger Kosten im Jahr {jahr} erreicht "
                        f"({eur(grenze)}) – Teil der Kosten nicht gefördert; ggf. auf mehrere Jahre verteilen")
        programm = "BAFA BEG EM (Heizungsoptimierung)" if kat == "optimierung" else "BAFA BEG EM (Gebäudehülle)"
        return Foerderergebnis(ff * satz, satz, ff, programm, text, steuer)

    if kat == "heizung":
        satz, text = heizungsfoerdersatz(haus, alt, u, par)
        grenzen = f["heizung_max_kosten"]
        grenze = sum(grenzen[min(i, len(grenzen) - 1)] for i in range(haus.wohneinheiten))
        ff = min(u.kosten, grenze)
        if ff < u.kosten:
            text.append(f"förderfähige Kosten auf {eur(grenze)} begrenzt")
        return Foerderergebnis(ff * satz, satz, ff, "KfW 458 Heizungsförderung", text, steuer)

    return Foerderergebnis(0.0, 0.0, 0.0, "keine Zuschussförderung",
                           ["0 % USt, EEG-Vergütung, ggf. regionale Programme / KfW 270"], 0.0)
