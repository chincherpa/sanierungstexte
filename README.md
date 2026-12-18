# Sanierungstexte

Detaillierte Aufbereitungen der Maßnahmen-Seiten der dsb Deutsche Sanierungsberatung (abgerufen am 18.12.2026).

| Maßnahme | Datei | Förderung (max.) | Quelle |
|---|---|---|---|
| Wärmepumpe | [massnahmen/waermepumpe.md](massnahmen/waermepumpe.md) | bis 80 % (KfW) | [Link](https://www.deutsche-sanierungsberatung.de/massnahmen/waermepumpen) |
| Photovoltaik | [massnahmen/photovoltaik.md](massnahmen/photovoltaik.md) | 0 % USt bis 30 kWp, EEG-Vergütung | [Link](https://www.deutsche-sanierungsberatung.de/massnahmen/pv-anlagen) |
| Fenstertausch | [massnahmen/fenstertausch.md](massnahmen/fenstertausch.md) | bis 20 % (BAFA) | [Link](https://www.deutsche-sanierungsberatung.de/massnahmen/fensteraustausch) |
| Fassadendämmung | [massnahmen/fassadendaemmung.md](massnahmen/fassadendaemmung.md) | bis 25 % (BAFA) | [Link](https://www.deutsche-sanierungsberatung.de/massnahmen/fassadendaemmung) |
| Dachdämmung | [massnahmen/dachdaemmung.md](massnahmen/dachdaemmung.md) | bis 25 % (BAFA) | [Link](https://www.deutsche-sanierungsberatung.de/massnahmen/dachdaemmung) |
| Kellerdeckendämmung | [massnahmen/kellerdeckendaemmung.md](massnahmen/kellerdeckendaemmung.md) | bis 25 % (BAFA) | [Link](https://www.deutsche-sanierungsberatung.de/massnahmen/kellerdeckendammung) |

## Website zur Ansicht

Eine kleine Vite-Seite zeigt alle Dateien aus `massnahmen/` an. **Ein Klick auf einen Absatz, Listenpunkt, eine Überschrift oder Tabellenzeile kopiert den Text in die Zwischenablage** (Tabellenzeilen tab-getrennt, d. h. direkt in Excel einfügbar; Word/Outlook übernehmen zusätzlich die Formatierung). Links lassen sich weiterhin normal anklicken, markierter Text wird nicht überschrieben.

```bash
pnpm install
pnpm dev        # Entwicklungsserver, öffnet http://localhost:5173
pnpm build      # statische Seite nach dist/
pnpm preview    # gebaute Seite ansehen
```

Neue `.md`-Dateien in `massnahmen/` erscheinen automatisch in der Navigation.
