 function parkBlur23(){
   invite30.blur()
   if(!started||ending||paused||cover08.on||held||pausedShell||active&&arena.status().phase==='lost')return
   freeze()
 }
 addEventListener('blur',parkBlur23)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)parkBlur23()})
 const silent06=location.search.includes('still')||window.studioPage05
 let alley28=false
 const riverMs30=1600
 let riverLeft30=0
 function scoreSync06(){
  if(quietAct26>=0&&act21(actorX)>quietAct26)quietAct26=-1
  const last=sunset26
  if(act21(actorX)<9){alley28=false;riverLeft30=0}
  else if(!alley28&&(actorX>=retrySites21[2][0]-340||crossing21?.reentry)){
    alley28=true
    if(!crossing21?.reentry&&actorX<retrySites21[2][0]&&arena.track06.read().phase===10)riverLeft30=riverMs30
  }
  const stage=!started||silent06?0:cover08.pressing?4:cover08.on?3:last?(pickupRest30>0?0:5):ending||active?.struck28?0:active?.boss12?active.boss12:playhead<119?4:playhead<first?1:prize26?0:quietAct26>=0||(alley28&&!riverLeft30)?0:2
  const hold=!!(down30||held&&!ending||pausedShell||paused||document.hidden||active&&!finish.hidden)
  const lift=stage===5?1:0
  arena.track06.sync(stage,hold,!!active,lift,cover08.pressing?cover08.buttonFrame:playhead,act21(actorX),alley28,alley28?R.smooth(riverLeft30/riverMs30):1,done.has(13),sunset26)
  if(departure16)arena.track06.ride30.follow(departure16,playhead-garageCut+timer,hold||!!silent06)
 }
