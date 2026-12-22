 const retrySites21=[[1786,526],[7176,449],[23014,440],[26160,457]]
 function revive21(){
  if(down30?.accepted==null)return;resetDown30()
  
  arena.restoreLife30();power19=0
  const i=active.i,spot=i===5?1:i===13?2:i===15?3:actorX>=26221?3:actorX>=23078?2:actorX>=7240?1:0
  const [x,y]=retrySites21[spot]
  if([7,10,14].includes(i)){
    const wave=arena.wave23()
    if(wave)waves23.set(i,wave)
    else waves23.delete(i)
  }
  leave(false)
  if(![5,13,15].includes(i)&&!waves23.get(i)?.art&&quota23[i]?.every(n=>down16.has(n))){
    waves23.delete(i)
    done.add(i)
  }
  if([7,10,14].includes(i))updateAlly26(i)
  api.refillTea21(spot);travel(x,y)
  clearStride16();jab16=null;gearUntil21=-1
  ui('parkPanel','');scoreSync06();cues()
 }
 function handle(e){
  if(down30){retryInput30(e);return}
  if(!gearOpen21&&pauseKey23(e))return
  if(invite30.key(e))return
  if(prize26&&!e.ctrlKey&&!e.altKey&&!e.metaKey){
   if(e.type==='keydown'&&!e.repeat&&e.code==='KeyV'){soundOn=!soundOn;arena.soundOn(soundOn)}
   e.preventDefault();e.stopImmediatePropagation();return
  }
  if(gearKeys21(e))return
  if(e.type==='keyup'){
    const k=gameKey(e)
    for(const cmd of [move25?.follow,jab16?.extra29,step23?.extra29])if(cmd?.key===k)cmd.down=false
    if(k==='j'&&move25?.follow?.heldOnly)move25.follow=null
  }
  if(e.type==='keyup'&&e.code==='KeyJ'){if(jab16)jab16.down=false;if(step23?.jab)step23.jab='tap'}
  if(crossing21&&!e.ctrlKey&&!e.altKey&&!e.metaKey){
   if(['KeyD','KeyA','KeyW','KeyS','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code)){
    if(e.type==='keyup'){keys.delete(e.code);if(input16.code===e.code)clearStride16()}
    else if(!paused)keys.add(e.code)
   }else if(e.type==='keydown'&&!e.repeat){
    if(e.code==='KeyP'||paused&&e.code==='Escape')freeze()
    if(e.code==='KeyV'){soundOn=!soundOn;arena.soundOn(soundOn)}
   }
   e.preventDefault();e.stopImmediatePropagation();return
  }
  if(learnClock20>=0&&!e.ctrlKey&&!e.altKey&&!e.metaKey){
   e.preventDefault();e.stopImmediatePropagation()
   if(e.type==='keydown'&&!e.repeat){
    if(e.code==='KeyV'){soundOn=!soundOn;arena.soundOn(soundOn)}
    if(e.code==='KeyP'||paused&&e.code==='Escape')freeze()
   }
   return
  }
  if((departure16||ending)&&!e.ctrlKey&&!e.altKey&&!e.metaKey){
   e.preventDefault();e.stopImmediatePropagation()
   if(e.type==='keyup'||e.repeat)return
   if(ending&&e.code==='KeyR')api.restart()
   else if(!ending&&e.code==='KeyP')freeze()
   else if(!ending&&e.code==='KeyV'){soundOn=!soundOn;arena.soundOn(soundOn)}
   return
  }
  if(cover08.key(e))return
  if((!started||playhead<first)&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
   if(!['KeyV','KeyP','KeyH','Escape'].includes(e.code)){
    if(['KeyD','KeyA','KeyW','KeyS','ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.code)){
     if(e.type==='keyup')keys.delete(e.code)
     else if(started&&!paused&&!held&&!e.repeat)keys.add(e.code)
    }
    e.preventDefault();e.stopImmediatePropagation();return
   }
  }
  if(dragonJump){
   const d=dragonJump,up=e.type==='keyup',key=gameKey(e)
   if(!up&&!e.repeat&&key==='v'){soundOn=!soundOn;arena.soundOn(soundOn);if(!soundOn)quietAlley02()}
   if(up)d.held.delete(e.code)
   else if(!e.repeat){
    if(key==='p'||e.code==='Escape')freeze()
    else if(key==='h'&&!paused){visible=!visible;cues()}
     else if(!paused&&key===' '&&nowSlot21()===1&&power19>=100){
      d.held.add(e.code);d.fast21=d.ms
     }else if(!paused&&['a','s','w','d','j'].includes(key))d.held.add(e.code)
   }
   e.preventDefault();e.stopImmediatePropagation();return
  }
  if(!started||shellKey(e)||e.ctrlKey||e.metaKey||e.altKey)return
  const k=gameKey(e),stop=()=>{e.preventDefault();e.stopImmediatePropagation()}
  if(e.type==='keyup'){active?.movement.delete(e.code);if(active&&fightKeys.includes(k)){stop();arena.up(k)}return}

  if(k==='h'&&!ending&&!paused&&finish.hidden){stop();if(!e.repeat){visible=!visible;if(active)panel(arena.status());else cues()}return}
  if(k==='v'){stop();if(!e.repeat){soundOn=!soundOn;arena.soundOn(soundOn);if(!active)tip(soundOn?'声音开启':'声音关闭',24)}return}





  if(k==='p'||k==='escape'||paused){
   stop()
   if((k==='p'||k==='escape')&&!e.repeat&&!ending){if(held&&!active){freeze16(false);cues()}else freeze()}
   return
  }
  if(active){
   stop()
   if(e.repeat)return
   if(['w','a','s','d'].includes(k)){
    active.movement.add(e.code)
    if(arena.status().phase==='won'){leave(true);return}
   }
   if(fightKeys.includes(k))arena.down(k)
   return
  }
  if(k==='tab'){stop();return}
  if(k==='r'){stop();return}
  if(ending){stop();if(k==='enter')api.restart();return}
  if(move25?.melee29&&['j','l','u','k',' '].includes(k)){
    stop();if(!e.repeat)queueMove29(k);return
  }
  if(k===' '&&playhead>=first){
   stop()
   if(e.repeat)return
   if(held){freeze16(false);cues();return}
   roadCast25()
   return
  }
  if(move25&&['j','k','u','l','e'].includes(k)){stop();return}

  if(k==='shift'&&!e.repeat){keys.add(e.code);return}
  if(k==='k'){stop();if(!e.repeat)stepIn23();return}
  if(k==='u'||k==='l'){stop();if(!e.repeat)openWith23(k);return}
  if(k==='j'){stop();if(!e.repeat)punch16();return}
 }
 addEventListener('keydown',handle,true)
 addEventListener('keyup',handle,true)
