"use strict";
/* 1.3: encrypted address rewards. Existing address -> destination mappings are permanent. */
const SIGNALS13=[
 {id:"relief",name:"Vuoristo ja geologia",glyph:"▲",first:3,step:3},
 {id:"depth",name:"Valtameret ja napa-alueet",glyph:"≋",first:4,step:3},
 {id:"space",name:"Aurinkokunta",glyph:"✦"},
 {id:"secret",name:"Salattu taajuus",glyph:"✷"}
];
function category13(p){
 if(!p)return null;
 if(p.bonus07)return "secret";
 return MODULES07.find(m=>m.ids.includes(p.id))?.id||"foundation"
}
function reserved13(){
 return Object.entries(S.codes||{}).filter(([c,id])=>byId(id)&&!record(id)?.unlocked&&SIGNALS13.some(m=>m.id===category13(byId(id))))
}
function knownCodes13(kind){
 return new Set(Object.values(S.codes||{}).filter(id=>category13(byId(id))===kind))
}
function targets13(kind){return PACKS.filter(p=>category13(p)===kind)}
function label13(kind){return SIGNALS13.find(x=>x.id===kind)?.name||"Tuntematon signaali"}
function ensureSignals13(){
 if(!S.codes)return [];
 const unlocked=[],prog=spaceProgress12();
 const issue=(kind,n)=>{
  let seen=knownCodes13(kind),pool=shuffle(targets13(kind).filter(p=>!seen.has(p.id)&&!record(p.id)?.unlocked));
  const count=Math.max(0,Math.min(n-seen.size,pool.length));
  for(let p of pool.slice(0,count)){let c=freeCode();S.codes[c]=p.id;unlocked.push({code:c,kind})}
 };
 for(let m of SIGNALS13.filter(m=>m.first))issue(m.id,prog.count<m.first?0:1+Math.floor((prog.count-m.first)/m.step));
 // Each distinct threshold grants a code once. Meeting both routes at the same
 // milestone never grants two codes. Best results count once, not repeated plays.
 const spaceCount=Math.max(Math.floor(prog.total/4000),Math.floor(prog.silver/5));
 issue("space",spaceCount);
 if(S.secretUnlocked07)issue("secret",1);
 // A finite catalogue cannot demand unreachable milestones. After all earthly
 // research has been finished, make the next space address available when no
 // other space trip is left unfinished, so the collection can be completed.
 const earth=PACKS.filter(p=>!p.bonus07&&category13(p)!=="space");
 if(earth.every(p=>record(p.id)?.history?.length)&&
    !targets13("space").some(p=>knownCodes13("space").has(p.id)&&!record(p.id)?.history?.length))
   issue("space",knownCodes13("space").size+1);
 if(unlocked.length)save();
 return unlocked
}
const ensureBefore13=ensure07;
ensure07=function(){ensureBefore13();ensureSignals13();if(knownCodes13("space").size&&!S.modules07.includes("space")){S.modules07.push("space");save()}};
const eligibleBefore13=eligible07;
eligible07=function(p){return ["foundation","ancient"].includes(category13(p))&&eligibleBefore13(p)};
const jumpBefore13=jump;
jump=function(){ensure07();jumpBefore13()};
function pendingSignals13(){
 const pending=reserved13();
 return '<section class="section panel stack signal-panel13"><div class="row"><h2>Erikoissignaalit</h2>'+badge(pending.length+" uutta","gold")+'</div><p>Ansaitut symbolikoodit paljastavat tutkimusalueen, eivät kohdetta tai aikaa. Syötä symbolit itse tai lataa koodi valitsimiin.</p>'+
 (pending.length?pending.map(([code,id])=>{
 const kind=category13(byId(id)),m=SIGNALS13.find(x=>x.id===kind);
 return '<div class="signal13 '+kind+'"><div class="row"><strong>'+m.glyph+' '+esc(m.name)+'</strong>'+badge("Tuntematon","gold")+'</div><div class="signal-code13" aria-label="Koordinaattikoodi">'+dialText(code)+'</div>'+btn("Lataa valitsimiin","signal13-load:"+code,"secondary full")+'</div>'
 }).join(""):'<small>Uudet erikoiskoodit avautuvat tutkimusmatkojen ja pistesaavutusten perusteella.</small>')+'</section>'
}
moduleList07=function(){
 ensure07();const prog=spaceProgress12(),pending=reserved13(),spaceKnown=knownCodes13("space").size,spaceLimit=targets13("space").length;
 const nextPoints=(spaceKnown+1)*4000,nextSilver=(spaceKnown+1)*5;
 const bars='<div class="space-progress12"><small>Seuraava pisteraja: '+points(nextPoints)+' p · nyt '+points(prog.total)+' p</small>'+bar(Math.min(prog.total,nextPoints),nextPoints)+'<small>Vaihtoehtoinen raja: '+nextSilver+' kohdetta vähintään 600 p · nyt '+prog.silver+'</small>'+bar(Math.min(prog.silver,nextSilver),nextSilver)+'</div>';
 return '<section class="panel section stack"><h2>Tutkimusmoduulit</h2>'+
 MODULES07.map(m=>{
  let kind=m.id,earned=knownCodes13(kind).size,done=m.ids.filter(id=>record(id)?.history?.length).length,open=S.modules07.includes(kind);
  let sp=SIGNALS13.find(v=>v.id===kind),detail;
  if(kind==="space")detail='<small>'+earned+'/'+spaceLimit+' koodia ansaittu · '+done+' tutkittu</small>'+(earned<spaceLimit?bars:'<small>Kaikki avaruuskoodit ansaittu.</small>');
  else if(sp)detail='<small>'+earned+'/'+m.ids.length+' koodia ansaittu · '+done+' tutkittu</small>'+(earned<m.ids.length?'<small>Seuraava koodi: '+(sp.first+sp.step*earned)+' valmistunutta eri matkaa</small>':'');
  else detail='<small>'+(open?"Satunnaissignaalit käytössä":"Avautuu "+m.need+" valmistuneen matkan jälkeen")+' · '+done+'/'+m.ids.length+' tutkittu</small>';
  return '<div class="module07 '+(open?"open07":"locked07")+'"><div class="module-icon07">'+m.icon+'</div><div class="module-main07"><strong>'+m.name+'</strong><small>'+esc(m.desc)+'</small>'+detail+'</div><span class="module-status07">'+(open?"✓":"🔒")+'</span></div>'
 }).join("")+'<div class="module07 '+(S.secretUnlocked07?"open07 secret07":"locked07")+'"><div class="module-icon07">✷</div><div class="module-main07"><strong>Salattu taajuus</strong><small>'+(S.secretUnlocked07?"Bonuskoordinaatti ansaittu.":"Vähintään viisi tavallista matkaa, kolme kultatulosta (≥ 800 p) vähintään kahdesta moduulista.")+'</small></div></div><small>Pisterajat perustuvat valmistuneiden eri kohteiden parhaisiin tuloksiin. Ansaittu koodi ei katoa uusinnassa.</small></section>'
};
const machineBefore13=machine;
machine=function(){
 ensure07();let h=machineBefore13(),c=codeOf(S.dials),p=byId(S.codes[c]);
 h=h.replace("Neljä itsenäistä valitsinta. Tuntematon koodi voi johtaa uuteen kohteeseen. Tunnettu koodi palauttaa samaan aikaan ja paikkaan.","Neljä itsenäistä valitsinta. Tavalliset aikahypyt ovat satunnaisia. Erikoissignaalien symbolikoodit ansaitaan tutkimalla.");
 if(p&&!record(p.id)?.unlocked&&SIGNALS13.some(m=>m.id===category13(p)))h=h.replace("Uusi tuntematon kohde","Erikoissignaali: "+esc(label13(category13(p)))+" · tarkka kohde tuntematon");
 if(!p&&!eligible().length)h=h.replace("Uudet kohteet avautuvat tutkimalla",reserved13().length?"Tavalliset signaalit tutkittu. Lataa ansaittu erikoiskoodi alta.":"Uudet signaalit avautuvat tutkimalla.");
 h=h.replace('<section class="section"><h2>Tunnetut koordinaatit</h2>',pendingSignals13()+'<section class="section"><h2>Tunnetut koordinaatit</h2>');
 return h
};
const finishBefore13=finish;
finish=function(){
 const old=new Set(Object.keys(S.codes||{})),a=S.active;finishBefore13();
 if(a&&!S.active&&S.lastResult){
  ensure07();S.lastResult.newSignals13=reserved13().filter(([c])=>!old.has(c)).map(([code,id])=>({code,kind:category13(byId(id))}));save();render()
 }
};
const resultBefore13=result;
result=function(){
 let h=resultBefore13(),list=S.lastResult?.newSignals13||[];
 return (list.length?'<section class="panel section stack signal-panel13"><h2>Uusia erikoissignaaleja!</h2><p>Symbolikoodit tallennettiin aikakoneeseen.</p>'+list.map(x=>'<div class="signal13"><strong>'+esc(label13(x.kind))+'</strong><div class="signal-code13">'+dialText(x.code)+'</div></div>').join("")+btn("Avaa aikakone","nav:machine","secondary full")+'</section>':"")+h.replace("Aikakone voi nyt löytää uuden bonusyhteyden.","Salattu symbolikoodi on tallennettu aikakoneeseen.")
};
document.addEventListener("click",e=>{
 const t=e.target.closest("[data-a]"),a=t?.dataset.a;
 if(!a||t.disabled||working)return;
 if(a.startsWith("signal13-load:")){
  e.preventDefault();e.stopImmediatePropagation();
  const c=a.split(":")[1];if(S.codes[c]&&/^[0-7]{4}$/.test(c)){S.dials=c.split("").map(Number);save();render();document.querySelector(".dial-grid")?.scrollIntoView({block:"center",behavior:"smooth"})}
 }
},true);
/* Atlas destination summary, no automatic research or crystal spend. */
const oldPoint13=pointAtlas;
function atlasDetail13(id){
 const p=byId(id),r=record(id);if(!p||!r?.unlocked)return;
 el("detail-modal")?.remove();
 const latest=latest07(p),best=best07(p),fee=replayFee07(r),active=S.active;
 let hist=(r.history||[]).map((n,i)=>'<div class="row"><span>Matka '+(i+1)+'</span><strong>'+points(n.score+r.unlockPlace+r.unlockTime)+' p</strong></div>').join("");
 el("app").insertAdjacentHTML("beforeend",'<div class="modal" id="detail-modal" role="dialog" aria-modal="true" aria-label="Kohteen tiedot"><div class="panel stack"><div class="row"><h2>'+p.icon+' '+esc(p.title)+'</h2>'+btn("×","close-modal","secondary iconbtn")+'</div><p>'+esc(p.subtitle)+'</p><div class="stats"><div class="stat"><strong>'+(latest===null?"—":points(latest))+'</strong><span>Viimeisin / 1 000 p</span></div><div class="stat"><strong>'+(latest===null?"—":points(best))+'</strong><span>Paras tulos</span></div><div class="stat"><strong>'+(r.unlockPlace+r.unlockTime)+'</strong><span>Tunnistus / 200 p</span></div></div>'+medalTag07(latest)+(hist?'<h3>Matkahistoria</h3>'+hist:'<small>Ensimmäinen tutkimus odottaa.</small>')+(packCode(id)?'<p>Koordinaatit: '+dialText(packCode(id))+'</p>':"")+
 (active&&active.id===id?btn("Jatka matkaa","resume","full"):latest===null?btn("Aloita tutkimus","dest:"+id,"full",!!active):'<small>Uusinta maksaa '+fee+' ◆. Vain erillinen vahvistus aloittaa matkan.</small>'+btn("Harkitse uusintamatkaa","atlas13-replay:"+id,"secondary full",!!active))+
 btn("Sulje","close-modal","secondary full")+'</div></div>')
}
pointAtlas=function(id){if(!byId(id)||!record(id)?.unlocked)return;oldPoint13(id);atlasDetail13(id)};
const openDestBefore13=openDest;
openDest=function(id){if(screen==="atlas"&&!el("detail-modal"))return atlasDetail13(id);return openDestBefore13(id)};
// Explicit replay-confirmation bypasses the Atlas read-only summary.
document.addEventListener("click",e=>{
 let t=e.target.closest('[data-a^="atlas13-replay:"]');if(!t||t.disabled||working)return;
 e.preventDefault();e.stopImmediatePropagation();let id=t.dataset.a.split(":")[1];el("detail-modal")?.remove();openDestBefore13(id)
},true);
/* Canonical place options and additional plausible decoys; free text still works. */
const fin13=byId("p-39a");if(fin13){fin13.place="Suomi";fin13.aliases=[...new Set([...fin13.aliases,"Etelä-Suomi","Suomi"])]}
const decoys13="Aarhus|Aden|Agulhasinniemi|Ainun alue|Alboranmeri|Aleutit|Alpit|Altai|Amurinlaakso|Anatolia|Andamaanienmeri|Araljärvi|Arktinen alue|Atlasvuoret|Aucklandinsaaret|Baffininsaari|Baja California|Balaton|Bengalinlahti|Bismarckinmeri|Borneo|Bosporinsalmi|Campi Flegrei|Celebesinmeri|Chukotka|Dardanellit|Dalmatia|Drakensberg|Edinburgh|Egeanmeri|El Hierro|Ellesmerensaari|Etelä-Georgia|Eteläiset Sandwichsaaret|Etiopian ylänkö|Färsaaret|Fidžinsaaret|Flores|Formentera|Gibraltarin salmi|Gilbertinsaaret|Hindukuš|Huippuvuoret|Iberian niemimaa|Indokiina|Ioniansaaret|Iskenderun|Itä-Kiinan meri|Kalahari|Kamtsatka|Kanariansaaristo|Karakorum|Kaspianmeri|Kerguelensaaret|Kermadecsaaret|Kilimanjaro|Kordillieerit|Kreikan saaristo|Kuriilit|Labradorinmeri|Lapin tunturit|Ligurianmeri|Lombok|Lofoottien saaristo|Luzon|Magalhãesinsalmi|Makassarinsalmi|Marquesassaaret|Madeira|Mikronesia|Molukit|Montereynlahti|Mustameri|Namib|Nias|Nubia|Okhotskinmeri|Orkneysaaret|Patagonia|Peloponnesos|Pohjois-Atlantti|Pohjois-Kiinan tasanko|Kalliovuoret|Prinssi Edwardin saaret|Pyreneet|Qinghain ylänkö|Sahalin|Sargassomeri|Savunmeri|Shetlandinsaaret|Siinain niemimaa|Sokotra|Solomoninmeri|Sunda-salmi|Sumatra|Tasmaninmeri|Tiibetin ylänkö|Timorinmeri|Tobajärvi|Torresinsalmi|Tristan da Cunha|Tunguska|Ural|Uuden-Kaledonian laguunit|Vanuatu|Weddellinmeri|Wrangelinsaari|Yucatán|Zagros|Zuiderzee|Callisto|Enceladus|Eris|Haumea|Iapetus|Makemake|Mimas|Oberon|Pallas|Phobos|Rhea|Tethys|Titania|Triton|Vesta|Deimos|Hygiea|Gonggong".split("|");
let canon13=new Map();
for(let s of [...PLACE03,...decoys13,"Suomi"]){if(normalize(s)==="etelasuomi")continue;let n=normalize(s);if(!canon13.has(n))canon13.set(n,s)}
PLACE03.splice(0,PLACE03.length,...[...canon13.values()].sort((a,b)=>a.localeCompare(b,"fi")));
/* Nearby retries cost less, but do not grant an extra clue for that discount. */
const scoreBefore13=scoreUnlock03;
scoreUnlock03=function(a,k){return Math.max(0,scoreBefore13(a,k)-(k==="time"?Math.max(0,Number(a.timePenalty13)||0):0))};
function retryCost13(a,p){
 const goal=p.timeTarget06||{kind:"range",range:p.clue03.window},[lo,hi]=goal.kind==="event"?[goal.year,goal.year]:goal.range,y=a.yearOffer06?.year;
 let d=y<lo?yearDistance06(y,lo):y>hi?yearDistance06(y,hi):0,raw=yearPoints06(d,goal);
 return raw>=90?5:raw>=80?10:raw>=60?15:20
}
const unlockBefore13=unlock;
unlock=function(){
 const a=S.active,p=byId(a?.id),h=unlockBefore13();
 if(!a?.yearOffer06||!p)return h;
 const fee=retryCost13(a,p),cap=scoreUnlock03(a,"time");
 return h.replace(/(Paljasta oikea vuosi \(0 p\)|Arvaa uudelleen · −20 p maksimista)/,cap>fee?"Arvaa uudelleen · −"+fee+" p maksimista":"Paljasta oikea vuosi (0 p)")
  .replace("Uusi arvaus korvaa tämän tarjouksen.","Uusi arvaus maksaa "+fee+" p jäljellä olevasta maksimista, eikä avaa uutta vihjettä. Vuosivihjeen voi edelleen ostaa tai avata erikseen.")
};
const acceptBefore13=acceptYear06;
acceptYear06=function(retry){
 const a=S.active,p=byId(a?.id),o=a?.yearOffer06;if(!retry||!p||!o)return acceptBefore13(retry);
 const fee=retryCost13(a,p);a.yearOffer06=null;a.timePenalty13=(Number(a.timePenalty13)||0)+fee;
 if(scoreUnlock03(a,"time")<=0)reveal05(a,"time",p);
 else{a.timeFeedback04=o.message+" Uusi arvaus: −"+fee+" p maksimista.";a.message="Voit arvioida vuoden uudelleen."}
 maybeUnlock05()
};
/* Corrected questions retain their original versions for old savegames. */
function replaceQ13(pid,id,changes){
 const p=byId(pid),q=p?.questions.find(q=>q.id===id);if(!q)return;
 const fresh={...q,...changes,id:id+"-r13",retired:false};q.retired=true;p.questions.push(fresh);
 for(let bank of ["knowledge05","visual05"])if(p[bank])p[bank]=p[bank].map(i=>i===id?fresh.id:i)
}
function orderFix13(pid,id,events,explain){
 replaceQ13(pid,id,{answer:events,options:events,explain})
}
orderFix13("p-55d","p-55d-v5-knowledge-1",["Lamarckin Philosophie zoologique","Lyellin Principles of Geologyn ensimmäinen osa","Darwinin ja Wallacen luonnonvalintaa käsittelevä yhteisesittely","Mendelin perinnöllisyystutkimuksen julkaisu"],"1809 → 1830 → 1858 → 1866.");
const qDar13=byId("p-55d").questions.find(q=>q.id==="p-55d-v5-knowledge-1-r13");if(qDar13){qDar13.ask="Järjestä evoluutiotutkimuksen historiaan liittyvät julkaisut ja esittelyt.";qDar13.source=["Australian Museum – tieteen historia","https://australian.museum/learn/science/human-evolution/the-influence-of-science-on-the-human-story/"]}
orderFix13("p-n51","p-n51-v5-knowledge-4",["Cassinin ensimmäinen Venuksen ohitus","Cassinin Maan ohitus","Cassinin Jupiterin ohitus","Huygensin laskeutuminen Titanille"],"Venus 1998, Maa 1999, Jupiter 2000, Titan 2005.");
const qCas13=byId("p-n51").questions.find(q=>q.id==="p-n51-v5-knowledge-4-r13");if(qCas13){qCas13.ask="Järjestä Cassini–Huygensin kohtaamiset aikajärjestykseen.";qCas13.source=["NASA – Cassini Quick Facts","https://science.nasa.gov/mission/cassini/quick-facts/"]}
orderFix13("p-u11","p-u11-v11-knowledge-12",["Inkojen keskus rakennetaan","Espanjalaisten valloitusaika","Binghamin retki","Kohde maailmanperintöluetteloon"],"Keskus rakennettiin 1400-luvulla, valloitus tapahtui 1500-luvulla, retki vuonna 1911 ja maailmanperintömerkintä vuonna 1983.");
orderFix13("p-k11","p-k11-v11-knowledge-14",["Vuoren korkeus julkaistaan ensimmäisen kerran","Malloryn ja Irvinen retki","Hillaryn ja Tenzingin huiputus","Nepal ja Kiina vahvistavat uuden yhteisen korkeusluvun"],"1856 → 1924 → 1953 → 2020.");
orderFix13("p-q11","p-q11-v11-knowledge-10",["Jayavarman II:n valtakausi","Angkor Watin rakentaminen","Bayonin rakentaminen","Maailmanperintöluetteloon liittäminen"],"Khmerien valtakunnan perustamisen vaihe 800-luvulla, Angkor Wat 1100-luvun alkupuolella, Bayon 1100-luvun lopulla ja maailmanperintömerkintä 1992.");
const qAng13=byId("p-q11").questions.find(q=>q.id==="p-q11-v11-knowledge-10-r13");if(qAng13){qAng13.ask="Järjestä Angkorin historian tapahtumat varhaisimmasta uusimpaan.";qAng13.source=["UNESCO / ICOMOS – Angkorin arviointi","https://whc.unesco.org/archive/advisory_body_evaluation/668.pdf"]}
replaceQ13("p-k11","p-k11-v11-knowledge-13",{ask:"Mikä on Mount Everestin nepalinkielinen nimi?",answer:"Sagarmatha",options:["Sagarmatha","Chomolungma","Machhapuchhre","Dhaulagiri"],explain:"Sagarmatha on vuoren nepalinkielinen nimi. Chomolungma on sen tiibetinkielinen nimi."});
replaceQ13("p-t11","p-t11-v11-knowledge-14",{ask:"Kuka havaitsi Neptunuksen kaukoputkella syyskuussa 1846 matemaattisen ennusteen pohjalta?",answer:"Johann Galle",options:["Johann Galle","William Herschel","Giovanni Cassini","Christiaan Huygens"],explain:"Galle havaitsi planeetan Le Verrier’n laskeman ennusteen perusteella.",source:["NASA – Neptune Poster","https://science.nasa.gov/resource/neptune-poster-version-a/"]});
const trivialMap13=byId("p-u11").questions.find(q=>q.id==="p-u11-v11-visual-8");if(trivialMap13)trivialMap13.retired=true;
const easyOrder13=byId("p-81c").questions.find(q=>q.id==="p-81c-11");if(easyOrder13)easyOrder13.retired=true;
function clueLeak13(q,p){
 if(!q||!["choice","open","number"].includes(q.type)||q.image||q.visual04||q.visualOptions05)return false;
 const a=S.active?.mode==="unlock"&&S.active.id===p.id?S.active:null;
 const clips=a?[...(p.clue03?.place||[]).slice(0,(a.hintPlace||0)+1),...(p.clue03?.time||[]).slice(0,(a.hintTime||0)+1)]:[];
 const context=[p.title,p.subtitle,correctPlace(p),correctTime(p),...clips].join(" ");
 const words=context.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").split(/[^a-z0-9]+/);
 return answerTerms06(q).some(t=>t.length>=4&&(words.includes(t)||(t.length>=7&&normalize(context).includes(t))))
}
const chooseBefore13=choose05;
choose05=function(p,r){
 let ids=chooseBefore13(p,r),n=KNOW05;
 let visual=ids.slice(n),shape=visual.findIndex(id=>Object.values(p.questions.find(q=>q.id===id)?.visualOptions05||{}).some(s=>s.includes("shape05-")));
 if(shape>0)visual.unshift(visual.splice(shape,1)[0]);
 return [...ids.slice(0,n),...visual]
};
ensure02();ensure07();save();render();
