# Sanierungsfahrplan: Reihenmittelhaus 1978 mit Ölheizung (Beispiel)

> Automatisch erzeugt mit dem Sanierungsrechner (vereinfachtes Heizperiodenverfahren). Ergebnisse sind Orientierungswerte und ersetzen keinen iSFP eines Energieeffizienz-Experten, keine Bilanz nach DIN V 18599 und keine raumweise Heizlast nach DIN EN 12831.

## Auf einen Blick

| | Heute | Nach dem Fahrplan |
|---|---|---|
| Effizienzklasse | 🟧 E | 🟩 A+ |
| Endenergie Wärme | 21.000 kWh/a | 3.838 kWh/a (−82 %) |
| Heizlast | 7,2 kW | 5,5 kW |
| CO₂ | 8,1 t/a | 2,0 t/a (−75 %) |
| Energie- und Betriebskosten (heutige Preise) | 4.050 €/a | 1.941 €/a |

| Investition gesamt | Förderung | Eigenanteil (inkl. iSFP) | Kumuliert im Plus ab |
|---|---|---|---|
| 78.570 € | 26.986 € | **52.234 €** | 2045 |

## 1. Gebäude und Annahmen

- Baujahr 1978, Wohnfläche 125 m², 4 Personen, 1 Wohneinheit(en), selbstgenutzt
- Keller: unbeheizt, Dach: ausgebaut
- Heizung heute: oel (konstanttemperatur), Baujahr 1990
- Heute erforderliche Vorlauftemperatur am kältesten Tag: 70 °C
- Klima: 70 kKh/a Heizgradstunden, Normaußentemperatur -12 °C
- Preise: Gas 11,0 ct, Strom 35,0 ct, WP-Strom 26,0 ct, Einspeisung 7,86 ct/kWh; Teuerung Gas 4 %/a, Strom 2 %/a
- **Kalibrierung:** Der berechnete Bedarf wurde mit dem Faktor 0,65 an den gemessenen Verbrauch von 21.000 kWh/a angepasst (Prebound-Effekt). Mit sinkendem Bedarf läuft der Faktor gegen 1 (Verbrauch ∝ Bedarf^0,68; ab 40 kWh/(m²a) Rohbedarf keine Korrektur mehr).

## 2. Ist-Zustand

### Wärmeverluste nach Bauteilen

| Bauteil | Fläche | U-Wert | Fx | H [W/K] | Verlust [kWh/a] | Anteil |
|---|---|---|---|---|---|---|
| Außenwand | 108 m² | 1,00 | 1,0 | 108 | 4.883 | 31 % |
| Dach (Dachfläche) | 68 m² | 0,60 | 1,0 | 41 | 1.845 | 12 % |
| Kellerdecke / Boden | 52 m² | 1,00 | 0,6 | 31 | 1.411 | 9 % |
| Fenster und Außentüren | 25 m² | 2,80 | 1,0 | 70 | 3.165 | 20 % |
| Wärmebrücken (Zuschlag 0,10) | | | | 25 | 1.144 | 7 % |
| Lüftung (n = 0,70 1/h) | | | | 74 | 3.363 | 21 % |
| **Summe Verluste** | | | | **350** | **15.811** | 100 % |
| abzgl. nutzbare Gewinne (η = 1,00) | | | | | −3.061 | |

### Kennwerte heute

| Kennwert | Wert |
|---|---|
| Heizwärmebedarf | 12.750 kWh/a |
| Warmwasser (Nutzwärme) | 3.000 kWh/a |
| Endenergie Heizöl | 21.000 kWh/a |
| Endenergie-Kennwert | 140 kWh/(m²·a) |
| Effizienzklasse (Endenergie, Näherung) | 🟧 **E** |
| Heizlast (Näherung) | 7,2 kW |
| Erforderliche Vorlauftemperatur | 70 °C |
| Haushaltsstrom aus dem Netz | 4.200 kWh/a |
| CO₂ (Wärme + Haushaltsstrom) | 8,1 t/a |
| Energie- und Betriebskosten | **4.050 € /a** |

## 3. Einzelbewertung der Maßnahmen

Jede Maßnahme allein auf den heutigen Zustand angewendet. Grundlage für die Priorisierung.

| Maßnahme | Investition | Förderung | Eigenanteil | Einsparung €/a | CO₂ t/a | ct je eingesparte kWh | Amortisation (dyn.) |
|---|---|---|---|---|---|---|---|
| Kellerdeckendämmung | 4.160 € | 832 € | 3.328 € | 105 € | 0,3 | 9,1 | 26 J. |
| Dachdämmung | 9.520 € | 1.904 € | 7.616 € | 160 € | 0,5 | 11,9 | 35 J. |
| Fenstertausch | 16.250 € | 3.250 € | 13.000 € | 230 € | 0,7 | 18,9 | 39 J. |
| Wärmepumpe | 35.740 € | 21.000 € | 14.740 € | 745 € | 4,4 | – | 15 J. |
| Photovoltaik | 12.900 € | 0 € | 12.900 € | 996 € | 1,0 | – | 14 J. |

