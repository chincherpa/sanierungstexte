export type Rolle = "bauherr" | "berater" | "handwerk" | "foerderstelle" | "netz";
export type Bereich = "alle" | "huelle" | "heizung" | "optimierung" | "pv" | "isfp" | "bafa" | "kfw" | "einkommen";

export const ROLLEN: Record<Rolle, { name: string; kurz: string; farbe: string; beschreibung: string }> = {
  bauherr: { name: "Du (Bauherr)", kurz: "Bauherr", farbe: "sky", beschreibung: "Entscheidet, beauftragt, stellt die Anträge (oder bevollmächtigt), bezahlt und weist nach." },
  berater: { name: "Energieberater (EEE)", kurz: "Energieberater", farbe: "violet", beschreibung: "Energieeffizienz-Experte von der dena-Liste: iSFP, technische Projektbeschreibung, Baubegleitung, Nachweise." },
  handwerk: { name: "Fachunternehmen", kurz: "Fachbetrieb", farbe: "amber", beschreibung: "Plant im Detail, liefert Angebote mit technischen Werten, führt aus, bestätigt die Umsetzung." },
  foerderstelle: { name: "Förderstelle (BAFA / KfW)", kurz: "BAFA/KfW", farbe: "emerald", beschreibung: "Prüft den Antrag, sagt die Förderung zu und zahlt nach dem Nachweis aus." },
  netz: { name: "Netzbetreiber & Behörden", kurz: "Netz/Behörde", farbe: "slate", beschreibung: "Netzanschluss für WP und PV, Zählerwechsel, Marktstammdatenregister, Wasserbehörde, Schornsteinfeger." },
};

export interface Aufgabe {
  rolle: Rolle;
  text: string;
  detail?: string;
  bereiche: Bereich[];
  kritisch?: boolean;
}

export interface Phase {
  id: string;
  titel: string;
  dauer: string;
  ziel: string;
  aufgaben: Aufgabe[];
}

