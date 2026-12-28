"use strict";
/* A five-destination retrieval-practice checkpoint. It never replaces stored mission scores. */
const R07={home,result,render,finish};
function reviewCheck07(){
 if(!S.reviewFinished07||typeof S.reviewFinished07!=="object")S.reviewFinished07={};
 if(S.review07)return;
 let ps=cleared07().slice().sort((a,b)=>String(record(a.id).history[0].at).localeCompare(String(record(b.id).history[0].at)));
 let tier=[5,10].find(n=>ps.length>=n&&!S.reviewFinished07[n]);if(!tier)return;
 let ids=ps.slice(tier-5,tier).map(p=>{
  const r=record(p.id),past=[...new Set(r.history.flatMap(h=>h.questionIds||[]).concat(r.seen||[]))];
  const qs=p.questions.filter(q=>q.type==="choice"&&!q.image&&!q.visual04&&!q.visualOptions05&&!q.anim&&past.includes(q.id)&&!q.retired);
  qs.sort((a,b)=>(S.knowledge[a.id]?.best??50)-(S.knowledge[b.id]?.best??50));
  if(!qs.length)return null;
  const best=qs[0],choices=qs.filter(q=>(S.knowledge[q.id]?.best??50)===(S.knowledge[best.id]?.best??50));
  let q=choices[rnd(choices.length)];return {pack:p.id,id:q.id,options:shuffle(q.options)};
 }).filter(Boolean);
 if(!ids.length){S.reviewFinished07[tier]={score:0,count:0,at:new Date().toISOString()};save();return}
 S.review07={tier,questions:ids,i:0,answers:[],choice:null,feedback:null};save()
}
function reviewBanner07(){
 let a=S.review07;if(!a)return "";
 return '<section class="panel section stack review-banner07"><div class="row"><h2>Arkiston kertaus</h2>'+badge("◆ "+4*a.questions.length+" max","gold")+'</div><p>'+ (a.tier===5?"Viisi":"Kymmenen")+" eri kohdetta tutkittu! Palaa aiempiin löytöihin "+a.questions.length+" lyhyen kysymyksen ajaksi. Kertaus ei muuta matkojen pisteitä."+'</p>'+bar(a.i,a.questions.length)+btn(a.i||a.feedback?"Jatka kertausta":"Aloita kertaus","nav:review07","full")+'<small>Voit palata haasteeseen myöhemmin.</small></section>';
}
function reviewScreen07(){
 let a=S.review07;if(!a)return R07.home();
 let entry=a.questions[a.i],p=byId(entry.pack),q=p.questions.find(x=>x.id===entry.id);
 if(!q)return "<p>Kertauskysymys puuttuu.</p>"+back("← Matkapäiväkirja","nav:home");
 return back("← Matkapäiväkirja","nav:home")+'<section class="hero"><div class="eyebrow">ARKISTON KERTAUS</div><h2>'+esc(p.title)+'</h2><p>Kysymys '+(a.i+1)+'/'+a.questions.length+' · '+a.answers.filter(x=>x.correct).length+' oikein</p>'+bar(a.i,a.questions.length)+'</section><section class="panel section stack"><h2>'+esc(q.ask)+'</h2><div class="choices">'+entry.options.map((x,i)=>'<button type="button" class="choice '+(a.choice===x?"selected ":"")+(a.feedback!==null?(x===q.answer?"correct":a.choice===x?"wrong":""):"")+'" '+(a.feedback!==null?"disabled":"")+' data-a="review07-select:'+i+'">'+esc(x)+'</button>').join("")+'</div>'+(a.feedback===null?btn("Lukitse vastaus","review07-lock","full",a.choice===null):'<div class="feedback '+(a.feedback?"good":"bad")+'"><strong>'+(a.feedback?"Oikein!":"Ei aivan.")+'</strong><p><b>Vastaus:</b> '+esc(q.answer)+'</p><p>'+esc(q.explain)+'</p><div class="factlinks">Lähde: '+source(q.source)+'</div></div>'+btn(a.i===a.questions.length-1?"Tallenna kertaus":"Seuraava →","review07-next","full"))+'</section>';
}
function reviewHistory07(){
 let xs=Object.entries(S.reviewFinished07||{});if(!xs.length)return "";
 return '<section class="section panel stack"><h2>Kertaushistoria</h2>'+xs.map(([n,v])=>'<div class="row"><span>'+esc(n)+' matkan kertaus</span><strong>'+v.score+'/'+v.count+' oikein · ◆ '+v.score*4+'</strong></div>').join("")+'</section>'
}
home=function(){return reviewBanner07()+R07.home()+reviewHistory07()};
result=function(){return reviewBanner07()+R07.result()};
render=function(){
 if(screen==="review07"){
  ensure07();header();el("app").innerHTML='<div class="screen">'+reviewScreen07()+'</div>';return
 }
 R07.render();
};
finish=function(){
 let before=S.active;R07.finish();if(before&&!S.active){reviewCheck07();save();render()}
};
document.addEventListener("click",e=>{
 let t=e.target.closest("[data-a]");if(!t||t.disabled||working)return;
 let [act,i]=t.dataset.a.split(":");if(!act.startsWith("review07-"))return;
 let a=S.review07;if(!a)return;let entry=a.questions[a.i],q=byId(entry.pack)?.questions.find(x=>x.id===entry.id);if(!q)return;
 e.preventDefault();e.stopImmediatePropagation();
 if(act==="review07-select"&&a.feedback===null)a.choice=entry.options[+i];
 if(act==="review07-lock"&&a.feedback===null&&a.choice!==null){a.feedback=a.choice===q.answer;a.answers.push({id:q.id,correct:a.feedback})}
 if(act==="review07-next"&&a.feedback!==null){
  a.i++;a.choice=null;a.feedback=null;
  if(a.i>=a.questions.length){let count=a.answers.length,score=a.answers.filter(x=>x.correct).length,bonus=score*4;S.reviewFinished07[a.tier]={score,count,at:new Date().toISOString()};if(bonus)earn("review07:"+a.tier,bonus);S.review07=null;reviewCheck07();save();go("home");toast("Kertaus: "+score+"/"+count+" oikein · +"+bonus+" ◆");return}
 }
 save();render()
},true);
reviewCheck07();save();render();
