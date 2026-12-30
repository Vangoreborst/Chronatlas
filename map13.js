"use strict";
/* Worldwide Natural Earth 1:10m coast, lakes, rivers and boundaries.
   Tile data is independent of every question and never selected by its answer. */
const bands13=new Map();
function readBand13(buffer,ix){
 const d=new DataView(buffer);let pos=4;
 if(d.getUint32(0,false)!==0x43413133)throw Error("Kartta-aineisto ei täsmää");
 const u16=()=>{let x=d.getUint16(pos,true);pos+=2;return x};
 const u32=()=>{let x=d.getUint32(pos,true);pos+=4;return x};
 const tiles=[];
 for(let iy=0;iy<12;iy++){
  const w=-180+ix*15,s=-90+iy*15,paths=[];
  for(let kind=0;kind<4;kind++){
   const path=new Path2D(),n=u32();
   for(let j=0;j<n;j++){const rings=u16();for(let k=0;k<rings;k++){
    const count=u32();
    for(let i=0;i<count;i++){const x=w+u16()/1000,y=s+u16()/1000; if(i===0)path.moveTo(x,y);else path.lineTo(x,y)}
    if(kind<2)path.closePath()
   }}
   paths.push(path)
  }
  tiles.push(paths)
 }
 if(pos!==buffer.byteLength)throw Error("Kartta-aineiston pituus ei täsmää");
 return tiles
}
function band13(ix,redraw){
 let b=bands13.get(ix);
 if(b){if(b.state==="loading")b.callbacks.add(redraw);return b.tiles}
 b={state:"loading",callbacks:new Set([redraw]),tiles:null};bands13.set(ix,b);
 const URL="assets/world13-"+String(ix).padStart(2,"0")+".bin";
 fetch(URL).then(r=>{if(!r.ok)throw Error("Kartta ei latautunut");return r.arrayBuffer()})
 .then(async buf=>{
  if(new Uint8Array(buf)[0]===0x1f){if(!window.DecompressionStream)throw Error("Karttapakkausta ei tueta");buf=await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}
  b.tiles=readBand13(buf,ix);b.state="ready"
 }).catch(err=>{b.state="failed";console.warn("Maailmankartan tarkka taso:",err)})
 .finally(()=>{const callbacks=[...b.callbacks];b.callbacks.clear();for(const cb of callbacks)cb()});
 return null
}
function paintWorld13(ctx,pr,view,W,H,redraw){
 if(view.h>45){
  // Generalized border geometry at broad scales: no answer-dependent data.
  if(typeof BORDERS14!=="undefined"){
   ctx.save();ctx.strokeStyle="#82735b";ctx.lineWidth=2.2;ctx.lineJoin="round";ctx.lineCap="round";
   ctx.beginPath();
   for(let line of BORDERS14)for(let shift of [-360,0,360]){
    for(let i=0;i<line.length;i+=2){
     const [x,y]=pr.xy(line[i]+shift,line[i+1]);
     if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    }
   }
   ctx.stroke();ctx.restore()
  }
  return
 }
 const left=Math.floor((pr.west+180)/15),right=Math.floor((pr.east+180)/15);
 const bottom=Math.max(0,Math.floor((pr.south+90)/15)),top=Math.min(11,Math.floor((pr.north+90)/15));
 for(let tx=left;tx<=right;tx++){
  const ix=(tx%24+24)%24,shift=(tx-ix)*15,tiles=band13(ix,redraw);if(!tiles)continue;
  for(let iy=bottom;iy<=top;iy++){
   const w=-180+ix*15,s=-90+iy*15,paths=tiles[iy];
   ctx.save();ctx.setTransform(W/pr.sx,0,0,-H/pr.sy,(shift-pr.west)*W/pr.sx,pr.north*H/pr.sy);
   ctx.beginPath();ctx.rect(w,s,15,15);ctx.clip();
   ctx.fillStyle="#9ec7d8";ctx.fillRect(w,s,15,15);
   ctx.fillStyle="#f2ecd8";ctx.fill(paths[0],"evenodd");
   ctx.fillStyle="#9ec7d8";ctx.fill(paths[1],"evenodd");
   ctx.lineJoin="round";ctx.lineCap="round";
   const unit=Math.max(pr.sx/W,pr.sy/H);
   ctx.lineWidth=unit*.75;ctx.strokeStyle="#8bb4c4";ctx.stroke(paths[2]);
   ctx.lineWidth=unit*1.65;ctx.strokeStyle="#82735b";ctx.stroke(paths[3]);
   ctx.restore()
  }
 }
}
/* Full-world starting view, continuous zoom even at the initial scale. */
const spansBefore13=spans08;
spans08=function(v,r,aspect){
 if(r===MAP08.world){
  const c=Math.max(.25,Math.cos(v.y*Math.PI/180)),local=v.h*aspect/c;
  const blend=clamp((v.h-30)/90,0,1);
  return [Math.min(360,Math.max(local,v.h*2*blend)),v.h]
 }
 return spansBefore13(v,r,aspect)
};
