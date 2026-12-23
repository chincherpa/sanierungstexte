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
17. [Beispielrechnungen](#17-beispielrechnungen)
18. [Sanierungsrechner: individuelle Fahrpläne erstellen](#18-sanierungsrechner-individuelle-fahrpläne-erstellen)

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

> Vereinfachte Modellrechnung [FW], orientiert am dsb-Beispielhaus (EFH Baujahr 1956, ungedämmt, alte Heizung) [dsb]. Sie zeigt Größenordnungen und ist keine Prognose. Die Prozentwerte sind pauschal angesetzt. Eine physikalisch gerechnete und auf den Verbrauch kalibrierte Variante desselben Hauses steht in [Kap. 17](#17-beispielrechnungen).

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

---

## 17. Beispielrechnungen

> Alle Rechnungen in diesem Kapitel beziehen sich, wo nicht anders angegeben, auf das **Beispielhaus EFH 1956** aus dem Rechner ([Eingabe](rechner/beispiele/efh_1956.toml), [Bericht](rechner/berichte/efh_1956.md)):
> 140 m² Wohnfläche, Außenwand 180 m² (U 1,4), oberste Geschossdecke 88 m² (U 1,0), Kellerdecke 88 m² (U 1,2), Fenster 28 m² (Uw 2,8), Gas-Niedertemperaturkessel von 1998, gemessener Verbrauch **24.000 kWh Gas/Jahr**, 3 Personen.
> Klima: 70 kKh/a Heizgradstunden, Normaußentemperatur −12 °C. Preise: Gas 11 ct, Haushaltsstrom 35 ct, Wärmepumpenstrom 26 ct, Einspeisung 7,86 ct/kWh.
> Die Zahlen wurden mit dem [Sanierungsrechner](#18-sanierungsrechner-individuelle-fahrpläne-erstellen) erzeugt bzw. nachgerechnet. Alle Rechnungen hier sind **[FW]**-Modellrechnungen, keine Prognosen.

### 17.1 Wie dick dämmen? Abnehmender Grenznutzen

Außenwand U = 1,4 W/(m²K), Dämmung WLG 035. Wärmeverlust pro m² Wand und Jahr = U × 70 kKh.

| Dämmstärke | U-Wert | Verlust kWh/(m²·a) | Einsparung durch die letzten 4 cm |
|---|---|---|---|
| 0 cm | 1,40 | 98,0 | – |
| 4 cm | 0,54 | 37,7 | 60,3 |
| 8 cm | 0,33 | 23,3 | 14,4 |
| 12 cm | 0,24 | 16,9 | 6,4 |
| **16 cm** | **0,19** | **13,2** | **3,7** ← BEG-Anforderung ≤ 0,20 erfüllt |
| 20 cm | 0,16 | 10,9 | 2,4 |
| 24 cm | 0,13 | 9,2 | 1,6 |
| 30 cm | 0,11 | 7,5 | 1,7 (für 6 cm) |

**Erkenntnisse:**
- Die **ersten 4 cm** sparen mehr als alle weiteren 26 cm zusammen. Deshalb ist bereits eine dünne Kerndämmung (Einblasdämmung) im zweischaligen Mauerwerk so wirksam.
- **Wirtschaftlich optimale Dämmstärke:** Mehr Dämmstoff kostet beim WDVS grob 2–2,5 €/(m²·cm) ⚠, für 4 cm also ca. 8–10 €/m². Eingesparte Wärme ist bei Gas (11 ct, Nutzungsgrad 0,82) ca. 13,4 ct/kWh wert. Bei 40 Jahren Lebensdauer ergibt sich:
  - 12 → 16 cm: 3,7 kWh × 40 J. × 0,134 € = **19,8 €/m²** Ersparnis gegenüber 8–10 € Mehrkosten → lohnt sich klar.
  - 16 → 20 cm: 2,4 × 40 × 0,134 = **12,9 €/m²** → lohnt sich noch.
  - 20 → 24 cm: 1,6 × 40 × 0,134 = **8,6 €/m²** → ungefähr Gleichstand.
- → Das Optimum liegt bei einer Wand dieses Typs bei etwa **16–22 cm**. Mehr bringt wirtschaftlich kaum etwas, kann aber bei steigenden Energiepreisen sinnvoll sein. Praktische Grenzen sind Dachüberstand, Laibungen und Grenzabstand.

### 17.2 Fenster: Verluste minus Sonnengewinne

Pro m² Fensterfläche und Heizperiode: Verlust = Uw × 70 kKh. Solarer Gewinn = g × 0,7 (Rahmen) × 0,6 (Verschattung) × 250 kWh/m².

| Fenster | Uw | g | Verlust | Gewinn | **Netto-Verlust kWh/(m²·a)** |
|---|---|---|---|---|---|
| Altes Isolierglas (1970er) | 2,8 | 0,75 | 196 | 79 | **117** |
| 2-fach-Wärmeschutzglas | 1,3 | 0,60 | 91 | 63 | **28** |
| 3-fach (Förderstandard) | 0,9 | 0,50 | 63 | 53 | **11** |
| 3-fach Passivhausfenster | 0,7 | 0,50 | 49 | 53 | **−4** (Energiegewinn!) |

**Erkenntnisse:**
- Der Tausch von altem Isolierglas zu 3-fach spart rechnerisch ca. **106 kWh pro m² Fenster** Nutzwärme. Bei 28 m² sind das ca. 3.000 kWh Nutzwärme bzw. 3.600 kWh Gas (ungekalibriert). Kalibriert (Kap. 17.4) bleiben ca. **1.600 kWh Gas ≈ 175 €/a**.
- Gemessen an Kosten von ca. 18.000 € ist der Fenstertausch rein energetisch die **unwirtschaftlichste** Hüllmaßnahme (≈ 31 ct je eingesparte kWh, Kap. 17.11). Er wird wegen **Komfort, Schallschutz, Einbruchschutz, Schimmelvermeidung** und als Teil der Fassadensanierung gemacht, nicht wegen der Amortisation.
- Bei südorientierten Fenstern kann ein höherer g-Wert wichtiger sein als ein minimal besserer Uw-Wert. Dafür braucht es dann aber **sommerlichen Wärmeschutz** (Verschattung).

### 17.3 Oberflächentemperatur und Schimmel

Innere Oberflächentemperatur: **θsi = θi − Rsi · U · (θi − θe)** mit Rsi = 0,13 m²K/W, θi = 20 °C.

| Bauteil | U | θsi bei −5 °C | θsi bei −12 °C | Bewertung |
|---|---|---|---|---|
| Altes Isolierglasfenster | 2,8 | 10,9 °C | 8,4 °C | **Kondensat** (Taupunkt bei 20 °C/50 % r. F. = 9,3 °C) |
| 2-fach-Wärmeschutzglas | 1,3 | 15,8 °C | 14,6 °C | ok |
| 3-fach | 0,9 | 17,1 °C | 16,3 °C | sehr gut, keine Kaltluftwalze |
| Ungedämmte Wand | 1,4 | 15,4 °C | 14,2 °C | Fläche ok, **Ecken 3–5 K kälter** |
| Gedämmte Wand | 0,2 | 19,4 °C | 19,2 °C | behaglich |

**Schimmelkriterium** (DIN 4108-2): Die Oberfläche muss bei −5 °C außen mindestens **12,6 °C** haben (fRsi ≥ 0,7), sonst steigt die Oberflächenfeuchte über 80 %.

**Folgerung:** Werden in einem ungedämmten Haus nur die Fenster getauscht, ist danach nicht mehr das Fenster, sondern die **Außenwandecke** (≈ 11–12 °C) die kälteste Stelle. Dort schlägt sich die Feuchte nieder. Das ist der physikalische Grund für die Regel „Fenster und Fassade zusammen planen, Lüftungskonzept erstellen“ (Kap. 4.5).

### 17.4 Kellerdecke und der Prebound-Effekt

Kellerdecke 88 m², U 1,2 → 12 cm WLG 035 → **U = 0,235**. Temperaturkorrektur Fx = 0,6 (unbeheizter Keller).

| Rechenweg | Einsparung |
|---|---|
| Ungekalibriert: ΔU × A × Fx × Gt = 0,965 × 88 × 0,6 × 70 | 3.568 kWh Nutzwärme ≈ 4.351 kWh Gas (**18 %** des Verbrauchs) |
| Kalibriert auf den echten Verbrauch (Rechner) | **1.328 kWh Gas (5,5 %)**, 146 €/a |
| dsb-Richtwert | 5–10 % [dsb] |

**Warum der Unterschied?** Unsanierte Häuser verbrauchen meist **deutlich weniger**, als sie nach Norm „bräuchten“. Räume werden nur teilweise beheizt, Temperaturen abgesenkt, Türen geschlossen gehalten. Dieser **Prebound-Effekt** liegt hier bei Faktor 0,49. Wer Einsparungen ungekalibriert aus dem Normbedarf rechnet, verspricht dem Eigentümer das **Doppelte bis Dreifache** der realen Ersparnis.

### 17.5 Kalibrierung Bedarf → Verbrauch

| Größe | Wert |
|---|---|
| Rohbedarf Heizwärme (Normrechnung) | 35.700 kWh = 255 kWh/(m²a) |
| Gemessen: 24.000 kWh Gas × 0,82 Nutzungsgrad − 2.250 kWh Warmwasser | 17.430 kWh |
| Kalibrierfaktor k | 17.430 / 35.700 = **0,49** |

Mit fortschreitender Sanierung verschwindet der Prebound-Effekt: Gut gedämmte Häuser verbrauchen etwa das, was berechnet wird. Der Rechner verwendet daher **Verbrauch ∝ Bedarf^β** mit β = 1 + ln k / ln(q_ist / 40) = **0,61**. Der Faktor steigt mit sinkendem Bedarf:

| Rohbedarf kWh/(m²a) | 255 (heute) | 150 | 100 | 60 | ≤ 40 |
|---|---|---|---|---|---|
| Faktor | 0,49 | 0,60 | 0,70 | 0,85 | 1,00 |

### 17.6 Heizlast, Vorlauftemperatur und JAZ

**Heizlast heute:** (H_T + H_V) × 32 K = 586 W/K × 32 K = 18,8 kW nach Normrechnung. Mit dem Kalibrierfaktor 0,49 ergibt sich **9,2 kW**.
Plausibilitätscheck über den Verbrauch: 17.430 kWh Heizwärme / 9,2 kW = **1.900 Vollbenutzungsstunden**. Das liegt im typischen Bereich von 1.800–2.200 h (Kap. 8.2).

**Vorlauftemperatur nach Heizkörpergleichung** (heute 70 °C bei 15 K Spreizung, WP-Spreizung 7 K):

```
Übertemperatur heute: 70 − 7,5 − 20 = 42,5 K
Übertemperatur neu:   42,5 × (Heizlast_neu / (Heizlast_heute × Heizkörperfaktor))^(1/1,3)
Vorlauf neu:          20 + Übertemperatur neu + 3,5
```

| Heizlast | Heizkörper wie heute | Heizkörper +20 % | JAZ (Luft-WP) |
|---|---|---|---|
| 9,2 kW (heute) | 66 °C | 60 °C | 2,3 / 2,7 |
| 8,4 kW (nach Fenstern) | 63 °C | 58 °C | 2,5 / 2,8 |
| 6,1 kW (+ Fassade) | 55 °C | 50 °C | 3,1 / 3,3 |
| 4,8 kW (+ Dach + Keller) | 49 °C | 46 °C | 3,4 / 3,6 |

Mit hydraulischem Abgleich jeweils noch ca. 3 K weniger. **Erkenntnis:** Fassadendämmung oder größere Heizkörper machen aus einer mäßigen (JAZ 2,3) eine gute Wärmepumpe (JAZ > 3,3). Schon **+20 % Heizfläche** in den kritischen Räumen bringen ca. 5–6 K weniger Vorlauf.

### 17.7 Wärmepumpe: Ersparnis hängt am Gaspreis

Wärmepumpe allein (ohne Hüllmaßnahmen, mit +20 % Heizflächen): Gas 24.000 kWh → Strom 7.188 kWh (Heizung + Warmwasser).

| Gaspreis | Ersparnis Jahr 1 | Dynamische Amortisation (Eigenanteil 19.520 €) |
|---|---|---|
| 9 ct | 471 € | 21 J. |
| **11 ct** | **951 €** | **15 J.** |
| 13 ct | 1.431 € | 12 J. |
| 15 ct | 1.911 € | 9 J. |

Die Ersparnis enthält auch die wegfallende Gas-Grundgebühr und die Schornsteinfegerkosten, abzüglich der Kosten für den WP-Zähler und die Wartung.

**CO₂-Preis als Treiber** ⚠: Erdgas verursacht direkt ca. 0,2 kg CO₂/kWh. Jede **50 €/t CO₂-Preis** verteuern Gas um ca. **1 ct/kWh netto** (≈ 1,2 ct brutto). Mit dem europäischen Emissionshandel für Gebäude (ETS 2, geplant ab 2027/2028) sind deutlich höhere CO₂-Preise möglich. Damit rutscht die Amortisation schnell von 15 in Richtung 10 Jahre.

### 17.8 Heizungsförderung: vier Haushalte, eine Wärmepumpe

Kosten 36.020 € (Gerät, Zählerschrank, Heizkörper, Abgleich), förderfähig max. 30.000 €. Sätze nach Kap. 5.3 ⚠.

| Fall | Boni | Satz | Zuschuss | Eigenanteil |
|---|---|---|---|---|
| A: Vermieter | Grund 30 % + Effizienz 5 % | 35 % | 10.500 € | 25.520 € |
| B: Selbstnutzer, Gasheizung raus | 30 + 20 + 5 | 55 % | **16.500 €** | 19.520 € |
| C: wie B, zvE ≤ 40.000 € | 30 + 20 + 30 + 5 = 85 → Deckel | 70 % | **21.000 €** | 15.020 € |
| D: wie B, aber synthetisches Kältemittel | 30 + 20 | 50 % | 15.000 € | 21.020 € |

Bei 80 % Höchstsatz (dsb-Angabe 2026) stiege Fall C auf 24.000 €. Die Kosten **über 30.000 €** (hier 6.020 €) trägt der Eigentümer in jedem Fall selbst. Deshalb Umfeldmaßnahmen und Gerätepreis kritisch prüfen.

### 17.9 Der iSFP und der Förderdeckel

Fassade (32.400 €) und Fenster (18.200 €), zusammen 50.600 €:

| Variante | Rechnung | Zuschuss |
|---|---|---|
| Ohne iSFP, beides im selben Jahr | min(50.600; 30.000) × 15 % | 4.500 € |
| Ohne iSFP, auf zwei Jahre verteilt | 30.000 × 15 % + 18.200 × 15 % | 7.230 € |
| **Mit iSFP, selbes Jahr** | min(50.600; 60.000) × 20 % | **10.120 €** |
| iSFP-Kosten (Eigenanteil nach Zuschuss) | 1.300 € − 650 € | −650 € |

→ Der iSFP bringt hier **+5.620 €** gegenüber der ungünstigsten und **+2.240 €** gegenüber der geschickt verteilten Variante ohne iSFP. Über alle vier Hüllmaßnahmen des Beispielhauses (62.920 €) beträgt die Hüllförderung mit iSFP **12.584 €**. Ohne iSFP wären es selbst bei optimaler Verteilung auf mehrere Jahre nur ca. 9.400 €.

**Faustregel:** Ab ca. 15.000 € Hüllinvestition rechnet sich der iSFP fast immer. Ab 30.000 € pro Jahr ist er wegen des Deckels praktisch Pflicht.

### 17.10 BAFA-Zuschuss oder Steuerbonus § 35c?

Fassade 32.400 €, Selbstnutzer:

| Weg | Betrag | Zeitpunkt | Bedingungen |
|---|---|---|---|
| BAFA ohne iSFP | 30.000 × 15 % = 4.500 € | nach Umsetzung | Antrag vorher, EEE |
| **BAFA mit iSFP** | 32.400 × 20 % = **6.480 €** | nach Umsetzung | Antrag vorher, iSFP |
| **§ 35c EStG** | 32.400 × 20 % = **6.480 €** | verteilt auf 3 Steuerjahre (7 % / 7 % / 6 %) | kein Antrag vorher; ausreichend Steuerlast; Fachunternehmerbescheinigung |

→ Ohne iSFP ist § 35c hier **1.980 € besser**. Mit iSFP sind beide gleich hoch, der Zuschuss kommt aber schneller und hängt nicht von der Steuerlast ab. § 35c ist die Rettung, wenn der **Förderantrag vergessen** wurde. Beide Wege für dieselbe Maßnahme zu kombinieren, ist ausgeschlossen.

### 17.11 Kosten der eingesparten Kilowattstunde (Priorisierung)

**Formel:** (Eigenanteil − Ohnehin-Kosten) / (eingesparte kWh/a × Lebensdauer). Kalibriert, jede Maßnahme allein auf den Ist-Zustand:

| Maßnahme | Eigenanteil | Einsparung kWh Gas/a | Lebensdauer | **ct je kWh** | Urteil (Gas kostet 11 ct) |
|---|---|---|---|---|---|
| Fassade (mit 12.000 € Ohnehin-Kosten) | 25.920 € | 6.766 | 40 J. | **5,1** | sehr wirtschaftlich |
| Oberste Geschossdecke | 4.224 € | 1.608 | 40 J. | **6,6** | sehr wirtschaftlich |
| Fassade (ohne Ohnehin-Kosten) | 25.920 € | 6.766 | 40 J. | **9,6** | wirtschaftlich |
| Kellerdecke | 5.632 € | 1.328 | 35 J. | **12,1** | etwa neutral, Komfortgewinn |
| Fenster | 14.560 € | 1.585 | 30 J. | **30,6** | energetisch unwirtschaftlich |

Die Methode ist unabhängig vom Energiepreisszenario: Man vergleicht die Kosten einer **gesparten** kWh mit dem Preis einer **gekauften** kWh. Bei einer Wärmepumpe im Haus ist die gesparte kWh Wärme nur ca. 26 ct / JAZ ≈ 7–9 ct wert. Dämmung **nach** dem Wärmepumpeneinbau rechnet sich deshalb langsamer.

### 17.12 Ohnehin-Kosten und dynamische Amortisation

Fassadendämmung, Eigenanteil 25.920 €, Ersparnis 744 €/a im ersten Jahr:

| Annahme | Amortisation |
|---|---|
| Statisch, ohne Ohnehin-Kosten (25.920 / 744) | 34,8 J. |
| Dynamisch, Gas +0 %/a, Zins 0 % | 35 J. |
| **Dynamisch, Gas +4 %/a, Zins 2 %** (Standard) | **28 J.** |
| Dynamisch, Gas +7 %/a, Zins 2 % | 22 J. |
| **Mit 12.000 € Ohnehin-Kosten** (Putz/Anstrich ohnehin fällig), statisch | **18,7 J.** |
| Mit Ohnehin-Kosten, dynamisch (Standard) | **17 J.** |

→ **Ohnehin-Kosten sind der größte Hebel.** Eine Fassade dämmt man, wenn sie ohnehin saniert werden muss, und ein Dach, wenn es ohnehin neu gedeckt wird. Dann halbiert sich die Amortisationszeit.

### 17.13 PV-Anlage: Größe und Speicher

Nach der Sanierung: Haushalt 3.500 kWh + Wärmepumpe 2.590 kWh. Wegen der Gleichzeitigkeit (Heizstrom fällt im Winter an) ist die PV-taugliche Last ≈ 4.850 kWh. Kosten: 1.500 € + 1.300 €/kWp + 600 €/kWh Speicher ⚠.

| kWp | Speicher | Ertrag kWh | Eigenverbrauch | Autarkie | Wert €/a | Kosten | Amortisation (statisch) |
|---|---|---|---|---|---|---|---|
| 5 | – | 4.750 | 28 % | 28 % | 705 € | 8.000 € | 12,8 J. |
| 5 | 5 kWh | 4.750 | 54 % | 53 % | 1.006 € | 11.000 € | 12,3 J. |
| **9** | **–** | **8.550** | **20 %** | **35 %** | **1.092 €** | **13.200 €** | **13,8 J.** |
| 9 | 5 kWh | 8.550 | 43 % | 75 %* | 1.568 € | 16.200 € | **11,5 J.** |
| 9 | 10 kWh | 8.550 | 43 % | 75 %* | 1.568 € | 19.200 € | 14,0 J. |
| 12 | – | 11.400 | 17 % | 39 % | 1.367 € | 17.100 € | 14,3 J. |

\* Autarkie im Modell auf 75 % begrenzt (Winterlücke).

**Erkenntnisse:**
- Ein **kleiner Speicher** (ca. 1 kWh je 1.000 kWh Jahresverbrauch) kann sich lohnen. Ein **großer** Speicher verbessert die Autarkie kaum noch, kostet aber weiter.
- Jede selbst genutzte kWh ist 26–35 ct wert, jede eingespeiste nur 7,86 ct. Die Wirtschaftlichkeit hängt am **Eigenverbrauch**, nicht an der Größe.
- Eine größere Anlage lohnt sich mit E-Auto oder dynamischem Tarif und Energiemanagement (HEMS).

### 17.14 Reihenfolge: Wärmepumpe zuerst oder Hülle zuerst?

Gleiche sechs Maßnahmen, gleicher Endzustand, zwei Reihenfolgen (Betrachtung 2027–2051):

| | **A: Wärmepumpe zuerst** (auto, Heizung 29 Jahre alt) | **B: Hülle zuerst**, WP 2031 |
|---|---|---|
| Größe Wärmepumpe | 10 kW | 6 kW |
| Kosten Wärmepumpe | 36.020 € | 32.020 € |
| JAZ beim Einbau / am Ende | 2,9 / 3,8 | 3,8 / 3,8 |
| Eigenanteil gesamt | 83.056 € | 79.056 € |
| Energiekostenersparnis über 25 Jahre | 115.165 € | 107.630 € |
| Saldo 2051 (Ersparnis − Eigenanteil) | **+43.459 €** | +39.924 € |
| CO₂-Einsparung über 25 Jahre | **127 t** | 115 t |
| Endzustand | Klasse A+, 2.588 kWh Strom/a, 1.338 €/a | identisch |

**Erkenntnisse:**
- Die frühe Wärmepumpe **verdrängt früher Gas** und gewinnt über 25 Jahre trotz größerem Gerät. Ein Teil des Vorteils kommt auch daher, dass Plan A drei Jahre früher fertig ist.
- **Aber:** Die 10-kW-Wärmepumpe ist am Ende fast doppelt so groß wie nötig (Bedarf 5,6 kW). Ohne gut modulierendes Gerät taktet sie und verschleißt schneller. Der Rechner warnt davor.
- **Praxisregel:** Ist die alte Heizung noch intakt, lohnt Hülle zuerst (kleinere, effizientere WP, weniger Investition). Ist sie am Ende, dann zuerst die Wärmepumpe, aber modulierend auslegen und günstige Hüllmaßnahmen (Keller, oberste Decke) im selben oder nächsten Jahr nachziehen.

### 17.15 CO₂-Bilanz des Beispielhauses

| Zustand | Rechnung | CO₂ t/a |
|---|---|---|
| Heute | 24.000 kWh Gas × 0,24 + 3.500 kWh Strom × 0,38 | **7,1** |
| Nach Wärmepumpe | 7.188 kWh × 0,38 + 3.500 × 0,38 | 4,1 |
| Nach allen Hüllmaßnahmen | 2.588 kWh × 0,38 + 3.500 × 0,38 | 2,3 |
| Plus PV (Netzstrom sinkt) | Netzbezug ≈ 4.450 kWh × 0,38 | **1,7** |

Reduktion um **76 %**. Mit sinkendem CO₂-Faktor des Strommixes (Ausbau der Erneuerbaren) sinkt der Restwert in den kommenden Jahren automatisch weiter, beim Gaskessel nicht.

### 17.16 Gesamtfahrplan Beispielhaus (Ergebnis des Rechners)

| Nr | Jahr | Maßnahme | Investition | Förderung | Eigenanteil | Endenergie danach | Klasse |
|---|---|---|---|---|---|---|---|
| 1 | 2027 | Wärmepumpe 10 kW | 36.020 € | 16.500 € | 19.520 € | 7.188 kWh Strom | A |
| 2 | 2028 | Fenstertausch | 18.200 € | 3.640 € | 14.560 € | 6.430 kWh | A |
| 3 | 2028 | Fassadendämmung 16 cm | 32.400 € | 6.480 € | 25.920 € | 3.849 kWh | A+ |
| 4 | 2029 | Oberste Geschossdecke 24 cm | 5.280 € | 1.056 € | 4.224 € | 3.173 kWh | A+ |
| 5 | 2029 | Kellerdecke 12 cm | 7.040 € | 1.408 € | 5.632 € | 2.588 kWh | A+ |
| 6 | 2029 | PV 9 kWp | 13.200 € | – | 13.200 € | 2.588 kWh | A+ |
| | | **Summe** (inkl. iSFP 650 €) | **112.140 €** | **29.084 €** | **83.706 €** | | |

Energiekosten sinken von **4.445 €/a auf 1.338 €/a** (inkl. Haushaltsstrom, heutige Preise). Ab **2045** liegt der Eigentümer kumuliert im Plus. Vollständiger Bericht: [rechner/berichte/efh_1956.md](rechner/berichte/efh_1956.md).

---

## 18. Sanierungsrechner: individuelle Fahrpläne erstellen

Im Ordner [`rechner/`](rechner/) liegt ein Python-Werkzeug, das aus einer Hausbeschreibung einen vollständigen Sanierungsfahrplan als Markdown erzeugt. Details stehen in der [Anleitung](rechner/README.md).

```bash
cd rechner
python -m sanierungsrechner beispiele/efh_1956.toml -o berichte/efh_1956.md          # Reihenfolge laut Datei
python -m sanierungsrechner beispiele/efh_1956.toml --auto -o berichte/variante.md    # automatisch optimiert
```

### 18.1 Was der Rechner liefert

1. **Ist-Analyse:** Wärmeverluste je Bauteil (Tabelle mit Anteilen), Heizwärmebedarf, Endenergie, Effizienzklasse, Heizlast, Vorlauftemperatur, CO₂, Kosten. Kalibriert auf den gemessenen Verbrauch.
2. **Einzelbewertung:** jede Maßnahme allein mit Investition, Förderung, Ersparnis, Kosten je eingesparter kWh und Amortisation.
3. **Fahrplan:** Reihenfolge (manuell oder automatisch nach Kap. 4 und 17.14), Jahre nach Budget, Förderung inklusive iSFP-Bonus und Jahresdeckel.
4. **Entwicklung der Kennwerte** nach jedem Schritt (Klasse, Heizlast, Vorlauf, JAZ, CO₂, Kosten).
5. **Detailblatt je Maßnahme** mit Technik, Förderbausteinen, § 35c-Alternative und Hinweisen (Lüftungskonzept, Fensterposition, Dampfbremse, Schall …).
6. **Wirtschaftlichkeit über 25 Jahre** gegen „Nichts tun“, mit Teuerung und Ohnehin-Kosten.
7. **Warnungen**, z. B. Wärmepumpe nach Abschluss überdimensioniert, PV vor Dachsanierung, Förderdeckel erreicht, U-Wert verfehlt die Förderanforderung.

### 18.2 Vom Hausbesuch zum Fahrplan

| Schritt | Was erfassen | Wohin in der Eingabedatei |
|---|---|---|
| 1. Grunddaten | Baujahr, Wohnfläche, Geschosse, Haustyp, Keller/Dach beheizt? | `[haus]` |
| 2. Verbrauch | Gas/Öl der letzten 3 Jahre (witterungsbereinigt), Haushaltsstrom | `[verbrauch]`, `strom_haushalt_kwh` |
| 3. Flächen | aus Plänen oder Aufmaß (Lidar-Scan) | `[flaechen]` |
| 4. Bauteile | Aufbauten → U-Werte (sonst Typologie nach Baujahr) | `[u_werte]` |
| 5. Heizung | Träger, Art, Baujahr, Abgleich vorhanden? | `[heizung]` |
| 6. Vorlauf-Selbsttest | Vorlauf an kaltem Tag auf 55 °C begrenzen, reicht es? | `vorlauf_ist` |
| 7. Haushalt | Personen, Einkommen (Bonus), Selbstnutzer, E-Auto | `[haus]` |
| 8. Wünsche und Zwänge | ohnehin fällige Sanierungen, Budget, Startjahr | `ohnehin_kosten`, `[fahrplan]` |
| 9. Maßnahmen | Varianten anlegen, rechnen, vergleichen | `[[massnahme]]` |
| 10. Angebote | echte Preise eintragen, final rechnen | `kosten = …` |

### 18.3 Typische Variantenvergleiche

- **Reihenfolge:** `--auto` gegen `--manuell` (Kap. 17.14)
- **Dämmstärke:** `daemmstaerke_cm = 12 / 16 / 20` (Kap. 17.1)
- **iSFP ja/nein:** `isfp = true/false` (Kap. 17.9)
- **Budget:** `budget_pro_jahr = 15000 / 30000`: verschiebt Maßnahmen und nutzt den Förderdeckel mehrerer Jahre
- **Wärmepumpenquelle:** `quelle = "luft" / "sole"`
- **Heizflächen:** `heizkoerper_faktor = 1.0 / 1.3` (Kap. 17.6)
- **PV:** `kwp`, `speicher_kwh` (Kap. 17.13)
- **Preisszenarien:** `[parameter.preise] gas_ct`, `[parameter.teuerung] gas` (Kap. 17.7, 17.12)
- **Förderszenario:** `[parameter.foerderung] heizung_max_satz = 0.80`

### 18.4 Grenzen

Vereinfachtes Ein-Zonen-Heizperiodenverfahren. Wärmebrücken, Verschattung und Feuchte werden pauschal behandelt. JAZ und PV-Eigenverbrauch beruhen auf empirischen Näherungen. Die Förderlogik ist vereinfacht und muss aktuell gehalten werden (`parameter.py`). Der Rechner eignet sich zur **Vorbereitung, Priorisierung und Kommunikation**. Für Förderanträge sind ein iSFP und eine Heizlastberechnung durch einen Energieeffizienz-Experten nötig.

---

## Weiterführend

- Einzeldateien mit allen Details: [Wärmepumpe](massnahmen/waermepumpe.md) · [Photovoltaik](massnahmen/photovoltaik.md) · [Fenstertausch](massnahmen/fenstertausch.md) · [Fassadendämmung](massnahmen/fassadendaemmung.md) · [Dachdämmung](massnahmen/dachdaemmung.md) · [Kellerdeckendämmung](massnahmen/kellerdeckendaemmung.md)
- Offizielle Stellen zur aktuellen Prüfung: BAFA (Einzelmaßnahmen Gebäudehülle, Energieberatung), KfW (Heizungsförderung 458, Effizienzhaus 261, Kredit 270), Bundesnetzagentur (Marktstammdatenregister, EEG-Vergütungssätze), dena-Energieeffizienz-Expertenliste, aktueller GEG-Text.
- Sanierungsrechner mit Beispielen: [rechner/README.md](rechner/README.md)
