/* Each pack is independent. Add stable IDs and append packs to extend the campaign. */
(function(){
const src={
 rail:["Suomen Rautatiemuseo","https://rautatiemuseo.fi/rtm-story/seuraavana-hameenlinna/"],
 rail2:["Suomen Rautatiemuseo","https://rautatiemuseo.fi/rtm-story/1-524-millimetria/"],
 mark:["Suomen Pankki","https://www.suomenpankki.fi/fi/suomen-pankki/taide-ja-historia/markka/"],
 alex:["American Physical Society","https://www.aps.org/apsnews/2006/06/eratosthenes-measures-earth"],
 geo:["NOAA: geodesian historia","https://oceanservice.noaa.gov/education/tutorial_geodesy/geo02_hist.html"],
 phare:["Bibliotheca Alexandrina","https://www.bibalex.org/en/Project/Details?DocumentID=1301&Keywords="],
 underwater:["Ranskan kulttuuriministeriö","https://archeologie.culture.gouv.fr/archeo-sous-marine/en/alexandria-egypt"],
 japan:["Princeton University Art Museum","https://static.artmuseum.princeton.edu/asian-art/japan/timeline"],
 edo:["Japan National Tourism Organization","https://www.japan.travel/en/responsible-travel-guide/features/overview-japanese-history/"],
 apollo:["NASA","https://www.nasa.gov/history/apollo-11-mission-overview/"],
 moon:["NASA Science","https://science.nasa.gov/moon/moon-phases/"],
 landing:["NASA","https://www.nasa.gov/image-article/explorers-on-the-moon-apollo-11-landing/"],
 pole:["British Antarctic Survey","https://www.bas.ac.uk/news/south-pole-conquered-100-years-ago-today/"],
 arctic:["Royal Museums Greenwich","https://www.rmg.co.uk/stories/maritime-history/race-south-pole-scott-amundsen"],
 station:["National Science Foundation","https://www.nsf.gov/od/opp/amundson-scott-south-pole-station?WT.mc_id=USNSF_51"],
 deep:["NOAA Ocean Exploration","https://oceanexplorer.noaa.gov/history/quotes-soundings/"],
 pressure:["NOAA Ocean Service","https://oceanservice.noaa.gov/facts/pressure.html"],
 depth:["NOAA","https://www.noaa.gov/jetstream/ll-engagement"]
};
const q=(type,ask,answer,options,explain,source,extra={})=>({type,ask,answer,options,explain,source:src[source],...extra});
const mc=(ask,a,wrong,e,s,extra)=>q("choice",ask,a,[a,...wrong],e,s,extra);
const open=(ask,a,e,s,extra)=>q("open",ask,a,null,e,s,extra);
const num=(ask,a,t,e,s)=>q("number",ask,a,null,e,s,{tolerance:t});
const multi=(ask,a,wrong,e,s)=>q("multi",ask,a,[...a,...wrong],e,s);
const order=(ask,a,e,s)=>q("order",ask,a,a,e,s);
const photo=(ask,a,wrong,e,s,image,credit,link)=>mc(ask,a,wrong,e,s,{image,credit,imageSource:link});
const codes=[
{id:"p-7f2",title:"Aleksandria",subtitle:"noin 240 eaa.",region:"Egypti",era:"Antiikki",year:-240,range:[-270,-210],aliases:["aleksandria","alexandria","aleksandrian kaupunki"],coords:[31.2,29.9],theme:"sand",icon:"🏺",item:"Geodesian astrolabi",topic:["Historia","Matematiikka","Maantiede"],clues:["Kaupunki sijaitsee vilkkaalla merenrannalla, jossa yhdistyvät kaksi vanhaa kulttuuria.","Satamaa vartioi kuuluisa korkea majakka, joka kuuluu antiikin seitsemään ihmeeseen.","Oppinut Eratosthenes arvioi maapallon kokoa; kaupungin hallitsija kuuluu Ptolemaiosten sukuun.","Kaupunki on nimetty Aleksanteri Suuren mukaan. Elämme noin vuotta 240 eaa."],story:"Kaupungin kirjasto kokoaa aikakauden tietoa. Tieteilijä tutkii auringon varjoja ja maapallon kokoa. Palauta geometrian ja antiikin historian arkistot.",article:"Eratosthenes päätteli maapallon ympärysmitan verraten auringon kulmaa Aleksandriassa ja Syenessä. Pharos-majakka oli yksi antiikin seitsemästä ihmeestä.",articleSource:src.geo,questions:[
open("Kuka tunnetaan tässä kaupungissa tehdystä maapallon koon arviosta?",["Eratosthenes","Eratosthenes kyrenelainen"],"Eratosthenes yhdisti geometriset laskelmat auringon varjoista tehtyihin havaintoihin.","alex"),
mc("Minkä maan alueella kaupunki sijaitsee nykyään?","Egypti",["Kreikka","Libya","Italia"],"Aleksandria on Egyptin Välimeren rannikolla.","underwater"),
mc("Mitä Pharos oli?","Majakka",["Teatteri","Pyramidi","Temppeli"],"Pharos oli Aleksandrian sataman kuuluisa majakka.","phare"),
num("Kuinka monta astetta täydessä ympyrässä on?",360,0,"Täysi kierros on 360 astetta. Tätä voi käyttää maapallon ympärysmitan arviointiin.","geo"),
mc("Mitä ilmiötä Eratosthenes tarkasteli kahden paikan välillä?","Auringon varjoja",["Kuun väriä","Vuorovesiä","Maanjäristyksiä"],"Auringon korkeus näkyi pystysuoran esineen varjon kulmassa.","geo"),
num("Jos 7,2° vastaa 800 km:n matkaa, mikä on koko ympärysmitta kilometreinä?",40000,500,"360/7,2 = 50; 50 × 800 km = 40 000 km.","geo"),
mc("Kuka hallitsija antoi Eratostheneelle kirjaston johtajan tehtävän?","Ptolemaios III",["Julius Caesar","Augustus","Ramses II"],"Ptolemaios III nimitti hänet kirjaston johtoon noin 240 eaa.","alex"),
open("Mikä meri on kaupungin pohjoispuolella?",["Välimeri","Valimeri","Mediterranean"],"Aleksandria sijaitsee Välimeren etelärannikolla.","underwater"),
multi("Mitä tiedonaloja Eratosthenes harjoitti?",["Matematiikka","Maantiede","Tähtitiede"],["Sähkötekniikka","Tietokoneohjelmointi"],"Hän työskenteli mm. matematiikan, tähtitieteen ja maantieteen parissa.","alex"),
mc("Mitä Syene tunnetaan nykyään nimellä?","Assuan",["Luxor","Kairo","Suez"],"Antiikin Syene vastaa nykyisen Assuanin seutua.","geo"),
num("Jos ympyrä jaetaan 50 yhtä suureen sektoriin, montako astetta on yhdessä?",7.2,0.1,"360° jaettuna 50:llä on 7,2°.","geo"),
mc("Mikä tutkimusmenetelmä on Eratostheneen seula?","Alkulukujen etsiminen",["Kullan rikastaminen","Ilmansuunnan mittaus","Sateen ennustaminen"],"Seula poistaa järjestelmällisesti lukujen monikerrat ja jättää alkuluvut.","alex"),
mc("Miksi kahden paikan auringonkulmaero auttoi maapallon koon laskennassa?","Se kuvaa osuutta täydestä kierroksesta",["Aurinko kiertää maata tunnissa","Maa on litteä","Varjo näyttää pituuspiirin suoraan"],"Kulmaero suhteutetaan 360 asteeseen ja paikkojen etäisyyteen.","geo"),
order("Järjestä tapahtumat vanhimmasta uusimpaan.",["Pharos-majakan rakentaminen","Eratostheneen nimitys kirjastoon","Majakan raunioiden vedenalaiset tutkimukset"],"Majakka rakennettiin 200-luvulla eaa., Eratosthenes työskenteli kirjastossa myöhemmin samalla vuosisadalla ja tutkimussukelluksia tehtiin 1900-luvulla.","phare")
]},
{id:"p-81c",title:"Kioto",subtitle:"1700-luku",region:"Japani",era:"Edo-kausi",year:1750,range:[1700,1799],aliases:["kioto","kyoto","kyouto"],coords:[35.01,135.77],theme:"rose",icon:"🌸",item:"Sateenkaariviuhka",topic:["Historia","Kulttuuri","Maantiede"],clues:["Temppelit, käsityöläiset ja vuoristojen ympäröimä kaupunki.","Keisarillinen hovi asuu täällä, mutta sotilashallinnon keskus on toisessa kaupungissa.","Ollaan saarivaltiossa Tokugawa-suvun hallitsemalla Edo-kaudella.","Kaupunki on Kioto ja aikakausi 1700-luku. Anna vuosi väliltä 1700–1799."],story:"Keisarillisen pääkaupungin käsityöläisten ja tutkijoiden tiedot ovat hajonneet. Tutki kulttuuria ja saarivaltion maantiedettä.",article:"Edo-kausi (1603–1868) oli Tokugawa-suvun hallinnon aikaa. Kioto säilyi keisarillisena pääkaupunkina, vaikka shōgunin hallinto sijaitsi Edossa.",articleSource:src.japan,questions:[
open("Mikä on kaupungin nimi?",["Kioto","Kyoto"],"Kioto oli keisarillinen pääkaupunki Edo-kauden loppuun asti.","japan"),
mc("Mikä on Edon nykyinen nimi?","Tokio",["Kioto","Osaka","Nara"],"Edo on nykyinen Tokio.","japan"),
mc("Mikä suku johti Japanin sotilashallintoa Edo-kaudella?","Tokugawa",["Ptolemaios","Habsburg","Medici"],"Tokugawa-suvun shōgunit johtivat Japania pitkän Edo-kauden.","japan"),
num("Minä vuonna Edo-kauden katsotaan tavallisesti alkaneen?",1603,0,"Tokugawa Ieyasu nimitettiin shōguniksi vuonna 1603.","edo"),
num("Minä vuonna Edo-kausi päättyi yleisen ajoituksen mukaan?",1868,1,"Edo-kauden päätös liittyy Meiji-restauraatioon; rajaus vaihtelee 1867–1868.","japan"),
mc("Mitä shōgun tarkoitti tässä yhteydessä?","Sotilashallinnon johtajaa",["Keisarin kirjuria","Temppelin porttia","Sataman veroa"],"Shōgun oli sotilaallinen johtaja, jolla oli käytännössä suuri poliittinen valta.","edo"),
mc("Mikä kaupunki oli shōgunin hallinnon keskus?","Edo",["Nagasaki","Kioto","Sapporo"],"Shōgunaatin keskus oli Edo.","japan"),
multi("Mitkä kaksi kaupunkia olivat Edo-kauden keskeisiä hallinnon ja hovin keskuksia?",["Kioto","Edo"],["Helsinki","Aleksandria"],"Kiotossa oli keisarillinen hovi, Edossa sotilashallinto.","japan"),
mc("Mikä kuvaa sankin kōtai -järjestelmää?","Ruhtinaiden vuorottainen asuminen Edossa",["Pakollinen merimatka Kiinaan","Vuosittainen keisarinvaali","Kullan vaihtokielto"],"Daimyō-ruhtinaat viettivät vuorotellen aikaa alueillaan ja Edossa.","edo"),
photo("Mikä kaupunki näkyy aidossa 1870-luvun valokuvassa? (Kuva on myöhemmältä ajalta.)","Kioto",["Tokio","Helsinki","Kairo"],"Kuva on otettu Kiyomizu-deran läheltä 1870-luvulla. Se ei ole 1700-luvulta.","japan","assets/archive-b.jpg","Benjamin Smith Lyman / Smithsonian, 1870-luku, public domain","https://commons.wikimedia.org/wiki/File:Kyoto_View_from_Kiyomizudera_1870s.jpg"),
order("Järjestä aikakaudet/tapahtumat vanhimmasta uusimpaan.",["Edo-kauden alku","1700-luvun alku","Edo-kauden loppu"],"1603 → 1700 → 1868.","japan"),
mc("Mihin maahan Kioto kuuluu?","Japani",["Kiina","Etelä-Korea","Thaimaa"],"Kioto sijaitsee Japanissa.","japan",{type:"choice"}),
mc("Mikä kuvaa Japanin ulkomaankauppaa Edo-kaudella?","Vahvasti rajoitettu mutta ei täysin suljettu",["Täysin vapaa kaikkien kanssa","Kauppa vain Rooman kanssa","Kaikki yhteydet kielletty ilman poikkeuksia"],"Ulkomaista vaikutusta rajoitettiin; yhteyksiä säilyi mm. hollantilaisiin ja kiinalaisiin.","edo"),
open("Mikä on sotilasjohtajien kauden yleinen nimi?",["Edo","Edo-kausi","Tokugawa","Tokugawakausi"],"Edo- ja Tokugawa-kausi ovat saman historiallisen ajanjakson yleisnimityksiä.","japan")
]},
{id:"p-39a",title:"Helsinki – Hämeenlinna",subtitle:"1862",region:"Suomi",era:"Suuriruhtinaskunta",year:1862,range:[1862,1862],aliases:["helsinki","hämeenlinna","hameenlinna","helsinki hämeenlinna","suomi","finland"],coords:[60.17,24.94],theme:"ice",icon:"🚂",item:"Rautainen kompassi",topic:["Historia","Teknologia","Maantiede"],clues:["Pohjoisessa maassa uusi tekniikka lyhentää matkoja huomattavasti.","Maalla on oma rahayksikkö, mutta se kuuluu edelleen suurempaan keisarikuntaan.","Ensimmäinen rautatie yhdistää pääkaupungin ja linnastaan tunnetun sisämaan kaupungin.","Suomen ensimmäinen rata Helsingistä Hämeenlinnaan avataan vuonna 1862."],story:"Höyryveturit käynnistävät uuden aikakauden. Arkistoi Suomen suuriruhtinaskunnan rautatiehistoriaa ja rahataloutta.",article:"Helsingin ja Hämeenlinnan rautatie avattiin yleisölle vuonna 1862. Suomi oli autonominen suuriruhtinaskunta Venäjän keisarikunnassa ja markka otettiin käyttöön vuonna 1860.",articleSource:src.rail,questions:[
open("Mihin kaupunkiin Helsingistä rakennettiin Suomen ensimmäinen rautatie?",["Hämeenlinna","Hameenlinna"],"Suomen ensimmäinen rautatie yhdisti Helsingin ja Hämeenlinnan.","rail"),
num("Minä vuonna ensimmäinen rautatie avattiin yleisölle?",1862,0,"Säännöllinen liikenne alkoi maaliskuussa 1862.","rail"),
num("Minä vuonna markka otettiin käyttöön?",1860,0,"Suomen rahayksikkö oli markka vuodesta 1860 euron käyttöönottoon.","mark"),
open("Mikä oli Suomen rahayksikkö vuonna 1862?",["markka","suomen markka","mk"],"Markka oli Suomen uusi rahayksikkö vuodesta 1860.","mark"),
mc("Mihin valtakuntaan Suomi kuului vuonna 1862?","Venäjän keisarikunta",["Ruotsin kuningaskunta","Saksan keisarikunta","Itsenäinen Suomi"],"Autonomian kausi Venäjän yhteydessä kesti 1809–1917.","mark"),
num("Minä vuonna Suomen autonomian aika alkoi?",1809,0,"Vuonna 1809 Suomi siirtyi Ruotsin yhteydestä Venäjän keisarikuntaan.","mark"),
num("Kuinka monta millimetriä Suomen alkuperäinen raideleveys oli?",1524,2,"Venäjän viiden jalan eli 1 524 mm raideleveys otettiin käyttöön myös Suomen radalla.","rail2"),
mc("Mihin suuntaan rataverkko laajeni vuonna 1870 Riihimäeltä?","Pietariin",["Tukholmaan","Ouluun","Joensuuhun"],"Riihimäen ja Pietarin suuntainen yhteys avattiin vuonna 1870.","rail2"),
mc("Kauanko ensimmäinen matka Helsingistä Hämeenlinnaan kesti suunnilleen?","Lähes viisi tuntia",["Vartin","Puoli tuntia","Kaksi vuorokautta"],"Matkan kesto oli alkuvuosina liki viisi tuntia.","rail"),
mc("Mikä liikenneväline oli radan merkittävin uutuus?","Juna",["Lentokone","Sähköbussi","Metro"],"Rautatie toi höyryveturien vetämät junat Suomen matkustajaliikenteeseen.","rail"),
order("Järjestä tapahtumat aikajärjestykseen.",["Autonomian alku","Markka käyttöön","Ensimmäinen rautatie","Suomen itsenäistyminen"],"1809 → 1860 → 1862 → 1917.","mark"),
multi("Mitkä asiat olivat totta vuonna 1862?",["Suomi oli autonominen","Markka oli käytössä","Helsingin ja Hämeenlinnan rata avattiin"],["Suomi kuului EU:hun","Euro oli rahayksikkö"],"Autonomia ja markka kuuluivat ajan Suomeen, ja rautatie avattiin vuonna 1862.","rail"),
num("Minä vuonna autonomian aika päättyi?",1917,0,"Suomen itsenäistyminen vuonna 1917 päätti autonomian kauden.","mark"),
mc("Mikä oli rautatiemuseon mukaan alkuperäinen liikennöintirytmi?","Juna kulki vuoropäivinä kumpaankin suuntaan",["Junia kulki viiden minuutin välein","Liikenne oli ympärivuorokautista","Junia kulki vain kerran vuodessa"],"Alussa junat kulkivat vuoropäivin Helsingistä ja Hämeenlinnasta.","rail")
]},
{id:"p-e02",title:"Rauhallisuuden meri",subtitle:"1969",region:"Kuu",era:"Apollo-ohjelma",year:1969,range:[1969,1969],aliases:["kuu","kuussa","moon","rauhallisuuden meri","mare tranquillitatis","rauhallisuudenmerellä"],theme:"moon",icon:"🌕",item:"Kuukristalli",topic:["Avaruus","Fysiikka","Historia"],clues:["Hiljainen, pölyinen maisema: horisontissa ei näy pilviä tai kasvillisuutta.","Painovoima poikkeaa huomattavasti Maan painovoimasta. Ihmiset tarvitsevat suojapuvut.","Kolme astronauttia on matkannut tänne Apollo-ohjelmassa, kaksi heistä laskeutuu pinnalle.","Apollo 11 laskeutuu Kuuhun vuonna 1969."],story:"Historiallinen miehitetty laskeutuminen tuo uuden tieteen aikakauden. Tallenna avaruusmatkan ja Kuun tutkimuksen tiedot.",article:"Apollo 11:n miehistöön kuuluivat Neil Armstrong, Buzz Aldrin ja Michael Collins. Laskeutujan nimi oli Eagle ja laskeutumispaikka Mare Tranquillitatis.",articleSource:src.apollo,questions:[
open("Kuka astui ensimmäisenä Kuun pinnalle?",["Neil Armstrong","Armstrong"],"Neil Armstrong oli Apollo 11:n komentaja ja ensimmäinen Kuun pinnalle astunut ihminen.","apollo"),
num("Minä vuonna Apollo 11 laskeutui Kuuhun?",1969,0,"Apollo 11:n laskeutuminen tapahtui heinäkuussa 1969.","landing"),
mc("Mikä oli laskeutumismoduulin nimi?","Eagle",["Columbia","Discovery","Voyager"],"Eagle kuljetti Armstrongin ja Aldrinin Kuun pinnalle.","landing"),
mc("Kuka jäi kiertämään Kuuta komentomoduulissa?","Michael Collins",["Buzz Aldrin","Neil Armstrong","John Glenn"],"Collins ohjasi Columbia-komentomoduulia Kuun kiertoradalla.","apollo"),
multi("Ketkä kuuluivat Apollo 11:n miehistöön?",["Neil Armstrong","Buzz Aldrin","Michael Collins"],["Yuri Gagarin","Alan Shepard"],"Miehistössä oli Armstrong, Aldrin ja Collins.","apollo"),
photo("Kuka astronautti on tässä aidossa Apollo 11 -valokuvassa?","Buzz Aldrin",["Neil Armstrong","Michael Collins","Alan Shepard"],"Neil Armstrong otti kuvan Buzz Aldrinista Kuussa.","apollo","assets/archive-a.jpg","NASA / Neil Armstrong, AS11-40-5903","https://eol.jsc.nasa.gov/SearchPhotos/photo.pl?frame=5903&mission=AS11&roll=40"),
num("Mikä on Kuun keskimääräinen etäisyys Maasta kilometreinä?",384399,20000,"Keskimääräinen etäisyys on noin 384 400 km; todellinen etäisyys vaihtelee.","moon"),
num("Kuinka monta vuorokautta Kuun kierros Maan ympäri kestää suunnilleen?",27.3,1,"Siderinen kiertoaika on noin 27,3 vuorokautta.","moon"),
mc("Miksi näemme pääasiassa Kuun saman puolen?","Pyörimisaika vastaa kiertoaikaa",["Kuu ei pyöri lainkaan","Kuun toinen puoli ei ole olemassa","Maa ei pyöri"],"Kuu on vuorovesilukkiutunut Maahan.","moon"),
mc("Minkä kiertoradalla Kuu liikkuu?","Maan",["Marsin","Venuksen","Jupiterin"],"Kuu on Maan luonnollinen kiertolainen.","moon"),
mc("Mikä on Kuun vaiheiden perusidea?","Näemme eri osuuksia Auringon valaisemasta puoliskosta",["Kuu muuttaa muotoaan","Maan varjo peittää sen joka kuukausi","Kuun valo sammutetaan"],"Kuun vaihe määräytyy Auringon, Kuun ja Maan keskinäisestä geometriasta.","moon"),
order("Järjestä Apollo 11 -matkan vaiheet.",["Laukaisu","Laskeutuminen Kuuhun","Paluu Maahan"],"Laukaisu 16.7., laskeutuminen 20.7. ja paluu 24.7.1969.","apollo"),
open("Millä nimellä Apollo 11:n laskeutumisaluetta kutsutaan?",["Rauhallisuuden meri","Mare Tranquillitatis","Sea of Tranquility","Rauhallisuudenmeri"],"Mare Tranquillitatis tarkoittaa Rauhallisuuden merta.","landing"),
num("Kuinka monta ihmistä Apollo 11:n miehistöstä käveli Kuussa?",2,0,"Armstrong ja Aldrin kävivät pinnalla; Collins jäi kiertoradalle.","apollo")
]},
{id:"p-4bb",secret:true,title:"Etelänapa",subtitle:"1911",region:"Antarktis",era:"Tutkimusmatkat",year:1911,range:[1911,1911],aliases:["etelanapa","etelänapa","etelämanner","etelamantereen keskiosa","etelämanner","antarktis","south pole","antarctica"],coords:[-90,0],theme:"ice",icon:"🧊",item:"Napasekstantti",topic:["Maantiede","Historia","Luonto"],clues:["Kylmä, valkea tasanko ja lähes loputon valo. Kompassi ei auta tavalliseen tapaan.","Olemme mantereella, jonka pinta on enimmäkseen jään peitossa.","Norjalaisen tutkimusmatkailijan ryhmä on juuri voittamassa kilpajuoksun maantieteelliselle navalle.","Amundsen saavuttaa maantieteellisen etelänavan joulukuussa 1911."],story:"Naparetken arkistoissa on kadonnutta tietoa tutkimusmatkoista, äärimmäisistä luonnonoloista ja maapallon navoista.",article:"Roald Amundsenin norjalainen retkikunta saapui ensimmäisenä maantieteelliselle etelänavalle 14. joulukuuta 1911. Scottin retkikunta saapui noin kuukautta myöhemmin.",articleSource:src.pole,questions:[
open("Kuka johti ensimmäisenä etelänavalle saapunutta retkikuntaa?",["Roald Amundsen","Amundsen"],"Norjalainen Roald Amundsen saavutti maantieteellisen etelänavan ensimmäisenä.","pole"),
num("Minä vuonna ensimmäinen retkikunta saavutti etelänavan?",1911,0,"Amundsen saapui etelänavalle 14.12.1911.","pole"),
mc("Minkä maan lipun Amundsen nosti navalla?","Norjan",["Suomen","Ruotsin","Tanskan"],"Amundsenin ryhmä nosti Norjan lipun maantieteellisellä etelänavalla.","arctic"),
mc("Kuka johti kilpailevaa brittiläistä retkikuntaa?","Robert Falcon Scott",["James Cook","Ernest Hillary","Neil Armstrong"],"Scottin ryhmä saapui noin 34 päivää myöhemmin.","pole"),
num("Mikä on maantieteellisen etelänavan leveysaste? (Anna positiivinen luku.)",90,0,"Etelänapa sijaitsee 90° eteläistä leveyttä.","station"),
mc("Miten maantieteellinen etelänapa eroaa magneettisesta etelänavasta?","Se on Maan pyörimisakselin päätepiste",["Se on aina merenpinnassa","Se liikkuu päivittäin tuhansia kilometrejä","Se on Maan kuumin kohta"],"Maantieteellinen napa määritellään pyörimisakselin perusteella.","station"),
photo("Mitä historiallista saavutusta valokuva dokumentoi?","Amundsenin etelänaparetkeä",["Apollo 11:n laskeutumista","Grönlannin ensimmäistä asutusta","Pohjoisnavan ylilentoa"],"Olav Bjaaland kuvasi retkikuntaa etelänavalla joulukuussa 1911.","pole","assets/archive-c.jpg","Olav Bjaaland, 17.12.1911, public domain","https://commons.wikimedia.org/wiki/File:Amundsen_Expedition_at_South_Pole.jpg"),
mc("Mikä oli Amundsenin retken aluksen nimi?","Fram",["Eagle","Titanic","Trieste"],"Fram kuljetti norjalaisen retkikunnan Rossin jäähyllyn alueelle.","arctic"),
order("Järjestä retkien tapahtumat.",["Fram saapui Rossin jäähyllyn alueelle","Amundsen saavutti navan","Scott saavutti navan"],"Fram saapui tammikuussa 1911, Amundsen joulukuussa 1911 ja Scott tammikuussa 1912.","arctic"),
mc("Mikä on nykyisen Yhdysvaltain tutkimusaseman nimi etelänavalla?","Amundsen–Scott",["Scott–Cook","Fram–Eagle","Napapiiri"],"Amundsen–Scottin tutkimusasema sijaitsee maantieteellisellä etelänavalla.","station"),
num("Kuinka korkealla nykyinen etelänavan tutkimusasema sijaitsee metreinä suunnilleen?",2835,400,"Asema sijaitsee noin 2 835 metrin korkeudella Antarktiksen jäätiköllä.","station"),
multi("Mitkä kuvaavat etelänavan ympäristöä?",["Jäätikkö","Polaarinen aavikko"],["Trooppinen sademetsä","Koralliriutta"],"Etelänavan ympäristö on erittäin kylmä ja kuiva polaarinen aavikko.","station"),
mc("Minkä maanosan alueella etelänapa on?","Antarktis",["Aasia","Pohjois-Amerikka","Eurooppa"],"Etelänapa sijaitsee Etelämantereella.","station"),
num("Kuinka monta vuorokautta Scott saapui Amundsenin jälkeen?",34,3,"Scottin retkikunta saavutti navan 34 päivää myöhemmin.","pole")
]},
{id:"p-9d8",secret:true,title:"Challengerin syvänne",subtitle:"1960",region:"Mariaanien hauta",era:"Syvänmeritutkimus",year:1960,range:[1960,1960],aliases:["challengerin syvanne","challengerin syvänne","challenger deep","mariaanien hauta","mariaanienhauta","mariaanien syvänne","mariaanien syvanne","mariaanien syvänne","mariana trench","tyynimeri"],coords:[11.33,142.2],theme:"ocean",icon:"🌊",item:"Painekammio",topic:["Valtameret","Fysiikka","Teknologia"],clues:["Pimeys on täydellinen, ja ympäristön paine on valtava.","Olemme Tyynenmeren syvimmässä tunnetussa paikassa lähellä Mariaanien saaria.","Kaksi tutkijaa matkustaa metallisen pallon sisällä tutkimusaluksella nimeltä Trieste.","Don Walsh ja Jacques Piccard saavuttavat Challengerin syvänteen vuonna 1960."],story:"Kaksi tutkimusmatkailijaa laskeutuu valtameren syvimpään tunnettuun osaan. Arkistoi paineeseen, syvyyteen ja tutkimustekniikkaan liittyvä tieto.",article:"Trieste saavutti Challengerin syvänteen 23.1.1960. Jacques Piccard ja Don Walsh olivat aluksen miehistö. Syvyys on noin 11 kilometriä.",articleSource:src.deep,questions:[
open("Mikä oli syvänmeren tutkimusaluksen nimi?",["Trieste","bathyscaphe Trieste","batyskafi Trieste"],"Trieste oli syvälle sukeltamaan suunniteltu batyskafi.","deep"),
num("Minä vuonna ensimmäinen miehitetty sukellus Challengerin syvänteeseen tapahtui?",1960,0,"Trieste saavutti pohjan tammikuussa 1960.","deep"),
multi("Ketkä miehittivät Triesten ennätyssukelluksella?",["Don Walsh","Jacques Piccard"],["Roald Amundsen","Michael Collins"],"Walsh ja Piccard saavuttivat syvänteen yhdessä.","deep"),
mc("Missä valtameressä Mariaanien hauta sijaitsee?","Tyynimeri",["Atlantti","Intian valtameri","Jäämeri"],"Mariaanien hauta on läntisellä Tyynellämerellä.","depth"),
num("Kuinka syvä Challengerin syvänne on likimäärin kilometreinä?",11,0.6,"Syvyyttä voidaan ilmaista noin 11 kilometrinä; eri mittaukset eroavat hieman.","depth"),
num("Montako metriä syvemmälle pitää sukeltaa, jotta paine kasvaa noin yhden ilmakehän?",10,1,"Vesipatsaan paine kasvaa noin yhden ilmakehän eli noin 101 kPa:n verran 10 metrissä.","pressure"),
num("Kuinka suuri kokonaispaine on 100 metrissä suunnilleen ilmakehinä?",11,1,"Pintapaine on noin 1 atm ja 100 metrin vesipatsas lisää noin 10 atm.","pressure"),
mc("Miten paine muuttuu syvemmälle sukellettaessa?","Kasvaa",["Pienenee","Ei muutu","Muuttuu aina nollaksi"],"Syvemmällä yläpuolella oleva vesipatsas on suurempi.","pressure"),
photo("Mikä tutkimusalus näkyy tässä aidossa arkistokuvassa?","Trieste",["Fram","Eagle","Columbia"],"Yhdysvaltain laivaston Trieste kuvattiin ennen kuuluisaa syväsukellusta.","deep","assets/archive-d.jpg","U.S. Navy, noin 1958–1959, public domain","https://commons.wikimedia.org/wiki/File:Bathyscaphe_Trieste.jpg"),
mc("Miksi syvänmeren tutkimusaluksen miehistötila on hyvin vahva?","Sen täytyy kestää ulkopuolinen paine",["Se tekee aluksesta nopeamman avaruudessa","Se poistaa painovoiman","Se jäähdyttää Auringon"],"Syvän meren suuri ulkoinen paine edellyttää lujaa paineenkestävää rakennetta.","pressure"),
open("Mikä on Mariaanien haudan syvimmän osan nimi?",["Challengerin syvänne","Challengerin syvanne","Challenger Deep","Challenger"],"Mariaanien haudan syvin tunnettu osa on Challengerin syvänne.","deep"),
num("Kuinka monta metriä on 11 kilometriä?",11000,0,"Yksi kilometri on tuhat metriä.","depth"),
mc("Mikä on vesipatsaan paineen tärkein syy?","Yläpuolisen veden paino",["Meriveden väri","Auringon säteet","Planeetan kiertoaika"],"Veden oma paino tuottaa hydrostaattisen paineen.","pressure"),
mc("Minkä luokan paine vallitsee noin 11 kilometrin syvyydessä?","Noin 1 100 ilmakehää",["Noin 2 ilmakehää","Noin 20 ilmakehää","Noin 100 000 ilmakehää"],"Noin 10 metriä vastaa yhden ilmakehän lisäpainetta; 11 km on noin 1 100 atm.","depth")
]}
];
// Supplemental questions. IDs are assigned after all packs are composed.
codes[0].questions.push(
 mc("Mikä geometrinen suure oli Eratostheneen laskelmassa 7,2 asteen luokkaa?","Kahden mittauspaikan välinen keskuskulma",["Maan akselin kaltevuus","Kuun halkaisija","Koko ympyrä"],"Mallissa auringon varjojen kulmaero vastasi Maan keskipisteestä nähtyä paikkojen keskuskulmaa.","geo"),
 mc("Kenen aikana Pharos-majakka rakennettiin?","Ptolemaios II:n",["Napoleonin","Ptolemaios XII:n","Neron"],"Bibliotheca Alexandrinan mukaan Pharos pystytettiin Ptolemaios II:n vallan aikana.","phare"),
 num("Jos maapallon ympärysmitta on noin 40 000 km, mikä on sen puolikas kilometreinä?",20000,100,"Puoli kierrosta vastaa noin 20 000 kilometriä.","geo")
);
codes[1].questions.push(
 mc("Kuka nimitettiin shōguniksi vuonna 1603?","Tokugawa Ieyasu",["Oda Nobunaga","Ptolemaios III","Robert Scott"],"Ieyasu perusti Edon hallinnon ja Tokugawa-suvun pitkän valtakauden.","edo"),
 num("Kuinka monta vuotta ajanjakso 1603–1868 kattaa vuosilukujen erotuksena?",265,0,"1868 − 1603 = 265 vuotta.","japan"),
 mc("Mille sataluvulle vuosi 1750 kuuluu?","1700-luku",["1600-luku","1800-luku","1500-luku"],"Vuosi 1750 kuuluu 1700-lukuun eli 1701–1800 kattavaan 18. vuosisataan.","japan")
);
codes[2].questions.push(
 photo("Mikä liikenneväline on aidon, vuonna 1865 otetun valokuvan keskeinen aihe?","Höyryveturi",["Sähköveturi","Hevosraitiovaunu","Polttomoottoribussi"],"Kuvassa on A1-veturi Pohja Hämeenlinnan rautatieasemalla. Kuva on otettu muutamia vuosia radan avaamisen jälkeen.","rail","assets/archive-e.jpg","Tuntematon kuvaaja, 1865 / Antti Leppänen, CC0","https://commons.wikimedia.org/wiki/File:A1_locomotive_in_H%C3%A4meenlinna.jpg"),
 num("Kuinka monta vuotta markan käyttöönotosta kului ensimmäisen rautatien avaamiseen?",2,0,"1862 − 1860 = 2 vuotta.","mark"),
 mc("Mikä suomalaisen raideleveyden historiallinen lähtökohta oli?","Venäjällä käytetty viiden jalan raideleveys",["Olympiastadionin juoksurata","Antiikin roomalainen tie","Helsingin metro"],"Suomen 1 524 mm raideleveys perustui Venäjän aiempaan ratkaisuun.","rail2")
);
codes[3].questions.push(
 num("Kuinka monta päivää Apollo 11:n laukaisusta paluuseen Maahan kului päivämäärien erotuksena?",8,0,"Laukaisu 16.7. ja paluu 24.7.1969: kahdeksan päivää.","apollo"),
 mc("Mikä oli Apollo 11:n päätavoite?","Ihmisten laskeutuminen Kuuhun ja turvallinen paluu",["Marsin asuttaminen","Kuun räjäyttäminen","Maapallon kartoitus ilmapallolla"],"Tehtävän tavoite oli toteuttaa miehitetty kuulaskeutuminen ja paluu Maahan.","apollo"),
 num("Kuinka pitkä on suunnilleen uudenkuun ja seuraavan uudenkuun välinen aika päivinä?",29.5,1,"Synodinen kuukausi on noin 29,5 vuorokautta, hieman sideristä kiertoaikaa pidempi.","moon")
);
codes[4].questions.push(
 mc("Minkä jäähyllyn alueelle Fram saapui vuonna 1911?","Rossin jäähylly",["Larsen C","Filchner–Ronne","Amery"],"Fram saapui Rossin jäähyllyn alueelle tammikuussa 1911.","arctic"),
 num("Kuinka monta vuotta etelänavan ensimmäisestä saavuttamisesta oli kulunut vuonna 2011?",100,0,"1911–2011 oli satavuotisjuhlavuosi.","pole"),
 mc("Mikä on etelänavalla kaikkien pituuspiirien ominaisuus?","Ne kohtaavat toisensa",["Ne ovat yhdensuuntaisia","Ne päättyvät päiväntasaajalle","Niiden väli on tasan 100 km"],"Pituuspiirit yhdistyvät maantieteellisillä navoilla, joiden leveysasteet ovat ±90°.","station")
);
codes[5].questions.push(
 mc("Mikä on likimääräinen hydrostaattisen paineen lisäys 1 000 metrin syvyydellä?","100 ilmakehää",["1 ilmakehä","10 ilmakehää","10 000 ilmakehää"],"Paine kasvaa noin 1 atm kymmentä metriä kohti.","pressure"),
 num("Kuinka monta henkeä Triesten ennätyssukelluksella oli aluksessa?",2,0,"Don Walsh ja Jacques Piccard muodostivat miehistön.","deep"),
 mc("Mitä sana batyskafi tarkoittaa Triesten yhteydessä?","Syvänmeren tutkimussukellusalusta",["Meren pinnalla kulkevaa purjelaivaa","Säähavaintopalloa","Avaruusasemaa"],"Trieste suunniteltiin erittäin syviä sukelluksia varten.","deep")
);
for(const p of codes)p.questions.forEach((v,i)=>v.id=p.id+"-"+String(i+1).padStart(2,"0"));
window.CHRON_PACKS=codes;
})();
