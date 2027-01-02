"use strict";
const V4={unlock,submitUnlock,hub,newRun,finish,result,settings,safeImport,quiz,nextQ,render,go,runView,archiveResults,atlas,art03,mapClue03};
const IS05=()=>S.active?.mode==="run"&&S.active.layout===5;
const cap05=200,KNOW05=10,VIS05=10;
function art05Photo(p,kind,extra=""){
 let path=p.art05?.[kind]||p.art05?.room;
 return '<div class="art05-photo '+extra+'"><img src="'+esc(path)+'" alt="Tutkimusympäristö, lähde matkaraportissa"></div>';
}
function art12(p,extra=""){return '<div class="art05-photo art12 '+extra+'" aria-label="Kohteen kuvitus"><div class="art12-cell" style="--art12-x:'+(p.artIndex12*100/3)+'%"></div></div>'}
function art11(p,extra=""){return '<div class="art05-photo art11 '+extra+'" aria-label="Kohteen kuvitus"><div class="art11-cell" style="--art11-x:'+(p.artIndex11*25)+'%"></div></div>'}
art03=function(p,look="room",extra=""){return p.art14?'<div class="art05-photo art14 '+extra+'" aria-label="Kuvitteellinen tutkimusympäristö">'+'<img src="'+esc(p.art14)+'" alt="Chronatlasin havainnekuva" loading="eager">'+'</div>':Number.isInteger(p.artIndex12)?art12(p,extra):Number.isInteger(p.artIndex11)?art11(p,extra):p.art05?art05Photo(p,look,extra):V4.art03(p,look,extra)};
mapClue03=function(p,h){return Number.isInteger(p.artIndex12)?art12(p,h===0?"clue12-close":""):Number.isInteger(p.artIndex11)?art11(p):p.art05?art05Photo(p,p.planet==="saturn"&&h===0?"room":"place"):V4.mapClue03(p,h)};
function ensureCoord05(a){
 ensureUnlock03(a);ensureYear04(a);
 if(!["place","time"].includes(a.track05)){a.track05=a.foundPlace===null?"place":"time";save()}
}
function maybeUnlock05(confirmed=false){
 let a=S.active,p=byId(a?.id);if(!p||a.mode!=="unlock")return;
 if(confirmed&&a.foundPlace!==null&&a.foundTime!==null){
  S.records[p.id]={unlocked:true,unlockPlace:a.foundPlace,unlockTime:a.foundTime,unlockedAt:new Date().toISOString(),replays:0,latest:null,history:[],seen:[]};
  if(typeof yearResult07==="function")S.records[p.id].yearResult07=yearResult07(p,a);
  if(!packCode(p.id))S.codes[freeCode()]=p.id;
  earn("unlock:"+p.id,10);newRun(p.id,false);toast("Koordinaatit vahvistettu! +10 ◆");go("hub");return true;
 }
 // The completed coordinate remains visible until the player continues.
 if((a.track05==="place"&&a.foundPlace!==null)||(a.track05==="time"&&a.foundTime!==null))window.scrollTo({top:0,behavior:"instant"});
 save();render();return false;
}
function coordActions05(h,a,k){
 // At the last clue the coordinates are handed over, without identification points.
 h=h.replaceAll("u03-hint:"+k,"u05-hint:"+k).replaceAll("u03-paid:"+k,"u05-paid:"+k);
 let last=(k==="place"?a.hintPlace:a.hintTime)>=2;
 if(last)h=h.replace("Lisävihje −20 p","Paljasta vastaus → 0 p").replace(/<button[^>]*data-a="u05-paid:[^"]*"[^>]*>[^<]*<\/button>/,"");
 return h;
}
unlock=function(){
 const a=S.active,p=byId(a?.id);if(!p)return home();ensureCoord05(a);
 let pl=a.foundPlace!==null,ti=a.foundTime!==null,k=a.track05;
 let tab=(id,done,label,num)=>'<button type="button" class="unlocktab05 '+(k===id?"current":"")+'" data-a="u05-tab:'+id+'"><strong>'+label+'</strong><small>'+(done?"✓ "+num+" / 100 p":"Tunnistamatta")+'</small>'+(done?'<small class="unlockvalue14">'+esc(id==="place"?correctPlace(p):correctTime(p))+'</small>':"")+'</button>';
 let block=k==="place"?coordBlock03(p,a,"place"):timeCard04(p,a);
 if(k==="place"&&pl)block='<section class="coord-card03 stack coord-result10"><div class="row"><small>Paikan tunnistuksen tulos</small>'+badge(a.foundPlace+" / 100 p",a.hintPlace<3?"good":"gold")+'</div><h2>'+(a.hintPlace>=3?"Paikka paljastettu":"✓ Paikka oikein!")+'</h2><p>Oikea sijainti: <strong>'+esc(correctPlace(p))+'</strong></p>'+(a.hintPlace<3?'<p>Arvauksesi: '+esc(a.placeText||correctPlace(p))+'</p>':'<small>Viimeinen vihje paljasti sijainnin.</small>')+'</section>';
 if(k==="time"&&ti)block=yearPanel07(p,yearResult07(p,a));
 if(k==="time"&&!ti){
  block=block.replace("Osuma oikeaan vuoteen tai kohteen hyväksyttyyn aikaikkunaan riittää. Vuotta 0 ei käytetä.","Tapahtumavuosi pisteytetään tarkkuuden mukaan. Ajanjaksoon osuminen antaa täydet jäljellä olevat pisteet. Myös lähelle ajanjaksoa osuvasta arviosta saa pisteitä. Vuotta 0 ei käytetä.");
  if(a.yearOffer06)block='<section class="coord-card03 stack"><h3>Vuosiarvaus lähellä!</h3><div class="feedback good"><strong>'+a.yearOffer06.score+' / 100 p</strong><p>'+esc(a.yearOffer06.message)+'</p></div>'+btn("Hyväksy "+a.yearOffer06.score+" p","u05-acceptyear","full")+btn(a.hintTime>=2?"Paljasta oikea vuosi (0 p)":"Arvaa uudelleen · −20 p maksimista","u05-retryyear","secondary full")+'<small>Uusi arvaus korvaa tämän tarjouksen. Tarkka vuosiluku paljastuu vasta, kun hyväksyt tuloksen tai vihjeet loppuvat.</small></section>';
 }if(p.art14&&k==="time")block=block.replace("Aikakauden kuvitus, ei arkistokuva","Kohteen kuvitus, ei arkistokuva");if(Number.isInteger(p.artIndex11)||Number.isInteger(p.artIndex12))block=block.replace("Nimetön nykykartta","Kohteen kuvitus (ei arkistokuva)").replace("Aikakauden kuvitus, ei arkistokuva","Kohteen kuvitus (ei arkistokuva)");if(p.art05)block=block.replace("Nimetön nykykartta","Aito tutkimuskuva").replace("Aikakauden kuvitus, ei arkistokuva","Aito tutkimuskuva");
 return back("← Matkapäiväkirja","nav:home")+'<section class="panel stack"><div class="row"><div><div class="eyebrow">Tuntematon signaali · '+dialText(packCode(p.id)||codeOf(S.dials))+'</div><h2>Koordinaattien selvitys</h2></div>'+badge("◆ "+S.wallet,"gold")+'</div><p>Tunnista paikka ja aika haluamassasi järjestyksessä. Molempien tunnistamisesta voi saada 100 pistettä.</p><div class="unlocktabs05">'+tab("place",pl,"Missä?",a.foundPlace)+tab("time",ti,"Milloin?",a.foundTime)+'</div><form id="unlock-form" class="stack">'+coordActions05(block,a,k)+(k==="time"&&a.yearOffer06&&!ti?"":(k==="place"?pl:ti)?(pl&&ti?btn("Avaa tutkimuskohde","u10-open","full"):btn(k==="place"?"Jatka ajan tunnistukseen":"Jatka paikan tunnistukseen","u05-tab:"+(k==="place"?"time":"place"),"full")):'<button class="btn full" type="submit">Lukitse '+(k==="place"?"paikkaveikkaus":"vuosiarvaus")+'</button>')+'</form>'+(ti&&k!=="time"&&typeof yearPanel07==="function"?yearPanel07(p,yearResult07(p,a)):"")+(pl&&k!=="place"?'<section class="coord-card03 stack coord-result10"><div class="row"><small>Paikan tunnistuksen tulos</small>'+badge(a.foundPlace+" / 100 p",a.hintPlace<3?"good":"gold")+'</div><p>Oikea sijainti: <strong>'+esc(correctPlace(p))+'</strong></p></section>':"")+(a.message&&!(k==="place"?pl:ti)?'<div class="feedback">'+esc(a.message)+'</div>':"")+'<small>Viimeinen vihje paljastaa kyseisen koordinaatin ja antaa siitä 0 p. Läheisen vuosiarvauksen voi hyväksyä tai yrittää uudelleen. Kauas osuva vuosi avaa seuraavan vihjeen.</small></section>';
};
function reveal05(a,k,p){
 if(k==="place"){a.hintPlace=3;a.foundPlace=0;a.message="Sijainti paljastettu: "+correctPlace(p)+". (0 p)"}
 else{a.hintTime=3;a.foundTime=0;a.yearOffer06=null;a.timeFeedback04="";a.message="Ajankohta paljastettu: "+correctTime(p)+". (0 p)"}
}
function advance05(k,paid){
 let a=S.active,p=byId(a?.id);if(!a||a.mode!=="unlock"||!["time","place"].includes(k))return;ensureCoord05(a);
 let h=k==="place"?"hintPlace":"hintTime",free=k==="place"?"freePlace":"freeTime",locked=k==="place"?a.foundPlace:a.foundTime;
 if(locked!==null)return;
 if(k==="time")a.yearOffer06=null;
 if(a[h]>=2){reveal05(a,k,p);maybeUnlock05();return}
 if(paid&&!spend(5))return;a[h]++;if(paid)a[free]++;a.message="Lisävihje avattu.";
 save();render();
}
submitUnlock=function(){
 let a=S.active,p=byId(a?.id);if(!a||a.mode!=="unlock"||!p)return;ensureCoord05(a);let k=a.track05;
 if(k==="place"){
  if(a.foundPlace!==null)return maybeUnlock05();
  let v=String(a.placeText||"").trim();if(!v)return toast("Kirjoita tai valitse paikka.");
  let norm=normalize(v);if(norm===a.lastPlace04)return toast("Muuta arvausta ennen uutta yritystä.");
  a.lastPlace04=norm;if(placeMatch03(v,p)){a.foundPlace=scoreUnlock03(a,"place");a.message="Paikka oikein: "+correctPlace(p)+"!"}else{a.wrongPlace++;a.message="Paikka ei täsmää. Kokeile uudelleen tai avaa vihje."}
 }else{
  if(a.foundTime!==null)return maybeUnlock05();
  if(a.yearOffer06)return toast("Hyväksy pistetarjous tai valitse uusi arvaus.");
  let y=signedYear04(a);if(y===null)return toast("Kirjoita kelvollinen vuosiluku (ei vuotta 0).");
  if(y===a.lastYear04)return toast("Muuta vuosiarvausta ennen uutta yritystä.");
  a.lastYear04=y;let goal=p.timeTarget06||{kind:"range",range:p.clue03.window},[lo,hi]=goal.kind==="event"?[goal.year,goal.year]:goal.range;
  let d=y<lo?yearDistance06(y,lo):y>hi?yearDistance06(y,hi):0,cap=scoreUnlock03(a,"time");
  let raw=yearPoints06(d,goal);
  if(raw===100){a.foundTime=cap;a.timeText=String(y);a.timeFeedback04="";a.message="Osuit "+(lo===hi?"oikeaan vuoteen":"ajanjaksoon")+" vastauksella "+displayYear04(y)+"!"}
  else if(raw!==null&&raw>0){
   let early=y<lo,score=Math.round(raw*cap/100);
   a.yearOffer06={year:y,score,message:"Arvauksesi "+displayYear04(y)+". Oikea ajankohta on "+(early?"arvaustasi myöhempi":"arvaustasi aikaisempi")+", mutta olet lähellä."};a.timeFeedback04="";a.message="";
  }else{
   let early=y<lo;a.timeFeedback04="Arvauksesi "+displayYear04(y)+". "+(early?"Oikea ajankohta on arvaustasi myöhempi – arvaa lähempää nykyaikaa.":"Oikea ajankohta on arvaustasi aikaisempi – arvaa kauempaa menneisyydestä.");
   if(a.hintTime>=2){let feedback=a.timeFeedback04;reveal05(a,"time",p);a.message=feedback+" "+a.message}else{a.hintTime++;a.timeFeedback04+=" Seuraava aikavihje avattiin.";a.message="Ajankohta ei täsmää."}
  }
 }
 maybeUnlock05();
};
function yearDistance06(a,b){return Math.abs(a-b)-(a*b<0?1:0)}
function yearPoints06(d,goal){
 let span=goal.kind==="range"?yearDistance06(goal.range[0],goal.range[1]):0;
 let factor=Math.max(1,Math.min(8,Math.ceil(span/50)));
 let bands=goal.bands||[2,5,10,20].map(v=>v*factor);
 return d===0?100:d<=bands[0]?90:d<=bands[1]?80:d<=bands[2]?60:d<=bands[3]?40:null
}
function acceptYear06(retry){
 let a=S.active,p=byId(a?.id),o=a?.yearOffer06;if(a?.mode!=="unlock"||!o||a.foundTime!==null)return;
 a.yearOffer06=null;
 if(retry){if(a.hintTime>=2){reveal05(a,"time",p)}else{a.hintTime++;a.timeFeedback04=o.message+" Uusi aikavihje avattu.";a.message="Arvaa uudelleen."}}
 else {a.foundTime=o.score;a.timeText=String(o.year);a.timeFeedback04="";a.message="Läheinen vuosiarvaus hyväksytty. Tunnistuspisteet "+o.score+" p."}
 maybeUnlock05();
}
/* New 10 + 10 bank selection. */
function answerTerms06(q){
 let val=q.type==="map"?q.answerLabel:q.optionLabels05?.[q.answer]||q.answer;
 let list=Array.isArray(val)?val:[val];
 if(q.type==="match07")list=q.pairs07.flatMap(r=>[r.left,r.right]);
 if(q.type==="tf07")list=q.rows07.map(r=>r.text);
 return [...new Set(list.filter(v=>typeof v==="string"&&normalize(v).length>=4||typeof v==="number"&&Math.abs(v)>=1000&&Math.abs(v)<=2026).map(v=>normalize(v)))];
}
function revealRaw06(q){
 return [q.ask,q.explain,q.type==="map"?q.answerLabel:q.answer,q.historyText09,...Object.values(q.optionLabels05||{}),...(q.rows07||[]).flatMap(r=>[r.text,r.explain]),...(q.pairs07||[]).flatMap(r=>[r.left,r.right])].flat(Infinity).join(" ")
}
function revealTerms06(q){return normalize(revealRaw06(q))}
function sameAsset06(a,b){
 let ax=[...(a.photoKeys06||[]),...Object.values(a.visualOptions05||{}),a.image].filter(Boolean),bx=[...(b.photoKeys06||[]),...Object.values(b.visualOptions05||{}),b.image].filter(Boolean);
 return ax.some(x=>bx.includes(x));
}
function conflict06(a,b,strict=true){
 if(!a||!b)return false;
 if(a.id===b.id||a.topic06&&a.topic06===b.topic06||sameAsset06(a,b))return true;
 let aTerms=answerTerms06(a),bTerms=answerTerms06(b);
 if(aTerms.some(x=>bTerms.includes(x)))return true;
 if(a.type==="number"&&b.type==="number"&&a.answer===b.answer)return true;
 if(!strict)return false;
 let ar=revealTerms06(a),br=revealTerms06(b);
 // Avoid directly revealing another answer before or after it, including labels of every revealed picture.
 const has=(x,q,n)=>{
  if(x==="marsis")return /\bMARSIS\b/.test(revealRaw06(q));
  if(x.length>=6)return n.includes(x);
  if(x.length<4||["meri","kuu","maan","maa","vesi","savi","kieli","tiede","jaat","rauta","valo","kivi","pinta"].includes(x))return false;
  const words=revealRaw06(q).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").split(/[^a-z0-9]+/);
  return words.some(w=>w===x||["n","in","ssa","sta","lla","lta","lle","ksi","a","t","jen"].some(end=>w===x+end))
 };
 return aTerms.some(x=>has(x,b,br))||bTerms.some(x=>has(x,a,ar));
}
function choose05(p,r){
 let by=Object.fromEntries(p.questions.map(q=>[q.id,q])),seen=new Set(r.seen||[]),prev=new Set(r.history?.at(-1)?.questionIds||[]);
 const leaked=id=>typeof clueLeak13==="function"&&clueLeak13(by[id],p);
 const sorted=xs=>shuffle(xs).filter(x=>by[x]&&!by[x].retired).sort((a,b)=>Number(leaked(a))-Number(leaked(b))||Number(seen.has(a))-Number(seen.has(b))||Number(prev.has(a))-Number(prev.has(b)));
 let best=null,bestValue=-Infinity;
 const ids=[...new Set([...p.knowledge05,...p.visual05])],cache={};
 for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){let a=by[ids[i]],b=by[ids[j]],val=conflict06(a,b,false)?2:conflict06(a,b,true)?1:0;cache[ids[i]+"|"+ids[j]]=cache[ids[j]+"|"+ids[i]]=val}
 const conflict=(a,b,strict)=>a===b||cache[a+"|"+b]>=(strict?1:2);
 const visualType=q=>q.visualMode06?"group":q.visualOptions05?"options":q.image?"photo":q.anim?"anim":q.type==="map"?"pin":"mark";
 const variety=(id,list)=>list.filter(x=>visualType(by[x])===visualType(by[id])).length;
 for(let attempt=0;attempt<110;attempt++){
  let fact=sorted(p.knowledge05),vis=sorted(p.visual05),k=[],v=[],all=[],relaxed=attempt>=85;
  const ok=id=>!all.includes(id)&&all.every(x=>!conflict(id,x,!relaxed));
  function pick(pool,dest,f,diversity=false){
   let a=pool.filter(x=>ok(x)&&f(by[x]));
   if(diversity)a.sort((x,y)=>Number(seen.has(x))-Number(seen.has(y))||variety(x,dest)-variety(y,dest));
   if(a.length){dest.push(a[0]);all.push(a[0]);return true}return false;
  }
  // Reserve the multipart knowledge formats before choosing other topics.
  pick(fact,k,q=>q.type==="tf07");pick(fact,k,q=>q.type==="risk07");pick(fact,k,q=>q.type==="match07");
  // Start with varied visual media, prioritise both new image formats on alternate visits.
  pick(vis,v,q=>q.historical09);
  pick(vis,v,q=>q.visualMode06==="odd"||q.visualMode06==="match");
  pick(vis,v,q=>q.visualOptions05&&!q.visualMode06);
  pick(vis,v,q=>q.image);
  pick(vis,v,q=>q.type==="map");
  pick(vis,v,q=>q.anim);
  pick(fact,k,q=>q.type==="multi");pick(fact,k,q=>q.type==="order");pick(fact,k,q=>q.type==="open");pick(fact,k,q=>q.type==="number");
  // New 1.5 destinations favour pictures while retaining four map tasks.
  if(p.media15){while(v.length<VIS05&&v.filter(id=>by[id].image||by[id].visualOptions05).length<6){if(!pick(vis,v,q=>q.image||q.visualOptions05,true))break}}
  // Balance banks while reserving enough available candidates in each.
  while(k.length<KNOW05||v.length<VIS05){
   let did=false;
   if(v.length<VIS05)did=pick(vis,v,()=>true,true)||did;
   if(k.length<KNOW05)did=pick(fact,k,()=>true)||did;
   if(!did)break;
  }
  let size=k.length+v.length,valid=k.length===KNOW05&&v.length===VIS05;
  let strictConflicts=all.reduce((z,x,i)=>z+all.slice(0,i).filter(y=>conflict(x,y,true)).length,0);
  let score=size*1000+(valid?10000:0)+k.filter(id=>["tf07","risk07","match07"].includes(by[id].type)).length*500-strictConflicts*1000-all.filter(leaked).length*300-all.filter(x=>seen.has(x)).length*12-all.filter(x=>prev.has(x)).length*3+new Set(v.map(x=>visualType(by[x]))).size*5;
  if(score>bestValue){bestValue=score;best={k:k.slice(),v:v.slice(),strictConflicts}}
  if(valid&&strictConflicts===0&&k.filter(id=>["tf07","risk07","match07"].includes(by[id].type)).length===3&&all.every(x=>!seen.has(x)&&!leaked(x)))break;
 }
 // Fallback only for a legacy incomplete content pack; never duplicate an ID.
 let {k,v}=best;
 for(let id of sorted(p.knowledge05))if(k.length<KNOW05&&!k.includes(id)&&!v.includes(id))k.push(id);
 for(let id of sorted(p.visual05))if(v.length<VIS05&&!v.includes(id)&&!k.includes(id))v.push(id);
 return [...shuffle(k),...shuffle(v)];
}

