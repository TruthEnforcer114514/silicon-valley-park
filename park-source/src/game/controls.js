 function freeze(){
   releaseChain18();paused=!paused;keys.clear();clearStride16()
   invite30.blur()
   if(dragonJump){dragonJump.held.clear();dragonJump.fast21=null}
   if(active){active.movement.clear();arena.unfocus()}
   if(paused){
     quietAlley02();focus23=0;notes29=false;confirm23=false
     monitor.hidden=help.hidden=editor.hidden=true;ui('parkSlip','');ui('parkGuide','');ui('parkPanel','')
     finish.dataset.hold23='';finish.hidden=false;pauseRows23()
   }else{
     delete finish.dataset.hold23;finish.hidden=true
     if(active)panel(arena.status());else cues()
   }
   lastTime=-1;scoreSync06();showAlbum23()
   arena.foley23(paused?'open':'back',.5,.64)
 }
 function toggleFull23(){
   if(!document.fullscreenEnabled){safeFull23=false;pauseRows23();return}
   const res=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
   Promise.resolve(res).catch(()=>{safeFull23=false;pauseRows23()})
 }
 document.addEventListener('fullscreenchange',pauseRows23)
 function unmute23(){
   if(soundOn)return
   soundOn=true;arena.soundOn(true)
 }
 function choose23(n,dir=0,enter=false){
   if(!paused)return
   if(n!==focus23)confirm23=false
   focus23=n
   if(n===0&&enter){freeze();return}
   if(n===1&&(dir||enter)){soundOn=!soundOn;arena.soundOn(soundOn)}
   if(n>=2&&n<=4&&(dir||enter)){
     const scene=arena.track06.read()
     const old=n===2?scene.level:n===3?arena.levels23():arena.shake23()
     const value=dir?R.cap(old+dir*5,0,100):old?0:[42,70,75][n-2]
     if(n!==4&&value>0)unmute23()
     if(n===2)arena.track06.change(value)
     if(n===3)arena.levels23(value)
     if(n===4)arena.shake23(value)
     save23()
   }
   if(n===5&&(dir||enter))toggleFull23()
   if(n===6&&enter){
     if(confirm23){freeze();api.restart();return}
     confirm23=true
   }
   arena.foley23(enter?'ok':'key',.5,.79,n===3?1.13:1)
   pauseRows23()
 }
 finish.addEventListener('click',e=>{
   if(ending)return
   if(paused&&e.target.closest('[data-note29]')){flipNotes29();return}
   if(e.target.closest('[data-retry23]')&&down30?.ready){acceptRetry30();return}
   const row=e.target.closest('[data-pick23]')
   if(!row||!paused)return
   const id=+row.dataset.pick23
   const side=e.target.closest('[data-go23]')
   if(side)return choose23(id,+side.dataset.go23)
   const bar=e.target.closest('.volume23')
   if(bar){
     const rect=bar.getBoundingClientRect(),v=R.cap(Math.round(20*(e.clientX-rect.left)/rect.width)*5,0,100)
     if(id!==4&&v)unmute23()
     if(id===2)arena.track06.change(v)
     if(id===3)arena.levels23(v)
     if(id===4)arena.shake23(v)
     save23();choose23(id);return
   }
   choose23(id,0,true)
 })
 function pauseKey23(e){
   if(e.ctrlKey||e.metaKey||!started||cover08.on||ending||pausedShell)return false
   const d=e.type==='keydown',k=e.code,on=k==='Escape'||k==='KeyP'
   if(d&&!e.repeat&&e.altKey&&k==='Enter'){e.preventDefault();e.stopImmediatePropagation();toggleFull23();return true}
   if(e.altKey||!paused&&(!d||!on||active&&arena.status().phase==='lost'))return false
   if(paused&&notes29&&k==='Tab')return false
   e.preventDefault();e.stopImmediatePropagation()
   if(!d)return true
   if(paused&&(k==='KeyC'||notes29)){
     if(!e.repeat&&(on||k==='KeyC'))flipNotes29()
     else if(notes29){
       const b=by('noteBody29'),n=b.clientHeight
       if(k==='Home')b.scrollTop=0
       else if(k==='End')b.scrollTop=b.scrollHeight
       else if(!e.repeat&&(k==='Enter'||k==='NumpadEnter'||k==='Space')&&e.target.closest?.('a,[data-note29]'))e.target.closest('a,[data-note29]').click()
       else b.scrollTop+=n*({KeyW:-.12,ArrowUp:-.12,KeyS:.12,ArrowDown:.12,PageUp:-.86,PageDown:.86,Space:.86}[k]||0)
     }
     return true
   }
   if(on&&!e.repeat){
      if(confirm23){confirm23=false;pauseRows23()}
      else if(held&&!paused){freeze16(false);cues()}
      else freeze()
      return true
   }
   const step={KeyS:1,ArrowDown:1,KeyW:-1,ArrowUp:-1}[k]
   const dir={KeyD:1,ArrowRight:1,KeyA:-1,ArrowLeft:-1}[k]
   if(step)choose23((focus23+step+7)%7)
   if(dir&&(!e.repeat||focus23>=2&&focus23<=4))choose23(focus23,dir)
   if(!e.repeat&&(k==='Enter'||k==='NumpadEnter'||k==='Space'||k==='KeyJ'))choose23(focus23,0,true)
   if(!e.repeat&&k==='KeyV')choose23(1,0,true)
   return true
 }
 const closest=()=>stops.reduce((j,s,i)=>Math.abs(s[0]-actorX)<Math.abs(stops[j][0]-actorX)?i:j,0)

 const fightKeys=['w','a','s','d','j','k','u','l','shift',' ']
 const gameKey=e=>({ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d',Space:' ',ShiftLeft:'shift',ShiftRight:'shift'})[e.code]||e.code.replace('Key','').toLowerCase()
 function stopTin06(ready27=false){
  if(playing==='踢罐头')playing='';quietAlley02();beckon05(null);dragonJump=null;keys.clear();canKick05=null;poseKey='';timer=0
  by('hero').style.visibility=''
  if(ready27){drawStreet18(-1,-1,clock);place05(actorX,actorY,cam);return}
  takeHero(actorX,actorY,-1,-1,stopCup,clock)
 }
 function floor07(){
  const zoom=1.095,lane=R.cap(R.at(actorX,.55)-346*zoom,146,205)
  const py=R.cap((actorY-lane)/zoom,272,413),top=actorY-py*zoom
  const low=top+269*zoom
  return {x:Math.max(24177,actorX+234),y:Math.max(407,low),low,zoom,top,py}
 }
