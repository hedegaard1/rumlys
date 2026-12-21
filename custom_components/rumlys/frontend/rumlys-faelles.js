/*
  Rumlys: det sidepanelet og kortet deler — tekster, farver, scener og tider.
  Farveregningen er flyttet hertil fra Room Light Card 2.3.0, hvor den er afprøvet på
  ha-martin: hvidt lys tegnes som i Hue-appen, og en hvid scene genkendes på pærerne.
*/

// Ikonsættet står i sin egen fil, fordi menuen i venstre side skal kunne nå det, før resten
// af Rumlys er hentet. Home Assistant indlæser den selv fra dens faste adresse; her hentes den
// relativt, så Rumlys' egne ikoner også virker på testsiden og i node-testen.
import "./ikoner/rumlys-ikoner.js";

export const VERSION = "0.17.0";
// Mappen, filen selv ligger i — i Home Assistant med versionen i stien, på testsiden repoets egen.
export const FILER = new URL("./", import.meta.url).href;
// Scenerne ligger i Rumlys selv. I Home Assistant har de en fast adresse uden version, så et kort,
// der har stået åbent under en opdatering, stadig finder dem; på testsiden ligger de ved siden af
// denne fil. Findes ingen af dem, bruges en installeret Scene Presets.
const SCENE_KILDER = [
  ["/rumlys_scener/scener.json", "/rumlys_scener/"],
  [FILER + "scener/scener.json", FILER + "scener/"],
  ["/assets/scene_presets/scene_presets.json", "/assets/scene_presets/"],
];
// Lige efter en genstart kan kortet vises, før Rumlys har lagt filerne frem: prøv igen i to minutter.
const SCENE_FORSOEG = 12;
const SCENE_PAUSE_MS = 10000;
export const OPDATERET = "rumlys-opdateret";

/* ---------- tekster ---------- */

