## v17 — 2026-12-26 (Muse/Baxter) · Ett vapen, Mörkervalvs itemsystem
- Robin skärmbild v16: equipade hammare och såg två olika hammare — "känns som du gjort ett nytt system än tagit över items från mörkervalv". Rätt: rotorsaken var ett parallellt vapenlager i v15. Vapen-itemet hade basen b='Hammare' som Mörkervalvs figur inte känner igen, så motorn ritade sitt eget vapen vid höften/ryggen OCH v15 ritade ett extra stort handvapen ovanpå.
- Fix: vapen är nu riktiga Mörkervalv-items (s='vapen', b=Klubba/Yxa/Dolk/Svärd/Båge/Stav) i utrustningsplatsen hero.eq.vapen. Figuren själv (drawHero2/h2weapon) ritar exakt ett vapen i 18 vinklar med rätt storlek/grepp. Det extra handlagret är borttaget. Obeväpnad = nw=1, inget klassvapen vid höften. Equipa byter helt, gamla vapnet tillbaka i väskan. Samma itemikon i väska, på attackknappen och formen i handen. Skjutvapen (pistol/hagelgevär/gevär) kodritade i samma stil i stället för trollstav, synliga för andra via lk.slWep/slGun.
- Migrering: befintliga vapen normaliseras till rätt basform, dubbletter (samma id i väska+equipat) rensas, gammalt Mörkervalv-vapen/transmog/dolk2 flyttas till väskan, äldre sparning med vapen bara i SL2.weapon återskapas som item — inget tappas, exakt ett vapen equipat.
- Tjocka kläder på = riktig rustningsplats (Läderrustning, syns på figuren), av = platsen tom; gammal rustning till väskan.
- Synlig loot kodritad i Mörkervalv-stil (plankor/skrot, medicinburk med rött kors, mat, vattenflaskor, bensindunk, ammunitionslåda, pilar, bok, jacka, vapen lutat mot hylla) i rätt storlek på hylla/golv — inga stora emoji-föremål. Samma kodritade ikoner i väskan och loot-rutan.
- Fönster på riktiga ytterväggar (Robin Apoteket v16: zombiehänderna satt mitt i medicinhyllan som en tavla): fönster räknas ut per hus på väst/östvägg + norrvägg i luckor utan hyllor/möbler/loot, ritas alltid, inbrottszombien slår på och klättrar in genom samma sidofönster (spawn innanför det fönstret), utomhus på sydfasaden bredvid dörren i stället för på taket. Svept alla 30 hus.
- Filer: js/sista-ljuset.js, js/10-v11.js (BUILD 17), index.html (?v=17), version.json, LOGG.md. Inget ändrat i morkervalv-repot.

## v16 — 2026-12-26 (Muse)
- **Poison-silhuett fixad (Robins skärmbild: full röd infektionsstapel men ingen grön silhuett):** rotorsaken var att offset-kopiorna ritades normalfärgade med låg alpha och täcktes av slutritningen. Nu renderas figuren till offscreen, tintas helt grön och läggs som tydlig kontur runt hela figuren i alla 18 vinklar, starkare ju högre infektion, lätt pulserande, gröna droppar vid hög infektion, försvinner vid 0. Syns även bakifrån och för andra spelare via lk.slInf.
- Verifierat i v15/v16: ingen Baseballträ-pill i HUD (vapnet sitter på attackknappen), verkstadsgolvet är fyllt med synlig loot.

# Arbetslogg · Sista Ljuset

