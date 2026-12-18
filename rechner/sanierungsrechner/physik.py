"""Bauphysik und Anlagentechnik: vereinfachtes Heizperiodenverfahren.

Das Verfahren orientiert sich an DIN V 4108-6 / DIN EN ISO 13790 (Monats-
bzw. Heizperiodenverfahren), ist aber bewusst vereinfacht. Es ersetzt weder
eine Bilanz nach DIN V 18599 noch eine raumweise Heizlast nach DIN EN 12831.
"""
from __future__ import annotations

import math
from dataclasses import dataclass

from .modell import Bilanz, Haus, Zustand
from .parameter import effizienzklasse


def u_mit_daemmung(u_alt: float, daemmstaerke_cm: float, lam: float) -> float:
    """U-Wert nach Aufbringen einer zusätzlichen Dämmschicht (Reihenschaltung)."""
    if daemmstaerke_cm <= 0:
        return u_alt
    return 1.0 / (1.0 / u_alt + (daemmstaerke_cm / 100.0) / lam)


def daemmstaerke_fuer_ziel(u_alt: float, u_ziel: float, lam: float) -> float:
    """Benötigte Dämmstärke in cm, um von u_alt auf u_ziel zu kommen."""
    if u_ziel >= u_alt:
        return 0.0
    return (1.0 / u_ziel - 1.0 / u_alt) * lam * 100.0


def ausnutzungsgrad(gamma: float, a: float) -> float:
    """Ausnutzungsgrad der Wärmegewinne nach DIN EN ISO 13790."""
    if gamma <= 0:
        return 1.0
    if abs(gamma - 1.0) < 1e-9:
        return a / (a + 1.0)
    return (1.0 - gamma ** a) / (1.0 - gamma ** (a + 1.0))


def waermeverluste(haus: Haus, z: Zustand, par: dict) -> tuple[dict[str, float], float, float]:
    """H_T je Bauteil, Wärmebrückenzuschlag und H_V in W/K."""
    k = par["klima"]
    h_bauteile = {key: b.h for key, b in z.bauteile.items()}
    h_wb = z.waermebruecken * sum(b.flaeche for b in z.bauteile.values())
    volumen = haus.wohnflaeche * k["lichte_raumhoehe"]
    h_v = 0.34 * z.luftwechsel * volumen
    return h_bauteile, h_wb, h_v


def heizwaermebedarf_roh(haus: Haus, z: Zustand, par: dict) -> tuple[float, float, float, float]:
    """Unkalibrierter Heizwärmebedarf: (Q_h, Q_verlust, Q_gewinne, eta)."""
    k = par["klima"]
    h_bauteile, h_wb, h_v = waermeverluste(haus, z, par)
    h_ges = sum(h_bauteile.values()) + h_wb + h_v
    q_verlust = h_ges * k["heizgradstunden_kkh"]                       # W/K · kKh = kWh
    q_i = k["interne_gewinne_w_m2"] * haus.wohnflaeche * k["heizperiode_h"] / 1000.0
    fenster = z.bauteile.get("fenster")
    q_s = 0.0
    if fenster:
        # g-Wert · Rahmenanteil 0,7 · Verschattung 0,6 · Einstrahlung
        q_s = fenster.flaeche * z.g_fenster * 0.7 * 0.6 * k["solar_vertikal_kwh_m2"]
    q_g = q_i + q_s
    eta = ausnutzungsgrad(q_g / q_verlust if q_verlust else 0.0, k["ausnutzung_a"])
    return max(0.0, q_verlust - eta * q_g), q_verlust, q_g, eta


def heizlast_kw(haus: Haus, z: Zustand, par: dict) -> float:
    k = par["klima"]
    h_bauteile, h_wb, h_v = waermeverluste(haus, z, par)
    dt = k["innentemperatur"] - k["norm_aussentemperatur"]
    return (sum(h_bauteile.values()) + h_wb + h_v) * dt / 1000.0


