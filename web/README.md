# Sanierungskompass (Web)

Interaktive Webseite für Bauherren:
- Maßnahmen anklicken und Angebotspreise eintragen.
- Sofort sehen: Förderhöhe je Programm (BAFA/KfW, iSFP-Bonus, Deckel, § 35c-Alternative), Eigenanteil, empfohlene Reihenfolge und Jahresplanung.
- Ablauf aller Schritte mit Rollen (Bauherr, Energieberater, Fachunternehmen, Förderstelle, Netzbetreiber), nächste Schritte, Checklisten und Angebots-Check je Maßnahme.
- Energie- und Wirtschaftlichkeitsdiagramme.

Die Rechenlogik ist eine TypeScript-Portierung des Python-Rechners in [`../rechner`](../rechner/README.md). Tests prüfen, dass das Beispielhaus EFH 1956 identische Ergebnisse liefert.

```bash
pnpm install
pnpm dev        # Entwicklungsserver
pnpm test       # Engine-Tests (vitest)
pnpm build      # statischer Build nach dist/
```

Aufbau:
- `src/engine/`: Parameter, Physik, Maßnahmen, Förderung, Fahrplan
- `src/content/`: Wissensinhalte (Checklisten, Ablauf, Rollen, Glossar)
- `src/components/`: Oberfläche (React + Tailwind CSS)

Eingaben werden nur im Browser gespeichert (localStorage). Über „Teilen“ entsteht ein Link, der die Planung enthält.

> Orientierungshilfe, kein Ersatz für Energieberatung, Heizlastberechnung oder eine verbindliche Förderauskunft. Fördersätze: Stand Ende 2026.
