"use strict";
const LAST08={settings};
settings=function(){
 let h=LAST08.settings().replace("0.7.0","0.8.0").replace("Nykyiset karttarajat ja siluetit: Natural Earth 1:50m.","Tarkat nimettömät aluekartat: Natural Earth 1:10m. Maasiluetit: Natural Earth 1:50m.");
 const current=motionMode08(),system=reduced08();
 const extra='<section class="panel section stack"><h2>Animaatiot</h2><p>Asetus “Aikahyppy- ja käyttöliittymäanimaatiot” yllä kytkee animaatiot päälle tai pois.</p><label for="animation-mode08">Toistotapa</label><select id="animation-mode08">'+[["auto","Automaattinen (järjestelmäasetus)"],["light","Kevyt – pysäytyskuvat ja tekstit"],["full","Täysi – myös silloin, kun järjestelmä vähentää liikettä"]].map(([v,n])=>'<option value="'+v+'" '+(current===v?"selected":"")+'>'+n+'</option>').join("")+'</select><small>Järjestelmän vähennetty liike: '+(system?"päällä":"pois")+'. Automaattinen tila näyttää tarinan myös vähennetyllä liikkeellä. Etene kohtauksissa Seuraava-painikkeella omaan tahtiin.</small><h3>Esikatselu</h3><div class="stack">'+btn("Katso intro","preview08:intro","secondary full")+btn("Testaa aikahyppy","preview08:jump","secondary full")+btn("Testaa loppuanimaatio","preview08:result","secondary full")+'</div><small>Esikatselu ei muuta pelitilannetta tai pisteitä.</small></section>';
 return h.replace("</section>","</section>"+extra)
};
document.addEventListener("change",e=>{if(e.target.id==="animation-mode08"){S.settings.motionMode08=e.target.value;save();render()}});
document.addEventListener("click",e=>{
 let t=e.target.closest("[data-a]"),a=t?.dataset.a;
 if(!a?.startsWith("preview08:")||working||t.disabled)return;
 e.preventDefault();e.stopImmediatePropagation();
 let kind=a.split(":")[1];if(["intro","jump","result"].includes(kind))cinema08(kind,()=>{},835,null,true)
},true);
render();
