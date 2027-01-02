"use strict";
/* Zoomable read-only cartography for map identification and debrief.
   The image and markers share the same projection, so they cannot drift apart. */
function staticMap10(q,coords,review=false){
 let r=mapProfile08(q),key=regionKey08(q);
 if(!coords.every(c=>inBox08(c,r))&&!r.polar&&!r.moon){
  key=coords.every(c=>inBox08(c,MAP08.pacific))?"pacific":"world";r=MAP08[key]
 }
 if(!r.moon){key="world";r=MAP08.world}
 const encoded=esc(JSON.stringify({key,coords,review,qid:q.id}));
 return '<div class="mark-map10" data-map10="'+encoded+'"><div class="map10-tools"><button type="button" class="btn secondary smallbtn" data-mapcmd10="out" aria-label="Pienennä karttaa">−</button><button type="button" class="btn secondary smallbtn" data-mapcmd10="in" aria-label="Suurenna karttaa">+</button><button type="button" class="btn secondary smallbtn" data-mapcmd10="reset">Alkunäkymä</button><span class="map10-zoom"></span></div><canvas class="map10-canvas" width="1000" height="'+(r.polar?1000:r.moon?650:710)+'" tabindex="0" aria-label="Nimetön kartta, '+(review?"oma ja oikea merkintä":"kohde merkitty pienellä oranssilla renkaalla")+'. Raahaa tai nipistä zoomataksesi."></canvas><div class="map10-caption"><span class="map10-scale"></span><small>'+ (review?"Oranssi: arvauksesi · Vihreä: oikea":"Raahaa karttaa tai nipistä zoomataksesi.")+'</small></div><small>'+(r.moon?"NASA SVS – Kuu":"Natural Earth 1:10m – nimetön nykykartta")+'</small></div>'
}
staticMap08=staticMap10;
function initialMark14(r,coords,review,aspect){
 if(!review&&coords.length===1){
  const [x,y]=plane08(coords[0],r);
  return normalizeView08({x,y,h:r.moon?28:14},r);
 }
 return r===MAP08.world?{x:0,y:0,h:180}:normalizeView08(fit08(r.bbox,r,aspect),r)
}
function setupMark10(root){
 if(root.dataset.ready10)return;
 root.dataset.ready10="1";
 const {key,coords,review,qid}=JSON.parse(root.dataset.map10),r=MAP08[key],c=root.querySelector("canvas"),ctx=c.getContext("2d"),W=c.width,H=c.height,aspect=W/H;
 if(!ctx)return;
 // Identification already reveals the position, so start near the marked point.
 // Placement still starts at the whole world (map08.js). Review retains its wider view.
 const first=initialMark14(r,coords,review,aspect);
 const state=!review&&screen==="quiz"&&currentQ()?.id===qid?S.active?.qstate:null;
 const prior=state?.markView10;
 let view=prior?.qid===qid&&prior.key===key&&[prior.x,prior.y,prior.h].every(Number.isFinite)?normalizeView08({x:prior.x,y:prior.y,h:prior.h},r):{...first},pr=projection08(view,r,W,H),loaded=[],ready=false;
 const layerList=r.polar||r.moon?[r]:[MAP08.world,...(r===MAP08.world?[]:[r])];
 const baseCount=layerList.length;
 if(!r.moon&&!r.polar&&r!==MAP08.world){
  // Higher resolution rasters cover the already-disclosed marked location,
  // not a hidden answer in a placement task.
  const relevant=Object.values(MAP_TILES10).filter(t=>coords.some(pt=>inBox08(pt,r,t.bbox)));
  layerList.push(...relevant)
 }
 function paint(im,reg){
  if(!im?.naturalWidth)return;
  for(let off of r.polar?[0]:[-360,0,360]){
   let [w,s,e,n]=reg.bbox;w+=off;e+=off;
   let a=Math.max(pr.west,w),b=Math.max(pr.south,s),cc=Math.min(pr.east,e),d=Math.min(pr.north,n);
   if(a>=cc||b>=d)continue;
   let [x,y]=pr.xy(a,d),[x2,y2]=pr.xy(cc,b);
   ctx.drawImage(im,(a-w)/(e-w)*im.naturalWidth,(n-d)/(n-s)*im.naturalHeight,(cc-a)/(e-w)*im.naturalWidth,(d-b)/(n-s)*im.naturalHeight,x,y,x2-x,y2-y)
  }
 }
 function redraw13(){if(root.isConnected)draw()}
 function draw(){
  normalizeView08(view,r);if(state)state.markView10={qid,key,...view};pr=projection08(view,r,W,H);ctx.fillStyle=r.moon?"#293440":"#9ec7d8";ctx.fillRect(0,0,W,H);
  layerList.forEach((v,i)=>{if(loaded[i]&&(i<baseCount||view.h<12))paint(loaded[i],v)});
  if(r===MAP08.world&&typeof paintWorld13==="function")paintWorld13(ctx,pr,view,W,H,redraw13);
  if(!ready){ctx.fillStyle="#183345";ctx.font="bold 28px system-ui";ctx.textAlign="center";ctx.fillText("Kartta latautuu…",W/2,H/2)}
  const z=Math.max(1,180/view.h),pixel=W/(c.getBoundingClientRect().width||W),rad=Math.max(1.7,6.0/Math.sqrt(z))*pixel;
  for(let [i,co] of coords.entries()){
   let [x,y]=pr.point(co);if(x<-rad||x>W+rad||y<-rad||y>H+rad)continue;
   // Hollow center: coastline and small islands remain visible.
   ctx.beginPath();ctx.arc(x,y,rad,0,Math.PI*2);ctx.strokeStyle="#fff";ctx.lineWidth=Math.max(1.1,2.4/Math.sqrt(z))*pixel;ctx.stroke();
   ctx.strokeStyle=review&&i===1?"#00a77a":"#d65f18";ctx.lineWidth=Math.max(.8,1.5/Math.sqrt(z))*pixel;ctx.stroke()
  }
  root.querySelector(".map10-zoom").textContent=(180/view.h).toFixed(1)+"×";
  let km=pr.sx*Math.PI/180*(r.moon?1737.4:6371)*(r.polar?1:Math.max(.05,Math.cos(view.y*Math.PI/180)));
  root.querySelector(".map10-scale").textContent="Kartalla ≈ "+points(km)+" km leveys";
 }
 function zoom(f,x=W/2,y=H/2){
  let bx=pr.west+x/W*pr.sx,by=pr.north-y/H*pr.sy;
  view.h=clamp(view.h/f,r.polar?1.5:r.moon?1:.65,r.polar?140:180);
  let [sx,sy]=spans08(view,r,aspect);view.x=bx-(x/W-.5)*sx;view.y=by+(y/H-.5)*sy;
  draw()
 }
 function command(cmd){
  if(cmd==="reset"){view={...first};draw();return}
  if(cmd==="in"&&!review){const [x,y]=pr.point(coords[0]);if(x>=0&&x<=W&&y>=0&&y<=H){view.x=plane08(coords[0],r,view.x)[0];view.y=plane08(coords[0],r,view.x)[1];draw()}}
  zoom(cmd==="in"?1.65:1/1.65)
 }
 root.querySelectorAll("[data-mapcmd10]").forEach(b=>b.addEventListener("click",()=>command(b.dataset.mapcmd10)));
 const fingers=new Map();let lastD=0;
 const actual=e=>{let b=c.getBoundingClientRect();return [(e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height]};
 c.addEventListener("pointerdown",e=>{try{c.setPointerCapture(e.pointerId)}catch(_){}fingers.set(e.pointerId,actual(e));if(fingers.size===2){let [a,b]=fingers.values();lastD=Math.hypot(a[0]-b[0],a[1]-b[1])}});
 c.addEventListener("pointermove",e=>{if(!fingers.has(e.pointerId))return;let last=fingers.get(e.pointerId),pos=actual(e);fingers.set(e.pointerId,pos);
  if(fingers.size===2){let [a,b]=fingers.values(),d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(lastD>0&&d>0)zoom(d/lastD,(a[0]+b[0])/2,(a[1]+b[1])/2);lastD=d}
  else if(fingers.size===1){view.x-=(pos[0]-last[0])*pr.sx/W;view.y+=(pos[1]-last[1])*pr.sy/H;draw()}
 });
 for(let event of ["pointerup","pointercancel","lostpointercapture"])c.addEventListener(event,e=>{fingers.delete(e.pointerId);lastD=0});
 c.addEventListener("wheel",e=>{e.preventDefault();zoom(e.deltaY<0?1.25:.8,...actual(e))},{passive:false});
 c.addEventListener("keydown",e=>{if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","+","-","=","0"].includes(e.key))return;e.preventDefault();
  if(["+","="].includes(e.key))command("in");else if(e.key==="-")command("out");else if(e.key==="0")command("reset");else{view.x+=(e.key==="ArrowLeft"?-1:e.key==="ArrowRight"?1:0)*pr.sx*.12;view.y+=(e.key==="ArrowDown"?-1:e.key==="ArrowUp"?1:0)*pr.sy*.12;draw()}
 });
 // Limit zoom to the data resolution, but preserve map context in all views.
 layerList.forEach((v,i)=>getCartImage08(v.asset,im=>{if(root.isConnected){loaded[i]=im;ready=true;draw()}}));draw();
}
function mapsVisible10(){document.querySelectorAll(".mark-map10:not([data-ready10])").forEach(root=>{if(root.getClientRects().length&&root.offsetWidth)setupMark10(root)})}
const renderBefore10=render;
render=function(){renderBefore10();mapsVisible10()};
document.addEventListener("toggle",e=>{if(e.target.open)mapsVisible10()},true);
document.addEventListener("click",e=>{let t=e.target.closest('[data-a="u10-open"]');if(!t||working)return;e.preventDefault();e.stopImmediatePropagation();if(S.active?.mode==="unlock"&&S.active.foundTime!==null&&S.active.foundPlace!==null)maybeUnlock05(true)},true);
const settingsBefore10=settings;
settings=function(){return settingsBefore10().replace("0.9.0","1.5.0")};
render();
document.addEventListener("click",e=>{
 const trigger=e.target.closest?.("[data-diagram12]");if(!trigger)return;
 const image=trigger.parentElement?.querySelector(".quizphoto")||document.querySelector(".quizphoto");
 if(!image)return;
 e.preventDefault();e.stopImmediatePropagation();
 let d=document.createElement("dialog");d.className="diagram-dialog12";d.setAttribute("aria-label","Suurennettu tehtäväkaavio");
 d.innerHTML='<div class="row"><strong>Kaavio · vieritä nähdäksesi koko kuvan</strong><button type="button" class="btn secondary smallbtn">Sulje</button></div><div class="diagram-scroll12"><img alt="Suurennettu kaavio"></div>';
 d.querySelector("img").src=image.src;d.querySelector("button").onclick=()=>d.close();
 d.addEventListener("close",()=>d.remove(),{once:true});document.body.appendChild(d);d.showModal();
},true);