## v15 — 2026-12-26 · Muse (Baxter) · Block-animation, knuff, zombieljud + jeep 18 vinklar
- Robin: animation när man trycker block, animation när man lyckas få bort en zombie, realistiskt zombieljud som blir läskigare desto fler det är.
- BLOCK: karaktären hukar med armar/sköld upp i alla 18 vinklar medan blockknappen hålls, gnist/skak när klösning träffar blocken, synligt för andra spelare via lk.slBlk. Lyckad block mot grepp: knuff-animation på spelaren, zombien stapplar bakåt med flaxande armar, damm, stjärnor och 1,1 s stun som andrum. För sen block = bett som förut.
- Zombieljud proceduralt WebAudio (inga filer): lågt stön/gurgel/andning/käkklick med formantfilter och distortion, positionsljud med pan/avstånd, varje zombie egen röst och timing så det inte låter loopat. Fler zombies = fler röster i lager (tak 8), mörkare kör från 5, hjärtslag när 3+ är nära eller 8+ inom hörhåll. Mastervolym med tak + kompressor mot klippning, SETG.sfx (mute) respekteras, startar först efter användartryck (iOS).
- v14 jeepen i 18 vinklar med mjuk körning ingår (var byggd/testad men opushad, godkännandekortet löpte ut; färsk head var fortfarande v13 så basen var giltig).
- Filer: js/sista-ljuset.js, js/10-v11.js (BUILD 15), index.html (?v=15), version.json, LOGG.md

## v14 — 2026-12-26 · Muse (Baxter) · Jeep i 18 vinklar, mjuk körning
- Robin: bilen visades rätt uppifrån och laggade/flimrade vid körning, ville ha den mer 360° som karaktären. Jeep omritad: 18 vinklar var 20:e grad, snett uppifrån med karosshöjd, sidor, hytt/tak, vindrutor, grill/strålkastare, reservhjul, snurrande hjul och förare synlig i hytten. För-renderad sprite-cache per färg+vinkel, mjuk restrotation mellan stegen, heltalsposition mot subpixel-jitter.
- Rotorsak lagg/flimmer: platt toppvy ritades om med gradient varje frame, fysiken körde på 50 ms-intervall (20 fps mot 60 fps rendering) och saveSL() skrev hela tillståndet till localStorage varje fysik-tick. Nu rAF-fysik med dt, sparning max 1/s, ingen gradient/shadowBlur per frame.
- Testat körning i cirkel alla riktningar, frame-tid, numrerade vinklar 0–17.
- Filer: js/sista-ljuset.js, js/10-v11.js (BUILD 14), index.html (?v=14), version.json, LOGG.md

## v13 — 2026-12-26 · Muse (Baxter) · Positionen sparas
- Robin bugg: varje uppdatering/inloggning hamnade han på startplatsen. Egen positionslagring (SL2.pos) sparas varannan sekund och vid utloggning/visibilitychange/beforeunload/pagehide, läses före spawn och skrivs aldrig över av startplats vid versionbyte/migrering.
- Vaknar exakt där man loggade ut: ute i Älvudden, inne i hus, i jeepen (sitter kvar i den), i basen. Startplats bara för ny hjälte eller efter död enligt reglerna (respawn uppdaterar positionen).
- Testat: centrum/verkstad → omladdning, simulerat versionbyte, ut/inloggning, hus, jeep, ny hjälte på startplats, död-respawn.
- Filer: js/sista-ljuset.js, js/10-v11.js (BUILD 13), index.html (?v=13), version.json, LOGG.md

## v12 — 2026-12-26 · Muse (Baxter) · Jeep vid startplatsen
- Robin: "Du kan placera den vid startplatsen." Militärgrön jeep (65–75 % bensin) står bredvid startplatsen i skogsbrynet sydväst, synlig direkt vid spawn, på körbar mark. Läggs även till i befintliga sparningar om ingen jeep finns nära start. Övriga fem jeepar kvar på sina platser.
- Filer: js/sista-ljuset.js, js/10-v11.js (BUILD 12), index.html (?v=12), version.json, LOGG.md

