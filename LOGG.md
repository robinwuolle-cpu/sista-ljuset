## v27 — 2026-12-26 (Muse/Baxter) · STEG 3/4: basbygge + Zomboid visuellt
- Robin godkände förslag 1-4 22:17 + Zomboid-tillägg 22:32/22:34; detta är steg 3, en version. INTE: yrken/klasser, obotlig infektion, sömn/kyla-mätare, iso-vy (18 vinklar + små HUD kvar).
- Barrikader per fönster/dörr: interact vid fönstret/dörren (inne, och basens dörr ute) öppnar panel (touch + handkontroll + tangentbord via loot-rutan): bygg/reparera planka för 1 material eller 2 pinnar, max 3 per öppning. Plankor med spikar syns inne och ute på fasaden. Inbrott: dörrplankor skyddar dörren, fönsterplankor fönstret — zombies slår sönder dem en och en med meddelande, reparera vid samma öppning. Gammal barrikadräknare migreras till dörrplankor. Delat för laget via basdokumentets nya b27-fält (inga nya Firebase-regler); plundrare bryter riktiga plankor (dörr först) under plundringstid.
- Gardiner/lakan: nytt item Lakan/gardin (loot i villor vid sängen, ikon i samma stil, tappas i kroppen vid död). Häng/ta ner per fönster i samma panel. Täckta fönster: zombies ser inte in (ingen aggro genom fönstret, mindre inbrott om tyst/mörkt), dagsljus blockeras, generator-/eldljus läcker inte ut. Synlig tygbit med veck/fläck i fönstret inne och ute.
- Spikfällor: sätt utanför basens dörr (panel) eller var som helst ute via väskknapp (touch + kontroll), 2 pinnar + 1 sten eller 1 material + 1 pinne. Synlig fälla med spikar; zombie som går på den tar 26 skada och fastnar ~2,4 s, fällan slits (3 gånger). Ägare/lag varnas och kliver runt; annan spelare/plundrare fastnar, skadas och blir långsam. Delas för laget via b27.
- Verkstäder i basen (synliga bänkar med skylt): vapenverkstad (reparera equipat vapen +45% skick för 1 material/2 pinnar, crafta kniv 1 pinne+1 sten, kofot 2 material, baseballträ 3 pinnar, 4 pilar 1 pinne+1 sten) och sjukvårdshörna (riv lakan till 2 bandage eller 1 material till 1, medicin som sällsynt recept: sjukvård 4+ och 2 svamp + 1 bär). Paneler touch + kontroll; snickeri/sjukvård växer genom att göra.
- Generator drar bensin: panel vid generatorn (starta/stäng av, fyll +45% från dunk, bensinmätare på generatorn), förbrukning ~100% på ~20 min, stannar vid tom tank. Ger varmt ljus i basen på natten (syns i fönster ute) och el till kranvatten/eldstad (koka/laga på el i generatorpanelen). Ljus+ljud lockar zombies oftare på natten; gardiner dämpar ljusläckaget (100% otäckt -> 18% helt täckt). Låst bas tas tillbaka som förut (rensa + starta).
- Zomboid visuellt: dämpad grå/blekt palett för Älvudden (mark/hus/vägar, grå overlay + vinjett över golden hour, förfallsstrimmor/sprickor på fasader) med läsbarhet kvar. Blodfläckar på golv och vägg vid zombie-död/strid inne som stannar kvar (sparas, delas i basen, kvar efter omladdning). Plundrade hyllor syns tomma med damm + "tom hylla — plundrad" tills looten kommer tillbaka. Dagsljus genom fönster/dörr rör sig med dygnet: morgon orange snett, dag blekt, kväll djuporange åt andra hållet, natt svagt blått månljus; gardiner blockerar ljuset.
- Inga nya Firebase-regler, ingen kostnad utöver Spark (b27 i befintliga lag-/basdokument).
- Test: headless mobil 844x390, inga sidfel. Bevisat: generator start via panel, fönsterplankor 2 byggda (material dras), gardin upphängd (lakan dras), dörrplankor 3, gardin alla fönster = zombie ser ej in vs otäckt ser in, inbrottshp inkl. dörrplankor + zombie bröt en dörrplanka (3->2) + reparerad, spikfälla satt/zombie skadad 58->död/fastnade/fällan sliten 3->2, vapenverkstad reparera 40->85% + baseballträ craftad + 4 pilar, sjukvårdshörna lakan->2 bandage + medicin craftad, generatorbensin förbrukas + fylld från dunk + ljusläckage 100%->18% med gardiner, koka på el, loot tagen = tom hylla, blod + barrikader kvar efter reload, sol vinkel/färg morgon -53°/dag 1°/kväll 55°/natt, regression (zombie-range blockerad "ingen synlig källa", NaN-guard, blödning/bandage, lagpanel, eld tänds). Skärmbilder: bas barrikader+gardiner, verkstad, generatorljus natt ute (plankor/gardin/ljus), tom hylla/blod, spikfälla, palett Älvudden.
- Obevisat: riktig iPhone/multiplayer/handkontroll, delad b27-synk mot riktig Firebase (mockad väg), balans (bensinförbrukning, fällskada, lockelse).
- Filer: js/sista-ljuset.js (v27-sektion + b27 i bas-synk + inbrott per öppning), js/10-v11.js (BUILD 27), index.html (?v=27), version.json, LOGG.md. Inget ändrat i morkervalv-repot.

