CHRONATLAS – KADONNUT TIETO
GitHub Pages / PWA – versio 1.5.0

KÄYNNISTÄMINEN
GitHub Pages: pura paketti repositorion juureen, niin että index.html,
manifest.webmanifest, sw.js ja assets-kansio ovat suoraan juuressa.
Ota Pages käyttöön Settings > Pages > Deploy from a branch > main /
(root). Avaa julkaistu https-osoite Chromessa. Valitse Lisää aloitusnäyttöön
tai Asenna sovellus. Peli tallentaa etenemisen selaimeen paikallisesti.
Offline-käyttö toimii, kun kaikki tiedostot on välimuistitettu.
HTML-testiversioiden tallennus ei siirry automaattisesti eri osoitteeseen;
aloita uutena pelinä tai kokeile asetusten varmuuskopion tuontia.
Älä lue sisältötiedostoja, jos haluat säilyttää yllätykset.

UUTTA VERSIOSSA 1.2
- Neljä uutta avaruuskohdetta, 112 uutta tehtävää (14+14 per kohde).
- Aurinkokunta aukeaa viiden vähintään 600 pisteen tuloksella tai
  4 000 yhteispisteellä vähintään viidestä valmistuneesta eri kohteesta.
  Paras tulos per kohde huomioidaan kerran. Kerran avattu moduuli säilyy.
- Uudet havainnollistavat tieteelliset kaaviot ja suurennusnappi.
- Alkuperäinen Chronatlas-luotainpulma, 200 p.
- Tallennusavain ja aiempien kohteiden tunnukset ennallaan.

UUTTA VERSIOSSA 1.1
- Viisi uutta tutkimuskohdetta eri tutkimusmoduuleihin; jokaisessa
  15 tieto- ja 15 visuaalista tehtävää, joista valitaan 10+10.
- Neljä uutta aluekarttaa, 18 uutta paikalliskarttaa, 27 uutta
  havainnollistavaa kaaviota, viisi kohdekuvitusta ja artefaktia.
  Kuvitukset on erotettu aidoista arkisto- ja tutkimuskuvista.
- Aikapalautteessa oikea ajankohta on selvästi arvausta myöhempi
  tai aikaisempi; poikkeama erillisenä lukuna. Toimii eaa./jaa.
- Uudet kohteet lisätty aiempiin tutkimusmoduuleihin.
  Tallennusavain ja aiemmat kohde- ja kysymystunnukset ennallaan.
- Ohjelmallinen testi: 40 satunnaista tehtäväkokoonpanoa, 24 uutta
  zoomattavaa karttatunnistusta ja kaikkien uusien kohteiden avaus.
  Android-laitetesti vielä tekemättä.

UUTTA VERSIOSSA 1.0
- Karttatunnistuksessa ja karttaraportissa on nyt pan, zoom (+/−,
  nipistys, hiiren rulla), alkunäkymä ja pienenevä ontto rengas.
  34 uutta yksityiskohtaista Natural Earth 1:10m -lähikarttaa
  tunnistuskarttoihin. Pienet kohteet näkyvät renkaan keskeltä.
- Myös sijoita kartalle -merkinnät pienenevät zoomatessa;
  karttatehtävien pisteytys ei muuttunut. Karttatarkkuus on
  Natural Earth -aineiston tarkkuus, ei katu- tai rakennuskartta.
- Animaatioiden kohtauksia edetään Seuraava-painikkeella;
  niitä ei suljeta automaattisesti. Ohita on edelleen käytettävissä.
- Sijainti ja aika saavat erillisen tulosruudun ennen seuraavaan
  tunnistukseen tai tutkimuskohteeseen siirtymistä.
- Sovellus julkaisuun valmiina. Kysymyspankki ennallaan.

UUTTA VERSIOSSA 0.9
- Sininen valinta ennen tarkistamista; vihreä oikein, punainen väärin.
- Ajanjakson ulkopuolella etäisyys lähimpään rajaan: lyhyissä
  jaksoissa 1–2 vuotta 90 %, 3–5 vuotta 80 %, 6–10 vuotta 60 %,
  11–20 vuotta 40 %. Pidemmät jaksot: rajat skaalataan
  ceil(jakson vuosien määrä / 50), enintään 8-kertaisiksi.
  Vihjeiden rajoittama pistemaksimi säilyy. Hyväksytty tulos näyttää
  arvauksen, oikean ajan, poikkeaman ja pisteet.
- Atlas: Maapallo, Avaruus ja Aikajana erillisinä. Maa ja Kuu
  pyöritettäviä karttoja, Mars ja Saturnus tutkimuskuvina, vain
  löydetyt kohteet näkyvät. Maan kartan zoom, värilliset tutkimusalueet
  ja suodatus. Vuoristo- ja geologiamoduuli avautuu 3 matkan jälkeen,
  nykyinen tulivuorikohde kuuluu siihen, uusia vuoristokohteita voidaan
  lisätä myöhemmin.
- 3 historiallista karttaa kuvatehtävinä lähde- ja lisenssitiedoilla:
  alkuperäiset merkinnät säilytetty. Suurennospainike. Sijaintitehtävät
  ovat edelleen nimettömiä nykykarttoja.
