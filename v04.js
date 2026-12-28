"use strict";
/* v0.4 — a year guess instead of overlapping preset intervals. */
const V3={unlock,submitUnlock,hub,newRun,finish,result,settings,safeImport,quiz,nextQ,render};
function ensureYear04(a){
 if(a.yearVersion===4)return;
 let raw=String(a.timeText||"").trim(),[y0,y1]=timeVal03(raw);
 a.yearGuess04=Number.isFinite(y0)&&y0===y1&&y0!==0?String(Math.abs(y0)):"";
 a.era04=Number.isFinite(y0)&&y0<0?"bce":"ce";
 a.timeFeedback04="";
 a.yearVersion=4;save();
}
function signedYear04(a){
 let v=String(a.yearGuess04||"").trim();
 if(!/^\d{1,5}$/.test(v)||!Number.isInteger(+v)||+v===0)return null;
 return a.era04==="bce"?-Number(v):Number(v);
}
function displayYear04(y){return Math.abs(y)+" "+(y<0?"eaa.":"jaa.")}
function timeCard04(p,a){
 const h=a.hintTime,locked=a.foundTime!==null,score=locked?a.foundTime:scoreUnlock03(a,"time");
 return '<section class="coord-card03"><div class="row"><h3>Milloin?</h3>'+badge(locked?"✓ "+score+" p":score+" p jäljellä",locked?"good":"gold")+'</div>'+
 (locked?'<p class="coord-confirm03">'+esc(correctTime(p))+'</p>':'<div class="coord-visual03">'+(Number.isInteger(p.artIndex12)?art12(p,"time12"):art03(p,"room"))+'</div><div class="row"><small>Aikakauden kuvitus, ei arkistokuva</small><small>Vihje '+(h+1)+'/4</small></div>'+bar(h+1,4)+'<p class="coord-hint03">'+esc(p.clue03.time[h])+'</p>'+
 (a.timeFeedback04?'<div class="feedback bad">'+esc(a.timeFeedback04)+'</div>':"")+
 '<label for="year04">Arvaa yksi vuosi</label><div class="year-row04"><input id="year04" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" maxlength="5" placeholder="Vuosiluku" value="'+esc(a.yearGuess04)+'"><select id="era04" aria-label="Ennen vai jälkeen ajanlaskun alun"><option value="ce" '+(a.era04==="ce"?"selected":"")+'>jaa.</option><option value="bce" '+(a.era04==="bce"?"selected":"")+'>eaa.</option></select></div><small>Osuma oikeaan vuoteen tai kohteen hyväksyttyyn aikaikkunaan riittää. Vuotta 0 ei käytetä.</small><div class="split03">'+btn("Lisävihje −20 p","u03-hint:time","secondary smallbtn",h===3)+btn("Vihje ◆ 5","u03-paid:time","secondary smallbtn",h===3||S.wallet<5)+'</div>')+'</section>';
}
unlock=function(){
 const a=S.active,p=byId(a?.id);if(!p)return home();ensureUnlock03(a);ensureYear04(a);
 return back("← Matkapäiväkirja","nav:home")+'<section class="panel stack"><div class="row"><div><div class="eyebrow">Tuntematon signaali · '+dialText(packCode(p.id)||codeOf(S.dials))+'</div><h2>Missä ja milloin?</h2></div>'+badge("◆ "+S.wallet,"gold")+'</div><p>Tunnista paikka ja arvaa yksi vuosi. Vihjeet ja pisteet ovat toisistaan riippumattomia.</p><form id="unlock-form" class="stack">'+coordBlock03(p,a,"place")+timeCard04(p,a)+'<button class="btn full" type="submit">Lukitse valitut koordinaatit</button></form>'+(a.message?'<div class="feedback">'+esc(a.message)+'</div>':"")+'<small>Väärä paikkaveikkaus −10 p. Väärä vuosi avaa seuraavan aikavihjeen (−20 p); kun kaikki vihjeet on avattu, uusi väärä vuosi −10 p. Pisteet eivät voi laskea nollan alle.</small></section>';
};
submitUnlock=function(){
 let a=S.active,p=byId(a?.id);if(!a||a.mode!=="unlock"||!p)return;ensureUnlock03(a);ensureYear04(a);let msgs=[];
 if(a.foundPlace===null&&String(a.placeText||"").trim()&&a.lastPlace04!==normalize(a.placeText)){
  a.lastPlace04=normalize(a.placeText);
  if(placeMatch03(a.placeText,p)){a.foundPlace=scoreUnlock03(a,"place");msgs.push("Paikka oikein!")}else{a.wrongPlace++;msgs.push("Paikka ei täsmää.")}
 }
 if(a.foundTime===null&&String(a.yearGuess04||"").trim()){
  let year=signedYear04(a),[min,max]=p.clue03.window;
  if(year===null){msgs.push("Kirjoita kelvollinen vuosiluku (ei vuotta 0).")}
  else if(year===a.lastYear04){msgs.push("Muuta vuosiarvausta ennen uutta yritystä.");}
  else if(year>=min&&year<=max){a.foundTime=scoreUnlock03(a,"time");a.timeText=String(year);a.timeFeedback04="";msgs.push("Vuosi osui oikeaan aikaikkunaan!")}
  else {
   a.lastYear04=year;const late=year>max,hasMore=a.hintTime<3;
   if(hasMore)a.hintTime++;else a.wrongTime++;
   a.timeFeedback04="Arvaus "+displayYear04(year)+" oli "+(late?"liian myöhäinen.":"liian aikainen.")+(hasMore?" Seuraava aikavihje avattiin.":" Kokeile "+(late?"aikaisempaa":"myöhäisempää")+" vuotta.");
   msgs.push("Ajankohta ei täsmää.");
  }
 }
 if(a.foundPlace!==null&&a.foundTime!==null){
  S.records[p.id]={unlocked:true,unlockPlace:a.foundPlace,unlockTime:a.foundTime,unlockedAt:new Date().toISOString(),replays:0,latest:null,history:[],seen:[]};
  if(!packCode(p.id))S.codes[freeCode()]=p.id;
  earn("unlock:"+p.id,10);newRun(p.id,false);toast("Koordinaatit vahvistettu! +10 ◆");go("hub");
 }else{a.message=msgs.join(" ")||"Kirjoita ainakin yksi vastaus.";save();render()}
};
document.addEventListener("input",e=>{
 let a=S.active;if(a?.mode!=="unlock"||e.target.id!=="year04")return;
 ensureYear04(a);a.yearGuess04=e.target.value.replace(/\D/g,"").slice(0,5);e.target.value=a.yearGuess04;save();
});
document.addEventListener("change",e=>{
 let a=S.active;if(a?.mode!=="unlock"||e.target.id!=="era04")return;
 ensureYear04(a);a.era04=e.target.value==="bce"?"bce":"ce";save()
});
/* Revised expedition route. One randomly varied field challenge, distinct visual and observation stages. */
const IMAGE_COUNT04=2, OBS_COUNT04=3, FIELD_POINTS04=400, OBS_POINTS04=400;
const modern04=()=>S.active?.mode==="run"&&S.active.layout===4;
function visualMarkup04(q){
 let v=q.visual04;if(!v||v.kind!=="map")return "";
 let latSpan=v.latSpan,lonSpan=latSpan*2,[lat,lon]=v.center;
 let west=clamp(lon-lonSpan/2,-180,180-lonSpan),north=clamp(lat+latSpan/2,-90+latSpan,90);
 let x=(v.point[1]-west)/lonSpan*100,y=(north-v.point[0])/latSpan*100;
 let image=v.planet==="moon"?"assets/moon-map.jpg":(S.active?.layout===5||S.lastResult?.rules===5&&screen==="result")?"assets/borders05.png":"assets/world-hi.png";
 let cl=v.planet==="moon"?"Kuun pintakartta":"Nimetön nykykartta";
 return '<div class="visual-map04" role="img" aria-label="'+cl+', tunnistettava kohde merkitty ympyrällä"><img alt="'+cl+'" src="'+image+'" style="width:'+(360/lonSpan*100)+'%;height:'+(180/latSpan*100)+'%;left:'+(-(west+180)/lonSpan*100)+'%;top:'+(-(90-north)/latSpan*100)+'%"><span class="visual-pin04" style="left:'+clamp(x,0,100)+'%;top:'+clamp(y,0,100)+'%"></span></div><small>'+cl+' · '+(v.planet==="moon"?"NASA SVS":S.active?.layout===5?"Natural Earth":"Wikimedia Commons")+'</small>';
}
function choose04(p,r){
 let map=Object.fromEntries(p.questions.map(q=>[q.id,q]));
 let seen=new Set(r.seen);
 let recent=new Set((r.history.at(-1)?.questionIds)||[]);
 function order(pool){return shuffle(pool).sort((a,b)=>Number(seen.has(a))-Number(seen.has(b))||Number(recent.has(a))-Number(recent.has(b)))}
 let pics=order(p.visual04),visual=pics.slice(0,IMAGE_COUNT04);
 if(p.id==="p-39a"&&!seen.has(p.id+"-v3-1")&&!visual.includes(p.id+"-v3-1"))visual[0]=p.id+"-v3-1";
 // Ensure an actual photograph is included on the first new run when one is available.
 if(!r.history.some(h=>h.rules===4)&&!visual.some(id=>map[id]?.image)){
  let photo=p.visual04.find(id=>map[id]?.image);
  if(photo&&!visual.includes(photo))visual[0]=photo;
 }
 let choices=order(p.observations04),observations=[];
 const byType=t=>choices.find(id=>!observations.includes(id)&&map[id].type===t);
 let mapQuestion=byType("map");if(mapQuestion)observations.push(mapQuestion);
 let estimate=choices.find(id=>!observations.includes(id)&&["open","number","order","multi"].includes(map[id].type));if(estimate&&observations.length<OBS_COUNT04)observations.push(estimate);
 while(observations.length<OBS_COUNT04&&choices.some(id=>!observations.includes(id))){let id=choices.find(id=>!observations.includes(id)&&!observations.some(o=>map[o].type===map[id].type))||choices.find(id=>!observations.includes(id));observations.push(id)}
 return [...shuffle(visual),...shuffle(observations)];
}
newRun=function(id,replay,migrate=false){
 const p=byId(id),r=record(id);if(!p||!r?.unlocked)return;
 if(replay&&!migrate){if(r.latest===null||S.active)return;if(r.replays>=2&&!spend(RETRY_COST))return;r.replays++}
 let past=r.history.filter(h=>h.rules===4&&Number.isInteger(h.fieldChoice04)),choice=past.length?(past.at(-1).fieldChoice04+1)%p.challenge03.length:0;
 let questions=choose04(p,r);
 S.active={id,mode:"run",layout:4,special:null,replay:!!replay,questions,qi:0,quizPoints:0,quizAnswers:[],imageCount04:IMAGE_COUNT04,inQuiz:false,qstate:null,games:{},mini:null,scannerUsed:false,scans:0,fieldChoice04:choice,fields:[initField03(p.challenge03[choice])],fieldOpen:null,started:new Date().toISOString()};
 save();
};
function stage04(title,desc,count,done,action,locked,points04,buttonLabel){
 return '<section class="section panel stack stage04 '+(locked?"locked04":"")+'"><div class="row"><h2>'+esc(title)+'</h2>'+badge(locked?"Lukittu":done===count?"✓ Valmis":points04+" p",done===count?"good":"gold")+'</div><p>'+esc(desc)+'</p><div class="row"><small>'+done+'/'+count+' tehtävää</small><small>'+points04+' p enintään</small></div>'+bar(done,count)+btn(done===count?"Suoritettu":locked?"Aiempi osio ensin":buttonLabel,action,"secondary full",locked||done===count)+'</section>';
}
hub=function(){
 if(!modern04()){
  let h=V3.hub();
  if(S.active?.mode==="run"&&S.active.layout===3)h+='<section class="section panel stack"><h3>Uusi 0.4-tutkimusreitti</h3><p>Voit jatkaa nykyisen matkan loppuun 0.3-säännöillä tai vaihtaa uusiin tehtäviin. Kesken olevat tehtävät nollautuvat, aiemmat matkat ja tunnistus säilyvät.</p>'+btn("Vaihda 0.4-reittiin","u04-migrate","secondary full")+'</section>';
  else if(S.active?.mode==="run")h=h.replaceAll("0.3-","0.4-");
  return h;
 }
 let a=S.active,p=byId(a.id),r=record(a.id),g=a.fields[0],spec=fieldSpec(0),iCount=a.imageCount04,oCount=a.questions.length-iCount,iDone=Math.min(iCount,a.qi),oDone=Math.max(0,a.qi-iCount);
 let done=(g.done?1:0)+a.qi,totalTasks=1+a.questions.length;
 const step=(title,no)=>'<div class="eyebrow">'+no+' / 3 · '+title+'</div>';
 return back("← Matkapäiväkirja","nav:home")+'<section class="mission03">'+art03(p,"room","mission-art03")+'<div class="mission-text03"><div class="eyebrow">'+esc(p.era)+' · '+(a.replay?"Uusintamatka":"Arkisto avattu")+'</div><h1>'+esc(p.title)+'</h1><p>'+esc(p.subtitle)+'</p><p>'+esc(p.story)+'</p></div></section><div class="stats"><div class="stat"><strong>'+(r.unlockPlace+r.unlockTime)+'/200</strong><span>Tunnistus</span></div><div class="stat"><strong>'+done+'/'+totalTasks+'</strong><span>Tehtävää</span></div><div class="stat"><strong>800</strong><span>Tutkimuspisteitä</span></div></div>'+(a.replay?'<div class="feedback bad">Uusin tulos korvaa vanhan '+r.latest+'/800 p.</div>':"")+
 '<section class="section panel stack stage04">'+step("Kenttätyö",1)+'<div class="row"><h2>'+esc(spec.name)+'</h2>'+badge(g.done?"✓ Valmis":FIELD_POINTS04+" p",g.done?"good":"gold")+'</div>'+art03(p,"room","challenge-art04")+'<p>'+esc(spec.brief)+'</p>'+btn(g.done?"Suoritettu":g.started?"Jatka tehtävää":"Aloita toimintatehtävä","field03-open:0","full",g.done)+'</section>'+
 stage04("2. Kuvatunnistus","Tunnista arkistokuvia, karttoja tai havainnollistuksia.",iCount,iDone,"quiz-start",!g.done,iCount*OBS_POINTS04/a.questions.length,iDone?"Jatka kuvatehtäviä":"Aloita kuvatehtävät")+
 stage04("3. Havaintotehtävät","Tee karttamerkintöjä, lukuarvioita ja muita tietoa soveltavia tehtäviä.",oCount,oDone,"quiz-start",!g.done||iDone<iCount,oCount*OBS_POINTS04/a.questions.length,oDone?"Jatka havaintoja":"Aloita havaintotehtävät")+
 '<section class="section panel stack"><div class="row"><h2>Tallenna matka</h2><strong>'+done+'/'+totalTasks+'</strong></div>'+bar(done,totalTasks)+'<p>Tulokset, ratkaisut ja tietolähteet avautuvat vasta matkan lopuksi.</p>'+btn("Palaa aikakoneeseen","finish","full",done!==totalTasks)+'</section>';
};
nextQ=function(){
 let a=S.active;
 if(modern04()&&a.qstate?.feedback&&a.qi===a.imageCount04-1){
  a.qi++;a.qstate=null;a.inQuiz=false;save();go("hub");return;
 }
 V3.nextQ();
};
safeImport=function(raw){
 let v=V3.safeImport(raw),a=v.active;
 if(a?.layout===4){
  const p=byId(a.id),f=a.fields?.[0];
  if(a.mode!=="run"||!Number.isInteger(a.fieldChoice04)||!p.challenge03[a.fieldChoice04]||!Array.isArray(a.fields)||a.fields.length!==1||!f||f.kind!==p.challenge03[a.fieldChoice04].kind||typeof f.done!=="boolean"||f.done&&(!Number.isFinite(f.score)||f.score<0||f.score>400)||!Array.isArray(a.quizAnswers)||a.qi<0||a.qi>a.questions.length||a.questions.length!==IMAGE_COUNT04+OBS_COUNT04||a.imageCount04!==IMAGE_COUNT04||a.questions.some(id=>!p.questions.some(q=>q.id===id))||![null,0].includes(a.fieldOpen))throw Error("Uuden tutkimusreitin tallennus ei täsmää.");
 }
 return v;
};
settings=function(){return V3.settings().replace("0.3.0","0.4.0")};
document.addEventListener("click",e=>{
 let t=e.target.closest("[data-a]");if(!t||t.disabled||t.dataset.a!=="u04-migrate"||working)return;
 e.preventDefault();e.stopImmediatePropagation();
 let a=S.active;if(a?.mode==="run"&&!modern04()&&confirm("Vaihdetaanko keskeneräinen matka uuden version reitille? Aiemmat valmiit matkat säilyvät, mutta tämän keskeneräisen matkan tehtävät nollautuvat.")){newRun(a.id,a.replay,true);go("hub")}
},true);
ensure02();render();