## v26 — 2026-12-26 (Muse/Baxter) · STEG 2/4: överlevnad på djupet + Zomboid-inspiration
- Robin godkände förslag 1-4 22:17 + Zomboid-tillägg 22:32/22:34; detta är steg 2, en version. INTE: yrken/klasser, obotlig infektion (medicin räddar), sömn/kyla-mätare.
- Eld i basen: eldplats/kamin i basen (interact, 2 pinnar eller 1 material, brinner 8 min, lägg på pinnar/material för längre). Synlig låga/glöd/gnistor + stenar/stockar alltid synliga, värme/lugn zon (ork återhämtar sig, panik borta vid elden), slocknar av sig själv med meddelande, ljus/ljud lockar lite zombies (chans till knackande/inbrottsförsök var 25:e s).
- Koka älvvatten säkert: älven/regntunnan fyller flaskan med OKOKT vatten (infektionsrisk 18% vid drickande, som förut vid direktdrickande); koka vid elden = KOKT vatten, ingen risk. Laga mat ger mer: rå mat (loot i mataffär/bondgård/hamn) och fisk lagas vid elden = lagad mat (+58 hunger +10 liv mot rått +24 med risk). Recept + knappar i väskan (touch + handkontroll via bag-knapparna) och interact vid elden.
- Bär/svamp i skogen: synliga bärbuskar (blå bär) och svampställen (röda svampar) vid träd, plocka med interact (15 min återväxt), ätbara ur väskan; svamp 40% fel/farlig om matlagning <3, säker med kunskap. Fiske i älven: interact vid stranden när törsten är okej (törstig = drick/fyll först), pinne/snöre 75% napp + 9 s cooldown (pinnen kan gå sönder), för hand 40% + 20 s; fisk lagas vid elden.
- Kunskaper sjukvård/snickeri/matlagning/mekanik 0-10 växer genom att göra (bandagera/medicin, barrikad/crafta pilar, laga/koka, generator/tanka jeep), bok i väskan ×1,6 och läsa bok ger alla +; liten kunskapsrad i väskan; nollas vid död (level kvar utan styrka, meddelande). Nya items tappas i kroppen vid död som allt annat.
- Bärvikt + väska som val: vikt per item (material 2,5 kg, dunk 6 kg osv), kapacitet 18 kg, ryggsäck-item (loot i hus) höjer till 30 kg; övervikt = långsammare gång (×0,72/×0,55), orken dräneras, liten 🎒⚠️-varning + vikt i väskan.
- Panik/utmattning/tung väska: små halvtransparenta ikoner vid staplarna (😨 panik vid ≥4 zombies nära/kluster — aim skakar lite och slag svagare; 🥵 utmattning vid låg ork/hunger/törst — slag/gång långsammare; 🎒⚠️ tung väska). Ikonerna försvinner när lugn/utvilad/lätt.
- El/vatten stängs av efter 2 speldygn (2 h/dygn speltid, meddelande): kranvatten-loot i hus slutar fungera (bas med generator undantagen), då gäller kokt älvvatten/regnvatten (regntunna vid varje husdörr, synlig, fylls vid regn ~10 min av 40 med synligt regn, fyll flaskan okokt och koka) och generator/eld.
- Vapen slits synligt (skick-% på attackknappen som förut) och går sönder mitt i strid med tydligt ljud/text/pop/skak och tomma händer; knuff (attack utan vapen) knuffar zombien bakåt med stagger och skapar avstånd (knock 190).
- Inga nya Firebase-regler, ingen kostnad utöver Spark (allt lokalt i SL2).
- Test: headless mobil 844x390, inga sidfel. Bevisat: eld kräver bränsle/tänds förbrukar pinnar/slocknar, koka okokt->kokt + kokt utan infektion vs okokt risk (2-5/30), laga fisk->lagad mat +58 hunger/+10 liv mot rått +24, bär/svamp plocka/äta (kunnig säker), fiske fångar, kunskaper växer (bandage/bok/craft/generator) + bok snabbar + nollas vid död, bärvikt 25 kg tung ×0,55 + ryggsäck 30 kg, panik/utmattning-ikoner synliga/borta + aim-spridning 0,065 rad, el/vatten av efter speldygn + kranvatten blockerat i mataffären + regntunna fylls i regn/fyller flaska, vapen går sönder till tomma händer + knuff 42->81 px, regression v24/v25 (zombie-range blockerad 'ingen synlig källa', NaN-guard, crafta pilar, blödning/bandage, lagpanel öppnar). Skärmbilder: eld+lagad mat, statusikoner, kunskaper/väska vikt.
- Obevisat: riktig iPhone/multiplayer/handkontroll, eld-lockande balans, regnbalans, bärvikt/panik-balans i riktigt spel.
- Filer: js/sista-ljuset.js (v26-sektion), js/10-v11.js (BUILD 26), index.html (?v=26), version.json, LOGG.md. Inget ändrat i morkervalv-repot.