const TEKSTER = {
  da: {
    titel: "Rumlys",
    nyt_rum: "Nyt rum",
    nyt_rum_hint: "Vælg området. Rummet får områdets navn, og områdets lamper og sensorer er valgt på forhånd.",
    har_rum: "Har allerede et rum i Rumlys",
    opret: "Opret rum",
    annuller: "Annullér",
    gem_rum: "Gem rum",
    fortryd: "Fortryd",
    alt_gemt: "Alt er gemt",
    ikke_gemt: "Ændringer er ikke gemt",
    gemt: "Rummet er gemt",
    tilbage: "Tilbage",
    ingen_rum: "Der er ingen rum endnu. Opret det første med «Nyt rum».",
    ikke_sat_op: "Rumlys er ikke sat op. Tilføj integrationen under Enheder og tjenester.",
    kan_ikke_hentes: "Rummet kunne ikke hentes.",
    pause_aktiv: "Rumlys er sat på pause — intet lys styres i noget rum",
    pause_slip: "Slip pausen",
    kan_ikke_gemmes: "Rummet kunne ikke gemmes: {fejl}",
    lampe_1: "1 lampe",
    lamper_n: "{n} lamper",
    sensor_1: "1 sensor",
    sensorer_n: "{n} sensorer",
    ingen_sensor: "ingen sensor",
    tidsrum_1: "1 tidsrum",
    tidsrum_n: "{n} tidsrum",
    t_slukket: "Slukket",
    t_bevaegelse: "Tændt af sensor",
    t_haand: "Valgt lys",
    t_hold: "Holdes tændt",
    slukker_om: "slukker om {tid}",
    til_kl: "til {kl}",
    rummet: "Rummet",
    omraade: "Område i Home Assistant",
    omraade_hint: "Rummet hedder det samme som området og følger med, hvis området omdøbes. Lamper og sensorer foreslås fra området, og enheden lægges i området.",
    automatik: "Automatik",
    automatik_hint: "Det, der sker af sig selv: hvad bevægelse tænder, tidsplanen, og hvornår lyset slukker. Hver automatik har sine egne lamper, og en lampe hører til én automatik — derfor kan to aldrig komme til at trække i den samme pære. Et nyt rum får én automatik med alle lamperne.",
    ikon_paa_kortet: "Ikon på kortet",
    ikon: "Ikon",
    ikon_auto: "Automatisk",
    ikon_eget: "Eget ikon",
    ikon_auto_hint: "Lampernes egne ikoner i rummets rækkefølge — op til tre, ellers to og antallet af resten.",
    ikon_eget_hint: "Det samme ikon, uanset hvilke lamper kortet viser.",
    skift_ikon: "Skift ikon",
    ikon_for: "Ikon for {navn}",
    ikon_lampe_hint: "Ikonet skiftes for lampen i hele Home Assistant — også på kortene, når rummet viser lampernes egne ikoner.",
    standard_ikon: "Standard",
    ikon_gemt: "Ikonet er gemt",
    ikon_ikke_gemt: "Ikonet kunne ikke gemmes: {fejl}",
    kort_sektion: "Kort",
    kort_sektion_hint: "Rummets kort på dine betjeningspaneler, i den rækkefølge de står. Et kort viser hele rummet eller de lamper, du vælger. På en fane kan en lampe kun stå på ét kort, og et kort for hele rummet optager dem alle.",
    nyt: "Nyt",
    hele_rummet: "Alt lys",
    viser: "Viser",
    vaelg_lamper: "Vælg lamper",
    paa_kort: "På kort {n}",
    paa_hele_kort: "Kort {n} viser hele rummet",
    flere_steder: "Kortet står {n} gange, og alle viser de samme lamper. «Adskil» giver det sidste sit eget valg.",
    adskil: "Adskil",
    fane: "Fane",
    tilfoej_kort: "Nyt kort",
    tilfoej_kort_hint: "Kortet sættes nederst i fanen. Bagefter kan du trække det på plads på betjeningspanelet.",
    tilfoej: "Tilføj",
    har_kort: "har et kort",
    kort_sat_ind: "Kortet er sat ind nederst på {sted} — træk det på plads på fanen",
    kort_flyttet: "Kortet er flyttet til {sted}",
    fjern: "Fjern",
    fjern_kort: "Fjern kortet",
    fjern_kort_spoergsmaal: "Fjern kortet fra {sted}? Rumlys husker dets lamper, hvis det kommer igen.",
    kort_fjernet: "Kortet er fjernet fra {sted}",
    ingen_skrivbare_faner: "Der er ingen faner, Rumlys kan skrive i. Betjeningspaneler i YAML skal rettes i filen.",
    kort_uden_id: "Kortet har ikke sit eget id endnu. Giv det et, så kan du vælge lamper til det her.",
    kort_uden_id_yaml: "Kortet står på et betjeningspanel i YAML, som Rumlys ikke kan skrive i. Tilføj linjen «{linje}» til kortet, så kan du vælge lamper til det her.",
    giv_id: "Giv kortet et id",
    ingen_kort: "Rummet står ikke på et betjeningspanel endnu. Sæt kortet «Rumlys» ind på en fane, så dukker det op her.",
    kort_ufuldstaendig: "Nogle betjeningspaneler kunne ikke læses, så der kan mangle kort.",
    kort_skrevet: "Kortet har fået sit eget id",
    kort_ikke_skrevet: "Kortet kunne ikke ændres: {fejl}",
    kort_aendret: "kortet er ændret på betjeningspanelet i mellemtiden",
    standard_panel: "Oversigt",
    kort_1: "1 kort",
    kort_n: "{n} kort",
    nyt_kort_1: "1 nyt kort",
    nye_kort_n: "{n} nye kort",
    slet_rum: "Slet rummet",
    slet_spoergsmaal: "Slet {navn}? Rummets enhed og entiteter forsvinder fra Home Assistant.",
    slet: "Slet",
    lamper: "Lamper",
    lamper_hint: "Alle lamper i området. Er der en gruppe, skjules dens pærer, så de ikke styres to gange. En lampe styres først af sig selv, når den ligger i en automatik nedenfor.",
    fjern_lampe: "Fjern lampen fra rummet",
    taendes_automatisk: "Tændes automatisk",
    hold_prik_til: "Hold lys er slået til — holdes tændt til {tid}",
    hold_prik_fra: "Hold lys er slået fra",
    maks_tid: "Sluk under alle omstændigheder",
    maks_tid_hint: "Et sikkerhedsnet: hvor længe lyset højst må være tændt, uanset hvad der holder det tændt. Det er den eneste tid, der slukker, mens sensoren stadig ser nogen — sat op mod en sensor, der hænger fast, og mod et lys valgt i hånden, som aldrig slukker af sig selv.",
    maks_tid_titel: "Slukker senest efter",
    maks_tid_sub: "Regnet fra lyset tændte, og den stilles ikke om undervejs. «Aldrig» slår nettet fra.",
    aut_lamper_auto_hint: "«Tændes automatisk» gælder både bevægelse og «hold lys». Slået fra slukker lampen med gruppen, men tænder ikke af sig selv.",
    bevaegelse_uden_sensor: "Der er ingen bevægelsessensor i området, så ingen af lamperne kan tændes af bevægelse. De kan stadig tændes af et tidsrum eller i hånden.",
    sensor_ikke_valgt: "Ingen sensor er valgt, så ingen af lamperne tændes af bevægelse. Sæt flueben ved en sensor under «Sensorer», så kommer valget frem.",
    gruppe_med: "Gruppe med {n}",
    fra_omraade: "Fra {omraade}",
    knap_vis_valg: "Vis, hvad knappen må",
    knap_skjul_valg: "Skjul, hvad knappen må",
    knap_tryk: "Tryk tænder og slukker",
    knap_tryk_sub: "Altid slået til — ellers var knappen valgt uden grund",
    knap_daemp: "Hold nede dæmper",
    knap_hold: "Dobbeltklik holder lyset tændt",
    knap_uden_daempning: "Lamperne på kortet kan ikke dæmpes, så «hold nede dæmper» er udeladt.",
    knap_haendelse: "Melder tryk som hændelser. «Hold nede dæmper» virker kun, hvis knappen selv melder både hold og slip.",
    finindstil: "Finindstil",
    standard: "Standard",
    nulstil: "Nulstil",
    f_graense: "Hold-grænse",
    f_graense_sub: "Så længe skal knappen være nede, før det er et hold og ikke et tryk",
    f_skridt: "Skridt",
    f_skridt_sub: "Så meget flytter lysstyrken sig pr. skridt",
    f_pause: "Pause",
    f_pause_sub: "Så længe er der mellem to skridt — kortere er hurtigere",
    f_mindste: "Bund",
    f_mindste_sub: "Så lavt går trappen ned. Under sit eget minimum slukker en dæmper helt",
    f_overgang: "Overgang",
    f_overgang_sub: "Pærens egen bløde overgang pr. skridt. Nogle pærer hakker, hvis den er 0",
    f_vend: "Vendepunkt",
    f_vend_sub: "Lyser lampen kraftigere end det, dæmper et hold ned; ellers op",
    f_vindue: "Vindue",
    f_vindue_sub: "Så lang tid må der gå mellem de to tryk. For kort, og dobbeltklikket bliver svært at ramme",
    undtagen: "Undtagen",
    undtagen_ingen: "Ingen — kortet viser alle rummets lamper",
    undtagen_hint: "Lamper, kortet ikke skal vise. Kortet er stadig «Alt lys», så en ny lampe i området kommer med af sig selv.",
    vaelg_undtagne: "Vælg lamper, kortet ikke skal vise",
    evne_temp: "Hvidt lys, der kan stilles fra gult til køligt",
    evne_farve: "Kan vise farver",
    evne_daemp: "Kan kun dæmpes — hverken farvetemperatur eller farve",
    evne_onoff: "Kun tænd og sluk — hverken lysstyrke eller farve",
    ikke_i_omraadet: "Ikke i området — vælg den fra, eller læg lampen i området i Home Assistant",
    uden_omraade: "Uden område",
    ingen_lamper: "Området har ingen lamper.",
    sensorer: "Sensorer",
    sensorer_hint: "Lyset tænder, når en af dem ser nogen. En bevægelsessensor ser ikke en, der står stille; en tilstedeværelsessensor gør. Uden sensor slukker lyset kun efter tiden for valgt lys.",
    sensortype: "Hvad sensoren ser",
    bevaegelse_type: "Bevægelse",
    tilstede_type: "Tilstedeværelse",
    anb_bevaegelse: "Anbefalet med bevægelsessensorer: {tid}",
    anb_tilstede: "Anbefalet med en tilstedeværelsessensor: {tid}",
    ingen_sensorer: "Området har ingen bevægelsessensorer.",
    knapper: "Knapper",
    knapper_hint: "Vægknapper, Rumlys skal styre lyset med. Et tryk tænder og slukker, to hurtige tryk holder lyset tændt, og holder du knappen nede, dæmpes lyset op eller ned.",
    knap_nede: "Nede nu",
    knap_overtaget: "Rumlys styrer knapperne, så snart rummet er gemt. Slå den gamle automatisering på knappen fra — ellers gør de to ting på én gang.",
    ingen_knapper: "Området har ingen vægknapper.",
    vis_andre_knapper: "Vis knapper fra andre områder",
    knapper_andre: "Knapper fra andre områder",
    blod: "Blød tænd og sluk",
    blod_ingen: "Lamperne i rummet kan ikke tænde og slukke blødt.",
    virker_ikke: "Virker ikke på {lamper}.",
    sek: "{n} sek.",
    min: "{n} min",
    timer: "{n} t",
    aldrig: "Aldrig",
    tidsplan: "Tidsplan",
    tidsplan_hint: "Tidsrummene gælder oven på «Hele døgnet». Overlapper to, gælder det øverste på listen. Vælger nogen selv et lys, husker rummet det, til et andet tidsrum tager over.",
    tidsplan_uden_sensor: "Tidsrummenes lys er det, en sensor tænder med. Der er ingen bevægelsessensor i området, så tidsplanen gør ingenting endnu — kortet, scenerne og «hold lys» virker.",
    tidsplan_sensor_ikke_valgt: "Tidsrummenes lys er det, en sensor tænder med. Automatikken har ingen sensor valgt, så tidsplanen gør ingenting endnu — kortet, scenerne og «hold lys» virker.",
    hele_doegnet: "Hele døgnet",
    naar_intet: "Når intet tidsrum gælder",
    tilfoej_tidsrum: "Tilføj tidsrum",
    tidsrum: "Tidsrum",
    navn: "Navn",
    navn_hint: "Fx Dag eller Nat",
    fra: "Fra",
    til: "Til",
    over_midnat: "Går over midnat og hører til den dag, det begynder.",
    et_doegn: "Samme klokkeslæt i Fra og Til er et helt døgn.",
    et_doegn_fra: "Et døgn fra {kl}",
    dage: "Dage",
    alle_dage: "Alle dage",
    hverdage: "Hverdage",
    weekend: "Weekend",
    dag_0: "Mandag",
    dag_1: "Tirsdag",
    dag_2: "Onsdag",
    dag_3: "Torsdag",
    dag_4: "Fredag",
    dag_5: "Lørdag",
    dag_6: "Søndag",
    kort_dag_0: "Man",
    kort_dag_1: "Tir",
    kort_dag_2: "Ons",
    kort_dag_3: "Tor",
    kort_dag_4: "Fre",
    kort_dag_5: "Lør",
    kort_dag_6: "Søn",
    mangler_navn: "Tidsrummet skal have et navn.",
    mangler_tid: "Vælg både Fra og Til.",
    mangler_dage: "Vælg mindst én dag.",
    lys: "Lys",
    egen_slukketid: "Egen slukketid",
    egen_slukketid_hint: "Ellers gælder rummets egen tid for automatisk lys",
    gem: "Gem",
    ingen_i_rummet: "Når ingen er i rummet",
    ingen_hint: "Hvor længe lyset bliver, efter at sensoren ikke ser nogen. Er nogen i rummet, slukker det aldrig.",
    ingen_hint_uden_sensor: "Der er ingen bevægelsessensor i området, så kun lys, du selv tænder, slukker af sig selv.",
    ingen_hint_ikke_valgt: "Automatikken har ingen sensor valgt, så kun lys, du selv tænder, slukker af sig selv.",
    auto_lys: "Lys tændt af sensoren",
    auto_sub: "Slukker efter",
    valgt_lys: "Lys, som nogen selv har valgt",
    valgt_sub: "På kortet, med en scene, i appen eller på væggen. «Aldrig» betyder, at det ikke slukker af sig selv",
    hold: "Hold lys tændt",
    hold_hint: "Slås til med «Hold lys» øverst på siden eller på kortet. Sensoren og nedtællingen er så ude af spil, til lyset slukkes i hånden, eller tiden er gået.",
    hold_hint_uden_sensor: "Slås til med «Hold lys» øverst på siden eller på kortet. Nedtællingen er så ude af spil, til lyset slukkes i hånden, eller tiden er gået.",
    hold_i: "Holder lyset tændt i",
    scener_paa_kortet: "Scener på kortet",
    scener_ingen: "Rummet har ingen lamper, der kan vise scener. Det kræver lamper med farve eller hvidt lys.",
    tilfoej_scener: "Tilføj scener",
    soeg: "Søg efter scene eller kategori",
    faerdig: "Færdig",
    ingen_scener: "Ingen scener på kortet.",
    haendelser: "Seneste hændelser",
    haendelser_hint: "Hvad rummet har gjort og hvorfor.",
    vis_alle: "Vis alle",
    ingen_haendelser: "Ingen hændelser endnu.",
    h_taendt_rummet: "Nogen kom ind: tændt med lyset for «Hele døgnet»",
    h_taendt_tidsrum: "Nogen kom ind: tændt med lyset for {navn}",
    h_taendt_husket: "Nogen kom ind: tændt med det valgte lys",
    h_slukket_bevaegelse: "Slukket: ingen i rummet, automatisk lys",
    h_slukket_haand: "Slukket: ingen i rummet, valgt lys",
    h_valgt: "Lyset valgt i hånden",
    h_slukket_i_haanden: "Slukket i hånden",
    h_hold_til: "Hold lys slået til",
    h_hold_fra: "Hold lys slået fra",
    h_hold_udloebet: "Hold lys er udløbet",
    h_pause: "Rumlys sat på pause",
    h_genoptaget: "Pausen er sluppet: lyset taget, som det stod",
    h_ikke_sendt_pause: "En kommando blev ikke sendt, fordi Rumlys er på pause",
    h_tidsrum: "Nyt tidsrum: {navn}",
    h_tidsrum_slut: "Tidsrummet sluttede: lyset for «Hele døgnet»",
    vaelg_lys: "Vælg lys",
    scene: "Scene",
    farve: "Farve",
    hvidt: "Hvidt lys",
    kun: "Kun lysstyrke",
    varm: "Varm",
    kold: "Kold",
    lysstyrke: "Lysstyrke",
    kun_hint: "Kun lysstyrken ændres. Lampernes farve bliver, som den er.",
    tryk_hjul: "Tryk i hjulet for at vælge farve",
    vaelg: "Vælg",
    ingen_katalog: "Scenerne kunne ikke hentes.",
    b_hvid: "Hvidt lys · {k} K",
    b_farve: "Farve",
    b_scene: "Scene · {navn}",
    b_kun: "Kun lysstyrke",
    taendt: "Tændt",
    slukket: "Slukket",
    utilgaengelig: "Utilgængelig",
    holdes_i: "holdes tændt i {tid}",
    hold_lyset: "Hold lyset tændt",
    i_timer: "I {tid}",
    slutter_om: "Slutter om {tid} · tryk for at slå fra",
    scener: "Scener",
    indstillinger_for: "Indstillinger for {navn}",
    vaelg_rum: "Rum",
    rum_findes_ikke: "Rummet findes ikke i Rumlys",
    opdateret: "Rumlys er opdateret til {version}. Siden her kører stadig den forrige udgave.",
    genindlaes: "Genindlæs",
    ny_automatik: "Ny automatik",
    fjern_automatik: "Fjern automatikken",
    n_tidsrum: "{n} tidsrum",
    ingen_tidsrum: "ingen tidsrum",
    bevaegelse_taender: "Bevægelse tænder",
    aut_lamper_hint: "Lamperne, denne automatik styrer. En lampe hører til én automatik, så to kan aldrig trække i den samme pære.",
    aut_ingen_lamper: "Rummet har ingen lamper endnu. Vælg dem under «Lamper» ovenfor.",
    aut_sensorer_hint: "Sensorerne, der tænder netop disse lamper. Uden en sensor tænder automatikken ikke af sig selv — men tidsrum med fast lys virker stadig.",
    aut_ingen_sensorer: "Der er ingen sensorer valgt til rummet. Sæt flueben ved dem under «Sensorer» ovenfor.",
    hoerer_til: "Hører til automatikken {navn}",
    ser_nogen: "Ser nogen nu",
    taendte_lamper: "{n} af {i} lamper tændt",
    taendte_automatikker: "{n} af {i} automatikker i gang",
    sensor_ser: "ser nogen nu",
    sensor_fri: "ser ingen",
    uden_automatik: "{n} uden automatik",
    kortets_automatik: "automatik: {navn}",
    n_automatikker: "{n} automatikker",
    en_knap: "1 knap",
    n_knapper: "{n} knapper",
    foelger_kortet: "Følger kortet {navn}",
    knap_maal: "Hvad knappen styrer",
    knap_maal_hint: "Vælg alt lys i rummet, eller én automatik. Knappens egne valg og tider følger den automatik, lamperne hører til.",
    knap_maal_alt: "Hver automatik tænder sine egne lamper med sit eget lys",
    scenefelter: "Scenefelter",
    automatisk: "Automatisk",
    mindst: "Mindst",
    lille: "Lille",
    mellem: "Mellem",
    stor: "Stor",
    stoerst: "Størst",
    scenenavne: "Navne på scenerne",
    uden_navn: "Uden",
    med_navn: "Med",
    kort_hint: "Lamper, hold lys og scener hentes fra rummet. Hvilke lamper kortet viser, og hvilke scener det har, vælger du i Rumlys under rummet, når kortet er gemt. Indtil da viser kortet hele rummet. «Automatisk» lader kortet følge den bredde, du trækker det ud i.",
    vaelg_rum_hint: "Vælg rummet i kortets opsætning",
    kort_ikke_sat_op: "Ikke sat op i Rumlys",
    saet_op: "Sæt op i Rumlys",
    gruppe_sat_op: "Sat op i Rumlys",
    gruppe_ikke_sat_op: "Ikke sat op",
    ikke_sat_op_hint: "Rummet er ikke sat op i Rumlys endnu. Gem kortet, og tryk «Sæt op i Rumlys» på det.",
    taend_sluk: "Tænd eller sluk",
    luk: "Luk",
    detaljer: "Historik og indstillinger i Home Assistant",
    findes_ikke: "Findes ikke",
    kort_navn: "Rumlys",
    alt_lys: "Alt lys",
    kort_beskrivelse: "Lyset i et rum fra Rumlys: lysstyrke, hold lys og rummets scener.",
  },
  en: {
    titel: "Rumlys",
    nyt_rum: "New room",
    nyt_rum_hint: "Choose the area. The room takes the area's name, and the area's lights and sensors are selected in advance.",
    har_rum: "Already has a room in Rumlys",
    opret: "Create room",
    annuller: "Cancel",
    gem_rum: "Save room",
    fortryd: "Undo",
    alt_gemt: "Everything is saved",
    ikke_gemt: "Changes are not saved",
    gemt: "The room is saved",
    tilbage: "Back",
    ingen_rum: "There are no rooms yet. Create the first with «New room».",
    ikke_sat_op: "Rumlys is not set up. Add the integration under Devices & services.",
    kan_ikke_hentes: "The room could not be loaded.",
    pause_aktiv: "Rumlys is paused — no light is controlled in any room",
    pause_slip: "Resume",
    kan_ikke_gemmes: "The room could not be saved: {fejl}",
    lampe_1: "1 light",
    lamper_n: "{n} lights",
    sensor_1: "1 sensor",
    sensorer_n: "{n} sensors",
    ingen_sensor: "no sensor",
    tidsrum_1: "1 period",
    tidsrum_n: "{n} periods",
    t_slukket: "Off",
    t_bevaegelse: "On by sensor",
    t_haand: "Chosen light",
    t_hold: "Kept on",
    slukker_om: "turns off in {tid}",
    til_kl: "until {kl}",
    rummet: "The room",
    omraade: "Area in Home Assistant",
    omraade_hint: "The room has the same name as the area and follows if the area is renamed. Lights and sensors are suggested from the area, and the device is placed in the area.",
    automatik: "Automation",
    automatik_hint: "What happens by itself: what motion turns on, the schedule, and when the light goes off. Each automation has its own lights, and a light belongs to one automation — so two can never pull at the same bulb. A new room gets one automation with all the lights.",
    ikon_paa_kortet: "Icon on the card",
    ikon: "Icon",
    ikon_auto: "Automatic",
    ikon_eget: "Own icon",
    ikon_auto_hint: "The lights' own icons in the room's order — up to three, otherwise two and the number of the rest.",
    ikon_eget_hint: "The same icon, whichever lights the card shows.",
    skift_ikon: "Change icon",
    ikon_for: "Icon for {navn}",
    ikon_lampe_hint: "The icon changes for the light everywhere in Home Assistant — also on the cards when the room shows the lights' own icons.",
    standard_ikon: "Default",
    ikon_gemt: "The icon is saved",
    ikon_ikke_gemt: "The icon could not be saved: {fejl}",
    kort_sektion: "Cards",
    kort_sektion_hint: "The room's cards on your dashboards, in the order they appear. A card shows the whole room or the lights you choose. On a tab a light can only be on one card, and a card for the whole room takes them all.",
    nyt: "New",
    hele_rummet: "All lights",
    viser: "Shows",
    vaelg_lamper: "Choose lights",
    paa_kort: "On card {n}",
    paa_hele_kort: "Card {n} shows the whole room",
    flere_steder: "The card appears {n} times, and all of them show the same lights. «Separate» gives the last one its own choice.",
    adskil: "Separate",
    fane: "Tab",
    tilfoej_kort: "New card",
    tilfoej_kort_hint: "The card is placed at the bottom of the tab. You can drag it into place on the dashboard afterwards.",
    tilfoej: "Add",
    har_kort: "has a card",
    kort_sat_ind: "The card was added at the bottom of {sted} — drag it into place on the tab",
    kort_flyttet: "The card was moved to {sted}",
    fjern: "Remove",
    fjern_kort: "Remove the card",
    fjern_kort_spoergsmaal: "Remove the card from {sted}? Rumlys remembers its lights if it comes back.",
    kort_fjernet: "The card was removed from {sted}",
    ingen_skrivbare_faner: "There are no tabs Rumlys can write to. Dashboards in YAML have to be edited in the file.",
    kort_uden_id: "The card has no id of its own yet. Give it one to choose its lights here.",
    kort_uden_id_yaml: "The card is on a YAML dashboard, which Rumlys cannot write to. Add the line «{linje}» to the card to choose its lights here.",
    giv_id: "Give the card an id",
    ingen_kort: "The room is not on a dashboard yet. Add the «Rumlys» card to a tab and it shows up here.",
    kort_ufuldstaendig: "Some dashboards could not be read, so cards may be missing.",
    kort_skrevet: "The card now has its own id",
    kort_ikke_skrevet: "The card could not be changed: {fejl}",
    kort_aendret: "the card has changed on the dashboard in the meantime",
    standard_panel: "Overview",
    kort_1: "1 card",
    kort_n: "{n} cards",
    nyt_kort_1: "1 new card",
    nye_kort_n: "{n} new cards",
    slet_rum: "Delete room",
    slet_spoergsmaal: "Delete {navn}? The room's device and entities disappear from Home Assistant.",
    slet: "Delete",
    lamper: "Lights",
    lamper_hint: "Every light in the area. When there is a group, its bulbs are hidden so they are not controlled twice. A light is only driven automatically once it is in an automation below.",
    fjern_lampe: "Remove the light from the room",
    taendes_automatisk: "Turns on by itself",
    hold_prik_til: "Keep the light on is switched on — held until {tid}",
    hold_prik_fra: "Keep the light on is switched off",
    maks_tid: "Turn off no matter what",
    maks_tid_hint: "A safety net: the longest the light may stay on, whatever is keeping it on. It is the only timer that turns the light off while the sensor still sees someone — meant for a sensor that gets stuck, and for a hand-picked light that never turns itself off.",
    maks_tid_titel: "Turns off after at most",
    maks_tid_sub: "Counted from when the light came on, and never reset along the way. \"Never\" switches the net off.",
    aut_lamper_auto_hint: "\"Turns on by itself\" covers both motion and \"keep the light on\". Switched off, the lamp goes off with the group but never turns on by itself.",
    bevaegelse_uden_sensor: "There is no motion sensor in the area, so none of the lights can turn on with motion. They can still turn on from a period or by hand.",
    sensor_ikke_valgt: "No sensor is chosen, so none of the lights turn on with motion. Tick a sensor under «Sensors» and the option appears.",
    gruppe_med: "Group of {n}",
    fra_omraade: "From {omraade}",
    knap_vis_valg: "Show what the button may do",
    knap_skjul_valg: "Hide what the button may do",
    knap_tryk: "A press turns on and off",
    knap_tryk_sub: "Always on — otherwise the button would be chosen for nothing",
    knap_daemp: "Hold down to dim",
    knap_hold: "Double-click keeps the light on",
    knap_uden_daempning: "The card's lights cannot be dimmed, so «hold down to dim» is left out.",
    knap_haendelse: "Reports presses as events. «Hold down to dim» only works if the button itself reports both hold and release.",
    finindstil: "Fine-tune",
    standard: "Standard",
    nulstil: "Reset",
    f_graense: "Hold threshold",
    f_graense_sub: "How long the button must be held before it is a hold and not a press",
    f_skridt: "Step",
    f_skridt_sub: "How far the brightness moves per step",
    f_pause: "Pause",
    f_pause_sub: "How long there is between two steps — shorter is faster",
    f_mindste: "Floor",
    f_mindste_sub: "How low the ramp goes. Below its own minimum a dimmer switches off entirely",
    f_overgang: "Transition",
    f_overgang_sub: "The bulb's own soft transition per step. Some bulbs stutter if it is 0",
    f_vend: "Turning point",
    f_vend_sub: "If the light is brighter than this, a hold dims down; otherwise up",
    f_vindue: "Window",
    f_vindue_sub: "How long there may be between the two presses. Too short, and the double-click is hard to hit",
    undtagen: "Except",
    undtagen_ingen: "None — the card shows every light in the room",
    undtagen_hint: "Lights the card should not show. The card is still «All lights», so a new light in the area is included by itself.",
    vaelg_undtagne: "Choose lights the card should not show",
    evne_temp: "White light adjustable from warm to cool",
    evne_farve: "Can show colours",
    evne_daemp: "Can only be dimmed — neither colour temperature nor colour",
    evne_onoff: "On and off only — neither brightness nor colour",
    ikke_i_omraadet: "Not in the area — deselect it, or move the light into the area in Home Assistant",
    uden_omraade: "No area",
    ingen_lamper: "The area has no lights.",
    sensorer: "Sensors",
    sensorer_hint: "The light turns on when one of them sees someone. A motion sensor doesn't see someone standing still; a presence sensor does. Without a sensor, the light only turns off after the time for chosen light.",
    sensortype: "What the sensor sees",
    bevaegelse_type: "Motion",
    tilstede_type: "Presence",
    anb_bevaegelse: "Recommended with motion sensors: {tid}",
    anb_tilstede: "Recommended with a presence sensor: {tid}",
    ingen_sensorer: "The area has no motion sensors.",
    knapper: "Buttons",
    knapper_hint: "Wall buttons for Rumlys to control the light with. One press turns the light on and off, two quick presses keep it on, and holding the button dims up or down.",
    knap_nede: "Pressed now",
    knap_overtaget: "Rumlys takes over the buttons as soon as the room is saved. Turn off the old automation on the button — otherwise both act at once.",
    ingen_knapper: "The area has no wall buttons.",
    vis_andre_knapper: "Show buttons from other areas",
    knapper_andre: "Buttons from other areas",
    blod: "Soft on and off",
    blod_ingen: "The lights in the room can't turn on and off softly.",
    virker_ikke: "Doesn't work on {lamper}.",
    sek: "{n} s",
    min: "{n} min",
    timer: "{n} h",
    aldrig: "Never",
    tidsplan: "Schedule",
    tidsplan_hint: "The periods apply on top of «All day». If two overlap, the one highest in the list applies. If someone chooses a light, the room remembers it until another period takes over.",
    tidsplan_uden_sensor: "A period's light is what a sensor turns on with. There is no motion sensor in the area, so the schedule does nothing yet — the card, the scenes and «keep the light on» still work.",
    tidsplan_sensor_ikke_valgt: "A period's light is what a sensor turns on with. The automation has no sensor chosen, so the schedule does nothing yet — the card, the scenes and «keep the light on» still work.",
    hele_doegnet: "All day",
    naar_intet: "When no period applies",
    tilfoej_tidsrum: "Add period",
    tidsrum: "Period",
    navn: "Name",
    navn_hint: "For example Day or Night",
    fra: "From",
    til: "To",
    over_midnat: "Runs past midnight and belongs to the day it starts.",
    et_doegn: "The same time in From and To is a whole day.",
    et_doegn_fra: "A whole day from {kl}",
    dage: "Days",
    alle_dage: "Every day",
    hverdage: "Weekdays",
    weekend: "Weekend",
    dag_0: "Monday",
    dag_1: "Tuesday",
    dag_2: "Wednesday",
    dag_3: "Thursday",
    dag_4: "Friday",
    dag_5: "Saturday",
    dag_6: "Sunday",
    kort_dag_0: "Mon",
    kort_dag_1: "Tue",
    kort_dag_2: "Wed",
    kort_dag_3: "Thu",
    kort_dag_4: "Fri",
    kort_dag_5: "Sat",
    kort_dag_6: "Sun",
    mangler_navn: "The period needs a name.",
    mangler_tid: "Choose both From and To.",
    mangler_dage: "Choose at least one day.",
    lys: "Light",
    egen_slukketid: "Own turn-off time",
    egen_slukketid_hint: "Otherwise the room's own time for automatic light applies",
    gem: "Save",
    ingen_i_rummet: "When nobody is in the room",
    ingen_hint: "How long the light stays on after the sensor no longer sees anyone. While someone is in the room, it never turns off.",
    ingen_hint_uden_sensor: "There is no motion sensor in the area, so only light you turn on yourself switches off by itself.",
    ingen_hint_ikke_valgt: "The automation has no sensor chosen, so only light you turn on yourself switches off by itself.",
    auto_lys: "Light turned on by the sensor",
    auto_sub: "Turns off after",
    valgt_lys: "Light someone has chosen",
    valgt_sub: "On the card, with a scene, in the app or on the wall. «Never» means it does not turn off by itself",
    hold: "Keep light on",
    hold_hint: "Turned on with «Keep on» at the top of the page or on the card. The sensor and the countdown are then out of play until the light is turned off by hand or the time is up.",
    hold_hint_uden_sensor: "Turned on with «Keep on» at the top of the page or on the card. The countdown is then out of play until the light is turned off by hand or the time is up.",
    hold_i: "Keeps the light on for",
    scener_paa_kortet: "Scenes on the card",
    scener_ingen: "The room has no lights that can show scenes. That takes lights with colour or white light.",
    tilfoej_scener: "Add scenes",
    soeg: "Search for a scene or category",
    faerdig: "Done",
    ingen_scener: "No scenes on the card.",
    haendelser: "Recent events",
    haendelser_hint: "What the room has done and why.",
    vis_alle: "Show all",
    ingen_haendelser: "No events yet.",
    h_taendt_rummet: "Someone came in: on with the light for «All day»",
    h_taendt_tidsrum: "Someone came in: on with the light for {navn}",
    h_taendt_husket: "Someone came in: on with the chosen light",
    h_slukket_bevaegelse: "Off: nobody in the room, automatic light",
    h_slukket_haand: "Off: nobody in the room, chosen light",
    h_valgt: "Light chosen by hand",
    h_slukket_i_haanden: "Turned off by hand",
    h_hold_til: "Keep light on turned on",
    h_hold_fra: "Keep light on turned off",
    h_hold_udloebet: "Keep light on ran out",
    h_pause: "Rumlys paused",
    h_genoptaget: "Pause released: light taken as it was",
    h_ikke_sendt_pause: "A command was not sent because Rumlys is paused",
    h_tidsrum: "New period: {navn}",
    h_tidsrum_slut: "The period ended: the light for «All day»",
    vaelg_lys: "Choose light",
    scene: "Scene",
    farve: "Colour",
    hvidt: "White light",
    kun: "Brightness only",
    varm: "Warm",
    kold: "Cool",
    lysstyrke: "Brightness",
    kun_hint: "Only the brightness changes. The lights keep their colour.",
    tryk_hjul: "Tap the wheel to choose a colour",
    vaelg: "Choose",
    ingen_katalog: "The scenes could not be loaded.",
    b_hvid: "White light · {k} K",
    b_farve: "Colour",
    b_scene: "Scene · {navn}",
    b_kun: "Brightness only",
    taendt: "On",
    slukket: "Off",
    utilgaengelig: "Unavailable",
    holdes_i: "kept on for {tid}",
    hold_lyset: "Keep the light on",
    i_timer: "For {tid}",
    slutter_om: "Ends in {tid} · tap to turn off",
    scener: "Scenes",
    indstillinger_for: "Settings for {navn}",
    vaelg_rum: "Room",
    rum_findes_ikke: "The room does not exist in Rumlys",
    opdateret: "Rumlys has been updated to {version}. This page is still running the previous version.",
    genindlaes: "Reload",
    ny_automatik: "New automation",
    fjern_automatik: "Remove the automation",
    n_tidsrum: "{n} time ranges",
    ingen_tidsrum: "no time ranges",
    bevaegelse_taender: "Motion turns on",
    aut_lamper_hint: "The lights this automation controls. A light belongs to one automation, so two can never pull at the same bulb.",
    aut_ingen_lamper: "The room has no lights yet. Choose them under «Lights» above.",
    aut_sensorer_hint: "The sensors that turn on these lights. Without a sensor the automation does not turn on by itself — but time ranges with fixed light still work.",
    aut_ingen_sensorer: "No sensors are chosen for the room. Tick them under «Sensors» above.",
    hoerer_til: "Belongs to the automation {navn}",
    ser_nogen: "Sees someone now",
    taendte_lamper: "{n} of {i} lights on",
    taendte_automatikker: "{n} of {i} automations running",
    sensor_ser: "sees someone now",
    sensor_fri: "sees no one",
    uden_automatik: "{n} without automation",
    kortets_automatik: "automation: {navn}",
    n_automatikker: "{n} automations",
    en_knap: "1 button",
    n_knapper: "{n} buttons",
    foelger_kortet: "Follows the card {navn}",
    knap_maal: "What the button controls",
    knap_maal_hint: "Choose all the lights in the room, or one automation. The button's own timings come from the automation its lamps belong to.",
    knap_maal_alt: "Each automation turns on its own lamps with its own light",
    scenefelter: "Scene tiles",
    automatisk: "Automatic",
    mindst: "Smallest",
    lille: "Small",
    mellem: "Medium",
    stor: "Large",
    stoerst: "Largest",
    scenenavne: "Scene names",
    uden_navn: "Without",
    med_navn: "With",
    kort_hint: "Lights, keep light on and scenes come from the room. Which lights the card shows, and which scenes it has, is chosen in Rumlys under the room once the card is saved. Until then the card shows the whole room. «Automatic» lets the card follow the width you drag it to.",
    vaelg_rum_hint: "Choose the room in the card's settings",
    kort_ikke_sat_op: "Not set up in Rumlys",
    saet_op: "Set up in Rumlys",
    gruppe_sat_op: "Set up in Rumlys",
    gruppe_ikke_sat_op: "Not set up",
    ikke_sat_op_hint: "The room is not set up in Rumlys yet. Save the card and press «Set up in Rumlys» on it.",
    taend_sluk: "Turn on or off",
    luk: "Close",
    detaljer: "History and settings in Home Assistant",
    findes_ikke: "Does not exist",
    kort_navn: "Rumlys",
    alt_lys: "All lights",
    kort_beskrivelse: "The light in a room from Rumlys: brightness, keep light on and the room's scenes.",
  },
};