def erforderlicher_vorlauf(haus: Haus, z: Zustand, heizlast: float, heizlast_ist: float,
                           par: dict, spreizung: float) -> float:
    """Vorlauftemperatur am Auslegungstag nach der Heizkörpergleichung.

    Bezug ist die heute nötige Vorlauftemperatur (``haus.vorlauf_ist``) bei
    der heutigen Heizlast und einer Spreizung von 15 K (Fußbodenheizung 5 K).
    Sinkt die Heizlast oder werden Heizkörper vergrößert, sinkt die nötige
    Übertemperatur mit dem Exponenten 1/n.
    """
    k = par["klima"]
    n = 1.1 if haus.fussbodenheizung else k["heizkoerper_exponent"]
    spreiz_ist = 5.0 if haus.fussbodenheizung else 15.0
    ti = k["innentemperatur"]
    dt_ist = haus.vorlauf_ist - spreiz_ist / 2.0 - ti
    verhaeltnis = heizlast / (heizlast_ist * z.heizkoerper_faktor) if heizlast_ist else 1.0
    dt_neu = dt_ist * verhaeltnis ** (1.0 / n)
    vl = ti + dt_neu + spreizung / 2.0
    if z.abgleich:
        vl -= par["anlagen"]["abgleich_vorlaufsenkung_k"]
    return max(30.0, vl)


def jaz(quelle: str, vorlauf: float, par: dict) -> tuple[float, float]:
    """Jahresarbeitszahl Heizen und Warmwasser (empirische Näherung)."""
    a = par["anlagen"]
    j = a["jaz_luft_a"] - a["jaz_luft_b"] * vorlauf
    if quelle == "sole":
        j += a["jaz_bonus_sole"]
    elif quelle == "wasser":
        j += a["jaz_bonus_wasser"]
    j = min(a["jaz_max"], max(a["jaz_min"], j))
    return j, a["jaz_ww"].get(quelle, a["jaz_ww"]["luft"])


def pv_eigenverbrauchsquote(ertrag: float, last: float, speicher_kwh: float) -> float:
    """Empirische Näherung der Eigenverbrauchsquote (an HTW-Berlin-Studien angelehnt).

    r = Ertrag/Last. Ohne Speicher ≈ 28 % bei r = 1, sinkend mit r^-0,6.
    Ein Speicher hebt die Quote abhängig von kWh Speicher je MWh Last.
    """
    if ertrag <= 0 or last <= 0:
        return 0.0
    r = ertrag / last
    ohne = min(0.8, 0.28 * r ** -0.6)
    if speicher_kwh <= 0:
        return ohne
    s = speicher_kwh / (last / 1000.0)
    zusatz = min(0.6, 0.35 * s ** 0.6 / r ** 0.3)
    return min(0.9, ohne + (1.0 - ohne) * zusatz)


@dataclass(frozen=True)
class Kalibrierung:
    """Anpassung des berechneten Heizwärmebedarfs an den gemessenen Verbrauch.

    Der Prebound-Effekt (Verbrauch < Bedarf) ist bei unsanierten Häusern groß
    und verschwindet bei gut gedämmten Häusern weitgehend. Modell:

        Verbrauch ∝ Bedarf^β   für Rohbedarf q > grenze,  sonst Verbrauch = Bedarf

    β wird so gewählt, dass im Ist-Zustand der Faktor ``k`` gilt und bei
    q = ``grenze`` kWh/(m²a) der Faktor 1. Damit bleibt der kalibrierte Bedarf
    monoton im Rohbedarf (jede Dämmmaßnahme spart, aber weniger als ungekalibriert).
    """
    k: float = 1.0
    q_spez_ist: float = 0.0
    grenze: float = 40.0

    @property
    def beta(self) -> float:
        if self.k == 1.0 or self.q_spez_ist <= self.grenze:
            return 1.0
        return max(0.2, 1.0 + math.log(self.k) / math.log(self.q_spez_ist / self.grenze))

    def faktor(self, q_spez: float) -> float:
        if self.k == 1.0:
            return 1.0
        if self.q_spez_ist <= self.grenze:
            return self.k
        if q_spez <= self.grenze:
            return 1.0
        return self.k * (q_spez / self.q_spez_ist) ** (self.beta - 1.0)