> Zum Vergleich: Eine Kilowattstunde Gas kostet heute 11,0 ct. Liegen die Kosten der eingesparten kWh darunter, ist die Maßnahme schon heute wirtschaftlich.

## 4. Fahrplan

Reihenfolge: **automatisch optimiert**, Budget max. 15.000 € Eigenanteil pro Jahr, mit individuellem Sanierungsfahrplan (iSFP-Bonus)

| Nr | Jahr | Maßnahme | Investition | Förderung | Eigenanteil | Ersparnis/a | Endenergie danach | Klasse |
|---|---|---|---|---|---|---|---|---|
| 1 | 2027 | Wärmepumpe | 35.740 € | 21.000 € | 14.740 € | 745 € | 5.519 kWh | 🟩 A |
| 2 | 2028 | Kellerdeckendämmung | 4.160 € | 832 € | 3.328 € | 98 € | 5.141 kWh | 🟩 A |
| 3 | 2028 | Dachdämmung | 9.520 € | 1.904 € | 7.616 € | 145 € | 4.582 kWh | 🟩 A |
| 4 | 2028 | Photovoltaik | 12.900 € | 0 € | 12.900 € | 923 € | 4.582 kWh | 🟩 A |
| 5 | 2029 | Fenstertausch | 16.250 € | 3.250 € | 13.000 € | 198 € | 3.838 kWh | 🟩 A+ |
| – | 2027 | iSFP / Energieberatung | 1.300 € | 650 € | 650 € | | | |

### Entwicklung der Kennwerte

| Zustand | Heizwärme kWh/a | Endenergie kWh/a | kWh/(m²a) | Klasse | Heizlast kW | Vorlauf °C | CO₂ t/a | Kosten €/a |
|---|---|---|---|---|---|---|---|---|
| Heute | 12.750 | 21.000 | 140 | E | 7,2 | 70 | 8,1 | 4.050 |
| nach 1: Wärmepumpe | 12.750 | 5.519 | 37 | A | 7,2 | 55 | 3,7 | 3.305 |
| nach 2: Kellerdeckendämmung | 11.964 | 5.141 | 34 | A | 6,9 | 54 | 3,5 | 3.207 |
| nach 3: Dachdämmung | 10.724 | 4.582 | 31 | A | 6,4 | 52 | 3,3 | 3.061 |
| nach 4: Photovoltaik | 10.724 | 4.582 | 31 | A | 6,4 | 52 | 2,3 | 2.139 |
| nach 5: Fenstertausch | 9.031 | 3.838 | 26 | A+ | 5,5 | 49 | 2,0 | 1.941 |

## 5. Maßnahmen im Detail

### Schritt 1 (2027): Wärmepumpe

- Luft-Wasser-Wärmepumpe 9 kW (Heizlast 7,2 kW + Warmwasser)
- Kältemittel natürlich (z. B. R290)
- Gerät inkl. Montage 29.000 €; Zählerschrank 2.500 €
- Heizflächen +30 % (3.240 €)
- Hydraulischer Abgleich inklusive (1.000 €)

| Kosten & Förderung | |
|---|---|
| Investition | 35.740 € |
| Förderung (KfW 458 Heizungsförderung) | 21.000 € (70 % auf 30.000 €) |
| Eigenanteil | **14.740 €** |
| Alternative: Steuerbonus § 35c (statt Zuschuss) | 7.148 € über 3 Jahre |

| Wirkung | vorher | nachher | Differenz |
|---|---|---|---|
| Endenergie Wärme | 21.000 kWh | 5.519 kWh | −15.481 kWh |
| Heizlast | 7,2 kW | 7,2 kW | |
| Vorlauftemperatur | 70 °C | 55 °C | |
| Effizienzklasse | E | A | |
| CO₂ | 8,1 t | 3,7 t | −4,4 t |
| Kosten pro Jahr | 4.050 € | 3.305 € | **−745 €** |

Amortisation: statisch **19,8 J.**, dynamisch (mit Preissteigerung und Zins) **15 J.**, Lebensdauer ca. 18 Jahre.

Förderung: Grundförderung 30 %; Klimageschwindigkeitsbonus 20 % (Austausch fossiler Heizung); Einkommensbonus 30 % (zvE ≤ 40.000 €); Effizienzbonus 5 %; gedeckelt auf 70 %; förderfähige Kosten auf 30.000 € begrenzt.