## v25 — 2026-12-26 (Muse/Baxter) · STEG 1/4: lag max 4 + delad bas/förråd/barrikader/generator + delad jeep + sovande kropp + plundring mot riktiga spelare
- Robin godkände förslag 1-4 22:17; detta är steg 1, en version. Lag: 👥 Lag-knapp uppe i mitten (liten diskret pill under klockan, tangent L) öppnar panel — skapa lag med namn och få 6-teckens inbjudningskod, gå med med kod, lämna, medlemslista med online/offline/sover/död. Max 4 (fullt lag nekas). Panelen styrs med touch + handkontroll som loot/väska (D-pad/spak väljer, A/✕ bekräftar, B/◯ stänger) + tangentbord. Kodinmatning kräver touch/tangentbord.
- Delad bas: lagets bas är samma för alla — hus, låst/öppen, generator, barrikader och förråd (mat/vatten/medicin/material) synkas via Firebase; lägg i/ta ut ur förrådet syns för lagkamrater, barrikadbygge/generatorstart likaså. En bas per lag (andra hus kan inte tas över medan laget har bas). Solo-bas fungerar som förut och registreras också för plundring. Förråds-/övertagandepunkten vinner nu över loot på samma plats (mat-loot låg på förrådspunkten i vissa villor).
- Delad jeep: alla jeepar är gemensamma — position/vinkel/färg/exakt bensin/skada (dmg-objektet) synkas; parkerad jeep står kvar där för andra, jeep som körs av annan spelare följer hens position och kan inte tas. Första klienten efter v25 sår världens jeepar från sin sparning, övriga adopterar dem.
- Kropp sover i basen offline: utloggad lagmedlem syns sovande i basen (💤 namn, filt/kudde, livstapel om skadad). Heartbeat var 15:e s + offline-flagga vid utloggning/dold flik; krasch = sovande efter ~45 s tystnad. Skada i sömnen tillämpas vid inloggning (vaknar skadad, eller död om livet tog slut).
- Plundring 20:00-22:30 svensk tid mot riktiga spelare: annan spelare/lag kan då bryta barrikader en och en (interact, ljud), stjäla allt ur förrådet (samma loot-ruta) och slå sovande (-25/interact). Utanför tiden skyddat: kan ej bryta/öppna förråd/skada sovande, och PvP-skada inne i egen bas blockeras. Lagkamrater skadar aldrig varandra. Liten röd varningspill under klockan under plundringstid + meddelande vid start. Basindex gör andras baser hittbara/plundringsbara; upptaget hus kan inte tas över.
- Hela laget dött = bas låst (generator av), måste rensas på zombies + generator startas för att öppna — delat för laget. Lever en lagkamrat (online eller sovande) hålls basen öppen och den döde vaknar i basen. Rev-vakt + självläkning mot race där en äldre olåst kopia annars skrev över låset.
- Firebase inom BEFINTLIGA publicerade regler, INGEN ny regelpublicering behövs: lagdokument guilds/sl25_<KOD> (create o=uid, update inloggad med o/n orörda via bryggans deep-merge), basindex event/sl25_bases + jeepar event/sl25_jeeps (inloggad create/update). firestore.rules/database.rules.json orörda. Ärligt: klientstyrt som resten (ingen server/Blaze, ingen kostnad) — fuskande klient kan skriva andras lagdokument; äkta skydd kräver server. Samtidig tagning ur samma förråd kan i värsta fall dubblera (sista skrivning vinner).
- Buggfix: pagehide room.leave().catch kastade (bryggans leave returnerar undefined) — nu skyddad.
- Test: headless mobil 844x390, tvåklient-mock (två sidor, egna uid/namn/localStorage, delad mock-Firebase via BroadcastChannel), inga sidfel. Bevisat: skapa lag via UI+kod, gå med med kod, 2 online i båda, panel med kontroll (d-pad+B stäng), ta över bas/generator/barrikad/förråd delat (B såg allt, tog maten, A såg tomt), jeep exakt bensin 37,5/skada/färg/position åt båda håll + upptagen jeep följer föraren, död med levande lagkamrat = bas öppen + vakna i basen, hela laget dött = låst delat + vakna i skogsbrynet + ta tillbaka via generator, sovande offline synlig, skyddad utanför plundringstid (slå + förråd nekades), plundringstid (varningspill, barrikad bruten, förråd stulet, sovande 120->95, lagdokumentet verifierat), återinloggning vaknar skadad ~95, regression v24 (zombie-range 0 skada, NaN-guard, crafta pilar, blödning/bandage, meny-svep tom). Skärmbilder: lagpanel skapa+medlemmar, delat förråd, sovande+plundringsvarning.
- Obevisat: riktig multiplayer två enheter/iPhone/handkontroll, riktig Firebase (mockad), plundringsbalans, jeep-körning synk i fart på riktigt nätverk.
- Filer: js/sista-ljuset.js (v25-sektion), js/10-v11.js (BUILD 25), js/11-start.js (pagehide-fix), index.html (?v=25), version.json, LOGG.md. Inget ändrat i morkervalv-repot.

