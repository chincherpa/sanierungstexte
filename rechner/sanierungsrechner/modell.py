"""Datenmodell: Haus (unveränderlich), Zustand (ändert sich je Maßnahme), Bilanz (Ergebnis)."""
from __future__ import annotations

from dataclasses import dataclass, field, replace

BAUTEIL_NAMEN = {
    "aussenwand": "Außenwand",
    "dach": "Dach (Dachfläche)",
    "oberste_geschossdecke": "Oberste Geschossdecke",
    "kellerdecke": "Kellerdecke / Boden",
    "fenster": "Fenster und Außentüren",
}


@dataclass(frozen=True)
class Haus:
    """Feste Eigenschaften des Gebäudes und der Bewohner."""
    name: str
    baujahr: int
    wohnflaeche: float
    personen: int = 3
    wohneinheiten: int = 1
    keller: str = "unbeheizt"            # unbeheizt | beheizt | keiner
    dachtyp: str = "unbeheizter_dachboden"  # unbeheizter_dachboden | ausgebaut | flachdach
    selbstnutzer: bool = True
    zu_versteuerndes_einkommen: float | None = None
    strom_haushalt_kwh: float = 3400.0
    e_auto_kwh: float = 0.0
    verbrauch_ist_kwh: float | None = None   # gemessene Endenergie Heizung + WW (Kalibrierung)
    vorlauf_ist: float = 70.0               # erforderliche Vorlauftemperatur am Auslegungstag heute
    fussbodenheizung: bool = False


@dataclass(frozen=True)
class Bauteil:
    key: str
    flaeche: float
    u: float
    fx: float

    @property
    def name(self) -> str:
        return BAUTEIL_NAMEN.get(self.key, self.key)

    @property
    def h(self) -> float:
        """Spezifischer Transmissionswärmeverlust in W/K."""
        return self.u * self.flaeche * self.fx


@dataclass(frozen=True)
class Heizung:
    traeger: str                  # gas | oel | waermepumpe
    art: str                      # brennwert | niedertemperatur | konstanttemperatur | luft | sole | wasser
    baujahr: int | None = None
    leistung_kw: float | None = None
    kaeltemittel_natuerlich: bool = False

    @property
    def ist_waermepumpe(self) -> bool:
        return self.traeger == "waermepumpe"

    @property
    def ist_fossil(self) -> bool:
        return self.traeger in ("gas", "oel")


@dataclass(frozen=True)
class Zustand:
    """Energetischer Zustand des Hauses zu einem Zeitpunkt im Fahrplan."""
    bauteile: dict[str, Bauteil]
    heizung: Heizung
    luftwechsel: float
    waermebruecken: float
    g_fenster: float = 0.75
    heizkoerper_faktor: float = 1.0      # >1 = größere Heizflächen als heute
    abgleich: bool = False
    pv_kwp: float = 0.0
    pv_faktor: float = 1.0               # Ausrichtung
    speicher_kwh: float = 0.0
    pv_investition: float = 0.0
    erledigt: tuple[str, ...] = ()

    def mit(self, **kwargs) -> "Zustand":
        return replace(self, **kwargs)

    def mit_bauteil(self, key: str, **kwargs) -> "Zustand":
        bauteile = dict(self.bauteile)
        bauteile[key] = replace(bauteile[key], **kwargs)
        return replace(self, bauteile=bauteile)


@dataclass
class Bilanz:
    """Ergebnis der Energiebilanz für einen Zustand."""
    h_bauteile: dict[str, float]
    h_wb: float
    h_v: float
    q_verlust: float
    q_gewinne: float
    eta: float
    q_heiz: float                 # Heizwärmebedarf (kalibriert)
    q_ww: float
    heizlast_kw: float
    vorlauf: float
    jaz_heiz: float | None
    jaz_ww: float | None
    endenergie: dict[str, float]  # gas, oel, strom_wp (vor PV)
    strom_haushalt: float
    pv_ertrag: float = 0.0
    pv_eigen_haushalt: float = 0.0
    pv_eigen_wp: float = 0.0
    pv_einspeisung: float = 0.0
    kennwert: float = 0.0         # Endenergie Wärme kWh/(m²·a) bezogen auf A_N
    klasse: str = ""
    co2_t: float = 0.0
    kosten_jahr1: float = 0.0
    zustand: Zustand | None = None
    kalibrierung: float = 1.0
    hinweise: list[str] = field(default_factory=list)

    @property
    def h_t(self) -> float:
        return sum(self.h_bauteile.values()) + self.h_wb

    @property
    def endenergie_waerme(self) -> float:
        return sum(self.endenergie.values())

    @property
    def netzstrom_wp(self) -> float:
        return max(0.0, self.endenergie.get("strom_wp", 0.0) - self.pv_eigen_wp)

    @property
    def netzstrom_haushalt(self) -> float:
        return max(0.0, self.strom_haushalt - self.pv_eigen_haushalt)
