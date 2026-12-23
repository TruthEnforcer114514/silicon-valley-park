 const api={
  invite30:invite30.begin,entry30:invite30.on,
  preview20(){
   if(location.hash!=='#learn20'||learnClock20>=0)return
   done.add(5);power19=100;travel(8510);awardFast20()
  },
  teaPreview21(i){
   if(i>=1)done.add(3)
   if(i===3)done.add(14)
   if(i>=2)done.add(5)
   if(i===3)done.add(13)
   if(i===3&&location.hash==='#p3')power19=100
   travel(...retrySites21[i])
  },
  practice19(){
   const n=Number(location.hash.slice(6))
   if(n===13||n===15){done.add(5);power19=100}
   if(n===15){done.add(13);done.add(14)}
   travel(n===15?27840:n===13?23840:8510)
  },
  retrace21:a=>!done.has(13)&&a>(done.has(5)?9:3),
   running25,stepRoad25,paintRoad25,streetTick25,
  soundtrack:arena.track06.read,advancePunch18,
  playingTin06:()=>!!dragonJump,walkAlley02,alleyState02,
  walkHints05(){if(drawnDepth30!==actorY)orderStreet30(false);if(!monitor.hidden&&!freeAuto&&freeCup<0)walkKeys05()},
  editor:false,locked:()=>invite30.on()||!!prize26||!!crossing21||learnClock20>=0||!!dragonJump||pausedShell||!!active||paused||ending,
  restart(){
   returnFade30=0;veil30(0)
   resetDown30()
   invite30.clear()
   forward30.reset()
   resetAlbum23()
   clearRoad25()
   primary21=null;gearUntil21=-1;boot21=false;ui('gear21','')
   quietAct26=-1;alley28=false;riverLeft30=0;sunset26=false;pickupRest30=alignAt30=0;clearPrize26()
   arena.track06.ride30.stop()
   arena.track06.sync(0,true,false,0,0)
  clearStride16();jab16=null
   resetTea21();for(let i=0;i<teaLeft21.length;i++)refillTea21(i)
   resetAlley02();alley02.rest=null;if(dragonJump)stopTin06();dragonRest=dragonJump=null;clearHope09()
   if(active)leave(false)
   arena.restoreLife30()
   clearCameo16()
   for(const p of lastAllies26.values())p.node.remove();lastAllies26.clear()
   waves23.clear();recall21=false
   api.editor=false;
   for(const p of people){p.slide05=null;p.motion36=p.take05=null;p.returning=null;p.lean=p.stepY=0;p.side=0}
   departure16=null
   delete finish.dataset.lost23;delete finish.dataset.hold23;finish.removeAttribute('data-thanks16');finish.firstElementChild.replaceChildren()
   intro=true;ending=paused=false;finish.hidden=true
   parkTalk01=wait05=null;autoStub01=false;slipAt01=-1e4;paint16.resetCourt06();delete by('movie').dataset.counter03;workers05.issue03(-1e6);ev=makeParkEvents();seenCels.clear();done.clear();power19=60;tea19=false;seen.clear();timed.clear();stamps.clear();keys.clear();tipUntil=-1;timer=0;recordTime=-1;playing=''
   held03=null;rally03=-1e6;seek16(0);desk.classList.add('hide')
  },
  interact(){
   if(invite30.on())return false
   const target=action05()
   if(!target||pausedShell)return false
   if(target===tin05){
    if(!tin05.kick(clock,actorX,actorY))return false
    clearStride16();notice02(true)
    return true
   }
   const i=ev.zones.indexOf(target)
   if(i>=0){
    const ball=i===1?goalPath03(goalTick03(clock)):null
    freeMode()
    if(i===0){
     clearStride16()
     const face=actorX===cone20.x?dir:actorX<cone20.x?1:-1
     shoe20={face,x:cone20.x-103*face,y:cone20.y,at:-1}
     walkTime=0
     return true
    }
    if(!ev.use(i,elapsed/HZ))return true
    if(i===1){held03=ball;rally03=clock}
    if(i===6){workers05.issue03(clock);slipAt01=elapsed;by('movie').dataset.counter03='manual'}
    cue(ev.zones[i].label);seen.add(i);timed.set(i,clock);stamps.add(closest())
    recordTime=-1;api.paint();return true
   }
   freeMode()
   stamps.add(closest())
   if(target.tea21!=null)startTea21(target)
   else if(target.key===TEA){
    freeAuto=true;stopCup=false
   }else{
     cue(target.label)
     if(target.kick===5||target.kick===10)shoot23(target.kick===10)
     if(target.cue)timed.set(target.cue,clock)
    if(target.kick!==undefined)kicks[target.kick]=clock*1000/HZ
    else paint16.fxList.find(a=>a[0]===target.key)[2](clock/HZ)
   }
   return true
  },
  arrive(n){if(intro&&playhead<first&&n>=first){intro=false;output16(first);freeMode();forward30.arm(0);return true}return false},
  paint(){
   if(!departure16&&!ending&&!jumping02&&!active&&!dragonJump&&started&&playhead<finalCue){
    const right=(keys.has('KeyD')||keys.has('ArrowRight'))&&!(keys.has('KeyA')||keys.has('ArrowLeft'))
    if(done.has(15)&&cam>=27708&&right)clearRoad25()
    if(done.has(15)&&cam>=27708&&(mode==='walk'?right:!previewEnd16))beginDeparture16()
    else if(!done.has(15)&&mode==='tour'&&playhead>=garageCut&&!previewEnd16){
     mode='walk';carry=null;look=0;freeAuto=false;freeCup=-1;stopCup=true
    }
   }
   if(freeCup===1)cue(drink21?.tea21?'补给茶':'抢奶茶')
   if(freeCup>0&&!drink21?.tea21)stamps.add(1)
   if(playhead>=total-1&&mode==='tour'&&!ending&&(departure16||previewEnd16)){
    ending=true;desk.classList.add('hide');keys.clear()
    finish.setAttribute('data-thanks16','')
    finish.firstElementChild.innerHTML='<div>Thanks for playing</div><small>按 R 重新玩</small>'
    finish.hidden=false
   }
   if(sceneClock!==clock){elapsed++;sceneClock=clock}
   if(shoe20&&shoe20.at>=0&&clock-shoe20.at===4&&!shoe20.hit){
    shoe20.hit=true
    if(ev.use(0,elapsed/HZ,shoe20.face)){
     cue(cone20.label);seen.add(0);timed.set(0,clock);stamps.add(closest())
     recordTime=-1
    }
   }
   scoreSync06();music();render(clock/HZ);cues()
  },
  busy(dt,real=false){
   forward30.step(dt)
   if(gearOpen21)quietAlley02()
   if(riverLeft30&&!held&&!pausedShell&&!paused&&!document.hidden&&!down30)
    riverLeft30=Math.max(0,riverLeft30-dt)
   if(returnFade30>0&&!paused&&!pausedShell&&!document.hidden){returnFade30=Math.max(0,returnFade30-dt);veil30(returnFade30/187)}
   if(pickupRest30>0&&!pausedShell&&!paused&&!down30&&!document.hidden&&(!held||ending)){
    // 第一帧只累计确认装备之后的部分，低帧率也不提前偷一帧。
    const step=real&&alignAt30?Math.min(dt,Math.max(0,performance.now()-alignAt30)):dt
    alignAt30=0
    pickupRest30-=Math.max(0,step)
    if(pickupRest30<.0001)pickupRest30=0
   }
   scoreSync06()
   if(gearOpen21)return true
   if(cover08.on){cover08.tick(dt);return true}
   if(pausedShell||paused||ending||document.hidden){quietAlley02();return true}
   if(down30){stepDefeat30(dt);return true}
   if(invite30.on()){invite30.tick(dt);return true}
   if(crossing21){if(!held)walkAlley02(dt);else quietAlley02()}
   if(crossing21){if(!held)land21(crossing21,dt);return true}
   if(prize26){stepPrize26(dt);return true}
   if(learnClock20>=0){playLearn20(dt,real);return true}
   if(dragonJump){playTin06(dt);return true}
   if(!held)walkAlley02(dt);else quietAlley02()
   if(!active&&!held&&started&&!departure16&&playhead>=first&&playhead<finalCue&&arena.roadMend30(dt))lifeBar30()
   if(!active)sight14()
   if(active){
    const s=arena.tick(dt)
    if(active.boss12===11&&!active.struck28&&s.duel?.cage?.slap28){
     active.struck28=true;scoreSync06()
    }
    // 场景和物件随战斗的世界时间推进，顿帧与使俺胃舒坦都同步。
    active.elapsed+=Math.max(0,s.world-active.world)*HZ/1000
    active.world=s.world
    if(active.elapsed>=1){
     const frames=Math.floor(active.elapsed)
     active.elapsed-=frames
     clock+=frames;sceneClock=clock;elapsed+=frames
     scenery(clock/HZ);music();render(clock/HZ)
    }
    slideCast05(active.elapsed)
    if(s.phase==='repelled21'){
     const {left,top,zoom}=active.options
     const p=by('ban09').querySelector('[data-ban="repel"]').cloneNode(true)
     const bills=by('cash09')?.cloneNode(true)
     const from=cam,wx=cam+left+242*zoom,wy=top+350*zoom
     leave(false)
     const guide=!recall21&&!done.has(13)
     api.refillTea21(3);travel(guide?24520:26350,562)
     recall21=true;dir=1
     const startLook=guide?-155:0
     const node=mk('reentry27',by('world'))
     node.setAttribute('transform','translate('+(from+left)+' '+top+') scale('+zoom+')')
     if(bills){bills.removeAttribute('id');node.append(bills)}
     node.append(p)
     const get=k=>p.querySelector('[data-'+k+'27]')
     const ride=get('rider'),cage=get('cage'),stand=get('stand'),shadow=get('shadow'),flash=get('flash')
     crossing21={reentry:true,guide,startLook,x:actorX,y:actorY,frame:-1,ms:0,from,to:guide?camAt(actorX,startLook):cam,wx,wy,zoom,node,p,ride,cage,stand,shadow,flash}
     by('hero').style.visibility='hidden';by('floorSun05').style.visibility='hidden'
     land21(crossing21,0);return true
    }

    panel(s)
    if(s.phase==='won'){active.finished+=dt;if(active.finished>92||active.movement.size)leave(true)}
    if(s.phase==='lost'&&!down30)defeat23(s)
    return true
   }
   return false
  },
  tea19(){const before=power19;power19=100;tea19=true;if(before<100)tip('算力 +'+(100-before),36)},
  teaCount21:()=>teaLeft21.slice(),
  refillTea21(i){refillTea21(i);cues()},
  state:()=>({life21:arena.life21,healLeft30:arena.healLeft30,letter30:invite30.read(),prize26:prize26&&{ms:prize26.ms,cel:prize26.cel,got:prize26.got,face:prize26.face,walk:prize26.walk,angle:prize26.angle},road25:roadRead25(),act21:act21(actorX),crossing21:!!crossing21,learn20:learnCel20,power19:active?arena.status().hunger:power19,tea19,departure16:departurePart16(),tin06:dragonJump?.ms,active:active?.i,seen:[...seen],stamps:[...stamps],done:[...done],paused,ending,run:mode,held,auto:freeAuto,near:nearby()?.id,foes:active?arena.status():null}),
  inCombat29:()=>!!active,
  fromStep29(m){if(openWith23(m.key)&&!m.down)arena.up(m.key);return !!active},
  fromSlide23(down){punch16(0,down);return !!active},
  surface23:()=>actorX>=2220&&actorX<7940?'turf':actorX>15768&&actorX<20095?'wood':'shoe',
  raised27(s,still){
    const art=s.replace(closed07,raised07)
    return still?art.replace(/<path [^>]*d="M493 361Q714 251[^>]*>/,''):art
  },
  gate23,
  route23:()=>({limit:barrier23(act21(actorX))?.[2],group:barrier23(act21(actorX))?.[1],quota:active&&quota23[active.i],standing:active?.drawn.map(q=>q.id),landed:[...down16],tin:tinPact23()}),
  gear21:()=>({open:gearOpen21,pick:-1,slot:nowSlot21()}),
  groups,people,stops,travel,engage,seenCels
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)quietAlley02()})
 addEventListener('pagehide',quietAlley02)
 window.park=api
 return api