## v24 — 2026-12-26 (Muse/Baxter) · Inga zombie-rangeattacker, crafta pilar, Mörkervalv-svep, knackande zombies kvar ute, bandage/blödning
- Robin 17:24: zombies ska inte kunna göra range-attacker; egna pilar av pinnar och sten; ta bort allt irrelevant från Mörkervalv; knackar zombies på fönster och jag går ut ska de stå kvar där ute. Tillägg: rivsår behöver bandage, blödning tickar, förblödning till död; bett/infektion mot död vid 100% utan medicin; skilj bandage (blödning) från medicin (infektion).
- Range: hurtP kräver synlig zombie ≤85 px med fri sikt eller bett; DoT blockeras helt; slNoRange24 rensar zombie-aff/vchan/vdrain/arb, debuffs (poison/burn/silence/freeze/fear/dazed/bleed/slow) och projektil/telegraf-arrayer (ESH/TEL/UTG/raAoe) var 400 ms. Test: zombie 300 px med aff=brinn gjorde 0 skada (HP 120 kvar, även DoT), melee 40 px skadade som vanligt.
- Pilar: pinnar vid träd (+2, 10 min cooldown/träd), sten vid älvstranden (+2, 10 min/område), items i väskan med kodritade ikoner. Crafting i väskan: 1 pinne + 1 sten = 2 pilar (3 vid kunskap 10), kunskap +0,25/craft (+0,5 med bok). Touch + kontroll (Crafta pilar i väska-knapparna). Test: plocka pinnar/sten, craft 2 pilar, andra craft utan sten nekades tydligt.
- Mörkervalv-svep: slSweep24 döljer synliga knappar/rader/slots/stats med Mörkervalv-innehåll (zonnamn Kronstad/Lindbyn/Molntopparna/Nilriket m.fl., spellbok, talang, riddjur, husdjur, valvmonster, arena/raid/dungeon, topplista, klan/gille, smed/juvelerare/auktion, uppdrag/quest, världskarta, boss, rift, skattkistor, prestationer, säsong/dagliga, emotes, hemsten, runor, guld, rarity Common–Mythic, Mana, Sköld/Mantel/Smycke/Axlar, Plocka isär, transmog, PvP-mot, Hjälten), rensar chattrader, zonnamn i UI -> Älvudden. Guld i sparning -> material (max +20), realistiska items kvar via gear-städning. Meny testad: bara Genvägar/PvP och socialt/Verktyg/Övrigt/Uppdateringar + Väska/Karta/Socialt. Ärligt: fantasy-modulerna i motorn laddas fortfarande (kärnberoenden), men systemen är onåbara/osynliga.
- Knackande zombies: travel-wrapper fångar breach-attackers (samma objekt) före inre travel nollställer slOutMobs, placerar dem utanför dörren med hälsa/aggro kvar + varning. Test exakt: zombie HP 33 lockad till hus, in, vänta 6,5 s (inbrottsvarning), ut — samma zombie i mobs, HP 33, aggro 1, 66 px bort.
- Bandage/blödning: klösning kan riva sår (65%, 25% vid block, max 5, cooldown 2,5 s). Blödning tickar 0,35 liv/s per sår, bloddroppar + blodspår på marken, liten varning under staplarna (🩸 N rivsår · blöder · BANDAGE NU), förblödning till död. Bandage-item i loot (apotek/sjukhus/vårdcentral/badrum i villor), Bandagera ur väskan touch+kontroll stoppar blödning +12 liv. Medicin-text: antibiotika mot INFEKTION, hjälper inte mot blödning; bandage tvärtom. Infektion 100% = död direkt (förut 1,2 liv/4 s — tog för lång tid), nedräkning i varningsraden som förut. Test: 1 sår HP 120->119,7 + varning, 3 sår 60->58,7 på 3,2 s, bandage stoppade (sår 0, +12), 3 sår HP 2 förblödde till död, infektion 99,9% dog, medicin 80%->25% räddade.
- Filer: js/sista-ljuset.js, js/10-v11.js (BUILD 24), index.html (?v=24), version.json, LOGG.md. Inget ändrat i morkervalv-repot.