> **Hinweise**
> - Raumweise Heizlastberechnung nach DIN EN 12831 durch Fachplaner vor Bestellung.
> - Aufstellort Außengerät: Schall (TA Lärm, nachts 35–40 dB(A) beim Nachbarn) prüfen.

### Schritt 2 (2028): Kellerdeckendämmung

- Dämmplatten von unten an die Kellerdecke
- 10 cm Dämmung, λ = 0,024 W/(mK)
- U-Wert 1,00 → 0,19 W/(m²K) (Förderanforderung ≤ 0,25)
- Fläche 52 m² × 80 €/m²

| Kosten & Förderung | |
|---|---|
| Investition | 4.160 € |
| Förderung (BAFA BEG EM (Gebäudehülle)) | 832 € (20 % auf 4.160 €) |
| Eigenanteil | **3.328 €** |
| Alternative: Steuerbonus § 35c (statt Zuschuss) | 832 € über 3 Jahre |

| Wirkung | vorher | nachher | Differenz |
|---|---|---|---|
| Endenergie Wärme | 5.519 kWh | 5.141 kWh | −378 kWh |
| Heizlast | 7,2 kW | 6,9 kW | |
| Vorlauftemperatur | 55 °C | 54 °C | |
| Effizienzklasse | A | A | |
| CO₂ | 3,7 t | 3,5 t | −0,1 t |
| Kosten pro Jahr | 3.305 € | 3.207 € | **−98 €** |

Amortisation: statisch **33,9 J.**, dynamisch (mit Preissteigerung und Zins) **34 J.**, Lebensdauer ca. 35 Jahre.
Kosten der eingesparten Kilowattstunde: **25,2 ct/kWh** (über die Lebensdauer, nach Förderung).

Förderung: BAFA-Zuschuss 15 %; + iSFP-Bonus 5 %.

> **Hinweise**
> - Kopfhöhe im Keller prüfen; Leitungen und Leuchten versetzen; Flankendämmung der Kellerwände (obere 50 cm) empfehlenswert.

### Schritt 3 (2028): Dachdämmung

- Zwischensparrendämmung (+ ggf. Untersparren)
- 22 cm Dämmung, λ = 0,032 W/(mK)
- U-Wert 0,60 → 0,12 W/(m²K) (Förderanforderung ≤ 0,14)
- Fläche 68 m² × 140 €/m²

| Kosten & Förderung | |
|---|---|
| Investition | 9.520 € |
| Förderung (BAFA BEG EM (Gebäudehülle)) | 1.904 € (20 % auf 9.520 €) |
| Eigenanteil | **7.616 €** |
| Alternative: Steuerbonus § 35c (statt Zuschuss) | 1.904 € über 3 Jahre |

| Wirkung | vorher | nachher | Differenz |
|---|---|---|---|
| Endenergie Wärme | 5.141 kWh | 4.582 kWh | −559 kWh |
| Heizlast | 6,9 kW | 6,4 kW | |
| Vorlauftemperatur | 54 °C | 52 °C | |
| Effizienzklasse | A | A | |
| CO₂ | 3,5 t | 3,3 t | −0,2 t |
| Kosten pro Jahr | 3.207 € | 3.061 € | **−145 €** |

Amortisation: statisch **52,4 J.**, dynamisch (mit Preissteigerung und Zins) **> 40 J.**, Lebensdauer ca. 40 Jahre.
Kosten der eingesparten Kilowattstunde: **34,1 ct/kWh** (über die Lebensdauer, nach Förderung).

Förderung: BAFA-Zuschuss 15 %; + iSFP-Bonus 5 %.

> **Hinweise**
> - Luftdichte Ebene/Dampfbremse sorgfältig ausführen (häufigster Schadensfall).

### Schritt 4 (2028): Photovoltaik

- 6,0 kWp, Ausrichtung ost/west (≈ 4.845 kWh/a)
- Batteriespeicher 6,0 kWh
- 0 % Umsatzsteuer (bis 30 kWp), Einspeisevergütung 20 Jahre

| Kosten & Förderung | |
|---|---|
| Investition | 12.900 € |
| Förderung (keine Zuschussförderung) | 0 € (0 % auf 0 €) |
| Eigenanteil | **12.900 €** |

| Wirkung | vorher | nachher | Differenz |
|---|---|---|---|
| Endenergie Wärme | 4.582 kWh | 4.582 kWh | −0 kWh |
| Heizlast | 6,4 kW | 6,4 kW | |
| Vorlauftemperatur | 52 °C | 52 °C | |
| Effizienzklasse | A | A | |
| CO₂ | 3,3 t | 2,3 t | −1,1 t |
| Kosten pro Jahr | 3.061 € | 2.139 € | **−923 €** |