newRun=function(id,replay,migrate=false){
 const p=byId(id),r=record(id);if(!p||!r?.unlocked)return;
 if(replay&&!migrate){if(r.latest===null||S.active)return;if(!spend(typeof replayFee07==="function"?replayFee07(r):RETRY_COST))return;r.replays++}
 let questions=choose05(p,r);
 S.active={id,mode:"run",layout:5,revision06:7,special:null,special05:p.special05?.kind||null,replay:!!replay,questions,knowledgeCount05:KNOW05,qi:0,quizPoints:0,quizAnswers:[],inQuiz:false,qstate:null,games:{},mini:null,scannerUsed:false,scans:0,specialOpen05:false,specialState05:p.special05?gameInit05(p.special05.kind):null,started:new Date().toISOString()};
 save();
};
function stageBlock05(n,title,desc,done,count,lock,action,budget){
 let list=S.active.quizAnswers.slice(n===1?0:S.active.knowledgeCount05,n===1?S.active.knowledgeCount05:undefined),actual=sum(list.map(v=>v.score)),right=list.filter(v=>v.score===v.cap).length,partial=list.filter(v=>v.score>0&&v.score<v.cap).length,wrong=list.filter(v=>v.score===0).length;
 return '<section class="panel section stack stage05 '+(lock?"locked04":"")+'"><div class="row"><div><div class="eyebrow">Osio '+n+'</div><h2>'+esc(title)+'</h2></div>'+badge(done===count?"✓ Valmis":budget+" p",done===count?"good":"gold")+'</div><p>'+esc(desc)+'</p><div class="row"><small>'+done+' / '+count+' tehtävää</small><small>'+actual+' / '+budget+' p</small></div>'+(list.length?'<div class="stage-tally07"><span>✓ '+right+' oikein</span><span>◐ '+partial+' osittain</span><span>× '+wrong+' väärin</span></div>':"") +bar(done,count)+btn(done===count?"Suoritettu":lock?"Edellinen osio ensin":done?"Jatka":"Aloita",action,"secondary full",lock||done===count)+'</section>';
}
hub=function(){
 if(!IS05())return V4.hub();
 let a=S.active,p=byId(a.id),r=record(a.id),k=Math.min(a.knowledgeCount05,a.qi),v=Math.max(0,a.qi-a.knowledgeCount05),vn=a.questions.length-a.knowledgeCount05,sp=p.special05,done=a.qi+(sp&&a.specialState05.done?1:0),count=a.questions.length+(sp?1:0),budget=sp?300:400;
 return back("← Matkapäiväkirja","nav:home")+'<section class="mission03">'+art03(p,"room","mission-art03")+'<div class="mission-text03"><div class="eyebrow">'+esc(p.era)+' · '+(a.replay?"Uusintamatka":"Arkisto avattu")+'</div><h1>'+esc(p.title)+'</h1><p>'+esc(p.subtitle)+'</p><p>'+esc(p.story)+'</p></div></section><div class="stats"><div class="stat"><strong>'+(r.unlockPlace+r.unlockTime)+'/200</strong><span>Tunnistus</span></div><div class="stat"><strong>'+done+'/'+count+'</strong><span>Tehtävää</span></div><div class="stat"><strong>'+(a.quizPoints+(a.specialState05?.score||0))+'/800</strong><span>Tutkimuspisteitä</span></div></div>'+(a.replay?'<div class="feedback bad">Uusin tulos korvaa vanhan '+r.latest+'/800 p.</div>':"")+
 (typeof yearPanel07==="function"&&r.yearResult07?yearPanel07(p,r.yearResult07):"")+stageBlock05(1,"Tietokysymykset","Yleistietoa: väitteet, riskivalinnat, yhdistely, avoimet vastaukset ja aikajärjestys.",k,a.knowledgeCount05,false,"quiz-start",budget)+
 stageBlock05(2,"Kuvat ja kartat","Tunnista kuvia, lippuja, maiden muotoja, karttojen kohteita tai havainnollistuksia; sijoita paikkoja kartalle.",v,vn,k<a.knowledgeCount05,"quiz-start",budget)+
 (sp?'<section class="panel section stack stage05"><div class="row"><div><div class="eyebrow">Osio 3 · Special</div><h2>'+esc(sp.name)+'</h2></div>'+badge(a.specialState05.done?"✓ Valmis":"200 p",a.specialState05.done?"good":"gold")+'</div>'+art03(p,"room","challenge-art04")+'<p>'+esc(sp.brief)+'</p>'+btn(a.specialState05.done?"Suoritettu":a.specialState05.started?"Jatka peliä":"Pelaa","g05-open","full",a.specialState05.done||a.qi<a.questions.length)+'</section>':"")+
 '<section class="section panel stack"><div class="row"><h2>Arkisto valmis?</h2><strong>'+done+'/'+count+'</strong></div>'+bar(done,count)+'<p>Oikea vastaus, pisteet ja lähteet avautuvat heti tehtävän jälkeen. Lopuksi näet koko matkaraportin.</p>'+btn("Tallenna matka","finish","full",done!==count)+'</section>';
};
nextQ=function(){
 let a=S.active;
 if(IS05()&&a.qstate?.feedback&&a.qi===a.knowledgeCount05-1){a.qi++;a.qstate=null;a.inQuiz=false;save();go("hub");return}
 V4.nextQ();
};
/* Historical game 1: a mobile five-in-a-row adaptation. */
function gameInit05(kind){
 if(kind==="probe12")return {kind,started:false,done:false,score:0,pos:42,energy:27,found:[],visited:[42],status:"Valitse viereinen ruutu. Kerää kaikki kolme mittausta ja saavuta yhteysasema."};
 if(kind==="gomoku"){
  let g={kind,started:false,done:false,score:0,board:Array(81).fill(0),last:null,moves:0,status:"Sinä aloitat mustilla kivillä."};
  if(rnd(2)){g.board[40]=2;g.last=40;g.moves=1;g.status="Vastustaja aloitti valkoisella kivellä."}return g
 }
 return {kind:"ur",started:false,done:false,score:0,pawns:[Array(4).fill(-1),Array(4).fill(-1)],turn:rnd(2),roll:null,dice:[],status:"Heitä neljää noppaa.",steps:0};
}
function game05(){return IS05()?S.active.specialState05:null}
function gameDone05(score,summary){let g=game05();if(!g||g.done)return;g.done=true;g.score=clamp(Math.round(score),0,cap05);g.summary=summary;save();render()}
function boardMove05(i){
 let g=game05();if(!g||g.kind!=="gomoku"||g.done||g.board[i]!==0)return;
 g.board[i]=1;g.last=i;g.moves++;if(boardWin03(g.board,i,1))return gameDone05(200,"Voitit muodostamalla viiden kiven rivin!");
 if(g.board.every(Boolean))return gameDone05(120,"Tasapeli.");
 let ai=boardAI03(g.board);if(ai!==null){g.board[ai]=2;g.last=ai;g.moves++;if(boardWin03(g.board,ai,2))return gameDone05(70,"Tietokone muodosti viiden kiven rivin.")}
 if(g.board.every(Boolean))return gameDone05(120,"Tasapeli.");g.status="Vastustajan kivi: "+String.fromCharCode(65+ai%9)+(Math.floor(ai/9)+1);save();render();
}
function boardGame05(g){
 return '<div class="g05-status"><span class="game-token05 black05"></span><strong>Sinä</strong><span>'+g.board.filter(x=>x===1).length+' kiveä</span><span class="game-token05 white05"></span><strong>Vastustaja</strong></div><div class="goban05" role="group" aria-label="9 kertaa 9 risteyksen pelilauta">'+g.board.map((v,i)=>'<button class="gcell05 '+(g.last===i?"last05":"")+'" data-a="g05-board:'+i+'" aria-label="'+String.fromCharCode(65+i%9)+(Math.floor(i/9)+1)+(v===1?", musta kivi":v===2?", valkoinen kivi":", vapaa")+'" '+(v?"disabled":"")+'>'+(v?'<span class="game-token05 '+(v===1?"black05":"white05")+'"></span>':i===40||[20,24,56,60].includes(i)?'<i class="hoshi05"></i>':"")+'</button>').join("")+'</div><div class="feedback">'+esc(g.status)+'</div><p>Muodosta viiden tai useamman kiven yhtenäinen rivi vaaka-, pysty- tai vinosuuntaan. Tietokone laskee siirtonsa pelitilanteesta. Voitto 200 p, tasapeli 120 p ja häviö 70 p.</p>';
}
/* Historical game 2: short adaptation of the Mesopotamian race-board. */
const URPATH05=[[3,2,1,0,8,9,10,11,12,13,14,15,7,6],[19,18,17,16,8,9,10,11,12,13,14,15,23,22]];
const ROS05=new Set([0,16,11,6,22]);
const FIN05=14;
function urCell05(pl,pos){return pos>=0&&pos<FIN05?URPATH05[pl][pos]:null}
function urLegal05(g,pl,roll){
 let choices=[];if(roll===0)return choices;
 for(let i=0;i<4;i++){let p=g.pawns[pl][i];if(p===FIN05)continue;let next=p+roll;if(next>FIN05)continue;
  if(next===FIN05){choices.push({i,next,cell:null,capture:-1,bonus:false});continue}
  let cell=urCell05(pl,next);
  if(g.pawns[pl].some((x,j)=>j!==i&&urCell05(pl,x)===cell))continue;
  let capture=g.pawns[1-pl].findIndex(x=>urCell05(1-pl,x)===cell);
  if(capture>=0&&ROS05.has(cell))continue;
  choices.push({i,next,cell,capture,bonus:ROS05.has(cell)});
 }
 return choices;
}
function urDice05(){return Array.from({length:4},()=>rnd(2))}
function urApply05(g,m){
 let pl=g.turn;g.pawns[pl][m.i]=m.next;if(m.capture>=0)g.pawns[1-pl][m.capture]=-1;
 g.steps++;
 if(g.pawns[pl].every(p=>p===FIN05)){gameDone05(pl===0?200:65+Math.round(g.pawns[0].filter(x=>x===FIN05).length*30),pl===0?"Veit kaikki neljä nappulaa maaliin.":"Vastustaja vei nappulansa ensin maaliin. Omat maalissa: "+g.pawns[0].filter(x=>x===FIN05).length+"/4.");return}
 g.roll=null;g.status=(pl===0?"Sinä siirsit.":"Vastustaja siirsi.")+(m.capture>=0?" Vastustajan nappula palasi lähtöön.":"")+(m.bonus?" Ruusuke antaa uuden heiton.":"");
 if(!m.bonus)g.turn=1-pl;
}
function urRoll05(g){
 if(g.roll!==null||g.done)return;
 g.dice=urDice05();g.roll=sum(g.dice);let legal=urLegal05(g,g.turn,g.roll);
 if(!legal.length){g.status=(g.turn===0?"Sinä":"Vastustaja")+" heitti "+g.roll+": ei sallittuja siirtoja.";g.turn=1-g.turn;g.roll=null;return}
 g.status=(g.turn===0?"Heitit ":"Vastustaja heitti ")+g.roll+". "+(g.turn===0?"Valitse siirrettävä nappula.":"");
}
function urCPU05(g){let limit=8;while(!g.done&&g.turn===1&&limit--){urRoll05(g);if(g.turn!==1||g.done)break;if(g.roll===null)continue;let moves=urLegal05(g,1,g.roll),m=moves.sort((a,b)=>(b.next===FIN05?100:0)+(b.capture>=0?40:0)+(b.bonus?20:0)+b.next-((a.next===FIN05?100:0)+(a.capture>=0?40:0)+(a.bonus?20:0)+a.next))[0];if(m)urApply05(g,m)}}
function urAction05(action,value){
 let g=game05();if(!g||g.kind!=="ur"||g.done)return;
 if(action==="g05-roll"){if(g.turn===1)urCPU05(g);else if(g.roll===null){urRoll05(g);if(g.turn===1)urCPU05(g)}}
 if(action==="g05-pawn"&&g.turn===0&&g.roll!==null){let m=urLegal05(g,0,g.roll).find(x=>x.i===+value);if(m){urApply05(g,m);if(!g.done&&g.turn===1)urCPU05(g)}}
 save();render()
}
function urGame05(g){
 const occupied=(cell)=>[0,1].flatMap(pl=>g.pawns[pl].map((pos,i)=>urCell05(pl,pos)===cell?{pl,i}:null).filter(Boolean));
 const legal=g.turn===0&&g.roll!==null?urLegal05(g,0,g.roll):[];
 let board='<div class="ur-board05">'+Array.from({length:24},(_,i)=>{let blank=(i<8||i>=16)&&[4,5].includes(i%8);if(blank)return '<div class="ur-gap05"></div>';
 let who=occupied(i),player=who[0];return '<div class="ur-cell05 '+(ROS05.has(i)?"rosette05":"")+(Math.floor(i/8)===1?"shared05":"")+'"><span class="ur-motif05">'+(ROS05.has(i)?"✺":i%3===0?"◇":i%3===1?"◈":"✣")+'</span>'+(player?'<span class="game-token05 '+(player.pl===0?"black05":"white05")+'">'+(player.i+1)+'</span>':"")+'</div>'}).join("")+'</div>';
 return '<div class="g05-status"><strong>Sinä '+g.pawns[0].filter(x=>x===FIN05).length+'/4 maalissa</strong><strong>Vastustaja '+g.pawns[1].filter(x=>x===FIN05).length+'/4</strong></div>'+board+'<div class="ur-dice05">'+(g.dice.length?g.dice:[null,null,null,null]).map(d=>'<span class="'+(d===1?"lit05":"")+'">'+(d===null?"◇":d?"◆":"◇")+'</span>').join("")+'<strong>'+(g.roll===null?"—":g.roll)+'</strong></div><div class="feedback">'+esc(g.status)+'</div>'+btn(g.turn===1?"Vastustajan vuoro":"Heitä neljää noppaa","g05-roll","full",g.roll!==null)+
 '<div class="ur-pawns05">'+g.pawns[0].map((pos,i)=>{let m=legal.find(v=>v.i===i);return btn("● "+(i+1)+" · "+(pos<0?"Lähtö":pos===FIN05?"Maalissa":"Askel "+(pos+1))+(m?" → "+(m.next===FIN05?"maali":m.next+1):""),"g05-pawn:"+i,"secondary full",!m)}).join("")+'</div><p>Kumpikin kulkee omaa aloituskaistaa pitkin, keskellä kilpaillaan samoista ruuduista ja lopussa palataan omaan kaistaan. Ruusuke ✺ antaa lisäheiton ja suojaa nappulaa. Vastustajan tavalliselle ruudulle saapuva nappula palauttaa sen lähtöön. Maali vaatii tasan oikean silmäluvun. Pelissä ei käytetä oikeaa rahaa.</p>';
}
const PROBE12={start:42,exit:6,stations:[9,24,39],rocks:new Set([3,10,15,17,19,22,29,31,34,37,44,47]),hot:new Set([8,12,16,20,25,30,40])};
function probeNeighbors12(pos){return [pos-7,pos+7,...(pos%7>0?[pos-1]:[]),...(pos%7<6?[pos+1]:[])].filter(i=>i>=0&&i<49&&!PROBE12.rocks.has(i))}
function probeStep12(i){
 const g=game05();if(!g||g.done||g.kind!=="probe12"||!probeNeighbors12(g.pos).includes(i))return;
 const cost=PROBE12.hot.has(i)?2:1;
 if(g.energy<cost)return;
 g.pos=i;g.energy-=cost;if(!g.visited.includes(i))g.visited.push(i);
 if(PROBE12.stations.includes(i)&&!g.found.includes(i))g.found.push(i);
 if(i===PROBE12.exit&&g.found.length===3)return gameDone05(200,"Kaikki mittaukset siirretty arkistoon. Energiaa jäljellä "+g.energy+".");
 if(g.energy===0||!probeNeighbors12(i).some(x=>g.energy>=(PROBE12.hot.has(x)?2:1)))return gameDone05(35*g.found.length,"Energia loppui. Mittauksia saatiin "+g.found.length+"/3.");
 g.status=i===PROBE12.exit?"Yhteysasema saavutettu, mutta kaikkia mittauksia ei ole kerätty.":g.found.includes(i)?"Mittaus tallennettu.":"Jatka tutkimusreittiä.";
 save();render()
}
function probeView12(g){
 const steps=probeNeighbors12(g.pos);
 return '<div class="probe-hud12"><div><small>Energia</small><strong>'+g.energy+'/27</strong></div><div><small>Mittaukset</small><strong>'+g.found.length+'/3</strong></div></div>'+bar(g.energy,27)+'<div class="probe-board12" role="group" aria-label="Luotaimen reittipulma">'+Array.from({length:49},(_,i)=>{
 const rock=PROBE12.rocks.has(i),hot=PROBE12.hot.has(i),station=PROBE12.stations.includes(i),done=g.found.includes(i),here=g.pos===i,exit=i===PROBE12.exit;
 const label=here?"Luotain":rock?"Este":exit?"Yhteysasema":station?done?"Tutkittu mittausasema":"Mittausasema":hot?"Kuuma alue":"Vapaa alue";
 return '<button type="button" class="probe-tile12 '+(rock?"rock12 ":hot?"hot12 ":"")+(station?"station12 ":"")+(exit?"exit12 ":"")+(here?"here12 ":"")+(g.visited.includes(i)?"visited12 ":"")+'" data-a="g05-probe:'+i+'" aria-label="'+label+'" '+(!steps.includes(i)||g.energy<(hot?2:1)?"disabled":"")+'>'+ (here?"◉":rock?"◆":exit?"⌁":station?done?"✓":"◎":hot?"≋":"·")+'</button>'
 }).join("")+'</div><div class="probe-legend12"><span>◎ Mittaus</span><span>◆ Este</span><span>≋ Kuuma (2 energiaa)</span><span>⌁ Yhteysasema</span></div><p class="feedback">'+esc(g.status)+'</p><p>Siirry vain viereiseen ruutuun. Tavallinen siirto kuluttaa yhden energian, kuuma alue kaksi. Kerää kolme mittausta ja saavuta yhteysasema. Onnistuminen 200 p; energian loppuessa 35 p per mittaus.</p>';
}
function specialView05(){
 let a=S.active,p=byId(a?.id),g=game05(),sp=p?.special05;if(!g||!sp)return hub();
 return back("← Tutkimusvalikko","hub")+'<section class="panel stack special-panel05"><div class="row"><div><div class="eyebrow">SPECIAL · '+(g.kind==="probe12"?"Tutkimuspulma":"Historiallinen peli")+'</div><h2>'+esc(sp.name)+'</h2></div>'+badge("200 p","gold")+'</div>'+art03(p,"room","special-art05")+'<p>'+esc(sp.brief)+'</p>'+(g.done?'<div class="feedback good"><strong>Peli päättynyt.</strong><p>'+esc(g.summary)+'</p><p>Pisteet tallennettu matkaraporttiin.</p></div>'+btn("Palaa tutkimusvalikkoon","g05-back","full"):(g.kind==="probe12"?probeView12(g):g.kind==="gomoku"?boardGame05(g):urGame05(g))+btn("Lopeta peli kesken","g05-abort","secondary smallbtn"))+'<small>'+(g.kind==="probe12"?"Kuvitteellinen luotainpulma, ei todellinen lentorata.":"Historiallisesta pelistä tehty Chronatlaksen sovellus. Tarkemmat lähteet matkaraportissa.")+'</small></section>';
}
runView=function(){return IS05()&&S.active.specialOpen05?"special05":V4.runView()};
go=function(to){if(IS05()&&to==="hub"&&S.active.specialOpen05){S.active.specialOpen05=false;save()}V4.go(to)};
render=function(){if(screen==="special05"&&IS05()){ensure02();document.body.dataset.theme=byId(S.active.id).theme;header();el("app").innerHTML='<div class="screen">'+specialView05()+'</div>';return}V4.render()};
finish=function(){
 if(!IS05())return V4.finish();
 let a=S.active,p=byId(a.id),r=record(a.id),g=a.specialState05;
 if(a.qi!==a.questions.length||g&&!g.done)return;
 let sp=g?.score||0,score=a.quizPoints+sp,old=r.latest;
 for(let v of a.quizAnswers)S.knowledge[v.id]={pack:a.id,learnedAt:S.knowledge[v.id]?.learnedAt||new Date().toISOString(),best:Math.max(v.base,S.knowledge[v.id]?.best||0)};
 let specialReview=g?{name:p.special05.name,summary:g.summary,score:g.score,lesson:p.special05.lesson,source:p.special05.source}:null;
 if(specialReview){r.fieldFacts=r.fieldFacts||{};r.fieldFacts[specialReview.name]={lesson:specialReview.lesson,source:specialReview.source,kind:g.kind}}
 r.latest=score;r.history.push({score,quiz:a.quizPoints,games:g?{[p.special05.name]:sp}:{},at:new Date().toISOString(),rules:5,questionIds:a.questions.slice()});
 let earned=earn("clear:"+a.id,20);if(completed()>=3)earned+=earn("milestone:3",20);if(completed()>=6)earned+=earn("milestone:6",30);
 S.lastResult={id:a.id,old,score,quiz:a.quizPoints,game:sp,replay:a.replay,earned,rules:5,review:a.quizAnswers,knowledgeCount05:a.knowledgeCount05,specialReview};S.active=null;save();go("result")
};
function answerText05(q,response){
 let a=Array.isArray(response)?response:[response];
 return a.map(x=>q.optionLabels05?.[x]||String(x??"")).join(q.type==="order"?" → ":", ");
}
function imageCredits06(q){
 if(!q.imageCredits06)return "";
 return '<details class="image-credits06"><summary>Kuvien nimet, tekijät ja lähteet</summary>'+q.options.map(k=>{let v=q.imageCredits06[k];return v?'<div><strong>'+esc(v.label)+'</strong><small><a href="'+esc(v.page)+'" target="_blank" rel="noopener noreferrer">'+esc(v.credit)+'</a></small></div>':""}).join("")+'</details>';
}
function recap05(q,v){
 let answer=q.type==="map"?q.answerLabel||answerLabel03(q):answerText05(q,q.answer);
 let user=q.type==="map"?fmt03(v.response[0])+"°, "+fmt03(v.response[1])+"°":answerText05(q,v.response);
 return '<details class="archive-item"><summary>'+v.score+'/'+v.cap+' p · '+esc(q.ask)+'</summary>'+
 (q.visualOptions05?'<div class="visual-review05"><img src="'+esc(q.visualOptions05[q.answer])+'" alt="Oikea kuvavaihtoehto"><small>Oikea kuvavaihtoehto</small></div>':"")+(q.image?'<img class="quizphoto" src="'+esc(q.image)+'" alt="Tehtävän kuva">':"")+(q.visual04?visualMarkup04(q):"")+'<p><b>Vastauksesi:</b> '+esc(user)+'</p><p><b>Oikea vastaus:</b> '+esc(answer)+'</p>'+(q.type==="map"?'<p><b>Etäisyys:</b> '+points(v.distance)+' km</p>'+reviewMap03(q,v):"")+'<p>'+esc(q.explain)+'</p>'+imageCredits06(q)+'<div class="factlinks">Lähde: '+source(q.source)+(q.image?' · <a href="'+esc(q.imageSource)+'" target="_blank" rel="noopener noreferrer">'+esc(q.credit)+'</a>':"")+'</div></details>';
}
result=function(){
 let v=S.lastResult,p=byId(v?.id),h=V4.result();if(!p||v.rules!==5)return h;
 let r=v.review,k=v.knowledgeCount05;h=h.replace("Kohdehaaste","Special");
 if(!v.specialReview)h=h.replace(/<div class="stat"><strong>0<\/strong><span>Special<\/span><\/div>/,"");
 function section(title,list){return '<section class="panel section stack"><h2>'+title+'</h2><strong>'+sum(list.map(x=>x.score))+' / '+sum(list.map(x=>x.cap))+' p</strong>'+list.map(x=>{let q=pool(p).find(q=>q.id===x.id);return q?recap05(q,x):""}).join("")+'</section>'}
 return h+section("Tietokysymysten raportti",r.slice(0,k))+section("Kuva- ja karttaraportti",r.slice(k))+(v.specialReview?'<section class="panel section stack"><h2>Special · '+esc(v.specialReview.name)+'</h2><strong>'+v.specialReview.score+'/200 p</strong><p>'+esc(v.specialReview.summary)+'</p><p>'+esc(v.specialReview.lesson)+'</p><div class="factlinks">Lähde: '+source(v.specialReview.source)+'</div></section>':"");
};
archiveResults=function(reached,search){
 if(IS05())return '<p class="feedback">Aktiivisen kohteen koko arkisto avautuu matkan päätyttyä.</p>'+V4.archiveResults(reached.filter(p=>p.id!==S.active.id),search);
 return V4.archiveResults(reached,search)
};
atlas=function(){
 let h=V4.atlas(),ps=PACKS.filter(p=>p.art05&&p.planet&&record(p.id)?.unlocked);
 if(ps.length)h+='<section class="panel section stack"><h2>Planeetta-arkisto</h2><div class="expedition-grid03">'+ps.map(p=>'<article class="fieldcard03">'+art03(p,"place")+'<div class="fieldcard-body03"><h3>'+esc(p.title)+'</h3><p>'+esc(p.subtitle)+'</p>'+btn("Avaa tutkimus","dest:"+p.id,"secondary full",!!S.active&&S.active.id!==p.id)+'</div></article>').join("")+'</div></section>';
 return h
};
settings=function(){return V4.settings().replace("0.4.0","0.6.0").replace("22 kohdekohtaista toimintatehtävää","valinnaisia historiallisia pelejä").replace("Kuun pintakartta: NASA Scientific Visualization Studio.","Kuun pintakartta: NASA SVS. Nykyiset karttarajat ja siluetit: Natural Earth 1:50m. Planeettakuvat: NASA ja ESA.")};
safeImport=function(raw){
 let v=V4.safeImport(raw),a=v.active;
 if(a?.layout===5){let p=byId(a.id);if(!Array.isArray(a.quizAnswers)||a.qi<0||a.qi>a.questions.length||a.questions.length!==KNOW05+VIS05||a.knowledgeCount05!==KNOW05||a.questions.some(id=>!p.questions.some(q=>q.id===id))||a.special05!== (p.special05?.kind||null)||a.special05&&!a.specialState05)throw Error("Tutkimusmatkan tiedot eivät täsmää.")}
 return v;
};
document.addEventListener("click",e=>{
 let t=e.target.closest("[data-a]");if(!t||t.disabled||working)return;
 let [action,value]=t.dataset.a.split(":");
 if(!action.startsWith("u05-")&&!action.startsWith("g05-"))return;
 e.preventDefault();e.stopImmediatePropagation();
 let a=S.active;
 if(action==="u05-tab"&&a?.mode==="unlock"&&["place","time"].includes(value)){a.track05=value;a.message="";save();render();return}
 if(action==="u05-acceptyear")return acceptYear06(false);
 if(action==="u05-retryyear")return acceptYear06(true);
 if(action==="u05-hint")return advance05(value,false);
 if(action==="u05-paid")return advance05(value,true);
 if(!IS05())return;
 let g=game05();if(!g)return;
 if(action==="g05-open"&&!g.done&&a.qi===a.questions.length){a.specialOpen05=true;a.inQuiz=false;g.started=true;save();go("special05");return}
 if(action==="g05-back"){a.specialOpen05=false;save();go("hub");return}
 if(!a.specialOpen05||g.done)return;
 if(action==="g05-probe"&&g.kind==="probe12")return probeStep12(+value);
 if(action==="g05-board")return boardMove05(+value);
 if(action==="g05-roll"||action==="g05-pawn")return urAction05(action,value);
 if(action==="g05-abort"&&confirm("Lopetetaanko peli tältä matkalta? Peliä ei voi aloittaa uudelleen samalla matkalla."))return gameDone05(0,"Peli päätettiin kesken.");
},true);
ensure02();render();