## v23 — 2026-12-26 (Muse/Baxter) · Inga zombie-taggar, bar efter träff, klustergrepp dödar
- Robin skärmbild: klustret greppar, NaN HP (fixat v22), namn Zombie 1–4 + Natt-taggar + health bars överallt.
- Zombies: aldrig namn/nivå/Natt/af2-taggar (5-grafik tag bort, 10-v11 v11Over av). Liten health bar (46 px) bara 4 s efter spelarens träff (hitMob sätter slBarT).
- Klustergrepp: kluster ≤105 px eller ≥5 zombies ≤90 px startar 1,4 s blockfönster med varning/nedräkning. BLOCK i fönstret bryter greppet, knuffar klustret bakåt, kostar 45 ork, 6 s cooldown. Missat block = P.hp=0 + die() direkt.
- Filer: js/sista-ljuset.js, js/5-grafik.js, js/10-v11.js (BUILD 23), index.html (?v=23), version.json, LOGG.md.

## v22 — 2026-12-26 (Muse/Baxter) · AKUTFIX NaN-hp + osynlig skada
- Robin skärmbild v21 17:16: Eira nivå 9 natt, HP NaN/120, -14/-0/-25 HP utan synlig zombie, svärd equipat.
- Rotorsak: inbrottszombien (och kluster-breach-fake) skapades som handgjort objekt utan dmg/sp → mobAI hurtP(undefined) → dd=NaN → P.hp=NaN, pop "-0 HP". Sedan slog riktiga zombies (-14 natt lv4, -25 kluster) på NaN-hp.
- Fix: fake-mobs har dmg/sp/acd/xp. Guard ytterst i hurtP/heal: icke-ändlig/≤0 skada blockeras, tak 80, P.hp alltid ändlig 0–120, NaN-hp migreras till fullt vid laddning. SL2 hunger/törst/infektion/ork/räknare + jeep bensin/skick/position saneras var 250 ms. Fantasy-DoT (poison/burn/silence/freeze/fear/dazed) tas bort — infektion är SL2.inf.
- Ingen osynlig skada: icke-PvP-skada kräver synlig zombie ≤135 px med fri sikt eller bett; annars blockeras och loggas i SLlastBlocked. Varje skada märks med källa i meddelande (Zombie klösning/Zombiekluster/bett/annan spelare). Mob-sanering i Älvudden: bara t≤1-zombies, ändliga fält, dmg-tak, zombie fast i vägg knuffas ut eller avagggrar.
- Machete basform Svärd→Dolk + namn migreras; gear-städning körs igen.
- Filer: js/sista-ljuset.js, js/10-v11.js (BUILD 22), index.html (?v=22), version.json, LOGG.md.

