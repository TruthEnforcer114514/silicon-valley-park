function stepPrize26(dt){
 const d=prize26
 d.ms+=Math.max(0,Math.min(dt,150))
 framePrize26()
 if(d.ms*HZ/1000+1e-6<d.walk+alignSteps30.end)return
 clearPrize26()
 const i=film.findIndex(a=>a[0]>=actorX-.5)
 playhead=first+(i<0?film.length-1:i)
 timer=walkTime=0;keys.clear()
 gearUntil21=clock+12
 forward30.arm(13)
 bar();cues()
}

















































 const display20=by('learn20'),listen20=by('listen20')
 function poseLearn20(f){
  if(f===learnCel20)return
  learnCel20=f
  display20.dataset.frame=f
  display20.innerHTML=arena.learn20(f/24)
 }
 function awardFast20(){
  keys.clear();releaseChain18();clearStride16();jab16=null
  learnClock20=0;learnCel20=-1
  by('hero').style.visibility='hidden'
  monitor.hidden=true;keys05('');editor.hidden=true;ui('parkPanel','')
  display20.style.display='block'
  arena.track06.award12();scoreSync06()
  poseLearn20(0)
 }
 function playLearn20(dt,real){
  const m=arena.track06.read()
  const wait=real&&m.context&&!m.failed&&!m.muted&&m.context!=='running'
  listen20.hidden=!wait
  if(wait||real&&(m.offline||m.context&&!m.failed&&!m.muted&&!m.ready))return
  if(real&&m.playing&&m.context==='running'&&m.phase===8){
   learnClock20=Math.max(learnClock20,m.pos)
  }else learnClock20+=Math.min(dt,150)/1000
  if(learnClock20<10-1e-7){poseLearn20(Math.min(239,Math.floor(learnClock20*24+1e-7)));return}
  display20.replaceChildren();display20.style.display='none'
  by('hero').style.visibility=''
  learnCel20=learnClock20=-1;keys.clear();timer=0
  quietAct26=act21(actorX)
  arena.track06.endAward20()
  forward30.arm(5);tip(slots21[1][1]+' · I + K 装备',65);scoreSync06();cues()
 }
 function leave(won){
  let fast20=false
  const s=arena.status(),{i,options:{zoom,left,top}}=active
  if(i===5){by('movie').style.removeProperty('--photo-y20');by('parkPanel').classList.remove('perch23')}
  const {movement,drawn,boss12}=active
  if((won||![5,13,15].includes(i))&&!active.options.spar&&!active.options.banDemo){
   const remains=arena.floor16()
   if(remains.length){
    for(const r of remains)if(r.flat&&r.id)down16.add(r.id)
    placeRest30(i,remains,cam+left,top,zoom)



   }
  }
  const lastFrame=arena.positions()
  if(active.options.spar)won=false
  const settled=i===15&&won&&s.duel?.hopeMs>=0
  if(settled){
   const [dx,dy]=lastFrame[0]
   hopeRest={x:cam+left+dx*zoom,y:top+dy*zoom,look:s.duel.hopeLook,age:s.duel.hopeMs,
    size:s.duel.hopeScale*zoom,side:s.duel.cashSide09,book:s.duel.bookSide09}
  }
  if(i===15&&!crossing21)resetPass21()
  if(active.options.banDemo)won=false
  if(i===13&&won){
   const [dx,dy]=lastFrame[0]||[s.x+108,s.y]
   dragonRest={at:clock,age:Math.max(0,s.duel?.downMs||0),x:cam+left+dx*zoom,y:top+dy*zoom,look:s.duel?.look||(dx>s.x?-1:1)}
  }
  for(const [j,p] of drawn.entries()){
   if(settled&&p.id===36){p.returning=null;continue}
   if(!down16.has(p.id)&&(!won||p.band!==i)&&lastFrame[j]){
    const [x,y]=lastFrame[j]
    p.returning={x:cam+left+x*zoom,y:top+y*zoom,at:clock+1}
   }
  }
  arena.close()
  if(settled&&(hopeRest.side||hopeRest.book)){
   cashRest.setAttribute('transform','translate('+(cam+left)+' '+top+') scale('+zoom+')')
   cashRest.innerHTML=(hopeRest.side?arena.cashFloor09(2700,hopeRest.side):'')+(hopeRest.book?arena.groundBook09(hopeRest.book):'')
  }
  active=null;paused=false;finish.hidden=true;timer=0
  by('hero').style.visibility=''
  keys.clear()
  if(won){
   waves23.delete(i)
   if(lastAllies26.has(i))updateAlly26(i)
   
   if(![5,13,15].includes(i))arena.foley23('clear',.66,.86)
   const earned12=(boss12===6||boss12===7)&&!done.has(i)
   power19=s.hunger
   done.add(i)
   tipUntil=-1
   if(earned12){
     if(i===5){fast20=true;arena.track06.award12()}
     else{receive26()}
   }
  }
  if(!prize26&&(won||settled))for(const key of movement)keys.add(key)
  // 退场也从实际脚底接管。镜头保留当前帧的横移量，随后逐格回到跟随范围。
  actorX=Math.min(edges21[act21(actorX)+1]-1,gate23(actorX),limit21(cam+left+s.x*zoom));actorY=R.fit(actorX,top+s.y*zoom);dir=s.facing
  const faceKey26=+(keys.has('KeyD')||keys.has('ArrowRight'))-(keys.has('KeyA')||keys.has('ArrowLeft'))
  if(faceKey26)dir=faceKey26
  poseKey='';walkTime=0
  look=0;look=camAt(actorX)-cam
  if(won&&i!==5&&i!==13)forward30.arm(i)
  takeHero(actorX,actorY,-1,-1,stopCup,++clock)
  const exitFrame26=film.findIndex(a=>a[0]>=actorX-.5)
  playhead=first+(exitFrame26<0?film.length-1:exitFrame26);bar()
  scoreSync06();if(fast20)awardFast20();else if(prize26)framePrize26()
 }

