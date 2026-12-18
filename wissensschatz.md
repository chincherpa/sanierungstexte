# Wissensschatz energetische Sanierung

> Ein Überblick über **Wärmepumpe, Photovoltaik, Fenstertausch, Fassaden-, Dach- und Kellerdeckendämmung**, Maßnahme für Maßnahme und in ihrem Zusammenspiel.
>
> **Grundlage:** die sechs Maßnahmen-Dateien in [`massnahmen/`](massnahmen/) (Quelle: dsb Deutsche Sanierungsberatung, abgerufen 18.12.2026), dazu allgemeines bauphysikalisches und förderrechtliches Fachwissen.
>
> **Kennzeichnung:** Aussagen aus den dsb-Seiten sind mit **[dsb]** markiert. Ergänzendes Fachwissen ist mit **[FW]** markiert. Förderhöhen, Vergütungssätze und gesetzliche Vorgaben ändern sich häufig. Alles, was mit **⚠** markiert ist, vor einer Entscheidung beim BAFA, bei der KfW, beim Netzbetreiber oder beim Energieberater gegenprüfen.

---

## Inhalt

1. [Die sechs Maßnahmen auf einen Blick](#1-die-sechs-maßnahmen-auf-einen-blick)
2. [Bauphysik-Grundlagen](#2-bauphysik-grundlagen)
3. [Wo das Haus Wärme verliert](#3-wo-das-haus-wärme-verliert)
4. [Reihenfolge und Zusammenspiel der Maßnahmen](#4-reihenfolge-und-zusammenspiel-der-maßnahmen)
5. [Förderlandschaft](#5-förderlandschaft)
6. [Gesetzliche Vorgaben (GEG und Co.)](#6-gesetzliche-vorgaben-geg-und-co)
7. [Kosten, Einsparung, Amortisation, Lebensdauer](#7-kosten-einsparung-amortisation-lebensdauer)
8. [Rechenwerkzeuge und Faustformeln](#8-rechenwerkzeuge-und-faustformeln)
9. [Durchgerechnetes Beispielhaus](#9-durchgerechnetes-beispielhaus)
10. [Dämmstoffe im Vergleich](#10-dämmstoffe-im-vergleich)
11. [Vertiefung je Maßnahme](#11-vertiefung-je-maßnahme)
12. [Typische Fehler über alle Maßnahmen](#12-typische-fehler-über-alle-maßnahmen)
13. [Checklisten für Planung und Umsetzung](#13-checklisten-für-planung-und-umsetzung)
14. [Entscheidungshilfe: Womit fange ich an?](#14-entscheidungshilfe-womit-fange-ich-an)
15. [Glossar](#15-glossar)
16. [Mythen und Fakten](#16-mythen-und-fakten)

---

## 1. Die sechs Maßnahmen auf einen Blick

| Maßnahme | Wirkt auf | Einsparung (typ.) | Kosten (Richtwert) | Förderung max. | Amortisation | Lebensdauer |
|---|---|---|---|---|---|---|
| **Wärmepumpe** | Wärme**erzeugung** | 30–50 % Heizkosten ggü. Gas/Öl [dsb] | 10.000–20.000 € + Installation [dsb], real oft 25.000–40.000 € inkl. Nebenarbeiten [FW] | bis 80 % laut dsb ⚠ | 10–15 J. [dsb] | 15–20 J. [dsb] |
| **Photovoltaik** | Strom**erzeugung** | mehrere 100 €/Jahr [dsb] | 8.000–26.000 € [dsb] | 0 % USt bis 30 kWp, EEG-Vergütung [dsb] | 10–16 J. [dsb] | 25–30 J. [dsb] |
| **Fenstertausch** | Hülle (Fenster) | bis 20 % Heizkosten [dsb] | 300–1.000 €/Fenster [dsb] | 15 % / 20 % mit iSFP [dsb] | 15–25 J. [FW] | 30–40 J. [FW] |
| **Fassadendämmung** | Hülle (Wand) | 25–30 % (bis 40 %) [dsb] | 80–150 €/m² [dsb], häufig 200–250 €/m² inkl. Gerüst/Putz [FW] ⚠ | 15 % / 25 % mit iSFP [dsb] | 8–15 J. [dsb] | 40–50 J. [FW] |
| **Dachdämmung** | Hülle (Dach / oberste Decke) | bis 25 % Heizkosten, bis 30 % Verlustreduktion [dsb] | stark variantenabhängig (s. Kap. 7) | 15 % / 25 % mit iSFP [dsb] | 5–20 J. [FW] | 40–50 J. [FW] |
| **Kellerdeckendämmung** | Hülle (unten) | 5–10 % Heizenergie [dsb] | ca. 80 €/m² [dsb] | 15 % / 25 % mit iSFP (nur unbeheizter Keller) [dsb] | 5–10 J. [dsb] | ≥ 25 J. [dsb] |

**Grundregel:** Die Dämmung der **Gebäudehülle** senkt den Wärme*bedarf*. Die **Wärmepumpe** deckt diesen Bedarf effizienter. Die **PV-Anlage** senkt die Stromkosten der Wärmepumpe und des Haushalts. Am meisten bringen die Maßnahmen zusammen.

---

## 2. Bauphysik-Grundlagen

### 2.1 Wärmedurchgangskoeffizient (U-Wert)

Der **U-Wert** gibt an, wie viel Wärme (in Watt) pro m² Bauteilfläche und pro Kelvin Temperaturunterschied durch ein Bauteil fließt. Einheit: **W/(m²·K)**. **Je kleiner, desto besser.** [FW]

```
U = 1 / (Rsi + Σ(d / λ) + Rse)
```

| Symbol | Bedeutung | Typische Werte |
|---|---|---|
| d | Schichtdicke in m | – |
| λ (Lambda) | Wärmeleitfähigkeit des Materials in W/(m·K) | Dämmstoffe 0,022–0,050; Ziegel 0,4–0,8; Beton 2,0 |
| Rsi | innerer Wärmeübergangswiderstand | 0,13 (Wand), 0,10 (Dach), 0,17 (Decke, Wärmestrom nach unten) |
| Rse | äußerer Wärmeübergangswiderstand | 0,04 (außen), 0 bis 0,17 (gegen unbeheizten Keller/Dachraum) |

**Beispiel Außenwand** [FW]:
- 36 cm Vollziegel (λ ≈ 0,8): R = 0,36 / 0,8 = 0,45 → U = 1 / (0,13 + 0,45 + 0,04) ≈ **1,6 W/(m²K)**
- \+ 16 cm Dämmung WLG 035 (λ = 0,035): R = 0,16 / 0,035 = 4,57 → U = 1 / (0,62 + 4,57) ≈ **0,19 W/(m²K)**
- → Der Wärmeverlust durch die Wand sinkt um **ca. 88 %**. Das passt zur Angabe der dsb: 65–80 % weniger Wandverluste in der Praxis, je nach Ausgangswand und Dämmstärke.

### 2.2 Typische U-Werte: Bestand und Ziel

| Bauteil | Ungedämmter Altbau (vor 1978) [FW] | GEG-Mindestanforderung bei Änderung [FW] ⚠ | BEG-Förderanforderung [FW] ⚠ |
|---|---|---|---|
| Außenwand | 1,2–2,0 | 0,24 | **≤ 0,20** |
| Steildach / Dachfläche | 0,8–1,5 | 0,24 | **≤ 0,14** |
| Oberste Geschossdecke | 0,8–1,2 | 0,24 | **≤ 0,14** |
| Flachdach | 0,8–1,5 | 0,20 | **≤ 0,14** |
| Kellerdecke | 0,8–1,2 | 0,30 | **≤ 0,25** |
| Fenster (Uw) | 2,7 (Isolierglas) bis 5,0 (Einfachglas) | 1,3 | **≤ 0,95** |
| Außentür | 2,5–3,5 | 1,8 | **≤ 1,3** |

> Wer Förderung will, muss die **BEG-Werte** erreichen. Diese liegen deutlich unter den GEG-Mindestwerten. Danach richtet sich die nötige Dämmstärke.

### 2.3 Weitere Begriffe

| Begriff | Erklärung | Relevant für |
|---|---|---|
| **Wärmebrücke** | Örtlich erhöhter Wärmeabfluss (Ecken, Balkonplatten, Fensteranschlüsse, Rollladenkästen, Sparren). Dort ist die Oberfläche kälter, es droht Kondensat und Schimmel. | alle Hüllmaßnahmen |
| **Taupunkt** | Temperatur, bei der Wasserdampf kondensiert. Bei 20 °C und 50 % Luftfeuchte liegt er bei ca. **9,3 °C**. Innenoberflächen sollten deutlich wärmer sein. | Fenster, Innendämmung, Wärmebrücken |
| **Dampfbremse / Dampfsperre** | Folie oder Bahn auf der warmen Seite der Dämmung. Sie begrenzt das Eindringen von Feuchte in die Konstruktion. Fehlt sie, drohen Schimmel und Materialschäden [dsb]. | Dach, Innendämmung |
| **sd-Wert** | Diffusionswiderstand einer Schicht in Metern äquivalenter Luftschicht. Faustregel: **innen dichter als außen**. | Dach, Innendämmung |
| **Luftdichtheit** | Ungewollte Luftströme durch Fugen transportieren Wärme und Feuchte. Prüfen lässt sie sich mit dem Blower-Door-Test. | Dach, Fenster |
| **Diffusionsoffen** | Material lässt Wasserdampf durch und kann Feuchte puffern, z. B. Holzfaser [dsb]. | Dach, Fassade |
| **Wärmeleitgruppe (WLG)** | Kurzbezeichnung für λ, z. B. WLG 035 = λ 0,035 W/(mK). | Dämmstoffwahl |
| **Mindestwärmeschutz (DIN 4108-2)** | Untergrenze gegen Schimmel. Nicht zu verwechseln mit Energieeffizienz. | Bestand |

---

## 3. Wo das Haus Wärme verliert

### 3.1 Verlustanteile eines ungedämmten Einfamilienhauses

| Bauteil | Anteil am Wärmeverlust | Quelle |
|---|---|---|
| Außenwände | **25–30 %** | [dsb] |
| Dach / oberste Geschossdecke | **bis 30 %** | [dsb] |
| Fenster und Türen | ca. 15–25 % | [FW] |
| Kellerdecke / Bodenplatte | **10–15 %** | [dsb] |
| Lüftung (Fensterlüftung, Undichtheiten) | ca. 10–20 % | [FW] |
| Anlagenverluste (alter Kessel, Verteilung) | ca. 10–25 % | [FW] |

```
 Wärmeverlust ungedämmtes EFH (Richtwerte)

 Dach         ██████████████  bis 30 %
 Wände        █████████████   25–30 %
 Fenster      ██████████      15–25 %
 Lüftung      ███████         10–20 %
 Keller       ██████          10–15 %
```

> Die Anteile addieren sich je nach Haus nicht exakt auf 100 %. Sie sind Spannen aus verschiedenen Quellen. Die tatsächliche Verteilung ermittelt der Energieberater, z. B. per Aufmaß, Lidar-Scan und Wärmebildkamera [dsb].

### 3.2 Was wie viel bringt pro investiertem Euro [FW]

| Maßnahme | Kosten-Nutzen-Verhältnis | Begründung |
|---|---|---|
| **Oberste Geschossdecke** | ★★★★★ | sehr günstig, große Fläche, oft Pflicht |
| **Kellerdeckendämmung** | ★★★★☆ | günstig, schnell, Komfortgewinn (warme Füße) |
| **Hydraulischer Abgleich** | ★★★★★ | wenige hundert Euro, 5–15 % Einsparung möglich |
| **Fassadendämmung** | ★★★☆☆ | teuer, aber größte Einzelfläche; am besten mit ohnehin nötiger Putzsanierung |
| **Fenstertausch** | ★★☆☆☆ | rein energetisch eher langsam amortisiert, aber große Komfort- und Schallschutzgewinne |
| **Aufsparrendämmung** | ★★☆☆☆ | lohnt vor allem, wenn das Dach ohnehin neu gedeckt wird |
| **Wärmepumpe** | ★★★★☆ | mit Förderung oft sofort wirtschaftlich [dsb] |
| **Photovoltaik** | ★★★★☆ | solide Rendite bei hohem Eigenverbrauch |

---

## 4. Reihenfolge und Zusammenspiel der Maßnahmen

### 4.1 Klassische Logik: erst die Hülle, dann die Heizung

1. **Wärmebedarf senken** (Dämmung, Fenster), dann
2. **Heizlast neu berechnen**, dann
3. **Wärmeerzeuger passend klein dimensionieren** (Wärmepumpe), dann
4. **Eigenen Strom erzeugen** (PV).

Der Vorteil: Eine kleinere Wärmepumpe kostet weniger, arbeitet mit niedrigerer Vorlauftemperatur und erreicht eine höhere Jahresarbeitszahl [dsb: „Gute Dämmung senkt Heizlast, verbessert Effizienz und verringert Anschaffungskosten“].

### 4.2 Pragmatische Logik: Wärmepumpe jetzt, Hülle Schritt für Schritt

Die dsb betont: Eine Wärmepumpe erfordert **nicht immer** eine Komplettsanierung [dsb]. Oft reichen gezielte Maßnahmen:
- einzelne Heizkörper vergrößern
- hydraulischer Abgleich
- Kellerdecke und oberste Geschossdecke dämmen (günstig, schnell)

**Wichtig** [FW]: Die Wärmepumpe so auslegen, dass sie nach späteren Dämmmaßnahmen nicht stark überdimensioniert ist. Überdimensionierte Geräte takten häufig, das senkt Effizienz und Lebensdauer. Modulierende (invertergeregelte) Geräte verzeihen hier mehr.

### 4.3 Der individuelle Sanierungsfahrplan (iSFP) als Klammer

Der iSFP ordnet alle Maßnahmen in eine sinnvolle Reihenfolge und bringt dafür einen **Förderbonus von +5 %** sowie **doppelt so hohe förderfähige Kosten** für Hüllmaßnahmen [dsb]. Bei der dsb dauert er **7 Tage** und kostet **ab 590 € Eigenanteil** [dsb]. Die Maßnahme muss im iSFP stehen und innerhalb von **15 Jahren** umgesetzt werden [FW] ⚠.

### 4.4 Synergien: Was gehört zusammen?

| Kombination | Synergie | Quelle |
|---|---|---|
| **Fassade + Fenster** | Neue Fenster in die Dämmebene setzen, Laibungen dämmen, Anschlüsse luftdicht ausführen. Getrennt ausgeführt drohen Wärmebrücken und Schimmel. | [dsb] + [FW] |
| **Dach + PV** | Gerüst nur einmal, keine spätere Demontage der PV, abgestimmte Statik. | [dsb] |
| **PV + Wärmepumpe** | Solarstrom senkt die Heizstromkosten. Ein höherer Eigenverbrauch verbessert die PV-Rendite. | [dsb] |
| **Hülle + Wärmepumpe** | Niedrigere Vorlauftemperatur, höhere JAZ, kleineres Gerät. | [dsb] |
| **Fenster + hydraulischer Abgleich** | Die Heizlast pro Raum ändert sich, also Heizkreise neu einregulieren. Laut dsb bis zu 45 % Förderung in Kombination. | [dsb] ⚠ |
| **Fassade + Dach** | Dachüberstand verlängern, damit die Fassadendämmung Platz hat. Anschluss Wand–Dach wärmebrückenfrei ausführen. | [FW] |
| **Kellerdecke + Heizungstausch** | Rohrleitungen im Keller mitdämmen (GEG-Pflicht für ungedämmte Leitungen in unbeheizten Räumen). | [FW] |
| **Fenstertausch + Lüftungskonzept** | Dichtere Hülle bedeutet weniger natürlichen Luftwechsel. Ein Lüftungskonzept nach DIN 1946-6 wird nötig, oft ergänzt um Lüftung oder Fensterfalzlüfter. | [FW] |

### 4.5 Konflikte und Stolpersteine bei falscher Reihenfolge [FW]

- **Fenster vor der Fassade:** Die Fenster sitzen später an der falschen Position (in der alten Mauerebene statt in der Dämmebene). Es entstehen Wärmebrücken an der Laibung, oder die Fenster müssen erneut versetzt werden.
- **PV vor der Dachsanierung:** Die Anlage muss für ca. 1.500–3.000 € ab- und wieder aufgebaut werden.
- **Wärmepumpe auf den ungedämmten Bestand ausgelegt, danach gedämmt:** Das Gerät ist zu groß und taktet häufig.
- **Dichte Fenster ohne Lüftungskonzept:** Die Raumluftfeuchte steigt, Schimmel kann an den kältesten Stellen entstehen (Außenwandecken).

---

## 5. Förderlandschaft

> ⚠ **Förderprogramme ändern sich häufig.** Die folgenden Strukturen entsprechen den Angaben der dsb bzw. dem Stand 2024/2025 [FW]. Vor einer Beauftragung immer aktuell prüfen.

### 5.1 Grundregeln, die für fast alles gelten

1. **Antrag vor Vorhabenbeginn.** Ein unterschriebener Liefer- oder Leistungsvertrag gilt bereits als Beginn, es sei denn, er enthält eine **aufschiebende oder auflösende Bedingung** für den Fall der Förderzusage [dsb + FW]. Planung und Beratung dürfen vorher stattfinden.
2. **Energieeffizienz-Experte (EEE).** Für Hüllmaßnahmen ist in der Regel ein Experte von der **dena-Energieeffizienz-Expertenliste** nötig. Er erstellt die Technische Projektbeschreibung (TPB) bzw. die Bestätigung zum Antrag (BzA) [FW].
3. **Fachunternehmen.** Die Ausführung muss durch ein Fachunternehmen erfolgen. Eigenleistung ist nur beim Material förderfähig, und auch das nur eingeschränkt [FW].
4. **Nachweis.** Nach der Umsetzung müssen Rechnungen und der Verwendungsnachweis fristgerecht eingereicht werden [FW].
5. **Keine Doppelförderung.** Dieselbe Maßnahme kann nicht gleichzeitig per Zuschuss und per Steuerbonus (§ 35c EStG) gefördert werden [FW].

### 5.2 Gebäudehülle: BAFA-Einzelmaßnahmen (BEG EM)

| Baustein | Wert | Quelle |
|---|---|---|
| Grundförderung | **15 %** | [dsb] |
| iSFP-Bonus | **+5 %** → 20 % | [dsb] |
| Höchstförderung laut dsb (Dämmung) | **bis 25 %** | [dsb] ⚠ |
| Förderfähige Kosten ohne iSFP | 30.000 € pro Wohneinheit und Jahr | [FW] ⚠ |
| Förderfähige Kosten mit iSFP | **60.000 €** pro Wohneinheit und Jahr („doppelt so hoch“) | [dsb] + [FW] ⚠ |
| Fachplanung und Baubegleitung | separat ca. 50 % Zuschuss | [FW] ⚠ |

**Gilt für:** Fassaden-, Dach-, Kellerdeckendämmung, Fenster, Außentüren, sommerlichen Wärmeschutz.

**Rechenbeispiel Fassade** [FW]: 50.000 € Kosten mit iSFP. Förderfähig sind 50.000 €, bei 20 % ergibt das **10.000 € Zuschuss**. Ohne iSFP wären nur 30.000 € förderfähig, bei 15 % also **4.500 €**. Der iSFP bringt hier **5.500 € mehr Förderung** und kostet selbst nur einige hundert Euro Eigenanteil.

> **Hinweis zur dsb-Angabe „bis zu 25 %“:** Die Dachdämmungs-Seite begründet die 25 % mit einem zusätzlichen „WPB-Bonus ab 2027“ für besonders sanierungsbedürftige Gebäude [dsb]. Nach bisherigem Stand gab es den WPB-Bonus nur in der Effizienzhaus-Förderung, nicht bei Einzelmaßnahmen [FW]. ⚠ Unbedingt aktuell prüfen.

### 5.3 Heizung: KfW-Heizungsförderung (BEG EM, Programm 458)

Die dsb nennt **bis zu 80 %** [dsb]. Die bis 2025 bekannte Struktur sah so aus [FW] ⚠:

| Baustein | Satz | Bedingung |
|---|---|---|
| Grundförderung | 30 % | jede förderfähige Wärmepumpe |
| Klimageschwindigkeitsbonus | 20 % | selbstnutzende Eigentümer, Austausch einer funktionierenden Öl-, Gas-, Kohle- oder Nachtspeicherheizung bzw. einer Gasheizung älter als 20 Jahre |
| Einkommensbonus | 30 % | selbstnutzend, zu versteuerndes Haushaltseinkommen ≤ 40.000 €/Jahr |
| Effizienzbonus | 5 % | natürliches Kältemittel (z. B. R290/Propan) oder Wasser, Erdreich oder Abwasser als Wärmequelle |
| **Deckel** | **max. 70 %** | auf max. 30.000 € förderfähige Kosten (erste Wohneinheit) → max. 21.000 € Zuschuss |

> Die Abweichung zwischen „bis 70 %“ (Stand 2024/25) und „bis 80 %“ (dsb-Seite 2026) deutet auf eine Änderung der Förderrichtlinie hin. ⚠ Aktuelle Sätze bei der KfW prüfen.

**Mitgefördert werden** (als Umfeldmaßnahmen) [FW]: Heizkörpertausch, Flächenheizung, hydraulischer Abgleich, Pufferspeicher, Fundament, Zählerschrank-Anpassung, Demontage und Entsorgung der Altanlage. Die dsb-Praxisbeispiele zeigen: Allein der Zählerschrank kann **1.800–4.800 €** kosten [dsb].

### 5.4 Photovoltaik

| Instrument | Inhalt | Quelle |
|---|---|---|
| **Nullsteuersatz** | 0 % USt auf Kauf und Montage für PV bis 30 kWp auf Wohngebäuden (§ 12 Abs. 3 UStG) | [dsb] + [FW] |
| **Einkommensteuerfreiheit** | Einnahmen aus PV bis 30 kWp steuerfrei (§ 3 Nr. 72 EStG) | [dsb] + [FW] |
| **EEG-Einspeisevergütung** | Teileinspeisung 7,86 ct/kWh, Volleinspeisung 12,60 ct/kWh, 20 Jahre fest | [dsb] ⚠ (sinkt halbjährlich) |
| **KfW 270** | zinsgünstiger Kredit für PV, Speicher, auch Dach | [dsb] |
| **Regionale Programme** | Zuschüsse von Ländern und Kommunen für Anlage, Speicher, Balkonkraftwerk | [dsb] |
| **Bundeszuschuss** | **keiner** | [dsb] |

**Solarspitzengesetz (2025)** [FW] ⚠: Neue Anlagen erhalten **keine Vergütung bei negativen Börsenstrompreisen**. Ohne Smart Meter ist die Einspeisung auf **60 % der Modulleistung** begrenzt. Das macht **Eigenverbrauch, Speicher und Energiemanagement** wichtiger.

### 5.5 Alternativen und Ergänzungen

| Instrument | Inhalt | Kombinierbar? |
|---|---|---|
| **Steuerbonus § 35c EStG** | 20 % der Kosten über 3 Jahre von der Steuerschuld abziehbar, max. 40.000 € pro Objekt; ohne Antrag vorab, aber Fachunternehmerbescheinigung nötig [FW] ⚠ | **Alternativ** zur BAFA/KfW-Förderung derselben Maßnahme |
| **KfW-Ergänzungskredit (358/359)** | Kredit zusätzlich zum Zuschuss, bei niedrigem Einkommen verbilligt [FW] ⚠ | ja |
| **Energieberatung (EBW)** | Bundeszuschuss zum iSFP, ca. 50 % des Beraterhonorars, gedeckelt [FW] ⚠ | ja |
| **Effizienzhaus-Sanierung (KfW 261)** | Kredit mit Tilgungszuschuss bei Komplettsanierung auf einen EH-Standard; die dsb nennt die Vorgänger 152/430 [dsb] | statt Einzelmaßnahmen |
| **Landes- und Kommunalprogramme** | sehr unterschiedlich [dsb] | meist ja |

### 5.6 Förderfahrplan in der Praxis

```
Erstgespräch → Vor-Ort-Aufnahme → iSFP (7 Tage) → Angebote einholen
     → Vertrag mit aufschiebender Bedingung → FÖRDERANTRAG
     → Zusage abwarten → Umsetzung → Verwendungsnachweis → Auszahlung
```

---

## 6. Gesetzliche Vorgaben (GEG und Co.)

> Stand [FW], ⚠ Änderungen am GEG sind politisch in Diskussion. Aktuelle Fassung prüfen.

### 6.1 Gebäudeenergiegesetz (GEG): Pflichten im Bestand

| Pflicht | Inhalt | Betrifft |
|---|---|---|
| **Oberste Geschossdecke dämmen** (§ 47) | Wenn sie den Mindestwärmeschutz nicht erfüllt, Ziel U ≤ 0,24. Selbstnutzer, die schon seit 1.2.2002 im Haus wohnen, sind ausgenommen; bei Eigentümerwechsel hat der neue Eigentümer 2 Jahre Zeit. | Dach |
| **Bauteilanforderungen bei Änderung** (§ 48, Anlage 7) | Wer mehr als 10 % einer Bauteilfläche erneuert, muss die U-Werte aus Kap. 2.2 einhalten. | Fassade, Dach, Fenster, Keller |
| **Austauschpflicht alter Kessel** (§ 72) | Konstanttemperaturkessel (Öl/Gas) älter als 30 Jahre müssen raus; Brennwert- und Niedertemperaturkessel sind ausgenommen. | Heizung |
| **65-%-Erneuerbare-Regel** (§ 71) | Neu eingebaute Heizungen müssen zu mindestens 65 % erneuerbare Energie nutzen, gekoppelt an die kommunale Wärmeplanung (Großstädte ab Mitte 2026, sonst ab Mitte 2028). Eine Wärmepumpe erfüllt das automatisch. | Heizung |
| **Leitungsdämmung** (§ 71/§ 69) | Ungedämmte, zugängliche Heizungs- und Warmwasserleitungen in unbeheizten Räumen dämmen. | Keller |
| **Energieausweis** | Pflicht bei Verkauf und Vermietung | alle |

### 6.2 Weitere Regelwerke

| Regel | Relevanz |
|---|---|
| **Solarpflicht** | Ländersache; gilt für Neubau, teils bei grundlegender Dachsanierung; Ausnahmen für Dächer < 50 m² [dsb] |
| **Marktstammdatenregister + Netzbetreiber-Anmeldung** | Pflicht für jede PV-Anlage und jeden Speicher [dsb] |
| **§ 14a EnWG** | Wärmepumpen und Wallboxen > 4,2 kW gelten als steuerbare Verbrauchseinrichtungen: reduziertes Netzentgelt im Gegenzug für eine mögliche Leistungsdrosselung durch den Netzbetreiber [FW] |
| **TA Lärm / Abstandsregeln** | Schallemissionen des Wärmepumpen-Außengeräts zum Nachbarn; Grenzwerte im reinen Wohngebiet nachts 35 dB(A) [FW] |
| **Wasserrecht** | Erdsonden und Brunnen (Sole/Wasser-Wasser) sind genehmigungspflichtig, in Wasserschutzgebieten meist ausgeschlossen [dsb] |
| **Denkmalschutz** | Außendämmung und Fenstertausch oft eingeschränkt, dann Innendämmung [dsb] |
| **DIN 1946-6** | Lüftungskonzept nötig, wenn im EFH mehr als 1/3 der Fenster getauscht wird [FW] |
| **Abstandsflächen / Grenzbebauung** | Außendämmung an der Grundstücksgrenze; die Länder erlauben meist bis ca. 25 cm Überbau [FW] |

---

## 7. Kosten, Einsparung, Amortisation, Lebensdauer

### 7.1 Kostenübersicht

| Maßnahme | Einheit | Kosten [dsb] | Ergänzung [FW] ⚠ |
|---|---|---|---|
| Wärmepumpe (Luft-Wasser) | Anlage | 10.000–20.000 € + Installation | komplett inkl. Nebenarbeiten häufig 25.000–40.000 €; Sole-Wasser mit Bohrung +10.000–20.000 € |
| PV-Anlage EFH | Anlage | 8.000–26.000 € | grob 1.200–1.800 €/kWp ohne Speicher |
| Stromspeicher | Anlage | zusätzlich | grob 500–900 €/kWh Kapazität |
| Fenster | Stück | 300–1.000 € (Kunststoff 3-fach ca. 400 €, Holz-Alu ca. 800 €) | inkl. Montage und Anschluss oft 700–1.200 € pro m² Fensterfläche |
| Fassade WDVS | m² | 80–150 € | inkl. Gerüst, Putz, Laibungen, Fensterbänke oft 150–250 € |
| Einblas-/Kerndämmung | m² | – | ca. 20–40 € |
| Zwischensparrendämmung | m² | – | ca. 50–100 € |
| Aufsparrendämmung (mit Neueindeckung) | m² | – | ca. 200–350 € |
| Oberste Geschossdecke | m² | – | ca. 30–80 € (begehbar teurer) |
| Kellerdecke | m² | ca. 80 € | DIY-Material ab 15 €/m² (keine Förderung) |
| Kellerwände innen (beheizter Keller) | m² | ca. 180 € | – |
| Kellerboden | m² | ca. 150 € | – |
| Hydraulischer Abgleich | Haus | – | ca. 500–1.500 € |
| iSFP | Haus | ab 590 € Eigenanteil | – |

### 7.2 Einsparung und Wirtschaftlichkeit

| Maßnahme | Einsparung | Amortisation | Lebensdauer |
|---|---|---|---|
| Wärmepumpe | ca. 900 €/a im Beispiel (20.000 kWh, JAZ 4) [dsb] | 10–15 J. [dsb] | 15–20 J. [dsb] |
| Photovoltaik | mehrere 100 €/a [dsb] | 10–16 J. [dsb] | 25–30+ J. [dsb] |
| Fenster | bis 20 % [dsb] | 15–25 J. [FW] | 30–40 J. [FW] |
| Fassade | 25–30 %; Beispiel 1.200 €/a bei 20.000 € Kosten [dsb] | 8–15 J. [dsb] | 40–50 J. [FW] |
| Dach | bis 25 % [dsb] | je nach Variante 5–20 J. [FW] | 40–50 J. [FW] |
| Kellerdecke | 5–10 % [dsb] | 5–10 J. [dsb] | ≥ 25 J. [dsb] |

> **Wichtig:** Amortisationszeiten hängen stark vom Energiepreis ab. Bei Dämmung zählen außerdem nur die **Mehrkosten** gegenüber einer ohnehin nötigen Instandsetzung („Ohnehin-Kosten“-Prinzip) [FW]. Muss die Fassade sowieso neu verputzt werden, rechnet sich die Dämmung viel schneller, weil Gerüst und Putz ohnehin anfallen.

### 7.3 Einsparungen addieren sich nicht [FW]

Prozentuale Einsparungen **multiplizieren** sich, sie addieren sich nicht:

```
Restbedarf = Ausgangsbedarf × (1 − e₁) × (1 − e₂) × (1 − e₃) …
```

Beispiel: Fassade −25 %, Dach −20 %, Fenster −15 %, Keller −7 %
→ 1 × 0,75 × 0,80 × 0,85 × 0,93 = **0,47**, also rund **53 % Gesamteinsparung** (nicht 67 %).

---

## 8. Rechenwerkzeuge und Faustformeln

### 8.1 Wärmeverlust eines Bauteils [FW]

```
Q [kWh/a] ≈ U × A × Gt × Fx
Gt (Heizgradstunden, Deutschland) ≈ 70.000–84.000 Kh/a  →  ≈ 70–84 kKh
Fx = Temperaturkorrektur: 1,0 Außenluft | ~0,5–0,6 unbeheizter Keller | ~0,8 unbeheizter Dachraum
```

**Faustformel:** Jede Verbesserung des U-Werts um **1 W/(m²K)** spart theoretisch ca. **70–80 kWh pro m² Bauteilfläche und Jahr** (gegen Außenluft). In der Praxis ist es oft etwas weniger (Nutzerverhalten, Rebound-Effekt).

### 8.2 Heizlast der Wärmepumpe grob abschätzen [FW]

```
Heizlast [kW] ≈ Jahreswärmebedarf [kWh] / Vollbenutzungsstunden (≈ 1.800–2.200 h)
Beispiel: 20.000 kWh / 2.000 h ≈ 10 kW
Alternativ: alter Gasverbrauch [kWh] × Kesselnutzungsgrad (~0,85) / 2.000 h
```

> Die Grobschätzung ersetzt **keine Heizlastberechnung nach DIN EN 12831**. Die ist für Förderung und richtige Dimensionierung nötig [dsb].

### 8.3 Stromverbrauch der Wärmepumpe

```
Strombedarf [kWh] = Wärmebedarf [kWh] / JAZ
Heizkosten [€] = Strombedarf × Strompreis
```

| JAZ | Strom bei 20.000 kWh Wärme | Kosten bei 26 ct/kWh | Vergleich Gas (11 ct, η 0,9) |
|---|---|---|---|
| 2,5 | 8.000 kWh | 2.080 € | ≈ 2.440 € |
| 3,0 | 6.667 kWh | 1.733 € | ≈ 2.440 € |
| **4,0** | **5.000 kWh** | **1.300 €** | ≈ 2.440 € (dsb rechnet ohne Kesselverluste mit 2.200 €) |
| 5,0 | 4.000 kWh | 1.040 € | ≈ 2.440 € |

**Break-even-JAZ gegenüber Gas** = Strompreis / (Gaspreis / Kesselwirkungsgrad) = 26 / (11 / 0,9) ≈ **2,1**. Oberhalb dieser JAZ ist die Wärmepumpe im Betrieb günstiger [FW].

### 8.4 Vorlauftemperatur und Effizienz [FW]

Pro **1 K niedrigerer Vorlauftemperatur** steigt die Effizienz der Wärmepumpe um ca. **2–2,5 %**.

| Vorlauftemperatur | Typische JAZ (Luft-Wasser) | Heizflächen |
|---|---|---|
| 35 °C | 4,0–4,5 | Fußbodenheizung |
| 45 °C | 3,3–3,8 | große Heizkörper, gut gedämmter Altbau |
| 55 °C | 2,8–3,2 | Altbau mit normalen Heizkörpern [dsb: idealerweise bis 55 °C] |
| 65–70 °C | 2,0–2,5 | nur Hochtemperatur-WP sinnvoll, möglichst vermeiden |

**Selbsttest** [FW]: An einem kalten Tag (ca. −5 °C) die Vorlauftemperatur des alten Kessels auf 55 °C begrenzen. Werden alle Räume warm, ist das Haus „wärmepumpenready“.

### 8.5 PV-Ertrag und Eigenverbrauch

```
Jahresertrag [kWh] ≈ kWp × 900–1.000           [dsb]
Ersparnis [€] = Eigenverbrauch × Strompreis + Einspeisung × Vergütung
```

| Konfiguration | Eigenverbrauchsquote (typ.) [FW] |
|---|---|
| PV ohne Speicher, Standardhaushalt | 25–35 % |
| PV + Speicher | 50–70 % |
| PV + Wärmepumpe + E-Auto + Energiemanagement | 40–60 % ohne Speicher, 60–80 % mit |

**Beispiel** [FW]: 8 kWp → 7.600 kWh/a. Davon 30 % Eigenverbrauch = 2.280 kWh × 0,35 € = **798 €**. Dazu 5.320 kWh Einspeisung × 0,0786 € = **418 €**. Ergibt ca. **1.216 €/a**. Bei 12.000 € Kosten liegt die Amortisation bei ca. **10 Jahren** (passt zu 10–16 J. [dsb]).

### 8.6 Erforderliche Dämmstärke für BEG-Werte (λ = 0,035) [FW]

| Bauteil | Ziel-U | Dämmstärke ca. |
|---|---|---|
| Außenwand (Ziegel 36 cm) | 0,20 | 14–16 cm |
| Steildach | 0,14 | 22–26 cm (oft Zwischen- + Unter- oder Aufsparren) |
| Oberste Geschossdecke | 0,14 | 22–26 cm |
| Kellerdecke (Beton) | 0,25 | 10–12 cm |

Mit PU (λ 0,024) reicht etwa **⅔** dieser Stärke. Das ist wichtig bei niedrigen Kellerdecken [dsb].

---

## 9. Durchgerechnetes Beispielhaus

> Vereinfachte Modellrechnung [FW], orientiert am dsb-Beispielhaus (EFH Baujahr 1956, ungedämmt, alte Heizung) [dsb]. Sie zeigt Größenordnungen und ist keine Prognose.

**Ausgangslage:** 140 m² Wohnfläche, Gasheizung, Wärmebedarf 20.000 kWh/a [dsb-Beispielwert], Gas 11 ct/kWh, Strom 35 ct, WP-Tarif 26 ct.

| Schritt | Maßnahme | Wärmebedarf danach | Heizkosten/Jahr |
|---|---|---|---|
| 0 | Ausgangszustand (Gas, η 0,9) | 20.000 kWh | ≈ 2.440 € |
| 1 | Kellerdecke (−7 %) | 18.600 kWh | ≈ 2.270 € |
| 2 | Oberste Geschossdecke/Dach (−20 %) | 14.880 kWh | ≈ 1.820 € |
| 3 | Fassade (−25 %) | 11.160 kWh | ≈ 1.360 € |
| 4 | Fenster (−15 %) | 9.490 kWh | ≈ 1.160 € |
| 5 | **Wärmepumpe** (Vorlauf jetzt ~40 °C, JAZ 4,2) | 9.490 kWh Wärme ≙ 2.260 kWh Strom | ≈ **590 €** |
| 6 | **PV 8 kWp** deckt ca. 30 % des WP-Stroms | 1.580 kWh Netzstrom | ≈ **410 €** + Einspeiseerlöse |

**Ergebnis:**
- Die Heizkosten sinken von ca. **2.440 €** auf ca. **400–600 €** pro Jahr.
- Die Heizlast sinkt von ca. 10 kW auf ca. 5 kW. Die Wärmepumpe wird **kleiner und günstiger**.
- Die Effizienzklasse springt grob von **G/F auf B/A** (dsb-Fassadenbeispiel: E → B allein durch die Fassade [dsb]).
- Die Gesamtinvestition liegt grob im sechsstelligen Bereich. Mit iSFP und Förderung lassen sich davon mehrere zehntausend Euro decken.

---

## 10. Dämmstoffe im Vergleich

| Dämmstoff | λ [W/(mK)] [FW] | Brandschutz | Feuchte | Ökobilanz | Preis | Typischer Einsatz |
|---|---|---|---|---|---|---|
| **EPS** (Polystyrol) | 0,031–0,040 | schwer entflammbar (B1/E) | feuchteunempfindlich | mittel (erdölbasiert) | € | Fassade WDVS, Kellerdecke [dsb] |
| **XPS** | 0,030–0,040 | B1/E | sehr feuchtebeständig | mittel | €€ | Perimeter, Sockel, Umkehrdach, feuchte Keller [dsb] |
| **Mineralwolle** (Stein-/Glaswolle) | 0,032–0,040 | **nicht brennbar (A1)** | schimmelresistent, darf nicht dauerhaft nass werden | mittel | € | Dach, Fassade, Kellerdecke [dsb] |
| **Holzfaser** | 0,038–0,050 | normal entflammbar | **diffusionsoffen, feuchteregulierend** | sehr gut | €€€ | Dach (sommerlicher Hitzeschutz!), Fassade [dsb] |
| **PU/PIR** | 0,022–0,028 | B1/B2 | gut | schlechter | €€€ | wenig Platz: niedrige Keller, Aufsparren [dsb] |
| **Zellulose** | 0,038–0,040 | B2 (mit Borsalz) | puffert, setzungsanfällig bei Fehlern | sehr gut (Recycling) | € | Einblasdämmung Dach/Decke [dsb] |
| **Schafwolle** | 0,035–0,040 | B2 | sehr gute Feuchteregulierung | sehr gut | €€€ | Dach, Innenausbau [dsb] |
| **Kork** | 0,040–0,050 | B2 | feuchtebeständig | sehr gut | €€€ | Fassade, Innendämmung [dsb] |
| **Einblasgranulat** (EPS, Mineral) | 0,033–0,045 | je nach Material | – | – | € | Kerndämmung zweischaliges Mauerwerk [dsb] |

**Sommerlicher Wärmeschutz** [FW]: Im Dach zählt neben λ auch die **Wärmespeicherkapazität** (Rohdichte × spezifische Wärmekapazität). Holzfaser (≈ 2.100 J/kgK, Rohdichte 50–250 kg/m³) verzögert die Hitze um mehrere Stunden länger als Mineralwolle. Das ist der Grund, warum gedämmte Dachgeschosse mit Holzfaser im Sommer spürbar kühler bleiben.

---

## 11. Vertiefung je Maßnahme

### 11.1 Wärmepumpe

**Systemwahl** [dsb]:

| Typ | JAZ typ. [FW] | Investition | Wann wählen? |
|---|---|---|---|
| Luft-Wasser | 3,0–4,0 | niedrig | Standard im Bestand |
| Sole-Wasser (Erdsonde/Kollektor) | 4,0–4,8 | hoch | großes Grundstück, Bohrgenehmigung, langfristige Effizienz |
| Wasser-Wasser | 4,5–5,5 | hoch | Grundwasser verfügbar, kein Schutzgebiet |
| Luft-Luft | – | niedrig | sehr gut gedämmte Häuser, Kühlung gewünscht |

**Erfolgsfaktoren:**
- Heizlastberechnung (DIN EN 12831) statt Pi mal Daumen [dsb]
- Vorlauftemperatur ≤ 55 °C [dsb], ideal ≤ 45 °C [FW]
- hydraulischer Abgleich (Förder-Voraussetzung) [dsb]
- Pufferspeicher nur, wenn hydraulisch nötig (z. B. Abtauenergie, Mindestvolumenstrom) [dsb + FW]
- Zählerschrank prüfen (oft nicht TAB-konform, Kosten 1.800–4.800 € [dsb])
- Aufstellort: Schall und Abstand zum Nachbarn, Kondensatableitung, frostfreies Fundament [FW]
- Kältemittel R290 (Propan) bringt den Effizienzbonus und ist zukunftssicher (F-Gase-Verordnung) [FW]
- Heizstab nur für Spitzen oder Legionellenschaltung; hoher Heizstabanteil ruiniert die JAZ [dsb + FW]
- WP-Stromtarif bzw. § 14a-Modul nutzen [FW]
- Wartung jährlich [dsb]

**Häufige Hersteller** [dsb]: Bosch, Vaillant, Viessmann, Stiebel Eltron, Daikin, Lambda, Thermia, Panasonic, Weishaupt, Wolf.

### 11.2 Photovoltaik

**Planungsgrundsätze** [dsb]:
- Am Verbrauch dimensionieren, nicht am maximal Möglichen. Wärmepumpe und E-Auto realistisch einplanen.
- Ost/West-Dächer sind gut für den Eigenverbrauch; Optimum der Neigung ca. 30–35°.
- Verschattung durch Modulbelegung und Optimierer bzw. Modulwechselrichter berücksichtigen [dsb + FW].
- Dachzustand vorher prüfen, gegebenenfalls Dachsanierung kombinieren.
- Speicher nur bei passendem Verbrauchsprofil (Abendverbrauch).
- Wechselrichtertausch nach 12–15 Jahren einplanen.
- Anmeldung bei Netzbetreiber und Marktstammdatenregister.

**Ergänzungen** [FW]:
- Volleinspeisung lohnt nur bei sehr geringem Eigenverbrauch. Seit 2023 sind auch zwei Anlagen möglich (Voll- und Teileinspeisung getrennt).
- Ein dynamischer Stromtarif plus HEMS [dsb] verschiebt WP- und Ladeverbrauch in günstige Stunden.
- Notstrom/Ersatzstrom kann ein Kriterium für den Speicher sein [dsb: SMB Solartechnik].
- Balkonkraftwerke (bis 800 W, vereinfachte Anmeldung) sind ein Einstieg für Mieter und kleine Dächer.

### 11.3 Fenstertausch

**Qualitätsmerkmale** [dsb + FW]:

| Merkmal | Zielwert / Hinweis |
|---|---|
| Uw (ganzes Fenster) | ≤ 0,95 W/(m²K) für die Förderung → praktisch 3-fach-Verglasung |
| Ug (Glas) | ~0,5–0,7 bei 3-fach |
| Warme Kante | Abstandhalter aus Kunststoff/Edelstahl statt Aluminium (weniger Randkondensat) |
| g-Wert | Gesamtenergiedurchlass; hoch = mehr solare Gewinne im Winter, Überhitzungsrisiko im Sommer |
| Einbau | **RAL-Montage im 3-Ebenen-Prinzip**: innen luftdicht, Mitte dämmend, außen schlagregendicht [dsb: ecowindow] |
| Position | bei späterer Außendämmung in die Dämmebene (vorgesetzte Montage) |
| Rollladenkasten | mitdämmen oder ersetzen, sonst massive Wärmebrücke |
| Lüftungskonzept | DIN 1946-6 bei Tausch von mehr als 1/3 der Fenster |

**Materialien** [dsb + FW]:

| Material | Preis | Pflege | Lebensdauer | Besonderheit |
|---|---|---|---|---|
| Kunststoff | € | gering | 30–40 J. | günstig, gute Dämmwerte |
| Holz | €€ | Anstrich alle 5–10 J. | 40–60 J. | Optik, nachhaltig |
| Holz-Alu | €€€ | gering | 50+ J. | innen Holz, außen witterungsfest |
| Aluminium | €€€ | gering | 50+ J. | schlanke Profile, große Flächen |

**Montagezeit:** 1–2 h pro Fenster, 1–3 Tage pro Haus [dsb]. Gut geeignet für Frühling und Herbst; im Winter möglich und oft mit kürzeren Wartezeiten [dsb].

### 11.4 Fassadendämmung

**Systemwahl** [dsb + FW]:

| System | Dämmstärke | Vorteil | Nachteil |
|---|---|---|---|
| WDVS | 14–20 cm | am verbreitetsten, Preis-Leistung | Algenbildung möglich, Spechtschäden, Entsorgung beim EPS |
| Vorhangfassade (VHF) | 14–24 cm | langlebig, feuchtesicher, Gestaltung | teurer |
| Kerndämmung (Einblas) | = Hohlraum (4–10 cm) | günstig, schnell, kein Gerüst nötig | Dämmstärke begrenzt; erreicht die BEG-Werte oft nicht, ist aber teils separat förderfähig ⚠ |
| Innendämmung | 4–10 cm | Denkmalschutz, Einzelräume | Wohnflächenverlust, Feuchteplanung kritisch (kapillaraktive Systeme wie Kalziumsilikat) |

**Detailpunkte** [dsb + FW]: Fensteranschlüsse und Laibungen, Dachüberstand, Sockel- und Perimeterdämmung, Fensterbänke verlängern, Außenleuchten, Briefkasten und Markisen versetzen, Abstand zur Grundstücksgrenze.

**Dauer:** 2–4 Wochen [dsb]. **Rechenbeispiel** [dsb]: Mineralwolle 18 cm, 20.000 €, 1.200 €/a Einsparung, 10–12 J. Amortisation, Effizienzklasse E → B.

### 11.5 Dachdämmung

**Entscheidungsbaum** [dsb + FW]:

```
Wird der Dachboden bewohnt / ausgebaut?
├─ NEIN → Oberste Geschossdecke dämmen (günstigste Lösung, oft GEG-Pflicht)
│        begehbar (Platten) oder nicht begehbar (Einblas/Matten)
└─ JA  → Steht eine Neueindeckung an?
         ├─ JA  → Aufsparrendämmung (+ ggf. Zwischensparren), PV gleich mitplanen
         └─ NEIN → Zwischensparrendämmung von innen
                   reicht die Sparrenhöhe nicht für U ≤ 0,14 → + Untersparrendämmung
Flachdach → Warmdach / Kaltdach / Umkehrdach je nach Bestand
```

**Kritische Punkte:**
- **Luftdichtheit und Dampfbremse.** Der häufigste Schadensfall [dsb]. Feuchtevariable Dampfbremsen erlauben eine Rücktrocknung im Sommer [FW].
- Statik bei Aufsparrendämmung und schwerer Eindeckung [dsb].
- **Asbest** in alten Eindeckungen (Wellplatten, Faserzementschiefer vor 1993) [dsb].
- Anschlüsse an Giebel, Traufe, Dachfenster und Gauben.
- Sommerlicher Hitzeschutz: Dämmstoff mit hoher Wärmespeicherung (Holzfaser).

**Dauer:** Zwischensparren wenige Tage, Aufsparren mehrere Wochen [dsb].

### 11.6 Kellerdeckendämmung

**Voraussetzungen und Hinweise** [dsb + FW]:
- Nur bei **unbeheiztem Keller** sinnvoll und förderfähig [dsb].
- Restliche Kopfhöhe nach der Dämmung (20–30 cm Dämmung einplanen [dsb]). Bei niedrigen Decken PU-Platten [dsb].
- Leitungen, Leuchten und Türen vorher berücksichtigen (Leuchten werden versetzt [dsb], Türzargen ggf. kürzen).
- Untergrund: trocken, tragfähig, sauber [dsb].
- Gewölbekeller und Kappendecken brauchen Spezialbetriebe bzw. Einblastechnik [dsb: Dziuba].
- **Flankendämmung:** Die oberen 50 cm der Kellerwände mitdämmen, um die Wärmebrücke am Wandanschluss zu entschärfen [FW].
- Brandschutz bei Heizungsräumen: nicht brennbare Mineralwolle [FW].
- Rohrleitungen mitdämmen (GEG-Pflicht) [FW].

**Checkliste** [dsb]: Keller unbeheizt? Böden im EG kalt? Altbau ohne Kellerdeckendämmung? Heizkosten senken? Heizungsmodernisierung geplant? Kopfhöhe ausreichend?

---

## 12. Typische Fehler über alle Maßnahmen

| # | Fehler | Betrifft | Folge | Vermeidung |
|---|---|---|---|---|
| 1 | **Förderantrag nach Vertragsabschluss** | alle | Förderung komplett verloren | Antrag vor Vertrag bzw. Vertrag mit aufschiebender Bedingung [dsb + FW] |
| 2 | **Keine Gesamtplanung / kein iSFP** | alle | falsche Reihenfolge, Doppelarbeit, 5 % Bonus verschenkt | iSFP vor der ersten Maßnahme [dsb] |
| 3 | **Wärmebrücken an Anschlüssen** | Fassade, Fenster, Dach, Keller | Schimmel, Wirkungsverlust | Details planen, erfahrener Fachbetrieb [dsb] |
| 4 | **Feuchte nicht beachtet** | Dach, Fassade, Innendämmung, Keller | Bauschäden | Dampfbremse, Feuchteprüfung, Dämmkonzept [dsb] |
| 5 | **Fenster ohne Fassadenkonzept** | Fenster | falsche Lage, Schimmel an der Laibung | gemeinsam planen [dsb] |
| 6 | **Dichte Hülle ohne Lüftungskonzept** | Fenster, Dach | Schimmel durch Raumluftfeuchte | DIN 1946-6, Lüftungsanlage oder Lüftungsroutine [FW] |
| 7 | **Wärmepumpe ohne Heizlastberechnung** | WP | Über- oder Unterdimensionierung, Takten, hohe Kosten | DIN EN 12831 [dsb] |
| 8 | **Kein hydraulischer Abgleich** | WP, Fenster | ungleiche Wärme, schlechte JAZ, keine Förderung | Verfahren B [dsb] |
| 9 | **Hohe Vorlauftemperatur belassen** | WP | JAZ < 3, hohe Stromkosten | Heizkurve optimieren, Heizkörper tauschen [dsb] |
| 10 | **PV auf sanierungsbedürftiges Dach** | PV | Demontagekosten | Dach vorher prüfen [dsb] |
| 11 | **Speicher pauschal kaufen** | PV | schlechtere Rendite | am Lastprofil entscheiden [dsb] |
| 12 | **PV falsch dimensioniert** | PV | geringere Wirtschaftlichkeit | an realem und künftigem Verbrauch orientieren [dsb] |
| 13 | **Falscher Dämmstoff** | Dämmung | Feuchte-, Brand- oder Platzprobleme | nach Bauteil und Nutzung wählen [dsb] |
| 14 | **DIY ohne Fachwissen** | Dämmung | Wärmebrücken, keine Förderung | Fachbetrieb [dsb] |
| 15 | **Nur den Preis vergleichen** | alle | Angebote mit unterschiedlichem Leistungsumfang | Leistungsumfang angleichen (Zählerschrank, Gerüst, Entsorgung, Abgleich) [dsb-Praxisbeispiele] |

---

## 13. Checklisten für Planung und Umsetzung

### 13.1 Vor der Planung

- [ ] Verbräuche der letzten 3 Jahre (Gas/Öl/Strom) zusammenstellen
- [ ] Baujahr, Pläne, Wohnfläche, vorhandene Energieausweise sammeln
- [ ] Zustand prüfen: Dach (Eindeckung, Alter), Fassade (Risse, Putz), Fenster (Alter > 20 J.?), Heizung (Alter, Typ)
- [ ] Gewünschte Veränderungen notieren: Dachausbau, E-Auto, Familienzuwachs, Barrierefreiheit
- [ ] Budget und Finanzierungsrahmen festlegen
- [ ] Haushaltseinkommen prüfen (Einkommensbonus bei der Heizung) ⚠
- [ ] Energieberater von der dena-Liste beauftragen, iSFP erstellen lassen

### 13.2 Angebote vergleichen

- [ ] Mindestens 2–3 Angebote je Gewerk
- [ ] Gleicher Leistungsumfang? (Gerüst, Entsorgung, Zählerschrank, Abgleich, Laibungen, Fensterbänke, Netzanmeldung)
- [ ] Technische Werte genannt? (U-Wert, Uw, Dämmstärke, λ, Leistung in kW, JAZ-Berechnung, kWp, Modultyp)
- [ ] Erfüllen die Werte die BEG-Anforderungen?
- [ ] Fachunternehmererklärung bzw. Bescheinigung zugesagt?
- [ ] Aufschiebende Förderbedingung im Vertrag
- [ ] Referenzen, Meisterbetrieb, Gewährleistung, Wartungsangebot

### 13.3 Förderung

- [ ] Programm gewählt (BAFA EM / KfW 458 / KfW 261 / § 35c / regional)
- [ ] TPB/BzA vom Energieeffizienz-Experten
- [ ] Antrag gestellt **vor** Vorhabenbeginn
- [ ] Zusage erhalten
- [ ] Fristen für Umsetzung und Nachweis notiert

### 13.4 Während der Umsetzung

- [ ] Baustellenbegleitung (Energieberater, gefördert)
- [ ] Fotos aller Schichten **vor dem Verschließen** (Dampfbremse, Anschlüsse, Dämmstärke)
- [ ] Bei Dachdämmung: Blower-Door-Test erwägen
- [ ] Bei Wärmepumpe: Inbetriebnahmeprotokoll, Heizkurve, Abgleichsprotokoll
- [ ] Bei PV: Netzbetreiber-Anmeldung, Marktstammdatenregister, Zählerwechsel

### 13.5 Nach der Umsetzung

- [ ] Rechnungen mit getrennt ausgewiesenen Leistungen
- [ ] Verwendungsnachweis fristgerecht einreichen
- [ ] Verbräuche monatlich ablesen, Wärmepumpe: JAZ ermitteln (Wärmemengenzähler)
- [ ] Heizkurve nach dem ersten Winter nachjustieren
- [ ] Lüftungsverhalten an die dichtere Hülle anpassen (Stoßlüften, Hygrometer)
- [ ] Wartungsintervalle eintragen (WP jährlich [dsb], PV-Sichtprüfung, Fensterdichtungen und Beschläge [dsb])
- [ ] Energieausweis aktualisieren

---

## 14. Entscheidungshilfe: Womit fange ich an?

```
START
 │
 ├─ Heizung defekt oder älter als 20–25 Jahre?
 │    └─ JA → Wärmepumpe priorisieren (hohe Förderung). Vorher: Selbsttest Vorlauf 55 °C,
 │            günstige Hüllmaßnahmen (Kellerdecke, oberste Decke) möglichst vorziehen.
 │
 ├─ Dach muss neu gedeckt werden?
 │    └─ JA → Aufsparrendämmung + PV in einem Zug (Gerüst nur einmal).
 │
 ├─ Fassade muss neu verputzt / gestrichen werden?
 │    └─ JA → Fassadendämmung jetzt (Ohnehin-Kosten), Fenster gleich mit.
 │
 ├─ Fenster älter als 20 Jahre, Zugluft, Kondensat?
 │    └─ JA → Prüfen, ob Fassade in den nächsten Jahren ansteht → dann zusammen.
 │
 ├─ Unbeheizter Keller, kalte Böden?
 │    └─ JA → Kellerdeckendämmung: schneller Gewinn, wenig Aufwand.
 │
 ├─ Ungenutzter, ungedämmter Dachboden?
 │    └─ JA → Oberste Geschossdecke: günstigste Maßnahme, oft Pflicht.
 │
 └─ Hoher Stromverbrauch, geeignetes Dach in gutem Zustand?
      └─ JA → PV, ggf. Speicher bei hohem Abendverbrauch.

IMMER ZUERST: Energieberatung + iSFP (Bonus, Reihenfolge, Planungssicherheit)
```

### Prioritäten nach Zielsetzung

| Ziel | Top-Maßnahmen |
|---|---|
| **Schnell Heizkosten senken mit kleinem Budget** | hydraulischer Abgleich, Kellerdecke, oberste Geschossdecke, Heizkurve optimieren |
| **Unabhängig von Gas und Öl** | Wärmepumpe + PV |
| **Maximale Förderung** | Wärmepumpe (bis 70/80 % ⚠), Hülle mit iSFP |
| **Mehr Komfort** | Fenster (Zugluft, Schall), Kellerdecke (warme Füße), Dach (Sommerhitze) |
| **Wert und Verkaufbarkeit** | Effizienzklasse verbessern; F/G gilt als schwer verkäuflich [dsb] |
| **Klimaschutz** | Wärmepumpe mit Ökostrom/PV + Hülle |

---

## 15. Glossar

| Begriff | Erklärung |
|---|---|
| **BAFA** | Bundesamt für Wirtschaft und Ausfuhrkontrolle: fördert Einzelmaßnahmen an der Hülle und die Energieberatung |
| **BEG** | Bundesförderung für effiziente Gebäude: Dachprogramm (EM = Einzelmaßnahmen, WG = Wohngebäude/Effizienzhaus) |
| **BzA / TPB** | Bestätigung zum Antrag / Technische Projektbeschreibung des Energieeffizienz-Experten |
| **COP** | Coefficient of Performance: Effizienz der Wärmepumpe im Prüfpunkt (Momentaufnahme) |
| **dena-Liste** | Energieeffizienz-Expertenliste des Bundes, Voraussetzung für viele Förderungen |
| **Effizienzhaus (EH)** | KfW-Standard für das Gesamtgebäude (EH 40/55/70/85/Denkmal) |
| **EEG** | Erneuerbare-Energien-Gesetz: regelt die Einspeisevergütung |
| **Eigenverbrauchsquote** | Anteil des PV-Stroms, der selbst verbraucht wird |
| **Autarkiegrad** | Anteil des Strombedarfs, der durch eigenen PV-Strom gedeckt wird |
| **GEG** | Gebäudeenergiegesetz: Mindestanforderungen und Pflichten (Nachfolger der EnEV) |
| **HEMS** | Home Energy Management System: steuert Verbraucher nach PV-Erzeugung und Strompreis |
| **Heizlast** | maximal nötige Heizleistung in kW am kältesten Auslegungstag (DIN EN 12831) |
| **Hydraulischer Abgleich** | Einregulierung der Heizkreise, damit jeder Heizkörper die richtige Wassermenge bekommt |
| **iSFP** | individueller Sanierungsfahrplan: Maßnahmenplan mit Förderbonus |
| **JAZ** | Jahresarbeitszahl: erzeugte Wärme / eingesetzter Strom über ein Jahr. Der entscheidende Effizienzwert. |
| **KfW** | Kreditanstalt für Wiederaufbau: Heizungsförderung, Kredite, Effizienzhaus |
| **kWp** | Kilowatt-Peak: Nennleistung einer PV-Anlage unter Standardbedingungen |
| **λ (Lambda)** | Wärmeleitfähigkeit eines Materials |
| **Marktstammdatenregister** | Register der Bundesnetzagentur für alle Stromerzeugungsanlagen |
| **Pufferspeicher** | Wasserspeicher im Heizkreis, der Laufzeiten der WP verlängert und Abtauenergie liefert |
| **RAL-Montage** | Fenstereinbau nach Leitfaden mit innerer Luftdicht-, mittlerer Dämm- und äußerer Wetterschutzebene |
| **SCOP** | saisonaler COP: genormte Jahreseffizienz aus dem Datenblatt |
| **Sparren** | tragende, schräge Balken des Steildachs |
| **Thermische Hülle** | alle Bauteile zwischen beheiztem und unbeheiztem Bereich bzw. außen [dsb] |
| **U-Wert / Uw / Ug** | Wärmedurchgang: Bauteil / ganzes Fenster / Glas |
| **Vorlauftemperatur** | Temperatur des Heizwassers, das zu den Heizkörpern fließt |
| **WDVS** | Wärmedämm-Verbundsystem: verklebte, verdübelte und verputzte Dämmplatten |
| **VHF** | vorgehängte hinterlüftete Fassade |
| **Wärmebrücke** | Stelle mit erhöhtem Wärmeabfluss |
| **WPB** | Worst Performing Building: Gebäude in den schlechtesten Effizienzklassen, teils Bonusförderung |
| **Zählerschrank (TAB-konform)** | Elektro-Anschlussschrank nach den Technischen Anschlussbedingungen des Netzbetreibers; bei WP und PV oft zu erneuern |

---

## 16. Mythen und Fakten

| Mythos | Fakt |
|---|---|
| „Wärmepumpen funktionieren im Altbau nicht.“ | Studien und Praxis zeigen effizienten Betrieb im Bestand, wenn die Vorlauftemperatur passt (≤ 55 °C) [dsb]. Oft reichen einzelne größere Heizkörper. |
| „Wärmepumpen brauchen Fußbodenheizung.“ | Nein. Ausreichend große Heizkörper genügen [dsb]. |
| „Bei Frost ist die Wärmepumpe nutzlos.“ | Luft-WP entziehen auch bei −7 °C und darunter effizient Wärme [dsb]. Nur Spitzen deckt gegebenenfalls der Heizstab. |
| „Gedämmte Häuser schimmeln.“ | Schimmel entsteht durch Wärmebrücken und fehlendes Lüften, nicht durch Dämmung an sich. Richtig gedämmt sind Innenoberflächen **wärmer** und das Schimmelrisiko **sinkt** [dsb Kellerdecke/Fenster + FW]. |
| „Wände müssen atmen.“ | Wände tauschen kaum Luft aus. Relevant ist der **Feuchtetransport** (Diffusion, Kapillarität). Den regelt die richtige Schichtfolge, nicht „Atmung“ [FW]. |
| „Dämmung rechnet sich nie.“ | Fassadenbeispiel: 10–12 J. Amortisation bei 40+ J. Lebensdauer [dsb]. Kellerdecke: 5–10 J. [dsb]. |
| „PV lohnt nur auf Süddächern.“ | Ost/West bringt gute Erträge und verteilt sie besser über den Tag [dsb]. |
| „Ohne Speicher lohnt PV nicht.“ | Die PV selbst amortisiert sich schneller als der Speicher. Ein Speicher lohnt nur bei passendem Profil [dsb]. |
| „Mit PV und Speicher bin ich autark.“ | Im Winter bleibt Netzbezug unvermeidbar [dsb]. |
| „Neue Fenster sind immer zuerst dran.“ | Ohne Fassadenkonzept drohen Wärmebrücken. Besser gemeinsam planen [dsb]. |
| „Förderung kann ich nachträglich beantragen.“ | Bei BAFA und KfW fast immer nein, der Antrag muss **vorher** gestellt werden [dsb]. (Ausnahme: Steuerbonus § 35c [FW].) |
| „Ein Energieberater ist zu teuer.“ | Der iSFP wird bezuschusst und bringt +5 % Förderung und doppelte förderfähige Kosten. Er amortisiert sich meist schon bei der ersten Maßnahme [dsb + FW]. |

---

## Weiterführend

- Einzeldateien mit allen Details: [Wärmepumpe](massnahmen/waermepumpe.md) · [Photovoltaik](massnahmen/photovoltaik.md) · [Fenstertausch](massnahmen/fenstertausch.md) · [Fassadendämmung](massnahmen/fassadendaemmung.md) · [Dachdämmung](massnahmen/dachdaemmung.md) · [Kellerdeckendämmung](massnahmen/kellerdeckendaemmung.md)
- Offizielle Stellen zur aktuellen Prüfung: BAFA (Einzelmaßnahmen Gebäudehülle, Energieberatung), KfW (Heizungsförderung 458, Effizienzhaus 261, Kredit 270), Bundesnetzagentur (Marktstammdatenregister, EEG-Vergütungssätze), dena-Energieeffizienz-Expertenliste, aktueller GEG-Text.
