# Sanierungsfahrplan: EFH 1995, Technik-Modernisierung (Beispiel)

> Automatisch erzeugt mit dem Sanierungsrechner (vereinfachtes Heizperiodenverfahren). Ergebnisse sind Orientierungswerte und ersetzen keinen iSFP eines Energieeffizienz-Experten, keine Bilanz nach DIN V 18599 und keine raumweise Heizlast nach DIN EN 12831.

## Auf einen Blick

| | Heute | Nach dem Fahrplan |
|---|---|---|
| Effizienzklasse | 🟨 C | 🟩 A+ |
| Endenergie Wärme | 17.000 kWh/a | 4.783 kWh/a (−72 %) |
| Heizlast | 7,6 kW | 7,6 kW |
| CO₂ | 6,5 t/a | 2,3 t/a (−65 %) |
| Energie- und Betriebskosten (heutige Preise) | 4.725 €/a | 2.051 €/a |

| Investition gesamt | Förderung | Eigenanteil (inkl. iSFP) | Kumuliert im Plus ab |
|---|---|---|---|
| 54.500 € | 16.680 € | **37.820 €** | 2037 |

## 1. Gebäude und Annahmen

- Baujahr 1995, Wohnfläche 160 m², 4 Personen, 1 Wohneinheit(en), selbstgenutzt
- Keller: unbeheizt, Dach: ausgebaut
- Heizung heute: gas (brennwert), Baujahr 2012
- Heute erforderliche Vorlauftemperatur am kältesten Tag: 55 °C
- Klima: 70 kKh/a Heizgradstunden, Normaußentemperatur -12 °C
- Preise: Gas 11,0 ct, Strom 35,0 ct, WP-Strom 26,0 ct, Einspeisung 7,86 ct/kWh; Teuerung Gas 4 %/a, Strom 2 %/a
- **Kalibrierung:** Der berechnete Bedarf wurde mit dem Faktor 0,72 an den gemessenen Verbrauch von 17.000 kWh/a angepasst (Prebound-Effekt). Mit sinkendem Bedarf läuft der Faktor gegen 1 (Verbrauch ∝ Bedarf^0,67; ab 40 kWh/(m²a) Rohbedarf keine Korrektur mehr).

## 2. Ist-Zustand

### Wärmeverluste nach Bauteilen

| Bauteil | Fläche | U-Wert | Fx | H [W/K] | Verlust [kWh/a] | Anteil |
|---|---|---|---|---|---|---|
| Außenwand | 189 m² | 0,40 | 1,0 | 76 | 3.810 | 23 % |
| Dach (Dachfläche) | 131 m² | 0,30 | 1,0 | 39 | 1.981 | 12 % |
| Kellerdecke / Boden | 100 m² | 0,40 | 0,6 | 24 | 1.210 | 7 % |
| Fenster und Außentüren | 32 m² | 1,60 | 1,0 | 51 | 2.580 | 15 % |
| Wärmebrücken (Zuschlag 0,10) | | | | 45 | 2.278 | 14 % |
| Lüftung (n = 0,70 1/h) | | | | 95 | 4.798 | 29 % |
| **Summe Verluste** | | | | **330** | **16.656** | 100 % |
| abzgl. nutzbare Gewinne (η = 1,00) | | | | | −4.356 | |

### Kennwerte heute

| Kennwert | Wert |
|---|---|
| Heizwärmebedarf | 12.300 kWh/a |
| Warmwasser (Nutzwärme) | 3.000 kWh/a |
| Endenergie Erdgas | 17.000 kWh/a |
| Endenergie-Kennwert | 89 kWh/(m²·a) |
| Effizienzklasse (Endenergie, Näherung) | 🟨 **C** |
| Heizlast (Näherung) | 7,6 kW |
| Erforderliche Vorlauftemperatur | 55 °C |
| Haushaltsstrom aus dem Netz | 6.500 kWh/a |
| CO₂ (Wärme + Haushaltsstrom) | 6,5 t/a |
| Energie- und Betriebskosten | **4.725 € /a** |

## 3. Einzelbewertung der Maßnahmen

Jede Maßnahme allein auf den heutigen Zustand angewendet. Grundlage für die Priorisierung.

| Maßnahme | Investition | Förderung | Eigenanteil | Einsparung €/a | CO₂ t/a | ct je eingesparte kWh | Amortisation (dyn.) |
|---|---|---|---|---|---|---|---|
| Hydraulischer Abgleich | 1.200 € | 180 € | 1.020 € | 89 € | 0,2 | 8,4 | 11 J. |
| Photovoltaik | 21.800 € | 0 € | 21.800 € | 1.885 € | 1,9 | – | 12 J. |
| Wärmepumpe | 32.500 € | 16.500 € | 16.000 € | 807 € | 2,3 | – | 8 J. |