export function sprog(hass) {
  const s = String((hass && (hass.locale && hass.locale.language)) || (hass && hass.language) || "da");
  return s.slice(0, 2) === "da" ? "da" : "en";
}

export function tekst(hass, noegle, vaerdier) {
  const tabel = TEKSTER[sprog(hass)];
  let t = tabel[noegle] !== undefined ? tabel[noegle] : TEKSTER.da[noegle] !== undefined ? TEKSTER.da[noegle] : noegle;
  if (vaerdier) Object.keys(vaerdier).forEach((k) => { t = t.split("{" + k + "}").join(String(vaerdier[k])); });
  return t;
}

/* ---------- DOM ---------- */

// Et element med egenskaber og børn. Tekst sættes altid som tekst, aldrig som HTML.
export function h(tag, egenskaber, ...boern) {
  const el = document.createElement(tag);
  Object.entries(egenskaber || {}).forEach(([k, v]) => {
    if (v === undefined || v === null || v === false) return;
    if (k === "class") el.className = v;
    else if (k === "style" && typeof v === "object") Object.assign(el.style, v);
    else if (k.slice(0, 2) === "on" && typeof v === "function") el.addEventListener(k.slice(2), v);
    else if (k in el && typeof v !== "string") el[k] = v;
    else el.setAttribute(k, v === true ? "" : v);
  });
  boern.flat(Infinity).forEach((b) => {
    if (b === null || b === undefined || b === false) return;
    el.appendChild(b instanceof Node ? b : document.createTextNode(String(b)));
  });
  return el;
}