## v21 — 2026-12-26 (Muse/Baxter) · Pilar återanvändbara + aim med streckad linje, diskretare kontroll-hint
- Robin 16:09: pilar ska kunna återanvändas från kropp/mark; aim med streckad linje via mus, R2 på kontroll, touch-lösning osäker. Tillägg 16:11: kontroll-tooltip lite i vägen, gör den transparent.
- Pilar/armborstskäktor: träff fastnar synligt i zombie/spelare i skottriktningens vinkel och följer kroppen; miss fastnar i vägg/mark; 25% chans att gå sönder mot vägg (sten/metall). Plocka tillbaka med interact (pil upp/touch/F) från död kropp, vägg och mark — levande zombie går inte att plocka från. Skjutande förbrukar, återplockning ger tillbaka, antal på attackknappen som förut. Gamla 50%-återanvändningen direkt vid skott borttagen.
- Aim streckad linje för pilbåge/armborst/pistol/hagelgevär/gevär med räckvidd + röd markör på första träff (zombie/spelare/vägg), hagel som solfjäder. Skott åt linjens håll, aldrig auto-träff närmaste. Mus: linjen följer muspekaren, klick/håll skjuter. Kontroll: håll R2/RT, höger spak styr, Fyrkant/X skjuter, långsammare gång, släpp R2 avbryter. Touch: håll attackknappen, dra vrider linjen, släpp skjuter; snabbt tryck rakt fram som förut, dra tillbaka till mitten avbryter. Ljud: bågspänning/släpp, pil fastnar, plocka pil.
- Kontroll-hintar mindre (11px), halvtransparent bakgrund, nere vid botten vänster i stället för mitten, tonar till 35% efter 3,5 s. Gäller bil-hint, väska-hint och loot-hint.
- Testat headless mobil 844x390 + simulerad DualSense/touch/mus, inga sidfel: R2-aim linje + röd zombie-markör (trace zombie 208px), skott fastnade 2 pilar i zombien, död kropp ACT Plocka upp pil gav pil tillbaka, miss fastnade i mark, hagel-solfjäder, touch håll+dra aim och släpp sköt, mus-aim följde pekaren, hint 11px rgba .45 bottom 16px opacity 1->.35 efter 3,5s.
- Tillägg Robin skärmbild: infektionsvarningen gigantisk/klippt. Nu liten diskret halvtransparent rad under staplarna uppe vänster, kort text (☣ 66% · ~11 min · Ta medicin), max 62vw/230px, aldrig utanför skärmen. Banner/#msg och .evt mindre + halvtransparenta i mobilstorlek.
- Filer: js/sista-ljuset.js, js/10-v11.js (BUILD 21), index.html (?v=21), version.json, LOGG.md. Inget ändrat i morkervalv-repot.

## v20 — 2026-12-26 (Muse/Baxter) · Triangel/Y in/ur bilen, ingen förare, systemmeddelanden städade
- Robin 16:02: Triangel eller Y för att gå in eller ur bilen. Skärmbild v19: synlig person i bilen tas bort, DU FICK EN HÄST och [System] Meteornedslag i Sandhavet bort, infektion 32% efter död.
- Triangel (PS)/Y (Xbox, intern knapp 13) går in i jeep nära (<95 px) och ur jeep i bilen. Hint-pill med rätt knappnamn (Triangel/Y + Sätt dig i/Gå ur) när kontroll ansluten; Gå ur-knappen visar också knappen. Pil upp-interact + touch kvar.
- Ingen krock: loot öppen = Triangel/Y tar allt som förut, väska öppen = oförändrat, bil bara när båda stängda. Kärnans läkedryck på samma knapp undertrycks nära/i bil.
- Gå ur i fart spärrad: |fart|>60 ger "Bromsa först" (Triangel/Y, pil upp och touch Gå ur), hint visar Bromsa först i fart.
- Ingen synlig förare: förarhuvud/kropp borttaget ur drawJeep, egen figur dold i bil som förut, lk.slCar döljer figuren för andra spelare (namnplatta kvar). Alla vinklar (sprite + dynamisk ritning).
- Mörkervalv-systemmeddelanden filtrerade i msg + chatt (häst/riddjur/meteor/zonnamn/världshändelse/monster-belöning m.m.), redan visade chattrader/banners städas, wevSync avstängd.
- Infektion: v19-migreringen krävde aktiv egen kropp (<20 min) och nollade inte Robins 32%. v20mig nollar om egen kropp finns i sparningen alls; död håller infektion 0 kontinuerligt. die/respawn nollar som i v19.
- Testat headless mobil 844×390 + simulerad DualSense, inga sidfel: hint nära/i bil, Triangel in/ur, gas till 430, ur i fart blockerad med Bromsa först-hint, broms till 0, ur efter broms, loot Triangel = Ta allt (rader 1→0, ingen bil-ingång), häst/meteor-meddelanden filtrerade, banner dold.
- Filer: js/sista-ljuset.js, js/10-v11.js (BUILD 20), index.html (?v=20), version.json, LOGG.md. Inget ändrat i morkervalv-repot.

