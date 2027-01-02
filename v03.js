"use strict";
/* v0.3 expedition engine. Active v0.1/v0.2 journeys use their original rules. */
const V2={render,go,hub,newRun,runView,finish,result,settings,archiveResults,archive,openDest,safeImport,jump};
const is03=()=>S.active?.mode==="run"&&[3,4].includes(S.active.layout);
const FIELD_MAX=280, QUIZ_MAX03=240;
const fieldSpec=i=>byId(S.active?.id)?.challenge03?.[S.active?.layout===4?S.active.fieldChoice04:i];
const fieldState=()=>is03()?S.active.fields[S.active.fieldOpen]:null;
const fieldIndex=()=>S.active?.fieldOpen;
const S03_GLYPHS=["◈","▲","●","☾","✦","▣","◆","✿"];
const fmt03=n=>Number(n).toLocaleString("fi-FI",{maximumFractionDigits:2});
const heading03=(t,sub)=>'<div class="row"><div><div class="eyebrow">'+esc(sub)+'</div><h2>'+esc(t)+'</h2></div>'+badge((S.active?.layout===4?400:280)+" p","gold")+'</div>';
function art03(p,look="room",extra=""){
 let ix=p.clue03.art,cls=ix>=9?"frontiers03 front03-"+(ix-9+(look==="place"?2:0)):"rooms03 room03-"+ix,x=ix>=9?(ix-9)*100:(ix%3)*50,y=ix>=9?(look==="place"?100:0):Math.floor(ix/3)*50;
 return '<div class="art03 '+cls+' '+extra+'" style="--artx:'+x+'%;--arty:'+y+'%" role="img" aria-label="Kuvitteellinen aikakauden ympäristö"></div>';
}
const PLACE03=[...new Set([...window.CHRON_LOCATIONS,...PLACE_OPTIONS,...PACKS.filter(p=>!p.bonus07).map(p=>correctPlace(p))])].sort((a,b)=>a.localeCompare(b,"fi"));
const TIME03=[...new Set([...TIME_OPTIONS,...PACKS.map(correctTime),...Array.from({length:25},(_,i)=>(i+1)*100+'–'+(i*100+1)+' eaa.'),...Array.from({length:20},(_,i)=>(i*100+1)+'–'+(i+1)*100),...Array.from({length:23},(_,i)=>(1800+i*10)+'–'+(i===22?2026:1809+i*10)), "2020–2026","1800–1899","1900–1999","2000–2026","1900–2026"])].filter(x=>!x.includes("2020–2029")).sort((a,b)=>timeVal03(a)[0]-timeVal03(b)[0]);
function timeVal03(txt){
 let raw=String(txt||"").toLowerCase().trim().replace(/\u2212/g,"-");let bce=/eaa|ekr|e\.\s*kr|bce|bc|ennen/.test(raw);
 if(/-?\d+\s*[-–—]\s*-?\d+/.test(raw)){
  let m=raw.match(/(-?\d+)\s*[-–—]\s*(-?\d+)/),a=+m[1],b=+m[2];if(bce){a=-Math.abs(a);b=-Math.abs(b)}return [Math.min(a,b),Math.max(a,b)]
 }
 let m=raw.match(/(-?\d+)/);if(!m)return [NaN,NaN];
 let a=+m[1];if(/vuosisata|vuosisadalla/.test(raw)&&a>0&&a<100){return bce?[-a*100,-((a-1)*100+1)]:[(a-1)*100+1,a*100]}if(bce)a=-Math.abs(a);
 if(/luku/.test(raw)){
  const abs=Math.abs(a),size=abs%100===0?100:10;
  if(abs<100)return [NaN,NaN]; // century input expected as 1700-luku, 200-luku eaa.
  return a<0?[-abs-size,-abs-1]:[a,a+size-1];
 }
 return [a,a];
}
function timeMatch03(v,p){
 if(String(v).trim()===correctTime(p))return true;
 const [t0,t1]=timeVal03(v),[a,b]=p.clue03.window;
 if(!Number.isFinite(t0)||!Number.isFinite(t1)||t0===0||t1===0)return false;
 if(p.clue03.broad)return t0>=a-5&&t0<=a+5&&t1>=b-5&&t1<=b+5&&t1-t0>=100;
 if(t0===t1)return t0>=a&&t0<=b;
 return t0>=a-1&&t1<=b+1&&t1>=p.range[0]&&t0<=p.range[1];
}
function placeMatch03(v,p){
 let names=[correctPlace(p),p.title,...(p.aliases||[])];
 if(p.id==="p-9d8")names=names.filter(s=>normalize(s)!=="tyynimeri");
 if(p.id==="p-2c6")names.push("Kuun tutkimus","Kuun tutkimusjakso");
 return answersMatch(v,names)
}
function ensureUnlock03(a){
 if(a.coordVersion===3)return;
 a.hintPlace=clamp(a.hint||0,0,3);a.hintTime=clamp(a.hint||0,0,3);
 a.freePlace=clamp(a.freeHints||0,0,a.hintPlace);a.freeTime=clamp(a.freeHints||0,0,a.hintTime);
 a.coordVersion=3;save();
}
function scoreUnlock03(a,k){let h=k==="place"?a.hintPlace:a.hintTime,free=k==="place"?a.freePlace:a.freeTime,w=k==="place"?a.wrongPlace:a.wrongTime;return Math.max(0,100-20*Math.max(0,h-free)-10*(w||0))}
function mapClue03(p,h){
 if(!p.coords)return '<div class="coord-map03"><img src="assets/moon-map.jpg" alt="Nimetön taivaankappaleen pintakartta"></div>';
 let [lat,lon]=p.coords,z=h===0?1.55:h===1?2.45:3.3,x=(Math.round(lon/(h===0?35:15))*(h===0?35:15)+180)/360,y=(90-Math.round(lat/(h===0?25:10))*(h===0?25:10))/180;
 x=clamp(x,0,1);y=clamp(y,0,1);
 return '<div class="coord-map03" aria-label="Nimetön aluekartta"><img src="assets/world-hi.png" alt="Nimetön aluekartta" style="width:'+(z*100)+'%;height:'+(z*100)+'%;left:'+(-x*(z-1)*100)+'%;top:'+(-y*(z-1)*100)+'%"></div>';
}
function options03(k){return k==="place"?PLACE03:TIME03}
function value03(k){return k==="place"?S.active.placeText:S.active.timeText}
function suggestions03(k,v,all=false){
 let list=options03(k),str=String(v||"").trim(),n=normalize(str);
 if(!all&&!n)return "";
 if(n){let a=list.filter(x=>normalize(x).startsWith(n)),b=list.filter(x=>!normalize(x).startsWith(n)&&normalize(x).includes(n));list=[...a,...b]}
 let limit=all?list.length:Math.min(10,list.length);
 if(!list.length)return '<p class="small list-empty03">Ei ehdotuksia. Voit silti käyttää itse kirjoitettua vastausta.</p>';
 return list.slice(0,limit).map(x=>'<button type="button" class="suggest03" data-a="u03-pick:'+k+':'+options03(k).indexOf(x)+'">'+esc(x)+'</button>').join("");
}
function coordBlock03(p,a,k){
 let place=k==="place",h=place?a.hintPlace:a.hintTime,locked=place?a.foundPlace!==null:a.foundTime!==null,score=locked?(place?a.foundPlace:a.foundTime):scoreUnlock03(a,k),label=place?"Missä?":"Milloin?",value=locked?(place?correctPlace(p):correctTime(p)):value03(k),id=place?"place":"year";
 let both=place&&!!p.art14;
 let visual=locked?"":both?art03(p,"place")+mapClue03(p,h):place?(h<2?mapClue03(p,h):p.clue03.art>=9?art03(p,"place"):mapClue03(p,h)):art03(p,"room");
 let note=both?"Kohteen kuvitus ja nimetön nykykartta":place?(h<2||p.clue03.art<9?"Nimetön nykykartta":"Kuviteltu maisema"):"Aikakauden kuvitus, ei arkistokuva";
 return '<section class="coord-card03"><div class="row"><h3>'+label+'</h3>'+badge(locked?"✓ "+score+" p":score+" p jäljellä",locked?"good":"gold")+'</div>'+
 (locked?'<p class="coord-confirm03">'+esc(value)+'</p>':'<div class="coord-visual03'+(both?" art14-hints":"")+'">'+visual+'</div><div class="row"><small>'+note+'</small><small>Vihje '+(h+1)+'/4</small></div>'+bar(h+1,4)+'<p class="coord-hint03">'+esc(p.clue03[k][h])+'</p>'+
 '<label for="'+id+'">'+(place?"Kirjoita tai valitse paikka":"Kirjoita vuosi tai valitse aikaväli")+'</label><input id="'+id+'" class="coord-input03" type="text" autocomplete="off" placeholder="'+(place?"esim. kaupunki, maa, alue":"esim. 1850–1869 tai 1862")+'" value="'+esc(value||"")+'"><div id="suggest-'+k+'" class="suggestbox03">'+suggestions03(k,value)+'</div><details class="alloptions03"><summary>Selaa kaikkia '+options03(k).length+' vaihtoehtoa</summary><div class="allchoices03">'+suggestions03(k,"",true)+'</div></details><div class="split03">'+btn("Lisävihje −20 p","u03-hint:"+k,"secondary smallbtn",h===3)+btn("Vihje ◆ 5","u03-paid:"+k,"secondary smallbtn",h===3||S.wallet<5)+'</div>')+'</section>';
}
unlock=function(){
 const a=S.active,p=byId(a?.id);if(!p)return home();ensureUnlock03(a);
 return back("← Matkapäiväkirja","nav:home")+'<section class="panel stack"><div class="row"><div><div class="eyebrow">Tuntematon signaali · '+dialText(packCode(p.id)||codeOf(S.dials))+'</div><h2>Missä ja milloin?</h2></div>'+badge("◆ "+S.wallet,"gold")+'</div><p>Tunnista sijainti ja ajanjakso erikseen. Vihje vaikuttaa vain omaan osioonsa. Yksittäinen vuosi käy tavallisessa signaalissa, jos se kuuluu oikeaan aikaikkunaan; laaja tutkimusjakso tarvitsee aikavälin.</p><form id="unlock-form" class="stack">'+coordBlock03(p,a,"place")+coordBlock03(p,a,"time")+'<button class="btn full" type="submit">Lukitse valitut koordinaatit</button></form>'+(a.message?'<div class="feedback">'+esc(a.message)+'</div>':"")+'<small>Väärä arvaus −10 p kyseisestä osiosta. Pisteet eivät voi laskea nollan alle. Viimeinen vihje paljastaa vastauksen.</small></section>';
};
submitUnlock=function(){
 let a=S.active,p=byId(a?.id);if(!a||a.mode!=="unlock"||!p)return;ensureUnlock03(a);let msgs=[];
 if(a.foundPlace===null&&String(a.placeText||"").trim()){
  if(placeMatch03(a.placeText,p)){a.foundPlace=scoreUnlock03(a,"place");msgs.push("Paikka oikein!")}else{a.wrongPlace++;msgs.push("Paikka ei täsmää.")}
 }
 if(a.foundTime===null&&String(a.timeText||"").trim()){
  if(timeMatch03(a.timeText,p)){a.foundTime=scoreUnlock03(a,"time");msgs.push("Aika oikein!")}else{a.wrongTime++;msgs.push(p.clue03.broad?"Aikaväli ei vastaa laajaa tutkimusjaksoa.":"Ajankohta ei täsmää.")}
 }
 if(a.foundPlace!==null&&a.foundTime!==null){
 S.records[p.id]={unlocked:true,unlockPlace:a.foundPlace,unlockTime:a.foundTime,unlockedAt:new Date().toISOString(),replays:0,latest:null,history:[],seen:[]};
 if(!packCode(p.id))S.codes[freeCode()]=p.id;
 earn("unlock:"+p.id,10);newRun(p.id,false);toast("Koordinaatit vahvistettu! +10 ◆");go("hub");
 }else{a.message=msgs.join(" ")||"Kirjoita ainakin yksi vastaus.";save();render()}
};
function advanceHint03(k,paid){
 let a=S.active;if(a?.mode!=="unlock"||!["place","time"].includes(k))return;ensureUnlock03(a);
 let isPlace=k==="place",hintKey=isPlace?"hintPlace":"hintTime",freeKey=isPlace?"freePlace":"freeTime";
 if(a[hintKey]>=3||(isPlace?a.foundPlace!==null:a.foundTime!==null))return;
 if(paid&&!spend(5))return;
 a[hintKey]++;if(paid)a[freeKey]++;a.message="Uusi "+(isPlace?"paikka":"aika")+"vihje avattu.";save();render();
}
function chooseQuestions03(p,r){
 let sets=p.clue03.sets.map(set=>set.map(id=>p.id+"-"+id));
 let best=Math.min(...sets.map(set=>set.filter(id=>r.seen.includes(id)).length));
 let list=sets.filter(set=>set.filter(id=>r.seen.includes(id)).length===best);
 // First visit or first modern expedition shows the revised locomotive photo.
 let chosen=p.id==="p-39a"&&!r.seen.includes(p.id+"-v3-1")?sets[0]:list[rnd(list.length)];
 return shuffle(chosen);
}
newRun=function(id,replay,migrate=false){
 const p=byId(id),r=record(id);if(!p||!r?.unlocked)return;
 if(replay&&!migrate){if(r.latest===null||S.active)return;if(r.replays>=2&&!spend(RETRY_COST))return;r.replays++}
 S.active={id,mode:"run",layout:3,special:null,replay:!!replay,questions:chooseQuestions03(p,r),qi:0,quizPoints:0,quizAnswers:[],inQuiz:false,qstate:null,games:{},mini:null,scannerUsed:false,scans:0,fields:p.challenge03.map(spec=>initField03(spec)),fieldOpen:null,started:new Date().toISOString()};
 save();
};
function finished03(a){return a.fields.filter(g=>g.done).length}
hub=function(){
 if(!is03()){
  let h=V2.hub();
  if(S.active?.mode==="run")h+='<section class="section panel stack"><h3>Uusi 0.3-tutkimusreitti</h3><p>Voit jatkaa kesken olevaa vanhaa matkaa tai aloittaa tämän kohteen uuden tehtäväkokonaisuuden. Kesken jääneen matkan tehtävät nollautuvat, mutta tunnistus, aiemmat matkat ja käytetty uusinta säilyvät.</p>'+btn("Vaihda 0.3-reittiin","u03-migrate","secondary full")+'</section>';
  return h;
 }
 let a=S.active,p=byId(a.id),r=record(a.id),done=a.qi>=a.questions.length,gdone=finished03(a),n=a.qi+gdone;
 return back("← Matkapäiväkirja","nav:home")+'<section class="mission03">'+art03(p,"room","mission-art03")+'<div class="mission-text03"><div class="eyebrow">'+esc(p.era)+' · '+(a.replay?"Uusintamatka":"Arkisto avattu")+'</div><h1>'+esc(p.title)+'</h1><p>'+esc(p.subtitle)+'</p><p>'+esc(p.story)+'</p></div></section><div class="stats"><div class="stat"><strong>'+(r.unlockPlace+r.unlockTime)+'/200</strong><span>Tunnistus</span></div><div class="stat"><strong>'+gdone+'/2</strong><span>Toimintatehtävät</span></div><div class="stat"><strong>'+a.qi+'/'+a.questions.length+'</strong><span>Tietotehtävät</span></div></div>'+(a.replay?'<div class="feedback bad">Uusin tulos korvaa vanhan '+r.latest+'/800 p.</div>':"")+'<section class="section panel stack"><div class="row"><h2>Kenttätyö</h2>'+badge("560 p","gold")+'</div><div class="expedition-grid03">'+p.challenge03.map((spec,i)=>'<article class="fieldcard03">'+art03(p,"room")+'<div class="fieldcard-body03"><div class="row">'+badge(kindLabel03(spec.kind),a.fields[i].done?"good":"")+'<small>'+ (a.fields[i].done?"✓ Suoritettu":"280 p")+'</small></div><h3>'+esc(spec.name)+'</h3><p>'+esc(spec.brief)+'</p>'+btn(a.fields[i].done?"Suoritettu":a.fields[i].started?"Jatka":"Aloita","field03-open:"+i,"full",a.fields[i].done)+'</div></article>').join("")+'</div></section><section class="section panel stack"><div class="row"><h2>Havaintotehtävät</h2>'+badge("240 p","gold")+'</div><p>Neljä erilaista tieto-, kuva- tai karttatehtävää. Vastaukset lukitaan; oikeat vastaukset ja pisteet näytetään vasta matkan päätyttyä.</p>'+bar(a.qi,a.questions.length)+btn(done?"Suoritettu":a.qi?"Jatka havaintoja":"Aloita havaintotehtävät","quiz-start","secondary full",done)+'</section><section class="section panel stack"><div class="row"><h2>Aikakone odottaa</h2><strong>'+n+'/'+(a.questions.length+2)+'</strong></div>'+bar(n,a.questions.length+2)+btn("Palaa aikakoneeseen ja tarkista tulokset","finish","full",!done||gdone!==2)+'</section>';
};
function kindLabel03(kind){return {room:"Ratkaisuhuone",route:"Reittipulma",lab:"Luokittelu",board:"Lautapeli",tar:"Historiallinen prosessi",landing:"Simulaatio",shadow:"Mittauslaboratorio",sonar:"Kaikuluotaus",orbit:"Vaihelaboratorio",mosaic:"Kuvapulma"}[kind]||"Kenttähaaste"}
runView=function(){return is03()&&S.active.fieldOpen!==null?"field03":V2.runView()};
go=function(to){if(is03()&&to==="hub"&&S.active.fieldOpen!==null){S.active.fieldOpen=null;save()}V2.go(to)};
render=function(){
 if(screen==="field03"){
  if(!is03()||S.active.fieldOpen===null){screen="hub";return V2.render()}
  ensure02();document.body.dataset.theme=byId(S.active.id).theme;header();el("app").innerHTML='<div class="screen">'+fieldView03()+'</div>';drawInstrument03();return
 }
 V2.render()
};
settings=function(){return V2.settings().replace("0.2.0","0.3.0").replace("tietokysymystä ja karttatehtäviä","tietokysymystä sekä 22 kohdekohtaista toimintatehtävää").replace("Kohteiden kuvitukset ovat taiteellisia","Kohteiden ja ratkaisuhuoneiden kuvitukset ovat taiteellisia")};
function fieldOpen03(i){
 if(!is03()||!Number.isInteger(i)||i<0||i>=S.active.fields.length||S.active.fields[i].done)return;
 S.active.fieldOpen=i;S.active.inQuiz=false;S.active.fields[i].started=true;save();go("field03");
}
function completeField03(g,n,summary){
 if(!g||g.done)return;g.score=S.active?.layout===4?Math.round(clamp(n,0,FIELD_MAX)*400/FIELD_MAX):clamp(Math.round(n),0,FIELD_MAX);g.done=true;g.summary=summary||"Tehtävä tallennettu.";save();render();
}
function leaveField03(){if(!is03())return;S.active.fieldOpen=null;save();go("hub")}
function initField03(spec){
 let g={kind:spec.kind,done:false,score:null,started:false,wrong:0,hints:0,penalty:0};
 if(g.kind==="room"){
  g.order=shuffle([0,1,2,3]);g.digits=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,4);g.opened=[];g.phase=0;g.code="";g.paid=0;g.notices="";g.roomScore=0;
  let glyphs=shuffle(S03_GLYPHS).slice(0,3);g.grid=Array.from({length:9},(_,i)=>glyphs[(Math.floor(i/3)+i%3)%3]);let cols=shuffle([0,1,2]);g.missing=cols.map((c,r)=>r*3+c);g.values=Object.fromEntries(g.missing.map(i=>[i,null]));g.glyphs=glyphs;g.revealed=[];
 }
 if(g.kind==="route"){
  let cells=spec.terrain.join("").split(""),targets=spec.targets.slice(),start=0,goal=24;
  if(rnd(2)){const flip=i=>(Math.floor(i/5))*5+4-i%5;cells=Array.from({length:25},(_,i)=>cells[flip(i)]);targets=targets.map(flip);start=flip(start);goal=flip(goal)}
  if(rnd(2)){const flip=i=>(4-Math.floor(i/5))*5+i%5;cells=Array.from({length:25},(_,i)=>cells[flip(i)]);targets=targets.map(flip);start=flip(start);goal=flip(goal)}
  Object.assign(g,{cells,targets,start,goal,path:[start],optimal:routeOptimal03(cells,targets,start,goal,spec.costs)});
  g.budget=g.optimal+6;
 }
 if(g.kind==="lab"){g.deck=shuffle(spec.cards.map((_,i)=>i));g.assign={};g.selected=g.deck[0]}
 if(g.kind==="board"){g.board=Array(81).fill(0);g.turn=rnd(2)===0?1:2;g.moves=0;g.last=null;g.status="";if(g.turn===2){g.board[40]=2;g.last=40;g.moves++;g.turn=1;g.status="Vastustaja aloitti."}}
 if(g.kind==="tar"){g.phase=0;g.material=null;g.parts=shuffle([0,1,2,3]);g.chosen=[];g.tarScore=0;g.ship=shuffle([0,1,2]);g.transport=null}
 if(g.kind==="landing"){Object.assign(g,{alt:90,speed:5,fuel:18,steps:0,lastPower:0,status:"Aloita laskeutuminen."})}
 if(g.kind==="shadow"){
  g.experiments=shuffle([{angle:6,dist:660},{angle:8,dist:890},{angle:10,dist:1110},{angle:12,dist:1330}]).slice(0,2);
  Object.assign(g,{round:0,angle:15,estimate:"",phase:0,readings:[],results:[]});
 }
 if(g.kind==="sonar"){
  g.samples=shuffle([{echo:8.4,noise:3.2},{echo:12.0,noise:5.0},{echo:14.4,noise:6.1},{echo:10.6,noise:2.4}]).slice(0,3);
  Object.assign(g,{round:0,cursor:0,phase:0,estimate:"",readings:[],results:[]})
 }
 if(g.kind==="orbit"){g.targets=shuffle([0,1,2,3,4,5,6,7]).slice(0,4);g.round=0;g.pos=null;g.picks=[]}
 if(g.kind==="mosaic"){
  g.board=Array.from({length:9},(_,i)=>i);let at=8,prev=-1;for(let i=0;i<24;i++){let choices=adj03(at,3).filter(n=>n!==prev);let n=choices[rnd(choices.length)];[g.board[at],g.board[n]]=[g.board[n],g.board[at]];prev=at;at=n}if(g.board.every((v,i)=>v===i)){let n=adj03(8,3)[0];[g.board[8],g.board[n]]=[g.board[n],g.board[8]]}g.moves=0;g.last=null
 }
 return g;
}
function adj03(i,n){const r=Math.floor(i/n),c=i%n;let a=[];if(r>0)a.push(i-n);if(r<n-1)a.push(i+n);if(c>0)a.push(i-1);if(c<n-1)a.push(i+1);return a}
function routeOptimal03(cells,targets,start,goal,costs){
 let all=(1<<targets.length)-1,dist=new Map(),queue=[{i:start,m:0,d:0}];dist.set(start+":0",0);
 while(queue.length){queue.sort((a,b)=>a.d-b.d);let o=queue.shift(),key=o.i+":"+o.m;if(o.d!==dist.get(key))continue;if(o.i===goal&&o.m===all)return o.d;for(let i of adj03(o.i,5)){if(cells[i]==="#")continue;let idx=targets.indexOf(i),m=o.m|(idx>=0?1<<idx:0),d=o.d+(costs[cells[i]]||1),k=i+":"+m;if(d<(dist.get(k)??Infinity)){dist.set(k,d);queue.push({i,m,d})}}}
 return Infinity
}
function currentRoute03(g,spec){let cost=g.path.slice(1).reduce((a,i)=>a+(spec.costs[g.cells[i]]||1),0),seen=g.targets.filter(x=>g.path.includes(x)),pos=g.path[g.path.length-1];return {cost,seen,pos}}
function routeTap03(i){
 let g=fieldState(),s=fieldSpec(fieldIndex());if(!g||g.kind!=="route"||g.done||g.cells[i]==="#")return;
 let r=currentRoute03(g,s);if(!adj03(r.pos,5).includes(i))return toast("Valitse viereinen ruutu.");
 if(r.cost+(s.costs[g.cells[i]]||1)>g.budget)return toast("Varanto ei riitä. Peru askelia ja etsi parempi reitti.");
 g.path.push(i);save();render()
}
function routeSubmit03(){let g=fieldState(),s=fieldSpec(fieldIndex()),r=currentRoute03(g,s);if(r.pos!==g.goal||r.seen.length!==g.targets.length)return toast("Käy molemmilla pisteillä ja saavu maaliin.");let n=FIELD_MAX-Math.max(0,r.cost-g.optimal)*14;completeField03(g,n,"Reitti valmis. Kulutus "+r.cost+"; pelimallin pienin mahdollinen kulutus "+g.optimal+".")}
function labSubmit03(){let g=fieldState(),s=fieldSpec(fieldIndex());if(Object.keys(g.assign).length!==s.cards.length)return toast("Sijoita kaikki havaintokortit.");let correct=s.cards.filter((c,i)=>g.assign[i]===c[1]).length;let report=s.cards.map((c,i)=>c[0]+": "+s.bins[c[1]]+(g.assign[i]===c[1]?" ✓":" (valitsit "+s.bins[g.assign[i]]+")")).join(" · ");completeField03(g,FIELD_MAX*correct/s.cards.length,correct+"/"+s.cards.length+" oikein. "+report)}
function roomCode03(g){return g.order.map(i=>g.digits[i]).join("")}
function roomClues03(g,s){
 const [a,b,c,d]=g.order.map(i=>s.items[i]);
 return [s.items.map((name,i)=>name+" = "+g.digits[i]).join(" · "),b+" tulee välittömästi ennen "+c+".",a+" sijaitsee ennen "+b+":ta. "+d+" ei ole ensimmäisenä.",d+" sijaitsee "+c+":n jälkeen. Avaa lokero syöttämällä neljän merkinnän numerot oikeassa järjestyksessä."];
}
function roomHint03(g,s,paid){
 if(g.done)return;if(paid&&!spend(5))return;
 if(!paid)g.penalty+=30;
 g.hints++;if(g.phase===0){
 let count=Math.min(4,g.revealed.length?g.revealed[0]+1:1);g.revealed=[count];g.notices="Koodin "+count+" ensimmäistä numeroa: "+roomCode03(g).slice(0,count);
 }else{
 let i=g.missing.find(x=>g.values[x]!==g.grid[x]);if(i!==undefined){g.values[i]=g.grid[i];g.notices="Yksi kuviokenttä palautettiin."}else g.notices="Kaikki kentät ovat jo täytetty oikein.";
 }
 save();render()
}
function roomSubmit03(){
 let g=fieldState();if(!g||g.kind!=="room"||g.done)return;
 if(g.phase===0){
  if(g.opened.length<4)return toast("Tutki kaikki neljä kohdetta.");
  if(!/^\d{4}$/.test(g.code))return toast("Syötä neljä numeroa.");
  if(g.code!==roomCode03(g)){g.wrong++;g.penalty+=18;g.notices="Lukko ei aukea. Tarkista järjestys ja numerot.";save();render();return}
  g.phase=1;g.roomScore=150;g.notices="Ensimmäinen lukko avautui. Sisältä löytyy kolmen symbolin tarkistustaulu.";g.revealed=[];save();render();return
 }
 if(g.missing.some(i=>g.values[i]===null))return toast("Täytä kaikki tyhjät kentät.");
 if(g.missing.some(i=>g.values[i]!==g.grid[i])){g.wrong++;g.penalty+=18;g.notices="Tarkistustaulu ei täsmää. Tarkista rivit ja sarakkeet.";save();render();return}
 completeField03(g,FIELD_MAX-g.penalty,"Molemmat lukot avattu. Käytit "+g.hints+" lisävihjettä ja "+g.wrong+" väärää ratkaisuyritystä.");
}
function boardWin03(board,i,player){if(board[i]!==player)return false;let r=Math.floor(i/9),c=i%9;for(let [dr,dc] of [[1,0],[0,1],[1,1],[1,-1]]){let num=1;for(let sign of [-1,1])for(let t=1;t<=4;t++){let y=r+dr*sign*t,x=c+dc*sign*t;if(y<0||y>=9||x<0||x>=9||board[y*9+x]!==player)break;num++}if(num>=5)return true}return false}
function boardAI03(b){
 let empty=b.map((x,i)=>x===0?i:-1).filter(i=>i>=0); if(!empty.length)return null;
 for(let pl of [2,1])for(let i of empty){b[i]=pl;let win=boardWin03(b,i,pl);b[i]=0;if(win)return i}
 function value(i,pl){let r=Math.floor(i/9),c=i%9,score=0;for(let [dr,dc] of [[1,0],[0,1],[1,1],[1,-1]]){let k=1,open=0;for(let sign of [-1,1]){for(let t=1;t<=4;t++){let y=r+dr*sign*t,x=c+dc*sign*t;if(y<0||y>=9||x<0||x>=9)break;let v=b[y*9+x];if(v===pl){k++;continue}if(v===0)open++;break}}if(open)score+=Math.pow(5,k)*open}return score}
 let scores=empty.map(i=>({i,n:value(i,2)*1.1+value(i,1)+12-Math.abs(Math.floor(i/9)-4)-Math.abs(i%9-4)+Math.random()})).sort((a,b)=>b.n-a.n);
 return scores[0].i
}
function boardTap03(i){
 let g=fieldState();if(!g||g.kind!=="board"||g.done||g.board[i]!==0)return;
 g.board[i]=1;g.last=i;g.moves++;if(boardWin03(g.board,i,1))return completeField03(g,280,"Voitit muodostamalla viiden kiven rivin!");
 if(g.board.every(Boolean))return completeField03(g,170,"Tasapeli.");
 let ai=boardAI03(g.board);if(ai!==null){g.board[ai]=2;g.last=ai;g.moves++;if(boardWin03(g.board,ai,2))return completeField03(g,100,"Tietokone muodosti viiden kiven rivin.")}
 if(g.board.every(Boolean))return completeField03(g,170,"Tasapeli.");
 g.status="Vastustaja asetti kiven ruutuun "+String.fromCharCode(65+ai%9)+(Math.floor(ai/9)+1)+".";save();render()
}
const TAR03_MATERIAL=["Mänty","Koivu","Kuusi","Haapa"],TAR03_PHASES=["Raaka-aineen keruu ja käsittely","Tervahaudan historiallinen työympäristö","Tervan syntyminen ja erottuminen","Valmiin tuotteen kuljetusvarasto"],TAR03_TRANSPORT=[{label:"4 tynnyriä / kuorma",loads:3,capacity:4},{label:"5 tynnyriä / kuorma",loads:2,capacity:5},{label:"6 tynnyriä / kuorma",loads:2,capacity:6}];
function tarNext03(){
 let g=fieldState();if(!g||g.kind!=="tar"||g.done)return;
 if(g.phase===0){if(g.material===null)return toast("Valitse yksi puulaji.");g.tarScore=g.material===0?80:0;g.phase=1}
 else if(g.phase===1){if(g.chosen.length!==4)return toast("Järjestä kaikki neljä kuvaa.");let ok=g.chosen.filter((x,i)=>x===i).length;g.tarScore+=30*ok;g.phase=2}
 else if(g.phase===2){if(g.transport===null)return toast("Valitse kuljetussuunnitelma.");g.tarScore+=g.transport===2?80:g.transport===0?30:0;return completeField03(g,g.tarScore,"Raaka-aine: mänty. Historiallisten kuvien järjestys: "+TAR03_PHASES.join(" → ")+". Kuvitteellisessa kuljetuspulmassa kaksi kuuden tynnyrin kuormaa kattaa 12 tynnyriä.")}
 save();render()
}
function land03(power){
 let g=fieldState();if(!g||g.kind!=="landing"||g.done||power>g.fuel||power<0||power>3)return;
 g.fuel-=power;g.lastPower=power;g.speed=clamp(g.speed+1-power,1,40);g.alt=Math.max(0,g.alt-g.speed*2);g.steps++;
 if(g.alt===0)return completeField03(g,g.speed<=2?280:Math.max(0,280-(g.speed-2)*45),"Kosketusnopeus "+g.speed+" m/s; polttoainetta jäi "+g.fuel+". Pelimallissa tavoite oli enintään 2 m/s.");
 g.status="Korkeus "+g.alt+" m; nopeus "+g.speed+" m/s alas.";save();render();
}
function num03(v){let raw=String(v??"").trim().replace(/\s/g,"").replace(",",".");return raw?Number(raw):NaN}
function shadowSubmit03(){
 let g=fieldState();if(g.phase===0){g.readings[g.round]=g.angle;g.phase=1;g.estimate="";save();render();return}
 let x=num03(g.estimate);if(!Number.isFinite(x)||x<=0)return toast("Anna ympärysmitta kilometreinä.");g.results[g.round]=x;
 g.round++;g.phase=0;g.estimate="";g.angle=15;
 if(g.round===g.experiments.length){let scores=[],reports=[];g.experiments.forEach((v,i)=>{let expected=360/v.angle*v.dist,ang=Math.abs(g.readings[i]-v.angle),err=Math.abs(g.results[i]-expected)/expected;scores.push(70*clamp(1-ang/5,0,1)+70*clamp(1-err/.25,0,1));reports.push("Koe "+(i+1)+": kulma "+v.angle+"°, ympärysmitta noin "+points(expected)+" km.")});return completeField03(g,sum(scores),reports.join(" "))}
 save();render()
}
function sonarSubmit03(){
 let g=fieldState();if(g.phase===0){g.readings[g.round]=g.cursor;g.phase=1;g.estimate="";save();render();return}
 let x=num03(g.estimate);if(!Number.isFinite(x)||x<=0)return toast("Anna syvyys metreinä.");g.results[g.round]=x;g.round++;g.phase=0;g.cursor=0;g.estimate="";
 if(g.round===g.samples.length){let n=0,report=[];g.samples.forEach((v,i)=>{let d=v.echo*750;n+=FIELD_MAX/6*(clamp(1-Math.max(0,Math.abs(g.readings[i]-v.echo)-.1)/1.5,0,1)+clamp(1-Math.max(0,Math.abs(g.results[i]-d)-100)/1200,0,1));report.push("Kaiku "+(i+1)+": "+fmt03(v.echo)+" s → "+points(d)+" m.")});return completeField03(g,n,report.join(" "))}
 save();render()
}
const PHASE_NAMES03=["Uusikuu","Kasvava sirppi","Ensimmäinen neljännes","Kasvava kuperakuu","Täysikuu","Vähenevä kuperakuu","Viimeinen neljännes","Vähenevä sirppi"];
function orbitCommit03(){
 let g=fieldState();if(g.pos===null)return toast("Valitse sijainti kiertoradalta.");g.picks[g.round]=g.pos;g.round++;g.pos=null;
 if(g.round===4){let n=g.picks.reduce((acc,v,i)=>{let d=Math.abs(v-g.targets[i]);d=Math.min(d,8-d);return acc+(d===0?70:d===1?35:0)},0);return completeField03(g,n,g.targets.map((v,i)=>"Havainto "+(i+1)+": "+PHASE_NAMES03[v]+" (valitsit "+PHASE_NAMES03[g.picks[i]]+").").join(" "))}
 save();render()
}
function mosaicTap03(i){let g=fieldState(),at=g.board.indexOf(8);if(!adj03(at,3).includes(i))return;[g.board[at],g.board[i]]=[g.board[i],g.board[at]];g.moves++;g.last=at;if(g.board.every((v,i)=>v===i))return completeField03(g,clamp(280-Math.max(0,g.moves-26)*3,100,280),"Kuva palautettu "+g.moves+" siirrolla.");save();render()}
function abortField03(){
 let g=fieldState(),s=fieldSpec(fieldIndex());if(!g||g.done||!confirm("Lopetetaanko tämä tehtävä? Saat tallennetusta edistymisestä osapisteet, etkä voi aloittaa tehtävää uudelleen samalla matkalla."))return;
 let n=g.kind==="room"?Math.max(0,g.roomScore-g.penalty):g.kind==="route"?currentRoute03(g,s).seen.length*60:g.kind==="tar"?g.tarScore:g.kind==="mosaic"?g.board.filter((v,i)=>v===i&&v!==8).length*20:g.kind==="board"?60:0;
 completeField03(g,n,"Tehtävä päätettiin kesken. "+(g.kind==="room"?"Arkiston koodijärjestys oli "+roomCode03(g)+".":g.kind==="route"?"Pienin kulutus oli "+g.optimal+".":""))
}
/* Expedition UI */
function fieldView03(){
 let a=S.active,i=a.fieldOpen,g=a.fields[i],spec=fieldSpec(i),p=byId(a.id);
 let h=back("← Kenttävalikko","hub")+'<section class="panel stack field-panel03">'+heading03(spec.name,kindLabel03(spec.kind))+'<p>'+esc(spec.brief)+'</p>';
 if(g.done)return h+art03(p,"room","complete-art03")+'<div class="feedback good"><strong>Tehtävä tallennettu.</strong><p>Ratkaisut ja pisteet näytetään matkan lopuksi.</p></div>'+btn("Palaa kenttävalikkoon","field03-back","full")+'</section>';
 if(g.kind==="room")h+=roomView03(g,spec,p);
 if(g.kind==="route")h+=routeView03(g,spec,p);
 if(g.kind==="lab")h+=labView03(g,spec,p);
 if(g.kind==="board")h+=boardView03(g,spec,p);
 if(g.kind==="tar")h+=tarView03(g,spec,p);
 if(g.kind==="landing")h+=landingView03(g,spec,p);
 if(g.kind==="shadow")h+=shadowView03(g,spec,p);
 if(g.kind==="sonar")h+=sonarView03(g,spec,p);
 if(g.kind==="orbit")h+=orbitView03(g,spec,p);
 if(g.kind==="mosaic")h+=mosaicView03(g,spec,p);
 return h+'<div class="field-footer03">'+btn("Päätä tehtävä kesken","field03-abort","secondary smallbtn")+'<small>Edistyminen tallentuu automaattisesti.</small></div></section>';
}
const HOT03=[[20,67],[44,46],[67,65],[87,29]];
function roomView03(g,s,p){
 let h='<div class="row"><small>Lukko '+(g.phase+1)+'/2</small><small>'+g.opened.length+'/4 kohdetta tutkittu</small></div>'+bar(g.phase,2);
 if(g.phase===0){
 let clues=roomClues03(g,s);
 h+='<div class="room-scene03">'+art03(p,"room")+HOT03.map(([x,y],i)=>'<button aria-label="'+esc(s.objects[i])+'" class="hotspot03 '+(g.opened.includes(i)?"opened":"")+'" type="button" style="left:'+x+'%;top:'+y+'%" data-a="field03-inspect:'+i+'">'+(g.opened.includes(i)?"✓":i+1)+'</button>').join("")+'</div><small>Kuvitteellinen huone · napauta hohtavia pisteitä tai alla olevia esineitä.</small><div class="room-objects03">'+s.objects.map((x,i)=>btn((g.opened.includes(i)?"✓ ":"◈ ")+esc(x),"field03-inspect:"+i,"secondary smallbtn")).join("")+'</div><div class="evidence-list03">'+(g.opened.length?g.opened.map(i=>'<article class="evidence03"><h4>'+esc(s.objects[i])+'</h4><p>'+esc(clues[i])+'</p></article>').join(""):'<p class="emptymsg">Ei vielä löydettyjä vihjeitä.</p>')+'</div><div class="lock03"><div class="lock-top03"><span>◇</span><strong>PALETTILUKKO</strong></div><label for="room-code03">Lokeron nelinumeroinen järjestyskoodi</label><input id="room-code03" class="code-input03" type="text" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••" value="'+esc(g.code)+'">'+btn("Kokeile koodia","field03-room-submit","full",g.opened.length!==4)+'</div>'
 }else{
 h+='<div class="drawer03"><span class="drawer-icon03">✓</span><h3>Piilotettu tarkistustaulu</h3><p>Jokaisella rivillä ja sarakkeella on oltava kaikki kolme eri symbolia. Napauta tyhjää kenttää vaihtaaksesi symbolia.</p><div class="symbol-grid03">'+g.grid.map((x,i)=>g.missing.includes(i)?'<button class="symbol-cell03 changeable" data-a="field03-symbol:'+i+'" aria-label="Vaihda symbolia ruudussa '+(i+1)+'">'+(g.values[i]||"?")+'</button>':'<div class="symbol-cell03 fixed">'+x+'</div>').join("")+'</div>'+btn("Tarkista taulu","field03-room-submit","full")+'</div>'
 }
 if(g.notices)h+='<div class="feedback">'+esc(g.notices)+'</div>';
 return h+'<div class="split03">'+btn("Lisävihje −30 p","field03-roomhint:free","secondary smallbtn")+btn("Lisävihje ◆ 5","field03-roomhint:paid","secondary smallbtn",S.wallet<5)+'</div>';
}
function routeView03(g,s,p){
 let r=currentRoute03(g,s);let cellIcon=(i)=>g.cells[i]==="#"?"▧":r.pos===i?"●":i===g.start?"⌂":i===g.goal?"⚑":g.targets.includes(i)?(r.seen.includes(i)?"✓":"◆"):g.path.includes(i)?"·":g.cells[i];
 return '<div class="route-scenebanner03">'+art03(p,"room")+'</div><div class="stats"><div class="stat"><strong>'+r.seen.length+'/2</strong><span>Havaintopistettä</span></div><div class="stat"><strong>'+(g.budget-r.cost)+'</strong><span>'+esc(s.unit)+' jäljellä</span></div><div class="stat"><strong>'+r.cost+'</strong><span>Kulutus</span></div></div><div class="terrain-grid03" aria-label="Kuvitteellinen reittikartta">'+g.cells.map((c,i)=>'<button type="button" class="terrain03 terrain-'+(c==="#"?"wall":c)+(r.pos===i?" current":"")+(g.path.includes(i)?" visited":"")+(g.targets.includes(i)?" target":"")+(i===g.goal?" goal":"")+'" data-a="field03-route:'+i+'" '+(c==="#"?"disabled":"")+' aria-label="Ruutu '+(i+1)+', '+(c==="#"?"suljettu":'kulutus '+c)+'">'+cellIcon(i)+'</button>').join("")+'</div><div class="route-legend03"><small>● Sijainti · ◆ Havainto · ⚑ Maali · ▧ Suljettu</small><small>Vihreä 1, keltainen 2, punainen 3 yksikköä / ruutu.</small></div><p>Siirry vierekkäisiin ruutuihin. Kerää molemmat havaintopisteet, saavu maaliin ja minimoi kulutus. Voit perua askelia ennen lukitusta.</p><div class="split03">'+btn("↶ Peru askel","field03-undo","secondary",g.path.length===1)+btn("Palauta lähtö","field03-route-reset","secondary",g.path.length===1)+'</div>'+btn("Lukitse reitti","field03-route-submit","full",r.pos!==g.goal||r.seen.length!==g.targets.length);
}
function labView03(g,s,p){
 let total=s.cards.length,n=Object.keys(g.assign).length;
 return art03(p,"room")+'<div class="row"><strong>Havaintokortit</strong>'+badge(n+"/"+total,"gold")+'</div><p>Valitse kortti ja napauta oikeaa tutkimuslokeroa. Voit korjata sijoituksia ennen lukitusta.</p><div class="sample-list03">'+g.deck.map(i=>'<button class="sample03 '+(g.selected===i?"selected":"")+(g.assign[i]!==undefined?" assigned":"")+'" data-a="field03-sample:'+i+'"><span class="sampleicon03">'+esc(s.cards[i][2])+'</span><span>'+esc(s.cards[i][0])+'<small>'+(g.assign[i]!==undefined?esc(s.bins[g.assign[i]]):"Sijoittamatta")+'</small></span></button>').join("")+'</div><div class="bins03">'+s.bins.map((b,i)=>'<button class="bin03 bin-'+i+'" data-a="field03-bin:'+i+'" '+(g.selected===null?"disabled":"")+'><span>'+esc(b)+'</span><strong>'+Object.values(g.assign).filter(v=>v===i).length+'</strong><small>Sijoita kortti</small></button>').join("")+'</div>'+btn("Lukitse luokittelu","field03-lab-submit","full",n!==total);
}
function boardView03(g,s,p){
 return art03(p,"room")+'<div class="row"><span class="stone-label03"><i class="black-stone03"></i> Sinä</span><span class="stone-label03"><i class="white-stone03"></i> Tietokone</span></div><small>Viiden kiven yhtenäinen rivi vaaka-, pysty- tai vinottain voittaa. Napauta vapaata ruutua.</small><div class="goban03" role="group" aria-label="Yhdeksän kertaa yhdeksän pelilauta">'+g.board.map((v,i)=>'<button data-a="field03-board:'+i+'" class="board-cell03 '+(g.last===i?"last":"")+'" aria-label="'+String.fromCharCode(65+i%9)+(Math.floor(i/9)+1)+(v===1?", musta kivi":v===2?", valkoinen kivi":", vapaa")+'" '+(v?"disabled":"")+'>'+(v?'<i class="'+(v===1?"black":"white")+'-stone03"></i>':"")+'</button>').join("")+'</div><div class="feedback">'+esc(g.status||"Sinä aloitat. Valitse vapaa ruutu.")+'</div><small>Chronatlaksen 9×9 gomoku-tyylinen sovellus. Vastustaja tekee laskennallisia siirtovalintoja.</small>';
}
function tarArt03(i,extra=""){return '<div class="tar-art03 tarimg03-'+i+' '+extra+'" style="--artx:'+(i%2*100)+'%;--arty:'+(Math.floor(i/2)*100)+'%" role="img" aria-label="Historiallinen kuvitus"></div>'}
function tarView03(g,s,p){
 let h='<div class="row"><small>Työpiste '+(g.phase+1)+'/3</small>'+badge("Näyttelyn kokoaminen")+'</div>'+bar(g.phase,3);
 if(g.phase===0){
 h+=tarArt03(0)+'<h3>Raaka-aine</h3><p>Valitse pihkan ja puuaineksen perusteella perinteiseen suomalaiseen tervantuotantoon tunnetusti käytetty puulaji.</p><div class="material-grid03">'+TAR03_MATERIAL.map((x,i)=>'<button class="material03 '+(g.material===i?"selected":"")+'" data-a="field03-tarmaterial:'+i+'"><span class="woodsample03 wood-'+i+'"></span><strong>'+x+'</strong></button>').join("")+'</div>'+btn("Lukitse raaka-aine","field03-tar-next","full",g.material===null)
 }else if(g.phase===1){
 h+='<h3>Kokoa museon kuvasarja</h3><p>Napauta kuvia siinä järjestyksessä, jossa yleiset työvaiheet ovat tapahtuneet. Tuotantoprosessin tarkkoja ohjeita ei anneta.</p><div class="tar-grid03">'+g.parts.map(i=>'<button class="tar-card03 '+(g.chosen.includes(i)?"selected":"")+'" data-a="field03-tar-pick:'+i+'">'+tarArt03(i)+(g.chosen.includes(i)?'<span class="order03">'+(g.chosen.indexOf(i)+1)+'</span>':"")+'<span>'+esc(TAR03_PHASES[i])+'</span></button>').join("")+'</div><div class="row"><small>'+g.chosen.length+'/4 valittu</small>'+btn("Tyhjennä järjestys","field03-tar-reset","secondary smallbtn",!g.chosen.length)+'</div>'+btn("Lukitse kuvasarja","field03-tar-next","full",g.chosen.length!==4)
 }else{
 h+=tarArt03(3,"barrel-anim03")+'<h3>Kuvitteellinen rahtipulma</h3><p>Varastolla odottaa 12 tynnyriä. Kaikki pitää viedä, eikä yhdellä matkalla saa kuljettaa kuormaa yli kapasiteetin. Valitse suunnitelma, joka vie kaikki mahdollisimman vähillä matkoilla.</p><div class="barrels03" aria-label="12 tynnyriä">'+Array.from({length:12},()=>'<i></i>').join("")+'</div><div class="choices">'+g.ship.map(i=>'<button class="choice '+(g.transport===i?"selected":"")+'" data-a="field03-tar-transport:'+i+'"><strong>'+esc(TAR03_TRANSPORT[i].label)+'</strong><small> · '+TAR03_TRANSPORT[i].loads+' kuormaa</small></button>').join("")+'</div>'+btn("Lukitse kuljetussuunnitelma","field03-tar-next","full",g.transport===null)
 }
 return h;
}
function landingView03(g,s,p){
 let h='<div class="landing-scene03">'+art03(p,"room")+'<div class="lunar-ground03"></div><div class="craft03" style="--alt:'+clamp(g.alt,0,90)+'%;--power:'+g.lastPower+'"><span class="craft-top03"></span><span class="craft-body03">◈</span><span class="craft-legs03">╱　╲</span>'+(g.lastPower?'<i class="thrust03"></i>':"")+'</div><span class="landing-alt03">▲ '+g.alt+' m</span></div><div class="stats"><div class="stat"><strong>'+g.alt+'</strong><span>Korkeus m</span></div><div class="stat"><strong>'+g.speed+'</strong><span>Nopeus m/s ↓</span></div><div class="stat"><strong>'+g.fuel+'</strong><span>Polttoaine</span></div></div>';
 return h+'<div class="feedback">'+esc(g.status)+'</div><p>Pelimallissa painovoima lisää nopeutta 1 yksikön vuorossa, moottoriteho vähentää sitä. Vuoro kestää 2 pelisekuntia. Tavoite: kosketus pintaan enintään 2 m/s.</p><div class="power-grid03">'+[0,1,2,3].map(x=>btn(x===0?"Vapaa pudotus":"Jarruteho "+x,"field03-land:"+x,"secondary full",g.fuel<x)).join("")+'</div><small>Yksinkertaistettu pelifysiikka – ei oikean kuumoduulin ohjausohje.</small>';
}
function shadowView03(g,s,p){
 let v=g.experiments[g.round],h='<div class="row"><small>Mittaus '+(g.round+1)+'/'+g.experiments.length+'</small>'+badge(g.phase===0?"Kulmamittaus":"Laskenta")+'</div>'+bar(g.round,g.experiments.length)+'<canvas id="instrument03" class="instrument03" width="600" height="330" aria-label="Auringon varjo ja säädettävä mittausviiva"></canvas>';
 if(!g.phase)h+='<p>Kohdista oranssi viiva sinivihreään havaittuun suuntaan. Lukitse lukema.</p><label for="shadow-angle03">Mitta-asteikko: <strong id="instrument-read03">'+fmt03(g.angle)+'°</strong></label><input id="shadow-angle03" class="range03" type="range" min="0" max="25" step=".2" value="'+g.angle+'">'+btn("Lukitse kulma","field03-shadow-submit","full");
 else h+='<p>Lukitsemasi kulma oli '+fmt03(g.readings[g.round])+'° ja mittauspaikkojen arvioitu etäisyys on '+v.dist+' km. Laske ympärysmitta: 360° / mitattu kulma × etäisyys.</p><label for="instrument-value03">Arvio km</label><input id="instrument-value03" type="text" inputmode="decimal" value="'+esc(g.estimate)+'">'+btn("Lukitse arvio","field03-shadow-submit","full");
 return h+'<small>Kaaviollinen, mittauskulmaa korostava pelimalli.</small>';
}
function sonarView03(g,s,p){
 let h='<div class="row"><small>Kaikusignaali '+(g.round+1)+'/'+g.samples.length+'</small>'+badge(g.phase===0?"Signaali":"Syvyyslasku")+'</div>'+bar(g.round,g.samples.length)+'<canvas id="instrument03" class="instrument03" width="600" height="330" aria-label="Kaikupulssin aikasarja ja säädettävä mittauskursori"></canvas>';
 if(!g.phase)h+='<p>Kaavion ensimmäinen pulssi on lähetetty signaali. Valitse vahvan myöhemmän pohjakaiun huippu siirtämällä mittauskursoria.</p><label for="sonar-cursor03">Mittauskursori: <strong id="instrument-read03">'+fmt03(g.cursor)+' s</strong></label><input id="sonar-cursor03" class="range03" type="range" min="0" max="16" step=".1" value="'+g.cursor+'">'+btn("Lukitse kaiku","field03-sonar-submit","full");
 else h+='<p>Mittaamasi edestakainen kulkuaika oli '+fmt03(g.readings[g.round])+' s. Oleta äänen nopeudeksi 1 500 m/s. Laske syvyys metreinä: kulkuaika × nopeus / 2.</p><label for="instrument-value03">Syvyys m</label><input id="instrument-value03" type="text" inputmode="decimal" value="'+esc(g.estimate)+'">'+btn("Lukitse syvyys","field03-sonar-submit","full");
 return h+'<small>Syntetisoitu harjoitussignaali, ei todellinen merimittaus.</small>';
}
function orbitView03(g,s,p){
 return '<div class="row"><small>Havainto '+(g.round+1)+'/4</small>'+badge("Vaihesovitus")+'</div>'+bar(g.round,4)+'<canvas id="phase03" class="phase03" width="600" height="130" aria-label="Maasta nähtävä tavoitevaihe"></canvas><div class="orbit-stage03"><div class="orbit-sun03"><span>☀</span><small>Aurinko</small></div><div class="orbit-ring03"><div class="earth03">🌍</div>'+Array.from({length:8},(_,i)=>{let angle=i*Math.PI/4;let x=50-43*Math.cos(angle),y=50+43*Math.sin(angle);return '<button class="orbit-pos03 '+(g.pos===i?"selected":"")+'" data-a="field03-orbit:'+i+'" style="left:'+x+'%;top:'+y+'%" aria-label="Kuun sijainti '+(i+1)+'">'+(i+1)+'</button>'}).join("")+'</div></div><small>Kuva katsotaan pohjoisesta: Kuu kiertää vastapäivään. Aurinko valaisee vasemmalta. Valitse numeroitu paikka, joka tuottaa Maasta nähdyn tavoitevaiheen.</small>'+btn("Lukitse sijainti","field03-orbit-submit","full",g.pos===null);
}
function mosaicView03(g,s,p){
 return '<div class="row"><small>Siirtoja '+g.moves+'</small>'+badge("Liukupulma")+'</div><div class="mosaic-target03"><img src="assets/archive-f.jpg" alt="Palautettava arkistoreliefin valokuva"><small>Tavoitekuva (lähde matkan lopuksi)</small></div><div class="mosaic-grid03">'+g.board.map((v,i)=>'<button class="mosaic-tile03 '+(v===8?"blank":"")+(g.last===i?"tilemove03":"")+'" data-a="field03-mosaic:'+i+'" aria-label="'+(v===8?"Tyhjä ruutu":"Pala "+(v+1))+'" '+(v===8||!adj03(g.board.indexOf(8),3).includes(i)?"disabled":"")+' style="--mx:'+v%3*50+'%;--my:'+Math.floor(v/3)*50+'%">'+(v===8?"":'<span>'+(v+1)+'</span>')+'</button>').join("")+'</div><small>Siirrä pala tyhjään ruutuun. Oikeat palat muodostavat kuvan; tyhjä ruutu jää oikeaan alakulmaan.</small>';
}
function drawInstrument03(){
 let g=fieldState();if(!g||g.done)return;
 if(g.kind==="orbit"){
  let cv=el("phase03");if(!cv)return;let ctx=cv.getContext("2d"),w=cv.width,h=cv.height,cx=w/2,cy=h/2,R=48;ctx.fillStyle="#09121d";ctx.fillRect(0,0,w,h);ctx.fillStyle="#a9bacc";ctx.font="14px system-ui";ctx.fillText("Tavoite Maasta katsottuna",16,23);
  let t=g.targets[g.round],ang=t*Math.PI/4,bright=(1-Math.cos(ang))/2;
  for(let y=-R;y<=R;y++){let half=Math.sqrt(Math.max(0,R*R-y*y)),term=half*Math.cos(ang);ctx.fillStyle="#242b37";ctx.fillRect(cx-half,cy+y,half*2,1.3);ctx.fillStyle="#ebe0c2";if(t===4)ctx.fillRect(cx-half,cy+y,half*2,1.3);else if(t!==0){if(t<4)ctx.fillRect(cx+term,cy+y,Math.max(0,half-term),1.3);else ctx.fillRect(cx-half,cy+y,Math.max(0,half-term),1.3)}}
  ctx.strokeStyle="#6a8292";ctx.beginPath();ctx.arc(cx,cy,R,0,2*Math.PI);ctx.stroke();return;
 }
 let cv=el("instrument03");if(!cv)return;let ctx=cv.getContext("2d"),W=cv.width,H=cv.height;
 ctx.fillStyle="#0a1823";ctx.fillRect(0,0,W,H);ctx.strokeStyle="#243d4b";ctx.lineWidth=1;
 for(let x=30;x<W;x+=30){ctx.beginPath();ctx.moveTo(x,25);ctx.lineTo(x,H-30);ctx.stroke()}
 for(let y=30;y<H;y+=30){ctx.beginPath();ctx.moveTo(20,y);ctx.lineTo(W-20,y);ctx.stroke()}
 if(g.kind==="shadow"){
 let v=g.experiments[g.round],cx=145,cy=265,R=395;const drawLine=(angle,col,width)=>{let rad=angle*Math.PI/180*3;ctx.strokeStyle=col;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+R*Math.cos(rad),cy-R*Math.sin(rad));ctx.stroke()};
 ctx.strokeStyle="#bbc8cd";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+R,cy);ctx.stroke();drawLine(v.angle,"#77ead2",5);drawLine(g.phase===1?g.readings[g.round]:g.angle,"#ffa65b",3);
 for(let i=0;i<=25;i+=5){let t=i*Math.PI/180*3;ctx.fillStyle="#a9bacc";ctx.font="13px sans-serif";ctx.fillText(i+"°",cx+(R+9)*Math.cos(t)-12,cy-(R+9)*Math.sin(t))}
 ctx.fillStyle="#77ead2";ctx.font="15px system-ui";ctx.fillText("Havaittu varjon suunta",24,24);ctx.fillStyle="#ffb16c";ctx.fillText("Mitta-asteikko",24,46);return;
 }
 if(g.kind==="sonar"){
 let v=g.samples[g.round],cx=35,cy=200,w=W-68;const X=t=>cx+t/16*w;
 ctx.strokeStyle="#61dfc3";ctx.lineWidth=2.3;ctx.beginPath();
 for(let i=0;i<=800;i++){let t=i/800*16,signal=110*Math.exp(-(((t-.3)/.13)**2))+32*Math.exp(-(((t-v.noise)/.22)**2))+95*Math.exp(-(((t-v.echo)/.21)**2)),y=cy-signal*(.8+.2*Math.cos(t*38))-Math.sin(t*46)*3;let x=X(t);if(!i)ctx.moveTo(x,y);else ctx.lineTo(x,y)}
 ctx.stroke();ctx.strokeStyle="#728b9b";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(cx,cy+18);ctx.lineTo(W-33,cy+18);ctx.stroke();
 ctx.fillStyle="#a4bdc8";ctx.font="13px sans-serif";for(let t=0;t<=16;t+=2)ctx.fillText(t+"s",X(t)-6,cy+40);
 let pos=g.phase===1?g.readings[g.round]:g.cursor;ctx.strokeStyle="#ffb16c";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(X(pos),55);ctx.lineTo(X(pos),cy+25);ctx.stroke();ctx.fillStyle="#ffb16c";ctx.fillText(fmt03(pos)+" s",Math.min(W-50,X(pos)+5),45);
 ctx.fillStyle="#a6e8d9";ctx.fillText("Vastaanotetun signaalin voimakkuus",20,24)
 }
}
/* Results, encyclopedia and persistent controls. */
finish=function(){
 if(!is03())return V2.finish();
 let a=S.active;if(a.qi!==a.questions.length||finished03(a)!==a.fields.length)return;
 let p=byId(a.id),r=record(a.id),old=r.latest,g=sum(a.fields.map(x=>x.score)),score=a.quizPoints+g;
 for(let v of a.quizAnswers){S.knowledge[v.id]={pack:a.id,learnedAt:S.knowledge[v.id]?.learnedAt||new Date().toISOString(),best:Math.max(v.base,S.knowledge[v.id]?.best||0)}}
 let fieldReview=a.fields.map((x,i)=>{let spec=fieldSpec(i);return {name:spec.name,kind:x.kind,score:x.score,summary:x.summary,lesson:spec.lesson,source:spec.source,cap:a.layout===4?400:280}});
 r.fieldFacts=r.fieldFacts||{};fieldReview.forEach(v=>r.fieldFacts[v.name]={lesson:v.lesson,source:v.source,kind:v.kind});
 r.latest=score;r.history.push({score,quiz:a.quizPoints,games:Object.fromEntries(fieldReview.map(v=>[v.name,v.score])),at:new Date().toISOString(),rules:a.layout,fieldChoice04:a.fieldChoice04,questionIds:a.questions.slice()});
 let earned=earn("clear:"+a.id,20);if(completed()>=3)earned+=earn("milestone:3",20);if(completed()>=6)earned+=earn("milestone:6",30);
 S.lastResult={id:a.id,old,score,quiz:a.quizPoints,game:g,replay:a.replay,earned,rules:a.layout,imageCount04:a.imageCount04,review:a.quizAnswers,fieldReview};S.active=null;save();go("result");
};
function answerLabel03(q){return q.type==="map"?q.answerLabel||q.answer.join(", "):Array.isArray(q.answer)?q.answer.join(q.type==="order"?" → ":" / "):String(q.answer)}
function reviewMap03(q,v){
 let polar=q.mapStyle==="polar",moon=q.planet==="moon",image=moon?"assets/moon-map.jpg":polar?"assets/south-polar.png":S.lastResult?.rules===5?(q.mapStyle==="political"?"assets/borders05.png":"assets/coast05.png"):"assets/world-hi.png";
 function xy(point){let [lat,lon]=point;if(polar&&!moon){let r=(90+lat)/90*50,a=lon*Math.PI/180;return [50+r*Math.sin(a),50-r*Math.cos(a)]}return [(lon+180)/360*100,(90-lat)/180*100]}
 let pts=[v.response,q.answer].filter(Array.isArray).map(xy),z=1,sx=0,sy=0;
 if(pts.length===2&&!polar){let [a,b]=pts;z=clamp(Math.min(75/Math.max(1,Math.abs(a[0]-b[0])),75/Math.max(1,Math.abs(a[1]-b[1]))),1,16);sx=clamp((a[0]+b[0])/2-50/z,0,100-100/z);sy=clamp((a[1]+b[1])/2-50/z,0,100-100/z)}
 return '<div class="review-map03 '+(polar&&!moon?"polar03":"")+'"><img src="'+image+'" alt="Nimetön vastauskartta" style="position:absolute;max-width:none;width:'+(z*100)+'%;height:'+(z*100)+'%;left:'+(-sx*z)+'%;top:'+(-sy*z)+'%">'+pts.map(([x,y],i)=>'<i class="'+(i===0?"guess03":"right03")+'" style="left:'+clamp((x-sx)*z,0,100)+'%;top:'+clamp((y-sy)*z,0,100)+'%"></i>').join("")+'</div><small>🟠 Oma merkintä · 🟢 oikea sijainti</small>';
}
function fieldSource03(v){return source(v.source)+(v.kind==="mosaic"?' · <a href="https://commons.wikimedia.org/wiki/File:Pergamon_museum_Ishtar_Gate.jpg" target="_blank" rel="noopener noreferrer">Arkistokuva / Wikimedia Commons</a>':"")}
result=function(){
 let h=V2.result(),v=S.lastResult,p=byId(v?.id);if(!p||![3,4].includes(v.rules))return h;
 return h.replace("Kohdehaaste","Kenttätyö")+'<section class="section panel stack"><h2>Kenttätyön raportti</h2>'+v.fieldReview.map(f=>'<details class="archive-item" open><summary>'+esc(f.name)+' · '+f.score+'/'+(f.cap||280)+' p</summary><p>'+esc(f.summary)+'</p><p>'+esc(f.lesson)+'</p><div class="factlinks">Tausta: '+fieldSource03(f)+'</div></details>').join("")+'</section><section class="section panel stack"><h2>Havaintojen tarkistus</h2>'+v.review.map(f=>{let q=pool(p).find(x=>x.id===f.id);if(!q)return "";let response=q.type==="map"?fmt03(f.response[0])+'°, '+fmt03(f.response[1])+'°':Array.isArray(f.response)?f.response.join(q.type==="order"?" → ":", "):String(f.response);return '<details class="archive-item"><summary>'+f.score+'/'+f.cap+' p · '+esc(q.ask)+'</summary>'+ (q.visual04&&typeof visualMarkup04==='function'?visualMarkup04(q):"")+(q.image?'<img class="quizphoto" src="'+esc(q.image)+'" alt="Arkistokuva">':"")+'<p><b>Vastauksesi:</b> '+esc(response)+'</p><p><b>Oikea vastaus:</b> '+esc(answerLabel03(q))+'</p>'+(q.type==="map"?'<p><b>Etäisyys:</b> '+points(f.distance)+' km</p>'+reviewMap03(q,f):"")+'<p>'+esc(q.explain)+'</p><div class="factlinks">Lähde: '+source(q.source)+(q.image?' · <a href="'+esc(q.imageSource)+'" target="_blank" rel="noopener noreferrer">'+esc(q.credit)+'</a>':"")+'</div></details>'}).join("")+'</section>';
};
archiveResults=function(reached,search){
 let locked=is03()?S.active.id:null,filtered=reached.filter(p=>p.id!==locked);
 let h=V2.archiveResults(filtered,search);
 if(locked)h='<p class="feedback">Aktiivisen matkan tietueet ovat tilapäisesti lukittuina. Näet ne kenttätyön päätyttyä.</p>'+h;
 for(let p of filtered){let facts=Object.entries(record(p.id)?.fieldFacts||{}).filter(([name,f])=>!search||normalize(name+" "+f.lesson+" "+p.title).includes(search));if(facts.length)h+='<section class="panel section stack"><h3>'+esc(p.title)+' · kenttäraportit</h3>'+facts.map(([name,f])=>'<details class="archive-item"><summary>'+esc(name)+'</summary><p>'+esc(f.lesson)+'</p><div class="factlinks">Tausta: '+fieldSource03(f)+'</div></details>').join("")+'</section>'}
 return h;
};
safeImport=function(raw){
 let v=V2.safeImport(raw),a=v.active;
 if(a?.layout===3){let p=byId(a.id);if(a.mode!=="run"||!Array.isArray(a.fields)||a.fields.length!==2||a.fields.some((x,i)=>!x||x.kind!==p.challenge03[i].kind||typeof x.done!=="boolean"||x.done&&(!Number.isFinite(x.score)||x.score<0||x.score>280))||!Array.isArray(a.quizAnswers)||a.qi<0||a.qi>a.questions.length||a.questions.some(id=>!p.questions.some(q=>q.id===id))||![null,0,1].includes(a.fieldOpen))throw Error("Kenttätyön tallennus ei täsmää.")}
 return v;
};
document.addEventListener("input",e=>{
 let id=e.target.id,a=S.active;
 if(a?.mode==="unlock"&&["place","year"].includes(id)){let k=id==="place"?"place":"time",box=el("suggest-"+k);if(box)box.innerHTML=suggestions03(k,e.target.value);return}
 let g=fieldState();if(!g||g.done)return;
 if(id==="room-code03"&&g.kind==="room"){g.code=e.target.value.replace(/\D/g,"").slice(0,4);e.target.value=g.code;save()}
 if(id==="instrument-value03"&&["shadow","sonar"].includes(g.kind)){g.estimate=e.target.value;save()}
 if(id==="shadow-angle03"&&g.kind==="shadow"){g.angle=+e.target.value;el("instrument-read03").textContent=fmt03(g.angle)+"°";save();drawInstrument03()}
 if(id==="sonar-cursor03"&&g.kind==="sonar"){g.cursor=+e.target.value;el("instrument-read03").textContent=fmt03(g.cursor)+" s";save();drawInstrument03()}
});
document.addEventListener("click",e=>{
 let t=e.target.closest("[data-a]");if(!t||t.disabled||working)return;
 let [action,value,dir]=t.dataset.a.split(":");
 if(!action.startsWith("u03-")&&!action.startsWith("field03-"))return;
 e.preventDefault();e.stopImmediatePropagation();
 let a=S.active;
 if(action==="u03-hint")return advanceHint03(value,false);
 if(action==="u03-paid")return advanceHint03(value,true);
 if(action==="u03-pick"&&a?.mode==="unlock"&&["place","time"].includes(value)){let opt=options03(value)[+dir];if(opt===undefined)return;a[value==="place"?"placeText":"timeText"]=opt;let input=el(value==="place"?"place":"year");if(input)input.value=opt;let box=el("suggest-"+value);if(box)box.innerHTML="";let details=t.closest("details");if(details)details.open=false;save();return}
 if(action==="u03-migrate"&&a?.mode==="run"&&!is03()){if(confirm("Aloitetaanko tämän matkan tehtävät uuden version säännöillä? Tämän keskeneräisen matkan tehtävät nollautuvat.")){newRun(a.id,a.replay,true);go("hub")}return}
 if(action==="field03-open")return fieldOpen03(+value);
 if(action==="field03-back")return leaveField03();
 let g=fieldState(),s=fieldSpec(fieldIndex()),i=+value;if(!g||!s||g.done)return;
 switch(action){
 case "field03-abort":return abortField03();
 case "field03-inspect":if(g.kind==="room"&&g.phase===0&&i>=0&&i<4&&!g.opened.includes(i))g.opened.push(i);break;
 case "field03-room-submit":if(g.kind==="room")return roomSubmit03();break;
 case "field03-roomhint":if(g.kind==="room")return roomHint03(g,s,value==="paid");break;
 case "field03-symbol":if(g.kind==="room"&&g.phase===1&&g.missing.includes(i))g.values[i]=g.glyphs[(g.glyphs.indexOf(g.values[i])+1)%3];break;
 case "field03-route":if(g.kind==="route")return routeTap03(i);break;
 case "field03-undo":if(g.kind==="route"&&g.path.length>1)g.path.pop();break;
 case "field03-route-reset":if(g.kind==="route")g.path=[g.start];break;
 case "field03-route-submit":if(g.kind==="route")return routeSubmit03();break;
 case "field03-sample":if(g.kind==="lab"&&g.deck.includes(i))g.selected=i;break;
 case "field03-bin":if(g.kind==="lab"&&g.selected!==null&&i>=0&&i<s.bins.length){g.assign[g.selected]=i;g.selected=g.deck.find(n=>g.assign[n]===undefined)??null}break;
 case "field03-lab-submit":if(g.kind==="lab")return labSubmit03();break;
 case "field03-board":if(g.kind==="board")return boardTap03(i);break;
 case "field03-tarmaterial":if(g.kind==="tar"&&g.phase===0&&i>=0&&i<4)g.material=i;break;
 case "field03-tar-pick":if(g.kind==="tar"&&g.phase===1&&g.parts.includes(i)){if(g.chosen.includes(i))g.chosen=g.chosen.filter(x=>x!==i);else g.chosen.push(i)}break;
 case "field03-tar-reset":if(g.kind==="tar"&&g.phase===1)g.chosen=[];break;
 case "field03-tar-transport":if(g.kind==="tar"&&g.phase===2&&g.ship.includes(i))g.transport=i;break;
 case "field03-tar-next":if(g.kind==="tar")return tarNext03();break;
 case "field03-land":if(g.kind==="landing")return land03(i);break;
 case "field03-shadow-submit":if(g.kind==="shadow")return shadowSubmit03();break;
 case "field03-sonar-submit":if(g.kind==="sonar")return sonarSubmit03();break;
 case "field03-orbit":if(g.kind==="orbit"&&i>=0&&i<8)g.pos=i;break;
 case "field03-orbit-submit":if(g.kind==="orbit")return orbitCommit03();break;
 case "field03-mosaic":if(g.kind==="mosaic")return mosaicTap03(i);break;
 default:return;
 }
 save();render();
},true);
ensure02();render();
