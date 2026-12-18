"""Erzeugt einen Sanierungsfahrplan als Markdown."""
from __future__ import annotations

from .fahrplan import Fahrplan, Schritt
from .format import eur, pct, z
from .modell import BAUTEIL_NAMEN, Bilanz

KLASSEN_FARBE = {"A+": "🟩", "A": "🟩", "B": "🟩", "C": "🟨", "D": "🟨", "E": "🟧",
                 "F": "🟧", "G": "🟥", "H": "🟥"}


def jahre(x: float | int | None) -> str:
    if x is None:
        return "> 40 J."
    if isinstance(x, int):
        return f"{x} J."
    return f"{z(x, 1)} J."


def _kennzahlen(b: Bilanz) -> list[str]:
    zeilen = ["| Kennwert | Wert |", "|---|---|",
              f"| Heizwärmebedarf | {z(b.q_heiz)} kWh/a |",
              f"| Warmwasser (Nutzwärme) | {z(b.q_ww)} kWh/a |"]
    for traeger, kwh in b.endenergie.items():
        name = {"gas": "Erdgas", "oel": "Heizöl", "strom_wp": "Strom Wärmepumpe"}[traeger]
        zeilen.append(f"| Endenergie {name} | {z(kwh)} kWh/a |")
    zeilen += [f"| Endenergie-Kennwert | {z(b.kennwert)} kWh/(m²·a) |",
               f"| Effizienzklasse (Endenergie, Näherung) | {KLASSEN_FARBE[b.klasse]} **{b.klasse}** |",
               f"| Heizlast (Näherung) | {z(b.heizlast_kw, 1)} kW |",
               f"| Erforderliche Vorlauftemperatur | {z(b.vorlauf)} °C |"]
    if b.jaz_heiz:
        zeilen.append(f"| Jahresarbeitszahl Heizen / Warmwasser | {z(b.jaz_heiz, 2)} / {z(b.jaz_ww, 2)} |")
    if b.pv_ertrag:
        eigen = b.pv_eigen_haushalt + b.pv_eigen_wp
        zeilen.append(f"| PV-Ertrag / Eigenverbrauch / Einspeisung | {z(b.pv_ertrag)} / {z(eigen)} / "
                      f"{z(b.pv_einspeisung)} kWh/a |")
    zeilen += [f"| Haushaltsstrom aus dem Netz | {z(b.netzstrom_haushalt)} kWh/a |",
               f"| CO₂ (Wärme + Haushaltsstrom) | {z(b.co2_t, 1)} t/a |",
               f"| Energie- und Betriebskosten | **{eur(b.kosten_jahr1)} /a** |"]
    return zeilen


def _schritt_detail(s: Schritt) -> list[str]:
    u = s.umsetzung
    f = s.foerderung
    out = [f"### Schritt {s.nr} ({s.jahr}): {u.massnahme.titel}", ""]
    out += [f"- {t}" for t in u.technik]
    out += ["", "| Kosten & Förderung | |", "|---|---|",
            f"| Investition | {eur(u.kosten)} |",
            f"| Förderung ({f.programm}) | {eur(f.betrag)} ({pct(f.satz)} auf {eur(f.foerderfaehige_kosten)}) |",
            f"| Eigenanteil | **{eur(s.eigenanteil)}** |"]
    if u.ohnehin:
        out.append(f"| davon Ohnehin-Kosten (Instandhaltung) | {eur(u.ohnehin)} |")
        out.append(f"| energetisch bedingte Mehrkosten | {eur(s.netto_energetisch)} |")
    if f.steuerbonus_35c:
        out.append(f"| Alternative: Steuerbonus § 35c (statt Zuschuss) | {eur(f.steuerbonus_35c)} über 3 Jahre |")
    out += ["", "| Wirkung | vorher | nachher | Differenz |", "|---|---|---|---|",
            f"| Endenergie Wärme | {z(s.vorher.endenergie_waerme)} kWh | {z(s.nachher.endenergie_waerme)} kWh "
            f"| −{z(s.endenergie_einsparung)} kWh |",
            f"| Heizlast | {z(s.vorher.heizlast_kw, 1)} kW | {z(s.nachher.heizlast_kw, 1)} kW | |",
            f"| Vorlauftemperatur | {z(s.vorher.vorlauf)} °C | {z(s.nachher.vorlauf)} °C | |",
            f"| Effizienzklasse | {s.vorher.klasse} | {s.nachher.klasse} | |",
            f"| CO₂ | {z(s.vorher.co2_t, 1)} t | {z(s.nachher.co2_t, 1)} t | −{z(s.co2_einsparung, 1)} t |",
            f"| Kosten pro Jahr | {eur(s.vorher.kosten_jahr1)} | {eur(s.nachher.kosten_jahr1)} "
            f"| **−{eur(s.ersparnis_jahr1)}** |",
            "",
            f"Amortisation: statisch **{jahre(s.amort_statisch)}**, dynamisch (mit Preissteigerung und Zins) "
            f"**{jahre(s.amort_dynamisch)}**, Lebensdauer ca. {u.lebensdauer} Jahre."]
    if s.ct_pro_kwh is not None:
        out.append(f"Kosten der eingesparten Kilowattstunde: **{z(s.ct_pro_kwh, 1)} ct/kWh** "
                   f"(über die Lebensdauer, nach Förderung).")
    if f.erlaeuterung:
        out += ["", "Förderung: " + "; ".join(f.erlaeuterung) + "."]
    if s.hinweise:
        out += ["", "> **Hinweise**"] + [f"> - {h}" for h in s.hinweise]
    out.append("")
    return out