export const PHASEN: Phase[] = [
  {
    id: "orientierung", titel: "Orientierung & Bestandsaufnahme", dauer: "1–2 Wochen", ziel: "Klarheit über Haus, Ziele und Budget",
    aufgaben: [
      { rolle: "bauherr", text: "Verbräuche der letzten 3 Jahre (Gas/Öl/Strom) zusammenstellen", bereiche: ["alle"] },
      { rolle: "bauherr", text: "Unterlagen sammeln: Baupläne, Wohnfläche, Energieausweis, Schornsteinfeger-Protokoll, Heizungsdaten", bereiche: ["alle"] },
      { rolle: "bauherr", text: "Ziele festlegen: Kosten senken, Komfort, Klima, Wertsteigerung, Dachausbau, E-Auto?", bereiche: ["alle"] },
      { rolle: "bauherr", text: "Budget und Finanzierungsrahmen klären (Eigenkapital, KfW-Ergänzungskredit 358/359)", bereiche: ["alle"] },
      { rolle: "bauherr", text: "Einkommensnachweis vorbereiten: Steuerbescheide des 2. und 3. Jahres vor Antragstellung", detail: "Für den 30-%-Einkommensbonus der KfW zählt das durchschnittliche zu versteuernde Haushaltseinkommen (≤ 40.000 €).", bereiche: ["einkommen"] },
    ],
  },
  {
    id: "beratung", titel: "Energieberatung & Sanierungsfahrplan", dauer: "3–8 Wochen", ziel: "Fachlicher Gesamtplan (iSFP) und 5 % Extra-Förderung",
    aufgaben: [
      { rolle: "bauherr", text: "Energieeffizienz-Experten (EEE) auswählen und beauftragen", detail: "Liste: energie-effizienz-experten.de. 2–3 Berater anfragen, auf Erfahrung mit Altbau und Baubegleitung achten.", bereiche: ["huelle", "optimierung", "isfp"], kritisch: true },
      { rolle: "berater", text: "Zuschuss für die Energieberatung (BAFA „EBW“) beantragen – vor Beginn der Beratung", detail: "50 % des Honorars, max. 650 € (EFH/ZFH). Der Berater stellt den Antrag und zieht den Zuschuss meist direkt vom Honorar ab.", bereiche: ["isfp"] },
      { rolle: "berater", text: "Vor-Ort-Begehung, Gebäudeaufnahme, Energiebilanz", bereiche: ["isfp"] },
      { rolle: "berater", text: "Individuellen Sanierungsfahrplan (iSFP) erstellen und im Gespräch erläutern", detail: "Der iSFP bringt 15 Jahre lang +5 % Förderung auf alle Hüllmaßnahmen und verdoppelt die förderfähigen Kosten auf 60.000 € pro Jahr.", bereiche: ["isfp"] },
      { rolle: "bauherr", text: "Fahrplan prüfen, Reihenfolge und erste Schritte festlegen", bereiche: ["alle"] },
    ],
  },
  {
    id: "angebote", titel: "Planung & Angebote", dauer: "4–10 Wochen", ziel: "Vergleichbare Angebote mit allen technischen Werten",
    aufgaben: [
      { rolle: "berater", text: "Fachplanung / Leistungsverzeichnis erstellen (optional, 50 % gefördert)", detail: "Fachplanung und Baubegleitung werden mit 50 % bezuschusst (max. 5.000 € förderfähige Kosten pro Jahr im EFH).", bereiche: ["huelle"] },
      { rolle: "handwerk", text: "Raumweise Heizlastberechnung nach DIN EN 12831", bereiche: ["heizung", "optimierung"], kritisch: true },
      { rolle: "handwerk", text: "Angebote mit allen technischen Werten erstellen (U-Werte, Uw, JAZ, kWp …)", bereiche: ["alle"] },
      { rolle: "bauherr", text: "2–3 Angebote je Gewerk einholen und Leistungsumfang angleichen", detail: "Nutze den Angebots-Check unten. Typische Lücken: Gerüst, Zählerschrank, Entsorgung, Laibungen, Abgleich.", bereiche: ["alle"] },
      { rolle: "berater", text: "Angebote auf Förderfähigkeit prüfen", bereiche: ["huelle", "optimierung"] },
    ],
  },
  {
    id: "antrag", titel: "Vertrag & Förderantrag", dauer: "1–6 Wochen", ziel: "Förderzusage, bevor es losgeht",
    aufgaben: [
      { rolle: "bauherr", text: "Vertrag nur mit aufschiebender oder auflösender Bedingung unterschreiben", detail: "Formulierung z. B.: „Dieser Vertrag wird erst mit Zugang der Förderzusage wirksam.“ Ein Vertrag ohne Bedingung gilt als Vorhabenbeginn – Förderung weg!", bereiche: ["bafa", "kfw"], kritisch: true },
      { rolle: "berater", text: "Technische Projektbeschreibung (TPB) erstellen – du erhältst eine TPB-ID", bereiche: ["bafa"] },
      { rolle: "bauherr", text: "BAFA-Antrag im Förderportal stellen (oder Berater bevollmächtigen)", detail: "Für Gebäudehülle und Heizungsoptimierung. Erst nach Antragstellung mit der Umsetzung beginnen.", bereiche: ["bafa"], kritisch: true },
      { rolle: "handwerk", text: "„Bestätigung zum Antrag“ (BzA) für die Wärmepumpe ausstellen", detail: "Durch das Fachunternehmen oder einen Energieeffizienz-Experten.", bereiche: ["kfw"] },
      { rolle: "bauherr", text: "KfW-Antrag (Programm 458) im Portal „Meine KfW“ stellen", detail: "Mit BzA-ID und Vertrag. Optional zusätzlich Ergänzungskredit 358/359 bei der Hausbank.", bereiche: ["kfw"], kritisch: true },
      { rolle: "foerderstelle", text: "Zuwendungsbescheid (BAFA) bzw. Zusage (KfW) erteilen", bereiche: ["bafa", "kfw"] },
      { rolle: "netz", text: "Wasserrechtliche Genehmigung für Erdsonde/Brunnen", bereiche: ["heizung"] },
    ],
  },
  {
    id: "umsetzung", titel: "Umsetzung", dauer: "Tage bis Wochen je Maßnahme", ziel: "Fachgerechte Ausführung, gut dokumentiert",
    aufgaben: [
      { rolle: "handwerk", text: "Ausführung nach Angebot und anerkannten Regeln der Technik", bereiche: ["alle"] },
      { rolle: "berater", text: "Baubegleitung: Kontrolle kritischer Details (Anschlüsse, Dampfbremse, Fensterlage)", bereiche: ["huelle"] },
      { rolle: "bauherr", text: "Fotos aller Schichten vor dem Verschließen machen (Dämmstärke, Etiketten, Dampfbremse)", bereiche: ["huelle"] },
      { rolle: "handwerk", text: "Inbetriebnahme, hydraulischer Abgleich mit Protokoll, Einweisung", bereiche: ["heizung", "optimierung"] },
      { rolle: "netz", text: "Netzanmeldung WP/PV, Zählerwechsel, ggf. § 14a-Steuerbox", bereiche: ["heizung", "pv"] },
      { rolle: "bauherr", text: "Abnahme mit Protokoll; Rechnungen unbar bezahlen (Pflicht für § 35c)", bereiche: ["alle"] },
      { rolle: "netz", text: "Schornsteinfeger: Stilllegung/Abmeldung der alten Feuerstätte", bereiche: ["heizung"] },
    ],
  },
  {
    id: "nachweis", titel: "Nachweis & Auszahlung", dauer: "4–12 Wochen", ziel: "Geld auf dem Konto",
    aufgaben: [
      { rolle: "handwerk", text: "Fachunternehmererklärung und aufgeschlüsselte Rechnungen liefern", bereiche: ["alle"] },
      { rolle: "berater", text: "Technischer Projektnachweis (TPN) für das BAFA", bereiche: ["bafa"] },
      { rolle: "bauherr", text: "Verwendungsnachweis beim BAFA einreichen (fristgerecht!)", bereiche: ["bafa"], kritisch: true },
      { rolle: "handwerk", text: "„Bestätigung nach Durchführung“ (BnD) für die KfW", bereiche: ["kfw"] },
      { rolle: "bauherr", text: "Nachweise in „Meine KfW“ hochladen (Rechnungen, BnD, ggf. Einkommensnachweis)", bereiche: ["kfw"], kritisch: true },
      { rolle: "foerderstelle", text: "Prüfung und Auszahlung des Zuschusses", bereiche: ["bafa", "kfw"] },
      { rolle: "bauherr", text: "PV im Marktstammdatenregister eintragen (binnen 1 Monat)", bereiche: ["pv"], kritisch: true },
    ],
  },
  {
    id: "betrieb", titel: "Betrieb & Optimierung", dauer: "laufend", ziel: "Die versprochene Einsparung auch erreichen",
    aufgaben: [
      { rolle: "bauherr", text: "Verbräuche monatlich ablesen; bei der WP die echte JAZ ermitteln", bereiche: ["alle"] },
      { rolle: "handwerk", text: "Heizkurve nach dem ersten Winter nachjustieren", bereiche: ["heizung", "optimierung", "huelle"] },
      { rolle: "bauherr", text: "Lüftungsverhalten an die dichtere Hülle anpassen (Hygrometer, Stoßlüften)", bereiche: ["huelle"] },
      { rolle: "handwerk", text: "Wartung: WP jährlich, PV-Sichtprüfung, Fensterbeschläge", bereiche: ["heizung", "pv", "huelle"] },
      { rolle: "bauherr", text: "Nächsten Schritt laut Fahrplan vorbereiten – iSFP-Bonus gilt 15 Jahre", bereiche: ["isfp"] },
      { rolle: "bauherr", text: "Energieausweis aktualisieren lassen (Wertsteigerung bei Verkauf/Vermietung)", bereiche: ["alle"] },
    ],
  },
];