## v19 — 2026-12-26 (Muse/Baxter) · Död≠infekterad, attack Fyrkant/X, egna blockarmar, bilkörning/skada/ljud
- Robin order 15:50 med skärmbild (Eira efter död: infektion 27% + pil till kroppen, extra blockarmar ovanpå riktiga armar).
- Död = inte infekterad: rotorsak die() kapade infektion till 25. Nu inf=0 vid död och respawn, grön silhuett/varning borta, lk.slInf bara levande. Migrering: befintlig egen kropp/bag aktiv + infektion → 0 en gång (v19mig).
- Default kontroll: attack Fyrkant (PS)/X (Xbox) via byte av fysiska knappar för intern 0/10 i default-mappen (egen ombindning respekteras). Interact/loot-plocka X/A, gas X/A, broms/back Cirkel/B, block LB/L1, Ta allt Triangel/Y. Hintar per kontrolltyp (PS/Xbox-id) annars X/Fyrkant-text. Tangentbord/touch oförändrat.
- Block: rotorsak v18-overlay ritade extra armar ovanpå figurens egna. Nu poserar riggen (drawHero2 armP, lk.slBlk) figurens EGNA armar korsade framför ansiktet i 18 vinklar, med/utan vapen, sköld bort, andra spelare via lk.slBlk/fixLook. Ingen overlay.
- Ingen strid i bil: attack/block/loot avstängt i jeep, attack/block/rulla-knappar dolda, kärnans padPoll avstängd i bil (ingen attack/rulla), bara Gå ur-interact tillåten.
- Körning: vänster spak styr (sväng i rörelse, back vänder svängen), X/A gas, Cirkel/B broms→back. Touch: joystick styr + GAS/BROMS-knappar + Gå ur. Tangentbord A/D styr, W gas, S broms/back. Mjuk acceleration/broms/back, ljudmätare hög vid körning, bensin exakt minne kvar.
- Bilskada synlig + bestående per jeep (j.dmg front/rear/left/right/glass/door/hood/trunk, sparas som bensin/position, migreras från hp): bucklor per träffpunkt, spruckna/krossade rutor, dörr öppen/fladdrande/lossnad, motorhuv/baklucka halvöppna fladdrande i fart, rök vid stor skada, gnistor/damm vid krock, skrap vid låg fart, skadad motor svagare. Skada efter krockhastighet + träffhörn.
- Ljud proceduralt via befintlig motor (AUD.sfx, volymtak, mute, iOS efter interaktion): motorstart/tomgång/acceleration/hög fart/back/bromsskrik/sladd, krock lätt/mellan/hård, skrap, glaskross, dörr/huv/baklucka-slag, hostande motor, avstängning.
- Filer: js/sista-ljuset.js, js/10-v11.js (BUILD 19 + blockarmar i riggen), js/5-grafik.js (blockpose i spelarfiguren), index.html (?v=19), version.json, LOGG.md. Inget ändrat i morkervalv-repot.

