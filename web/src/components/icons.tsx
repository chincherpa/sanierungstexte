import { AppWindow, BrickWall, Fan, Gauge, House, Layers, Sun, type LucideIcon } from "lucide-react";
import type { MassnahmeTyp } from "../engine/massnahmen";

export const MASSNAHME_ICON: Record<MassnahmeTyp, LucideIcon> = {
  waermepumpe: Fan, pv: Sun, fenster: AppWindow, fassade: BrickWall, dach: House, kellerdecke: Layers, hydraulischer_abgleich: Gauge,
};

export const KAT_LABEL = { huelle: "Gebäudehülle", optimierung: "Heizungsoptimierung", heizung: "Heizung", pv: "Strom" } as const;
