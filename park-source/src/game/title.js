 const cover08=window.intro08=(function makeCover08(draw){
 const box=by('title08');let start=by('start'),prologue=by('prologue09')
 function unloadTitle30(){
   if(!start)return
   box.replaceChildren()
   start=prologue=draw=null
 }
 let on=!location.hash&&!window.studioPage05&&!/still|exit/.test(location.search)
 let press=-1
 let frame=-1,complete=false,queued=false,holdKey=''








 const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
 const win=()=>prologue.contentWindow
 const att=(id,k,v)=>win().document.getElementById(id).setAttribute(k,v)
 function show(f){
  if(!on||frame===f)return
  if(f<252){
   if(!win().show)return
   const t=f/24
   if(f>=120||frame<0||frame>=120)win().show(Math.max(0,f-120))
   if(f<120){
    const u=smooth((t-3.33)/1.67),y=-890+16*smooth(t/3.33)+874*u
    att('stage','viewBox','0 '+y+' 1280 720')
    att('loft','transform','translate('+t*6+' 0)')
    att('brand','transform','translate(0 '+(y-u*480)+')')
    att('brand','opacity',1-smooth((t-3.42)/.62))
    att('symbol','transform','translate(640 303) scale('+(1.04+.19*Math.exp(-t*10)*Math.cos(t*23))+')')
    att('note','opacity',smooth((t-.08)/.28))
   }
   for(const id of ['high','brand'])att(id,'display',f<120?'inline':'none')
  }else{
   draw(f-252)
   prologue.hidden=true
  }
  frame=f
 }
 box.hidden=!on
 const readyFrame=new Promise(resolve=>{
  if(!on){resolve();return}
  function launch(){show(0);resolve()}
  if(win().show)launch()
  else prologue.addEventListener('load',launch,{once:true})
 })
 if(on)draw(0)
 function tick(dt=0){
  if(!on)return
  const m=arena.track06.read()
  if(press>=0){
   if(!m.blocked&&!m.offline)press+=dt*.001
   if(press>=.5-1e-7){
    on=false;box.hidden=true;unloadTitle30();timer=0;scoreSync06()
   }else pushed()
   return
  }

  const t=arena.track06.opening24(dt)
  if(complete)return
  show(Math.min(335,Math.floor(t*24+1e-6)))
  if(frame===335)complete=true
 }
 function pushed(){
  const k=Math.floor(press*24+.00001)
  if(frame===336+k)return
  frame=336+k
  const u=k/12
  start.setAttribute('transform','translate(640 '+(u<.24?665:655)+') scale('+(u<.24?.9:1.05)+')')
  start.style.filter='brightness(1.45)'
  by('flash').setAttribute('fill','#fff2cc')
  by('flash').setAttribute('opacity',smooth((u-.22)/.69))
 }
 function enter(){
  if(!on||press>=0)return
  if(!started){queued=true;return}
  if(frame<317){arena.track06.skip();show(335);complete=true;return}
  press=0;complete=true;show(335);pushed()
  keys.clear();timer=0;lastTime=performance.now()
  scoreSync06()
 }
 function volume(){
  soundOn=!soundOn;arena.soundOn(soundOn);tick()
 }
 function key(e){
  const up=e.type==='keyup'
  if(!on&&(!holdKey||holdKey!==e.code))return false
  if(e.metaKey||e.ctrlKey||e.altKey)return false
  if(up&&holdKey===e.code)holdKey=''
  e.preventDefault();e.stopImmediatePropagation()
  if(!up&&!e.repeat&&on){
   if(['Enter','NumpadEnter','Space'].includes(e.code)){
    holdKey=e.code
    enter()
   }else if(e.code==='KeyV')volume()
  }
  return true
 }
 start.setAttribute('role','button');start.setAttribute('aria-label','开始游戏')
 start.addEventListener('pointerdown',e=>{if(e.button===0)enter()})
 start.addEventListener('click',enter)

 if(!on)unloadTitle30()
 addEventListener('blur',()=>{holdKey=''})
 return {tick,show,key,enter,readyFrame,get on(){return on},get pressing(){return on&&press>=0},get buttonFrame(){return -12+press*24},read:()=>({on,frame}),
  ready(){if(!on)return;scoreSync06();tick();if(queued)enter()}}
})((function(){
const $=id=>document.getElementById(id),move=(id,t)=>$(id).setAttribute('transform',t),vis=(id,v)=>$(id).style.display=v?'':'none'
const pose=(f,keys)=>keys.filter(k=>k[0]<=f).pop().slice(1)
function show(f){
let [x,y,z]=pose(f,[[0,-980,-90,1.2],[4,-520,-80,1.2],[5,-170,-70,1.18],[6,133,-43,1.13],[7,294,-25,1.1],[9,263,-18,1.08],[24,279,-18,1.08],[26,338,-22,1.1],[28,219,-7,1.02],[29,50,0,.97],[30,-26,14,.91],[32,15,9,.93],[39,15,4,.93],[41,15,9,.93],[45,15,17,.93],[47,15,9,.93]])
move('dad','translate('+x+' '+y+') scale('+z+')')
vis('kid',f>=27);move('sea','translate('+pose(f,[[0,940],[26,630],[27,381],[28,187],[29,30],[30,-26],[32,0]])[0]+' 0)')
let [b,c,r]=pose(f,[[0,880,760,14],[27,815,525,12],[28,754,284,6],[29,687,92,2],[30,631,8,-6],[32,663,78,1],[34,653,56,-2],[36,653,50,-2],[38,653,46,-3],[40,653,50,-2],[45,653,57,-2],[47,653,42,-2]])
move('kid','translate('+b+' '+c+') rotate('+r+' 314 430) scale(.95)')
for(let [id,start,dir] of [['smack',42,-1],['model',46,1]]){
let k=f-start;vis(id,k>=0);move(id,'translate('+(dir*([440,126,-13,4][k]||0))+' '+([-95,-36,0,0][k]||0)+')')}
vis('wings',f>=48);vis('mini',f>=55);vis('glint',f>=57&&f<=61)
let [h,s]=pose(f,[[0,-220,3],[56,-79,2.2],[57,0,1.4],[58,5,.83],[60,0,1.09],[62,0,1]])
move('mini','translate(0 '+h+') scale('+s+')')
vis('start',f>=65);move('start','translate(640 '+pose(f,[[0,797],[66,710],[67,641],[69,663],[71,655]])[0]+')')
let flash=$('flash');flash.setAttribute('fill',f<4?'#090e1d':'#fff9d7');flash.setAttribute('opacity',f<4?1:[7,30,44,48,57].includes(f)?.32:0)
}

 return show
 })())
