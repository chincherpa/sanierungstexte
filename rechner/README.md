# Sanierungsrechner

Erstellt aus einer Hausbeschreibung (TOML) einen **individuellen Sanierungsfahrplan** als Markdown:
Ist-Analyse, Einzelbewertung der Maßnahmen, Reihenfolge, Förderung, Wirtschaftlichkeit und CO₂.

Gedacht als **Werkzeug zur Vorbereitung und Variantenrechnung** für individuelle Sanierungsfahrpläne.
Er ersetzt keinen iSFP eines Energieeffizienz-Experten, keine Bilanz nach DIN V 18599 und keine
raumweise Heizlast nach DIN EN 12831.

## Schnellstart

Benötigt nur Python ≥ 3.11 (keine externen Pakete).

```bash
cd rechner
python -m sanierungsrechner beispiele/efh_1956.toml -o berichte/efh_1956.md
python -m sanierungsrechner beispiele/efh_1956.toml --manuell     # Reihenfolge wie in der Datei
python -m sanierungsrechner beispiele/efh_1956.toml --auto --json berichte/efh_1956.json
python -m pytest -q tests                                         # Tests
```

Aus Python:

```python
from sanierungsrechner import rechne, rechne_dict
fahrplan, markdown = rechne("beispiele/efh_1956.toml")
print(fahrplan.ziel.klasse, fahrplan.ziel.kosten_jahr1)
```

## Beispiele

| Datei | Haus | Bericht |
|---|---|---|
| [`efh_1956.toml`](beispiele/efh_1956.toml) | unsaniertes EFH 1956, Gas, Komplettsanierung, Budget 30.000 €/Jahr | [Bericht](berichte/efh_1956.md) |
| [`reihenhaus_1978_oel.toml`](beispiele/reihenhaus_1978_oel.toml) | Reihenmittelhaus 1978, alte Ölheizung, Einkommensbonus, Budget 15.000 €/Jahr | [Bericht](berichte/reihenhaus_1978_oel.md) |
| [`efh_1995_teilsaniert.toml`](beispiele/efh_1995_teilsaniert.toml) | EFH 1995, nur Technik: Abgleich, PV + Speicher, Wärmepumpe | [Bericht](berichte/efh_1995_teilsaniert.md) |

## Eingabeformat

```toml
[haus]
name = "Musterhaus"
baujahr = 1956                  # bestimmt typische U-Werte, wenn [u_werte] fehlt
wohnflaeche = 140
geschosse = 2                   # für Flächenschätzung
haustyp = "freistehend"         # freistehend | doppelhaus | reihenendhaus | reihenmittelhaus
dachtyp = "unbeheizter_dachboden"  # unbeheizter_dachboden | ausgebaut | flachdach
keller = "unbeheizt"            # unbeheizt | beheizt | keiner
personen = 3
wohneinheiten = 1
selbstnutzer = true
zu_versteuerndes_einkommen = 62000   # für den Einkommensbonus der Heizungsförderung
strom_haushalt_kwh = 3500
e_auto_kwh = 0
vorlauf_ist = 70                # heute nötige Vorlauftemperatur am kältesten Tag (Selbsttest!)
fussbodenheizung = false

[verbrauch]
endenergie_kwh = 24000          # gemessener Verbrauch Heizung + WW → Kalibrierung (sehr empfohlen)

[flaechen]                      # optional, sonst Schätzung aus Wohnfläche/Geschossen
aussenwand = 180                # netto, ohne Fenster
oberste_geschossdecke = 88      # oder: dach = …  (bei ausgebautem Dach / Flachdach)
kellerdecke = 88
fenster = 28

[u_werte]                       # optional, sonst Typologie nach Baujahr
aussenwand = 1.4

[heizung]
traeger = "gas"                 # gas | oel | waermepumpe
art = "niedertemperatur"        # brennwert | niedertemperatur | konstanttemperatur | luft | sole
baujahr = 1998
hydraulischer_abgleich = false

[lueftung]
luftwechsel = 0.7               # 1/h

[bestand]                       # optional
bereits_saniert = []            # z. B. ["fenster"] für Reihenfolge-Hinweise
waermebruecken = 0.10

[fahrplan]
startjahr = 2027
isfp = true                     # iSFP-Bonus +5 %, doppelte förderfähige Kosten Hülle
reihenfolge = "auto"            # auto | manuell
budget_pro_jahr = 30000         # optional: max. Eigenanteil je Jahr (nur bei auto)
betrachtungszeitraum = 25

[[massnahme]]
typ = "fassade"                 # fassade | dach | oberste_geschossdecke | kellerdecke | fenster
                                # | hydraulischer_abgleich | waermepumpe | pv
jahr = 2028                     # bei reihenfolge = "manuell"
system = "wdvs"                 # wdvs | vhf | kern | innen
daemmstaerke_cm = 16
lambda = 0.035
# kosten = 35000                # Angebotspreis statt Kostenkennwert
# ohnehin_kosten = 12000        # Instandhaltung, die ohnehin anfiele (Putz, neuer Kessel …)
```