export function ikon(navn, klasse) {
  return h("ha-icon", { icon: navn, class: klasse || "" });
}

/* ---------- farver ---------- */

const FARVE_TILSTANDE = ["xy", "hs", "rgb", "rgbw"];

// Hvidt lys, som Hue-appen tegner det: 2000 K gul-orange, 4200 K hvid, 6500 K lyseblå.
export function hueFarve(kelvin) {
  const k = Math.max(2000, Math.min(6500, kelvin));
  const bland = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  return k < 4200
    ? bland([255, 180, 55], [255, 255, 255], (k - 2000) / 2200)
    : bland([255, 255, 255], [190, 228, 243], (k - 4200) / 2300);
}

// Et farvepunkt er hvidt inden for Duv 0,006 af Planck-kurven (ANSI C78.377).
const HVID_DUV = 0.006;

function planckUv(T) {
  const u = (0.860117757 + 1.54118254e-4 * T + 1.28641212e-7 * T * T) / (1 + 8.42420235e-4 * T + 7.08145163e-7 * T * T);
  const v = (0.317398726 + 4.22806245e-5 * T + 4.20481691e-8 * T * T) / (1 - 2.89741816e-5 * T + 1.61456053e-7 * T * T);
  return [u, v];
}

export function afstandTilHvid(x, y) {
  const n = -2 * x + 12 * y + 3;
  const u = (4 * x) / n;
  const v = (6 * y) / n;
  let mindst = 1;
  for (let T = 1000; T <= 20000; T += 25) {
    const p = planckUv(T);
    const d = Math.hypot(u - p[0], v - p[1]);
    if (d < mindst) mindst = d;
  }
  return mindst;
}

