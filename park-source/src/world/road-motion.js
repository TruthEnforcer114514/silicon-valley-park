const shoeCels20=__json("art/hero/kick.json")
function coneCel20(f){
 const shot=shoeCels20[f]
 return typeof shot==='string'?shot:shot.front.replace('@@',shot.shins[2])
}
function stepCone20(dt,commit){
 const d=shoe20
 if(d.at<0){
  const x=R.cap((d.x-actorX)/(dt*V),-1,1),y=R.cap((d.y-actorY)/(dt*J),-1,1)
  if(commit&&Math.abs(d.x-actorX)<.1&&Math.abs(d.y-actorY)<.1)d.at=clock+1
  else return [x,y]
 }
 if(clock-d.at>=9){shoe20=null;return null}
 dir=d.face
 return [0,0]
}
let canKick05=null
const shoeParts05=__json("art/hero/shoes.json")
function drawKick05(parts,beat,reach) {
  const [upper,back,shoe]=parts
  const f=Math.min(9,beat)
  const [lean,lift,x,y,angle,mx,my]=[
    [0,0,42,-10,0,36,-31],[3,4,25,-14,18,38,-28],[5,5,7,-24,33,33,-33],
    [-1,-1,35,-28,-5,49,-42],[-6,-2,reach,-17,-8,49,-35],
    [-8,-3,reach+8,-40,-24,48,-54],[-8,-3,reach+10,-45,-28,48,-56],
    [-5,-2,reach+4,-34,-17,44,-47],[-2,0,43,-17,-6,38,-33],[1,1,39,-11,2,35,-31]
  ][f]
  const group=(v,s)=>'<g transform="'+v+'">'+s+'</g>'
  const leg='M18 -52Q'+mx+' '+my+' '+x+' '+(y-3)
  const shape=(w,c)=>'<path fill="none" stroke="'+c+'" stroke-linecap="round" stroke-width="'+w+'" d="'+leg+'"/>'
  return '<g data-kick05="'+f+'">'+back+shape(23,'#0c091e')+shape(16,'#fffdf4')+
    group('translate('+x+' '+y+') rotate('+angle+')',shoe)+
    group('translate(0 '+lift+') rotate('+lean+' 0 -42)',upper)+'</g>'
}
function sub05(x){return Math.round(x*1000)/1000}
function shift05(id,x,y=0){
 const n=by(id),tr='translate('+sub05(x)+' '+sub05(y)+') scale(1)'
 if(n.getAttribute('transform')!==tr)n.setAttribute('transform',tr)
}
function slideLayers05(c){paint16.slide05(c)}
function track05(c){
 shift05('far',-c*.14);shift05('mid',-c*.81);shift05('near',-c);shift05('world',-c)
 slideLayers05(c)
 const delta=c-9310
 if(delta>=-3440&&delta<=2600){
  shift05('ridge14',R.cap(delta*.28,-165,165));shift05('front14',-delta*1.14)
 }
}
let step23=null,stepDelay23=0
 function stepIn23(){
   if(step23||stepDelay23>1e-5||shoe20||held||freeAuto||freeCup>=0||document.hidden||mode!=='walk'||playhead<first||playhead>=finalCue||canKick05&&clock-canKick05.at<10)return
   const u=+(keys.has('KeyD')||keys.has('ArrowRight'))-(keys.has('KeyA')||keys.has('ArrowLeft'))
   const v=+(keys.has('KeyS')||keys.has('ArrowDown'))-(keys.has('KeyW')||keys.has('ArrowUp'))
   const h=!u&&!v?-dir:u,n=Math.hypot(h,v)
   step23={t:0,u:h/n,v:v/n,cel:h*dir<0?1:0}
   stepDelay23=300;jab16=null;walkTime=0
   clearStride16()
   poseKey='';drawStreet18(-1,-1,clock);matchBody16(actorX,actorY)
   window.parkFight.foley23?.('skid',(actorX-cam)/1280)
 }
 function clearStep23(){step23=null;stepDelay23=0}
