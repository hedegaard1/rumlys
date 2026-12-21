"""«Hold lys» pr. rum, og pausen for hele Rumlys."""

from __future__ import annotations

from typing import Any

from homeassistant.components.switch import DOMAIN as SWITCH_DOMAIN, SwitchEntity
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import RumlysConfigEntry
from .const import DOMAIN
from .entity import AutomatikEntitet, RumEntitet
from .pause import hent_pause


async def async_setup_entry(
    hass: HomeAssistant,
    entry: RumlysConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    async_add_entities([RumlysPause(hass, entry.entry_id)])
    for rum_id, rum in entry.runtime_data.rum.items():
        async_add_entities(
            [HoldLys(rum, "hold", SWITCH_DOMAIN)]
            + [AutomatikHoldLys(aut, "hold", SWITCH_DOMAIN) for aut in rum.automatik],
            config_subentry_id=rum_id,
        )


class RumlysPause(SwitchEntity):
    """Sætter alle rum på pause, mens noget andet styrer lyset — fx et alarmscript, der blinker.

    Tændt: Rumlys ændrer intet lys, regner ingen lysændring som et tryk, og ingen nedtælling løber.
    Slukket: hvert rum tager lyset, som det står, som udgangspunkt og kører videre.
    Er slået fra efter en genstart, og slår selv fra efter en halv time (attributten `slutter`).
    """

    _attr_has_entity_name = True
    _attr_should_poll = False
    _attr_translation_key = "pause"

    def __init__(self, hass: HomeAssistant, entry_id: str) -> None:
        self.pause = hent_pause(hass)
        # Fast id, så et script kan stole på det: switch.rumlys_pause.
        self.entity_id = f"{SWITCH_DOMAIN}.{DOMAIN}_pause"
        self._attr_unique_id = f"{entry_id}_pause"

    @property
    def is_on(self) -> bool:
        return self.pause.aktiv

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        slutter = self.pause.slutter
        return {"slutter": slutter and slutter.isoformat()}

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self.pause.lyt(lambda _skiftet: self.async_write_ha_state()))

    async def async_turn_on(self, **kwargs: Any) -> None:
        self.pause.til()

    async def async_turn_off(self, **kwargs: Any) -> None:
        self.pause.fra()


class HoldLys(RumEntitet, SwitchEntity):
    """Holder lyset i hele rummet — alle automatikker på én gang."""

    @property
    def is_on(self) -> bool:
        return self.rum.hold_slutter is not None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        slutter = self.rum.hold_slutter
        return {"slutter": slutter and slutter.isoformat()}

    async def async_turn_on(self, **kwargs: Any) -> None:
        self.rum.hold_til()

    async def async_turn_off(self, **kwargs: Any) -> None:
        self.rum.hold_fra()


class AutomatikHoldLys(AutomatikEntitet, SwitchEntity):
    """Holder lyset i én automatik. De andre i rummet går videre, som de plejer."""

    @property
    def is_on(self) -> bool:
        return self.automatik.hold_slutter is not None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        slutter = self.automatik.hold_slutter
        return {"slutter": slutter and slutter.isoformat()}

    async def async_turn_on(self, **kwargs: Any) -> None:
        self.automatik.hold_til()

    async def async_turn_off(self, **kwargs: Any) -> None:
        self.automatik.hold_fra()
