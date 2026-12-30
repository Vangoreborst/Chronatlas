"use strict";
/* Chronatlas 0.7 – progression, collection, multipart tasks and silent transitions. */
const V07={render,go,quiz,answer,makeQ,finish,result,home,machine,missionRow,atlas,settings,warp};
const MODULES07=[
 {id:"foundation",name:"Peruskoordinaatit",icon:"◉",desc:"Maantieto, kulttuurihistoria ja luonnontiede",need:0,ids:["p-39a","p-81c","p-55d","p-u11"]},
 {id:"ancient",name:"Muinaishistorian moduuli",icon:"⌛",desc:"Kadonneet kaupungit ja varhaiset sivilisaatiot",need:2,ids:["p-7f2","p-6ae","p-r73","p-q11"]},
 {id:"relief",name:"Vuoristo- ja geologiamoduuli",icon:"▲",desc:"Vuoristot, tulivuoret ja Maan geologinen kehitys",need:3,ids:["p-s93","p-k11"]},
 {id:"depth",name:"Valtameri- ja napamoduuli",icon:"≋",desc:"Valtameret, syvänmeret ja napaseudut",need:4,ids:["p-4bb","p-9d8","p-b11"]},
 {id:"space",name:"Aurinkokuntamoduuli",icon:"✦",desc:"Kuu, planeetat ja avaruustutkimus",need:5,ids:["p-e02","p-2c6","p-v85","p-n51","p-t11","p-w12","p-f12","p-h12","p-x12"]}
];
for(const p of PACKS.filter(p=>p.module14)){const m=MODULES07.find(m=>m.id===p.module14);if(m&&!m.ids.includes(p.id))m.ids.push(p.id)}
const MEDALS07=[{min:950,name:"Timantti",color:"#87f8ff",glyph:"◆",cls:"diamond"},{min:800,name:"Kulta",color:"#f8cc77",glyph:"✦",cls:"gold"},{min:600,name:"Hopea",color:"#cedbe8",glyph:"✦",cls:"silver"},{min:400,name:"Pronssi",color:"#d39c76",glyph:"✦",cls:"bronze"},{min:0,name:"Tutkittu",color:"#8aa9b8",glyph:"✓",cls:"cleared"}];
const cleared07=()=>PACKS.filter(p=>!p.bonus07&&record(p.id)?.history?.length);
const best07=p=>{let r=record(p.id);return r?.history?.length?Math.max(...r.history.map(h=>h.score+r.unlockPlace+r.unlockTime)):0};
const latest07=p=>{let r=record(p.id);return r?.history?.length?r.latest+r.unlockPlace+r.unlockTime:null};
const medal07=n=>n===null?null:MEDALS07.find(m=>n>=m.min);
const medalTag07=n=>{let m=medal07(n);return m?'<span class="medal07 '+m.cls+'">'+m.glyph+' '+m.name+'</span>':""};
function replayFee07(r){return (r?.replays||0)<2?20:30}
function spaceProgress12(){
 const finished=cleared07(),results=finished.map(best07);
 return {count:finished.length,silver:results.filter(x=>x>=600).length,total:sum(results)};
}
function moduleReady12(m){
 if(m.id!=="space")return cleared07().length>=m.need;
 const {count,silver,total}=spaceProgress12();
 return count>=5&&(silver>=5||total>=4000);
}
function ensure07(){
 if(!S.achievements07||typeof S.achievements07!=="object")S.achievements07={};
 if(!Array.isArray(S.modules07))S.modules07=[];
 for(const m of MODULES07)if(!S.modules07.includes(m.id)&&(moduleReady12(m)||m.ids.some(id=>record(id)?.unlocked)))S.modules07.push(m.id);
 if(!S.secretUnlocked07&&(record("p-z47")?.unlocked||cleared07().length>=5&&cleared07().filter(p=>best07(p)>=800).length>=3&&MODULES07.filter(m=>m.ids.some(id=>best07(byId(id))>=800)).length>=2))S.secretUnlocked07=true;
}
function eligible07(p){
 if(p.bonus07)return !!S.secretUnlocked07;
 // Computing eligibility before 0.7 initializes is safe during the earlier render passes.
 let m=MODULES07.find(m=>m.ids.includes(p.id));return !!m&&(S.modules07?.includes(m.id)||moduleReady12(m)||m.ids.some(id=>record(id)?.unlocked));
}
const ACH07=[
 ["first","Ensimmäinen matka","Tallenna ensimmäinen tutkimusmatka.","◉",5,()=>completed()>=1],
 ["coords","Aikatarkkuus","Saa tunnistuksesta täydet 200 pistettä.","⌖",5,()=>PACKS.some(p=>{let r=record(p.id);return r&&r.unlockPlace+r.unlockTime===200})],
 ["bronze","Tutkimusmerkki","Saavuta vähintään 400 kokonaispistettä yhdessä kohteessa.","✦",5,()=>PACKS.some(p=>best07(p)>=400)],
 ["silver","Arkistomestari","Saavuta vähintään 600 kokonaispistettä yhdessä kohteessa.","✦",5,()=>PACKS.some(p=>best07(p)>=600)],
 ["gold","Kultainen löytö","Saavuta vähintään 800 kokonaispistettä yhdessä kohteessa.","✦",10,()=>PACKS.some(p=>best07(p)>=800)],
 ["diamond","Timanttitutkija","Saavuta vähintään 950 kokonaispistettä yhdessä kohteessa.","◆",15,()=>PACKS.some(p=>best07(p)>=950)],
 ["perfect","Täydellinen signaali","Saavuta täydet 1 000 pistettä.","✧",25,()=>PACKS.some(p=>best07(p)>=1000)],
 ["three","Matkapäiväkirjan alku","Viimeistele kolme eri tutkimusmatkaa.","▤",10,()=>completed()>=3],
 ["six","Aikakoneen mestari","Viimeistele kuusi eri tutkimusmatkaa.","⌛",15,()=>cleared07().length>=6],
 ["modules","Kaikki tutkimusmoduulit","Avaa kaikki tutkimusmoduulit.","✥",15,()=>MODULES07.every(m=>S.modules07.includes(m.id))],
 ["expert","Salattu taajuus","Avaa salainen bonusyhteys: viisi tavallista matkaa, kolme kultatulosta eri kohteissa vähintään kahdesta moduulista.","✷",15,()=>!!S.secretUnlocked07],
 ["collector","Keräilijä","Kerää kymmenen artefaktia.","◇",15,()=>completed()>=10],
 ["all","Uusi tietosanakirja","Viimeistele kaikki tavalliset tutkimusmatkat.","▦",25,()=>cleared07().length===PACKS.filter(p=>!p.bonus07).length],
 ["hidden","Tuntematon signaali","Tutki salaisen bonusyhteyden kohde loppuun.","✵",20,()=>!!record("p-z47")?.history?.length]
];
function updateAwards07(){
 ensure07();let earned=[];
 for(let [id,name,desc,glyph,reward,test] of ACH07)if(!S.achievements07[id]&&test()){S.achievements07[id]=new Date().toISOString();earn("ach07:"+id,reward);earned.push(name)}
 return earned;
}
function yearResult07(p,a){
 const g=p.timeTarget06||{kind:"range",range:p.clue03.window},[lo,hi]=g.kind==="event"?[g.year,g.year]:g.range;
 let y=Number.isInteger(a.lastYear04)&&a.lastYear04!==0?a.lastYear04:null;
 let distance=y===null?null:y<lo?yearDistance06(y,lo):y>hi?yearDistance06(y,hi):0;
 return {year:y,score:a.foundTime,lo,hi,distance,direction:y===null?null:y<lo?"early":y>hi?"late":"within",revealed:a.hintTime>=3};
}
function yearPanel07(p,v){
 if(!v)return "";
 const g=v.year===null?"Ei lukittua arvausta":displayYear04(v.year);
 const interval=v.lo===v.hi?displayYear04(v.lo):v.lo<0&&v.hi<0?Math.abs(v.lo)+"–"+Math.abs(v.hi)+" eaa.":v.lo>0&&v.hi>0?v.lo+"–"+v.hi+" jaa.":displayYear04(v.lo)+" – "+displayYear04(v.hi);
 let verdict=v.revealed?"Ajankohta paljastettiin viimeisestä vihjeestä.":v.distance===null?"Ei lukittua arvausta.":v.distance===0?(v.lo===v.hi?"Osuit täsmälleen oikeaan vuoteen vastauksella "+g+"!":"Osuit ajanjaksoon vastauksella "+g+"!"):"Läheinen vuosiarvaus hyväksytty.";
 let distance=v.distance===null?"":v.distance===0?"Poikkeama: 0 vuotta.":"Poikkeama: "+points(v.distance)+" "+(v.distance===1?"vuosi":"vuotta")+(v.lo===v.hi?".":" lähimmästä aikavälin rajasta.");
 let direction=v.distance>0?(v.lo===v.hi?"Oikea ajankohta on ":"Oikean ajanjakson lähin raja on ")+(v.direction==="early"?"arvaustasi myöhempi.":"arvaustasi aikaisempi."):"";
 return '<div class="year-result07">'+ '<div class="row"><small>Aikatunnistuksen tulos</small>'+badge(v.score+" / 100 p",v.score?"good":"gold")+'</div><strong>'+esc(verdict)+'</strong><div class="year-guess07"><span>Arvauksesi: '+esc(g)+'</span><span>Oikea '+(v.lo===v.hi?"vuosi":"ajanjakso")+': <b>'+esc(interval)+'</b></span><span>'+esc(distance)+'</span>'+(direction?'<span>'+esc(direction)+'</span>':'')+'</div></div>';
}
const SPECIAL_TYPES07=["tf07","risk07","match07"];
function isTask07(q){return !!q&&SPECIAL_TYPES07.includes(q.type)}
makeQ=function(){
 const s=V07.makeQ(),q=currentQ();if(s&&isTask07(q)&&!s.v07){s.v07=true;s.flags07={};s.pairs07={};s.failed07=false;s.riskPicked07=[];save()}return s
};
function quiz07Score(){
 const a=S.active,q=currentQ(),s=makeQ();
 if(!a||!isTask07(q)||s.feedback)return;
 let correct=0,count=0,base=0,response=[];
 if(q.type==="tf07"){
  count=q.rows07.length;if(Object.keys(s.flags07).length!==count)return toast("Arvioi jokainen väite.");
  for(const [i,t] of q.rows07.entries()){let v=s.flags07[i];if(v===t.correct)correct++;response.push(t.text+" — "+(v?"Oikein":"Väärin"))}
  base=Math.round(correct/count*50);
 }else if(q.type==="match07"){
  count=q.pairs07.length;if(Object.keys(s.pairs07).length!==count)return toast("Yhdistä jokainen pari.");
  for(const [i,t] of q.pairs07.entries()){let v=s.pairs07[i];if(v===t.right)correct++;response.push(t.left+" — "+v)}
  base=Math.round(correct/count*50);
 }else{
  count=q.answer.length;correct=s.riskPicked07.filter(v=>q.answer.includes(v)).length;
  if(!s.riskPicked07.length)return toast("Valitse vähintään yksi tai ohita tehtävä.");
  base=s.failed07?0:Math.round(50*correct/count);response=[...s.riskPicked07];if(s.failed07)response.push("Riskivalinta epäonnistui");
 }
 const cap=qBudget(a),score=s.failed07?0:Math.round(cap*correct/count);
 s.feedback={score,base,distance:null,correct,count};
 a.quizPoints+=score;a.quizAnswers.push({id:q.id,score,base,distance:null,cap,response,correct,count});
 const r=record(a.id);if(!r.seen.includes(q.id))r.seen.push(q.id);save();render();
}
answer=function(){if(isTask07(currentQ()))return quiz07Score();return V07.answer()};
function task07Markup(q,s){
 let completed=!!s.feedback,cap=qBudget(S.active);
 if(q.type==="tf07"){
  return '<p>Valitse jokaiselle väitteelle oikein tai väärin. Jokaisesta oikeasta arviosta saa saman osuuden pisteistä.</p><div class="task07-list">'+s.options.map(t=>{
   let i=q.rows07.findIndex(x=>x.text===t),r=q.rows07[i],v=s.flags07[i];
   return '<div class="task07-row '+(completed?(v===r.correct?"correct07":"incorrect07"):"")+'"><p>'+esc(r.text)+'</p><div class="binary07">'+[true,false].map(x=>btn(x?"Oikein":"Väärin","tf07:"+i+":"+(x?1:0),(completed?(r.correct===x?"actual07":v===x?"wrong09":"secondary"):(v===x?"selected07":"secondary")),completed)).join("")+'</div>'+(completed?'<small>'+esc(r.explain)+'</small>':"")+'</div>'
  }).join("")+'</div>'+(!completed?btn("Lukitse arviot · "+Object.keys(s.flags07).length+"/"+q.rows07.length,"answer","full",Object.keys(s.flags07).length!==q.rows07.length):"");
 }
 if(q.type==="risk07"){
  let correct=s.riskPicked07.filter(v=>q.answer.includes(v)).length,bank=Math.round(cap*correct/q.answer.length);
  return '<div class="risk-meter07"><div class="row"><strong class="risk-points07">'+(s.failed07?0:bank)+' / '+cap+' p</strong>'+badge(correct+" / "+q.answer.length+" oikeaa","gold")+'</div>'+bar(correct,q.answer.length)+'<small>Valitse yksi kerrallaan. Oikeasta kertyy pisteitä; yksikin väärä nollaa koko tehtävän. Voit lukita kertyneet pisteet milloin tahansa.</small></div><div class="choices">'+s.options.map((o,i)=>{
   let used=s.riskPicked07.includes(o),good=q.answer.includes(o);return '<button type="button" class="choice '+(completed&&good||used&&good?"correct":used&&!good?"wrong":"")+'" data-a="risk07:'+i+'" '+(used||completed?"disabled":"")+'>'+((used||completed&&good)?(good?"✓ ":"× "):"")+esc(o)+'</button>'
  }).join("")+'</div>'+(!completed?btn("Ota talteen "+bank+" p","answer","gold full",!correct)+btn("Ohita tehtävä · 0 p","risk07-skip","secondary full"):"");
 }
 const selected=s.matchLeft07,used=Object.values(s.pairs07);
 return '<p>Valitse ensin vasemman sarakkeen kohde, sitten siihen kuuluva oikean sarakkeen pari. Voit muuttaa pareja ennen lukitusta.</p><div class="matching07"><div class="stack">'+q.pairs07.map((r,i)=>{
  let v=s.pairs07[i];return '<button type="button" data-a="matchleft07:'+i+'" class="match07-card '+(selected===i&&!completed?"selected07 ":"")+(completed?v===r.right?"correct07":"incorrect07":v?"linked07":"")+'" '+(completed?"disabled":"")+'><strong>'+esc(r.left)+'</strong><small>'+(v?esc(v):"Valitse pari →")+'</small>'+(completed&&v!==r.right?'<small>✓ '+esc(r.right)+'</small>':"")+'</button>'
 }).join("")+'</div><div class="stack">'+s.options.map((v,i)=>'<button type="button" class="match07-card match-option07 '+(completed?(q.pairs07.some((r,i)=>r.right===v&&s.pairs07[i]===v)?"correct07":used.includes(v)?"incorrect07":""):(used.includes(v)?"linked07":""))+'" data-a="matchright07:'+i+'" '+(completed||selected===undefined?"disabled":"")+'>'+esc(v)+(used.includes(v)?'<small>Yhdistetty</small>':"")+'</button>').join("")+'</div></div>'+(!completed?btn("Lukitse parit · "+used.length+"/"+q.pairs07.length,"answer","full",used.length!==q.pairs07.length):"");
}
quiz=function(){
 const q=currentQ(),a=S.active;if(!isTask07(q))return V07.quiz();
 const p=byId(a.id),s=makeQ(),cap=qBudget(a),f=s.feedback,label=q.type==="tf07"?"Oikein vai väärin":q.type==="risk07"?"Riskivalinta":"Yhdistämistehtävä";
 let feedback=f?'<div class="feedback '+(f.score?"good":"bad")+'"><strong>+'+f.score+' / '+cap+' p · '+(f.score===cap?"Täydellinen!":s.failed07?"Riski toteutui":f.score?"Osittain oikein":"Ei pisteitä")+'</strong><p>'+f.correct+' / '+f.count+' oikein'+(q.type==="risk07"?(s.failed07?" · yksi väärä valinta nollasi pisteet.":" · pisteet talletettu."):" · "+(f.count-f.correct)+" väärin")+'</p><p>'+esc(q.explain)+'</p><div class="factlinks">Lähde: '+source(q.source)+'</div></div>'+btn(a.qi===a.knowledgeCount05-1?"Päätä osio":"Seuraava tehtävä →","qnext","full"):"";
 return back("← Tehtävävalikko","hub")+'<div class="row"><div><div class="eyebrow">'+esc(p.title)+' · Tietokysymykset</div><h2>Tehtävä '+(a.qi+1)+'/'+a.knowledgeCount05+'</h2></div>'+badge("Max "+Math.floor(quizMax(a)/2)+" p","gold")+'</div>'+bar(a.qi,a.knowledgeCount05)+'<section class="section panel stack"><div class="row">'+badge(label)+'<small>Max '+cap+' p</small></div><h2>'+esc(q.ask)+'</h2>'+task07Markup(q,s)+feedback+'</section>';
};
document.addEventListener("click",e=>{
 let t=e.target.closest("[data-a]");if(!t||t.disabled||working)return;
 let [act,v,w]=t.dataset.a.split(":");
 if(!["tf07","risk07","risk07-skip","matchleft07","matchright07"].includes(act))return;
 let q=currentQ(),s=makeQ();if(!isTask07(q)||s.feedback)return;
 e.preventDefault();e.stopImmediatePropagation();
 if(act==="tf07"&&q.type==="tf07"){s.flags07[+v]=w==="1"}
 if(act==="matchleft07"&&q.type==="match07"){s.matchLeft07=+v}
 if(act==="matchright07"&&q.type==="match07"&&s.matchLeft07!==undefined){
  let r=s.options[+v];
  for(let k of Object.keys(s.pairs07))if(s.pairs07[k]===r)delete s.pairs07[k];
  s.pairs07[s.matchLeft07]=r;delete s.matchLeft07;
 }
 if(act==="risk07"&&q.type==="risk07"){
  let option=s.options[+v];if(s.riskPicked07.includes(option))return;
  s.riskPicked07.push(option);
  if(!q.answer.includes(option)){s.failed07=true;return quiz07Score()}
  if(s.riskPicked07.length===q.answer.length)return quiz07Score();
 }
 if(act==="risk07-skip"&&q.type==="risk07"){
  if(s.riskPicked07.length)return quiz07Score();
  s.riskPicked07=["Ohitettu"];return quiz07Score();
 }
 save();render();
},true);
function stats07(list){
 let r=list.filter(x=>x.score===x.cap).length,p=list.filter(x=>x.score>0&&x.score<x.cap).length,w=list.filter(x=>x.score===0).length;
 return '<div class="stage-tally07"><span>✓ '+r+' oikein</span><span>◐ '+p+' osittain</span><span>× '+w+' väärin</span></div>'
}
function moduleList07(){
 ensure07();let n=cleared07().length;
 return '<section class="panel section stack"><div class="row"><h2>Tutkimusmoduulit</h2>'+badge(MODULES07.filter(m=>S.modules07.includes(m.id)).length+"/"+MODULES07.length,"good")+'</div>'+MODULES07.map(m=>{
  let open=S.modules07.includes(m.id),count=m.ids.filter(id=>record(id)?.history?.length).length;
  const prog=spaceProgress12();
  const spaceStatus='<div class="space-progress12"><small>Vähintään 600 p: '+Math.min(5,prog.silver)+'/5 kohdetta</small>'+bar(Math.min(5,prog.silver),5)+'<small>TAI yhteispisteet: '+points(prog.total)+' / 4 000 p</small>'+bar(Math.min(4000,prog.total),4000)+'<small>Valmistuneita eri kohteita '+Math.min(5,prog.count)+'/5 · kunkin kohteen paras tulos lasketaan kerran.</small></div>';
  return '<div class="module07 '+(open?"open07":"locked07")+'"><div class="module-icon07">'+m.icon+'</div><div class="module-main07"><strong>'+m.name+'</strong><small>'+esc(m.desc)+'</small><small>'+ (open?"Avattu · "+count+"/"+m.ids.length+" tutkittu":m.id==="space"?"Lukittu · osaaminen tai kokemus":"Lukittu · "+Math.min(n,m.need)+"/"+m.need+" valmistunutta matkaa")+'</small>'+(!open?(m.id==="space"?spaceStatus:bar(n,m.need)):"")+'</div><span class="module-status07">'+(open?"✓":"🔒")+'</span></div>'
 }).join("")+'<div class="module07 '+(S.secretUnlocked07?"open07 secret07":"locked07")+'"><div class="module-icon07">✷</div><div class="module-main07"><strong>Salattu taajuus</strong><small>'+ (S.secretUnlocked07?"Bonusyhteys avattu! Etsi uusi signaali aikakoneella.":"Aukeaa viiden valmistuneen tavallisen matkan jälkeen, kun kolme eri kohdetta on saanut kultatuloksen (≥ 800 p) vähintään kahdesta moduulista.")+'</small></div><span class="module-status07">'+(S.secretUnlocked07?"✓":"🔒")+'</span></div></section>';
}
function artifact07(p,large=false){
 const r=record(p.id),i=PACKS.indexOf(p),done=!!r?.history?.length,n=latest07(p);
 if(!done)return '<article class="artifact-card07 locked07"><div class="artifact-img07 mystery07">?</div><strong>Tuntematon artefakti</strong><small>Tutki kohde loppuun</small></article>';
 let x=(i%4)*100/3,y=Math.floor(i/4)*100/3;
 return '<article class="artifact-card07 '+(large?"large07":"")+'"><div class="artifact-img07 '+(p.artifact14?"artifact14":Number.isInteger(p.artIndex12)?"artifact12":Number.isInteger(p.artIndex11)?"artifact11":"")+'" role="img" aria-label="'+esc(p.item)+' – pelin kuvitus" style="'+(p.artifact14?"background-image:url("+esc(p.artifact14)+");":"")+'--artifact-x:'+x+'%;--artifact-y:'+y+'%;--art11-x:'+(Number.isInteger(p.artIndex11)?p.artIndex11*25:0)+'%;--art12-x:'+(Number.isInteger(p.artIndex12)?p.artIndex12*100/3:0)+'%"><span class="artifact-label07">◈ '+String(i+1).padStart(2,"0")+'</span></div><div class="artifact-detail07"><div class="row"><small>'+esc(p.title)+'</small>'+medalTag07(n)+'</div><strong>'+esc(p.item)+'</strong><small>'+esc(p.subtitle)+' · paras '+points(best07(p))+' p</small></div></article>'
}
function collection07(){
 let reached=PACKS.filter(p=>record(p.id)?.history?.length),remaining=PACKS.filter(p=>!p.bonus07).length-cleared07().length;
 return back("← Matkapäiväkirja","nav:home")+'<section class="hero"><div class="eyebrow">ARKISTOHOLVI</div><h1>Artefaktikokoelma</h1><p>Jokaisesta loppuun tutkitusta kohteesta tallentuu yksilöllinen kuvitteellinen muistoesine. Artefaktit säilyvät, vaikka uusintamatkan pisteet laskisivat.</p><div class="row">'+badge(reached.length+" kerättyä","gold")+'<small>'+remaining+' tavallista löytöä jäljellä</small></div></section><div class="artifact-grid07 section">'+reached.map(p=>artifact07(p)).join("")+(remaining>0||S.secretUnlocked07&&!record("p-z47")?.history?.length?artifact07({id:"locked"}):"")+'</div><small>Pelin artefaktit ovat tekoälyllä luotuja kuvituksia, eivät historiallisten esineiden dokumentaarisia valokuvia.</small>';
}
function achievements07(){
 ensure07();const n=Object.keys(S.achievements07).length;
 return back("← Matkapäiväkirja","nav:home")+'<section class="hero"><div class="eyebrow">Tutkijaprofiili</div><h1>Saavutukset</h1><p>Saavutus jää pysyvästi talteen. Palkkio myönnetään vain kerran.</p>'+bar(n,ACH07.length)+'<strong>'+n+' / '+ACH07.length+' avattu</strong></section><section class="panel section stack">'+ACH07.map(([id,name,desc,glyph,reward])=>'<div class="achievement07 '+(S.achievements07[id]?"earned07":"locked07")+'"><div class="achievement-icon07">'+glyph+'</div><div><strong>'+esc(name)+'</strong><small>'+esc(desc)+'</small><small>'+ (S.achievements07[id]?"✓ Avattu":"Lukittu")+" · ◆ "+reward+'</small></div></div>').join("")+'</section><section class="panel section stack"><h2>Mitalit</h2><p>Kohteen mitali kuvaa viimeisintä kokonaispistemäärää. Paras tulos näkyy artefaktissa. Saavutukset eivät peruunnu uusinnassa.</p>'+MEDALS07.slice(0,4).map(m=>'<div class="row">'+medalTag07(m.min)+'<strong>'+m.min+'–'+(m.min===950?1000:MEDALS07[MEDALS07.indexOf(m)-1].min-1)+' p</strong></div>').join("")+'</section>'
}
missionRow=function(p){
 let h=V07.missionRow(p),r=record(p.id);return h.replace('<strong>'+esc(p.title)+'</strong>','<strong>'+esc(p.title)+'</strong>'+medalTag07(latest07(p))).replace(/\d+ ilmaista uusintaa/g,"◆ "+replayFee07(r)+" / uusinta");
};
home=function(){
 let h=V07.home(),ordinary=PACKS.filter(p=>!p.bonus07),missing=ordinary.filter(p=>!record(p.id)?.unlocked).length+(S.secretUnlocked07&&!record("p-z47")?.unlocked?1:0);
 h=h.replace(discovered()+'/'+PACKS.length,discovered()+'/'+(ordinary.length+(S.secretUnlocked07?1:0))).replace(/\d+ tuntematonta signaalia/,missing+" tuntematonta signaalia");
 if(!missing&&!S.active)h=h.replace("Tuntematon signaali","Tavalliset signaalit tutkittu").replace("Siirry aikakoneeseen →","Avaa atlas").replace('data-a="nav:machine"','data-a="nav:atlas"');
 return h+'<div class="collection-buttons07 section">'+btn("◈ Artefaktit · "+completed(),"nav:collection07","secondary full")+btn("✦ Saavutukset · "+Object.keys(S.achievements07||{}).length+"/"+ACH07.length,"nav:achievements07","secondary full")+'</div>'+moduleList07();
};
machine=function(){return V07.machine()+moduleList07()};
atlas=function(){
 let h=V07.atlas(),list=PACKS.filter(p=>record(p.id)?.history?.length);
 return h+'<section class="panel section stack"><div class="row"><h2>Tutkimusmitalit</h2>'+badge(list.length+" tutkittu")+'</div>'+list.map(p=>'<div class="row"><span>'+esc(p.title)+'</span>'+medalTag07(latest07(p))+'</div>').join("")+btn("Artefaktikokoelma","nav:collection07","secondary full")+'</section>';
};
result=function(){
 let v=S.lastResult,p=byId(v?.id),h=V07.result();if(!p||!v)return h;
 let n=latest07(p),r=record(p.id);
 return '<section class="panel section stack award-summary07"><div class="row"><h2>Artefakti tallennettu</h2>'+medalTag07(n)+'</div>'+artifact07(p,true)+(v.newAwards07?.length?'<div class="feedback good"><strong>Saavutuksia avattu</strong><p>'+esc(v.newAwards07.join(" · "))+'</p></div>':"")+(v.openedModules07?.length?'<div class="feedback good"><strong>Aikakonetta päivitetty</strong><p>'+esc(v.openedModules07.join(" · "))+'</p></div>':"")+(v.secretNew07?'<div class="feedback good"><strong>Salattu taajuus avattu</strong><p>Aikakone voi nyt löytää uuden bonusyhteyden.</p></div>':"")+btn("Katso kokoelma","nav:collection07","secondary full")+'</section>'+h+(r.yearResult07?yearPanel07(p,r.yearResult07):"")+(v.review?.length?'<section class="panel section stack"><h2>Vastaustiivistelmä</h2><strong>Tietokysymykset</strong>'+stats07(v.review.slice(0,v.knowledgeCount05))+'<strong>Kuva- ja karttatehtävät</strong>'+stats07(v.review.slice(v.knowledgeCount05))+'</section>':"");
};
settings=function(){return V07.settings().replace("0.6.0","0.7.0").replace("Kohteiden ja ratkaisuhuoneiden kuvitukset ovat taiteellisia","Kohteiden ja artefaktien kuvitukset ovat taiteellisia")};
render=function(){
 ensure07();
 if(screen==="collection07"||screen==="achievements07"){
  document.body.dataset.theme="base";header();el("app").innerHTML='<div class="screen">'+(screen==="collection07"?collection07():achievements07())+'</div>';return
 }
 V07.render();
};
function cin07(kind,callback,score=0,p=null){return cinema08(kind,callback,score,p)}
warp=function(cb){cin07("jump",cb)};
go=function(to){
 V07.go(to);
 if(to==="intro"&&!S.intro&&!S.prologueSeen07){S.prologueSeen07=true;save();cin07("intro",()=>{})}
};
finish=function(){
 let a=S.active;if(!IS05())return V07.finish();if(a.qi!==a.questions.length||a.specialState05&&!a.specialState05.done)return;
 ensure07();const oldModule=S.modules07.slice(),oldSecret=!!S.secretUnlocked07,p=byId(a.id);
 V07.finish();
 if(S.active||!S.lastResult)return;
 const awards=updateAwards07(),newModule=MODULES07.filter(m=>S.modules07.includes(m.id)&&!oldModule.includes(m.id)).map(m=>m.name);
 S.lastResult.newAwards07=awards;S.lastResult.openedModules07=newModule;S.lastResult.secretNew07=!!S.secretUnlocked07&&!oldSecret;save();render();
 cin07("result",()=>{},latest07(p),p);
};
const oldMaybe07=maybeUnlock05;
maybeUnlock05=function(confirmed=false){
 let a=S.active,p=byId(a?.id),done=a?.foundPlace!==null&&a?.foundTime!==null;
 const v=oldMaybe07(confirmed);
 if(done&&p&&record(p.id)?.unlocked){updateAwards07();save();render()}
 return v
};
ensure02();ensure07();updateAwards07();save();render();
if(screen==="intro"&&!S.intro&&!S.prologueSeen07){S.prologueSeen07=true;save();cin07("intro",()=>{})}