const input16={code:'',tap:'',when:-1e5,elapsed:-1e5,run:false}
function clearStride16(){
 input16.code=input16.tap='';input16.run=false;input16.when=-1e5
}
const foot16=(x,y)=>{
 const zoom=1.095,lane=R.cap(R.at(x,.55)-346*zoom,146,205)
 const py=R.cap((y-lane)/zoom,272,413)
 return {zoom,lane,py,size:zoom*(.46+(py-366)*.00045)}
}
function matchBody16(x,y){
 const n=by('groundPose16')
 if(n){
  const t='scale('+foot16(x,y).size+')'
  if(n.getAttribute('transform')!==t)n.setAttribute('transform',t)
 }
}
let move25=null
let jab16=null
function releaseChain18(){
 if(move25?.melee29){move25.follow=null;move25.link=false}
 if(step23){step23.extra29=null;step23.jab=false}
 if(jab16)jab16.extra29=null
 if(jab16){jab16.down=false;jab16.next=false}
}
function place05(x,y,c){
 track05(c)
 shift05('hero',x,y);matchBody16(x,y)
 const shadow=by('floorSun05')
 if(shadow&&shadow._matrix){
  const tr=shadow._matrix+sub05(x)+' '+sub05(y)+')'
  if(shadow.getAttribute('transform')!==tr)shadow.setAttribute('transform',tr)
 }
}
function land21(d,dt){
 const f=window.parkFight,clamp=t=>Math.min(1,Math.max(0,t)),ease=t=>1-(1-clamp(t))**2
 const was=d.ms,t=d.ms+=Math.min(dt,110)
 // 首次弹过售票站，沿原路滑到后巷。再被拍回仍停在售票站。
 const air=d.guide?2120:920,glide=474,span=air+glide+148
 if(d.guide&&t>=span){
   const beat=t-span
   if(was<span){
     d.node.remove();by('hero').style.visibility='';by('floorSun05').style.visibility=''
     poseKey=''
   }
   // 听见笑声，回头停半拍，再顺着视线带出铁桶和罐子。
   dir=beat<350?1:-1
   look=d.startLook+(465-d.startLook)*R.smooth(clamp((beat-850)/820))
   d.rollTin=beat>=1060
   if(was<span+1700&&beat>=1700)f.foley23('tin',.32,.58,1.08)
   if(was<span+1900&&beat>=1900)f.foley23('clink',.18,.41,.95)
   const frame=Math.floor(t*.024)
   clock+=frame-d.frame;d.frame=frame
   if(beat>=2600){
     resetPass21();timer=0;keys.clear();clearStep23();clearStride16()
   }
   takeHero(d.x,d.y,-1,-1,true,clock);bar()
   return
 }
 const u=clamp(t/920),r=clamp((t-air)/glide),s=u*(1.25-.25*u)
 const v=d.guide?clamp((t-920)/(air-920)):0,bounce=4*v*(1-v)
 if(d.guide&&was<920&&t>=920)f.foley23('floor',.46,.72,.86)
 const h=4*u*(1-u)+.78*bounce,roll=-14*h+5*u
 const ground=d.wy+(d.y-d.wy)*s
 const firstStop=d.guide?26350:d.x
 const x=d.wx+(firstStop+179-d.wx)*s+(d.x-firstStop)*v*(.6+v*(1.3-.9*v))-179*ease(r)
 const y=ground-135*h
 const tx=(x-d.wx)/d.zoom,ty=(y-d.wy)/d.zoom
 cam=d.from+(d.to-d.from)*(d.guide?(x-d.wx)/(d.x-d.wx):.61*s+.39*R.smooth(t/(air+glide)))
 actorX=x;actorY=ground
 const move=(n,dx,dy,deg=0)=>n.setAttribute('transform','translate('+sub05(dx)+' '+sub05(dy)+') rotate('+deg+' 242 317)')
 if(d.flash&&t>=90){d.flash.remove();d.flash=null}
 if(t<air)move(d.cage,tx,ty,roll)
 else{
   if(was<air){
     d.p.append(d.ride)
     f.foley23('floor',.57,.9,.83);f.foley23('tin',.6,.62,.74)
   }
   if(was<air+113&&t>=air+113)f.foley23('skid',.48,.81,.93)
   if(was<air+413&&t>=air+413)f.foley23('clink',.13,.38,.84)
   // 鲸鲸落地刹住，空笼继续向左弹出画面。没有淡出或传送。
   const j=clamp((t-air)/579)
   move(d.cage,tx-975*j,ty-108*4*j*(1-j)+60*j,5-62*j)
   move(d.ride,tx,ty,5*(1-ease(r*3)))
 }
 move(d.shadow,tx,(ground-d.wy)/d.zoom)
 if(t<=353){
   const b=259+t+90,seq=[83,215,259,416,491,549,613,680],n=seq.findIndex(v=>b<v)
   if(n!==d.cel&&n>=0){
     d.cel=n
     d.stand.lastElementChild.innerHTML=window.bookStage05(36,'chain',16+n,3)
   }
 }
 track05(cam)
 const frame=Math.floor(t*.024)
 if(frame!==d.frame){
   if(d.frame>=0)clock+=frame-d.frame
   d.frame=frame;scenery(clock/24);park.paint()
 }
 if(t<span)return
 const endX=d.x,endY=d.y
 resetPass21();poseKey='';timer=0;keys.clear();clearStep23();clearStride16()
 look=0;dir=1;takeHero(endX,endY,-1,-1,true,++clock);bar()
}