def erzeuge(fp: Fahrplan) -> str:
    h, e, ist, ziel = fp.haus, fp.einstellungen, fp.ist, fp.ziel
    o: list[str] = [f"# Sanierungsfahrplan: {h.name}", "",
                    "> Automatisch erzeugt mit dem Sanierungsrechner (vereinfachtes Heizperiodenverfahren). "
                    "Ergebnisse sind Orientierungswerte und ersetzen keinen iSFP eines "
                    "Energieeffizienz-Experten, keine Bilanz nach DIN V 18599 und keine raumweise "
                    "Heizlast nach DIN EN 12831.", ""]

    # --------------------------------------------------------- Überblick
    gesamt_invest = sum(s.umsetzung.kosten for s in fp.schritte)
    gesamt_foerd = sum(s.foerderung.betrag for s in fp.schritte)
    gesamt_eigen = sum(s.eigenanteil for s in fp.schritte) + fp.isfp_eigenanteil
    break_even = next((c["jahr"] for i, c in enumerate(fp.cashflow)
                       if c["kumuliert"] >= 0 and all(d["kumuliert"] >= 0 for d in fp.cashflow[i:])), None)
    o += ["## Auf einen Blick", "",
          "| | Heute | Nach dem Fahrplan |", "|---|---|---|",
          f"| Effizienzklasse | {KLASSEN_FARBE[ist.klasse]} {ist.klasse} | {KLASSEN_FARBE[ziel.klasse]} {ziel.klasse} |",
          f"| Endenergie Wärme | {z(ist.endenergie_waerme)} kWh/a | {z(ziel.endenergie_waerme)} kWh/a "
          f"(−{pct(1 - ziel.endenergie_waerme / ist.endenergie_waerme)}) |",
          f"| Heizlast | {z(ist.heizlast_kw, 1)} kW | {z(ziel.heizlast_kw, 1)} kW |",
          f"| CO₂ | {z(ist.co2_t, 1)} t/a | {z(ziel.co2_t, 1)} t/a (−{pct(1 - ziel.co2_t / ist.co2_t)}) |",
          f"| Energie- und Betriebskosten (heutige Preise) | {eur(ist.kosten_jahr1)}/a | {eur(ziel.kosten_jahr1)}/a |",
          "", "| Investition gesamt | Förderung | Eigenanteil (inkl. iSFP) | Kumuliert im Plus ab |",
          "|---|---|---|---|",
          f"| {eur(gesamt_invest)} | {eur(gesamt_foerd)} | **{eur(gesamt_eigen)}** | "
          f"{break_even or 'nicht im Betrachtungszeitraum'} |", ""]

    # --------------------------------------------------------- Gebäude
    o += ["## 1. Gebäude und Annahmen", "",
          f"- Baujahr {h.baujahr}, Wohnfläche {z(h.wohnflaeche)} m², {h.personen} Personen, "
          f"{h.wohneinheiten} Wohneinheit(en), {'selbstgenutzt' if h.selbstnutzer else 'vermietet'}",
          f"- Keller: {h.keller}, Dach: {h.dachtyp.replace('_', ' ')}",
          f"- Heizung heute: {ist.zustand.heizung.traeger} ({ist.zustand.heizung.art})"
          + (f", Baujahr {ist.zustand.heizung.baujahr}" if ist.zustand.heizung.baujahr else ""),
          f"- Heute erforderliche Vorlauftemperatur am kältesten Tag: {z(h.vorlauf_ist)} °C",
          f"- Klima: {z(fp.par['klima']['heizgradstunden_kkh'])} kKh/a Heizgradstunden, "
          f"Normaußentemperatur {z(fp.par['klima']['norm_aussentemperatur'])} °C",
          f"- Preise: Gas {z(fp.par['preise']['gas_ct'], 1)} ct, Strom {z(fp.par['preise']['strom_ct'], 1)} ct, "
          f"WP-Strom {z(fp.par['preise']['wp_strom_ct'], 1)} ct, Einspeisung "
          f"{z(fp.par['preise']['einspeisung_ct'], 2)} ct/kWh; Teuerung Gas "
          f"{pct(fp.par['teuerung']['gas'])}/a, Strom {pct(fp.par['teuerung']['strom'])}/a",
          ]
    if fp.kalibrierung.k != 1.0:
        o.append(f"- **Kalibrierung:** Der berechnete Bedarf wurde mit dem Faktor {z(fp.kalibrierung.k, 2)} "
                 f"an den gemessenen Verbrauch von {z(h.verbrauch_ist_kwh)} kWh/a angepasst "
                 f"(Prebound-Effekt). Mit sinkendem Bedarf läuft der Faktor gegen 1 "
                 f"(Verbrauch ∝ Bedarf^{z(fp.kalibrierung.beta, 2)}; ab {z(fp.kalibrierung.grenze)} kWh/(m²a) "
                 f"Rohbedarf keine Korrektur mehr).")
    else:
        o.append("- Keine Verbrauchsdaten angegeben: Bedarf unkalibriert (Einsparungen eher überschätzt).")
    o.append("")

    # --------------------------------------------------------- Ist-Zustand
    o += ["## 2. Ist-Zustand", "", "### Wärmeverluste nach Bauteilen", "",
          "| Bauteil | Fläche | U-Wert | Fx | H [W/K] | Verlust [kWh/a] | Anteil |",
          "|---|---|---|---|---|---|---|"]
    gt = fp.par["klima"]["heizgradstunden_kkh"] * ist.kalibrierung
    h_ges = ist.h_t + ist.h_v
    for key, bt in ist.zustand.bauteile.items():
        hb = ist.h_bauteile[key]
        o.append(f"| {BAUTEIL_NAMEN[key]} | {z(bt.flaeche)} m² | {z(bt.u, 2)} | {z(bt.fx, 1)} | {z(hb)} "
                 f"| {z(hb * gt)} | {pct(hb / h_ges)} |")
    o.append(f"| Wärmebrücken (Zuschlag {z(ist.zustand.waermebruecken, 2)}) | | | | {z(ist.h_wb)} "
             f"| {z(ist.h_wb * gt)} | {pct(ist.h_wb / h_ges)} |")
    o.append(f"| Lüftung (n = {z(ist.zustand.luftwechsel, 2)} 1/h) | | | | {z(ist.h_v)} "
             f"| {z(ist.h_v * gt)} | {pct(ist.h_v / h_ges)} |")
    o.append(f"| **Summe Verluste** | | | | **{z(h_ges)}** | **{z(ist.q_verlust)}** | 100 % |")
    o.append(f"| abzgl. nutzbare Gewinne (η = {z(ist.eta, 2)}) | | | | | −{z(ist.q_gewinne * ist.eta * ist.kalibrierung)} | |")
    o += ["", "### Kennwerte heute", ""] + _kennzahlen(ist) + [""]

    # --------------------------------------------------------- Einzelbewertung
    o += ["## 3. Einzelbewertung der Maßnahmen", "",
          "Jede Maßnahme allein auf den heutigen Zustand angewendet. Grundlage für die Priorisierung.", "",
          "| Maßnahme | Investition | Förderung | Eigenanteil | Einsparung €/a | CO₂ t/a | "
          "ct je eingesparte kWh | Amortisation (dyn.) |",
          "|---|---|---|---|---|---|---|---|"]
    for s in sorted(fp.einzel, key=lambda s: (s.ct_pro_kwh is None, s.ct_pro_kwh or 0)):
        o.append(f"| {s.massnahme.titel} | {eur(s.umsetzung.kosten)} | {eur(s.foerderung.betrag)} | "
                 f"{eur(s.eigenanteil)} | {eur(s.ersparnis_jahr1)} | {z(s.co2_einsparung, 1)} | "
                 f"{z(s.ct_pro_kwh, 1) if s.ct_pro_kwh is not None else '–'} | {jahre(s.amort_dynamisch)} |")
    o += ["", f"> Zum Vergleich: Eine Kilowattstunde Gas kostet heute {z(fp.par['preise']['gas_ct'], 1)} ct. "
          "Liegen die Kosten der eingesparten kWh darunter, ist die Maßnahme schon heute wirtschaftlich.", ""]

    # --------------------------------------------------------- Fahrplan
    o += ["## 4. Fahrplan", "",
          f"Reihenfolge: **{'automatisch optimiert' if e.reihenfolge == 'auto' else 'wie vorgegeben'}**"
          + (f", Budget max. {eur(e.budget_pro_jahr)} Eigenanteil pro Jahr" if e.budget_pro_jahr else "")
          + (", mit individuellem Sanierungsfahrplan (iSFP-Bonus)" if e.isfp else ", ohne iSFP"), "",
          "| Nr | Jahr | Maßnahme | Investition | Förderung | Eigenanteil | Ersparnis/a | Endenergie danach | Klasse |",
          "|---|---|---|---|---|---|---|---|---|"]
    for s in fp.schritte:
        o.append(f"| {s.nr} | {s.jahr} | {s.massnahme.titel} | {eur(s.umsetzung.kosten)} | "
                 f"{eur(s.foerderung.betrag)} | {eur(s.eigenanteil)} | {eur(s.ersparnis_jahr1)} | "
                 f"{z(s.nachher.endenergie_waerme)} kWh | {KLASSEN_FARBE[s.nachher.klasse]} {s.nachher.klasse} |")
    if e.isfp:
        o.append(f"| – | {e.startjahr} | iSFP / Energieberatung | {eur(fp.par['foerderung']['isfp_kosten'])} | "
                 f"{eur(fp.par['foerderung']['isfp_kosten'] - fp.isfp_eigenanteil)} | {eur(fp.isfp_eigenanteil)} | | | |")
    o.append("")

    # Entwicklung
    o += ["### Entwicklung der Kennwerte", "",
          "| Zustand | Heizwärme kWh/a | Endenergie kWh/a | kWh/(m²a) | Klasse | Heizlast kW | Vorlauf °C | CO₂ t/a | Kosten €/a |",
          "|---|---|---|---|---|---|---|---|---|"]
    reihe = [("Heute", ist)] + [(f"nach {s.nr}: {s.massnahme.titel}", s.nachher) for s in fp.schritte]
    for name, b in reihe:
        o.append(f"| {name} | {z(b.q_heiz)} | {z(b.endenergie_waerme)} | {z(b.kennwert)} | {b.klasse} | "
                 f"{z(b.heizlast_kw, 1)} | {z(b.vorlauf)} | {z(b.co2_t, 1)} | {z(b.kosten_jahr1)} |")
    o.append("")

    o += ["## 5. Maßnahmen im Detail", ""]
    for s in fp.schritte:
        o += _schritt_detail(s)

    # --------------------------------------------------------- Wirtschaftlichkeit
    o += ["## 6. Wirtschaftlichkeit über die Zeit", "",
          "Vergleich mit „Nichts tun“ (Energiepreise mit Teuerung; Maßnahmen wirken ab dem Folgejahr; "
          "Ohnehin-Kosten fallen im Referenzfall ebenfalls an).", "",
          "| Jahr | Kosten ohne Sanierung | Kosten mit Fahrplan | Eigenanteil | Saldo kumuliert | CO₂ t/a |",
          "|---|---|---|---|---|---|"]
    for i, c in enumerate(fp.cashflow):
        if i < 3 or i % 5 == 4 or c["invest"] or i == len(fp.cashflow) - 1:
            o.append(f"| {c['jahr']} | {eur(c['kosten_ref'])} | {eur(c['kosten_plan'])} | "
                     f"{eur(c['invest']) if c['invest'] else ''} | {eur(c['kumuliert'])} | {z(c['co2_plan'], 1)} |")
    ref = sum(c["kosten_ref"] for c in fp.cashflow)
    plan = sum(c["kosten_plan"] for c in fp.cashflow)
    o += ["", f"Über {e.betrachtungszeitraum} Jahre: Energiekosten ohne Sanierung {eur(ref)}, mit Fahrplan "
          f"{eur(plan)}, Differenz **{eur(ref - plan)}** bei {eur(gesamt_eigen)} Eigenanteil. "
          f"CO₂-Einsparung insgesamt ca. {z(sum(ist.co2_t - c['co2_plan'] for c in fp.cashflow))} t.", ""]

    # --------------------------------------------------------- Hinweise
    alle = list(fp.hinweise)
    if alle:
        o += ["## 7. Hinweise zum Gesamtplan", ""] + [f"- {h}" for h in alle] + [""]
    o += ["## Methodik", "",
          "- Transmission: Σ U·A·Fx + Wärmebrückenzuschlag; Lüftung: 0,34·n·V; Verluste × Heizgradstunden.",
          "- Gewinne: interne Gewinne + solare Gewinne der Fenster, Ausnutzungsgrad nach DIN EN ISO 13790.",
          "- Heizlast: (H_T + H_V) × (θi − θe); Vorlauf über Heizkörpergleichung (Exponent 1,3).",
          "- Wärmepumpe: JAZ als Funktion der Auslegungs-Vorlauftemperatur (empirische Näherung).",
          "- PV: Eigenverbrauchsquote nach empirischer Näherung abhängig von Ertrag/Last und Speichergröße.",
          "- Förderung: BEG EM (Hülle, Heizungsoptimierung), KfW 458 (Heizung) mit Parametern aus `parameter.py`.",
          "- Alle Parameter lassen sich in der Eingabedatei überschreiben. Förderbedingungen vor Antrag prüfen!",
          ""]
    return "\n".join(o)