- 495 aktiivista kysymystä. Uusia kysymyksiä 10, aiempien sanamuotoja
  ja vastauksia tarkennettu. Vahvistettu automaattista kysymysten
  välisten suorien vastauspaljastusten tunnistusta; tarkistettu 42
  tehtäväkokoonpanoa. Kaikkia vanhoja kuva- ja lähdesivuja ei ole
  varmennettu yksitellen uudelleen.

UUTTA VERSIOSSA 0.8
- 16 uutta nimettömästä kartasta koostuvaa karttapohjaa (maailma ja 15
  aluetta). Tarkka Japanin, Etelä-Suomen, Egyptin, Islannin, Välimeren,
  Kreikan, Mesopotamian, Levantin, Pohjois-Atlantin, Galapagossaarten,
  Etelä-Amerikan, läntisen Tyynenmeren, Tyynenmeren, Beringin alueen ja
  Etelämantereen näkymä. Nykyiset rajat eivät kuvaa historiallisia rajoja.
- Kartalla voi zoomata ja siirtää; Alkunäkymä palauttaa alueen, Laajempi
  näyttää maailman. Pisteytys riippuu tehtävän alueesta, ei zoomista.
  Japanissa täydet pisteet 18 km säteellä, puolet 320 km kohdalla,
  ei pisteitä 850 km etäisyydellä. 200 km poikkeama antaa noin 70 %.
  Vastauksen jälkeen näkyvät oma ja oikea piste, etäisyys ja pistemäärä.
- Animaatiot: automaattinen, kevyt tai täysi tila. Kevyt tila näyttää
  luettavat kohtaukset ilman runsasta liikettä; täysi tila toimii myös,
  jos järjestelmä suosittelee liikkeen vähentämistä. Asetuksissa voi
  esikatsella introa, aikahyppyä ja tulosanimaatiota. Ei ääniä.
- Kartta-aineisto: Natural Earth, 1:10m, public domain.
  https://www.naturalearthdata.com/
  https://www.naturalearthdata.com/downloads/10m-physical-vectors/
  Karttaprofiilit ja pistetyksen rajat: map08.js. Alueiden kuvat: assets.
  Uuden tehtävän karttaprofiili voidaan määrittää mapRegion08-arvolla
  ja pisteytyksen rajat mapBands08-arvolla (täydet, puolet, nolla).
- Aiemmin tehdyt tehtävät, pisteet, saavutukset ja kertausmekaniikka
  säilyvät. Varsinaisen Android-selaimen käyttötesti on vielä tekemättä.

PELIN SÄÄNNÖT
Neljällä 8-asentoisella valitsimella on 4096 yhdistelmää. Uusi
käytettävissä oleva signaali sidotaan koodiin, tunnettu koodi palauttaa
samaan kohteeseen. Koodit tallennetaan.
Tunnista paikka ja aika erikseen ja haluamassasi järjestyksessä.
Kirjoita vuosi ja valitse eaa. tai jaa.
Tarkassa tapahtumassa peruspisteet: tarkka vuosi 100, poikkeama 1–2
vuotta 90, 3–5 vuotta 80, 6–10 vuotta 60, 11–20 vuotta 40.
Vihjeet pienentävät maksimia. Tarjotun tuloksen voi hyväksyä tai
avata uuden vihjeen ja yrittää uudelleen (maksimi vähenee 20 p).
Kaukainen arvaus avaa uuden vihjeen. Ajanjaksokohteessa mikä tahansa
ajanjakson sisälle osuva vuosi saa senhetkiset täydet tunnistuspisteet.
Paikka ja aika kumpikin enintään 100 p. Viimeinen vihje paljastaa
vastauksen (0 p). Kun molemmat on ratkaistu tai paljastettu, matka avautuu.
Tunnistuksen jälkeen 10 tietokysymystä ja 10 kuva- tai karttatehtävää.
Sopivaan kohteeseen kuuluu lisäksi historiallinen Special-peli (200 p),
muissa kohteissa tietokysymykset ja visuaaliset tehtävät ovat 400 + 400 p.
Special-kohteissa 300 + 300 + 200 p. Tunnistus mukaan lukien max 1000 p.
Vastausten selitykset ja lähteet näytetään heti lukitsemisen jälkeen.
Kuvavaihtoehtojen nimet näkyvät vasta lukittaessa; kuvalisenssit ja
tekijät linkkeineen samassa palautteessa. Karttatehtävässä näytetään
oma ja oikea merkintä sekä etäisyys kilometreinä.
Kristallit ovat pelin sisäisiä palkintoja, eivät oikeaa rahaa.
Jokainen uusinta maksaa kristalleja: kaksi ensimmäistä 20, sen jälkeen 30.
Uuden matkan tulos korvaa viimeisimmän myös heikompana.
Tunnistuspisteet säilyvät. Uusinnassa suositaan näkemättömiä tehtäviä.
Kysymyspankit ovat laajennetut mutta rajalliset. Reititin yrittää
välttää samoja kuvia, vastauksia ja ristiin paljastavia kysymyksiä.
Pelissä 13 tavallista kohdetta ja yksi salainen bonuskohde.
Atlas: Maa ja Kuu pyöritettävinä palloina, muut planeetat
toistaiseksi kortteina ja aikajanalla. Aikajana näyttää myös ajanjaksot.