KEINE_KALIBRIERUNG = Kalibrierung()


def bilanz(haus: Haus, z: Zustand, par: dict, kal: Kalibrierung = KEINE_KALIBRIERUNG,
           heizlast_ist: float | None = None) -> Bilanz:
    """Vollständige Energiebilanz eines Zustands."""
    k = par["klima"]
    a = par["anlagen"]
    h_bauteile, h_wb, h_v = waermeverluste(haus, z, par)
    q_h_roh, q_verlust, q_g, eta = heizwaermebedarf_roh(haus, z, par)
    kalibrierung = kal.faktor(q_h_roh / haus.wohnflaeche)
    q_h = q_h_roh * kalibrierung
    q_ww = haus.personen * k["warmwasser_kwh_person"]
    hl = heizlast_kw(haus, z, par) * kalibrierung
    hl_ist = heizlast_ist if heizlast_ist is not None else hl

    endenergie: dict[str, float] = {}
    jaz_h = jaz_w = None
    if z.heizung.ist_waermepumpe:
        vl = erforderlicher_vorlauf(haus, z, hl, hl_ist, par, a["wp_spreizung_k"])
        jaz_h, jaz_w = jaz(z.heizung.art, vl, par)
        verlust = 1.0 + a["wp_verteilverlust"]
        endenergie["strom_wp"] = q_h * verlust / jaz_h + q_ww / jaz_w
    else:
        vl = erforderlicher_vorlauf(haus, z, hl, hl_ist, par, 15.0)
        ng = a["nutzungsgrad"].get(z.heizung.art, 0.85)
        if z.abgleich:
            ng = min(0.95, ng * (1.0 + a["abgleich_effizienzgewinn"]))
        endenergie[z.heizung.traeger] = (q_h + q_ww) / ng

    b = Bilanz(h_bauteile=h_bauteile, h_wb=h_wb, h_v=h_v, q_verlust=q_verlust * kalibrierung,
               q_gewinne=q_g, eta=eta, q_heiz=q_h, q_ww=q_ww, heizlast_kw=hl, vorlauf=vl,
               jaz_heiz=jaz_h, jaz_ww=jaz_w, endenergie=endenergie,
               strom_haushalt=haus.strom_haushalt_kwh + haus.e_auto_kwh, zustand=z)
    b.kalibrierung = kalibrierung

    # ---------------------------------------------------------------- PV
    if z.pv_kwp > 0:
        mp = par["massnahmen"]["pv"]
        ertrag = z.pv_kwp * mp["spez_ertrag"] * z.pv_faktor
        wp = endenergie.get("strom_wp", 0.0)
        wp_heiz = q_h * (1 + a["wp_verteilverlust"]) / jaz_h if jaz_h else 0.0
        wp_ww = wp - wp_heiz
        # Gleichzeitigkeit: Heizstrom fällt überwiegend im Winter an
        last_haushalt = b.strom_haushalt
        last_wp = 0.35 * wp_heiz + 0.9 * wp_ww
        last = last_haushalt + last_wp
        quote = pv_eigenverbrauchsquote(ertrag, last, z.speicher_kwh)
        eigen = min(ertrag * quote, 0.75 * last)
        anteil_wp = last_wp / last if last else 0.0
        b.pv_ertrag = ertrag
        b.pv_eigen_wp = eigen * anteil_wp
        b.pv_eigen_haushalt = eigen - b.pv_eigen_wp
        b.pv_einspeisung = ertrag - eigen

    a_n = haus.wohnflaeche * k["an_faktor"]
    b.kennwert = b.endenergie_waerme / a_n
    b.klasse = effizienzklasse(b.kennwert, par)
    b.co2_t = co2_tonnen(b, par)
    b.kosten_jahr1 = jahreskosten(b, par, 0)
    return b


