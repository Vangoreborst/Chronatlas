/* Chronatlas 0.7 – original multipart knowledge tasks. */
(()=>{
const {sources:S,get,c,o,n,m,order}=window.CHRON06;
function add07(p,q,group="knowledge"){
 let key=group==="knowledge"?"knowledge05":"visual05",id=p.id+"-v7-"+group+"-"+(p.questions.filter(z=>z.id.startsWith(p.id+"-v7-"+group+"-")).length+1);
 p.questions.push({...q,id});p[key].push(id);return id;
}
function tf(ask,rows,source){
 return {type:"tf07",ask,rows07:rows.map(([t,v,e])=>({text:t,correct:!!v,explain:e})),options:rows.map(x=>x[0]),answer:rows.map(([t,v])=>t+" — "+(v?"Oikein":"Väärin")),explain:"Jokainen väite arvioidaan erikseen.",source};
}
function risk(ask,yes,no,explain,source){return {type:"risk07",ask,options:[...yes,...no],answer:yes,explain,source}}
function matching(ask,pairs,source,explain="Oikeat parit on merkitty tehtävään."){return {type:"match07",ask,pairs07:pairs.map(([left,right])=>({left,right})),options:pairs.map(x=>x[1]),answer:pairs.map(x=>x.join(" — ")),explain,source}}
function bank(id,...qs){const p=get(id);qs.forEach(q=>add07(p,q))}
const math=["MacTutor – History of mathematics","https://mathshistory.st-andrews.ac.uk/"],greek=["Britannica – Ancient Greek civilization","https://www.britannica.com/place/ancient-Greece"],fin=["Kansallisbiografia","https://kansallisbiografia.fi/"],jp=["Japan Guide – Japanese history","https://www.japan-guide.com/e/e2126.html"],bio=["OpenStax – Biology 2e","https://openstax.org/details/books/biology-2e"],geo=["USGS – This Dynamic Earth","https://pubs.usgs.gov/gip/dynamic/"],astro=["NASA – Solar System","https://science.nasa.gov/solar-system/"];
bank("p-7f2",
 tf("Arvioi antiikin luonnonfilosofiaa ja geometriaa koskevat väitteet.",[
 ["Arkhimedes tutki kappaleisiin nesteessä kohdistuvaa nostetta.",1,"Arkhimedeen laki yhdistää nosteen syrjäytettyyn nesteeseen."],
 ["Ympyrän kehän ja halkaisijan suhde riippuu ympyrän koosta.",0,"Suhde on vakio π."],
 ["Aristarkhos esitti Auringon olevan planeettajärjestelmän keskus.",1,"Samoksen Aristarkhoksen heliosentrinen ajatus tunnetaan antiikista."],
 ["Pythagoraan lause pätee minkä tahansa kolmion sivuille sellaisenaan.",0,"Se pätee suorakulmaisiin kolmioihin."]],math),
 risk("Poimi henkilöt, jotka elivät ennen ajanlaskun alkua.",["Hipparkhos","Anaksimandros","Diogenes Sinopelainen"],["Ptolemaios (astronomi)","Johannes Filoponos","Boëthius"],"Hipparkhos, Anaksimandros ja Diogenes elivät eaa.; Ptolemaios, Filoponos ja Boëthius jaa.",math),
 matching("Yhdistä antiikin käsite tai henkilö siihen liittyvään alaan.",[["Herodotos","Historiankirjoitus"],["Hippokrates","Lääketiede"],["Sofokles","Tragedia"],["Dēmokritos","Atomismi"]],greek));
bank("p-81c",
 tf("Arvioi Japanin Edo-kauden kulttuuria.",[
 ["Tokugawa-hallinnon poliittinen keskus oli Edo.",1,"Edo on nykyinen Tokio."],
 ["Keisarin hovi sijaitsi koko Edo-kauden Osakassa.",0,"Keisarin hovi sijaitsi Kiotossa."],
 ["Suuret kauppiaat saattoivat vaurastua alhaisesta muodollisesta asemastaan huolimatta.",1,"Kaupunkien kaupallinen talous kasvoi."],
 ["Silkkipainanta keksittiin Edo-kaudella Japanissa.",0,"Silkkipainannan juuret ovat vanhemmassa Aasiassa."]],S.japan),
 risk("Mitkä perinteiset japanilaiset kulttuurimuodot olivat olemassa jo Edo-kaudella?",["Nō-teatteri","Bunraku-nukketeatteri","Tee-seremonia","Sumopaini"],["Karaoke","Manga-animaation televisiosarja"],"Nō, bunraku, tee-seremonia ja sumo tunnettiin jo ennen nykyajan populaarikulttuuria.",S.jpArt),
 matching("Yhdistä Japanin kulttuurin termi oikeaan merkitykseen.",[["Tatami","Lattiamatto"],["Tanka","Viisirivinen runomuoto"],["Kamishimo","Muodollinen samuraiasu"],["Shamisen","Kolmikielinen soitin"]],S.jpArt));
bank("p-39a",
 tf("Arvioi Suomen 1800-luvun yhteiskuntaa.",[
 ["Turun suuri palo tapahtui vuonna 1827.",1,"Palo muutti Turun kaupunkikuvaa ratkaisevasti."],
 ["Suomen ensimmäinen oma postimerkki julkaistiin ennen 1860-lukua.",1,"Ensimmäiset suomalaiset postimerkit ilmestyivät vuonna 1856."],
 ["Yleinen ja yhtäläinen äänioikeus toteutui vuonna 1863.",0,"Eduskuntauudistus toteutettiin 1906."],
 ["Helsingin yliopisto siirrettiin Turusta Helsinkiin palon jälkeen.",1,"Yliopisto aloitti Helsingissä 1828."]],S.fin),
 risk("Ketkä vaikuttivat Suomen kulttuurielämässä jo 1800-luvun alkupuolella?",["Johan Ludvig Runeberg","Elias Lönnrot","Fredrika Runeberg","Zacharias Topelius"],["Eino Leino","Akseli Gallen-Kallela"],"Neljä ensin mainittua syntyivät vuosina 1804–1818. Leino ja Gallen-Kallela syntyivät vasta 1800-luvun jälkipuoliskolla.",fin),
 matching("Yhdistä 1800-luvun suomalainen vaikuttaja hänen alaansa.",[["Robert Wilhelm Ekman","Maalaustaide"],["Carl Ludvig Engel","Arkkitehtuuri"],["Fredrik Pacius","Säveltaide"],["Minna Canth","Näytelmäkirjallisuus"]],fin));
bank("p-e02",
 tf("Arvioi Apollo-aikakauden avaruustekniikkaa.",[
 ["Kuussa laskuvarjo ei toimi tavalliseen tapaan, koska kaasukehä on äärimmäisen harva.",1,"Laskeutumiseen tarvittiin rakettimoottori."],
 ["Avaruusaluksen painottomuus kiertoradalla tarkoittaa, ettei painovoima vaikuta siihen.",0,"Kiertoradalla alus ja miehistö ovat jatkuvassa vapaassa pudotuksessa."],
 ["Kuusta lähteminen vaati vähemmän nopeuden muutosta kuin Maasta lähteminen.",1,"Kuun pienempi massa ja kaasukehän puute vaikuttavat."],
 ["Apollo-aluksen tietokone käytti nykyaikaista puolijohdepohjaista SSD-muistia.",0,"Sillä oli muun muassa magneettisydänmuistia."]],S.apollo),
 risk("Ketkä Apollo-ohjelman astronauteista kävelivät Kuussa?",["Alan Bean","Pete Conrad","Edgar Mitchell","John Young"],["Gus Grissom","John Glenn"],"Bean, Conrad, Mitchell ja Young kävelivät Kuussa. Grissom ja Glenn eivät.",S.explore),
 matching("Yhdistä avaruustutkimuksen termi tarkoittamaansa ilmiöön.",[["Apoapsis","Kaukaisin ratapiste"],["Periapsis","Lähin ratapiste"],["Albedo","Heijastuskyky"],["Regoliitti","Irrallinen pintakerros"]],S.moon));
bank("p-4bb",
 tf("Arvioi napaseutujen luonnonoloista esitetyt väitteet.",[
 ["Mannerjää virtaa hitaasti myös hyvin kylmissä oloissa.",1,"Jää muovautuu oman massansa vaikutuksesta."],
 ["Etelämantereen sisämaan kesät ovat yleensä lämpimämpiä kuin rannikolla.",0,"Sisämaa on keskimäärin selvästi kylmempi."],
 ["Etelänavalla tapahtuu vuoden mittainen päivän ja yön kierto.",1,"Auringon näkyvyys muuttuu vuodenaikojen mukaan."],
 ["Jäätiköiden suuri massa painaa maankuorta alaspäin.",1,"Ilmiötä kutsutaan glasioisostasiaksi."]],S.ant),
 risk("Mitkä tutkimusmatkailijat yhdistetään Antarktiksen tutkimusretkiin?",["Douglas Mawson","Carsten Borchgrevink","Erich von Drygalski"],["Fridtjof Nansen (Framin alkuperäinen arktinen retki)","Vitus Bering","Henry Hudson"],"Mawson, Borchgrevink ja Drygalski johtivat eteläisen napaseudun tutkimusta.",S.ant),
 matching("Yhdistä eteläisen napaseudun maantieteellinen nimi kohteeseen.",[["Vinson","Vuoriston korkein huippu Antarktiksella"],["Weddell","Meri"],["McMurdo","Tutkimusasema"],["Deception","Tuliperäinen saari"]],S.ant));
bank("p-9d8",
 tf("Arvioi syvänmeren tutkimusväitteet.",[
 ["Syvälle ulottuvat kylmät merivirrat kuljettavat happea.",1,"Kylmät ja tiheät vesimassat voivat upota syvyyksiin."],
 ["Syvänmeren eliöiden valo on aina peräisin auringonvalosta.",0,"Osa eliöistä tuottaa valoa itse."],
 ["Hydrotermisten lähteiden neste voi olla selvästi yli 100 °C.",1,"Suuri paine nostaa veden kiehumispistettä."],
 ["Merten suurin syvyys sijaitsee Atlantin keskiselänteellä.",0,"Syvin tunnettu kohta on Tyynellämerellä."]],S.ocean),
 risk("Mitkä ilmiöt voivat muovata merenpohjaa geologisesti?",["Turbidittivirta","Sedimentaatio","Merenalainen vulkanismi","Mannerlaattojen erkaneminen"],["Coriolis-ilmiö yksinään","Auringonpimennys"],"Sedimenttivirrat, kerrostuminen, vulkanismi ja laattatektoniikka muokkaavat merenpohjaa.",geo),
 matching("Yhdistä meren geologinen muodostuma kuvaukseen.",[["Guyot","Tasahuippuinen vedenalainen vuori"],["Atolli","Rengasmainen koralliriutta"],["Abysaalitasanko","Laaja syvämeren tasainen alue"],["Mannerjalusta","Mantereen matala vedenalainen reunus"]],S.ocean));
bank("p-2c6",
 tf("Arvioi Kuun pinnan kehitystä koskevat väitteet.",[
 ["Törmäyskraattereita syntyy edelleen.",1,"Pienetkin meteoroidit voivat jättää uusia jälkiä."],
 ["Kuun tummat meret ovat nykyisiä nestemäisen veden altaita.",0,"Meret ovat pääosin muinaisia basalttitasankoja."],
 ["Kuun pinnalla voi tapahtua lämpötilan vaihtelusta aiheutuvaa rapautumista.",1,"Lämpölaajeneminen ja supistuminen rasittavat kiveä."],
 ["Maan kaltaista tuulieroosiota esiintyy Kuussa runsaasti.",0,"Kuun kaasuympäristö on liian harva tavanomaiselle tuulelle."]],S.moon),
 risk("Mitkä maat ovat tehneet onnistuneen pehmeän laskeutumisen Kuuhun viimeistään vuonna 2024?",["Neuvostoliitto","Yhdysvallat","Kiina","Intia","Japani"],["Brasilia","Kanada"],"Neuvostoliitto, Yhdysvallat, Kiina, Intia ja Japani onnistuivat viimeistään 2024.",S.explore),
 matching("Yhdistä Kuun tutkimuksen käsite tai kohde kuvaukseen.",[["Lunar Prospector","Kiertoradalta tehty alkuainekartoitus"],["SMART-1","ESA:n ionimoottorilento"],["LCROSS","Törmäys napaseudun kraatteriin"],["Surveyor","Miehittämätön pintalaskeutuja"]],S.explore));
bank("p-6ae",
 tf("Arvioi Mesopotamian varhaista yhteiskuntaa.",[
 ["Peltojen kastelujärjestelmillä oli suuri merkitys maanviljelylle.",1,"Jokivesi mahdollisti tehokkaan kastelun."],
 ["Säilyneet varhaiset talousasiakirjat kirjoitettiin pääosin aakkoskirjaimin papyrukselle.",0,"Varhaiset talousasiakirjat ovat suurelta osin savitauluille kirjoitettuja." ],
 ["Mesopotamian kaupunkeihin liittyi hallinnollisia arkistoja.",1,"Säilyneissä asiakirjoissa on paljon taloushallinnon tietoa."],
 ["Palatsien ja temppelien rakentamisessa suosittiin kaikkialla graniittia paikallisen saven sijasta.",0,"Savi ja savitiili olivat keskeisiä materiaaleja."]],S.meso),
 risk("Mitkä kuuluvat muinaisen Mesopotamian kirjoitettuihin kieliin?",["Sumeri","Akkadi","Aramea"],["Muinaisnorja","Klassinen nahuatl","Ketšua"],"Sumeria, akkadia ja arameaa käytettiin Mesopotamiassa eri aikoina.",S.meso),
 matching("Yhdistä Mesopotamian jumaluus perinteiseen tehtäväänsä.",[["Šamaš","Aurinko ja oikeus"],["Sîn","Kuu"],["Ištar","Rakkaus ja sota"],["Nabu","Kirjoitus ja oppineisuus"]],S.meso));
bank("p-55d",
 tf("Arvioi evoluutiota koskevat väitteet.",[
 ["Yksilön elämän aikana tapahtuva sopeutuminen ja populaation evoluutio eivät tarkoita samaa asiaa.",1,"Evoluutio tarkoittaa periytyvien ominaisuuksien yleisyyden muuttumista sukupolvissa."],
 ["Luonnonvalinta vaatii, että kaikki mutaatiot ovat hyödyllisiä.",0,"Mutaatiot voivat olla haitallisia, neutraaleja tai hyödyllisiä."],
 ["Samanlaiset ympäristöpaineet voivat johtaa samantapaisiin rakenteisiin eri sukulinjoissa.",1,"Konvergentti evoluutio voi tuottaa samankaltaisia sopeumia."],
 ["Lajit ovat maailmanlaajuisesti samanlaisia riippumatta saarten historiasta.",0,"Saarten eristyneisyys ja historia vaikuttavat lajistoon."]],bio),
 risk("Mitkä eliöryhmät ovat Galápagoksen saariston alkuperäiseen luonnonvaraiseen eläimistöön kuuluvia ryhmiä?",["Meri-iguaanit","Merileijonat","Merikilpikonnat","Laavaliskot"],["Kengurut","Karhut"],"Saarilla ja niitä ympäröivässä meressä esiintyy muun muassa näitä matelijoita ja merinisäkkäitä.",S.gal),
 matching("Yhdistä evoluutiobiologian käsite esimerkkiin.",[["Homologia","Yhteiseltä kantamuodolta periytyvä rakenne"],["Analoginen rakenne","Samankaltainen tehtävä eri alkuperästä"],["Suuntaava valinta","Ominaisuuden jakauma siirtyy"],["Sukusiitos","Sukulaisten lisääntyminen keskenään"]],bio));
bank("p-r73",
 tf("Arvioi muinaisen Lähi-idän kaupunkikulttuuria.",[
 ["Aavikkokaupungissa vesi voi kerääntyä vaarallisesti äkkitulvissa.",1,"Ajoittainen voimakas sade voi synnyttää tulvavirtoja."],
 ["Kaikki Petran rakennukset olivat pelkästään irrallisista kivistä muurattuja.",0,"Monia monumentteja hakattiin kallioon."],
 ["Kauppareitit välittivät tuotteiden lisäksi kulttuurisia vaikutteita.",1,"Kauppayhteydet yhdistivät eri alueita."],
 ["Roomalaiset eivät hallinneet mitään itäisen Välimeren alueita 100-luvulla jaa.",0,"Rooman valtakunta ulottui laajasti itäiselle Välimerelle."]],S.pet),
 risk("Mitkä alla olevista muinaisista kaupungeista ovat nykyisen Jordanian alueella?",["Jerash","Amman (Philadelphia)","Umm Qais (Gadara)"],["Palmyra","Baalbek","Bosra"],"Jerash, Amman ja Umm Qais ovat Jordaniassa; Palmyra ja Bosra Syyriassa ja Baalbek Libanonissa.",S.petMet),
 matching("Yhdistä antiikin rakennustaiteen käsite kuvaukseen.",[["Korinttilainen kapiteeli","Akantinlehtikoriste"],["Portiikki","Pylväiden kannattama katettu tila"],["Nekropoli","Hautausalue"],["Akvedukti","Veden johtamiseen rakennettu rakenne"]],greek));
bank("p-s93",
 tf("Arvioi tuliperäisten saarien ja ekosysteemien kehitystä.",[
 ["Jäkälän muodostavat sieni ja yhteyttävä kumppani.",1,"Kumppani voi olla levä tai syanobakteeri."],
 ["Kaikki tuliperäiset saaret syntyvät alityöntövyöhykkeissä.",0,"Saaret voivat syntyä esimerkiksi kuumien pisteiden tai leviämisselänteiden vulkanismissa."],
 ["Aallot voivat kuljettaa kasvien leviäimiä merivirtojen mukana.",1,"Osa leviämistä tapahtuu meriteitse."],
 ["Tulivuoren tuhkakerroksissa ei ole lainkaan mineraalihiukkasia.",0,"Tuhka koostuu pienistä kivi-, mineraali- ja lasihiukkasista."]],S.sur),
 risk("Mitkä ovat geologisesti vulkaanisia saaria tai vulkaanisia saaristoja?",["Azorit","Kanariansaaret","Havaijisaaret","Réunion"],["Gotlanti","Martha’s Vineyard"],"Azorit, Kanariansaaret, Havaiji ja Réunion ovat vulkaanisia saaristoja tai saaria.",S.volc),
 matching("Yhdistä vulkanologinen termi kuvaukseen.",[["Tephra","Purkauksessa ilmaan sinkoutuva aines"],["Kaldera","Laaja romahtamalla muodostunut painanne"],["Dyykki","Juoni, joka leikkaa ympäröiviä kerroksia"],["Lahar","Vulkaanisen aineksen mutavirta"]],S.volc));
bank("p-v85",
 tf("Arvioi Marsin pinnasta ja tutkimuksesta esitetyt väitteet.",[
 ["Marsissa syntyy koko planeetan kattavia pölymyrskyjä.",1,"Pölymyrskyt voivat levitä laajoiksi."],
 ["Marsin ilmakehän paine on Maan merenpinnan painetta suurempi.",0,"Marsin pintapaine on paljon alhaisempi."],
 ["Marsin pinnalla on havaittu muinaisiin jokiuomiin sopivia muotoja.",1,"Geologia kertoo aiemmasta nestemäisestä vedestä."],
 ["Auringonvalo on Marsin etäisyydellä keskimäärin voimakkaampaa kuin Maassa.",0,"Mars on kauempana Auringosta."]],S.mars),
 risk("Mitkä Marsin pinnalle lähetetyistä laitteista välittivät tutkimustietoa pinnalta?",["Phoenix","InSight","Zhurong","Sojourner"],["Beagle 2","Huygens"],"Phoenix, InSight, Zhurong ja Sojourner toimivat Marsin pinnalla. Huygens laskeutui Titanille; Beagle 2:een ei saatu yhteyttä.",S.mars),
 matching("Yhdistä Marsin tutkimuslaite sen keskeiseen tekniikkaan tai tarkoitukseen.",[["MOXIE","Hapen valmistus kaasukehästä"],["SEIS","Seismiset mittaukset"],["ChemCam","Laserpohjainen koostumusanalyysi"],["MARSIS","Pitkän aallonpituuden maatutka"]],["NASA – Mars exploration","https://science.nasa.gov/mars/exploration/"]));
bank("p-n51",
 tf("Arvioi Saturnuksen ja sen ympäristön ominaisuuksia.",[
 ["Saturnuksen tiheys on keskimäärin veden tiheyttä pienempi.",1,"Planeetan keskimääräinen tiheys on noin 0,69 g/cm³."],
 ["Saturnuksen renkaat muodostavat yhden kiinteän, yhtenäisen levyn.",0,"Ne koostuvat lukemattomista kappaleista."],
 ["Titanin kaasukehässä on runsaasti typpeä.",1,"Typpi hallitsee Titanin kaasukehää."],
 ["Saturnuksen ympäristössä ei tapahdu vuorovesivaikutuksia.",0,"Kuiden ja planeetan gravitaatio aiheuttaa vuorovesi-ilmiöitä."]],S.sat||astro),
 risk("Mitkä ovat Saturnuksen renkaiden tunnettuja aukkoja tai jaotteluja?",["Cassinin jako","Encken aukko","Keelerin aukko"],["Kirkwoodin aukot","Kuiperin vyöhyke","Herschelin kraatteri"],"Cassinin jako sekä Encken ja Keelerin aukot näkyvät rengasjärjestelmässä. Kirkwoodin aukot kuuluvat asteroidivyöhykkeeseen.",["NASA – Rounding the Rings","https://science.nasa.gov/resource/rounding-the-rings-3/"]),
 matching("Yhdistä aurinkokunnan kohde sille ominaiseen rakenteeseen.",[["Enceladus","Etelänavan jää- ja höyrypurkaukset"],["Iapetus","Voimakas kirkkausero pallonpuoliskojen välillä"],["Titan","Pinnan hiilivetyjärvet"],["Mimas","Suuri Herschel-kraatteri"]],astro));
window.CHRON07={add07,tf,risk,matching};
})();
