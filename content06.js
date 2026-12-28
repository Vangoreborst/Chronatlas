/* 0.6 — expanded topic banks and point vs period time targets. All original IDs retained. */
(()=>{
const P=window.CHRON_PACKS,get=id=>P.find(p=>p.id===id);
const S={
 alex:["Britannica – Ancient Alexandria","https://www.britannica.com/place/Alexandria-Egypt"],science:["Britannica – Eratosthenes","https://www.britannica.com/biography/Eratosthenes"],
 japan:["Britannica – Tokugawa period","https://www.britannica.com/event/Tokugawa-period"],jpArt:["The Metropolitan Museum of Art – Edo period","https://www.metmuseum.org/toah/hd/edop/hd_edop.htm"],
 fin:["SKS – Suomen historia lyhyesti","https://tietava.finlit.fi/juhlakalenteri/itsenaisyyspaiva/suomen-historia-lyhyesti/"],fin19:["Opintokeskusten historia ja nykypäivä, s. 21","https://www.kirjastot.fi/sites/default/files/ancmt/Opintokeskusten_historia_ja_nykyp%C3%A4iv%C3%A4_kirja.pdf#page=21"],
 rail:["Suomen Rautatiemuseo","https://rautatiemuseo.fi/"],
 apollo:["NASA – Apollo 11","https://www.nasa.gov/mission/apollo-11/"],moon:["NASA – Moon facts","https://science.nasa.gov/moon/facts/"],explore:["NASA – Moon exploration","https://science.nasa.gov/moon/exploration/"],
 ant:["British Antarctic Survey – Antarctica","https://www.bas.ac.uk/about/where-we-work/antarctica/"],treaty:["Antarctic Treaty Secretariat","https://www.ats.aq/e/antarctictreaty.html"],
 ocean:["NOAA Ocean Exploration","https://oceanexplorer.noaa.gov/"],oceanZones:["NOAA – Ocean zones","https://oceanexplorer.noaa.gov/facts/light-distributed.html"],
 bab:["UNESCO – Babylon","https://whc.unesco.org/en/list/278/"],meso:["Britannica – Mesopotamia","https://www.britannica.com/place/Mesopotamia-historical-region-Asia"],
 gal:["UNESCO – Galápagos","https://whc.unesco.org/en/list/1/"],darwin:["Darwin Online","https://darwin-online.org.uk/"],
 pet:["UNESCO – Petra","https://whc.unesco.org/en/list/326/"],petMet:["The Metropolitan Museum of Art – Nabataeans and Petra","https://www.metmuseum.org/essays/nabataean-kingdom-and-petra"],
 sur:["UNESCO – Surtsey","https://whc.unesco.org/en/list/1267/"],volc:["USGS – Volcano hazards","https://www.usgs.gov/programs/VHP"],
 mars:["NASA – Mars facts","https://science.nasa.gov/mars/facts/"],m2020:["NASA – Mars 2020","https://science.nasa.gov/mission/mars-2020-perseverance/"],marsHist:["NASA – Mars exploration","https://science.nasa.gov/mars/exploration/"],
 sat:["NASA – Saturn facts","https://science.nasa.gov/saturn/facts/"],cass:["NASA – Cassini","https://science.nasa.gov/mission/cassini/"],satMoons:["NASA – Saturn moons","https://science.nasa.gov/saturn/moons/"],
 geo:["Natural Earth – nykykartta 1:50m","https://www.naturalearthdata.com/downloads/50m-cultural-vectors/"],lunarGeo:["IAU/USGS – Gazetteer of Planetary Nomenclature","https://planetarynames.wr.usgs.gov/"]
};
const c=(ask,a,w,e,s)=>({type:"choice",ask,answer:a,options:[a,...w],explain:e,source:s});
const o=(ask,a,e,s)=>({type:"open",ask,answer:a,explain:e,source:s});
const n=(ask,a,t,e,s)=>({type:"number",ask,answer:a,tolerance:t,explain:e,source:s});
const m=(ask,a,w,e,s)=>({type:"multi",ask,answer:a,options:[...a,...w],explain:e,source:s});
const order=(ask,a,e,s)=>({type:"order",ask,answer:a,options:a.slice(),explain:e,source:s});
function add(p,kind,q){const id=p.id+"-v6-"+kind+"-"+(p.questions.filter(z=>z.id.startsWith(p.id+"-v6-"+kind+"-")).length+1);p.questions.push({...q,id});return id;}
function old(p,ids){return ids.split(/\s+/).filter(Boolean).map(x=>p.id+"-"+x).filter(id=>p.questions.some(q=>q.id===id))}
function facts(id,ids,qs){const p=get(id);p.knowledge05=[...new Set([...old(p,ids),...qs.map(q=>add(p,"knowledge",q))])]}
function evt(id,y,subtitle){let p=get(id);p.timeTarget06={kind:"event",year:y};p.time=String(Math.abs(y))+(y<0?" eaa.":"");p.subtitle=subtitle||p.time;p.timeline=[y,y];p.range=[y,y];p.clue03.time[3]=p.time+"."}
evt("p-39a",1862,"Suomen ensimmäinen rautatie · 1862");evt("p-e02",1969,"Apollo 11 · 1969");evt("p-4bb",1911,"Etelänavan saavuttaminen · 1911");evt("p-9d8",1960,"Triesten sukellus · 1960");evt("p-55d",1835,"Darwinin vierailu · 1835");
for(const p of P)if(!p.timeTarget06)p.timeTarget06={kind:"range",range:p.clue03.window.slice()};
const bab=get("p-6ae");bab.timeTarget06.range=[-626,-539];bab.time="626–539 eaa.";bab.subtitle="Uusbabylonialainen kausi 626–539 eaa.";bab.range=[-626,-539];bab.timeline=[-626,-539];bab.clue03.time[2]="600-luvun lopun ja 500-luvun puolivälin välinen aika eaa.";bab.clue03.time[3]="626–539 eaa.";
const pet=get("p-r73");pet.timeTarget06.range=[1,100];pet.time="1–100 jaa.";pet.range=[1,100];pet.timeline=[1,100];pet.clue03.time[3]="1–100 jaa.";
get("p-9d8").clue03.time[2]="1960-luvun taitteessa, ennen ensimmäistä miehitettyä avaruuslentoa.";
get("p-s93").timeTarget06.range=[1963,1967];get("p-s93").time="1963–1967";get("p-s93").subtitle="Uuden saaren synty · 1963–1967";get("p-s93").timeline=[1963,1967];get("p-s93").range=[1963,1967];get("p-s93").clue03.time[3]="1963–1967.";
facts("p-7f2","07 12 v2-6 v2-7 v2-8 v2-9 10 16 15",[
 o("Kuka Aleksandriassa vaikuttanut antiikin matemaatikko laati teoksen Alkeet (Stoikheia)?",["Eukleides","Euclid"],"Eukleideen Alkeet on yksi vaikutusvaltaisimmista geometrian teoksista.",["Britannica – Euclid","https://www.britannica.com/biography/Euclid-Greek-mathematician"]),
 c("Mikä kieli oli oppineiden ja hallinnon keskeinen kieli Ptolemaiosten Aleksandriassa?","Kreikka",["Latina","Aramea","Kopti"],"Ptolemaiosten hellenistisessä kuningaskunnassa kreikka oli keskeinen hallinnon ja tieteen kieli.",S.alex),
 c("Mitä Aleksandrian Mouseion tarkoitti antiikissa?","Muusille omistettua oppineiden yhteisöä",["Roomalaista oikeusistuinta","Sotilaiden koulua","Kauppiaiden kiltaa"],"Mouseion oli oppineiden tutkimusyhteisö, johon kuuluivat kirjasto ja tieteellinen toiminta.",S.alex),
 m("Mitkä olivat antiikin Kreikan seitsemän ihmeen alkuperäiseen luetteloon kuuluvia rakennelmia?",["Rhodoksen kolossi","Halikarnassoksen mausoleumi","Efesoksen Artemiin temppeli"],["Rooman Colosseum","Petra","Ateenan Parthenon"],"Seitsemän ihmeen luettelossa olivat muun muassa kolossi, mausoleumi ja Artemiin temppeli.",["Britannica – Seven Wonders","https://www.britannica.com/topic/Seven-Wonders-of-the-World"]),
 order("Järjestä antiikin maailmaan liittyvät tapahtumat vanhimmasta uusimpaan.",["Marathonin taistelu","Peloponnesolaissodan alku","Aleksanteri Suuren syntymä","Karthagon tuho Rooman sodissa"],"Marathon 490 eaa., Peloponnesolaissota 431 eaa., Aleksanterin syntymä 356 eaa., Karthagon tuho 146 eaa.",["Britannica – Classical civilization","https://www.britannica.com/topic/Western-civilization"]),
 n("Jos ympyrän säde on 6 400 km, paljonko on 1 asteen kaaren pituus suunnilleen kilometreinä?",112,6,"Ympärysmitta 2πr ≈ 40 212 km; yksi aste on noin 112 km.",S.science)
]);
facts("p-81c","05 09 v2-2 v2-6 v2-7 06 13 15 v5-knowledge-1",[
 o("Mikä on japanilaisen puupiirrostaiteen tunnettu nimitys, kirjaimellisesti 'leijuvan maailman kuvat'?",["ukiyo-e","ukiyoe","ukiyo e"],"Ukiyo-e kuvasi kaupunkielämää, teatteria ja maisemia Edo-kaudella.",S.jpArt),
 c("Minkä runomuodon tunnettu uudistaja Matsuo Bashō oli?","Haiku",["Tanka ainoastaan","Sonetti","Renga ainoastaan"],"Bashō tunnetaan erityisesti haikua edeltäneestä hokku-runosta ja modernin haikun perinteestä.",["Britannica – Matsuo Bashō","https://www.britannica.com/biography/Matsuo-Basho"]),
 c("Mikä perinteinen japanilainen teatterimuoto yhdistetään Izumo no Okuniin?","Kabuki",["Nō","Bunraku","Kyōgen"],"Kabuki kehittyi 1600-luvun alkupuolella Okunin esitysten myötä.",S.jpArt),
 m("Mitkä kuuluivat Japanin perinteisiin kirjoitusjärjestelmiin?",["Kanji","Hiragana","Katakana"],["Hangul","Kyrillinen kirjaimisto","Devanagari"],"Kanji on kiinalaisperäinen merkkijärjestelmä; hiragana ja katakana ovat japanilaisia tavumerkistöjä.",["Britannica – Japanese language","https://www.britannica.com/topic/Japanese-language"]),
 c("Mikä oli Edo-kauden kaupunkien taloudessa usein käytetty riisin mittayksikkö?","Koku",["Liang","Roppa","Draahma"],"Koku oli tilavuusyksikkö ja tärkeä riisitulon mitta.",S.japan),
 c("Mikä oli Tokugawa-kauden keskeinen sosiaaliseen järjestykseen liittyvä ryhmä, jolla oli perinteinen oikeus kantaa miekkoja?","Samurait",["Buddhalaiset munkit","Riisinkauppiaat","Merikalastajat"],"Samurait muodostivat soturiluokan.",S.japan)
]);
facts("p-39a","07 14 v3-2 09 08 v2-7 05 v2-5",[
 o("Kuka suomalainen vaikuttaja liitetään erityisesti markan ja suomen kielen aseman edistämiseen 1800-luvulla?",["Johan Vilhelm Snellman","J. V. Snellman","Snellman"],"Snellman vaikutti senaattorina raha- ja kielipolitiikkaan.",["Britannica – Johan Vilhelm Snellman","https://www.britannica.com/biography/Johan-Vilhelm-Snellman"]),
 n("Minä vuonna Kalevalan laajennettu, nykyisin tunnettu laitos ilmestyi?",1849,0,"Vanha Kalevala ilmestyi 1835, laajennettu laitos 1849.",["SKS – Kalevala","https://www.finlit.fi/"]),
 c("Mikä kaupunki oli Suomen suuriruhtinaskunnan pääkaupunki ennen Helsinkiä?","Turku",["Porvoo","Viipuri","Hämeenlinna"],"Pääkaupunki siirrettiin Turusta Helsinkiin 1812.",S.fin),
 c("Mikä hallitsijasuku hallitsi Venäjää Suomen autonomian aikana?","Romanovit",["Hohenzollernit","Habsburgit","Bourbonit"],"Romanovien valtakausi Venäjällä päättyi 1917.",["Britannica – Romanov dynasty","https://www.britannica.com/topic/Romanov-dynasty"]),
 order("Järjestä Suomen 1800-luvun tapahtumat aikajärjestykseen.",["Vanhan Kalevalan ilmestyminen","Saimaan kanavan avaaminen","Suomen kielen asemaa vahvistava kieliasetus","Suurten nälkävuosien vaikein vuosi"],"1835, 1856, 1863 ja 1868.",S.fin19),
 c("Mikä oli 1860-luvun kuntauudistuksen keskeinen periaate maaseudulla?","Kunnallishallinnon erottaminen seurakuntahallinnosta",["Kuntien liittäminen seurakuntiin","Maakuntien itsenäistyminen","Kunnallishallinnon siirtäminen rautateille"],"Vuoden 1865 asetus erotti maallisen kunnallishallinnon seurakunnasta.",S.fin19),
 n("Jos junan rata oli 108 km ja matka kesti 4,75 tuntia, mikä oli keskinopeus km/h?",22.74,1,"Matka jaettuna ajalla on noin 22,7 km/h.",S.rail),
 m("Mitkä tekniikat olivat jo käytössä Euroopassa 1860-luvun alussa?",["Sähkölennätin","Höyryveturi","Daguerrotypia","Kaasuvalaistus"],["Radiolähetin","Dieselveturi","Elokuvaprojektori","Suihkumoottori"],"Lennätin, höyryveturi, varhaiset valokuvausmenetelmät ja kaasuvalaistus olivat jo käytössä.",["Britannica – Industrial Revolution","https://www.britannica.com/event/Industrial-Revolution"])
]);
facts("p-e02","15 v2-2 v2-3 v2-7 v2-10 v2-9 09 17 08 03",[
 c("Mikä Apollon pinnalle jättämä laite mahdollisti laserilla tehtävän etäisyysmittauksen Maasta?", "Laserheijastin",["Geiger-mittari","Radiometrinen vaaka","Magnetometri"],"Retroheijastin palauttaa laservalopulsseja Maahan; näin Kuun etäisyys voidaan mitata tarkasti.",S.apollo),
 o("Mikä oli miehitetyn Apollo-ohjelman laukaisukeskus Floridassa?",["Kennedyn avaruuskeskus","Kennedy Space Center","Kennedy"],"Apollo 11 laukaistiin Kennedyn avaruuskeskuksen laukaisualustalta 39A.",S.apollo),
 c("Miksi kuupöly tarttuu helposti varusteisiin?","Pöly on hienoa ja teräväsärmäistä sekä voi varautua sähköisesti",["Kuun kostea ilma tiivistyy pölyyn","Pöly koostuu nestemäisestä jäästä","Kuun magneettikenttä vetää kaiken pölyn puoleensa"],"Kuun regoliitin hienot teräväsärmäiset hiukkaset tarttuvat helposti materiaaleihin.",S.moon),
 order("Järjestä avaruusajan tapahtumat vanhimmasta uusimpaan.",["Sputnik 1:n laukaisu","Juri Gagarinin avaruuslento","Ensimmäinen avaruuskävely","Apollo 8:n Kuun kierto"],"Sputnik 1957, Gagarin 1961, avaruuskävely 1965, Apollo 8 vuonna 1968.",S.explore),
 n("Kuinka suuri Kuun pintapainovoima on likimäärin m/s²?",1.62,0.12,"Kuun pintapainovoima on noin 1,62 m/s².",S.moon),
 c("Mistä Apollo-ohjelman laskeutumispaikoilla yleisesti esiintyvä basaltti syntyi?","Laavan jähmettyessä",["Kalkkikuorten kasautuessa","Kvartsihiekan tuulikerrostuessa","Jään uudelleenkiteytyessä"],"Kuun tummien merialueiden basaltti on vulkaanista kiveä.",S.moon)
]);
facts("p-4bb","11 v2-5 v2-6 v2-7 06 08 15 v2-9 17",[
 o("Mikä oli Robert Falcon Scottin 1910–1913 retkikunnan laivan nimi?",["Terra Nova","Terranova"],"Terra Nova oli Scottin toisen Etelämanner-retkikunnan alus.",["Britannica – Robert Falcon Scott","https://www.britannica.com/biography/Robert-Falcon-Scott"]),
 c("Mikä Etelämantereita ympäröivä virtaus kulkee maapallon ympäri lännestä itään?","Antarktinen kiertovirtaus",["Golfvirta","Benguelanvirta","Labradorinvirta"],"Antarktinen kiertovirtaus on suuri länsituulten ylläpitämä virtaus.",S.ant),
 c("Millä leveysasteella Eteläinen napapiiri on suunnilleen?","66,5° eteläistä leveyttä",["23,5° eteläistä leveyttä","45° eteläistä leveyttä","80° eteläistä leveyttä"],"Napapiirin sijainti seuraa Maan akselikallistuksesta.",S.ant),
 m("Mitkä maat olivat alkuperäisiä Etelämannersopimuksen allekirjoittajia vuonna 1959?",["Argentiina","Uusi-Seelanti","Norja","Japani"],["Suomi","Ruotsi","Saksa","Intia"],"Sopimuksen allekirjoitti 12 maata, näistä Argentiina, Uusi-Seelanti, Norja ja Japani.",S.treaty),
 order("Järjestä napaseutujen tutkimukset aikajärjestykseen.",["James Cook ylittää Eteläisen napapiirin","Roald Amundsen kulkee Luoteisväylän läpi","Ernest Shackletonin Endurance-retki","Kansainvälinen geofysiikan vuosi"],"1773, 1903–1906, 1914–1917, 1957–1958.",S.ant),
 c("Minkä vuoksi Antarktiksen sisämaa luokitellaan myös aavikoksi?","Vähäisen vuotuisen sademäärän",["Hiekkaisen pinnan","Korkean keskilämpötilan","Suolaisen maaperän"],"Manner on erittäin kuiva, vaikka vesi on varastoitunut jäätikköön.",S.ant)
]);
facts("p-9d8","05 v2-3 v2-8 v2-10 v2-9 v5-knowledge-1 13 14",[
 c("Mikä laattatektoninen prosessi synnyttää Mariaanien haudan?","Subduktio",["Mannerlaattojen erkaneminen","Kuumapisteen saariketju","Muinaisen joen eroosio"],"Tyynenmeren laatta painuu Filippiinienmeren laatan järjestelmän alle.",S.ocean),
 o("Mikä on orgaanista ainetta kemiallisen energian avulla tuottavan prosessin nimi?",["kemosynteesi","chemosynthesis"],"Kemosynteesi hyödyntää kemiallista energiaa, esimerkiksi hydrotermisillä lähteillä.",S.ocean),
 c("Mikä kaasu voi aiheuttaa syvänmeren sedimentissä suuria kaasuhydraattikerrostumia?","Metaani",["Helium","Neon","Argon"],"Metaanihydraatit sisältävät vesikiderakenteen sisään jäänyttä metaania.",S.ocean),
 n("Kaikuluotaimen ääni kulkee vedessä noin 1 500 m/s. Mikä on syvyys metreinä, jos kaiku palaa 4 sekunnissa?",3000,120,"Ääni kulkee matkan kahdesti, siis 1 500 × 4 / 2.",S.ocean),
 c("Mikä on termokliini?","Kerros, jossa lämpötila muuttuu syvyyden mukana nopeasti",["Veden happipitoisuuden minimi","Merenpohjan kova kivipinta","Vuorovesivirran suunnanvaihto"],"Termokliini erottaa lämpimämpää pintavettä kylmemmästä syvävedestä.",S.ocean),
 m("Mitkä ovat valtameriveden tiheyteen olennaisesti vaikuttavia suureita?",["Lämpötila","Suolaisuus","Paine"],["Pituusaste sinänsä","Leveysaste sinänsä","Pohjan mineraalien väri"],"Tiheys riippuu lämpötilasta, suolaisuudesta ja paineesta.",S.ocean)
]);
facts("p-2c6","v2-1 v2-7 v2-12 v2-15 v2-16 v2-14 v2-5 v2-6 v2-19 v5-knowledge-1",[
 c("Mikä luotain teki ensimmäisen pehmeän laskeutumisen Kuuhun vuonna 1966?","Luna 9",["Luna 2","Surveyor 3","Ranger 7"],"Luna 9 välitti ensimmäiset pintakuvat onnistuneen pehmeän laskeutumisen jälkeen.",S.explore),
 o("Mikä on Kuun Maasta näkyvän valaistun pinta-alan vaihtelun noin 29,5 vuorokauden jakson nimi?",["synodinen kuukausi","synodinen kiertoaika","synodinen jakso"],"Synodinen kuukausi on kuunvaiheiden toistumisjakso.",S.moon),
 n("Montako prosenttia Kuun säde on suunnilleen Maan säteestä?",27.3,3,"Kuun säde on 1 737 km ja Maan noin 6 371 km.",S.moon),
 c("Mikä yleisesti hyväksytty hypoteesi selittää parhaiten Kuun synnyn?","Suuri törmäys varhaiseen Maahan",["Kuun vangitseminen nykyiselle radalle vasta jääkaudella","Kuun synty Saturnuksen renkaista","Maan kuoren vulkaaninen purkaus suoraan kiertoradalle"],"Suuren törmäyksen hypoteesissa varhaiseen Maahan törmänneen kappaleen ja Maan aine muodosti Kuun.",S.moon),
 c("Millä tavalla Kuun kraatterien tiheys auttaa määrittämään pintojen suhteellista ikää?","Runsaampi kraatteroituminen viittaa yleensä vanhempaan pintaan",["Runsaampi kraatteroituminen viittaa nuorempaan pintaan","Kraattereilla ei ole yhteyttä ikään","Kraatterien väri kertoo aina tarkan iän"],"Vanhemmat pinnat ovat ehtineet kerätä enemmän törmäyskraattereita.",S.moon),
 c("Mikä oli Lunar Reconnaissance Orbiter -luotaimen tärkeä käyttötarkoitus?","Kuun pinnan yksityiskohtainen kartoitus",["Marsin ilmakehän mittaaminen","Auringon koronakuvaus","Saturnuksen renkaiden kartoitus"],"LRO kartoittaa Kuuta ja sen ympäristöä.",["NASA – LRO","https://science.nasa.gov/mission/lro/"])
]);
facts("p-6ae","v2-2 v2-4 v2-8 v2-12 v2-15 v2-16 v2-9 v2-14 v5-knowledge-1",[
 c("Mikä lukujärjestelmän kantaluku tunnetaan mesopotamialaisesta matematiikasta?","60",["12","20","100"],"Babylonialaisen matematiikan seksagesimaalijärjestelmä perustui lukuun 60.",S.meso),
 o("Millä nimellä tunnetaan nuolenpääkirjoituksella säilynyt kertomus Urukin kuninkaasta?",["Gilgameš-eepos","Gilgamesh","Gilgameš","Gilgamesh-eepos"],"Gilgameš-eepos on yksi vanhimmista säilyneistä laajoista kirjallisista kertomuksista.",S.meso),
 c("Mikä oli Assyrian suurvallan tunnettu pääkaupunki Tigrisin rannalla?", "Ninive",["Susa","Tyros","Byblos"],"Ninive oli Assyrian valtakunnan pääkaupunki 600-luvulla eaa.",S.meso),
 c("Mikä oli Uusbabylonialaisen valtakunnan ensimmäinen hallitsija?", "Nabopolassar",["Sargon II","Kyyros II","Assurbanipal"],"Nabopolassar nousi valtaan 626 eaa. ja perusti uusbabylonialaisen dynastian.",S.meso),
 m("Mitkä olivat Mesopotamian muinaisia kaupunkikeskuksia?",["Uruk","Lagash","Nippur","Eridu"],["Knossos","Byblos","Memfis","Sardis"],"Uruk, Lagash, Nippur ja Eridu olivat Etelä-Mesopotamian tärkeitä keskuksia.",S.meso),
 c("Mikä materiaali oli tavallisin kirjoitusalusta nuolenpääkirjoituksessa?","Savitaulu",["Pergamenttikäärö","Paperi","Bambusäleet"],"Merkit painettiin kosteaan saveen styluksella.",S.meso)
]);
facts("p-55d","v2-2 v2-3 v2-7 v2-12 v2-14 v2-15 v2-9 v2-10 v5-knowledge-1",[
 c("Mikä tunnettu luonnontieteilijä kehitti Darwinista riippumatta luonnonvalinnan ajatuksen?","Alfred Russel Wallace",["Charles Lyell","Thomas Henry Huxley","Gregor Mendel"],"Wallace ja Darwin julkistivat ajatuksiaan luonnonvalinnasta yhdessä 1858.",["Britannica – Alfred Russel Wallace","https://www.britannica.com/biography/Alfred-Russel-Wallace"]),
 c("Mitä tarkoitetaan adaptiivisella radiaatiolla?", "Yhteisen kantamuodon erilaistumista erilaisiin ekologisiin lokeroihin",["Yhden lajin yksilöiden muuttamista samankaltaisiksi","Auringon säteilyn vaikutusta perimään yksinään","Lajien siirtymistä merivirran mukana vain yhteen suuntaan"],"Sukulaislajit voivat erilaistua erilaisten ympäristöjen ja resurssien mukaan.",S.gal),
 m("Mitkä tekijät voivat muuttaa populaation alleelien suhteellisia osuuksia sukupolvien kuluessa?",["Luonnonvalinta","Geneettinen ajautuminen","Geenivirta","Mutaatiot"],["Yksilön tahdonvoima","Vuorokaudenajan vaihtelu itsessään"],"Evoluutioon vaikuttavat muun muassa valinta, ajautuminen, geenivirta ja mutaatiot.",["Britannica – Evolution","https://www.britannica.com/science/evolution-scientific-theory"]),
 o("Mikä suuri kylmä merivirta kulkee Etelä-Amerikan länsirannikon tuntumassa?",["Humboldtinvirta","Humboldtvirta","Perunvirta","Perun virta","Humboldtin virta"],"Humboldtin eli Perunvirta tuo viileää ravinteikasta vettä pohjoiseen.",S.gal),
 c("Mikä oli Charles Lyellin Darwinille tärkeän geologian pääteoksen nimi?","Principles of Geology",["Systema Naturae","Micrographia","Historia Naturalis"],"Lyellin teos korosti hitaiden geologisten prosessien merkitystä.",S.darwin),
 c("Mikä kuvaa perustajavaikutusta?","Uuden populaation geenikoostumus poikkeaa lähtöpopulaatiosta pienen perustajajoukon vuoksi",["Kaikkien lajien muuttuminen suuremmiksi","Lajien keskinäisen kilpailun loppuminen","Geenivirran lisääntyminen ilman yksilöiden siirtymistä"],"Pienessä perustajajoukossa alleelien osuudet voivat poiketa sattumalta alkuperäisestä populaatiosta.",S.gal)
]);
facts("p-r73","v3-3 v3-5 v3-6 v3-7 v3-2",[
 o("Mikä oli Petran rakentaneen valtakunnan kansa?",["Nabatealaiset","Nabatealainen","Nabataeans"],"Nabatealaiset hallitsivat alueen karavaanikauppaa ja rakensivat Petran.",S.pet),
 c("Mikä oli monien nabatealaisten piirtokirjoitusten kieli?", "Nabatealainen aramea",["Latina","Muinaisegypti","Sumeri"],"Nabatealaiset käyttivät aramean muotoa ja omaa kirjoitustyyliään.",S.petMet),
 c("Mikä oli Rooman perustaman provinssin nimi nabatealaisten valtakunnan liittämisen jälkeen?", "Arabia Petraea",["Syria Palaestina","Aegyptus","Cappadocia"],"Trajanuksen aikana perustettiin Arabia Petraea vuonna 106.",S.pet),
 c("Mikä kivimateriaali muodostaa Petran suuren osan veistetyistä monumenteista?", "Hiekkakivi",["Graniitti","Basaltti","Marmori"],"Petran monumentteja on louhittu värikkääseen hiekkakiveen.",S.pet),
 c("Mikä oli karavaanien tärkeä kuormajuhta Arabian niemimaan kuivilla alueilla?", "Dromedaari",["Alpakka","Jakki","Vesipuhveli"],"Yksikyttyräinen dromedaari on sopeutunut kuiviin oloihin ja pitkien matkojen kuljetukseen.",S.petMet),
 c("Mitä varten Petran monimutkaisia kallioon kaiverrettuja hautamonumentteja todennäköisesti käytettiin?", "Suku- ja yksilöhautoina",["Kaupunkivaltioiden äänestyspaikkoina","Vesimyllyjen konehuoneina","Marmorilouhosten varastoina"],"Monet Petraan louhitut monumentit olivat hautoja ja muistomerkkejä.",S.pet),
 order("Järjestä Lähi-idän historian tapahtumat varhaisimmasta uusimpaan.",["Aleksanteri Suuren valloitusretket","Rooman ensimmäisen keisarin Augustuksen valtakauden alku","Jerusalemin toisen temppelin tuhoutuminen","Konstantinopolin vihkiminen pääkaupungiksi"],"Aleksanterin valloitukset 330-luvulla eaa., Augustus 27 eaa., temppeli 70 jaa., Konstantinopoli 330 jaa.",["Britannica – Roman Empire","https://www.britannica.com/place/Roman-Empire"]),
 m("Mitkä tuotteet olivat muinaisten suitsukereittien tyypillisiä kauppatavaroita?",["Mirha","Olibaanihartsi"],["Kahvipavut Amerikasta","Synteettiset parfyymit","Kumi Amazoniasta"],"Arabian suitsukehartsit, kuten mirha ja olíbaanihartsi, olivat arvokkaita kauppatavaroita.",S.petMet),
 c("Mikä selittää parhaiten hiekkakiven punertavan sävyn?", "Rautaoksidit",["Puhdas grafiitti","Kalsiumkloridi","Puhtaan kvartsin sininen väri"],"Rautaoksidit voivat värjätä sedimenttikiven punertavaksi.",["Britannica – Sandstone","https://www.britannica.com/science/sandstone"])
]);
facts("p-s93","v3-1 v3-2 v3-4 v3-6 v3-7",[
 c("Mikä tektoninen rakenne kulkee Islannin läpi?", "Atlantin keskiselänne",["Itä-Tyynenmeren selänne","Alppien poimuvuoristo","Mariaanien hauta"],"Islanti sijaitsee Pohjois-Amerikan ja Euraasian laattojen erkanemisvyöhykkeellä.",S.volc),
 c("Mitä kutsutaan purkautuvan magman ja veden räjähdysmäisestä vuorovaikutuksesta syntyväksi ilmiöksi?", "Freatomagmaattinen purkaus",["Effusiivinen halkeamapurkaus","Lahar","Kalderan painuminen ilman purkausta"],"Magman ja veden vuorovaikutus voi synnyttää voimakkaasti sirpaloivan freatomagmaattisen purkauksen.",S.volc),
 o("Mikä Norjan mytologian tulijättiläinen antoi saarelle nimensä?",["Surt","Surtr","Surtur"],"Surtsey on nimetty tulijättiläinen Surtrin mukaan.",S.sur),
 c("Mikä ryhmä kuljettaa saarille usein merestä ravinteita guanon muodossa?", "Merilinnut",["Sammakkoeläimet","Lieroeläimet","Makean veden kalat"],"Merilinnut voivat tuoda merellisiä ravinteita maaympäristöön.",S.sur),
 c("Mitä tarkoitetaan sekundaarisukkessiolla?", "Eliöyhteisön palautumista häiriön jälkeen alustalla, jossa on jo maaperää tai biologista perintöä",["Eliöiden syntyä elottomasta magmasta","Ensimmäisen vulkaanisen saaren syntyä","Yhden populaation geneettistä muuttumattomuutta"],"Sekundaarisukkessio tapahtuu ympäristössä, jossa on jäljellä biologista perintöä aiemmasta yhteisöstä.",["Britannica – Ecological succession","https://www.britannica.com/science/ecological-succession"]),
 order("Järjestä tunnetut tulivuoripurkaukset vanhimmasta uusimpaan.",["Tamboran purkaus","Krakataun suuri purkaus","Mont Peléen tuhoisa purkaus","Pinatubon suuri purkaus"],"Tambora 1815, Krakatau 1883, Mont Pelée 1902, Pinatubo 1991.",S.volc),
 m("Mitkä voivat aiheuttaa siementen luontaista leviämistä kaukaiselle saarelle?",["Tuuli","Merivirrat","Lintujen kuljetus"],["Maan magneettikenttä yksinään","Kraatterin syvyys itsessään","Planeetan pituuspiiri"],"Siemeniä voi kulkeutua tuulen, veden ja eläinten mukana.",S.sur),
 c("Mikä vulkaaninen kivilaji on Islannin laavavirroille yleinen?", "Basaltti",["Marmori","Gneissi","Kivisuola"],"Islannin laava on tavallisesti basalttista.",S.volc),
 n("Minä vuonna Surtsey lisättiin Unescon maailmanperintöluetteloon?",2008,0,"Surtsey nimettiin maailmanperintökohteeksi vuonna 2008.",S.sur)
]);
facts("p-v85","v5-knowledge-1 v5-knowledge-2 v5-knowledge-4",[
 n("Kuinka pitkä on Marsin kiertoaika Auringon ympäri Maan vuorokausina?",687,12,"Marsin vuosi kestää noin 687 Maan vuorokautta.",S.mars),
 c("Mikä Marsin ilmakehän pääasiallinen kaasu on?", "Hiilidioksidi",["Typpi","Happi","Metaani"],"Marsin ohut ilmakehä koostuu enimmäkseen hiilidioksidista.",S.mars),
 c("Mikä Marsin mineraalinen yhdiste antaa pinnalle monet punertavat sävyt?", "Rautaoksidit",["Natriumkloridi","Magneettisulfaatti","Puhdas kvartsi"],"Pinnan hienossa pölyssä on runsaasti rautaoksideja.",S.mars),
 o("Mikä NASA:n marsmönkijä laskeutui Gale-kraatteriin vuonna 2012?",["Curiosity"],"Curiosity tutkii Gale-kraatterin menneitä elinolosuhteita.",S.marsHist),
 order("Järjestä Marsiin liittyvät tutkimuslennot laukaisujärjestykseen.",["Mariner 4","Viking 2","Mars Pathfinder","Mars Reconnaissance Orbiter"],"Mariner 4 laukaistiin 1964, Viking 2 1975, Pathfinder 1996 ja MRO 2005.",S.marsHist),
 m("Mitkä ovat Maasta lähetettyjä Marsin kiertoradalla toimineita tai toimivia luotaimia?",["Mars Express","MAVEN","Mars Odyssey"],["Juno","MESSENGER","Voyager 2"],"Mars Express, MAVEN ja Mars Odyssey ovat Marsin kiertolaisia.",S.marsHist),
 c("Miksi Marsiin lähetetään uusia lentoja usein noin 26 kuukauden välein?", "Maan ja Marsin suotuisa keskinäinen asema toistuu",["Marsin vuorokausi muuttuu","Marsin kuut peittävät planeetan säännöllisesti","Maan ja Marsin kiertoajat ovat samat"],"Synodisen jakson mukaiset laukaisuikkunat vähentävät siirtoradan energiantarvetta.",S.mars),
 n("Kuinka suuri Marsin pintapainovoima on likimäärin m/s²?",3.71,0.2,"Marsin gravitaatiokiihtyvyys pinnalla on noin 3,71 m/s².",S.mars),
 c("Mitä marsilaisen pölyn ja kivien spektrimittauksilla voidaan selvittää?", "Mineraalien koostumusta ja kemiallisia ominaisuuksia",["Planeetan tarkkaa etäisyyttä kaikista tähdistä","Maan mannerlaattojen nopeutta","Kaikkien Marsin kraatterien absoluuttista ikää suoraan"],"Spektrit auttavat tunnistamaan mineraalien ja aineiden ominaisuuksia.",S.m2020),
 c("Mikä Marsin pohjoisen ja eteläisen pallonpuoliskon vuodenaikojen eron tärkeä syy on?", "Planeetan elliptinen kiertorata",["Marsin kaksi kuuta kiertävät samalla nopeudella","Maan magneettikenttä","Marsin kaasukehä koostuu kokonaan hapesta"],"Marsin etäisyys Auringosta vaihtelee merkittävästi elliptisellä radalla.",S.mars),
 c("Millainen aine Marsin napajäätiköissä vesijään lisäksi voi jäätyä kausittain pinnalle?", "Hiilidioksidi",["Typpi","Helium","Neon"],"Marsin napakaloteilla esiintyy vesijäätä ja kausittaista hiilidioksidijäätä.",S.mars)
]);
facts("p-n51","v5-knowledge-1 v5-knowledge-4",[
 n("Kuinka monta Maan vuotta Saturnuksen vuosi kestää suunnilleen?",29.4,1.5,"Saturnuksen kiertoaika Auringon ympäri on noin 29,4 vuotta.",S.sat),
 n("Kuinka monta tuntia Saturnuksen pyörähdys akselinsa ympäri kestää likimäärin?",10.7,0.8,"Saturnuksen vuorokausi on noin 10,7 tuntia.",S.sat),
 c("Mikä on Saturnuksen renkaissa esiintyvä pääasiallinen aine?", "Vesijää",["Hiilidioksidijää","Nestemäinen metaani","Puhdas metallinen rauta"],"Renkaat koostuvat pääasiassa lukuisista jäähiukkasista.",S.sat),
 c("Mikä tiedemies käytti vuonna 1610 ensimmäisenä kaukoputkea Saturnuksen poikkeavan muodon havaitsemiseen?", "Galileo Galilei",["Johannes Kepler","Christiaan Huygens","Edmond Halley"],"Galileo havaitsi Saturnuksen sivuilla rakenteita, joita ei vielä tunnistanut renkaiksi.",S.sat),
 c("Miksi Saturnus on selvästi litistynyt navoiltaan?", "Nopean pyörimisen ja kaasumaisen rakenteen vuoksi",["Sen renkaat puristavat kaasukehää","Pintalämpötila on kaikkialla sama","Sen kuu vetää vain etelänapaa"],"Nopea pyöriminen aiheuttaa voimakkaan ekvaattoripullistuman.",S.sat),
 m("Mitkä näistä ovat jättiläisplaneettoja?",["Jupiter","Saturnus","Uranus","Neptunus"],["Mars","Venus","Merkurius","Maa"],"Aurinkokunnan neljä jättiläisplaneettaa ovat Jupiter, Saturnus, Uranus ja Neptunus.",["NASA – Solar System","https://science.nasa.gov/solar-system/"]),
 o("Mikä on kallio- tai jääkappaleen hajoamiseen vuorovesivoimien vaikutuksesta liittyvän rajan nimi?",["Rochen raja","Roche-raja","Roche limit","Roche"],"Rochen rajan sisäpuolella vuorovesivoimat voivat rikkoa heikosti koossa pysyvän kappaleen.",S.sat),
 c("Mikä pääasiallinen alkuaine yhdessä heliumin kanssa muodostaa Saturnuksen ulko-osat?", "Vety",["Hiili","Typpi","Happi"],"Saturnus on kaasujättiläinen, joka koostuu pääasiassa vedystä ja heliumista.",S.sat),
 c("Millä menetelmällä Cassini mittasi muun muassa Saturnuksen kuun Titanin pinnan muotoja pilvien läpi?", "Tutkakuvauksella",["Pelkillä näkyvän valon valokuvilla","Seismometrillä pinnan sisällä","Maan aurinkoteleskoopilla"],"Tutka läpäisee Titanin läpinäkymättömän usvan ja kuvasi pintaa.",S.cass),
 order("Järjestä jättiläisplaneettojen tutkimusluotainten laukaisut.",["Pioneer 10","Voyager 1","Galileo","Juno"],"Laukaisut 1972, 1977, 1989 ja 2011.",["NASA – Solar System Exploration","https://science.nasa.gov/solar-system/"]),
 c("Miksi Saturnuksen renkaiden näkyvä leveys Maasta katsottuna vaihtelee?", "Maan ja Saturnuksen katselukulma muuttuu planeettojen radoilla",["Renkaat kasvavat ja katoavat joka vuosi","Saturnus pyörii Auringon ympäri täsmälleen kerran vuodessa","Maasta katsoen renkaat ovat aina kohtisuorassa"],"Renkaiden taso on kallellaan Saturnuksen ratatasoon nähden ja näkökulma muuttuu.",S.sat),
 n("Montako kertaa Saturnuksen keskisäde on suunnilleen Maan säde?",9.1,0.8,"Saturnuksen keskisäde on noin 58 232 km, Maan noin 6 371 km.",S.sat),
 c("Mikä kuvaa Cassini-luotaimen tehtävän päättämisen tärkeää perustetta?", "Välttää mahdollinen tuleva törmäys biologisesti kiinnostavaan kuuhun",["Lähettää Cassini takaisin Maahan","Siirtää luotain Jupiteriin","Poistaa Saturnuksen renkaista jäähiukkasia"],"Cassini ohjattiin Saturnuksen ilmakehään, jotta se ei voisi saastuttaa mahdollisesti elinkelpoisia kuita.",S.cass)
]);
// Additional visual questions appended below.
window.CHRON06={sources:S,add,get,c,o,n,m,order,old};
})();