> Zum Vergleich: Eine Kilowattstunde Gas kostet heute 11,0 ct. Liegen die Kosten der eingesparten kWh darunter, ist die Maßnahme schon heute wirtschaftlich.

## 4. Fahrplan

Reihenfolge: **wie vorgegeben**, ohne iSFP

| Nr | Jahr | Maßnahme | Investition | Förderung | Eigenanteil | Ersparnis/a | Endenergie danach | Klasse |
|---|---|---|---|---|---|---|---|---|
| 1 | 2027 | Hydraulischer Abgleich | 1.200 € | 180 € | 1.020 € | 89 € | 16.190 kWh | 🟨 C |
| 2 | 2027 | Photovoltaik | 21.800 € | 0 € | 21.800 € | 1.885 € | 16.190 kWh | 🟨 C |
| 3 | 2029 | Wärmepumpe | 31.500 € | 16.500 € | 15.000 € | 700 € | 4.783 kWh | 🟩 A+ |

### Entwicklung der Kennwerte

| Zustand | Heizwärme kWh/a | Endenergie kWh/a | kWh/(m²a) | Klasse | Heizlast kW | Vorlauf °C | CO₂ t/a | Kosten €/a |
|---|---|---|---|---|---|---|---|---|
| Heute | 12.300 | 17.000 | 89 | C | 7,6 | 55 | 6,5 | 4.725 |
| nach 1: Hydraulischer Abgleich | 12.300 | 16.190 | 84 | C | 7,6 | 52 | 6,4 | 4.636 |
| nach 2: Photovoltaik | 12.300 | 16.190 | 84 | C | 7,6 | 52 | 4,5 | 2.751 |
| nach 3: Wärmepumpe | 12.300 | 4.783 | 25 | A+ | 7,6 | 48 | 2,3 | 2.051 |

## 5. Maßnahmen im Detail

### Schritt 1 (2027): Hydraulischer Abgleich

- Hydraulischer Abgleich (Verfahren B) inkl. Heizlastberechnung, voreinstellbare Ventile
- Vorlauf −3 K, Nutzungsgrad +5 % (fossil)

| Kosten & Förderung | |
|---|---|
| Investition | 1.200 € |
| Förderung (BAFA BEG EM (Heizungsoptimierung)) | 180 € (15 % auf 1.200 €) |
| Eigenanteil | **1.020 €** |
| Alternative: Steuerbonus § 35c (statt Zuschuss) | 240 € über 3 Jahre |

| Wirkung | vorher | nachher | Differenz |
|---|---|---|---|
| Endenergie Wärme | 17.000 kWh | 16.190 kWh | −810 kWh |
| Heizlast | 7,6 kW | 7,6 kW | |
| Vorlauftemperatur | 55 °C | 52 °C | |
| Effizienzklasse | C | C | |
| CO₂ | 6,5 t | 6,4 t | −0,2 t |
| Kosten pro Jahr | 4.725 € | 4.636 € | **−89 €** |

Amortisation: statisch **11,5 J.**, dynamisch (mit Preissteigerung und Zins) **11 J.**, Lebensdauer ca. 15 Jahre.
Kosten der eingesparten Kilowattstunde: **8,4 ct/kWh** (über die Lebensdauer, nach Förderung).

Förderung: BAFA-Zuschuss 15 %.

### Schritt 2 (2027): Photovoltaik

- 11,0 kWp, Ausrichtung suedwest (≈ 9.928 kWh/a)
- Batteriespeicher 10,0 kWh
- 0 % Umsatzsteuer (bis 30 kWp), Einspeisevergütung 20 Jahre

| Kosten & Förderung | |
|---|---|
| Investition | 21.800 € |
| Förderung (keine Zuschussförderung) | 0 € (0 % auf 0 €) |
| Eigenanteil | **21.800 €** |

| Wirkung | vorher | nachher | Differenz |
|---|---|---|---|
| Endenergie Wärme | 16.190 kWh | 16.190 kWh | −0 kWh |
| Heizlast | 7,6 kW | 7,6 kW | |
| Vorlauftemperatur | 52 °C | 52 °C | |
| Effizienzklasse | C | C | |
| CO₂ | 6,4 t | 4,5 t | −1,9 t |
| Kosten pro Jahr | 4.636 € | 2.751 € | **−1.885 €** |

Amortisation: statisch **11,6 J.**, dynamisch (mit Preissteigerung und Zins) **12 J.**, Lebensdauer ca. 25 Jahre.

