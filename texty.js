// TEXTY: oslovenie, privítanie a hlášky mini trénera. Dá sa upravovať priamo na GitHube.
// Text patrí medzi úvodzovky ` ` a za každým riadkom musí zostať čiarka.
window.TEXTY = {
  oslovenie: `Tato`,

  // Ukáže sa raz, pri prvom otvorení aplikácie
  privitanie: {
    nadpis: `Veselé Vianoce, tato!`,
    text: `Táto aplikácia je darček iba pre teba. Zapíšeš si do nej každý tréning a uvidíš, ako sa zlepšuješ. Poď, za minútku ti ukážem, ako funguje.`,
    podpis: `Dominik`,
  },

  // Cesta v Pokroku: trasa cyklojazdy Trnava – Rysy, 309 km. Zastávky: [kilometer, miesto, nadmorská výška, obrázok]
  // profil je skutočná výška cesty každých 1,5 km z mapy OpenStreetMap, čísla v ňom nemeň
  cesta: {
    nazov: `Cesta na Rysy`,
    // Oslava na celú obrazovku v cieli. Keď do „odkaz“ napíšeš vlastné slová, ukážu sa namiesto trénera ako tvoj odkaz.
    ciel: { nadpis: `Rysy sú tvoje!`, text: `309 kilometrov z Trnavy až na Rysy.`, trener: `Gratulujem. Celú cestu som ťa tlačil, len si si to nevšimol.`, odkaz: `` },
    // Mená trofejí v poradí, v akom ich získava. Ku každému patrí obrázok, preto poradie nemeň.
    trofeje: [`Bronzová medaila`, `Bronzový pohár`, `Strieborný prevodník`, `Zlatá lopta`, `Strieborný vavrín`, `Zlatý kettlebell`, `Zlatá prilba`, `Okrídlený pohár`, `Zlatý kamzík`, `Krištáľový štít`, `Zlatá hviezda`, `Veľká trofej Rysov`],
    // Nastavené tak, aby pri troch tréningoch týždenne po 16 až 24 sérií trvala jedna cesta 3 až 4 mesiace
    kmZaSeriu: 0.3,  // vyššie číslo cestu skráti, nižšie predĺži
    maxSerii: 20,    // koľko sérií za deň sa najviac počíta, aby sa cesta nedala uponáhľať
    // Vietor do chrbta: týždeň s „treningov“ tréningami pridá percentá kilometrov, pri „udrzi“ ostane rovnaký, pri menej o stupeň klesne
    vietor: { treningov: 3, udrzi: 2, pridaj: 10, najviac: 30 },
    zastavky: [
      [0, `Trnava`, 151, 'trnava'], [21, `Hlohovec`, 155, 'hlohovec'], [58, `Topoľčany`, 174, 'topolcany'], [77, `Partizánske`, 190, 'partizanske'], [101, `Veľké Pole`, 501, 'velkepole'],
      [115, `Žarnovica`, 223, 'zarnovica'], [133, `Žiar nad Hronom`, 278, 'ziar'], [157, `Zvolen`, 292, 'zvolen'], [190, `Slovenská Ľupča`, 377, 'lupca'], [212, `Podbrezová`, 462, 'podbrezova'],
      [236, `Čertovica`, 1238, 'certovica'], [263, `Východná`, 786, 'vychodna'], [287, `Štrbské Pleso`, 1323, 'pleso'], [309, `Tatranské Matliare`, 885, 'matliare'],
    ],
    profil: [151,146,154,156,156,149,158,150,144,143,141,145,145,142,155,146,175,227,248,195,181,196,201,190,178,175,190,167,190,179,221,209,205,238,182,169,165,165,170,172,177,176,177,176,176,175,180,181,207,186,190,189,192,197,205,206,223,262,290,320,353,379,411,485,548,608,598,532,427,391,360,337,314,290,271,253,236,223,219,223,228,230,231,230,237,242,245,246,288,278,254,250,259,264,267,266,272,267,267,273,269,277,285,299,313,286,289,292,295,296,302,318,325,339,352,371,388,410,446,499,429,382,356,364,372,376,381,382,384,389,396,409,417,410,423,422,426,455,489,460,458,461,469,479,501,527,548,572,604,635,677,726,789,858,930,1015,1116,1226,1169,1063,986,925,860,796,764,724,702,685,670,659,680,690,700,738,786,781,822,859,808,798,789,814,834,866,886,907,942,999,1083,1162,1237,1308,1303,1237,1171,1119,1087,1046,1009,988,1000,1002,1008,959,890,851,885],
  },
  // Keď zapíše sériu s trinástimi opakovaniami
  trinastka: `Trinástka, tvoje číslo!`,

  // Sprievodca po privítaní. Každá časť zodpovedá jednému kroku, vymazaná sa preskočí.
  sprievodca: {
    trener: { nadpis: `Toto je mini tréner`, text: `Bude ti radiť a rozprávať vtipy. Prezradil som mu, že ťa volajú Strecha. Pozor naňho, rád berie tokeny.` },
    partia: { nadpis: `Čo dnes precvičíš?`, text: `Tu si vždy vyberieš partiu. Skús ťuknúť na Hrudník.` },
    cvik: { nadpis: `Teraz si vyber cvik`, text: `Ťukni na Tlak na hrudník na stroji.` },
    hviezda: { nadpis: `Máš tento cvik rád?`, text: `Ťukni na hviezdičku. Potom ho nájdeš na úvode v Obľúbených.` },
    vaha: { nadpis: `Nastav váhu`, text: `Ťukni na plus alebo mínus.` },
    uloz: { nadpis: `Odcvičil si sériu?`, text: `Uprav opakovania, ak treba, a ťukni na Uložiť. Čísla vieš aj prepísať.` },
    serie: { nadpis: `Výborne, je zapísaná!`, text: `Takto zapíšeš každú sériu. Keď sa pomýliš, ťukni na ňu a opravíš ju.` },
    oddych: { nadpis: `Oddych beží sám`, text: `Keď skončí, telefón zapípa. Teraz čakať nemusíš, ťukni na Zastaviť.` },
    minule: { nadpis: `Čo bolo minule`, text: `Vľavo je tvoj minulý tréning, v oranžovom poli váha, ktorú máš skúsiť dnes. V histórii cviku nájdeš aj staršie tréningy.` },
    navod: { nadpis: `Nevieš, ako na to?`, text: `Pri každom cviku je obrázok aj návod. Otvor ho ťuknutím na Ako na to.` },
    kalendar: { nadpis: `Poďme do kalendára`, text: `Dole je hlavné menu. Ťukni na Kalendár.` },
    den: { nadpis: `Modré dni si cvičil`, text: `Ťukni na niektorý z nich.` },
    zaznam: { nadpis: `Čo si v ten deň robil`, text: `Tu vidíš všetky cviky. Ťuknutím na cvik vieš záznam aj opraviť.` },
    pokrok: { nadpis: `Zlepšuješ sa?`, text: `Zistíš to v Pokroku. Ťukni naň.` },
    cesta: { nadpis: `Trnava – Rysy, poznáš?`, text: `Posunieš sa po každom tréningu. Keď cvičíš aspoň trikrát za týždeň, vietor do chrbta ti pridá kilometre navyše.` },
    graf: { nadpis: `Tvoj pokrok`, text: `Graf ukazuje, ako ti pri cviku rastie váha. Nižšie sú opakovania a hore si vyberieš iný cvik.` },
    tokeny: { nadpis: `A teraz odmeny`, text: `Za tréningy dostávaš tokeny. Ťukni na Tokeny.` },
    odmeny: { nadpis: `Toto sú skutočné odmeny`, text: `Keď nazbieraš dosť tokenov, vymeníš ich za odmenu. Napríklad za spoločné raňajky.` },
    minihry: { nadpis: `Tokeny sa dajú aj vyhrať`, text: `Ťukni na Minihry.` },
    hry: { nadpis: `Nedaj sa trénerovi`, text: `Kto zvládol 5 proti 5, zvládne aj jeho. Po tréningu si s ním raz za deň zahráš o tokeny. Pre zábavu hraj, koľko chceš.` },
    koniec: { nadpis: `A to je všetko`, text: `Toto bola iba skúška, tvoje záznamy začínajú načisto. Sprievodcu si vieš pustiť znova, je dole na úvode v Zálohe a nastaveniach. Držím ti palce!`, podpis: `Dominik` },
  },

  // Ukáže sa na úvode, kým v treningy.js nie je žiadny hotový tréning
  bezTreningov: `Zatiaľ tu nič nie je. Keď ti Dominik pripraví tréning, nájdeš ho tu.`,

  // Ukáže sa medzi odmenami, keď si už každú vybral
  bezOdmien: `Vybral si si všetky odmeny. Dominik ti pripraví ďalšie.`,

  // Do tohto dňa vrátane ostávajú prvé hlášky, od ďalšieho dňa sa každý deň menia
  prveHlaskyDo: `2026-12-24`,

  // Úvodná obrazovka: každý deň iná hláška, po ťuknutí tréner iba poskočí
  uvod: [
    `Bol si v 5 proti 5, takže tlak zvládaš. Dnes skús tlak na hrudník.`,
    `Strecha, základy máš dobré. Dnes pridáme poschodie, stačia tri série.`,
    `Kto vyšliape vyše 300 kilometrov k Rysom, zvládne aj tri série.`,
    `Činka sa sama nezdvihne. Skúšal som ju presvedčiť.`,
    `Najviac sily získaš v cvikoch, ktoré robíš na začiatku tréningu.`,
    `Medzi sériami oddychuj 30 sekúnd až 2 minúty. Čas postrážim ja.`,
    `Dnes cvičíme spolu. Ty dvíhaš, ja pískam.`,
    `Na začiatok stačia dva až tri tréningy týždenne.`,
    `Keď zvládneš o jedno či dve opakovania viac, než si plánoval, je čas pridať váhu.`,
    `Oddych je tiež tréning. V tomto som majster.`,
    `Aj málo cvičenia pomáha. Dôležité je vydržať.`,
    `Váhu pridávaj po troškách. Stačí 2 až 10 percent.`,
    `Píšťalku mám, výhovorky neberiem.`,
    `Trinástka je tvoje číslo. Skús dnes 13 opakovaní s ľahšou váhou.`,
    `Aj futbalista sa pred zápasom rozcvičí. Daj si aspoň 5 minút.`,
    `Posledné dve opakovania majú byť ťažké, ale stále pekné.`,
  ],

  // Rady pri návode k cviku podľa partie, každý deň iná
  rady: {
    'Hrudník': [`Lopatky stiahni k sebe a chodidlá drž pevne na zemi.`, `Váhu spúšťaj pomaly a tlač plynule. Píšťalka počká.`],
    'Chrbát': [`Ťahaj lakťami, nie rukami. Chrbát to pocíti.`, `Vystri sa ako na prehliadke. Zaguľatený chrbát tu nechceme.`, `Silný chrbát oceníš po stom kilometri v sedle. Ťahaj lakťami.`],
    'Ramená': [`Ramená drž ďalej od uší. Radšej menšia váha a pomalší pohyb.`, `Neprehýbaj sa v krížoch. Brucho pevné, pohľad dopredu.`],
    'Biceps': [`Lakte zostávajú pri tele. Hojdať sa môžeš doma v kresle.`, `Spúšťaj pomaly. Aj cesta dole sa počíta.`],
    'Triceps': [`Lakte drž na mieste, hýbe sa iba predlaktie.`, `Ruky vystri, ale do lakťov nešvihaj.`],
    'Brucho': [`Pri námahe vydychuj. Dych nezadržiavaj.`, `Rukami si nepomáhaj, pracovať má brucho.`],
    'Nohy': [`Kolená smerujú tam, kam špičky. A nohy sa nevynechávajú!`, `Kolená na konci úplne neprepínaj.`, `Toto na Čertovici oceníš. Kolená drž v smere špičiek.`],
    'Ostatné': [`Pomaly a plynule. Nikam sa neponáhľame.`, `Keď niečo zabolí, prestaň. Bolesť nie je rekord.`],
  },

  // Hlášky na ostatných obrazovkách, každý deň iná
  obrazovky: {
    navrat: [`Aha, kto prišiel! Začni zľahka, telo si spomenie.`, `Dlho sme sa nevideli. Dnes pokojne s menšou váhou.`, `Strecha je späť! Začni zľahka, forma sa vráti.`],
    partia: [`Vyber si jeden cvik. Ostatné počkajú, ja tiež.`, `Neskúšal si ešte niektorý? Dnes je dobrý deň.`, `Najprv veľké cviky, potom tie menšie.`],
    trening: [`Poradie môžeš zmeniť. Nohy však nevynecháš.`, `Najprv rozcvička, potom hrdinstvo.`],
    oddych: [`Oddychuj. Stopky držím ja.`, `Napi sa vody. To nie je návrh.`, `Polčas! Napi sa a pokojne sa vydýchaj.`, `Dýchaj pokojne, ďalšia séria neutečie.`, `V 5 proti 5 ťa súrili stopky. Tu si pokojne vydýchni.`, `Pekná séria. Teraz chvíľu nič, to mi ide najlepšie.`],
    kalendar: [`Modré dni mám najradšej.`, `Medzi tréningami si nechaj aspoň deň voľna pre tú istú partiu.`, `Prázdny deň nie je hriech. Prázdny mesiac už áno.`, `Futbal sa tiež nehrá každý deň. Svaly potrebujú voľno.`, `Všetko mám zapísané. Aj to, čo si nechcel.`],
    pokrok: [`Čiara nemusí ísť hore každý týždeň. Hlavne, že pokračuje.`, `Takéto grafy sa mi páčia.`, `Vietor do chrbta sa nedá kúpiť. Treba si ho vychodiť.`, `Na Rysy sa tiež nejde skokom. Pridávaj po troškách.`],
    odmeny: [`Poctivo zarobené, poctivo minuté.`, `Raňajky si treba zaslúžiť. Odcvičené sa počíta.`, `Šetriť, alebo minúť? Ja by som bral kávu.`],
    prazdne: [`Zatiaľ je tu prázdno. Poď to zmeniť.`],
  },

  // Minihra
  hra: {
    uvod: [`Chytám ako brankár. Hlavne tvoje tokeny.`, `Tokeny? Aké tokeny? Ja som tu len na kontrole skriniek.`, `Dám ti férovú šancu. Teda skoro férovú.`, `V 5 proti 5 vás bolo päť. Tu si na mňa sám.`],
    vyhra: [`Dobre, dobre, vraciam. Aj s úrokom.`, `Máš rýchle ruky. Nabudúce si zaviažem šnúrky.`],
    nic: [`Remíza. Rozídeme sa v dobrom.`, `Nič nemáš, nič nemám. Nabudúce to rozhodneme.`],
    prehra: [`Beriem si malý poplatok za tréning.`, `Prišiel som, videl som, odniesol som.`],
  },

  // Žarty podľa známych výrokov, každý aj s radou k tréningu. Striedajú sa s bežnými, každý druhý deň.
  vyroky: {
    uvod: [
      `Za to, že sú činky ťažké, môže Šimečka. A možno aj jeho mamka. Začni radšej s ľahšími.`,
      `Ľudia si zaslúžia istoty. Dva až tri tréningy týždenne, to je istota.`,
      `Ja nikam neodchádzam, buď kľudný. Medzi sériami sa neponáhľaj ani ty.`,
      `Cvičíme na všetky štyri svetové strany: hrudník, chrbát, ramená a nohy.`,
      `Ráno kľuky, potom žehlím košeľu. Ty sa pred cvičením aspoň 5 minút rozhýb.`,
      `Toto je suverénny tréning. Váhu si určuješ ty, nie Brusel. Pridávaj po troškách.`,
      `Keď do pekla, tak na veľkom bielom koni. Keď do posilňovne, tak s uterákom a vodou.`,
      `Radšej na pomalom somárikovi ako trhať. Činku dvíhaj aj spúšťaj pomaly.`,
      `Dostali sme dve uši a jedny ústa. Počúvaj hlavne svoje telo.`,
      `Trinásty dôchodok je nedotknuteľný. Deň oddychu po tréningu tiež.`,
      `Na tréning mám milión dôvodov. Tebe stačí jeden: budeš sa cítiť lepšie.`,
      `Strecha nad hlavou je istota. Pridaj k nej dva tréningy týždenne.`,
      `Žiadna pozitívna správa, všetko zlé? Tu je jedna: ráta sa aj krátky tréning.`,
    ],
    navrat: [
      `Toľko dní bez tréningu? To sa tak nerobí, do psej matere! Uber z váhy a poď.`,
      `Ja som bol vo Vietname. A ty kde? Začni zľahka, sila sa vráti.`,
    ],
    partia: [
      `Konsolidujeme! Škrtáme výhovorky, nie série. Začni veľkým svalom.`,
      `Čo ostalo po minulej vláde najslabšie? To precvič ako prvé, kým máš silu.`,
      `Keď ti stroj nesedí, nestačí vymeniť personál. Nastav si sedadlo.`,
    ],
    trening: [
      `Toto nie je cirkus Humberto. Najprv rozcvička, potom činky.`,
      `Od rána do večera cvičiť nemusíš. Hodina bohato stačí.`,
    ],
    oddych: [
      `Na tú činku si vyletel ako čertík z krabičky. Oddýchni si aspoň minútu.`,
      `Ja nikam neodchádzam. Pokojne sa vydýchaj.`,
      `Nahlás ma na polícii, ale bez prestávky ťa k činke nepustím.`,
      `Dýchaj zhlboka. Ani opozícia nevydrží kričať bez prestávky.`,
    ],
    kalendar: [
      `Tie prázdne dni nechala minulá vláda. Napravíme to dvomi tréningami týždenne.`,
      `Nevieš ma nájsť v kalendári? Asi som vo Vietname. Ty si tréning zapíš.`,
      `Vynechať rozcvičku? To sa tak nerobí, do psej matere!`,
      `Mám to čierne na bielom. Dnes skús o jedno opakovanie viac ako minule.`,
    ],
    pokrok: [
      `Keď graf stúpa, je to moja zásluha. Keď klesá, môže za to opozícia. Alebo málo spánku.`,
      `Žiadna pozitívna správa? Keď váha stojí, pridaj najprv opakovanie.`,
    ],
    odmeny: [
      `Konsolidácia sa tvojich tokenov netýka. Zatiaľ. Istota sú dva tréningy týždenne.`,
      `Vlaky zadarmo sú, raňajky zadarmo nebudú. Najprv poctivé série.`,
      `Super drahé večere sú v Bruseli. Tu si ju odcvičíš.`,
    ],
    // Pri návode k cviku podľa partie
    'Hrudník': [`Moje kľuky raz skritizoval tréner, vraj neboli v plnom rozsahu. Ty rob celý pohyb.`],
    'Chrbát': [`Minulú vládu cítim v krížoch dodnes. Vystri sa a ťahaj lakťami.`],
    'Ramená': [`Buď kľudný a ramená nechaj dole. Nikam neodchádzajú.`],
    'Biceps': [`Nehojdaj sa, nie sme v cirkuse Humberto. Lakte drž pri tele.`],
    'Triceps': [`Lakte sú suverénne. Držia sa na mieste a nikto nimi nehýbe.`],
    'Brucho': [`Pri námahe vydýchni. Na opozíciu môžeš kričať potom.`],
    'Nohy': [`Vynechať nohy? To sa tak nerobí, do psej matere! Kolená drž v smere špičiek.`],
    'Ostatné': [`Keď niečo zabolí, prestaň. To nie je opozícia, to je varovanie.`],
    // Rekord, koniec tréningu a minihry
    rekord: [`Gratulujem! Pokojne si zagratuluj aj sám, ja to tak robím.`],
    koniec: [`Na jedle a spánku dnes nekonsolidujeme. Svaly rastú pri oddychu.`],
    hra: [`Tokeny? To nie ja. Opýtaj sa Šimečku.`, `Mám milión dôvodov, prečo tie tokeny držím práve ja.`],
    vyhra: [`Dobre, podávam demisiu. Ale nikam neodchádzam!`, `Tak ma nahlás na polícii a daj mi putá!`],
    nic: [`Remíza. Za to môže Šimečka.`],
    prehra: [`Pokojne, to je len malá konsolidácia.`, `Vlaky sú zadarmo, tokeny nie.`],
  },

  // Na konci tréningu: od koľkých kíl spolu sa prirovnanie použije
  porovnania: [
    [100, `váži veľká chladnička`],
    [300, `váži klavír`],
    [600, `váži kôň`],
    [1500, `váži osobné auto`],
    [3500, `váži plná dodávka`],
    [7000, `váži slon`],
  ],

  rekord: [`Nový rekord! Skoro mi vypadla píšťalka.`, `Gól! Nový rekord.`],
  koniec: [`Výborne! Teraz voda, dobré jedlo a oddych.`, `Koniec zápasu, vyhral si! Teraz voda, dobré jedlo a oddych.`],
};
