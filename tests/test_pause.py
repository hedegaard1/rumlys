"""Pausen: Rumlys giver slip på lyset i alle rum, mens et alarmscript blinker med det.

Scenariet er det, der blev målt på ha-martin 21-12-2026 kl. 20.22-20.24: alarmen blinkede rødt og
blåt, stillede lyset tilbage, og imens gik rummene i «valgt lys» og fik en nedtælling, der kunne
slukke det, alarmen lige havde stillet tilbage.
"""

from __future__ import annotations

from homeassistant.core import Context, HomeAssistant

from .test_rum import HOLD, KNAPRUMMET, SPOTS, Hus, hus  # noqa: F401 - hus er en fixture

PAUSE = "switch.rumlys_pause"


async def pause(hus: Hus, til: bool) -> None:
    await hus.tjeneste("switch", "turn_on" if til else "turn_off", entity_id=PAUSE)


async def blink(hus: Hus) -> None:
    """Alarmen blinker: tænd og sluk med fremmede farver, uden Rumlys' context."""
    for _ in range(3):
        await hus.lys("on", Context(), brightness=255, color_mode="hs", hs_color=[0, 100])
        await hus.vent(1)
        await hus.lys("off", Context())
        await hus.vent(1)


async def test_pausen_er_en_kontakt_der_starter_slaaet_fra(hass: HomeAssistant, hus: Hus) -> None:
    await hus.saet_op()
    tilstand = hass.states.get(PAUSE)
    assert tilstand is not None
    assert tilstand.state == "off"
    assert tilstand.attributes["slutter"] is None


async def test_lys_aendret_under_pausen_er_ikke_et_tryk(hus: Hus) -> None:
    """Tænd og sluk et lys under pausen: rummet bliver ikke «haand», og Rumlys rører intet."""
    await hus.saet_op()
    await pause(hus, True)
    await hus.lys("on", Context(), brightness=128)
    assert hus.tilstand() == "slukket"
    await blink(hus)
    assert hus.tilstand() == "slukket"
    await hus.vent(600)
    assert not hus.taend
    assert not hus.sluk


async def test_alarmblink_midt_i_bevaegelseslys(hass: HomeAssistant, hus: Hus) -> None:
    """Lyset er tændt af sensoren, alarmen blinker og stiller det tilbage. Ingen nedtælling løber
    under pausen, og bagefter fortsætter rummet, som om intet var hændt — uden at røre lyset."""
    await hus.saet_op()
    await hus.bevaegelse("on")
    await hus.lampen_svarer()
    await hus.bevaegelse("off")
    assert hus.tilstand() == "bevaegelse"
    assert hus.slukker() is not None

    await pause(hus, True)
    await blink(hus)
    # Alarmen stiller lyset tilbage, som det var.
    await hus.lys("on", Context(), brightness=255, color_mode="color_temp", color_temp_kelvin=3500)
    # Sluk efter bevægelse er 30 sek. — under pausen løber den ikke ud.
    await hus.vent(120)
    assert not hus.sluk
    assert hus.tilstand() == "bevaegelse"
    antal_taend = len(hus.taend)

    await pause(hus, False)
    # Pausen slipper: ingen kommando, og nedtællingen regnes fra nu.
    assert len(hus.taend) == antal_taend
    assert not hus.sluk
    assert hus.tilstand() == "bevaegelse"
    await hus.vent(28)
    assert not hus.sluk
    await hus.vent(3)
    assert len(hus.sluk) == 1


async def test_bevaegelse_under_pausen_taender_ikke(hus: Hus) -> None:
    await hus.saet_op()
    await pause(hus, True)
    await hus.bevaegelse("on")
    await hus.vent(1)
    assert not hus.taend


async def test_efter_pausen_reagerer_rummet_paa_bevaegelse_igen(hus: Hus) -> None:
    await hus.saet_op()
    await pause(hus, True)
    await hus.bevaegelse("on")
    await hus.bevaegelse("off")
    await pause(hus, False)
    # Lyset ændres ikke i samme øjeblik, pausen slipper.
    assert not hus.taend
    assert hus.tilstand() == "slukket"

    await hus.bevaegelse("on")
    assert len(hus.taend) == 1
    await hus.lampen_svarer()
    assert hus.tilstand() == "bevaegelse"
    await hus.bevaegelse("off")
    await hus.vent(31)
    assert len(hus.sluk) == 1


async def test_sensoren_ser_nogen_naar_pausen_slipper(hus: Hus) -> None:
    """Står sensoren på «on», når pausen slipper, tænder Rumlys ikke med det samme. Lyset, som
    alarmen efterlod det, er udgangspunktet. Den næste bevægelse tænder."""
    await hus.saet_op()
    await pause(hus, True)
    await hus.bevaegelse("on")
    await pause(hus, False)
    assert not hus.taend
    await hus.bevaegelse("off")
    await hus.bevaegelse("on")
    assert len(hus.taend) == 1


