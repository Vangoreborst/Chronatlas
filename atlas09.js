"use strict";
/* Atlas 0.9: independent Earth, space, and time views. */
const ATLAS_CATEGORIES09={
 history:["Historia ja sivilisaatiot","#f3ab72"],
 nature:["Maantiede ja luonto","#75dba0"],
 ocean:["Valtameret","#56bdff"],
 geology:["Vuoristot ja geologia","#d4ad7d"],
 science:["Tiede ja keksinnöt","#f4db76"],
 space:["Avaruus","#c49afb"],
 secret:["Salaiset kohteet","#f58d9a"]
};
const ATLAS_BODIES09={
 mercury:{name:"Merkurius",artIndex12:0,credit:"Chronatlas – kuvitus",map:false},
 venus:{name:"Venus",artIndex12:1,credit:"Chronatlas – kuvitus",map:false},
 jupiter:{name:"Jupiter",artIndex12:2,credit:"Chronatlas – kuvitus",map:false},
 uranus:{name:"Uranus",artIndex12:3,credit:"Chronatlas – kuvitus",map:false},
 neptune:{name:"Neptunus",artIndex11:4,credit:"Chronatlas – kuvitus",map:false},
 moon:{name:"Kuu",img:"assets/moon-map.jpg",credit:"NASA SVS",map:true},
 mars:{name:"Mars",img:"assets/photo06-marsglobal.jpg",credit:"Kevin M. Gill · CC BY 2.0",map:false},
 saturn:{name:"Saturnus",img:"assets/saturn05.jpg",credit:"NASA",map:false}
};
let atlasTab09="earth",atlasFilter09="all",atlasBody09=null;
window.atlasZoom09=1;
function planet09(p){return p.lunarCoords?"moon":p.planet&&p.planet!=="earth"?p.planet:"earth"}
function category09(p){return p.bonus07?"secret":planet09(p)!=="earth"?"space":p.atlasCategory09||"history"}
window.atlasColor09=p=>(ATLAS_CATEGORIES09[category09(p)]||ATLAS_CATEGORIES09.history)[1];
window.atlasMarkerVisible09=p=>atlasTab09==="earth"?planet09(p)==="earth"&&(atlasFilter09==="all"||category09(p)===atlasFilter09):atlasTab09==="space"&&planet09(p)===atlasBody09;
const placeRow09=p=>'<button class="atlas-place place09" data-a="atlas-point:'+p.id+'"><span class="atlas-dot09" style="--marker09:'+window.atlasColor09(p)+'"></span><span class="atlas-place-text09"><strong>'+esc(p.title)+'</strong><small>'+esc(p.subtitle)+'</small></span><span class="atlas-medal09">'+(record(p.id)?.history?.length?medalTag07(latest07(p)):"Tutkimatta")+'</span></button>';
function globe09(){
 return '<canvas id="globe" width="480" height="480" aria-label="Pyöritettävä pallokartta"></canvas><div class="atlas-zoom09"><div class="row">'+btn("−","atlas09-zoom:-1","secondary smallbtn",window.atlasZoom09<=1,'aria-label="Pienennä karttaa"')+'<strong>'+window.atlasZoom09.toLocaleString("fi-FI",{maximumFractionDigits:2})+'×</strong>'+btn("+","atlas09-zoom:1","secondary smallbtn",window.atlasZoom09>=3.4,'aria-label="Suurenna karttaa"')+'</div>'+btn("Palauta näkymä","atlas09-reset","secondary smallbtn")+'</div><div class="row globe-controls">'+btn("←","globerot:left","secondary smallbtn")+btn("↑","globerot:up","secondary smallbtn")+btn("↓","globerot:down","secondary smallbtn")+btn("→","globerot:right","secondary smallbtn")+'</div><small>Raahaa karttaa pyörittääksesi sitä. Valitse alta löydetty paikka tai napauta merkintää.</small>';
}
function medals09(list){
 const cleared=list.filter(p=>record(p.id)?.history?.length);
 return '<section class="panel section stack"><div class="row"><h2>Tutkimusmitalit</h2>'+badge(cleared.length+" tutkittu")+'</div>'+(cleared.map(p=>'<div class="row"><span>'+esc(p.title)+'</span>'+medalTag07(latest07(p))+'</div>').join("")||'<p class="emptymsg">Ei valmistuneita matkoja.</p>')+btn("Artefaktikokoelma","nav:collection07","secondary full")+'</section>';
}
atlas=function(){
 let list=visited(),earth=list.filter(p=>planet09(p)==="earth"),space=list.filter(p=>planet09(p)!=="earth");
 const tab=(v,title,count)=>'<button type="button" class="atlastab09 '+(v===atlasTab09?"active09":"")+'" data-a="atlas09-tab:'+v+'" aria-pressed="'+(v===atlasTab09)+'"><strong>'+title+'</strong><small>'+count+' löydettyä</small></button>';
 let h='<div class="row"><div><div class="eyebrow">Matkahistoria</div><h1>Atlas</h1></div>'+badge(list.length+" löydettyä","good")+'</div><div class="atlas-tabs09">'+tab("earth","Maapallo",earth.length)+tab("space","Avaruus",space.length)+tab("timeline","Aikajana",list.length)+'</div>';
 if(atlasTab09==="earth"){
  globePlanet="earth";
  let filtered=earth.filter(p=>atlasFilter09==="all"||category09(p)===atlasFilter09);
  let filters=[["all","Kaikki",null],...Object.entries(ATLAS_CATEGORIES09).filter(([id])=>id!=="space"&&(id!=="secret"||earth.some(p=>category09(p)==="secret"))).map(([id,[label,color]])=>[id,label,color])];
  h+='<section class="panel section stack"><div class="row"><h2>Maapallo</h2>'+badge(filtered.length+" kohdetta")+'</div>'+globe09()+'<small>Nykykartta · Natural Earth 1:10m. Täytetyt merkit ovat löydettyjä kohteita, vaalea kehys kertoo valmistuneesta matkasta.</small><h3>Tutkimusalueet</h3><div class="atlas-filters09">'+filters.map(([id,label,color])=>'<button type="button" data-a="atlas09-filter:'+id+'" class="atlas-filter09 '+(atlasFilter09===id?"active09":"")+'" aria-pressed="'+(atlasFilter09===id)+'">'+(color?'<span class="atlas-dot09" style="--marker09:'+color+'"></span>':"")+esc(label)+'<small>'+(id==="all"?earth.length:earth.filter(p=>category09(p)===id).length)+'</small></button>').join("")+'</div><div class="mission-list">'+(filtered.map(placeRow09).join("")||'<p class="emptymsg">Ei löydettyjä kohteita tällä tutkimusalueella.</p>')+'</div></section>'+medals09(earth);
 } else if(atlasTab09==="space"){
  const bodies=[...new Set(space.map(planet09))];
  if(!bodies.includes(atlasBody09))atlasBody09=bodies[0]||null;
  if(!bodies.length)h+='<section class="panel section stack space09"><h2>Avaruusarkisto</h2><p>Ei vielä löydettyjä avaruuskohteita. Kehitä aikakonetta ja tutki uusia signaaleja.</p>'+btn("Aikakoneen moduulit","nav:machine","secondary full")+'</section>';
  else{
   let info=ATLAS_BODIES09[atlasBody09]||{name:atlasBody09,map:false},dest=space.filter(p=>planet09(p)===atlasBody09);
   h+='<section class="panel section stack space09"><h2>Avaruusarkisto</h2><div class="space-bodies09">'+bodies.map(id=>{let b=ATLAS_BODIES09[id]||{name:id};return '<button class="space-body09 '+(id===atlasBody09?"active09":"")+'" data-a="atlas09-body:'+esc(id)+'" aria-pressed="'+(id===atlasBody09)+'">'+(b.img?'<img src="'+esc(b.img)+'" alt="">':"✦")+'<strong>'+esc(b.name)+'</strong><small>'+space.filter(p=>planet09(p)===id).length+' kohdetta</small></button>'}).join("")+'</div><h3>'+esc(info.name)+'</h3>';
   if(info.map){globePlanet="moon";h+=globe09()+'<small>Kuun pintakartta · NASA SVS.</small>'}
   else if(Number.isInteger(info.artIndex12))h+=art12(info)+"<small>Chronatlas – planeetan kuvitus, ei navigoitava pintakartta.</small>";
   else if(Number.isInteger(info.artIndex11))h+='<div class="neptune11" role="img" aria-label="Planeetan kuvitus"></div><small>Chronatlas – kuvitus, ei navigoitava pintakartta.</small>';
   else if(info.img)h+='<div class="planet-hero09"><img src="'+esc(info.img)+'" alt="'+esc(info.name)+'"></div><small>'+esc(info.credit)+' · tutkimuskuva, ei navigoitava pintakartta.</small>';
   h+='<div class="mission-list">'+dest.map(p=>'<div class="space-mission09">'+placeRow09(p)+btn("Avaa tutkimus","dest:"+p.id,"secondary smallbtn",!!S.active&&S.active.id!==p.id)+'</div>').join("")+'</div></section>'+medals09(space);
  }
 }else{
  h+='<section class="section panel stack"><div class="row"><h2>Aikajana</h2><div class="seg">'+btn("Kaikki","timeline:all",timelineMode==="all"?"smallbtn":"secondary smallbtn")+btn("1800–","timeline:modern",timelineMode==="modern"?"smallbtn":"secondary smallbtn")+'</div></div><small>● Yksittäinen ajankohta · ▬ pidempi tutkimusjakso. Vieritä sivulle. Värit kertovat tutkimusalueen.</small>'+timeline()+'</section>'+medals09(list);
 }
 return h
};
pointAtlas=function(id){
 let p=byId(id);if(!p||!record(id)?.unlocked)return;
 let body=planet09(p),coords=body==="moon"?p.lunarCoords:p.coords;
 if(body==="earth"){atlasTab09="earth";atlasFilter09="all";globePlanet="earth"}else{atlasTab09="space";atlasBody09=body;globePlanet=body==="moon"?"moon":"earth"}
 if(coords){globeLat=clamp(coords[0],-89,89);globeLon=coords[1];window.atlasZoom09=1.65}
 render();window.scrollTo(0,0)
};
function historyModal09(){
 let q=currentQ();if(!q?.historical09)return;
 const existing=el("historyModal09");if(existing)return;
 let wrap=document.createElement("div");wrap.id="historyModal09";wrap.className="history-modal09";wrap.setAttribute("role","dialog");wrap.setAttribute("aria-modal","true");wrap.setAttribute("aria-label","Historiallisen kartan suurennos");
 wrap.innerHTML='<div class="history-dialog09"><div class="history-tools09"><strong>Historiallinen kartta</strong><div class="row">'+btn("−","history09-size:-1","secondary smallbtn")+btn("+","history09-size:1","secondary smallbtn")+btn("Sulje","history09-close","secondary smallbtn")+'</div></div><div class="history-scroll09"><img id="historyImg09" src="'+esc(q.image)+'" alt="Historiallinen kartta suurennettuna"></div><small>Suurenna ja vieritä karttaa. Alkuperäiset merkinnät on säilytetty.</small></div>';
 document.body.appendChild(wrap);wrap.querySelector('[data-a="history09-close"]')?.focus();window.historyZoom09=1;
}
document.addEventListener("click",e=>{
 let t=e.target.closest("[data-a]"),a=t?.dataset.a;
 if(!a||t.disabled||(!a.startsWith("atlas09-")&&!a.startsWith("history09-")))return;
 if(working)return;e.preventDefault();e.stopImmediatePropagation();
 let [act,val]=a.split(":");
 if(act==="atlas09-tab"){atlasTab09=val;window.atlasZoom09=1;globeLat=20;globeLon=10}
 else if(act==="atlas09-filter"){atlasFilter09=val}
 else if(act==="atlas09-body"){atlasBody09=val;window.atlasZoom09=1;globeLat=20;globeLon=10}
 else if(act==="atlas09-zoom"){window.atlasZoom09=clamp(Math.round((window.atlasZoom09+(+val)*.6)*100)/100,1,3.4)}
 else if(act==="atlas09-reset"){window.atlasZoom09=1;globeLat=20;globeLon=10}
 else if(act==="history09-zoom"){historyModal09();return}
 else if(act==="history09-close"){el("historyModal09")?.remove();return}
 else if(act==="history09-size"){let im=el("historyImg09");if(im){window.historyZoom09=clamp((window.historyZoom09||1)+(+val)*.5,1,3);im.style.width=(100*window.historyZoom09)+"%"}return}
 render()
},true);
document.addEventListener("keydown",e=>{if(e.key==="Escape")el("historyModal09")?.remove()});
const LAST09={settings};
settings=function(){return LAST09.settings().replace("0.8.0","0.9.0")};
render();
