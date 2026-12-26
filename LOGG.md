# Arbetslogg · Sista Ljuset

## v6 — 2026-12-26 · Muse (Baxter) · Vapen och försvar
- Start med händer/knuff. Närstrid: kniv snabb/tyst/kort, kofot öppnar låsta skåp (+material), baseballträ/hammare knuffar hårt, yxa stark/långsam och hugger material ur träd, machete sällsynt/snabb/stark.
- Pilbåge/armborst tysta, pilar återanvänds ibland. Pistol/hagelgevär (5 hagel)/gevär sällsynta i polisstationen, högljudda — skott lockar zombies inom 750–950 px, ammo nästan aldrig tillbaka i Älvudden (168 h).
- Vapen hittas där de hör hemma: villor kniv/träd/machete/kläder, verkstad kofot/hammare/yxa, bondgård yxa/pilbåge/pilar, lager armborst/pilar, polis pistol/hagel/gevär+ammo. Vapen slits per träff och går sönder till händer; bok/kunskap minskar slitage och ökar skada. Vapen + hållbarhet/ammo visas i liten pill vid attackknappen.
- Försvar: avstånd/knuff, dörrar/barrikader som förut, tjocka kläder (loot i villor, max 3 lager) minskar bettskadan 12 % per lager, ljuddisciplin — tysta vapen lockar ingen, högljudda lockar alla i närheten. Inga zombie ranged, inga spells/klasser.
- Att veta: headless-testat (händer/kniv/träd/yxa/machete skada+knuff+slitage, båge tyst+pilar, pistol lockar zombie på 600 px+ammo, hagel 5 skott, tomt gevär skjuter inte, vapen går sönder, verkstad-loot kofot/hammare/yxa, kläder minskar bett, inga sidfel). Riktig iPhone/multiplayer återstår.
- Filer: js/sista-ljuset.js, index.html, version.json, LOGG.md

## v5 — 2026-12-26 · Muse (Baxter) · HUD-ikoner, Poison, inga spells/klasser, zombie-minne
- Stora hunger/törst/infektion-rutan borttagen helt (Robins val 3): små runda ring-ikoner runt karaktären 🍗/💧, ☣ bara när infektion >0. Gul under 30 %, röd/pulserande under 15 %. Tryck på ikon äter/dricker/tar medicin och visar exakt procent. Plundring 20:00–22:30 som liten klocka upptill, tryck visar bas/förråd.
- Biten/infekterad: grön Poison-silhuett/glöd runt karaktären i alla vinklar, synk via lk.slInf till andra spelare, försvinner när infektionen är borta.
- Zombies bara närstrid/bett, inga projektiler/spells/range. Alla Mörkervalv-spells borttagna ur UI och användning: spellknappar, ultimat, manabar, spellbok/talanger/förmågeträd dolda/blockerade. Bara närstrid/vapen/kunskaper.
- Ingen klassval/registrering: alla börjar som Överlevare utan klass/bakgrund, fria kunskaper. Gamla hjältar migreras till Överlevare med namn/utseende/level kvar.
- Buggfix: jagande utomhus-zombies försvinner inte längre när spelaren går in i hus och ut igen. Rotorsak: travel() nollade mobs vid zonbyte. Nu sparas position/hälsa/aggro, zombies samlas/väntar utanför dörren och fortsätter jaga. Hus är ingen gratis reset.
- Att veta: headless-testat 844x390 + 390x844 (ingen stor ruta, ikoner/varning, infektion av/på, äta/dricka/medicin, panel döljer ikoner, Poison på/av, zombie ingen skada på avstånd, spells dolda/blockerade, skapare utan klasser, gammal hjälte migrerar, zombiegrupp in/ut hus med samma cid/hälsa/aggro kvar). Riktig iPhone/multiplayer återstår Robins test.
- Filer: js/sista-ljuset.js, index.html, version.json, LOGG.md

## v4 — 2026-12-26 · Muse (Baxter) · Fas 2 steg 1: Älvudden på riktigt
- Älvudden en stor zon (210x210) med slingrande älv och bro, 30 hus alla med insida: villaområde, centrum (mataffär/apotek/skola/bibliotek/polis), öster om älven sjukhus/vårdcentral/verkstad/industri/lager/hamn, bondgårdar och öde hus, väg norrut mot Norrhamn låst.
- Start i skogsbrynet sydväst, ingen säker zon, PvP överallt i Älvudden (även inne i hus). Kolonin släppt tillsvidare — den ligger senare i Norrhamn.
- Loot långsam återkomst: mat/medicin 4 h, vatten 1 h, bok/material 24 h, ammunition 168 h (nästan aldrig i Älvudden).
- Många långsamma zombies i centrum/sjukhus/mataffär/bro, färre i skogen, zombies inne i hus, infektion vid bett.
- Basgrund: vilket hus som helst som lagets enda bas, generator som hjärta (rensa huset först), verkstad barrikad 2 material, förråd. Plundring 20:00–22:30 svensk tid visas i HUD, basen skyddad utanför. Död: loot tappas, level behålls, kunskap nollställs; solo/helat laget dött = basen låses, vakna i skogsbrynet, rensa + generator för återtagning.
- Start/HUD städat: SISTA LJUSET-titel, ingen Kronstad/Lindbyn/koloni, hunger/törst/infektion-HUD.
- Att veta: headless-testat 844x390 + 390x844 (start utkant, brogång, villa+mataffär-insida, loot, bas+generator, zombiegrupp/infektion, inga sidfel). Riktig iPhone/multiplayer/PvP två enheter återstår Robins test. Lag max 4, sovande kropp offline, full plundringsskydd mot andra spelare och delad bas-synk är fas 2 steg 3.
- Filer: js/sista-ljuset.js, js/1-grund.js, js/3-strid.js, js/10-v11.js, index.html, version.json, LOGG.md


## Logg

### v3 · 2026-12-26 · Muse
Eget Firebase-projekt sista-ljuset (Spark, gratis, ingen Blaze) inkopplat:
konton (Google/gäst anonym), sparfiler, chatt och multiplayer-presence via
Firestore + Realtime Database europe-west1. Lokala mocken borttagen.
firestore.rules + database.rules.json i repot (anpassade från Mörkervalvs
skärpta regler, ingen catch-all) — måste publiceras i Firebase Console
innan online fungerar, databaserna är låsta tills dess.
Mörkervalvs Firebase används INTE.

### v2 · 2026-12-26 · Muse
Mörkervalvs motor och karaktärer (18 vinklar) inkopplade. Älvudden testyta:
kolonin som säker start, mataffär/apotek/bibliotek/verkstad/bas-hus,
långsamma zombies, loot, hunger/törst/infektion i HUD, bas att ta över,
verkstad för barrikader, död tappar loot/behåller level/kunskap nollställs,
vaknar i bas eller koloni. Valvmonster/följeslagare borttagna.
Lokal gäst-körning, Mörkervalvs Firebase används INTE.

### v1 · 2026-12-26 · Muse
Enkel testyta (ersatt av v2).