## v11 — 2026-12-26 · Muse (Baxter) · Jeep-markörer på minimapen
- Robin frågade vart jeeparna är. 🚙-markörer i jeepens färg på minimapen, klämda till kanten om jeepen är utanför minimap-vyn så riktningen syns.
- Platser: svart söder om Polisstationen (närmast start), militärgrön sydost om Verkstaden vid bensinmacken, röd söder om Industrihallen, sand sydost om Hamnhuset/Lagret, blå sydost om Bondgården i nordväst. Alla verifierade på marken, inte i hus/älv.
- Filer: js/sista-ljuset.js, js/10-v11.js (BUILD 11), index.html (?v=11), version.json, LOGG.md

## v10 — 2026-12-26 · Muse (Baxter) · BLOCK mot zombie-grepp
- Robin: om en zombie greppar ska man kunna trycka block-knappen. Befintliga block-knappen från Mörkervalv-motorn används på sin vanliga plats i HUD/kontroller — ingen ny knapp, ingen flytt (R/Shift på PC, LB knapp 10 på handkontroll), varningstexten säger "Tryck BLOCK!".
- Tryck i greppfönstret: bryter greppet, knuffar zombies tillbaka, ingen infektion, kostar 25 ork. För sent/utan block = bett som förut. Ork under 10 kan inte bryta greppet.
- Hållen block minskar klösskada till 35 % men tömmer ork ~28/s (42/s omringad av 2+), ork regenererar när man inte blockerar. Ork-stapel ⚡ uppe till vänster.
- Testat: grepp+block i tid = ingen infektion, grepp utan block = bett, block mot klösning minskar skada, hållen block tömmer ork.
- Händer borttaget (Robins beslut): ingen Händer-knapp/vapenval/text i HUD eller menyer. Attackknappen är enda attacken obeväpnad (knuff/slag under huven), vapen-pill visas bara för riktiga vapen. Greppfönstret förlängt så BLOCK hinns med även omringad.
- Filer: js/sista-ljuset.js, js/10-v11.js (BUILD 10), index.html (?v=10), version.json, LOGG.md

## v9 — 2026-12-26 · Muse (Baxter) · Kropp/bag kvar exakt 20 minuter
- Robin preciserade: loot/kropp/bag försvinner efter exakt 20 minuter från dödstillfället om den inte plockats upp/plundrats. Tiden räknas från döden (corpse.t) och resetas inte av omladdning/utloggning.
- Pilen visar avstånd i meter + nedräkning mm:ss, blir röd/pulserande med "sista minuten!" under 60 s kvar. Vid 0 försvinner kropp/bag och pil, med meddelande. Etiketten vid kroppen visar också nedräkningen.
- Testat med förkortad timer: utgång tar bort kropp+pil, omladdning ger inte ny tid (kvarvarande tid fortsätter från döden).
- Filer: js/sista-ljuset.js, js/10-v11.js (BUILD 9), index.html (?v=9), version.json, LOGG.md

## v8 — 2026-12-26 · Muse (Baxter) · Uppdateringsrutan går att stänga (iPhone-buggfix)
- Robin: "Kan ej stänga uppdateringsrutan" på iPhone direkt efter v7. Rotorsak bevisad med riktigt touch-tryck i 844x390 + 390x844: index.html hade #updBox{pointer-events:none} (gammal Mörkervalv-regel där bara .updIn fick tryck), och v7-rutans inner saknade .updIn och satte aldrig pointer-events:auto — alla tryck gick rakt igenom Stäng/✕ till spelet bakom. Headless-testet i v7 använde element.click()/remove(), inte riktiga koordinattryck, därför såg det grönt ut.
- Fix: pointer-events:auto på overlay, inner och alla knappar (inline + CSS), inner har .updIn, z-index 999, safe-area-padding, Stäng/Fortsätt minst 54 px höga, ✕ 52x52 px, pointerup+touchend+click med dedupe (ingen dubbeltrigging), tryck utanför rutan stänger, auto-stäng efter 12 s så rutan aldrig kan blockera spelet permanent.
- Stängning (alla vägar inkl. auto) minns per version i localStorage och kommer inte tillbaka vid omladdning.
- Att veta: testat med riktiga touch-tryck på koordinater (Stäng, ✕, utanför), omladdning, joystick/knappar efteråt, 844x390 + 390x844, skärmbilder före/efter. Robins iPhone är slutbeviset.
- Kropp/bag vid död (Robin): allt man bar (mat/vatten/medicin/material/bok/ammo/pilar/kläder/bensindunkar, vapen med slitage, hero.bag-saker) lämnas som synlig kropp + ryggsäck exakt där man dog. Efter respawn får bara den döde en pil i skärmkanten mot kroppen med avstånd i meter, uppdateras vid rörelse, försvinner när bagen är tom/plundrad/upplockad. Interact vid kroppen återfår saker, delvis om vapen redan bärs/kläder max/väska full — resten ligger kvar. Kropp/bag sparas lokalt vid omladdning; andra spelare kan plundra i PvP men multiplayer-synk av kroppen är inte delad ännu (lokal per klient).
- Filer: js/sista-ljuset.js, js/10-v11.js (BUILD 8), index.html (?v=8), version.json, LOGG.md

