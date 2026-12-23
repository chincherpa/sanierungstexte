"""Kommandozeile: python -m sanierungsrechner haus.toml [-o bericht.md] [--auto] [--json daten.json]"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

from . import rechne


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(prog="sanierungsrechner",
                                 description="Erstellt einen Sanierungsfahrplan aus einer TOML-Hausbeschreibung.")
    ap.add_argument("eingabe", type=Path, help="Hausbeschreibung (.toml)")
    ap.add_argument("-o", "--ausgabe", type=Path, help="Markdown-Datei (Standard: stdout)")
    ap.add_argument("--auto", action="store_true", help="Reihenfolge automatisch optimieren")
    ap.add_argument("--manuell", action="store_true", help="Reihenfolge wie in der Datei")
    ap.add_argument("--json", type=Path, help="Kennzahlen zusätzlich als JSON speichern")
    args = ap.parse_args(argv)

    reihenfolge = "auto" if args.auto else "manuell" if args.manuell else None
    fp, md = rechne(args.eingabe, reihenfolge)
    if args.ausgabe:
        args.ausgabe.parent.mkdir(parents=True, exist_ok=True)
        args.ausgabe.write_text(md, encoding="utf-8")
        print(f"Bericht geschrieben: {args.ausgabe}")
    else:
        sys.stdout.write(md)
    if args.json:
        daten = {
            "haus": fp.haus.name,
            "kalibrierung": fp.kalibrierung.k,
            "ist": _kurz(fp.ist),
            "schritte": [{"nr": s.nr, "jahr": s.jahr, "massnahme": s.massnahme.titel,
                          "investition": s.umsetzung.kosten, "foerderung": s.foerderung.betrag,
                          "eigenanteil": s.eigenanteil, "ersparnis_jahr1": s.ersparnis_jahr1,
                          "amortisation_dynamisch": s.amort_dynamisch, "nachher": _kurz(s.nachher)}
                         for s in fp.schritte],
            "cashflow": fp.cashflow,
        }
        args.json.write_text(json.dumps(daten, ensure_ascii=False, indent=2), encoding="utf-8")
    return 0


def _kurz(b) -> dict:
    return {"heizwaerme_kwh": round(b.q_heiz), "endenergie_kwh": round(b.endenergie_waerme),
            "kennwert": round(b.kennwert, 1), "klasse": b.klasse, "heizlast_kw": round(b.heizlast_kw, 1),
            "vorlauf": round(b.vorlauf), "co2_t": round(b.co2_t, 2), "kosten_eur": round(b.kosten_jahr1)}


if __name__ == "__main__":
    raise SystemExit(main())