**Optionen je Maßnahme**

| Typ | Optionen (alle optional) |
|---|---|
| `fassade` | `system` (wdvs/vhf/kern/innen), `daemmstaerke_cm`, `lambda`, `u_neu`, `kosten`, `ohnehin_kosten` |
| `dach` | `variante` (zwischensparren/aufsparren/flachdach), `daemmstaerke_cm`, `lambda`, `u_neu`, `kosten` |
| `oberste_geschossdecke`, `kellerdecke` | `daemmstaerke_cm`, `lambda`, `u_neu`, `kosten` |
| `fenster` | `uw`, `g`, `kosten` |
| `hydraulischer_abgleich` | `kosten` |
| `waermepumpe` | `quelle` (luft/sole/wasser), `kaeltemittel_natuerlich`, `heizkoerper_faktor`, `heizkoerper_anzahl`, `leistung_kw`, `zaehlerschrank`, `kosten`, `ohnehin_kosten`, `dringend` |
| `pv` | `kwp`, `ausrichtung` (sued/suedost/suedwest/ost_west/ost/west/nord), `speicher_kwh`, `kosten` |

**Parameter überschreiben**: Jeder Wert aus [`parameter.py`](sanierungsrechner/parameter.py) lässt sich
in der Eingabedatei ändern, z. B.:

```toml
[parameter.preise]
gas_ct = 12.5
[parameter.foerderung]
heizung_max_satz = 0.80     # dsb nennt 2026 „bis zu 80 %“
[parameter.klima]
heizgradstunden_kkh = 78    # kälterer Standort
norm_aussentemperatur = -14
```

## Was berechnet wird

| Baustein | Methode |
|---|---|
| Transmission | Σ U·A·Fx + Wärmebrückenzuschlag (0,10 → 0,05 W/m²K nach Fassadendämmung) |
| Lüftung | H_V = 0,34 · n · V (n sinkt nach Fenstertausch/Dachdämmung) |
| Heizwärmebedarf | (H_T + H_V) · Heizgradstunden − η · (interne + solare Gewinne), η nach DIN EN ISO 13790 |
| Kalibrierung | Verbrauch ∝ Bedarf^β: im Ist-Zustand auf den gemessenen Verbrauch, ab 40 kWh/(m²a) Rohbedarf ohne Korrektur (Prebound-Effekt) |
| Heizlast | (H_T + H_V) · (θi − θe), kalibriert |
| Vorlauftemperatur | Heizkörpergleichung (Exponent 1,3) aus heutigem Vorlauf, Heizlastverhältnis und Heizflächenfaktor |
| Wärmepumpe | JAZ ≈ 6,6 − 0,065 · Vorlauf (Luft), + 0,9 Sole, + 1,2 Wasser; Größe aus Heizlast + WW-Zuschlag |
| PV | Ertrag = kWp · 950 · Ausrichtungsfaktor; Eigenverbrauch empirisch nach Ertrag/Last und Speichergröße |
| Förderung | BEG EM Hülle (15 % + 5 % iSFP, Deckel 30.000/60.000 € je WE und Jahr), KfW 458 (30/20/30/5 %, max. 70 %), § 35c als Vergleich |
| Wirtschaftlichkeit | Kosten Jahr 1, statische und dynamische Amortisation (Teuerung, Zins), Ohnehin-Kosten, 25-Jahres-Cashflow gegen „Nichts tun“ |
| Reihenfolge `auto` | Abgleich → (Wärmepumpe, wenn Heizung ≥ 25 J.) → Hülle nach Kosten je eingesparter kWh, Fenster vor Fassade, PV mit Dach → Wärmepumpe → PV; Jahre nach Budget |

## Grenzen

- Ein-Zonen-Modell ohne Monatsbilanz; Ausrichtung und Verschattung der Fenster nur pauschal.
- Wärmebrücken pauschal; keine Feuchte- oder Schimmelberechnung.
- JAZ- und PV-Eigenverbrauchsmodelle sind empirische Näherungen.
- Förderlogik vereinfacht (keine Ergänzungskredite, keine Fachplanung/Baubegleitung, keine Länderprogramme).
- Kosten sind Kennwerte. Für den echten Fahrplan Angebotspreise eintragen.

## Workflow für einen individuellen Sanierungsfahrplan

1. **Aufnahme:** Baujahr, Flächen (Pläne/Aufmaß), Bauteilaufbauten → U-Werte, Heizung, Verbräuche der letzten 3 Jahre, Vorlauf-Selbsttest.
2. **Eingabedatei** anlegen (Vorlage: `beispiele/efh_1956.toml`).
3. **Einzelbewertung** lesen: Welche Maßnahmen sind günstig je eingesparter kWh?
4. **Varianten** rechnen: `--auto` gegen `--manuell`, mit/ohne iSFP, unterschiedliche Budgets, Dämmstärken, WP-Quellen.
5. **Angebote einholen**, Kosten in die Datei übernehmen, erneut rechnen.
6. **Bericht** als Gesprächsgrundlage mit Eigentümer und Energieeffizienz-Experten nutzen.