export function kelvinForPunkt(x, y) {
  const n = (x - 0.332) / (0.1858 - y);
  return 449 * n * n * n + 3525 * n * n + 6823.3 * n + 5520.33;
}

export function hsRgb(nuanceGrad, maetning) {
  const s = Math.max(0, Math.min(100, maetning)) / 100;
  const f = (n) => {
    const k = (n + nuanceGrad / 60) % 6;
    return Math.round(255 * (1 - s * Math.max(0, Math.min(k, 4 - k, 1))));
  };
  return [f(5), f(3), f(1)];
}

function xyRgb(x, y) {
  const Y = 1;
  const X = (Y / y) * x;
  const Z = (Y / y) * (1 - x - y);
  let rgb = [
    X * 1.656492 - Y * 0.354851 - Z * 0.255038,
    -X * 0.707196 + Y * 1.655397 + Z * 0.036152,
    X * 0.051713 - Y * 0.121364 + Z * 1.01153,
  ].map((c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(Math.max(c, 0), 1 / 2.4) - 0.055));
  const maks = Math.max(...rgb, 1e-6);
  rgb = rgb.map((c) => Math.round(Math.max(0, c / maks) * 255));
  return rgb;
}

// Lampens egen farve lige nu: hvidt lys som Hue tegner det, en farve som pærens farve, og en
// pære der kun kan dæmpes, som 2700 K.
export function lysFarve(a) {
  const kelvin = Number(a.color_temp_kelvin);
  if (a.color_mode === "color_temp" && kelvin > 0) return hueFarve(kelvin);
  const xy = a.xy_color;
  if (Array.isArray(xy) && xy.length === 2) {
    const x = Number(xy[0]);
    const y = Number(xy[1]);
    if (afstandTilHvid(x, y) <= HVID_DUV) return hueFarve(kelvinForPunkt(x, y));
  }
  const rgb = a.rgb_color;
  if (Array.isArray(rgb) && rgb.length === 3) return rgb.map(Number);
  return hueFarve(2700);
}

export function nuance(rgb) {
  const r = rgb[0] / 255;
  const g = rgb[1] / 255;
  const b = rgb[2] / 255;
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  if (!d) return 0;
  let n = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  n = n * 60 - 195;
  return ((n % 360) + 360) % 360;
}

