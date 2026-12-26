# Arbetslogg · Sista Ljuset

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
