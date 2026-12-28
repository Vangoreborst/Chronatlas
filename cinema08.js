"use strict";
/* Reliable animation layer used by both the PWA and the single-file game.
   Text and skip controls never depend on an animation reaching its first frame. */
function reduced08(){
 try{return !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches}catch(e){return false}
}
function motionMode08(){return ["auto","light","full"].includes(S.settings.motionMode08)?S.settings.motionMode08:"auto"}
function cinema08(kind,callback,score=0,p=null,preview=false){
 if(working)return;
 if(!S.settings.motion&&!preview){callback();return}
 let mode=motionMode08(),light=mode==="light"||mode==="auto"&&reduced08();
 working=true;
 const tier=clamp(Math.floor(score/100),0,9),perfect=score===1000;
 const levels=["Signaali palautettu","Ensimmäinen jälki","Tietoa pelastettu","Arkistokerros avattu","Tutkimusmerkki","Tiedon palauttaja","Hopeinen tutkimus","Vahva signaali","Kultainen löytö","Aikatutkimuksen huippu"];
 const colors=["#7794a7","#75a7c7","#6aa3db","#7394e7","#c19b6c","#91d8b8","#cedde4","#a2d0e5","#f8c46a","#a0f4ff"];
 const color=perfect?"#fff0ab":kind==="result"?colors[tier]:"#8dfff0",duration=kind==="intro"?21000:kind==="jump"?12000:8000;
 let overlay=document.createElement("div");overlay.id="cinema08";overlay.className="cinema08 "+kind+"08 "+(light?"light08":"full08")+(perfect?" perfect08":"");
 overlay.style.setProperty("--cine-color",color);overlay.style.setProperty("--cine-duration",duration+"ms");overlay.setAttribute("role","dialog");overlay.setAttribute("aria-modal","true");overlay.setAttribute("aria-label",kind==="intro"?"Pelin intro":kind==="jump"?"Aikahyppy":"Matkan tulos");
 overlay.innerHTML='<div class="cine-back08"></div><canvas class="cine-canvas08" aria-hidden="true"></canvas><div class="cine-ring08" aria-hidden="true"><i></i><i></i><i></i></div><div class="cine-scene08"></div><div class="cine-bottom08"><span class="cine-step08"></span><div class="cine-actions10"><button type="button" class="skip08">Ohita</button><button type="button" class="cine-next10">Seuraava →</button></div></div><div class="cine-progress08"><i></i></div>';
 document.body.appendChild(overlay);
 let scene=overlay.querySelector(".cine-scene08"),step=overlay.querySelector(".cine-step08"),bar=overlay.querySelector(".cine-progress08 i"),canvas=overlay.querySelector("canvas");
 let frames=[
  '<small>2247 · KADONNUT TIETO</small><h1>Arkistot ovat hiljentyneet.</h1><p>Ihmiskunnan tieto menneisyydestä on pirstoutunut. Kehitys on pysähtynyt.</p>',
  '<small>TUNTEMATON SIGNAALI</small><h1>Historia ei ole kadonnut.</h1><p>Se on yhä ajassa. Jäljellä on yksi keino palauttaa se.</p>',
  '<small>CHRONATLAS</small><h1>Rakenna aikakone.</h1><p>Matkusta ajassa, ratkaise arvoituksia ja palauta ihmiskunnan tieto.</p>'
 ];
 if(kind==="jump")frames=[
  '<small>AIKAKONE · Siirtymä käynnissä</small><h1>AIKAHYPPY</h1><p>Aikaportti avautuu…</p>',
  '<small>SIGNAALI MUODOSTUU</small><h1>Kohti tuntematonta.</h1><p>Paikka ja ajankohta ratkaistaan seuraavaksi.</p>'
 ];
 if(kind==="result")frames=[
  '<small>'+esc(preview?"Animaation esikatselu":p?.title||"Tutkimusmatka")+' · '+esc(preview?"Pistetaso "+(tier+1):p?.subtitle||"")+'</small><h1>'+(perfect?"Täydellinen signaali":levels[tier])+'</h1><div class="cine-score08">'+score+'<span> / 1 000 p</span></div><div class="cine-stars08">'+Array.from({length:tier+1},(_,i)=>'<b style="--star-i:'+i+'">✦</b>').join("")+'</div><p>'+(medal07(score)?.name||"")+' · '+(preview?"Esikatselu":"Artefakti tallennettu")+'</p>'
 ];
 let closed=false,timer=null,sceneTimers=[],raf=null,start=Date.now(),current=-1,lastFrame=0;
 function setScene(i){
  if(closed||i===current)return;current=i;
  scene.innerHTML=frames[i];overlay.querySelector(".cine-next10").textContent=i===frames.length-1?(preview?"Sulje":"Jatka →"):"Seuraava →";if(bar)bar.style.width=((i+1)/frames.length*100)+"%";step.textContent=(kind==="intro"?"PROLOGI":kind==="jump"?"AIKASIIRTYMÄ":"MATKA PÄÄTTYNYT")+" · "+(i+1)+"/"+frames.length;
  // Explicit visibility; even when transitions are disabled, the scene is readable.
  scene.style.opacity="1";
  if(!light&&scene.animate)try{scene.animate([{transform:"translateY(12px)",opacity:.3},{transform:"translateY(0)",opacity:1}],{duration:450,easing:"ease-out"})}catch(e){}
 }
 function next(){if(current<frames.length-1)setScene(current+1);else close()}
 function onKey(e){if(e.key==="Escape"){e.preventDefault();close()}else if(e.key==="ArrowRight"){e.preventDefault();next()}}
 function close(){
  if(closed)return;closed=true;clearTimeout(timer);for(let t of sceneTimers)clearTimeout(t);
  if(raf!==null&&window.cancelAnimationFrame)cancelAnimationFrame(raf);
  document.removeEventListener?.("keydown",onKey);overlay.remove();working=false;callback()
 }
 overlay.querySelector(".skip08").addEventListener("click",close);
 overlay.querySelector(".cine-next10").addEventListener("click",next);
 overlay.querySelector(".cine-next10").focus({preventScroll:true});
 document.addEventListener("keydown",onKey);
 setScene(0);
 // The player advances each scene. Text remains visible until they tap Continue.
 if(light||!canvas||!canvas.getContext||!window.requestAnimationFrame)return;
 try{
  const c=canvas.getContext("2d");if(!c)return;
  const box=canvas.getBoundingClientRect(),D=Math.min(1.5,window.devicePixelRatio||1),w=canvas.width=Math.max(360,Math.round(box.width*D)||540),h=canvas.height=Math.max(500,Math.round(box.height*D)||900),cx=w/2,cy=h*.45;
  let dots=Array.from({length:kind==="result"?26+tier*5:54},(_,i)=>({a:i*2.39996323,r:.04+(i*17%97)/100,z:(i*31%100)/100}));
  function frame(now){
   if(closed)return;
   if(now-lastFrame<28){raf=requestAnimationFrame(frame);return}lastFrame=now;
   const t=Math.max(0,(Date.now()-start)/1000),phase=Math.min(1,(Date.now()-start)/duration),max=Math.hypot(w,h)*.6;
   c.clearRect(0,0,w,h);c.lineCap="round";
   let rings=kind==="result"?3+tier%4:4,rad=Math.min(w,h)*.31;
   for(let j=0;j<rings;j++){
    const rr=rad*(.44+j*.16)*(kind==="jump"?1+phase*.6:1);
    c.beginPath();c.arc(cx,cy,rr,t*(.25+j*.09)+j, t*(.25+j*.09)+j+Math.PI*(.85+j*.11));
    c.strokeStyle=color;c.globalAlpha=.13+j*.055;c.lineWidth=j===rings-1?3:1.6;c.stroke();
   }
   for(let d of dots){
    let u=kind==="jump"?(d.z+t*.43)%1:(d.r+t*.06)%1,r0=max*u*u,angle=d.a+t*(kind==="result"?.045:.08),x=cx+Math.cos(angle)*r0,y=cy+Math.sin(angle)*r0;
    c.globalAlpha=.15+u*.36;c.strokeStyle=color;c.lineWidth=1.6+u*1.5;c.beginPath();c.moveTo(x,y);
    let len=kind==="jump"?(9+u*55)*phase:3+u*9;c.lineTo(x+Math.cos(angle)*len,y+Math.sin(angle)*len);c.stroke()
   }
   c.globalAlpha=1;
   raf=requestAnimationFrame(frame)
  }
  raf=requestAnimationFrame(frame);
 }catch(e){console.warn("Animaation graafinen osa ei käynnistynyt; tarina näkyy silti.")}
}
