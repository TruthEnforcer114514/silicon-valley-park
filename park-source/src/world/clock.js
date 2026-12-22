function walk16(span=1,commit=true){
 const faceAtStart26=dir
 const dt=span/HZ
 stepDelay23=Math.max(0,stepDelay23-dt*1000)
 const motion29=park.running25()?park.stepRoad25(dt*1000):null
 if(park.inCombat29())return true
 const hadJab=!!jab16
 if(hadJab&&park.advancePunch18(dt*1000))return true
 if(freeCup>=(drink21?.tea21?68:CUP)){
  const i=drink21.tea21
  teaLeft21[i]--
  if(i===0){stopCup=teaLeft21[0]===0;teaStamp=''}
  resetTea21();park.tea19()
 }
 let key=(a,b)=>+(keys.has(a)||keys.has(b)),dx=key('KeyD','ArrowRight')-key('KeyA','ArrowLeft'),dy=key('KeyS','ArrowDown')-key('KeyW','ArrowUp')
 const boost=input16.code&&keys.has(input16.code)&&({KeyA:-dx,KeyD:dx,KeyW:-dy,KeyS:dy,ArrowLeft:-dx,ArrowRight:dx,ArrowUp:-dy,ArrowDown:dy})[input16.code]>0
 const running=!!((boost||keys.has('ShiftLeft')||keys.has('ShiftRight'))&&!step23&&!freeAuto&&freeCup<0&&!jab16&&!shoe20)
 const stride=jab16?17/85.1:running?1.8:1
 let z={x:actorX,y:actorY}
 if(motion29)R.step(z,motion29.dx,motion29.dy*(V/J),1/V)
 if(shoe20){
  const step=stepCone20(dt,commit)
  if(step)[dx,dy]=step
 }
 if(freeAuto||freeCup>=0)jab16=null
 if(freeAuto&&freeCup<0){
 dx=R.cap((drink21.x-actorX)/(dt*V),-1,1);dy=R.cap((drink21.y-actorY)/(dt*J),-1,1)
 if(commit&&Math.abs(drink21.x-actorX)<.1&&Math.abs(drink21.y-actorY)<.1){freeAuto=false;freeCup=0}
 }
 if(move25||motion29){dx=dy=0}
 if(freeCup>=0){dx=dy=0;dir=1}
 if(canKick05&&clock-canKick05.at<9){dx=dy=0;dir=canKick05.face}
 input16.run=running&&!freeAuto&&!move25
 if(step23){
   const s=step23,to=Math.min(210,s.t+1000*dt)
   const portion=t=>1-Math.max(0,1-t/150)**2
   const distance=140*1.095*(portion(to)-portion(s.t))
   s.t=to;dx=s.u;dy=s.v*(V/J)*.5

   if(distance>0)R.step(z,dx,dy,distance/V)
   if(to>=125&&s.extra29){
     step23=null;poseKey=''
     if(park.fromStep29(s.extra29))return true
   }else
   if(to>=125&&s.jab){
     step23=null;poseKey=''
     if(park.fromSlide23(s.jab===true))return true
   }else if(to>=210){step23=null;poseKey=''}
   dx=dy=0
 }
 if(dx||dy||commit)R.step(z,dx,dy,dt*(freeAuto||freeCup>=0?1:stride))
 if(dx&&!jab16)dir=dx>0?1:-1
 z.x=Math.min(limit21(z.x),park.gate23(actorX));z.y=R.fit(z.x,z.y)
 crossed27(z.x)
 if(z.x>=edges21[11]&&park.invite30(z.x,z.y))return true
 if(z.x<1425)stopCup=false
 
 const mx=z.x-actorX,my=z.y-actorY,walking=Math.abs(mx)+Math.abs(my)>.005
 if(Math.abs(mx)>1e-7)look+=R.cap((drink21?.tea21===0?0:mx<0?465:0)-look,-Math.abs(mx)*.51,Math.abs(mx)*.51)
 const oldLook=look
 look+=R.cap((drink21?.tea21===0?0:R.cap(look,0,465))-look,-17*span,17*span)
 if(!commit){
  // 24 Hz 之外只换拳格，不让整条街多演一格。
  if(hadJab||!poseKey||dir!==faceAtStart26){drawStreet18(walking&&!jab16&&freeCup<0?Math.max(0,walkTime-1):-1,freeCup,clock);matchBody16(z.x,z.y)}
  if(mx||my||oldLook!==look){
   actorX=z.x;actorY=z.y;cam=camAt(z.x)
   place05(z.x,z.y,cam)
   park.walkHints05()
  }
  return
 }
 if(!walking)walkTime=0
 if(walking&&!motion29&&!move25&&!step23&&!shoe20&&!jab16&&!freeAuto&&freeCup<0&&walkTime%6===1){
   window.parkFight.foot23(park.surface23(),(actorX-cam)/1280,running,(walkTime%12)>6)
 }
 takeHero(z.x,z.y,walking?walkTime++:-1,freeCup,stopCup,clock+=park.streetTick25())
 if(freeCup>=0)freeCup++
 let k=film.findIndex(a=>a[0]>=z.x-.5)
 playhead=first+(k<0?film.length-1:k);bar()
}
function step16(){
 if(park.entry30()||crossing21||park.playingTin06()){park.busy(1000/HZ);return}
 park.walkAlley02(1000/HZ)
 if(mode==='walk')walk16()
 else if(playhead<total-1)output16(playhead+1)
 else {freeze16(true);reveal(true)}
}
function slideCast05(alpha){
 for(const p of park.people){
  const m=p.slide05
  if(!m||m.at!==clock||!m.moving)continue
  const tr='translate('+sub05(m.ax+(p.drawX-m.ax)*alpha)+' '+sub05(m.ay+(p.drawY-m.ay)*alpha)+')'+m.scale
  if(p.node.getAttribute('transform')!==tr)p.node.setAttribute('transform',tr)
 }
}
function tick16(now){
 const dt=Math.max(0,Math.min(145,now-(lastTime<0?now:lastTime)));lastTime=now
 advanceArena02(dt,true)
 requestAnimationFrame(tick16)
}
function advanceArena02(dt,real=false){
 if(park.busy(dt,real))return
 if(!held&&!document.hidden){
 if(mode==='tour'&&playhead>=first&&playhead<finalCue&&keys.size)freeMode()
 if(mode==='walk'){
  let left=dt*HZ/1000
  while(left>1e-8){
   if(departure16){advanceArena02(left*1000/HZ);return}
   const step=Math.min(left,1-timer),commit=timer+step>=1-1e-8
   timer=commit?0:timer+step;left-=step
   if(step>1e-8&&walk16(step,commit))return
  }
 }else{
  timer+=dt*HZ/1000
  if(timer>=1-1e-8){
   const q=Math.floor(timer+1e-8);timer=Math.max(0,timer-q)
   if(playhead>=total-1)step16();else if(park.arrive(playhead+q)){}else output16(Math.min(playhead+q,total-1))
  }
  if(mode==='tour'&&!held)tourSlide05(timer)
 }
 if(playhead<finalCue){slideCast05(timer);if(mode==='walk'&&park.running25())park.paintRoad25()}
 }
}
function playPause(){if(playhead>=total-1&&mode==='tour')seek16(0);else freeze16(!held);reveal()}
let timeout16
function reveal(end=false){if(park.locked()||!end&&!park.editor)return;desk.classList.remove('hide');clearTimeout(timeout16);if(!end&&!held)timeout16=setTimeout(()=>{if(!desk.matches(':hover'))desk.classList.add('hide')},1800)}
by('again').onclick=()=>park.restart();by('seek').oninput=e=>{seek16(+e.target.value);freeze16(true)}
by('seek').onchange=()=>freeze16(false);by('jump').onchange=e=>seek16(Math.max(0,marks[+e.target.value][2]-20))
by('free').onclick=freeMode;by('action').onclick=doIt;by('hold').onclick=playPause
window.addEventListener('pointermove',()=>reveal());by('movie').addEventListener('pointerdown',e=>{if(!desk.contains(e.target))reveal()})
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return
 if(['KeyD','KeyA','ArrowRight','ArrowLeft','KeyW','KeyS','ArrowUp','ArrowDown'].includes(e.code)){
 e.preventDefault();if(!started||e.repeat&&mode==='tour'&&actorX>=28600)return;
 if(!e.repeat&&!keys.has(e.code)&&playhead>=first&&playhead<finalCue&&!freeAuto&&freeCup<0){
  const now=performance.now()
  if(input16.tap===e.code&&now-input16.when<=250&&clock-input16.elapsed<=6&&clock>=input16.elapsed){
   input16.code=e.code;input16.tap=''
  }else{input16.tap=e.code;input16.when=now;input16.elapsed=clock}
 }
 keys.add(e.code);if(playhead>=first&&playhead<finalCue)freeMode();freeze16(false)
 }else if(!e.repeat){
 if(e.code==='Space')e.preventDefault()
 if(e.code==='KeyE'){e.preventDefault();doIt()}
 }
})
addEventListener('keyup',e=>{
 keys.delete(e.code)
 if(input16.code===e.code){input16.run=false;input16.code=''}
})
