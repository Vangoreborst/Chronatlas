"use strict";
/* Detailed label-free regional cartography, offline. Natural Earth 1:10m.
   All positions use consistent geographic coordinates; scoring is fixed to the
   question's intended geographic extent, never to the user's zoom level. */
const MAP08={
 seasia:{asset:"assets/map11-seasia.png",bbox:[91,1,112,25],start:[94,3,111,24],bands:[20,320,900]},
 andes:{asset:"assets/map11-andes.png",bbox:[-83,-24,-63,3],start:[-82,-22,-64,2],bands:[20,300,850]},
 himalaya:{asset:"assets/map11-himalaya.png",bbox:[72,20,98,39],start:[74,22,96,38],bands:[15,240,700]},
 queensland:{asset:"assets/map11-queensland.png",bbox:[125,-32,170,-5],start:[128,-30,168,-7],bands:[30,500,1300]},
 world:{asset:"assets/map08-world.png",bbox:[-180,-90,180,90],start:[-180,-90,180,90],bands:[45,850,2400]},
 japan:{asset:"assets/map08-japan.png",bbox:[117,20,155,50],start:[122,24,148,46],bands:[18,320,850]},
 southfin:{asset:"assets/map08-southfin.png",bbox:[15,55,36,66.8],start:[18,58,32,63.9],bands:[8,95,300]},
 egypt:{asset:"assets/map08-egypt.png",bbox:[21,19,39,36],start:[24,21,36,33],bands:[12,220,650]},
 med:{asset:"assets/map08-med.png",bbox:[-13,19,44,49],start:[-8,23,39,46],bands:[25,450,1250]},
 meso:{asset:"assets/map08-meso.png",bbox:[27,20,61,44],start:[31,24,54,41],bands:[18,270,750]},
 levant:{asset:"assets/map08-levant.png",bbox:[28,21,45,38],start:[29.5,24,41,35.8],bands:[10,170,490]},
 iceland:{asset:"assets/map08-iceland.png",bbox:[-29,60.5,-10,68.5],start:[-25.5,62,-13,67],bands:[10,120,350]},
 northatl:{asset:"assets/map08-northatl.png",bbox:[-67,32,28,84],start:[-60,35,23,81],bands:[45,650,1800]},
 gal:{asset:"assets/map08-gal.png",bbox:[-96,-8,-72,9],start:[-93,-5.5,-75,4.5],bands:[15,240,700]},
 sa:{asset:"assets/map08-sa.png",bbox:[-121,-61,-30,18],start:[-110,-58,-36,13],bands:[45,600,1700]},
 pacwest:{asset:"assets/map08-pacwest.png",bbox:[109,-16,164,47],start:[112,-10,161,42],bands:[30,500,1400]},
 pacific:{asset:"assets/map08-pacific.png",bbox:[100,-45,300,51],start:[108,-39,291,46],bands:[60,950,2700]},
 greece:{asset:"assets/map08-greece.png",bbox:[17,31,32,43],start:[18.5,32.5,30,41.5],bands:[10,150,450]},
 bering:{asset:"assets/map08-bering.png",bbox:[-187,47,-147,73],start:[-185,51,-151,70],bands:[25,400,1100]},
 polar:{asset:"assets/map08-polar.png",bbox:[-70,-70,70,70],start:[-57,-57,57,57],bands:[35,450,1400],polar:true},
 moon:{asset:"assets/moon-map.jpg",bbox:[-180,-90,180,90],start:[-180,-90,180,90],bands:[15,275,850],moon:true}
};
const MAP_SOURCE08=["Natural Earth 1:10m – nykykartta (raja-, rannikko-, joki- ja järviaineisto)","https://www.naturalearthdata.com/downloads/10m-physical-vectors/"];
const M08={mapScore,mapMarkup,setupMap,visualMarkup04,reviewMap03};
const wrap08=(x,ref=0)=>ref+((x-ref+180)%360+360)%360-180;
function plane08(co,region,ref=0){
 if(region.polar){const r=90+co[0],a=co[1]*Math.PI/180;return [r*Math.sin(a),r*Math.cos(a)]}
 return [wrap08(co[1],ref),co[0]]
}
function unplane08(x,y,region){
 if(region.polar){let r=Math.min(90,Math.hypot(x,y));return [r-90,r<1e-8?0:wrap08(Math.atan2(x,y)*180/Math.PI)]}
 return [clamp(y,-90,90),wrap08(x)]
}
function inBox08(co,region,box=region.bbox){
 let ref=(box[0]+box[2])/2,[x,y]=plane08(co,region,ref);return x>=box[0]&&x<=box[2]&&y>=box[1]&&y<=box[3]
}
function regionKey08(q){
 const p=q.id?.slice(0,5),point=q.type==="map"?q.answer:q.visual04?.point;
 if(q.planet==="moon"||q.visual04?.planet==="moon")return "moon";
 if(!Array.isArray(point))return "world";
 let [lat,lon]=point,k="world";
 if(q.mapStyle==="polar"||p==="p-4bb")k="polar";
 else if(p==="p-81c")k="japan";
 else if(p==="p-39a")k="southfin";
 else if(p==="p-7f2")k=lat<33&&lon>24&&lon<36?"egypt":"med";
 else if(p==="p-6ae")k="meso";
 else if(p==="p-r73")k=lon>43?"meso":"levant";
 else if(p==="p-55d")k=lat>-6&&lat<5&&lon>-94&&lon<-76?"gal":"sa";
 else if(p==="p-s93")k=lat>62&&lat<67.5&&lon>-26&&lon<-12?"iceland":"northatl";
 else if(p==="p-9d8")k=lat>49&&lon<-145?"bering":(lat>=-14&&lat<=44&&lon>=111&&lon<=161?"pacwest":"pacific");
 else if(p==="p-z47")k="greece";
 // Unknown future destinations fall back to the world unless a specific region is assigned.
 if(q.mapRegion08&&MAP08[q.mapRegion08])k=q.mapRegion08;
 if(!inBox08(point,MAP08[k]))k="world";
 return k
}
function mapProfile08(q){return MAP08[regionKey08(q)]}
function mapBands08(q){return Array.isArray(q.mapBands08)&&q.mapBands08.length===3?q.mapBands08:mapProfile08(q).bands}
mapScore=function(d,q){
 let [near,half,far]=mapBands08(q);if(!Number.isFinite(d)||d>=far)return 0;
 if(d<=near)return 50;
 return Math.round(d<=half?50-25*(d-near)/(half-near):25*(far-d)/(far-half))
};
function fit08(box,r,aspect){
 let [w,s,e,n]=box,x=(w+e)/2,y=(s+n)/2,c=r.polar?1:Math.max(.25,Math.cos(y*Math.PI/180));
 let h=Math.max(n-s,(e-w)*c/aspect)*1.045;
 if(r.polar) h=Math.min(140,h);else h=Math.min(180,h);
 return {x,y,h}
}
function normalizeView08(v,r){
 v.h=clamp(v.h,r.polar?1.5:.65,r.polar?140:180);
 if(r.polar){
  v.y=clamp(v.y,-70+v.h/2,70-v.h/2);v.x=clamp(v.x,-70,70);
 }else{
  v.y=clamp(v.y,-90+v.h/2,90-v.h/2);
  v.x=wrap08(v.x,(r.bbox[0]+r.bbox[2])/2);
 }
 return v
}
function spans08(v,r,aspect){
 if(r.polar)return [v.h*aspect,v.h];
 const c=Math.max(.25,Math.cos(v.y*Math.PI/180));
 // At global zoom use a complete longitude span, and ensure the whole Moon is reachable.
 let sx=v.h>=179.9?360:Math.min(360,v.h*aspect/c);
 return [sx,v.h]
}
function projection08(v,r,W,H){
 let [sx,sy]=spans08(v,r,W/H),west=v.x-sx/2,east=v.x+sx/2,south=v.y-sy/2,north=v.y+sy/2;
 function xy(x,y){return [(x-west)/sx*W,(north-y)/sy*H]}
 function point(co){return xy(...plane08(co,r,v.x))}
 function inverse(x,y){return unplane08(west+x/W*sx,north-y/H*sy,r)}
 return {sx,sy,west,east,south,north,xy,point,inverse}
}
function fitAnswer08(q,s,r,aspect){
 let a=plane08(s.pin,r,(r.bbox[0]+r.bbox[2])/2),b=plane08(q.answer,r,a[0]);
 // For the full-score case, show a small neighborhood rather than a single pixel.
 let dx=Math.abs(a[0]-b[0]),dy=Math.abs(a[1]-b[1]),min=r.moon?15:r.polar?7:4;
 let padX=Math.max(min/2,dx*.18),padY=Math.max(min/2,dy*.18);
 return fit08([Math.min(a[0],b[0])-padX,Math.min(a[1],b[1])-padY,Math.max(a[0],b[0])+padX,Math.max(a[1],b[1])+padY],r,aspect)
}
function mapMarkup08(q,s){
 const r=mapProfile08(q),[near,half,far]=mapBands08(q),height=r.polar?1000:r.moon?650:850;
 return '<div class="map-tools map08-tools">'+btn("−","mapzoom:out","secondary smallbtn")+btn("+","mapzoom:in","secondary smallbtn")+btn("Alkunäkymä","mapreset","secondary smallbtn")+btn("Laajempi","map08-wide","secondary smallbtn")+'</div><canvas id="map02" width="1000" height="'+height+'" tabindex="0" aria-label="Nimetön tarkka kartta. Napauta paikkaa, zoomaa tai raahaa."></canvas><div class="map08-scale"><span id="map08-scale-bar"></span><span id="map08-scale-text">Mittakaava</span><small id="map-zoom"></small></div><div class="map08-status" id="map-status">'+(s.pin?"Paikka merkitty":"Napauta paikkaa. Raahaa tai nipistä zoomataksesi.")+'</div><div class="map08-bands"><span><strong>100 %</strong><small>≤ '+points(near)+' km</small></span><span><strong>50 %</strong><small>'+points(half)+' km</small></span><span><strong>0 %</strong><small>≥ '+points(far)+' km</small></span></div><small>'+ (r.moon?"NASA SVS – Kuun pintakartta":'Natural Earth 1:10m · Nimetön nykykartta (ei historiallisia rajoja)')+' · Pisteytys ei muutu zoomatessa.</small>';
}
mapMarkup=function(q,s){return mapMarkup08(q,s)};
function getCartImage08(path,onready){
 // Keep only a few decoded regional maps in memory, especially on mobile.
 if(!window.mapImages08)window.mapImages08=new Map();
 let pool=window.mapImages08,im=pool.get(path);
 if(!im){
  im=new Image();im.src=path;pool.set(path,im);
  while(pool.size>3){let k=pool.keys().next().value;if(k===path)break;pool.delete(k)}
 }else{pool.delete(path);pool.set(path,im)}
 if(im.complete&&im.naturalWidth)onready(im);
 else im.addEventListener("load",()=>onready(im),{once:true});
 return im
}
function mapSetup08(){
 if(!newSave())return M08.setupMap();
 let canvas=el("map02"),q=currentQ(),s=S.active.qstate;if(!canvas||!q||!s)return;
 let original=mapProfile08(q),r=original.moon?original:MAP08.world,key=original.moon?"moon":"world13",answered=!!s.feedback,showAnswer=answered&&![3,4].includes(S.active.layout),W=canvas.width,H=canvas.height,aspect=W/H,ctx=canvas.getContext("2d");
 let first=r.moon?normalizeView08(fit08(r.start,r,aspect),r):{x:0,y:0,h:180},view=showAnswer&&s.pin?normalizeView08(fitAnswer08(q,s,r,aspect),r):s.mapView08?.region===key&&Number.isFinite(s.mapView08.h)?normalizeView08({x:s.mapView08.x,y:s.mapView08.y,h:s.mapView08.h},r):{...first};
 let base=null,local=null,pr=projection08(view,r,W,H),ready=false;
 function imagePart(img,box,shift=0){
  if(!img||!img.naturalWidth)return;
  let [w,sou,e,n]=box;w+=shift;e+=shift;
  let a=Math.max(pr.west,w),b=Math.max(pr.south,sou),c=Math.min(pr.east,e),d=Math.min(pr.north,n);
  if(a>=c||b>=d)return;
  let iw=img.naturalWidth,ih=img.naturalHeight,srcX=(a-w)/(e-w)*iw,srcY=(n-d)/(n-sou)*ih,srcW=(c-a)/(e-w)*iw,srcH=(d-b)/(n-sou)*ih;
  let [dx,dy]=pr.xy(a,d),[ex,ey]=pr.xy(c,b);
  ctx.drawImage(img,srcX,srcY,srcW,srcH,dx,dy,ex-dx,ey-dy)
 }
 function paint(img,reg){
  if(!img)return;
  if(reg.polar)imagePart(img,reg.bbox);
  else{
   let ref=(reg.bbox[0]+reg.bbox[2])/2,offset=Math.round((view.x-ref)/360)*360;
   for(let delta of [-360,0,360])imagePart(img,reg.bbox,offset+delta)
  }
 }
 function marker(co,color,label){
  let [x,y]=pr.point(co);if(x<-30||x>W+30||y<-30||y>H+30)return;
  const scale=W/(canvas.getBoundingClientRect().width||W),z=Math.max(1,first.h/view.h),rad=Math.max(1.7,6.0/Math.sqrt(z))*scale;
  ctx.beginPath();ctx.arc(x,y,rad,0,Math.PI*2);ctx.strokeStyle="#fff";ctx.lineWidth=Math.max(1.1,2.4/Math.sqrt(z))*scale;ctx.stroke();
  ctx.strokeStyle=color;ctx.lineWidth=Math.max(.8,1.5/Math.sqrt(z))*scale;ctx.stroke();
 }
 function draw(){
  normalizeView08(view,r);pr=projection08(view,r,W,H);
  ctx.fillStyle=r.moon?"#293440":"#9ec7d8";ctx.fillRect(0,0,W,H);
  if(base)paint(base,r.moon||r.polar?r:MAP08.world);
  if(local&&r!==MAP08.world&&!r.moon&&!r.polar)paint(local,r);
  if(r===MAP08.world&&typeof paintWorld13==="function")paintWorld13(ctx,pr,view,W,H,redraw13);
  if(!ready){ctx.fillStyle="#183345";ctx.font="bold 27px system-ui";ctx.textAlign="center";ctx.fillText("Kartta latautuu…",W/2,H/2);ctx.textAlign="left"}
  if(showAnswer&&s.pin){let a=pr.point(s.pin),b=pr.point(q.answer);ctx.strokeStyle="#cb7020";ctx.lineWidth=4;ctx.setLineDash([12,8]);ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();ctx.setLineDash([])}
  if(s.pin)marker(s.pin,"#ec9851");
  if(showAnswer)marker(q.answer,"#14d59b");
  let status=el("map-status");if(status)status.textContent=showAnswer?"Oranssi: vastauksesi · vihreä: oikea. Etäisyys "+points(s.feedback.distance??geoDistance(s.pin,q.answer,q))+" km.":!ready?"Tarkka kartta latautuu…":s.pin?"Merkintä asetettu. Voit vielä siirtää sitä.":"Napauta paikkaa · raahaa karttaa · nipistä zoomataksesi.";
  let km=pr.sx*Math.PI/180*bodyRadius(q)*(r.polar?1:Math.max(.05,Math.cos(view.y*Math.PI/180))),raw=km*.23;
  let pow=Math.pow(10,Math.floor(Math.log10(Math.max(.01,raw)))),nice=[1,2,5,10].map(v=>v*pow).filter(v=>v<=raw).at(-1)||pow;
  if(el("map08-scale-bar"))el("map08-scale-bar").style.width=Math.max(2,Math.min(36,nice/km*100))+"%";
  if(el("map08-scale-text"))el("map08-scale-text").textContent="≈ "+(nice<1?Math.round(nice*1000)+" m":points(nice)+" km");
  if(el("map-zoom"))el("map-zoom").textContent=(first.h/view.h).toFixed(1)+"×";
 }
 function persist(){s.mapView08={region:key,x:view.x,y:view.y,h:view.h};save()}
 function actual(e){let rect=canvas.getBoundingClientRect();return [(e.clientX-rect.left)*W/rect.width,(e.clientY-rect.top)*H/rect.height]}
 function zoom(f,x=W/2,y=H/2){
  let beforeX=pr.west+x/W*pr.sx,beforeY=pr.north-y/H*pr.sy;
  view.h=clamp(view.h/f,r.polar?1.5:.65,r.polar?140:180);
  let [sx,sy]=spans08(view,r,aspect);
  view.x=beforeX-(x/W-.5)*sx;view.y=beforeY+(y/H-.5)*sy;
  draw();persist()
 }
 let fingers=new Map(),moving=false,start=null,lastDist=0;
 canvas.addEventListener("pointerdown",e=>{
  if(!ready)return;
  try{canvas.setPointerCapture(e.pointerId)}catch(_){}
  let a=actual(e);fingers.set(e.pointerId,a);
  if(fingers.size===1){start=a;moving=false}else{let [a,b]=fingers.values();moving=true;lastDist=Math.hypot(a[0]-b[0],a[1]-b[1])}
 });
 canvas.addEventListener("pointermove",e=>{
  if(!fingers.has(e.pointerId))return;let last=fingers.get(e.pointerId),pos=actual(e);fingers.set(e.pointerId,pos);
  if(fingers.size===2){let [a,b]=fingers.values(),d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(lastDist>0&&d>0)zoom(d/lastDist,(a[0]+b[0])/2,(a[1]+b[1])/2);lastDist=d;moving=true}
  else if(fingers.size===1){if(start&&Math.hypot(pos[0]-start[0],pos[1]-start[1])>11)moving=true;if(moving){view.x-=(pos[0]-last[0])*pr.sx/W;view.y+=(pos[1]-last[1])*pr.sy/H;draw()}}
 });
 function end(e){
  if(!fingers.has(e.pointerId))return;
  if(fingers.size===1&&!moving&&!answered&&e.type!=="pointercancel"){let p=actual(e);s.pin=pr.inverse(...p);draw()}
  fingers.delete(e.pointerId);if(!fingers.size){persist();moving=false;start=null}lastDist=0
 }
 canvas.addEventListener("pointerup",end);canvas.addEventListener("pointercancel",end);
 canvas.addEventListener("wheel",e=>{e.preventDefault();zoom(e.deltaY<0?1.25:.8,...actual(e))},{passive:false});
 canvas.addEventListener("keydown",e=>{
  if(answered||!ready||!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter"].includes(e.key))return;e.preventDefault();let [x,y]=s.pin?pr.point(s.pin):[W/2,H/2],step=Math.min(W,H)*.025;
  if(e.key==="ArrowUp")y-=step;if(e.key==="ArrowDown")y+=step;if(e.key==="ArrowLeft")x-=step;if(e.key==="ArrowRight")x+=step;
  s.pin=pr.inverse(clamp(x,0,W),clamp(y,0,H));draw();persist()
 });
 mapController={zoom:f=>zoom(f),reset:()=>{view={...first};draw();persist()},wide08:()=>{view=normalizeView08({...view,h:Math.min(r.polar?140:180,Math.max(view.h*1.65,first.h*1.6))},r);draw();persist()}};
 function stillHere(){return el("map02")===canvas}
 function redraw13(){if(stillHere())draw()}
 draw();
 if(r.moon||r.polar)getCartImage08(r.asset,i=>{if(stillHere()){base=i;ready=true;draw()}});
 else{
  // Regional raster shown in preference to the world at useful local scales.
  getCartImage08(MAP08.world.asset,i=>{if(stillHere()){base=i;ready=true;draw()}});
  if(r!==MAP08.world)getCartImage08(r.asset,i=>{if(stillHere()){local=i;ready=true;draw()}})
 }
}
setupMap=function(){return mapSetup08()};
document.addEventListener("click",e=>{
 let t=e.target.closest("[data-a]");if(t?.dataset.a==="map08-wide"&&!working){e.preventDefault();e.stopImmediatePropagation();mapController?.wide08?.()}
},true);
function staticMap08(q,points,review=false){
 let r=mapProfile08(q),ref=(r.bbox[0]+r.bbox[2])/2;
 if(!points.every(pt=>inBox08(pt,r))){
  if(r.polar||r.moon)r=r;
  else if(points.every(pt=>inBox08(pt,MAP08.pacific)))r=MAP08.pacific;
  else r=MAP08.world;
  ref=(r.bbox[0]+r.bbox[2])/2;
 }
 let b=r.bbox,[w,s,e,n]=b,ratio=r.polar?1:r.moon?2:clamp((e-w)*Math.max(.25,Math.cos((s+n)/2*Math.PI/180))/(n-s),.95,1.9);
 let dots=points.map((co,i)=>{let [x,y]=plane08(co,r,ref);let a=clamp((x-w)/(e-w)*100,0,100),b=clamp((n-y)/(n-s)*100,0,100);
  return '<span class="'+(review?(i===0?"map08-guess":"map08-right"):"visual-pin04")+'" style="left:'+a+'%;top:'+b+'%"></span>'
 }).join("");
 return '<div class="static-map08" role="img" aria-label="'+(review?"Oranssi oma merkintä, vihreä oikea sijainti":"Nimetön aluekartta, kohde merkitty ympyrällä")+'" style="aspect-ratio:'+ratio+'"><img alt="" loading="lazy" decoding="async" src="'+r.asset+'">'+dots+'</div><small>'+(review?"🟠 Vastauksesi · 🟢 oikea sijainti · ":"")+(r.moon?"NASA SVS – Kuu":"Natural Earth 1:10m – nimetön nykykartta")+'</small>';
}
visualMarkup04=function(q){
 if(!q.visual04||q.visual04.kind!=="map")return M08.visualMarkup04(q);
 return staticMap08(q,[q.visual04.point])
};
reviewMap03=function(q,v){
 return Array.isArray(v.response)?staticMap08(q,[v.response,q.answer],true):M08.reviewMap03(q,v)
};
for(const p of PACKS)for(const q of p.questions)if((q.type==="map"||q.visual04?.kind==="map")&&q.planet!=="moon"&&q.visual04?.planet!=="moon")q.source=MAP_SOURCE08;
