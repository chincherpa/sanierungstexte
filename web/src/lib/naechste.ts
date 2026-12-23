import type { Eingabe, Ergebnis } from "../engine/fahrplan";
import { KATEGORIE } from "../engine/massnahmen";
import { eur } from "../engine/format";
import type { Bereich, Rolle } from "../content/ablauf";

export interface NaechsterSchritt { titel: string; text: string; rolle: Rolle; dringend?: boolean; link?: { href: string; label: string } }

export function bereiche(e: Eingabe, r: Ergebnis): Set<Bereich> {
  const b = new Set<Bereich>(["alle"]);
  for (const s of r.schritte) {
    const k = KATEGORIE[s.u.m.typ];
    b.add(k);
    if (k === "huelle" || k === "optimierung") b.add("bafa");
    if (k === "heizung") b.add("kfw");
  }
  if (e.isfp !== "nein") b.add("isfp");
  if (e.haus.einkommensbonus && b.has("kfw")) b.add("einkommen");
  return b;
}

export function naechsteSchritte(e: Eingabe, r: Ergebnis, isfpVorteil: number): NaechsterSchritt[] {
  const out: NaechsterSchritt[] = [];
  const kats = new Set(r.schritte.map((s) => KATEGORIE[s.u.m.typ]));
  const ersterJahr = r.schritte[0]?.jahr;
  const erste = r.schritte.filter((s) => s.jahr === ersterJahr);
  const huelle = kats.has("huelle") || kats.has("optimierung");
  const ohneAngebot = r.schritte.filter((s) => !s.u.ausAngebot);

  if (!r.schritte.length) {
    return [
      { titel: "Maßnahmen auswählen", text: "Klicke oben die Maßnahmen an, die dich interessieren – auch ohne Angebot bekommst du Richtwerte.", rolle: "bauherr" },
      { titel: "Verbrauch eintragen", text: "Mit deinem echten Verbrauch der letzten 3 Jahre wird die Rechnung auf dein Haus kalibriert.", rolle: "bauherr" },
    ];
  }
  if (e.isfp === "nein" && huelle && isfpVorteil > 0)
    out.push({ titel: "Sanierungsfahrplan (iSFP) beauftragen", text: `Lohnt sich bei deiner Auswahl: rund ${eur(isfpVorteil)} mehr Förderung (nach Abzug des iSFP-Eigenanteils). Gilt 15 Jahre für alle Hüllmaßnahmen.`, rolle: "berater", dringend: true, link: { href: "https://www.energie-effizienz-experten.de", label: "Energieeffizienz-Experten finden" } });
  else if (e.isfp === "geplant" && huelle)
    out.push({ titel: "Energieberater beauftragen und iSFP erstellen lassen", text: "Erst der fertige iSFP sichert den 5-%-Bonus und die doppelte Förderobergrenze. Der Berater beantragt dabei 50 % Zuschuss auf sein Honorar.", rolle: "berater", dringend: true, link: { href: "https://www.energie-effizienz-experten.de", label: "Energieeffizienz-Experten finden" } });
  else if (huelle)
    out.push({ titel: "Energieeffizienz-Experten einbinden", text: "Für BAFA-Anträge (Gebäudehülle, Abgleich) brauchst du eine technische Projektbeschreibung (TPB) von einem EEE.", rolle: "berater", link: { href: "https://www.energie-effizienz-experten.de", label: "Energieeffizienz-Experten finden" } });

  if (ohneAngebot.length)
    out.push({ titel: `Angebote einholen (${ohneAngebot.map((s) => s.u.titel).join(", ")})`, text: "2–3 Angebote je Gewerk mit allen technischen Werten. Den Leistungsumfang mit dem Angebots-Check unten angleichen.", rolle: "bauherr" });
  else
    out.push({ titel: "Angebote vergleichen und Lücken schließen", text: "Prüfe jedes Angebot mit dem Angebots-Check unten (Gerüst, Zählerschrank, Entsorgung, Abgleich, technische Werte).", rolle: "bauherr" });

  if (kats.has("heizung"))
    out.push({ titel: "Heizlastberechnung verlangen", text: "Vor der Bestellung der Wärmepumpe: raumweise Heizlast nach DIN EN 12831 – sonst droht Über- oder Unterdimensionierung.", rolle: "handwerk" });

  out.push({ titel: "Vertrag nur mit Förderklausel unterschreiben", text: "Aufschiebende oder auflösende Bedingung („wirksam erst mit Förderzusage“). Ohne Klausel gilt der Vertrag als Vorhabenbeginn – Förderung verloren.", rolle: "bauherr", dringend: true });

  const startText = erste.map((s) => s.u.titel).join(" + ");
  const stellen = [...new Set(erste.map((s) => s.f.stelle).filter((x) => x !== "–"))];
  if (stellen.length)
    out.push({ titel: `Förderantrag stellen für ${startText} (${ersterJahr})`, text: stellen.map((st) => st === "KfW" ? "KfW 458 im Portal „Meine KfW“ mit BzA des Fachbetriebs" : "BAFA-Förderportal mit TPB-ID des Energieberaters").join(" · ") + ". Erst danach beginnen.", rolle: "bauherr", dringend: true });

  if (e.haus.einkommensbonus && kats.has("heizung"))
    out.push({ titel: "Steuerbescheide bereitlegen", text: "Für den Einkommensbonus: Bescheide des 2. und 3. Kalenderjahres vor Antragstellung.", rolle: "bauherr" });
  if (kats.has("pv"))
    out.push({ titel: "PV: Dachzustand und regionale Förderung prüfen", text: "Vor dem Auftrag: Hält das Dach noch 25 Jahre? Gibt es Zuschüsse von Land/Kommune? Nach Inbetriebnahme MaStR-Eintrag binnen 1 Monat.", rolle: "bauherr" });
  return out.slice(0, 7);
}
