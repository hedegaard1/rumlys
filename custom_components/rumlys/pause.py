"""Pause: Rumlys giver slip på lyset i alle rum, mens noget andet styrer det.

Bygget til et alarmscript, der blinker med alt lyset og bagefter stiller det tilbage. Uden pausen
så Rumlys hvert blink som et tryk på en kontakt: rummet gik i «valgt lys», nedtællingen startede,
og Rumlys kunne slukke lyset, alarmen lige havde stillet tilbage (målt på ha-martin 21-12-2026).

Pausen gælder hele huset og alle rum, også dem, der kommer til senere. Den findes kun i
hukommelsen: efter en genstart af Home Assistant er den slået fra, og den slår også selv fra
efter `PAUSE_SIKRING`, så et script, der aldrig når at genoptage, ikke efterlader et dødt hus.
Den ligger under `hass.data` og ikke på opsætningen, så den overlever, at integrationen
genindlæses, fordi et rum gemmes midt i en pause.
"""

from __future__ import annotations

from collections.abc import Callable
from datetime import datetime, timedelta

from homeassistant.const import EVENT_HOMEASSISTANT_STOP
from homeassistant.core import CALLBACK_TYPE, Event, HomeAssistant, callback
from homeassistant.helpers.event import async_track_point_in_utc_time
from homeassistant.util import dt as dt_util

from .const import DOMAIN

# Pausen slår selv fra efter en halv time. Et nyt «tænd» midt i pausen sætter tiden forfra.
PAUSE_SIKRING = timedelta(minutes=30)

_NOEGLE = f"{DOMAIN}_pause"


class Pause:
    """Én pause for hele Rumlys. Rummene og kontakten lytter på den."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self.slutter: datetime | None = None
        self._sikring: CALLBACK_TYPE | None = None
        self._lyttere: list[Callable[[bool], None]] = []
        # Pausen dør med Home Assistant. Sikringens timer må ikke stå tilbage, når den lukker ned.
        hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STOP, self._ha_stopper)

    @callback
    def _ha_stopper(self, _event: Event) -> None:
        if self._sikring is not None:
            self._sikring()
            self._sikring = None

    @property
    def aktiv(self) -> bool:
        return self.slutter is not None

    @callback
    def til(self, varighed: timedelta = PAUSE_SIKRING) -> None:
        """Sæt Rumlys på pause. Står den allerede på pause, begynder sikringen forfra."""
        var_aktiv = self.aktiv
        self.slutter = dt_util.utcnow() + varighed
        self._saet_sikring()
        self._fortael(skiftet=not var_aktiv)

    @callback
    def fra(self) -> None:
        """Slip pausen. Rummene tager lyset, som det står nu, som udgangspunkt."""
        if not self.aktiv:
            return
        self.slutter = None
        self._saet_sikring()
        self._fortael(skiftet=True)

    @callback
    def lyt(self, lytter: Callable[[bool], None]) -> CALLBACK_TYPE:
        """`lytter(skiftet)` kaldes ved hver ændring; `skiftet` er sand, når pausen gik til eller fra."""
        self._lyttere.append(lytter)

        def afmeld() -> None:
            if lytter in self._lyttere:
                self._lyttere.remove(lytter)

        return afmeld

    @callback
    def _saet_sikring(self) -> None:
        if self._sikring is not None:
            self._sikring()
            self._sikring = None
        if self.slutter is not None:
            self._sikring = async_track_point_in_utc_time(
                self.hass, self._udloebet, self.slutter
            )

    @callback
    def _udloebet(self, _nu: datetime) -> None:
        self._sikring = None
        self.fra()

    @callback
    def _fortael(self, skiftet: bool) -> None:
        for lytter in list(self._lyttere):
            lytter(skiftet)


@callback
def hent_pause(hass: HomeAssistant) -> Pause:
    """Husets ene pause. Oprettes første gang, nogen spørger, og forsvinder med genstarten."""
    pause: Pause | None = hass.data.get(_NOEGLE)
    if pause is None:
        pause = hass.data[_NOEGLE] = Pause(hass)
    return pause