UUTTA 0.7
Tunnistuksen tuloksessa näkyvät oikea vuosi tai aikaväli, arvaus ja ero.
Tietokysymyksissä on oikein/väärin-, riskivalinta- ja yhdistämistehtävät.
Riskivalinta lukitaan yksi kerrallaan; yksikin väärä nollaa kysymyksen.
Väitteet ja parit pisteytetään oikeiden osuuden perusteella.
Neljä moduulia avautuu ensimmäisen, toisen, neljännen ja kuudennen
valmistuneen kohteen mukaan: perusmoduuli heti, seuraavat 2/4/6.
Salainen bonusyhteys edellyttää 5 valmista tavallista matkaa, 3 kultatulosta
(800 p) eri kohteissa vähintään kahdesta moduulista. Pysyvä avaus.
Kertaus avautuu 5 ja 10 eri tavallisen matkan jälkeen. Aiemmin kysytyistä
tietokysymyksistä saa 4 kristallia per oikea, ei muutoksia matkapisteisiin.
Saavutukset ja artefaktit säilyvät. Viimeisin mitali: pronssi 400, hopea 600,
kulta 800, timantti 950. Kokoelmaan kertyy yksi artefakti per valmis kohde.
Intro, aikahyppy ja loppuanimaatio (pisteluokan mukaan) voi ohittaa;
liikeasetuksen voi kytkeä pois. Ei ääntä.

AINEISTOT JA VISUAALISUUS
Kysymyksissä käytetään aitoja arkistokuvia ja avaruuskuvia, nimettömiä
karttoja, maasiluetteja, lippuja sekä kaaviollisia animaatioita.
Uudessa kuvapankissa Commons-lähteiden tekijät ja lisenssit näytetään
kuvapalautteessa. Kuvat on pienennetty mobiilikäyttöön. CC BY / CC BY-SA
-kuvien lisenssit ovat lähdelinkkien tiedostosivuilla; kuvat säilyttävät
alkuperäisten lisenssiensä ehdot. NASA-, ESA-, NOAA- ja muut
havainnollistukset merkitään kysymystekstissä/palautteessa.
Nykyiset rajat, Natural Earth (public domain) 1:50m Admin 0; ne eivät
ole historiallisia rajoja. Etelänapaprojektio vanhemmasta CC0-kartasta,
Blankmap.svg / Wikimedia Commons. Kuu: NASA SVS CGI Moon Kit.
Kohdetarinoiden kuvitus ja tulevaisuuden maailma ovat fiktiota.
Special-pelit ovat historiallisiin peleihin pohjautuvia sovelluksia,
eivät tarkkoja aikalaisrekonstruktioita. Varsinaisia videotallenteita
ei ole mukana tässä testiversiossa.

LISÄÄMINEN
Kohdepaketit ovat packs.js, content02.js, content03.js, content04.js,
content05.js ja content06.js. visual06.js täydentää kuvat ja kartat,
photos06.js sisältää kuvatiedostot ja lähdeviitteet. content07.js sisältää
uudet tehtävätyypit ja bonus07.js salaisen bonuskohteen.
knowledge05, visual05 määrittelevät kysymyspankit, optional special05
historiallisen pelin. Käytä pysyviä kysymys-ID-tunnuksia.
timeTarget06 määrittää tapahtumavuoden tai todellisen ajanjakson.
Timeline:[alku,loppu], coords (lat,lon) tai lunarCoords, planet sekä
source määrittelevät kohteen ja lähteet.
Lisää kuvat assets-kansioon ja SW:n FILES-listaan, muuta CACHE.
Uudet kohteet lisätään MODULES07-listaan (v07.js).
Älä lue sisältötiedostoja, jos haluat säilyttää yllätykset!

1.3.0: Erikoissignaalit, pysyvät ansaitut koordinaattikoodit, maailmanlaajuinen Natural Earth -vektorikartta, vaiheittaiset avaruuspalkinnot, Atlas-pistetiedot, vuosiarvauksen tarkkuuteen suhteutettu uusinta ja korjatut kysymykset.

1.4.0: Kuusi uutta tutkimuskohdetta ja kuvapainotteiset kysymyspankit. Merkitty paikka tunnistetaan valmiiksi zoomatulla kartalla, paikansijoitus alkaa maailmankartalla. Rajat ovat vahvemmat ja tunnistuksen molemmat tulokset näkyvät.

1.4.1: Uusien tutkimuskohteiden kuva näkyy heti molemmissa koordinaattivihjeissä; paikkavihjeen kartta säilyy.

1.5.0: Kahdeksan uutta tutkimuskohdetta. Uudet kysymyspankit, kaaviottomat kuva- ja karttatehtävät, 48 havainnekuvaa. Aiemmat tutkimuskohteet ja tallennukset säilyvät. Vihjekuva näkyy heti kummassakin koordinaattivälilehdessä.