def co2_tonnen(b: Bilanz, par: dict) -> float:
    f = par["co2_kg_kwh"]
    kg = (b.endenergie.get("gas", 0.0) * f["gas"] + b.endenergie.get("oel", 0.0) * f["oel"]
          + (b.netzstrom_wp + b.netzstrom_haushalt) * f["strom"])
    return kg / 1000.0


def jahreskosten(b: Bilanz, par: dict, jahr: int) -> float:
    """Energie- und Betriebskosten (Wärme + Haushaltsstrom) im Jahr ``jahr`` (0 = heute)."""
    p, g = par["preise"], par["teuerung"]

    def f(key: str) -> float:
        return (1.0 + g[key]) ** jahr

    kosten = 0.0
    if b.endenergie.get("gas", 0.0) > 0:
        kosten += b.endenergie["gas"] * p["gas_ct"] / 100 * f("gas") + p["gas_grundpreis"] * f("gas")
        kosten += p["wartung"]["gas"] * f("wartung")
    if b.endenergie.get("oel", 0.0) > 0:
        kosten += b.endenergie["oel"] * p["oel_ct"] / 100 * f("oel") + p["oel_grundpreis"]
        kosten += p["wartung"]["oel"] * f("wartung")
    if b.endenergie.get("strom_wp", 0.0) > 0:
        if p["wp_eigener_zaehler"]:
            kosten += b.netzstrom_wp * p["wp_strom_ct"] / 100 * f("wp_strom") + p["wp_grundpreis"]
        else:
            kosten += b.netzstrom_wp * p["strom_ct"] / 100 * f("strom")
        kosten += p["wartung"]["waermepumpe"] * f("wartung")
    kosten += b.netzstrom_haushalt * p["strom_ct"] / 100 * f("strom") + p["strom_grundpreis"]
    # Einspeisevergütung ist für 20 Jahre fest
    if jahr < 20:
        kosten -= b.pv_einspeisung * p["einspeisung_ct"] / 100
    z = b.zustand
    if z is not None and z.pv_investition:
        kosten += z.pv_investition * p["pv_betrieb_anteil"]
    return kosten


def kalibrierfaktor(haus: Haus, z: Zustand, par: dict) -> Kalibrierung:
    """Faktor, mit dem der berechnete Heizwärmebedarf an den Verbrauch angepasst wird.

    Gerechnete Bedarfe unsanierter Häuser liegen meist deutlich über dem
    gemessenen Verbrauch („Prebound-Effekt“: Teilbeheizung, niedrigere
    Raumtemperaturen). Ohne Kalibrierung würden Einsparungen überschätzt.
    """
    if not haus.verbrauch_ist_kwh:
        return KEINE_KALIBRIERUNG
    roh = bilanz(haus, z, par)
    q_ww = roh.q_ww
    if z.heizung.ist_waermepumpe:
        # Verbrauch in kWh Strom
        verlust = 1.0 + par["anlagen"]["wp_verteilverlust"]
        q_h_gemessen = (haus.verbrauch_ist_kwh - q_ww / roh.jaz_ww) * roh.jaz_heiz / verlust
    else:
        ng = par["anlagen"]["nutzungsgrad"].get(z.heizung.art, 0.85)
        if z.abgleich:
            ng = min(0.95, ng * (1.0 + par["anlagen"]["abgleich_effizienzgewinn"]))
        q_h_gemessen = haus.verbrauch_ist_kwh * ng - q_ww
    if roh.q_heiz <= 0:
        return KEINE_KALIBRIERUNG
    k = min(1.5, max(0.4, q_h_gemessen / roh.q_heiz))
    return Kalibrierung(k, roh.q_heiz / haus.wohnflaeche,
                        par["klima"].get("prebound_grenze_kwh_m2", 40.0))


def kumulierte_kosten(b: Bilanz, par: dict, jahre: int) -> list[float]:
    return [jahreskosten(b, par, t) for t in range(jahre)]


def runden_auf_groesse(kw: float, groessen: list[float]) -> float:
    for gr in groessen:
        if gr >= kw:
            return float(gr)
    return float(math.ceil(kw))