// Relativ luminans efter WCAG. Over 0,179 giver mørk tekst den bedste kontrast.
export function luminans(rgb) {
  const c = rgb.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

export function css(rgb) {
  return "rgb(" + rgb.join(", ") + ")";
}

export function overgang(farver, retning) {
  if (!farver.length) return "";
  if (farver.length === 1) return css(farver[0]);
  const trin = farver.length - 1;
  return "linear-gradient(" + retning + ", " + farver.map((f, i) => css(f) + " " + Math.round((i * 100) / trin) + "%").join(", ") + ")";
}

// Pærerne bag lamperne: en gruppe foldes ud til sine medlemmer, og hver pære tælles én gang.
export function paerer(hass, ids) {
  const sete = {};
  const ud = [];
  const gaa = (id) => {
    if (sete[id]) return;
    sete[id] = true;
    const st = hass && hass.states ? hass.states[id] : null;
    const a = (st && st.attributes) || {};
    const medlemmer = [].concat(a.group_entities || [], a.entity_id || [])
      .filter((m) => typeof m === "string" && m.indexOf("light.") === 0);
    if (medlemmer.length) medlemmer.forEach(gaa);
    else ud.push(id);
  };
  ids.forEach(gaa);
  return ud;
}

// Den farvetemperatur Scene Presets giver et hvidt farvepunkt: nærmeste punkt i en tabel over
// 2000–6500 K regnet med HA's egne farvefunktioner.
function xyForKelvin(k) {
  const t = k / 100;
  const b = (v) => Math.max(0, Math.min(255, v));
  const r = t <= 66 ? 255 : b(329.698727446 * Math.pow(t - 60, -0.1332047592));
  const g = t <= 66 ? b(99.4708025861 * Math.log(t) - 161.1195681661) : b(288.1221695283 * Math.pow(t - 60, -0.0755148492));
  const bl = t >= 66 ? 255 : t <= 19 ? 0 : b(138.5177312231 * Math.log(t - 10) - 305.0447927307);
  const lin = (c) => (c / 255 > 0.04045 ? Math.pow((c / 255 + 0.055) / 1.055, 2.4) : c / 255 / 12.92);
  const R = lin(r);
  const G = lin(g);
  const B = lin(bl);
  const X = R * 0.664511 + G * 0.154324 + B * 0.162028;
  const Y = R * 0.283881 + G * 0.668433 + B * 0.047685;
  const Z = R * 0.000088 + G * 0.07231 + B * 0.986039;
  return [X / (X + Y + Z), Y / (X + Y + Z)];
}

const KELVIN_TABEL = [];
for (let k = 2000; k <= 6500; k += 50) KELVIN_TABEL.push([k, xyForKelvin(k)]);

function kelvinAfXy(x, y) {
  let bedst = KELVIN_TABEL[0];
  let mindst = Infinity;
  KELVIN_TABEL.forEach((p) => {
    const d = Math.hypot(p[1][0] - x, p[1][1] - y);
    if (d < mindst) {
      mindst = d;
      bedst = p;
    }
  });
  return bedst[0];
}

// Gennemsnitsfarven i en scenes billede, målt i browseren én gang pr. billede.
const billedFarver = {};
const billedMaalinger = {};

function maalBillede(url) {
  if (!billedMaalinger[url]) {
    billedMaalinger[url] = new Promise((resolve) => {
      const billede = new Image();
      billede.onload = () => {
        const c = document.createElement("canvas");
        c.width = 32;
        c.height = 32;
        const ctx = c.getContext("2d");
        ctx.drawImage(billede, 0, 0, 32, 32);
        const px = ctx.getImageData(0, 0, 32, 32).data;
        const sum = [0, 0, 0];
        for (let i = 0; i < px.length; i += 4) {
          sum[0] += px[i];
          sum[1] += px[i + 1];
          sum[2] += px[i + 2];
        }
        billedFarver[url] = sum.map((s) => Math.round(s / (px.length / 4)));
        resolve(billedFarver[url]);
      };
      billede.onerror = () => resolve(null);
      billede.src = url;
    });
  }
  return billedMaalinger[url];
}

// Hvide scener med de punkter, en pære kan genkendes på: lysstyrke og, for hvert punkt, både
// farvepunktet og den farvetemperatur (mired), en hvid pære får.
function hvideScener(katalog) {
  if (!katalog._hvide) {
    katalog._hvide = katalog.scener
      .filter((s) => s.billede && s.punkter.length && s.punkter.every(([x, y]) => afstandTilHvid(x, y) <= HVID_DUV))
      .map((s) => ({ billede: s.billede, bri: s.bri, punkter: s.punkter.map(([x, y]) => ({ x, y, mired: 1e6 / kelvinAfXy(x, y) })) }));
  }
  return katalog._hvide;
}

// Hvor langt en pære er fra en scenes nærmeste punkt: 1 er grænsen. Pærerne afrunder lidt, så der
// tillades 6 i lysstyrke, 12 mired og 0,01 i farvepunkt. Scenens farvetemperatur klemmes ind i
// pærens eget område først (Aqara T2 CCT kan ikke gå under 2700 K).
function afstandTilPunkt(scene, a) {
  const bri = Number(a.brightness);
  if (!(bri > 0) || Math.abs(bri - scene.bri) > 6) return null;
  const kelvin = Number(a.color_temp_kelvin);
  const koldest = Number(a.max_color_temp_kelvin) > 0 ? 1e6 / Number(a.max_color_temp_kelvin) : 0;
  const varmest = Number(a.min_color_temp_kelvin) > 0 ? 1e6 / Number(a.min_color_temp_kelvin) : Infinity;
  const xy = a.xy_color;
  let bedst = null;
  scene.punkter.forEach((p, i) => {
    let d;
    if (a.color_mode === "color_temp" && kelvin > 0) d = Math.abs(1e6 / kelvin - Math.min(varmest, Math.max(koldest, p.mired))) / 12;
    else if (Array.isArray(xy) && xy.length === 2) d = Math.hypot(Number(xy[0]) - p.x, Number(xy[1]) - p.y) / 0.01;
    else return;
    if (d <= 1 && (!bedst || d < bedst.d)) bedst = { d, i };
  });
  return bedst;
}

// Den hvide scene alle tændte pærer står i. En scene med flere punkter kræver pærer på så mange
// forskellige punkter; ellers ligner én farvetemperatur ved fuld lysstyrke flere scener.
function findHvidScene(scener, lys) {
  let bedst = null;
  let mindst = Infinity;
  scener.forEach((scene) => {
    if (scene.punkter.length > 1 && lys.length < 2) return;
    const brugt = {};
    let sum = 0;
    for (const st of lys) {
      const m = afstandTilPunkt(scene, st.attributes);
      if (!m) return;
      brugt[m.i] = true;
      sum += m.d;
    }
    if (Object.keys(brugt).length < Math.min(lys.length, scene.punkter.length)) return;
    if (sum < mindst) {
      mindst = sum;
      bedst = scene;
    }
  });
  return bedst;
}

// Farverne i lamperne lige nu, uden dubletter og sorteret efter nuance. Står alle tændte pærer i en
// hvid scene, er det farven fra scenens billede; er billedet ikke målt endnu, kaldes efterMaaling.
export function rummetsFarver(hass, lamper, katalog, efterMaaling) {
  const taendte = paerer(hass, lamper)
    .map((id) => hass.states[id])
    .filter((st) => st && st.state === "on");
  const direkte = lamper.map((id) => hass.states[id]).filter((st) => st && st.state === "on");
  const lys = taendte.length ? taendte : direkte;
  if (!lys.length) return [];
  const scene = katalog && katalog.scener.length ? findHvidScene(hvideScener(katalog), lys) : null;
  if (scene && !billedFarver[scene.billede]) maalBillede(scene.billede).then((f) => { if (f && efterMaaling) efterMaaling(); });
  let farver = scene && billedFarver[scene.billede] ? [billedFarver[scene.billede]] : lys.map((st) => lysFarve(st.attributes));
  farver = farver.filter((f, i) => farver.findIndex((g) => g.join() === f.join()) === i);
  farver.sort((x, y) => nuance(x) - nuance(y));
  return farver;
}

export function kanFarve(hass, lamper) {
  return paerer(hass, lamper).some((id) => {
    const st = hass.states[id];
    const modes = (st && st.attributes && st.attributes.supported_color_modes) || [];
    return modes.some((m) => FARVE_TILSTANDE.indexOf(m) >= 0);
  });
}

// Rumlys' lampe i én farve, som ikonsættet «rumlys»: til menuen i venstre side og de steder, Rumlys selv
// viser sit ikon. Den er tegnet efter brand-ikonet, som beholder sine farver og vises af Home Assistant
// selv. Kortfilen indlæses på alle sider, så ikonet er klar, før menuen tegnes.
// En ny automatik starter med det samme lys og de samme tider, som et nyt rum altid har fået.
export const STANDARD_LYS = { type: "hvid", lysstyrke: 100, kelvin: 3000 };
// Knappens finindstillinger: standard, mindste og største værdi, trin og enhed. Standarden er
// dét, knapperne gjorde før 0.9.0, så en knap, ingen har rørt, opfører sig som før.
export const DAEMP_FELTER = [
  ["graense", 0.8, 0.1, 5, 0.1, "sek."],
  ["skridt", 10, 1, 50, 1, "%"],
  ["pause", 0.1, 0.05, 2, 0.05, "sek."],
  ["overgang", 0.05, 0, 1, 0.05, "sek."],
  ["vend", 51, 1, 99, 1, "%"],
];
export const DOBBELT_FELTER = [["vindue", 0.3, 0.1, 1, 0.05, "sek."]];

// Trappen: Rumlys saetter selv lysstyrken i skridt paa lamper, der ikke kan lave en overgang.
// Pausen er det ene tal, der betyder noget - antallet af skridt foelger af overgangstiden.
export const TRAPPE_FELTER = [
  ["pause", 0.2, 0.05, 2, 0.05, "sek."],
  ["mindste", 15, 1, 60, 1, "%"],
];

// Home Assistants farvetilstande, hvor lysstyrken kan saettes. "onoff" og "unknown" kan ikke.
const LYSSTYRKETILSTANDE = ["brightness", "color_temp", "hs", "rgb", "rgbw", "rgbww", "white", "xy"];

// Laver lampen selv overgangen? LightEntityFeature.TRANSITION.
export function kanSelvOvergang(st) {
  return Boolean(st && ((st.attributes.supported_features || 0) & 32));
}

// Kan lampen daempes, men ikke selv lave en overgang? Saa trapper Rumlys den.
export function kanTrappes(st) {
  if (!st || kanSelvOvergang(st)) return false;
  return (st.attributes.supported_color_modes || []).some((m) => LYSSTYRKETILSTANDE.indexOf(String(m)) >= 0);
}


export const STANDARD_TIDER = { sluk_efter_bevaegelse: 30, sluk_efter_tryk: 5, hold_tid: 4 };

export const RUMLYS_IKON = "rumlys:lampe";  // selve ikonet står i ikoner/rumlys-ikoner.js

// Et korts id, som Rumlys kender kortet på. crypto.randomUUID findes kun over https; getRandomValues
// findes også, når Home Assistant åbnes over almindelig http på husets netværk.
export function nytKortId() {
  const tal = new Uint8Array(6);
  crypto.getRandomValues(tal);
  return "k" + Array.from(tal, (b) => b.toString(16).padStart(2, "0")).join("");
}

/* ---------- kortene på en fane ---------- */

// Er kortets opsætning for rummet? Kortet peger på området; kort fra før 0.4.8 har rummets id i `rum`.
export function erRummetsKort(config, rum) {
  return config.omraade ? config.omraade === rum.omraade : !!config.rum && config.rum === rum.id;
}

// Pærens navn uden de første ord, den deler med rummet: «Kontor Loftspots» i Kontor bliver «Loftspots».
export function kortNavn(navn, rumNavn) {
  const ord = String(navn).split(" ");
  const rumOrd = String(rumNavn || "").toLowerCase().split(" ");
  let i = 0;
  while (i < ord.length - 1 && i < rumOrd.length && ord[i].toLowerCase() === rumOrd[i]) i += 1;
  return ord.slice(i).join(" ");
}

// Rumlys-kortene i en fanes opsætning, i den rækkefølge de står — også inde i stakke, betingede kort og pop-ups.
export function fanensKort(fane) {
  const kort = [];
  const gaa = (x) => {
    if (Array.isArray(x)) x.forEach(gaa);
    else if (x && typeof x === "object") {
      if (x.type === "custom:rumlys-card") kort.push(x);
      else Object.keys(x).forEach((k) => gaa(x[k]));
    }
  };
  gaa(fane);
  return kort;
}

// Hvilke lamper hvert af rummets kort på én fane viser. Sidepanelet og kortene bruger samme regel:
// - En lampe kan kun stå på ét kort på fanen, og et kort for hele rummet optager dem alle.
// - Rumlys' valg for kortet (`valg` efter kortets id) er en liste af lamper; en tom liste er hele rummet, og null er
//   ingen lamper. Et kort, Rumlys ikke kender endnu — også et kort uden id — viser sine egne `lamper` fra
//   0.4.9–0.4.10 eller hele rummet.
// - Kort, Rumlys kender, går forud for de andre — ellers går det øverste forud. Et kort uden id går ikke forud, for
//   så ville det miste sin plads, når det får et id. Et kort, hvis lamper allerede står på et andet kort, viser
//   ingen og peger på det kort.
// - Står samme kort flere gange på fanen — samme id, eller samme opsætning uden id — optager det sine lamper, men
//   ingen af gangene viser dem, før kortene er skilt ad; ellers styrer to kort de samme lamper.
// `kortListe` er fanens kort for rummet i rækkefølge, `rumLamper` rummets lamper. For hvert kort gives
// {lamper, optager, hele, ingen, spaerretAf, dublet}: `lamper` er dem, kortet viser, `optager` dem, ingen andre kort
// på fanen kan få, og `spaerretAf` indekset på det kort, der allerede har kortets lamper.
// Kortets lamper, scener og ikon. Kortet er en betjeningsflade, ikke en ejer: to kort må gerne
// vise den samme lampe, og der er derfor intet at fordele mellem dem. Indtil 0.5.0 delte kortene
// rummets lamper mellem sig, og et kort, hvis lamper stod på et andet kort, kunne ikke bruges.
export function kortetsValg(kortConfig, rumLamper, valg, rumScener) {
  const c = kortConfig || {};
  const kendt = !!c.kort && Object.prototype.hasOwnProperty.call(valg || {}, c.kort);
  const gemt = kendt ? valg[c.kort] : null;
  const oenskede = gemt ? gemt.lamper : Array.isArray(c.lamper) ? c.lamper : [];
  const egne = rumLamper.filter((l) => (oenskede || []).indexOf(l) >= 0);
  // «Alt lys» kan have fravalgt enkelte lamper — fx en 3D-printers lys — og er stadig alt lys:
  // en ny lampe i området er med, uden at nogen retter kortet. Derfor gemmes undtagelserne.
  const undtagne = (gemt && gemt.undtagen) || [];
  // Ingen valgte lamper — eller ingen af dem i rummet længere — er hele rummet.
  const lamper = egne.length ? egne : rumLamper.filter((l) => undtagne.indexOf(l) < 0);
  return {
    kendt,
    lamper,
    undtagne: egne.length ? [] : rumLamper.filter((l) => undtagne.indexOf(l) >= 0),
    // Et kort med fravalg er stadig rummets kort: det hedder «Alt lys» og optager alle lamperne.
    hele: !egne.length || egne.length === rumLamper.length,
    scener: gemt && gemt.scener ? gemt.scener : rumScener || [],
    ikon: gemt ? gemt.ikon || null : null,
  };
}

// Kører siden her stadig kode fra før en opdatering? Filerne har versionen i deres adresse, så
// en fane, der har stået åben, bliver ved med den udgave, den hentede. Før stod der en notits om
// at trykke Ctrl+F5; nu spørger vi Rumlys, hvad der kører, og lægger en besked i bunden af siden
// med en knap, der genindlæser.
//
// «duration: -1» er det, der gør, at den bliver stående — 0 ville lukke en besked i stedet for at
// vise en (set i notification-manager.ts).
let versionLytter = false;
let meldtVersion = null;

export function tjekVersion(hass) {
  if (!hass || !hass.connection || typeof document === "undefined") return;
  if (!versionLytter) {
    versionLytter = true;
    // Og igen, hver gang browseren forbinder: en opdatering kommer med en genstart, og det er
    // netop dér, den her side bliver forældet. Uden det blev der kun tjekket, da siden blev
    // indlæst — og da passede versionerne jo (0.7.1 var for sent ude til sin egen besked).
    try {
      hass.connection.addEventListener("ready", () => _spoergVersion(hass));
    } catch (_fejl) {
      // Et websocket-bibliotek uden addEventListener. Så bliver det ved tjekket ved indlæsningen.
    }
  }
  _spoergVersion(hass);
}

function _spoergVersion(hass) {
  hass.connection.sendMessagePromise({ type: "rumlys/version" }).then(
    (svar) => {
      if (!svar || !svar.version || svar.version === VERSION) return;
      // Samme udgave meldt før: beskeden står der allerede, eller den er lukket med vilje.
      if (meldtVersion === svar.version) return;
      meldtVersion = svar.version;
      const rod = document.querySelector("home-assistant");
      if (!rod) return;
      rod.dispatchEvent(
        new CustomEvent("hass-notification", {
          bubbles: true,
          composed: true,
          detail: {
            id: "rumlys-opdateret",
            message: tekst(hass, "opdateret", { version: svar.version }),
            duration: -1,
            dismissable: true,
            action: { text: tekst(hass, "genindlaes"), action: () => location.reload() },
          },
        })
      );
    },
    () => {
      // Et Rumlys fra før 0.7.0 kender ikke kommandoen. Så er der intet at melde.
    }
  );
}

// Rummets ikoner: det valgte ikon, ellers lampernes egne i rummets rækkefølge. En lampe uden eget ikon —
// fx en Zigbee2MQTT-gruppe — får sine pærers; hvert ikon vises én gang.
export function rummetsIkoner(hass, lamper, ikon) {
  if (ikon) return [ikon];
  const ikoner = [];
  lamper.forEach((id) => {
    const st = hass && hass.states ? hass.states[id] : null;
    let fundet = st && st.attributes.icon;
    if (!fundet) {
      const paere = paerer(hass, [id]).map((p) => hass.states[p]).find((s) => s && s.attributes.icon);
      fundet = paere ? paere.attributes.icon : "mdi:lightbulb";
    }
    if (ikoner.indexOf(fundet) < 0) ikoner.push(fundet);
  });
  return ikoner.length ? ikoner : [RUMLYS_IKON];
}

// Op til tre ikoner i en stak; er der flere, de to første og «+N».
export function ikonStak(ikoner) {
  const felter = ikoner.length > 3 ? ikoner.slice(0, 2) : ikoner;
  const stak = felter.map((i) => h("span", { class: "ikon" }, ikon(i)));
  if (ikoner.length > 3) stak.push(h("span", { class: "ikon flere" }, "+" + (ikoner.length - 2)));
  return h("div", { class: "ikoner" }, stak);
}

// Hvidt lys eller farve på mindst én pære — det, en scene kræver. Samme regel som kortet.
// Hvad en lampe kan: kan den dæmpes, kan dens hvide lys stilles fra gult til køligt, og kan den
// vise farver. En gruppe kan det, en af dens pærer kan. Bruges til mærkerne ud for lamperne.
export function lampensEvner(hass, entityId) {
  const modes = paerer(hass, [entityId]).reduce((samlet, id) => {
    const st = hass.states[id];
    return samlet.concat(((st && st.attributes && st.attributes.supported_color_modes) || []));
  }, []);
  const farve = modes.some((m) => FARVE_TILSTANDE.indexOf(m) >= 0);
  return { daemp: modes.some((m) => m !== "onoff"), temp: modes.indexOf("color_temp") >= 0, farve };
}

export function kanHvid(hass, lamper) {
  return (
    paerer(hass, lamper).some((id) => ((hass.states[id] && hass.states[id].attributes.supported_color_modes) || []).indexOf("color_temp") >= 0) ||
    kanFarve(hass, lamper)
  );
}

export function kelvinGraenser(hass, lamper) {
  let min = 6500;
  let max = 2000;
  paerer(hass, lamper).forEach((id) => {
    const a = (hass.states[id] && hass.states[id].attributes) || {};
    if (Number(a.min_color_temp_kelvin) > 0) min = Math.min(min, Number(a.min_color_temp_kelvin));
    if (Number(a.max_color_temp_kelvin) > 0) max = Math.max(max, Number(a.max_color_temp_kelvin));
  });
  return min < max ? [min, max] : [2000, 6500];
}

/* ---------- scener ---------- */

let katalogLoefte = null;

// Scenekataloget: kategorier, scener med billede og farvepunkter. Hentes én gang pr. side.
export function hentScener() {
  if (!katalogLoefte) {
    katalogLoefte = (async () => {
      for (let forsoeg = 0; forsoeg < SCENE_FORSOEG; forsoeg++) {
        if (forsoeg) await new Promise((r) => setTimeout(r, SCENE_PAUSE_MS));
        const katalog = await hentKatalog();
        if (katalog) return katalog;
      }
      return { scener: [], efterId: {}, kategorier: [] };
    })();
  }
  return katalogLoefte;
}

// Scenerne fra den første kilde, der svarer. null, hvis ingen gør.
async function hentKatalog() {
  for (const [url, billeder] of SCENE_KILDER) {
    try {
      const svar = await fetch(url);
      if (!svar.ok) continue;
      const d = await svar.json();
      const kategorier = {};
      (d.categories || []).forEach((c) => { kategorier[c.id] = c.name; });
      const scener = (d.presets || []).map((p) => ({
        id: p.id,
        navn: p.name,
        kategori: kategorier[p.categoryId] || "",
        billede: p.img ? billeder + p.img : null,
        bri: Number(p.bri) > 0 ? Number(p.bri) : 255,
        punkter: (p.lights || []).map((l) => [l.x, l.y]),
      }));
      const efterId = {};
      scener.forEach((s) => { efterId[s.id] = s; });
      return { scener, efterId, kategorier: Object.values(kategorier) };
    } catch (e) {
      // næste kilde
    }
  }
  return null;
}

// En scenes farver som overgang — til felter uden billede og til tidslinjen.
export function sceneFarver(scene) {
  if (!scene || !scene.punkter.length) return [hueFarve(2700)];
  let farver = scene.punkter.map(([x, y]) => (afstandTilHvid(x, y) <= HVID_DUV ? hueFarve(kelvinForPunkt(x, y)) : xyRgb(x, y)));
  farver = farver.filter((f, i) => farver.findIndex((g) => g.join() === f.join()) === i);
  farver.sort((a, b) => nuance(a) - nuance(b));
  return farver;
}

/* ---------- lysvalg ---------- */

// Et lysvalg som farve til felter og tidslinje.
export function lysvalgBaggrund(lys, katalog) {
  if (!lys) return css(hueFarve(2700));
  if (lys.type === "hvid") return "linear-gradient(135deg, #fffaf3, " + css(hueFarve(Number(lys.kelvin) || 2700)) + ")";
  if (lys.type === "farve" && Array.isArray(lys.farve)) return "linear-gradient(135deg, #ffffff, " + css(hsRgb(lys.farve[0], lys.farve[1])) + ")";
  if (lys.type === "scene") {
    const scene = katalog && katalog.efterId[lys.scene];
    if (scene && scene.billede) return "center / cover no-repeat url('" + scene.billede + "')";
    return overgang(sceneFarver(scene), "135deg");
  }
  return "linear-gradient(135deg, #fffaf3, " + css(hueFarve(2700)) + ")";
}

export function beskrivLys(hass, lys, katalog) {
  if (!lys) return "";
  let t;
  if (lys.type === "hvid") t = tekst(hass, "b_hvid", { k: lys.kelvin });
  else if (lys.type === "farve") t = tekst(hass, "b_farve");
  else if (lys.type === "scene") {
    const scene = katalog && katalog.efterId[lys.scene];
    t = tekst(hass, "b_scene", { navn: scene ? sceneNavn(hass, scene) : lys.scene });
  } else t = tekst(hass, "b_kun");
  return lys.lysstyrke ? t + " · " + lys.lysstyrke + " %" : t;
}

// Danske navne til Hues standardscener.
const DANSKE_SCENER = {
  "b6f58e22-677f-4670-8677-3dea4ac60383": "Natlys",
  "8f55e62a-e5f8-456a-9e8b-61f314bd4e99": "Dæmpet",
  "e03267e7-9914-4f47-97fe-63c0bd317fe7": "Hvile",
  "e71b2ef3-1b15-4c4b-b036-4b3d6efe58f8": "Afslapning",
  "84ebc26c-9d61-4d25-830c-41ea66f1c325": "Klart",
  "035b6ecf-414e-4781-abc7-3911556097cb": "Læs",
  "6d10a807-7330-46d1-b093-c15520ba72c0": "Køligt",
  "0cbec4e8-d064-4457-986a-fe6078a63f39": "Koncentration",
  "0eeacfc5-2d81-4035-a23d-4a9bc02af965": "Energi",
};
export const STANDARDSCENER = Object.keys(DANSKE_SCENER);

export function sceneNavn(hass, scene) {
  if (sprog(hass) === "da" && DANSKE_SCENER[scene.id]) return DANSKE_SCENER[scene.id];
  return scene.navn;
}

// Scene Presets' kategorier på dansk.
const DANSKE_KATEGORIER = {
  Defaults: "Standard",
  Refreshing: "Forfriskende",
  Cozy: "Hyggelig",
  "Party vibes": "Fest",
  Serenity: "Sindsro",
  Dreamy: "Drømmende",
  Peaceful: "Fredfyldt",
  Sunrise: "Solopgang",
  Luxurious: "Luksus",
  Pure: "Rent",
  Lush: "Frodig",
  Futuristic: "Futuristisk",
  Halloween: "Halloween",
  "Winter holidays": "Juletid",
  Daily: "Hverdag",
  "Race Day": "Racerdag",
  Romantic: "Romantisk",
  Vibrant: "Livlig",
  Wanderlust: "Udlængsel",
  Rustic: "Rustik",
  "Misc Additions": "Andet",
  "Winter whisper": "Vinterhvisken",
  "Sports live": "Sport",
};

export function kategoriNavn(hass, navn) {
  return sprog(hass) === "da" && DANSKE_KATEGORIER[navn] ? DANSKE_KATEGORIER[navn] : navn;
}

/* ---------- tider ---------- */

export function restTekst(hass, ms) {
  const sek = Math.max(0, Math.round(ms / 1000));
  if (sek < 60) return tekst(hass, "sek", { n: sek });
  const min = Math.ceil(sek / 60);
  const t = Math.floor(min / 60);
  const m = min % 60;
  if (!t) return tekst(hass, "min", { n: m });
  return m ? tekst(hass, "timer", { n: t }) + " " + tekst(hass, "min", { n: m }) : tekst(hass, "timer", { n: t });
}

export function klokken(hass, iso, medSekunder) {
  const d = new Date(iso);
  const valg = { hour: "2-digit", minute: "2-digit" };
  if (medSekunder) valg.second = "2-digit";
  return d.toLocaleTimeString(sprog(hass) === "da" ? "da-DK" : undefined, valg);
}

/* ---------- rummet lige nu ---------- */

// Tilstanden som tekst, med nedtællingen eller hvornår «hold lys» slutter.
export function statusTekst(hass, entiteter) {
  const tilstand = entiteter && hass.states[entiteter.tilstand];
  if (!tilstand) return "";
  const t = tekst(hass, "t_" + tilstand.state);
  if (tilstand.state === "hold") {
    const hold = hass.states[entiteter.hold];
    const slutter = hold && hold.attributes.slutter;
    return slutter ? t + " " + tekst(hass, "til_kl", { kl: klokken(hass, slutter) }) : t;
  }
  const slukker = tilstand.attributes.slukker;
  if (slukker) return t + " · " + tekst(hass, "slukker_om", { tid: restTekst(hass, new Date(slukker) - Date.now()) });
  return t;
}

export function haendelseTekst(hass, h) {
  switch (h.hvad) {
    case "taendt":
      if (h.lys === "tidsrum") return tekst(hass, "h_taendt_tidsrum", { navn: h.navn });
      return tekst(hass, h.lys === "husket" ? "h_taendt_husket" : "h_taendt_rummet");
    case "slukket":
      return tekst(hass, h.kilde === "haand" ? "h_slukket_haand" : "h_slukket_bevaegelse");
    case "tidsrum":
      return h.navn ? tekst(hass, "h_tidsrum", { navn: h.navn }) : tekst(hass, "h_tidsrum_slut");
    default:
      return tekst(hass, "h_" + h.hvad);
  }
}

// Fortæl kort og sidepanel, at et rum er ændret, så de henter det igen.
export function meldOpdateret(rumId) {
  window.dispatchEvent(new CustomEvent(OPDATERET, { detail: { rum: rumId } }));
}