export const FOERDER_REGELN = [
  { titel: "Erst Antrag, dann Auftrag", text: "Antrag vor Vorhabenbeginn. Ein unterschriebener Vertrag ohne aufschiebende/auflösende Bedingung gilt bereits als Beginn – die Förderung ist dann verloren.", wichtig: true },
  { titel: "Fachunternehmen statt Eigenleistung", text: "Gefördert wird nur die Ausführung durch Fachbetriebe. Eigenleistung: allenfalls Material.", wichtig: false },
  { titel: "Keine Doppelförderung", text: "Pro Maßnahme entweder BAFA/KfW-Zuschuss oder Steuerbonus § 35c – nicht beides.", wichtig: false },
  { titel: "Fristen einhalten", text: "Umsetzung innerhalb des Bewilligungszeitraums, Nachweise fristgerecht einreichen (BAFA meist 24, KfW 36 Monate – prüfen).", wichtig: true },
  { titel: "Unbar bezahlen", text: "Überweisung statt Bargeld – Voraussetzung für Förderung und Steuerbonus.", wichtig: false },
];

export const GLOSSAR: [string, string][] = [
  ["iSFP", "Individueller Sanierungsfahrplan. Gesamtplan vom Energieberater; bringt +5 % Förderung und doppelte förderfähige Kosten."],
  ["EEE", "Energieeffizienz-Experte, gelistet bei der dena. Pflicht für BAFA-Hüllanträge."],
  ["TPB / TPN", "Technische Projektbeschreibung (vor dem Antrag) und Technischer Projektnachweis (danach) – vom EEE."],
  ["BzA / BnD", "Bestätigung zum Antrag / nach Durchführung – Nachweise für die KfW-Heizungsförderung."],
  ["U-Wert", "Wärmedurchgang eines Bauteils in W/(m²K). Je kleiner, desto besser gedämmt."],
  ["JAZ", "Jahresarbeitszahl der Wärmepumpe: kWh Wärme je kWh Strom. Gut ab 3,5."],
  ["Vorlauftemperatur", "Temperatur des Heizwassers. Unter 55 °C, besser unter 45 °C, ist ideal für Wärmepumpen."],
  ["Ohnehin-Kosten", "Kosten, die auch ohne energetische Verbesserung anfallen würden (z. B. neuer Putz) – sie verkürzen die Amortisation."],
  ["Prebound-Effekt", "Unsanierte Häuser verbrauchen oft weniger als berechnet. Der Rechner kalibriert auf deinen echten Verbrauch."],
  ["§ 35c EStG", "Steuerbonus: 20 % der Kosten über 3 Jahre von der Steuerschuld abziehbar – Alternative zum Zuschuss."],
];