## v18 — 2026-12-26 (Muse/Baxter) · Läskigare zombies, zombiekluster ×8, ljudmätare, lugn spawn, realistisk städning
- Robin godkände sprite-arket ("Ok pusha alla") + fönsterfix, loot/väska med kontroll, ljudmätare + lugn spawn, "Fixa allt", dödsanimation, riddjur bort + interact på kontroll, Start = väska, talanger/level-styrka bort — allt i samma push.
- Zombies: läskigare realistisk design i 18 vinklar, släpande gång, 8 varianter (sjuksköterska vid sjukhuset, polis vid polisstationen, bonde vid bondgården, arbetare vid verkstaden, vanlig kvinna/man, äldre man, tonåring). Träff/död/grepp/block/inbrott/ljud som förut. Sprite-cache för mobilprestanda.
- Zombiekluster ×8 som en starkare fiende i centrum + runt sjukhuset (612 liv, långsam mur, hårdare klösning, farligare grepp — BLOCK bryter men kostar 45 ork). Zombies faller ur en efter en när livet sjunker, kör av stön + hjärtslag nära, lockas av skott/jeep-ljud, får inte plats i hus utan slår på dörr/barrikad med alla händer (attackers 6, dörren går fortare sönder), synlig/delad för andra via samma camp-id.
- Dödsanimation: knän viker sig, faller åt slagets håll (olika för slag/skott/pil/jeep), armar flaxar/klamrar, landar tungt med damm, sista ryck/kramper, gurgel som tystnar, blodpöl växer, bleknar långsamt. Klustrets zombies faller ur med samma animation.
- Fönster: rotorsak var norrfönster i golvet framför möbler och sidofönster halvt i väggen. Nu sitter fönster i själva ytterväggen med karm/smyg i väggtjockleken, rätt höjd, aldrig i golvet eller framför möbler; ljuset faller in genom de faktiska fönstren. Svept alla 30 hus med skärmbilder. Dörr/fönster/inbrott på samma ställe.
- Loot/väska helt styrbara med handkontroll + tangentbord (D-pad/spak eller pilar väljer, A/✕ eller Enter plockar upp/använder/equipar, Y/△ eller T tar allt, B/◯ eller Esc stänger), knapp-hintar visas. Pil upp = allt interact (dörr, loot, jeep in/ut, bensin, dricka älv, kropp/bag, generator, barrikad). Start/Menu öppnar/stänger väskan direkt. Touch kvar överallt.
- Ljudmätare vid staplarna: smyga/loota tyst lågt, springa/slåss höjer, skott/jeep taket direkt, sjunker när tyst. Under gränsen (60) ingen ljud-uppmärksamhet, över vänder sig zombies i närheten mot ljudet och undersöker — fler/längre bort ju högre. Inne i hus dämpas ljud, skott inne hörs ändå ut och drar zombies till huset.
- Lugn spawn: död zombie är död — camp-lås sparas över hus in/ut och omladdning. Nya vandrar in långsamt från stadens kanter/skogen, spawnar aldrig synligt framför spelaren eller inne i hus. Rensat område lugnt länge (villa/skog 14–16 min, centrum 4 min, sjukhus 5 min, hus 20 min, kluster 10 min). Tyst inne i hus = ifred.
- Block realistiskt: underarmar + vapen framför ansiktet, hukar, knuffar med kroppen, dovt ljud — ingen sköldpose/gnistor/fantasy. Knappen kvar på samma plats, LB/X på kontroll.
- Gear-städning: Mörkervalv-gear drops, rarity-färger, stats och fantasy-namn bort från zombies/hus/väska/menyer. Bara realistiska saker (kläder, mat, vatten, medicin, verktyg/vapen med skick, material, ammo, bok, bensin). Gammal gear i sparning blir material — realistiska items tappas inte.
- Hunger/törst: under 30% långsammare ork + sämre läkning, under 15% svagare slag + långsammare gång, 0% tappar liv tills död. Törst fortare än hunger. Tydlig varningstext vad som händer. Drick ur älven med interact vid strandkanten + fyll flaskan, liten infektionsrisk av orenat vatten.
- Infektion: bett +18%, stiger långsamt själv (~3%/min), 100% död utan medicin, medicinburk −55. HUD-varning visar ungefärlig tid kvar.
- Riddjur/mount helt bort (knapp, meny, väska, drops, text; sparning migreras). Jeep/cykel kvar.
- Talanger/mästarträd/statpoäng/spellbok/klassförmågor bort ur menyer/HUD. Level ger ingen styrka (120 liv, samma skada oavsett level), styrka från vapen/kläder/kunskap. Kunskaper kvar: lärs genom att göra, böcker snabbar upp, lärs om efter död, level behålls som siffra. Menyer svepta efter Mörkervalv-rester.
- Testat headless mobil 844×390, inga sidfel: varianter per plats, kluster fall-ur/grepp/BLOCK 45 ork/ljudkör+hjärtslag/inbrott attackers 6, alla 30 hus fönster, loot/väska simulerad gamepad+tangentbord, Start-väska, pil upp dörr/loot/jeep/älv, ljudmätare upp/ner, tyst inne = ingen ny zombie, skott inne = zombies/inbrott, gear-städning, hunger/törst/infektion-varning, älv-drickande, dödsanimation, riddjur borta, stats samma på level 1 och 30, meny-svep.
- Obevisat: riktig iPhone (känsla/prestanda/ljud), riktig handkontroll, två enheter multiplayer (kluster synligt/delad skada), inbrottsbalans.
- Filer: js/sista-ljuset.js, js/4-system.js, js/10-v11.js (BUILD 18), index.html (?v=18), version.json, LOGG.md. Inget ändrat i morkervalv-repot.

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