Förderung: 0 % USt, EEG-Vergütung, ggf. regionale Programme / KfW 270.

> **Hinweise**
> - Anmeldung beim Netzbetreiber und im Marktstammdatenregister.
> - Dach ist noch nicht saniert: Zustand der Eindeckung prüfen – spätere Demontage der PV kostet 1.500–3.000 €.

### Schritt 3 (2029): Wärmepumpe

- Luft-Wasser-Wärmepumpe 9 kW (Heizlast 7,6 kW + Warmwasser)
- Kältemittel natürlich (z. B. R290)
- Gerät inkl. Montage 29.000 €; Zählerschrank 2.500 €

| Kosten & Förderung | |
|---|---|
| Investition | 31.500 € |
| Förderung (KfW 458 Heizungsförderung) | 16.500 € (55 % auf 30.000 €) |
| Eigenanteil | **15.000 €** |
| davon Ohnehin-Kosten (Instandhaltung) | 9.000 € |
| energetisch bedingte Mehrkosten | 6.000 € |
| Alternative: Steuerbonus § 35c (statt Zuschuss) | 6.300 € über 3 Jahre |

| Wirkung | vorher | nachher | Differenz |
|---|---|---|---|
| Endenergie Wärme | 16.190 kWh | 4.783 kWh | −11.408 kWh |
| Heizlast | 7,6 kW | 7,6 kW | |
| Vorlauftemperatur | 52 °C | 48 °C | |
| Effizienzklasse | C | A+ | |
| CO₂ | 4,5 t | 2,3 t | −2,2 t |
| Kosten pro Jahr | 2.751 € | 2.051 € | **−700 €** |

Amortisation: statisch **8,6 J.**, dynamisch (mit Preissteigerung und Zins) **7 J.**, Lebensdauer ca. 18 Jahre.

Förderung: Grundförderung 30 %; Klimageschwindigkeitsbonus 20 % (Austausch fossiler Heizung); Effizienzbonus 5 %; förderfähige Kosten auf 30.000 € begrenzt.

> **Hinweise**
> - Raumweise Heizlastberechnung nach DIN EN 12831 durch Fachplaner vor Bestellung.
> - Aufstellort Außengerät: Schall (TA Lärm, nachts 35–40 dB(A) beim Nachbarn) prüfen.

## 6. Wirtschaftlichkeit über die Zeit

Vergleich mit „Nichts tun“ (Energiepreise mit Teuerung; Maßnahmen wirken ab dem Folgejahr; Ohnehin-Kosten fallen im Referenzfall ebenfalls an).

| Jahr | Kosten ohne Sanierung | Kosten mit Fahrplan | Eigenanteil | Saldo kumuliert | CO₂ t/a |
|---|---|---|---|---|---|
| 2027 | 4.725 € | 4.725 € | 22.820 € | -22.820 € | 6,5 |
| 2028 | 4.858 € | 2.845 € |  | -20.808 € | 4,5 |
| 2029 | 4.994 € | 2.944 € | 15.000 € | -24.757 € | 4,5 |
| 2031 | 5.281 € | 2.211 € |  | -18.722 € | 2,3 |
| 2036 | 6.085 € | 2.431 € |  | -1.662 € | 2,3 |
| 2041 | 7.032 € | 2.673 € |  | 18.669 € | 2,3 |
| 2046 | 8.147 € | 2.941 € |  | 42.941 € | 2,3 |
| 2051 | 9.466 € | 3.604 € |  | 70.131 € | 2,3 |

Über 25 Jahre: Energiekosten ohne Sanierung 170.001 €, mit Fahrplan 71.050 €, Differenz **98.951 €** bei 37.820 € Eigenanteil. CO₂-Einsparung insgesamt ca. 98 t.

## Methodik

- Transmission: Σ U·A·Fx + Wärmebrückenzuschlag; Lüftung: 0,34·n·V; Verluste × Heizgradstunden.
- Gewinne: interne Gewinne + solare Gewinne der Fenster, Ausnutzungsgrad nach DIN EN ISO 13790.
- Heizlast: (H_T + H_V) × (θi − θe); Vorlauf über Heizkörpergleichung (Exponent 1,3).
- Wärmepumpe: JAZ als Funktion der Auslegungs-Vorlauftemperatur (empirische Näherung).
- PV: Eigenverbrauchsquote nach empirischer Näherung abhängig von Ertrag/Last und Speichergröße.
- Förderung: BEG EM (Hülle, Heizungsoptimierung), KfW 458 (Heizung) mit Parametern aus `parameter.py`.
- Alle Parameter lassen sich in der Eingabedatei überschreiben. Förderbedingungen vor Antrag prüfen!