Amortisation: statisch **14,0 J.**, dynamisch (mit Preissteigerung und Zins) **15 J.**, Lebensdauer ca. 25 Jahre.

Förderung: 0 % USt, EEG-Vergütung, ggf. regionale Programme / KfW 270.

> **Hinweise**
> - Anmeldung beim Netzbetreiber und im Marktstammdatenregister.

### Schritt 5 (2029): Fenstertausch

- 3-fach-Verglasung, Uw 2,80 → 0,90 W/(m²K), g = 0,50
- Luftwechsel 0,65 → 0,55 1/h
- Fensterfläche 25 m²

| Kosten & Förderung | |
|---|---|
| Investition | 16.250 € |
| Förderung (BAFA BEG EM (Gebäudehülle)) | 3.250 € (20 % auf 16.250 €) |
| Eigenanteil | **13.000 €** |
| Alternative: Steuerbonus § 35c (statt Zuschuss) | 3.250 € über 3 Jahre |

| Wirkung | vorher | nachher | Differenz |
|---|---|---|---|
| Endenergie Wärme | 4.582 kWh | 3.838 kWh | −744 kWh |
| Heizlast | 6,4 kW | 5,5 kW | |
| Vorlauftemperatur | 52 °C | 49 °C | |
| Effizienzklasse | A | A+ | |
| CO₂ | 2,3 t | 2,0 t | −0,3 t |
| Kosten pro Jahr | 2.139 € | 1.941 € | **−198 €** |

Amortisation: statisch **65,7 J.**, dynamisch (mit Preissteigerung und Zins) **> 40 J.**, Lebensdauer ca. 30 Jahre.
Kosten der eingesparten Kilowattstunde: **58,3 ct/kWh** (über die Lebensdauer, nach Förderung).

Förderung: BAFA-Zuschuss 15 %; + iSFP-Bonus 5 %.

> **Hinweise**
> - Lüftungskonzept nach DIN 1946-6 erforderlich (dichtere Hülle).
> - Einbau nach RAL-Leitfaden (3-Ebenen-Prinzip).
> - Fassade noch ungedämmt: bei späterer Außendämmung Fenster vorgesetzt in Dämmebene montieren oder Fassade im selben Zug dämmen.

## 6. Wirtschaftlichkeit über die Zeit

Vergleich mit „Nichts tun“ (Energiepreise mit Teuerung; Maßnahmen wirken ab dem Folgejahr; Ohnehin-Kosten fallen im Referenzfall ebenfalls an).

| Jahr | Kosten ohne Sanierung | Kosten mit Fahrplan | Eigenanteil | Saldo kumuliert | CO₂ t/a |
|---|---|---|---|---|---|
| 2027 | 4.050 € | 4.050 € | 14.740 € | -15.390 € | 8,1 |
| 2028 | 4.170 € | 3.366 € | 23.844 € | -38.430 € | 3,7 |
| 2029 | 4.294 € | 2.216 € | 13.000 € | -49.352 € | 2,3 |
| 2031 | 4.555 € | 2.083 € |  | -44.504 € | 2,0 |
| 2036 | 5.290 € | 2.277 € |  | -30.562 € | 2,0 |
| 2041 | 6.162 € | 2.491 € |  | -13.576 € | 2,0 |
| 2046 | 7.197 € | 2.728 € |  | 7.108 € | 2,0 |
| 2051 | 8.428 € | 3.152 € |  | 31.473 € | 2,0 |

Über 25 Jahre: Energiekosten ohne Sanierung 148.861 €, mit Fahrplan 65.154 €, Differenz **83.707 €** bei 52.234 € Eigenanteil. CO₂-Einsparung insgesamt ca. 145 t.

## Methodik

- Transmission: Σ U·A·Fx + Wärmebrückenzuschlag; Lüftung: 0,34·n·V; Verluste × Heizgradstunden.
- Gewinne: interne Gewinne + solare Gewinne der Fenster, Ausnutzungsgrad nach DIN EN ISO 13790.
- Heizlast: (H_T + H_V) × (θi − θe); Vorlauf über Heizkörpergleichung (Exponent 1,3).
- Wärmepumpe: JAZ als Funktion der Auslegungs-Vorlauftemperatur (empirische Näherung).
- PV: Eigenverbrauchsquote nach empirischer Näherung abhängig von Ertrag/Last und Speichergröße.
- Förderung: BEG EM (Hülle, Heizungsoptimierung), KfW 458 (Heizung) mit Parametern aus `parameter.py`.
- Alle Parameter lassen sich in der Eingabedatei überschreiben. Förderbedingungen vor Antrag prüfen!
