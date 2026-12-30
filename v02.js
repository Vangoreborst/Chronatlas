"use strict";
/* New rules layered on stable 0.1 save/state. */
const legacy={header,render,home,missionRow,hub,quiz,answer,finish,setupMap,scan,settings,result,archiveResults,runView,submitUnlock,openDest};
const DIALS=["◉","△","◇","✦","☾","⊕","⌁","⬡"];
const RETRY_COST=30,HINT_COST=5,SCAN_COST=8;
const codeOf=arr=>arr.join("");
const dialText=c=>String(c).split("").map(n=>DIALS[+n]).join(" ");
function earn(key,n){if(!S.earned[key]){S.wallet+=n;S.earned[key]=true;return n}return 0}
function spend(n){if(S.wallet<n){toast("Kristalleja ei ole tarpeeksi.");return false}S.wallet-=n;return true}
function freeCode(){let c;do{c=codeOf(Array.from({length:4},()=>rnd(8)))}while(S.codes[c]);return c}
function ensure02(){
 let changed=false;
 if(!Number.isInteger(S.wallet)||S.wallet<0){S.wallet=0;changed=true}
 if(!S.earned||typeof S.earned!=="object"){S.earned={};changed=true}
 if(!S.codes||typeof S.codes!=="object"){S.codes={};changed=true}
 if(!Array.isArray(S.dials)||S.dials.length!==4||S.dials.some(n=>!Number.isInteger(n)||n<0||n>7)){S.dials=[0,0,0,0];changed=true}
 if(!S.upgrades){S.upgrades={};changed=true}
 for(const p of PACKS){
  const r=record(p.id);
  if(r?.unlocked){if(!Object.values(S.codes).includes(p.id)){S.codes[freeCode()]=p.id;changed=true}
    if(earn("unlock:"+p.id,10))changed=true;
    if(r.history?.length&&earn("clear:"+p.id,20))changed=true;
  }
 }
 if(completed()>=3&&earn("milestone:3",20))changed=true;
 if(completed()>=6&&earn("milestone:6",30))changed=true;
 if(changed)save();
}
const packCode=id=>Object.keys(S.codes).find(c=>S.codes[c]===id);
const eligible=()=>PACKS.filter(p=>!record(p.id)?.unlocked&&!Object.values(S.codes).includes(p.id)&&(typeof eligible07==="function"?eligible07(p):true));
const newSave=()=>[2,3,4,5].includes(S.active?.layout);
const quizMax=a=>a.layout===5?(a.special05?600:800):a.layout===4?400:a.layout===3?240:a.special?600:800;
const qBudget=(a,i=a.qi)=>Math.floor(quizMax(a)*(i+1)/a.questions.length)-Math.floor(quizMax(a)*i/a.questions.length);
const rankTitle=()=>rank()<3?"Aikamatkaaja":rank()<6?"Arkistotutkija":rank()<10?"Kenttätutkija":"Aikahistorioitsija";
header=function(){
 legacy.header();
 if(S.intro){
 el("head").querySelector(".headerstat").innerHTML='<strong>'+points(total())+' p</strong><span>◆ '+points(S.wallet)+' · taso '+rank()+'</span>';
 el("nav").innerHTML=[["home","⌂","Matkat"],["atlas","◎","Atlas"],["archive","▤","Tietopankki"],["machine","◉","Aikakone"],["settings","⚙","Asetukset"]].map(([key,i,l])=>'<button class="navbtn '+(screen===key?"current":"")+'" data-a="nav:'+key+'"><span>'+i+'</span>'+l+'</button>').join("");
 }
};
render=function(){
 ensure02();let p=byId(S.active?.id);
 document.body.dataset.theme=["hub","quiz","challenge","mini"].includes(screen)&&p?p.theme:"base";
 if(screen==="atlas"||screen==="challenge"){header();el("app").innerHTML='<div class="screen">'+(screen==="atlas"?atlas():challengeView())+'</div>';if(screen==="atlas")setupGlobe();return}
 legacy.render();
 if(["hub","result"].includes(screen)){
  const hero=el("app").querySelector(".missionhero");const dest=screen==="result"?byId(S.lastResult?.id):p;
  if(hero&&dest){if(dest.art!==undefined)hero.dataset.art=dest.art;else if(dest.photo)hero.style.setProperty("--destination-photo",'url("'+dest.photo+'")');}
 }
 if(screen==="quiz"&&newSave())setupAnimation();
};
runView=function(){return S.active?.mode==="run"&&S.active.challengeOpen?"challenge":legacy.runView()};
missionRow=function(p){
 let r=record(p.id),hist=r.history||[],n=r.latest==null?null:r.unlockPlace+r.unlockTime+r.latest,c=packCode(p.id);
 return '<div class="mission"><div class="symbol">'+p.icon+'</div><div class="info"><strong>'+esc(p.title)+'</strong><small>'+esc(p.subtitle)+' · '+(n==null?"Tutkimatta":hist.length+" matkaa")+'</small><small class="coordcode">'+(c?dialText(c):"")+' · '+Math.max(0,2-r.replays)+' ilmaista uusintaa</small>'+(n===null?"":'<div class="history">'+hist.map((h,i)=>'<span class="tag">'+(i+1)+': '+(h.score+r.unlockPlace+r.unlockTime)+'</span>').join("")+'</div>')+'</div><div class="center"><div class="score">'+(n===null?"—":points(n))+'</div>'+btn(S.active?.id===p.id?"Jatka":n===null?"Tutki":"Avaa","dest:"+p.id,"secondary smallbtn",!!S.active&&S.active.id!==p.id)+'</div></div>';
};
home=function(){
 let a=S.active,visible=PACKS.filter(p=>record(p.id)?.unlocked),missing=PACKS.length-visible.length;
 return '<section class="hero"><div class="eyebrow">'+rankTitle()+' · Kenttäasema</div><h1>'+(a?"Tutkimus kesken":missing?"Tuntematon signaali":"Kaikki signaalit avattu")+'</h1><p>'+(a?"Matkasi on tallennettu. Voit jatkaa siitä, mihin jäit.":missing?"Säädä aikakoneen neljä valitsinta ja etsi uusi kohde. Jokainen löydetty koodi tallentuu pysyvästi.":"Päiväkirjasi sisältää kaikki tämän version matkat. Voit palata löydettyyn kohteeseen tai tutkia atlasta.")+'</p>'+btn(a?"Jatka matkaa →":missing?"Siirry aikakoneeseen →":"Avaa atlas",a?"resume":missing?"nav:machine":"nav:atlas")+'</section><div class="stats"><div class="stat"><strong>'+discovered()+'/'+PACKS.length+'</strong><span>Avattu kohteita</span></div><div class="stat"><strong>◆ '+S.wallet+'</strong><span>Aikakristallia</span></div><div class="stat"><strong>'+known()+'</strong><span>Tietuetta</span></div></div><div class="row sectiontitle"><h2>Matkapäiväkirja</h2>'+badge("XP "+points(xp()),"good")+'</div><div class="mission-list">'+visible.map(missionRow).join("")+(missing?'<div class="mission locked"><div class="symbol">?</div><div class="info"><strong>'+missing+' tuntematonta signaalia</strong><small>Koordinaatit salattu</small></div></div>':"")+'</div><p class="small section">Uusinta korvaa edellisen tutkimustuloksen, myös jos pistemäärä laskee.</p>';
};
machine=function(){
 let c=codeOf(S.dials),p=byId(S.codes[c]),knownP=p&&record(p.id)?.unlocked,active=S.active;
 return '<section class="hero"><div class="eyebrow">Koordinaattimoduuli Mk II</div><h1>Aikakone</h1><p>Neljä itsenäistä valitsinta. Tuntematon koodi voi johtaa uuteen kohteeseen. Tunnettu koodi palauttaa samaan aikaan ja paikkaan.</p></section><section class="section panel stack"><div class="row"><h2>Koordinaatit</h2>'+badge(knownP?"Tallennettu koodi":"Salattu","gold")+'</div><div class="dial-grid">'+S.dials.map((n,i)=>'<div class="dial-wrap"><small>'+["I","II","III","IV"][i]+'</small><button class="dial" data-a="dial:'+i+'" aria-label="Käännä valitsinta '+(i+1)+'">'+DIALS[n]+'<i style="transform:rotate('+n*45+'deg)"></i></button><div class="dial-actions">'+btn("−","dialback:"+i,"secondary smallbtn")+btn("+","dial:"+i,"secondary smallbtn")+'</div></div>').join("")+'</div><div class="coord-readout">'+dialText(c)+'</div><div class="feedback '+(knownP?"good":"")+'">'+(knownP?"Tunnettu kohde: "+esc(p.title)+" · "+esc(p.subtitle):discovered()===PACKS.length?"Kaikki kohteet löydetty":!p&&!eligible().length?"Uudet kohteet avautuvat tutkimalla":"Uusi tuntematon kohde")+'</div>'+btn("Satunnaiset valitsimet","dialrandom","secondary full")+(active?btn("Jatka keskeneräistä matkaa","resume","full"):btn(knownP?"Palaa kohteeseen":"Käynnistä aikahyppy","jump","full",!knownP&&!p&&!eligible().length))+'</section><section class="section panel stack"><div class="row"><h2>Kristallivaranto</h2>'+badge("◆ "+S.wallet,"gold")+'</div><p>Ensimmäinen tunnistus +10, ensimmäinen valmis matka +20. Virstanpylväät palkitsevat. Aiemmista matkoista hyvitetään samat kertapalkkiot.</p><div class="archive-item"><strong>◆ 5 · Lisävihje ilman pistevähennystä</strong><p>Kun avoimia koordinaatteja vielä etsitään.</p></div><div class="archive-item"><strong>◆ 8 · Arkistoskannerin lisäkäyttö</strong><p>Rajaa vaihtoehtoja tai paljastaa alkukirjaimen; enintään puolet kysymyspisteistä.</p></div><div class="archive-item"><strong>◆ 20 · Uusintamatka</strong><p>Kaksi ensimmäistä uusintaa 20 ◆, sen jälkeen 30 ◆. Jokainen uusinta korvaa edellisen tuloksen.</p></div><div class="archive-item"><strong>◆ 40 · Tehostettu skanneri</strong><p>Kaksi ilmaista skannausta joka tutkimusmatkalla, kun ensimmäinen matka on valmis.</p>'+btn(S.upgrades.scanner?"Asennettu":"Asenna tehostin","upgrade","secondary full",S.upgrades.scanner||S.wallet<40)+'</div></section><section class="section"><h2>Tunnetut koordinaatit</h2><div class="mission-list section">'+PACKS.filter(p=>record(p.id)?.unlocked).map(p=>'<div class="mission"><div class="info"><strong>'+esc(p.title)+'</strong><small>'+esc(p.subtitle)+' · '+dialText(packCode(p.id))+'</small></div>'+btn("Lataa","dialload:"+p.id,"secondary smallbtn")+'</div>').join("")+'</div></section>';
};
jump=function(){
 if(S.active)return go(runView());
 let c=codeOf(S.dials),p=byId(S.codes[c]);
 if(p&&record(p.id)?.unlocked)return openDest(p.id);
 if(!p){let candidates=eligible();if(!candidates.length){toast(discovered()===PACKS.length?"Kaikki signaalit on jo tunnistettu.":"Uudet signaalit vaativat valmiita tutkimusmatkoja.");return}p=candidates[rnd(candidates.length)];S.codes[c]=p.id}
 S.active={id:p.id,mode:"unlock",hint:0,freeHints:0,wrongPlace:0,wrongTime:0,foundPlace:null,foundTime:null,placeText:"",timeText:"",message:"",coordVersion:2};save();warp(()=>go("unlock"));
};
const PLACE_OPTIONS=["Aleksandria, Egypti","Antiokia, Syyria","Ateena, Kreikka","Babylon, Mesopotamia","Bagdad, Irak","Beringinsalmi","Bern, Sveitsi","Etelä-Suomi","Etelämanner","Galápagossaaret","Gobi, Mongolia","Grönlanti","Havaiji","Istanbul, Turkki","Kioto, Japani","Krakova, Puola","Kuu","La Paz, Bolivia","Madagaskar","Mariaanien hauta","Marsa, Malta","Mars","Meksikon ylänkö","Mongolia","Niilin laakso","Osaka, Japani","Pohjoisnapa","Pääsiäissaari","Ranska","Rooma, Italia","Sahara","Siperia","Tenochtitlán","Tyynenmeren kaakkoisosa","Uusi-Seelanti","Venetsia, Italia","Vesuvius","Välimeri"];
const TIME_OPTIONS=["3000–2001 eaa.","2000–1001 eaa.","1000–701 eaa.","700–601 eaa.","600–501 eaa.","500–401 eaa.","400–301 eaa.","300–201 eaa.","200–101 eaa.","100–1 eaa.","1–99","100–299","300–499","500–749","750–999","1000–1199","1200–1399","1400–1499","1500–1599","1600–1699","1700–1799","1800–1829","1830–1839","1840–1849","1850–1869","1870–1899","1900–1914","1915–1929","1930–1949","1950–1964","1965–1969","1970–1989","1990–2009","2010–2026","1900–2026"];
const correctPlace=p=>p.place||p.title,correctTime=p=>p.time||p.subtitle;
function unlockScore(a,key){return Math.max(0,100-20*Math.max(0,a.hint-(a.freeHints||0))-10*(key==="place"?a.wrongPlace:a.wrongTime))}
function selectInput(id,label,opts,value,disabled){return '<div class="inputrow"><label for="'+id+'">'+label+'</label><select id="'+id+'" '+(disabled?"disabled":"")+'><option value="">Valitse…</option>'+opts.map(o=>'<option value="'+esc(o)+'" '+(o===value?"selected":"")+'>'+esc(o)+'</option>').join("")+'</select>'+(disabled?'<small>✓ Lukittu</small>':"")+'</div>'}
function clueVisual(p,a){
 // An unlabeled regional map hint; does not show a target pin. Small overview for context only.
 if(a.hint===0&&(p.lunarCoords||p.planet==="moon"))return '<img class="cluevisual" src="assets/moon-map.jpg" alt="Nimetön kohdekartta">';
 if(a.hint===0&&p.coords){let [lat,lon]=p.coords;let x=(Math.round(lon/20)*20+180)/360*100,y=(90-Math.round(lat/20)*20)/180*100;return '<div class="cluemap broad" aria-label="Nimetön aluekartta" style="--cx:'+x+'%;--cy:'+y+'%"><img src="assets/world-hi.png" alt="Nimetön aluekartta"></div>'}
 if(a.hint===0)return '<div class="signal-visual"><div class="signal-ring"></div><span>◈</span></div>';
 if(a.hint===1&&p.lunarCoords||a.hint===1&&p.planet==="moon")return '<img class="cluevisual" src="assets/moon-map.jpg" alt="Nimetön kohdekartta">';
 if(a.hint===1&&p.coords){let [lat,lon]=p.coords;let x=(lon+180)/360*100,y=(90-lat)/180*100;return '<div class="cluemap" aria-label="Nimetön seudun kartta" style="--cx:'+x+'%;--cy:'+y+'%"><img src="assets/world-hi.png" alt="Maailman kartan alue"></div>'}
 if(a.hint===2&&p.photo&&["p-6ae","p-55d"].includes(p.id))return '<img class="cluevisual" src="'+esc(p.photo)+'" alt="Arkistovihje">';
 return "";
}
unlock=function(){
 const a=S.active,p=byId(a?.id);if(!p)return home();
 const places=[...new Set([...PLACE_OPTIONS,correctPlace(p)])].sort((a,b)=>a.localeCompare(b,"fi")),times=[...new Set([...TIME_OPTIONS,correctTime(p)])];
 return back("← Matkapäiväkirja","nav:home")+'<section class="panel stack"><div class="row"><div><div class="eyebrow">Signaalin tunnistus · '+dialText(packCode(p.id)||codeOf(S.dials))+'</div><h2>Missä ja milloin?</h2></div>'+badge("Vihje "+(a.hint+1)+"/"+p.clues.length)+'</div><div class="hintbar">'+p.clues.map((_,i)=>'<i class="'+(i<=a.hint?"on":"")+'"></i>').join("")+'</div>'+clueVisual(p,a)+'<div class="clue">'+esc(p.clues[a.hint])+'</div><div class="stats"><div class="stat"><strong>'+(a.foundPlace===null?unlockScore(a,"place"):a.foundPlace)+'</strong><span>Sijainnista saatavilla</span></div><div class="stat"><strong>'+(a.foundTime===null?unlockScore(a,"time"):a.foundTime)+'</strong><span>Ajasta saatavilla</span></div><div class="stat"><strong>◆ '+S.wallet+'</strong><span>Kristallia</span></div></div><form id="unlock-form">'+selectInput("place","Paikka / alue",places,a.foundPlace!==null?correctPlace(p):a.placeText,a.foundPlace!==null)+selectInput("year","Ajanjakso (valitse vihjeisiin sopiva haarukka)",times,a.foundTime!==null?correctTime(p):a.timeText,a.foundTime!==null)+'<button class="btn full" type="submit">Tarkista koordinaatit</button></form>'+(a.message?'<div class="feedback">'+esc(a.message)+'</div>':"")+btn("Seuraava vihje −20 p / avoin osio","hint","secondary full",a.hint===p.clues.length-1)+btn("Vihje kristalleilla · ◆ "+HINT_COST,"paid-hint","secondary full",a.hint===p.clues.length-1||S.wallet<HINT_COST)+'<small>Tunnistuksesta saa pysyvästi 0–200 p. Väärä arvaus −10 kyseisestä osiosta. Viimeinen vihje paljastaa oikean valinnan.</small></section>';
};
submitUnlock=function(){
 let a=S.active,p=byId(a.id),messages=[];
 if(a.foundPlace===null&&a.placeText){if(a.placeText===correctPlace(p)){a.foundPlace=unlockScore(a,"place");messages.push("Sijainti oikein!")}else{a.wrongPlace++;messages.push("Sijainti ei vielä täsmää.")}}
 if(a.foundTime===null&&a.timeText){if(a.timeText===correctTime(p)){a.foundTime=unlockScore(a,"time");messages.push("Ajanjakso oikein!")}else{a.wrongTime++;messages.push("Ajanjakso ei vielä täsmää.")}}
 if(a.foundPlace!==null&&a.foundTime!==null){
 S.records[p.id]={unlocked:true,unlockPlace:a.foundPlace,unlockTime:a.foundTime,unlockedAt:new Date().toISOString(),replays:0,latest:null,history:[],seen:[]};
 if(!packCode(p.id))S.codes[freeCode()]=p.id;
 earn("unlock:"+p.id,10);newRun(p.id,false);toast("Koordinaatit vahvistettu! +10 ◆");go("hub");
 }else{a.message=messages.join(" ")||"Valitse ainakin toinen koordinaatti.";save();render()}
};
hint=function(){let a=S.active,p=byId(a?.id);if(a&&a.hint<p.clues.length-1){a.hint++;a.message="Uusi havainto vastaanotettu.";save();render()}};
const legacyMap=mapQuestion;
mapQuestion=function(p){
 if(!newSave())return legacyMap(p);
 if(p.id==="p-39a")return {...legacyMap(p),ask:"Merkitse Helsinki Suomen kartalle.",answerLabel:"Helsinki",mapRadius:160,view:[62,25,8],mapStyle:"borders"};
 if(p.id==="p-4bb")return {...legacyMap(p),ask:"Merkitse maantieteellinen etelänapa.",answerLabel:"Etelänapa",mapRadius:300,view:[-75,0,2],mapStyle:"polar"};
 if(p.id==="p-9d8")return {...legacyMap(p),ask:"Merkitse Mariaanien haudan lähialue.",answerLabel:"Challengerin syvänne",mapRadius:600,view:[12,140,3]};
 return {...legacyMap(p),ask:"Merkitse "+p.title+" kartalle.",answerLabel:p.title,mapRadius:500,view:[p.coords[0],p.coords[1],3],mapStyle:"borders"};
};
pool=function(p){return p.coords?[...p.questions,mapQuestion(p)]:p.questions};
function freshPool(p){
 // For new journeys favor distinct facts; map tasks are curated, not repeats of clue answers where alternatives exist.
 let all=p.questions.filter(q=>!q.retired);
 if(p.id==="p-4bb")all=all.filter(q=>!["p-4bb-05"].includes(q.id));
 if(p.coords&&!all.some(q=>q.type==="map"))all.push({...legacyMap(p),id:p.id+"-map"});
 return all;
}
function newRun(id,replay){
 let p=byId(id),r=record(id);if(!r?.unlocked)return;
 if(replay){if(r.latest===null||S.active)return;if(r.replays>=2&&!spend(RETRY_COST))return;r.replays++}
 let all=freshPool(p),unseen=shuffle(all.filter(q=>!r.seen.includes(q.id))),seen=shuffle(all.filter(q=>r.seen.includes(q.id))),list=[...unseen,...seen],count=Math.min(list.length,p.special?8:10);
 let selected=[], candidates=unseen.length>=count?unseen:list;
 // Diverse formats, with unused questions taking priority whenever possible.
 for(const type of ["map","anim","image","number","order","open","multi","choice"]){
 let q=candidates.find(q=>!selected.includes(q)&&(type==="anim"?q.anim:type==="image"?q.image:q.type===type));if(q&&selected.length<count)selected.push(q)
 }
 selected.push(...list.filter(q=>!selected.includes(q)).slice(0,count-selected.length));
 let run={id,mode:"run",layout:2,special:p.special||null,replay,questions:shuffle(selected).map(q=>q.id),qi:0,quizPoints:0,quizAnswers:[],inQuiz:false,qstate:null,games:{},mini:null,scannerUsed:false,scans:0,challengeOpen:false,challenge:null,started:new Date().toISOString()};
 S.active=run;save();
}
openDest=function(id){
 if(S.active){if(S.active.id===id)go(runView());else toast("Suorita keskeneräinen matka ensin.");return}
 let r=record(id),p=byId(id);if(!r?.unlocked)return;
 if(r.latest===null){newRun(id,false);return go("hub")}
 let fee=typeof replayFee07==="function"?replayFee07(r):RETRY_COST;
 el("app").insertAdjacentHTML("beforeend",'<div class="modal" id="detail-modal"><div class="panel stack"><div class="row"><h2>'+p.icon+' '+esc(p.title)+'</h2>'+btn("×","close-modal","secondary iconbtn")+'</div><p>Tunnistus: '+(r.unlockPlace+r.unlockTime)+'/200 p</p><p>Viimeisin tutkimus: <strong>'+r.latest+'/800 p</strong></p><p>'+(fee?"Uusintamatka: ◆ "+fee+" (saldo "+S.wallet+")":"Ilmaisia uusintoja jäljellä: "+(2-r.replays))+'</p><div class="feedback bad">Uusi tulos korvaa vanhan myös, jos pisteet laskevat. Uusinta kulutetaan aloitettaessa, mutta sitä voi jatkaa myöhemmin.</div>'+btn("Aloita riskillinen uusinta"+(fee?" · ◆ "+fee:""),"replay:"+id,"gold full",!!fee&&S.wallet<fee)+btn("Sulje","close-modal","secondary full")+'</div></div>');
};
hub=function(){
 if(!newSave())return legacy.hub();
 let a=S.active,p=byId(a.id),r=record(a.id),done=a.qi>=a.questions.length,gdone=a.challenge?.score!=null,score=a.quizPoints+(a.challenge?.score||0),spec=SPECIAL[a.special];
 return back("← Matkapäiväkirja","nav:home")+'<section class="missionhero '+p.theme+'" data-icon="'+p.icon+'"><div class="eyebrow">'+(a.replay?"Uusintamatka":"Arkisto avattu")+' · '+esc(p.era)+'</div><h1>'+esc(p.title)+' <span class="small">'+esc(p.subtitle)+'</span></h1><p>'+esc(p.story)+'</p></section><div class="stats"><div class="stat"><strong>'+(r.unlockPlace+r.unlockTime)+'/200</strong><span>Tunnistus</span></div><div class="stat"><strong>'+score+'/800</strong><span>Tämän matkan tulos</span></div><div class="stat"><strong>'+a.qi+'/'+a.questions.length+'</strong><span>Tehtävää</span></div></div>'+(a.replay?'<div class="feedback bad">Uusi tutkimustulos korvaa vanhan '+r.latest+'/800 p.</div>':"")+'<section class="section panel stack"><div class="row"><div><h2>Tietotutkimus</h2><small>'+a.qi+'/'+a.questions.length+' tehtävää · '+a.quizPoints+'/'+quizMax(a)+' p</small></div>'+badge(done?"Valmis":"Kesken",done?"good":"")+'</div>'+bar(a.qi,a.questions.length)+btn(done?"Tutkimus valmis":a.qi?"Jatka tehtäviin":"Aloita tietotutkimus","quiz-start","full",done)+'</section>'+(spec?'<section class="section panel stack"><div class="row"><h2>'+spec.name+'</h2>'+badge(gdone?a.challenge.score+"/200 p":"Max 200 p","gold")+'</div><p>'+spec.desc+'</p>'+btn(gdone?"Haaste suoritettu":a.challenge?"Jatka haastetta":"Aloita haaste","challenge-start","secondary full",gdone)+'</section>':"")+'<section class="section panel stack"><h2>Tallenna matka</h2><p>Valmistele tutkimus ennen paluuta aikakoneeseen.</p>'+btn("Palaa aikakoneeseen","finish","full",!done||!!a.special&&!gdone)+'</section>';
};
function numericScore(n,q){
 let d=Math.abs(n-q.answer);if(d===0)return 50;
 let full=q.tolerance||0;
 // Approximate estimates get full points inside tolerance; hard cutoff beyond 2.5 × tolerance.
 if(full>0&&d<=full)return 50;
 let year=/minä vuonna|vuonna eaa|vuosiluku/.test(q.ask.toLowerCase());
 let cutoff=full>0?Math.max(full*2.5,full+1):year?8:Math.abs(q.answer)>=20?Math.max(3,Math.abs(q.answer)*0.1):Math.max(2,Math.abs(q.answer)*0.35);
 if(d>=cutoff)return 0;
 return Math.max(0,Math.round(50*(cutoff-d)/(cutoff-full)));
}
function bodyRadius(q){return q.planet==="moon"?1737.4:6371}
function geoDistance(a,b,q){return dist(a,b)*bodyRadius(q)/6371}
function mapScore(d,q){let far=q.mapRadius||500,near=Math.max(2,far*0.05);return d<=near?50:d>=far?0:Math.round(50*(far-d)/(far-near))}
quiz=function(){
 if(!newSave())return legacy.quiz();
 let a=S.active,p=byId(a.id),q=currentQ();if(!q)return hub();let s=makeQ(),answered=!!s.feedback,revealed=answered&&![3,4].includes(a.layout),max=qBudget(a),cap=s.scan?Math.floor(max/2):max;
 let phase04=a.layout===5?(a.qi<a.knowledgeCount05?{label:"Tietokysymykset",index:a.qi,count:a.knowledgeCount05}:{label:"Kuva- ja karttatehtävät",index:a.qi-a.knowledgeCount05,count:a.questions.length-a.knowledgeCount05}):a.layout===4?(a.qi<a.imageCount04?{label:"Kuvatunnistus",index:a.qi,count:a.imageCount04}:{label:"Havaintotehtävät",index:a.qi-a.imageCount04,count:a.questions.length-a.imageCount04}):null;
 let typeLabel=q.historical09?"Historiallinen kartta":q.visualMode06==="odd"?"Etsi poikkeava kuva":q.visualMode06==="match"?"Valitse oikea kuva":q.anim?"Animaatio":q.visual04||q.visualOptions05||q.image?"Kuvatunnistus":{choice:"Monivalinta",multi:"Valitse kaikki oikeat",open:"Avoin vastaus",number:"Lukuarvaus",order:"Järjestä",map:"Karttatehtävä"}[q.type],controls="";
 if(q.type==="choice"||q.type==="multi"){controls='<div class="choices '+(q.visualOptions05?"visual-choices05":"")+'">'+s.options.map((o,i)=>'<button class="choice '+(s.selected.includes(o)?"selected ":"")+(revealed&&(Array.isArray(q.answer)?q.answer.includes(o):q.answer===o)?"correct":revealed&&s.selected.includes(o)?"wrong":"")+'" data-a="select:'+i+'" '+(answered?"disabled":"")+'>'+(q.visualOptions05?'<span class="option-letter05">'+String.fromCharCode(65+i)+'</span><img src="'+esc(q.visualOptions05[o])+'" alt="Kuvavaihtoehto '+String.fromCharCode(65+i)+'">'+(revealed?'<span class="image-label06">'+esc(q.optionLabels05?.[o]||o)+'</span>':""):''+esc(o))+'</button>').join("")+'</div>'}
 if(q.type==="open"||q.type==="number")controls='<div class="inputrow"><label for="answer">'+(q.type==="number"?"Lukuarvo (desimaalipilkku käy)":"Kirjoita vastaus")+'</label><input id="answer" type="text" '+(q.type==="number"?'inputmode="decimal"':"")+' autocomplete="off" value="'+esc(s.value)+'" '+(answered?"disabled":"")+'></div>';
 if(q.type==="order")controls='<div class="choices">'+s.options.map((o,i)=>'<div class="choice order"><span>'+(i+1)+'. '+esc(o)+'</span><div class="orderbuttons"><button data-a="order:'+i+':-1" '+(i===0||answered?"disabled":"")+'>↑</button><button data-a="order:'+i+':1" '+(i===s.options.length-1||answered?"disabled":"")+'>↓</button></div></div>').join("")+'</div>';
 if(q.type==="map")controls=mapMarkup(q,s);
 let free=completed()>=1&&(a.scans||0)<(S.upgrades.scanner?2:1),canScan=!answered&&!s.scan&&completed()>=1&&["choice","open"].includes(q.type);
 let answerText=q.type==="map"?q.answerLabel||p.title:Array.isArray(q.answer)?q.answer.join(q.type==="order"?" → ":", "):q.optionLabels05?.[q.answer]||q.answer;
 return back("← Tehtävävalikko","hub")+'<div class="row"><div><div class="eyebrow">'+esc(p.title)+' · '+(phase04?phase04.label:'Tietotutkimus')+'</div><h2>Tehtävä '+(phase04?phase04.index+1:a.qi+1)+'/'+(phase04?phase04.count:a.questions.length)+'</h2></div>'+badge(phase04?"Max "+(Math.floor(quizMax(a)* (a.layout===5?(a.qi<a.knowledgeCount05?a.knowledgeCount05:a.questions.length):a.qi<a.imageCount04?a.imageCount04:a.questions.length)/a.questions.length)-(a.layout===5&&a.qi>=a.knowledgeCount05?Math.floor(quizMax(a)*a.knowledgeCount05/a.questions.length):a.layout===4&&a.qi>=a.imageCount04?Math.floor(quizMax(a)*a.imageCount04/a.questions.length):0))+" p":[3,4,5].includes(a.layout)?"Max "+quizMax(a)+" p":a.quizPoints+"/"+quizMax(a)+" p","gold")+'</div>'+bar(phase04?phase04.index:a.qi,phase04?phase04.count:a.questions.length)+'<section class="section panel stack"><div class="row">'+badge(typeLabel)+'<small>Max '+cap+' p</small></div><h2>'+esc(q.ask)+'</h2>'+(q.image?'<img class="quizphoto" src="'+esc(q.image)+'" alt="'+(q.id.includes("-v12-")?"Havainnollistava tehtäväkaavio":"Tunnistettava kuva")+'">'+(q.id.includes("-v12-")?'<button type="button" class="btn secondary smallbtn" data-diagram12>Suurenna kaavio</button>':"")+'<small>'+esc(q.imageNote05||"Aito arkistokuva")+' · lähde '+([3,4].includes(a.layout)?"matkan lopuksi":"vastauksen jälkeen")+'</small>':"")+(q.illustration14?'<small>Chronatlas · tekoälyllä luodut havainnekuvat, eivät arkistokuvia</small>':"")+(q.historical09?btn("Suurenna kartta","history09-zoom","secondary full"):"")+(q.visual04&&typeof visualMarkup04==='function'?visualMarkup04(q):"")+(q.anim?'<canvas id="fact-animation" width="640" height="330" aria-label="Havainnollistava animaatio"></canvas>'+btn("Toista animaatio","animate","secondary smallbtn")+'<small>Kaaviollinen havainnollistus, ei aito videotallenne.</small>':"")+controls+(!answered?btn("Lukitse vastaus","answer","full"):"")+(canScan?btn(free?"Käytä arkistoskanneria (½ pisteistä)":"Lisäskannaus ◆ "+SCAN_COST+" (½ pisteistä)",free?"scan":"paid-scan","secondary full",!free&&S.wallet<SCAN_COST):"")+(!answered&&s.scan&&q.type==="open"?'<div class="feedback">Vastaus alkaa kirjaimella <strong>'+esc(q.answer[0][0].toUpperCase())+'</strong></div>':"")+(answered&&[3,4].includes(a.layout)?'<div class="feedback"><strong>Vastaus lukittu.</strong><p>Tulos, oikea vastaus ja lähde avautuvat vasta matkan lopuksi.</p></div>'+btn(phase04&&phase04.index===phase04.count-1?"Päätä osio":a.qi===a.questions.length-1?"Päätä havaintotehtävät":"Seuraava tehtävä →","qnext","full"):answered?'<div class="feedback '+(s.feedback.score?"good":"bad")+'"><strong>+'+s.feedback.score+' / '+cap+' p · '+(s.feedback.score===cap?"Oikein!":s.feedback.score?"Osittain oikein":"Ei aivan.")+'</strong><div><b>Vastaus:</b> '+esc(answerText)+'</div>'+(q.type==="map"?'<div><b>Etäisyys:</b> '+points(s.feedback.distance??geoDistance(s.pin,q.answer,q))+' km</div>':"")+'<p>'+esc(q.explain)+'</p>'+((q.visualOptions05&&typeof imageCredits06==='function')?imageCredits06(q):"")+'<div class="factlinks">Lähde: '+source(q.source)+(q.image?' · <a href="'+esc(q.imageSource)+'" target="_blank" rel="noopener noreferrer">'+esc(q.credit)+'</a>':"")+'</div></div>'+btn(phase04&&phase04.index===phase04.count-1?"Päätä osio":a.qi===a.questions.length-1?"Päätä tietotutkimus":"Seuraava tehtävä →","qnext","full"):"")+'</section>';
}
answer=function(){
 if(!newSave())return legacy.answer();
 let a=S.active,q=currentQ(),s=makeQ(),base=0,distance=null;if(!q||s.feedback)return;
 if(q.type==="choice"){if(!s.selected.length)return toast("Valitse vastaus.");base=s.selected[0]===q.answer?50:0}
 if(q.type==="multi"){if(!s.selected.length)return toast("Valitse ainakin yksi vaihtoehto.");let ok=s.selected.filter(x=>q.answer.includes(x)).length;base=Math.round(50*clamp((ok-(s.selected.length-ok))/q.answer.length,0,1))}
 if(q.type==="open"){if(!s.value.trim())return toast("Kirjoita vastaus.");base=answersMatch(s.value,q.answer)?50:0}
 if(q.type==="number"){let n=Number(s.value.trim().replace(/\s/g,"").replace(",","."));if(!s.value.trim()||!Number.isFinite(n))return toast("Anna lukuarvo.");base=numericScore(n,q)}
 if(q.type==="order"){base=Math.round(50*s.options.filter((x,i)=>x===q.answer[i]).length/q.answer.length)}
 if(q.type==="map"){if(!s.pin)return toast("Merkitse paikka kartalle.");distance=geoDistance(s.pin,q.answer,q);base=mapScore(distance,q);if(![3,4].includes(a.layout))s.view=null}
 if(s.scan)base=Math.min(base,25);
 let score=Math.round(base*qBudget(a)/50);if(s.scan)score=Math.min(score,Math.floor(qBudget(a)/2));
 s.feedback={score,base,distance};a.quizPoints+=score;a.quizAnswers.push([3,4,5].includes(a.layout)?{id:q.id,score,base,distance,cap:qBudget(a),response:q.type==="map"?s.pin:q.type==="order"?s.options:s.selected.length?s.selected:s.value}: {id:q.id,score});let r=record(a.id);if(!r.seen.includes(q.id))r.seen.push(q.id);if(![3,4,5].includes(a.layout))S.knowledge[q.id]={pack:a.id,learnedAt:S.knowledge[q.id]?.learnedAt||new Date().toISOString(),best:Math.max(base,S.knowledge[q.id]?.best||0)};save();render();
};
scan=function(paid=false){
 if(!newSave())return legacy.scan();
 let a=S.active,q=currentQ(),s=makeQ();if(s.feedback||s.scan||completed()<1||!["choice","open"].includes(q.type))return;
 let free=(a.scans||0)<(S.upgrades.scanner?2:1);if(!free&&(!paid||!spend(SCAN_COST)))return;if(free)a.scans=(a.scans||0)+1;
 s.scan=true;if(q.type==="choice"){s.options=shuffle([q.answer,...shuffle(s.options.filter(o=>o!==q.answer)).slice(0,1)]);s.selected=[]}save();render();
};
finish=function(){
 if(!newSave())return legacy.finish();
 let a=S.active;if(a.qi!==a.questions.length||a.special&&a.challenge?.score==null)return;
 let r=record(a.id),old=r.latest,g=a.challenge?.score||0,score=a.quizPoints+g;
 r.latest=score;r.history.push({score,quiz:a.quizPoints,games:a.special?{[a.special]:g}:{},at:new Date().toISOString(),rules:2});
 let earned=earn("clear:"+a.id,20);if(completed()>=3)earned+=earn("milestone:3",20);if(completed()>=6)earned+=earn("milestone:6",30);
 S.lastResult={id:a.id,old,score,quiz:a.quizPoints,game:g,replay:a.replay,earned};S.active=null;save();go("result");
};
result=function(){let h=legacy.result();if(S.lastResult?.earned)h=h.replace("Arkistotiedot säilyvät myös uusinnassa.","Arkistotiedot säilyvät myös uusinnassa. <br>◆ +"+S.lastResult.earned+" aikakristallia.");return h.replace("Minipelit","Kohdehaaste")};
settings=function(){return legacy.settings().replace("0.1.0","0.2.0").replace("Kartta:","Kartta:").replace("Kuvat on pakattu offline-käyttöön.","Kuvat ja kartat on pakattu offline-käyttöön. Kuun pintakartta: NASA Scientific Visualization Studio. Kohteiden kuvitukset ovat taiteellisia, eivät historiallisia valokuvia.")};
/* Maps: equirectangular image, touch/pinch, actual geographic coordinate conversion. */
const IMAGES={};
function imageAsset(path,onload){let img=IMAGES[path];if(!img){img=new Image();IMAGES[path]=img;img.src=path}if(img.complete&&img.naturalWidth)onload(img);else img.addEventListener("load",()=>onload(img),{once:true})}
function mapMarkup(q,s){
 return '<div class="map-tools row">'+btn("−","mapzoom:out","secondary smallbtn")+btn("+","mapzoom:in","secondary smallbtn")+btn("Palauta näkymä","mapreset","secondary smallbtn")+'</div><canvas id="map02" width="1000" height="500" tabindex="0" aria-label="Nimetön kartta, valitse paikka. Nuolinäppäimillä tai kosketuksella."></canvas><div class="row"><small id="map-status">'+(s.pin?"Paikka merkitty":"Napauta paikkaa. Raahaa tai nipistä zoomataksesi.")+'</small><small id="map-zoom"></small></div><small>'+(q.planet==="moon"?"Pintakartta: NASA SVS.":S.active?.layout===5&&q.mapStyle!=="polar"?"Nimetön nykykartta: Natural Earth (ei historiallisia rajoja).":"Nimetön nykykartta: Wikimedia Commons. (Ei historiallisia rajoja.)")+'</small>';
}
let mapController=null;
setupMap=function(){
 if(!newSave())return legacy.setupMap();
 let canvas=el("map02"),q=currentQ(),s=S.active.qstate;if(!canvas)return;
 let polar=q.mapStyle==="polar";if(polar){canvas.width=700;canvas.height=700}let W=canvas.width,H=canvas.height,spanX=polar?180:360,spanY=180,ctx=canvas.getContext("2d"),answered=!!s.feedback,showAnswer=answered&&![3,4].includes(S.active.layout);
 let img=null,view=s.view?{...s.view}:initialMapView(q,s);
 let path=polar?"assets/south-polar.png":q.planet==="moon"?"assets/moon-map.jpg":S.active?.layout===5?(q.mapStyle==="political"?"assets/borders05.png":"assets/coast05.png"):"assets/world-hi.png";
 function bound(){view.z=clamp(view.z,1,16);let hw=spanX/2/view.z,hh=spanY/2/view.z;view.lon=clamp(view.lon,-spanX/2+hw,spanX/2-hw);view.lat=clamp(view.lat,-90+hh,90-hh)}
 function toPlane(co){if(!polar)return co;let r=co[0]+90,a=co[1]*Math.PI/180;return [r*Math.cos(a),r*Math.sin(a)]} function project(coord){let co=toPlane(coord);return [W/2+(co[1]-view.lon)*W*view.z/spanX,H/2-(co[0]-view.lat)*H*view.z/spanY]}
 function planeAt(x,y){return [view.lat+(H/2-y)*spanY/H/view.z,view.lon+(x-W/2)*spanX/W/view.z]} function inverse(x,y){let [lat,lon]=planeAt(x,y);if(polar){let r=Math.min(90,Math.hypot(lat,lon));return [-90+r,Math.atan2(lon,lat)*180/Math.PI]}return [clamp(lat,-90,90),clamp(lon,-180,180)]}
 function draw(){
  bound();ctx.fillStyle="#153343";ctx.fillRect(0,0,W,H);
  if(img){let nw=img.naturalWidth,nh=img.naturalHeight,sw=nw/view.z,sh=nh/view.z,sx=(view.lon+spanX/2)/spanX*nw-sw/2,sy=(90-view.lat)/180*nh-sh/2;ctx.drawImage(img,sx,sy,sw,sh,0,0,W,H)}
  if(showAnswer&&s.pin){let a=project(s.pin),b=project(q.answer);ctx.strokeStyle="#ffe19c";ctx.lineWidth=3;ctx.setLineDash([9,7]);ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();ctx.setLineDash([])}
  function pin(co,color){let [x,y]=project(co);ctx.beginPath();ctx.arc(x,y,10,0,Math.PI*2);ctx.strokeStyle="#fff";ctx.lineWidth=3;ctx.fillStyle=color;ctx.fill();ctx.stroke()}
  if(s.pin)pin(s.pin,"#ec9851");
  if(showAnswer)pin(q.answer,"#14d59b");
  if(el("map-status"))el("map-status").textContent=showAnswer?"Oranssi: vastauksesi · vihreä: oikea":s.pin?"Valinta: "+s.pin.map(v=>v.toFixed(2)+"°").join(", "):"Napauta paikkaa. Raahaa tai nipistä zoomataksesi.";
  if(el("map-zoom"))el("map-zoom").textContent=view.z.toFixed(1)+"×";
 }
 function persist(){s.view={...view};save()}
 function actual(e){let r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]}
 function zoom(f,x=W/2,y=H/2){let before=planeAt(x,y);view.z=clamp(view.z*f,1,16);view.lon=before[1]-(x-W/2)*spanX/W/view.z;view.lat=before[0]+(y-H/2)*spanY/H/view.z;bound();draw();persist()}
 let fingers=new Map(),moving=false,start=null,previousDistance=0;
 canvas.addEventListener("pointerdown",e=>{canvas.setPointerCapture(e.pointerId);let xy=actual(e);fingers.set(e.pointerId,xy);if(fingers.size===1){start=xy;moving=false}else{moving=true;let [a,b]=fingers.values();previousDistance=Math.hypot(a[0]-b[0],a[1]-b[1])}});
 canvas.addEventListener("pointermove",e=>{if(!fingers.has(e.pointerId))return;let last=fingers.get(e.pointerId),xy=actual(e);fingers.set(e.pointerId,xy);if(fingers.size===2){let [a,b]=fingers.values(),d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(previousDistance>0&&d>0)zoom(d/previousDistance,(a[0]+b[0])/2,(a[1]+b[1])/2);previousDistance=d;moving=true}else{if(start&&Math.hypot(xy[0]-start[0],xy[1]-start[1])>9)moving=true;if(moving){view.lon-=(xy[0]-last[0])*spanX/W/view.z;view.lat+=(xy[1]-last[1])*spanY/H/view.z;draw()}}});
 function end(e){let xy=actual(e);if(fingers.size===1&&!moving&&!answered&&e.type!=="pointercancel"){s.pin=inverse(...xy);draw()}fingers.delete(e.pointerId);if(!fingers.size){persist();moving=false;start=null}previousDistance=0}
 canvas.addEventListener("pointerup",end);canvas.addEventListener("pointercancel",end);
 canvas.addEventListener("wheel",e=>{e.preventDefault();zoom(e.deltaY<0?1.25:0.8,...actual(e))},{passive:false});
 canvas.addEventListener("keydown",e=>{if(answered||!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter"].includes(e.key))return;e.preventDefault();let pin=s.pin?[...s.pin]:[view.lat,view.lon],step=2/view.z;if(e.key==="ArrowUp")pin[0]+=step;if(e.key==="ArrowDown")pin[0]-=step;if(e.key==="ArrowRight")pin[1]+=step;if(e.key==="ArrowLeft")pin[1]-=step;s.pin=[clamp(pin[0],-90,90),clamp(pin[1],-180,180)];draw();persist()});
 mapController={zoom:f=>zoom(f),reset:()=>{view=initialMapView(q,s);draw();persist()}};
 draw();imageAsset(path,i=>{img=i;draw()});
}
function initialMapView(q,s){
 if(q.mapStyle==="polar")return {lat:0,lon:0,z:1};
 if(s.feedback&&s.pin&&![3,4].includes(S.active?.layout)){let a=s.pin,b=q.answer,lat=(a[0]+b[0])/2,lon=(a[1]+b[1])/2,z=Math.min(16,Math.max(1,Math.min(130/Math.max(1,Math.abs(a[0]-b[0])),270/Math.max(1,Math.abs(a[1]-b[1])))));return {lat,lon,z}}
 let p=byId(S.active?.id);let v=q.view|| (q.id.endsWith("-map")&&p?.coords?[Math.round(p.coords[0]/10)*10,Math.round(p.coords[1]/10)*10,p.id==="p-39a"?8:2]:[0,0,1]);return {lat:v[0],lon:v[1],z:v[2]};
}
/* Atlas: orthographic spherical projection using the geographic map as texture.
   Marker positions use the same projection. Only discovered coordinates are shown. */
let globePlanet="earth",globeLat=20,globeLon=10,timelineMode="all",globeControl=null;
const visited=()=>PACKS.filter(p=>record(p.id)?.unlocked);
const yr=y=>y<0?Math.abs(y)+" eaa.":String(y);
function timeline(){
 let list=visited().sort((a,b)=>a.timeline[0]-b.timeline[0]);
 if(timelineMode==="modern")list=list.filter(p=>p.timeline[1]>=1800);
 if(!list.length)return '<p class="emptymsg">Ei löydettyjä kohteita tällä aikavälillä.</p>';
 let start=timelineMode==="modern"?1800:Math.min(...list.map(p=>p.timeline[0]));let end=timelineMode==="modern"?2026:Math.max(...list.map(p=>p.timeline[1]));if(end===start){start-=10;end+=10}
 let range=end-start,px=y=>clamp((y-start)/range*100,0,100);
 let step=range>1500?500:range>600?200:range>250?100:range>100?25:range>30?10:5,first=Math.ceil(start/step)*step;
 let ticks=[];for(let y=first;y<=end;y+=step)ticks.push(y);
 return '<div class="timeline-scroll"><div class="timeline-inner"><div class="time-axis"><div class="axis-line"></div>'+ticks.map(y=>'<span style="left:'+px(y)+'%">'+yr(y)+'</span>').join("")+'</div>'+list.map(p=>{let [a,b]=p.timeline,x=px(a),w=px(b)-x;return '<div class="time-row"><button data-a="atlas-point:'+p.id+'" class="time-label">'+p.icon+' '+esc(p.title)+'<small>'+ (a===b?yr(a):yr(a)+" – "+yr(b))+'</small></button><div class="time-track">'+(a===b?'<button class="time-dot" style="--cat09:'+(window.atlasColor09?window.atlasColor09(p):"#68dfc8")+';left:'+x+'%" data-a="atlas-point:'+p.id+'" aria-label="'+esc(p.title)+'"></button>':'<button class="time-span" style="--cat09:'+(window.atlasColor09?window.atlasColor09(p):"#68dfc8")+';left:'+x+'%;width:'+Math.max(1,w)+'%" data-a="atlas-point:'+p.id+'" aria-label="'+esc(p.title)+'"></button>')+'</div></div>'}).join("")+'</div></div>';
}
function atlas(){
 let list=visited(),planetList=list.filter(p=>globePlanet==="moon"?!!p.lunarCoords||p.planet==="moon":!!p.coords);
 return '<div class="row"><div><div class="eyebrow">Matkahistoria</div><h1>Atlas</h1></div>'+badge(list.length+" löydettyä","good")+'</div><section class="section panel stack"><div class="row"><h2>3D-kartta</h2><div class="seg">'+btn("Maa","planet:earth",globePlanet==="earth"?"smallbtn":"secondary smallbtn")+btn("Kuu","planet:moon",globePlanet==="moon"?"smallbtn":"secondary smallbtn")+'</div></div><canvas id="globe" width="420" height="420" aria-label="Pyöritettävä pallokartta"></canvas><div class="row globe-controls">'+btn("←","globerot:left","secondary smallbtn")+btn("↑","globerot:up","secondary smallbtn")+btn("↓","globerot:down","secondary smallbtn")+btn("→","globerot:right","secondary smallbtn")+'</div><small>Raahaa palloa sormella. Valitse matka alla, jolloin pallo kääntyy kohteeseen.</small><div class="mission-list">'+(planetList.map(p=>'<button class="atlas-place" data-a="atlas-point:'+p.id+'"><span>'+p.icon+' '+esc(p.title)+'</span><small>'+esc(p.subtitle)+' · '+(record(p.id).history.length?"✓":"Tutkimatta")+'</small></button>').join("")||'<p class="emptymsg">Ei löydettyjä kohteita vielä.</p>')+'</div></section><section class="section panel stack"><div class="row"><h2>Aikajana</h2><div class="seg">'+btn("Kaikki","timeline:all",timelineMode==="all"?"smallbtn":"secondary smallbtn")+btn("1800–","timeline:modern",timelineMode==="modern"?"smallbtn":"secondary smallbtn")+'</div></div><small>● Yksittäinen ajankohta · ▬ pidempi tutkimusjakso. Vieritä sivulle.</small>'+timeline()+'</section>';
}
function orthographic(lat,lon,centerLat,centerLon){
 let r=Math.PI/180,phi=lat*r,delta=(lon-centerLon)*r,c=centerLat*r;
 return [Math.cos(phi)*Math.sin(delta),Math.cos(c)*Math.sin(phi)-Math.sin(c)*Math.cos(phi)*Math.cos(delta),Math.sin(c)*Math.sin(phi)+Math.cos(c)*Math.cos(phi)*Math.cos(delta)];
}
function setupGlobe(){
 let canvas=el("globe");if(!canvas)return;let ctx=canvas.getContext("2d"),w=canvas.width,h=canvas.height,R=Math.min(w,h)*0.43*(window.atlasZoom09||1),cx=w/2,cy=h/2,texture=null,texW=0,texH=0,frame=0,pointsOn=[],layer=document.createElement("canvas");layer.width=w;layer.height=h;let lc=layer.getContext("2d"),pixels=lc.createImageData(w,h);
 function draw(){
  frame=0;ctx.clearRect(0,0,w,h);let D=ctx.createRadialGradient(cx,cy,R*.7,cx,cy,R*1.12);D.addColorStop(0,"#082333");D.addColorStop(.85,"#12536a50");D.addColorStop(1,"#08131c00");ctx.fillStyle=D;ctx.fillRect(0,0,w,h);
  const c=globeLat*Math.PI/180,l=globeLon*Math.PI/180,sc=Math.sin(c),cc=Math.cos(c);
  if(texture){
   let data=pixels,out=data.data;
   for(let y=Math.max(0,Math.ceil(cy-R));y<Math.min(h,cy+R);y++)for(let x=Math.max(0,Math.ceil(cx-R));x<Math.min(w,cx+R);x++){
    let u=(x-cx)/R,v=(cy-y)/R,rr=u*u+v*v;if(rr>1)continue;let z=Math.sqrt(1-rr),lat=Math.asin(clamp(v*cc+z*sc,-1,1)),lon=l+Math.atan2(u,z*cc-v*sc);
    let tx=((Math.floor((lon/Math.PI+1)*texW/2)%texW)+texW)%texW,ty=clamp(Math.floor((.5-lat/Math.PI)*texH),0,texH-1),si=(ty*texW+tx)*4,di=(y*w+x)*4,shade=.45+.55*Math.max(0,z*.8-u*.3+v*.2);
    out[di]=texture[si]*shade;out[di+1]=texture[si+1]*shade;out[di+2]=texture[si+2]*shade;out[di+3]=255;
   }
   // Draw through secondary canvas so transparent pixels retain the atmosphere.
   lc.putImageData(data,0,0);ctx.drawImage(layer,0,0);
  }else{ctx.fillStyle="#30596c";ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.fill()}
  ctx.strokeStyle="#a6e5f477";ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.stroke();
  pointsOn=[];
  for(const p of visited()){let co=globePlanet==="moon"?p.lunarCoords:p.coords;if(!co||window.atlasMarkerVisible09&&!window.atlasMarkerVisible09(p))continue;let [u,v,z]=orthographic(co[0],co[1],globeLat,globeLon);if(z<0)continue;let x=cx+R*u,y=cy-R*v;if(x<8||x>w-8||y<8||y>h-8)continue;pointsOn.push({p,x,y});ctx.beginPath();ctx.arc(x,y,7,0,Math.PI*2);ctx.fillStyle=window.atlasColor09?window.atlasColor09(p):record(p.id).history.length?"#6ef5d0":"#b2a7a5";ctx.fill();ctx.strokeStyle=record(p.id).history.length?"#eef8ff":"#061522";ctx.lineWidth=record(p.id).history.length?2.5:2;ctx.stroke();ctx.font="bold 12px system-ui";let txt=p.title,ww=ctx.measureText(txt).width;let xx=clamp(x+10,5,w-ww-13),yy=clamp(y-5,16,h-12);ctx.fillStyle="#061522dc";ctx.fillRect(xx-4,yy-13,ww+8,17);ctx.fillStyle="#fbf8ed";ctx.fillText(txt,xx,yy)}
 }
 function queue(){if(!frame)frame=requestAnimationFrame(draw)}
 function rotate(dx,dy){globeLon=((globeLon+dx+180)%360+360)%360-180;globeLat=clamp(globeLat+dy,-89,89);queue()}
 let path=globePlanet==="moon"?"assets/moon-map.jpg":"assets/map08-world.png";
 imageAsset(path,img=>{let t=document.createElement("canvas");let scale=Math.min(1,3200/img.naturalWidth);texW=Math.round(img.naturalWidth*scale);texH=Math.round(img.naturalHeight*scale);t.width=texW;t.height=texH;let c=t.getContext("2d");c.drawImage(img,0,0,texW,texH);try{texture=c.getImageData(0,0,texW,texH).data}catch(e){console.warn(e)}queue()});
 let drag=null;
 canvas.addEventListener("pointerdown",e=>{canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,moved:false}});
 canvas.addEventListener("pointermove",e=>{if(!drag)return;if(Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)>4)drag.moved=true;if(drag.moved)rotate(-(e.clientX-drag.x)*.6/(window.atlasZoom09||1),(e.clientY-drag.y)*.6/(window.atlasZoom09||1));drag.x=e.clientX;drag.y=e.clientY});
 canvas.addEventListener("pointerup",e=>{if(drag&&!drag.moved){let r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*w/r.width,y=(e.clientY-r.top)*h/r.height,p=pointsOn.find(v=>Math.hypot(v.x-x,v.y-y)<14);if(p)openDest(p.p.id)}drag=null});canvas.addEventListener("pointercancel",()=>drag=null);
 globeControl={rotate};draw();
}
function pointAtlas(id){let p=byId(id);if(!p||!record(id)?.unlocked)return;let coords=p.lunarCoords||p.coords;globePlanet=p.lunarCoords||p.planet==="moon"?"moon":"earth";if(coords){globeLat=clamp(coords[0],-89,89);globeLon=coords[1]}render()}
/* Context-specific one-off challenges, each worth 200 points. */
const SPECIAL={
 geometry:{name:"Varjojen geometria",desc:"Ratkaise muinaisen geometrian mittauspulma kolmella mittauksella.",source:["NOAA","https://oceanservice.noaa.gov/education/tutorial_geodesy/geo02_hist.html"]},
 tar:{name:"Tervan tie",desc:"Museon historiallinen työvaihepalapeli – tunnista raaka-aine ja järjestä kuvatut vaiheet.",source:["Metsähallitus, Hossa pähkinänkuoressa","https://julkaisut.metsa.fi/wp-content/uploads/sites/2/2021/03/hossa-pahkinankuoressa-oppaanopas.pdf#page=24"]},
 sugoroku:{name:"Sugoroku",desc:"Edo-kauden kuvitettujen noppakilpailujen inspiroima alkuperäinen lautapeli. Pelaa tietokonetta vastaan.",source:["National Diet Library","https://www.ndl.go.jp/kaleido/e/entry/12/index.html"]},
 landing:{name:"Kuun laskeutumissimulaatio",desc:"Säädä yksinkertaistetun kuumoduulin laskeutumisnopeutta vuoro kerrallaan. Tämä on fiktiivinen pelimalli, ei todellinen lentosimulaattori.",source:["NASA","https://www.nasa.gov/history/apollo-11-mission-overview/"]}
};
const TAR_STEPS=["Männyn pihkaisen puuaineksen keruu","Kuivatun puuaineksen järjestäminen tervahaudan rakenteeseen","Tervan synty puuaineksen kuumentuessa vähähappisessa ympäristössä","Valmiin tervan talteenotto ja kuljetus"];
const GEO_VALUES=[{d:800,angle:7.2},{d:500,angle:5},{d:1200,angle:10}];
const RACE_JUMPS={4:6,8:5,12:15,17:14};
function startChallenge(){
 let a=S.active;if(!newSave()||!a.special||a.challenge?.score!=null)return;
 if(!a.challenge){let g={type:a.special,score:null};
  if(g.type==="tar"){g.order=shuffle(TAR_STEPS);g.material=""}
  if(g.type==="geometry"){g.problem=shuffle(GEO_VALUES);g.answers=["","",""]}
  if(g.type==="sugoroku"){g.player=0;g.cpu=0;g.turns=0;g.note="Heitä noppaa."}
  if(g.type==="landing"){g.alt=90;g.speed=5;g.fuel=18;g.turns=0;g.note="Laskeutuminen alkaa. Tavoite: kosketus pintaan enintään 2 m/s."}
  a.challenge=g;
 }
 a.inQuiz=false;a.challengeOpen=true;save();go("challenge");
}
function challengeView(){
 let a=S.active,g=a?.challenge;if(!a||!g||!SPECIAL[g.type])return hub();
 let spec=SPECIAL[g.type],done=g.score!==null,h="";
 if(g.type==="tar"){
  h='<p>Valitse tervan valmistuksessa perinteisesti käytetty puulaji.</p><div class="choices">'+["Kuusi","Mänty","Koivu","Haapa"].map(x=>'<button class="choice '+(g.material===x?"selected":"")+'" data-a="tar-material:'+x+'" '+(done?"disabled":"")+'>'+x+'</button>').join("")+'</div><h3>Järjestä historiallinen työnkulku.</h3><div class="choices">'+g.order.map((x,i)=>'<div class="choice order"><span>'+(i+1)+'. '+esc(x)+'</span><div class="orderbuttons"><button data-a="tar-order:'+i+':-1" '+(i===0||done?"disabled":"")+'>↑</button><button data-a="tar-order:'+i+':1" '+(i===3||done?"disabled":"")+'>↓</button></div></div>').join("")+'</div>'+(!done?btn("Tarkista prosessi","special-check","full",!g.material):'<p>Perinteinen suomalainen tervantuotanto käytti erityisesti pihkaista mäntyä. Terva syntyi puuaineksesta, kun sitä kuumennettiin vähähappisissa oloissa.</p>');
 }
 if(g.type==="geometry"){
  h='<div class="geom-visual"><div class="geom-sun">☀</div><div class="geom-world"><i></i><b></b></div></div><p>Oleta pallomainen Maa. Keskuskulmaa vastaava matka on annettu. Laske maapallon ympärysmitta kilometreinä kussakin tapauksessa. Kaava: 360° / kulma × matka.</p>'+g.problem.map((v,i)=>'<div class="inputrow"><label for="geom-'+i+'">'+v.angle+'° vastaa '+v.d+' km</label><input id="geom-'+i+'" data-geom="'+i+'" inputmode="decimal" type="text" value="'+esc(g.answers[i])+'" '+(done?"disabled":"")+'></div>').join("")+(!done?btn("Lukitse mittaukset","special-check","full"):'<p>Oikeat tulokset: '+g.problem.map(v=>points(360/v.angle*v.d)+' km').join(', ')+'.</p>');
 }
 if(g.type==="sugoroku"){
  h='<div class="race-board">'+Array.from({length:20},(_,i)=>'<div class="race-cell '+(i===19?"goal":"")+'"><small>'+(i===0?"Lähtö":i===19?"Maali":i)+'</small><div class="race-tokens">'+(g.player===i?'<b>●</b>':"")+(g.cpu===i?'<b>◆</b>':"")+'</div>'+(RACE_JUMPS[i]?'<small>→ '+RACE_JUMPS[i]+'</small>':"")+'</div>').join("")+'</div><div class="row"><small>● Sinä '+g.player+'</small><small>◆ Vastustaja '+g.cpu+'</small></div><p>Heitot 1–6. Pääset maaliin myös yli menevällä heitolla. Erikoisruudussa siirryt nuolen osoittamaan ruutuun. Molemmat heittävät itsenäiset nopat vuorollaan.</p><div class="feedback">'+esc(g.note)+'</div>'+(!done?btn("Heitä noppa","race-roll","full"):"");
 }
 if(g.type==="landing"){
  h='<div class="landing-field"><div class="landing-height" style="bottom:'+clamp(g.alt,0,90)+'%"><span>▲</span><i></i></div><div class="landing-ground"></div></div><div class="stats"><div class="stat"><strong>'+Math.max(0,g.alt)+'</strong><span>korkeus m</span></div><div class="stat"><strong>'+g.speed+'</strong><span>nopeus m/s alas</span></div><div class="stat"><strong>'+g.fuel+'</strong><span>polttoaine</span></div></div><p>Jokaisella vuorolla painovoima lisää nopeutta 1, sitten jarrutusteho vähentää sitä. Valitse teho 0–3. Vuoro kestää 2 pelisekuntia.</p><div class="feedback">'+esc(g.note)+'</div>'+(!done?'<div class="grid">'+[0,1,2,3].map(x=>btn("Teho "+x,"land:"+x,"secondary full",g.fuel<x)).join("")+'</div>':"");
 }
 return back("← Tehtävävalikko","hub")+'<section class="panel stack"><div class="row"><div><div class="eyebrow">Kohdekohtainen haaste</div><h2>'+spec.name+'</h2></div>'+badge("200 p","gold")+'</div><p>'+spec.desc+'</p>'+h+(done?'<div class="feedback good"><strong>Haaste suoritettu: '+g.score+'/200 p</strong>'+(!g.score?"Kaikki tehtävät eivät aina onnistu – matka voi silti jatkua.":"")+'</div><div class="factlinks">Tausta: '+source(spec.source)+'</div>'+btn("Tallenna haaste","special-done","full"):"")+'</section>';
}
function challengeScore(n){let g=S.active.challenge;g.score=clamp(Math.round(n),0,200);save();render()}
function checkChallenge(){
 let g=S.active?.challenge;if(!g||g.score!==null)return;
 if(g.type==="tar"){if(!g.material)return;challengeScore((g.material==="Mänty"?80:0)+30*g.order.filter((x,i)=>x===TAR_STEPS[i]).length)}
 if(g.type==="geometry"){if(g.answers.some(x=>!String(x).trim()||!Number.isFinite(Number(String(x).replace(",",".")))))return toast("Anna kaikki kolme lukuarvoa.");challengeScore(g.answers.reduce((acc,x,i)=>acc+200/3*clamp(1-Math.max(0,Math.abs(Number(String(x).replace(",","."))-360/g.problem[i].angle*g.problem[i].d)-300)/6000,0,1),0))}
}
function raceRoll(){let g=S.active?.challenge;if(!g||g.type!=="sugoroku"||g.score!==null)return;function step(pos,d){let n=Math.min(19,pos+d);return RACE_JUMPS[n]??n}let a=rnd(6)+1,b=rnd(6)+1;g.player=step(g.player,a);g.turns++;if(g.player===19){g.note="Heitit "+a+". Voitit!";return challengeScore(200)}g.cpu=step(g.cpu,b);g.note="Sinä heitit "+a+", vastustaja "+b+".";if(g.cpu===19){g.note+=" Vastustaja voitti.";return challengeScore(70+Math.round(100*g.player/19))}if(g.turns>=25){g.note+=" Aikaraja.";return challengeScore(60+Math.round(100*g.player/19))}save();render()}
function landTurn(power){let g=S.active?.challenge;if(!g||g.type!=="landing"||g.score!==null||g.fuel<power)return;g.fuel-=power;g.speed=clamp(g.speed+1-power,1,40);g.alt-=g.speed*2;g.turns++;if(g.alt<=0){g.alt=0;g.note=g.speed<=2?"Pehmeä laskeutuminen!":"Liian suuri kosketusnopeus: "+g.speed+" m/s.";return challengeScore(g.speed<=2?200:Math.max(0,200-(g.speed-2)*35))}g.note="Jäljellä "+g.alt+" m korkeutta.";save();render()}
/* Short fact animations, repeatable and silent. All depictions are schematic. */
let animFrame=0,animStart=0;
function setupAnimation(replay=false){
 let canvas=el("fact-animation"),q=currentQ();if(!canvas||!q?.anim)return;
 if(animFrame)cancelAnimationFrame(animFrame);const ctx=canvas.getContext("2d"),w=640,h=330;
 animStart=performance.now();
 const play=replay||S.settings.motion&&!(typeof motionMode08==="function"&&(motionMode08()==="light"||motionMode08()==="auto"&&reduced08()));
 function frame(now){
  if(canvas.isConnected===false)return;
  let t=(now-animStart)/1000,p=clamp(t/5,0,1);if(!play)p=.75;
  let C=(x,y,r,fill)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill()};
  let line=(x,y,x2,y2,c,sw=2)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.strokeStyle=c;ctx.lineWidth=sw;ctx.stroke()};
  ctx.fillStyle="#071420";ctx.fillRect(0,0,w,h);
  for(let i=0;i<32;i++){let x=(i*127+13)%w,y=(i*53+7)%h;C(x,y,1,"#b7d2e080")}
  if(q.anim==="orbit"){
   let a=p*Math.PI*2,x=320+146*Math.cos(a),y=165+125*Math.sin(a);
   ctx.beginPath();ctx.ellipse(320,165,146,125,0,0,Math.PI*2);ctx.strokeStyle="#537991";ctx.stroke();C(320,165,43,"#4599c6");C(315,156,15,"#5da385");C(x,y,27,"#b8bfc7");line(x,y,x-26*Math.cos(a),y-26*Math.sin(a),"#594b3b",5);C(x-18*Math.cos(a),y-18*Math.sin(a),6,"#65737a");
  }
  if(q.anim==="ascent"){
   ctx.fillStyle="#5d6871";ctx.fillRect(0,270,w,60);C(85,300,31,"#4d5961");C(514,320,60,"#505d65");ctx.fillStyle="#d8ab64";ctx.fillRect(272,241,96,26);line(295,265,280,282,"#c6c8c0",5);line(345,265,365,282,"#c6c8c0",5);let y=215-145*p;ctx.fillStyle="#c6d3d9";ctx.fillRect(293,y,54,30);ctx.fillStyle="#426779";ctx.fillRect(306,y+5,28,12);if(p<.95){ctx.beginPath();ctx.moveTo(306,y+30);ctx.lineTo(334,y+30);ctx.lineTo(320,y+50+Math.sin(t*21)*7);ctx.closePath();ctx.fillStyle="#ffd283";ctx.fill()}
  }
  if(q.anim==="polar"){
   C(85,165,53,"#f2c271");for(let y=70;y<280;y+=35)line(148,y,300,y,"#f7d17c66",2);ctx.save();ctx.translate(398,165);ctx.rotate(-.43);C(0,0,90,"#214a68");ctx.save();ctx.beginPath();ctx.arc(0,0,90,0,Math.PI*2);ctx.clip();ctx.rotate(.43);ctx.fillStyle="#537f91";ctx.fillRect(-90,-90,90,180);ctx.restore();line(0,-112,0,112,"#d1e6e9",2);C(0,-84,6,"#ffe49d");let a=p*Math.PI*2;C(15*Math.sin(a),-79-5*Math.cos(a),5,"#79f8cb");ctx.restore();
  }
  if(q.anim==="pressure"){
   let y=55+205*p;const grad=ctx.createLinearGradient(0,38,0,330);grad.addColorStop(0,"#277c9d");grad.addColorStop(1,"#031522");ctx.fillStyle=grad;ctx.fillRect(0,36,w,294);line(0,36,w,36,"#9ce4f2",3);C(320,y,30,"#e1bd81");C(313,y,11,"#345f72");for(let k=0;k<8;k++){let a=k*Math.PI/4;let x=320+Math.cos(a)*(48+p*45),yy=y+Math.sin(a)*(48+p*45);let ex=320+Math.cos(a)*34,ey=y+Math.sin(a)*34;line(x,yy,ex,ey,"#cde9ee",2+p*4);line(ex,ey,ex+10*Math.cos(a+.5),ey+10*Math.sin(a+.5),"#cde9ee",2);line(ex,ey,ex+10*Math.cos(a-.5),ey+10*Math.sin(a-.5),"#cde9ee",2)}
  }
  if(p<1&&play)animFrame=requestAnimationFrame(frame);
 }
 frame(animStart);
}
document.addEventListener("change",e=>{if(S.active?.mode==="unlock"&&["place","year"].includes(e.target.id)){if(e.target.id==="place")S.active.placeText=e.target.value;else S.active.timeText=e.target.value;save()}});
document.addEventListener("input",e=>{if(e.target.dataset.geom!==undefined&&S.active?.challenge?.type==="geometry"){S.active.challenge.answers[+e.target.dataset.geom]=e.target.value;save()}});
document.addEventListener("click",e=>{
 const target=e.target.closest("[data-a]");if(!target||target.disabled||working)return;
 const [action,value,dir]=target.dataset.a.split(":");
 const specialActions=["dial","dialback","dialrandom","dialload","upgrade","paid-hint","paid-scan","mapzoom","mapreset","planet","globerot","timeline","atlas-point","challenge-start","tar-material","tar-order","special-check","race-roll","land","special-done","animate"];
 if(!specialActions.includes(action))return;
 e.stopImmediatePropagation();
 let a=S.active,g=a?.challenge;
 switch(action){
 case "dial":case "dialback":S.dials[+value]=(S.dials[+value]+(action==="dial"?1:7))%8;save();render();break;
 case "dialrandom":S.dials=(typeof ensureSignals13==="function"?freeCode().split("").map(Number):Array.from({length:4},()=>rnd(8)));save();render();break;
 case "dialload":if(packCode(value)){S.dials=packCode(value).split("").map(Number);save();render()}break;
 case "upgrade":if(!S.upgrades.scanner&&spend(40)){S.upgrades.scanner=true;save();render()}break;
 case "paid-hint":if(a?.mode==="unlock"&&a.hint<byId(a.id).clues.length-1&&spend(HINT_COST)){a.freeHints=(a.freeHints||0)+1;hint()}break;
 case "paid-scan":scan(true);break;
 case "mapzoom":mapController?.zoom(value==="in"?1.5:1/1.5);break;
 case "mapreset":mapController?.reset();break;
 case "planet":globePlanet=value;globeLat=20;globeLon=10;render();break;
 case "globerot":globeControl?.rotate(value==="left"?-25:value==="right"?25:0,value==="up"?25:value==="down"?-25:0);break;
 case "timeline":timelineMode=value;render();break;
 case "atlas-point":pointAtlas(value);break;
 case "challenge-start":startChallenge();break;
 case "tar-material":if(g?.type==="tar"&&g.score===null){g.material=value;save();render()}break;
 case "tar-order":if(g?.type==="tar"&&g.score===null){let i=+value,j=i+Number(dir);if(j>=0&&j<g.order.length){[g.order[i],g.order[j]]=[g.order[j],g.order[i]];save();render()}}break;
 case "special-check":checkChallenge();break;
 case "race-roll":raceRoll();break;
 case "land":landTurn(+value);break;
 case "special-done":if(g?.score!=null){a.challengeOpen=false;save();go("hub")}break;
 case "animate":setupAnimation(true);break;
 }
},true);
// Clear challenge-open state when going back to the hub. Avoid surprising resume screens.
const originalGo=go;
go=function(to){if(to==="hub"&&S.active?.challengeOpen){S.active.challengeOpen=false;save()}originalGo(to)};
ensure02();render();