async def test_lys_der_staar_taendt_efter_pausen_er_ikke_et_tryk(hus: Hus) -> None:
    """Alarmen efterlod lyset tændt, uden at nogen var i rummet. Det slukker efter «valgt lys
    slukker efter», som ved en genstart — men det er ikke logget som et valg."""
    entry = await hus.saet_op()
    await pause(hus, True)
    await hus.lys("on", Context(), brightness=200)
    await pause(hus, False)
    assert not hus.taend
    rum = entry.runtime_data.rum["traeningsrum"]
    assert not any(h["hvad"] == "valgt" for h in rum.haendelser)
    assert [h["hvad"] for h in rum.haendelser][-2:] == ["pause", "genoptaget"]
    await hus.vent(299)
    assert not hus.sluk
    await hus.vent(3)
    assert len(hus.sluk) == 1


async def test_sent_svar_lige_efter_pausen_er_ikke_et_tryk(hus: Hus) -> None:
    """En Zigbee2MQTT-gruppe svarer først efter et par sekunder. Et svar på alarmens sidste
    kommando, der kommer lige efter pausen, må ikke gøre rummet til «valgt lys»."""
    await hus.saet_op()
    await hus.bevaegelse("on")
    await hus.lampen_svarer()
    await pause(hus, True)
    await blink(hus)
    await hus.lys("on", Context(), brightness=255, color_mode="color_temp", color_temp_kelvin=3500)
    await pause(hus, False)
    await hus.vent(2)
    await hus.lys("on", Context(), brightness=250, color_mode="color_temp", color_temp_kelvin=3500)
    assert hus.tilstand() == "bevaegelse"

    # Bagefter er en ændring et tryk igen.
    await hus.vent(11)
    await hus.lys("on", Context(), brightness=100, color_mode="color_temp", color_temp_kelvin=3500)
    assert hus.tilstand() == "haand"


async def test_vaegknappen_virker_ikke_under_pausen(hus: Hus) -> None:
    await hus.saet_op(KNAPRUMMET)
    await pause(hus, True)
    await hus.tryk()
    await hus.vent(1)
    assert not hus.taend
    assert hus.tilstand() == "slukket"


async def test_knap_midt_i_et_dobbeltklik_naar_pausen_kommer(hus: Hus) -> None:
    """Et tryk, der venter på et dobbeltklik, når pausen sættes, må ikke tænde lyset bagefter."""
    await hus.saet_op(KNAPRUMMET)
    await hus.tryk()
    await pause(hus, True)
    await hus.vent(1)
    assert not hus.taend


async def test_tjenester_og_hold_goer_intet_under_pausen(hass: HomeAssistant, hus: Hus) -> None:
    await hus.saet_op()
    await pause(hus, True)
    await hus.tjeneste("rumlys", "daemp", rum="traeningsrum", lysstyrke=50)
    await hus.tjeneste(
        "rumlys", "anvend_lys", rum="traeningsrum", lys={"type": "lysstyrke", "lysstyrke": 40}
    )
    await hus.tjeneste("switch", "turn_on", entity_id=HOLD)
    assert not hus.taend
    assert not hus.sluk
    assert hass.states.get(HOLD).state == "off"


async def test_pausen_slaar_selv_fra_efter_en_halv_time(hass: HomeAssistant, hus: Hus) -> None:
    await hus.saet_op()
    await pause(hus, True)
    assert hass.states.get(PAUSE).attributes["slutter"] == "2026-09-14T12:30:00+00:00"
    await hus.vent(1795)
    assert hass.states.get(PAUSE).state == "on"
    await hus.vent(10)
    assert hass.states.get(PAUSE).state == "off"
    # Og rummet kører igen.
    await hus.bevaegelse("on")
    assert len(hus.taend) == 1


async def test_taend_igen_saetter_sikringen_forfra(hass: HomeAssistant, hus: Hus) -> None:
    await hus.saet_op()
    await pause(hus, True)
    await hus.vent(1200)
    await pause(hus, True)
    await hus.vent(1200)
    assert hass.states.get(PAUSE).state == "on"


async def test_pausen_overlever_at_rummet_gemmes(hass: HomeAssistant, hus: Hus) -> None:
    """Integrationen genindlæses, når et rum gemmes. Pausen må ikke forsvinde af den grund."""
    entry = await hus.saet_op()
    await pause(hus, True)
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert hass.states.get(PAUSE).state == "on"
    await hus.lys("on", Context(), brightness=128)
    assert hus.tilstand() == "slukket"
    await pause(hus, False)
    assert hass.states.get(PAUSE).state == "off"
    await hus.lys("off", Context())
    await hus.vent(11)
    await hus.bevaegelse("on")
    assert len(hus.taend) == 1


async def test_sidepanelet_kan_se_pausen(hus: Hus) -> None:
    entry = await hus.saet_op()
    rum = entry.runtime_data.rum["traeningsrum"]
    assert rum.status()["pause"] is False
    await pause(hus, True)
    assert rum.status()["pause"] is True