## v7 — 2026-12-26 · Muse (Baxter) · Små staplar, bett vid grepp, jeep med bensin
- HUD omgjord efter Robins avvisning av v5-formen: inga ikoner runt karaktären, ingen Mat-knapp. Hunger/törst som små tunna staplar uppe till vänster vid livstapeln (liten 🍗/💧), infektion ☣-stapel bara när >0. Gul under 30 %, röd/pulserande under 15 %. Tryck stapel äter/dricker/tar medicin med exakt procent.
- Grön Poison-kontur på själva figuren (ingen oval), bara vid infektion >0, synk till andra via lk.slInf.
- Mörkervalv-rester städade: present/pokal/spellknappar/potion dolda, Demoninvasion/Mal'Zareth/Molntopparna/Kronstad/Lindbyn/valvmonster/arena/raid/dungeon-meddelanden filtreras ur chatt/system, meny svept, husskyltar visar husnamn (inte undefined).
- Bettregel 1: klösning skadar utan infektion. Bett/infektion bara vid grepp när stilla/omringad/svag, med varning "Zombien greppar dig — knuffa eller spring loss!", chans att springa/knuffa loss, kläder minskar grepp och skada.
- Jeep: 5 sällsynta jeepar (militärgrön/röd/blå/sand/svart) vid verkstad/industri, bondgård, hamn, polis/centrum. Gå in/ur med interact, kör joystick/WASD, kollision hus/älv, över bron, ljud lockar zombies, påkörning skadar zombie + jeep. Tankmätare över jeepen när man sitter i, förbrukning vid körning, tom tank stannar. Bensindunkar i verkstad/industri/hamn/bondgård + bensinmack vid industri, fyll +45 % via interact.
- Varje jeep sparar exakt bensin, position, färg och skada lokalt vid urstigning/utloggning/omladdning — testat 37 % bensin + 73 % skick kvar efter omladdning, ingen reset till full. Jeep/bas är lokala per klient, ej delad multiplayer-synk ännu.
- Uppdateringsruta fixad: tydlig ✕/Stäng, Sista Ljuset-text, minns stängning per version och kommer inte tillbaka vid omladdning, blockerar inte efter stängning. Nyhetsruta samma.
- Att veta: headless-testat 844x390 + 390x844 (staplar små uppe vänster, inga ikoner runt karaktär, ingen present/pokal/spell/demonchatt, grön figurkontur utan oval, klösning utan infektion, grepp ger bett, flykt undviker bett, vapen fungerar, zombiegrupp kvar efter hus in/ut, jeep färger/körning/bro/kollision/tom tank/fyll dunk/zombie hör+skadas, 37 % efter omladdning, uppdateringsruta öppna/stäng/omladdning, inga sidfel). Riktig iPhone/multiplayer återstår Robins test.
- Filer: js/sista-ljuset.js, js/10-v11.js (BUILD 7), index.html (?v=7), version.json, LOGG.md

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
