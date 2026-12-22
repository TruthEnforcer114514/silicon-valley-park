 const cans02=mk('stands02',by('world'),crewBack)
 const tin05=setUpTin05(mk,crewBack,by)
 cans02.setAttribute('transform','translate(24190 369) scale(.89)')
 cashRest.setAttribute('stroke-linejoin','round');cashRest.setAttribute('stroke-linecap','round')
 function clearHope09(){
  hopeRest=null
  cashRest.replaceChildren()
  const p=people.find(v=>v.id===36)
  if(p?.node&&p.node._key==='hope'){p.node.replaceChildren();p.node._key=''}
 }
 function showHope09(p){
  const {node}=p,r=hopeRest
  const parent=r.y>actorY+10?crewNear:crewBack
  if(node.parentNode!==parent)parent.append(node)
  if(node._key!=='hope'){
   node._key='hope'
   node.innerHTML='<ellipse rx="126" ry="8" cy="1.25" fill="#18345830"/><g data-phase="hope" data-cast="36">'+arena.hopeApricot09(r.age,r.look,0,!!r.book)+'</g>'
   node.setAttribute('transform','translate('+r.x+' '+r.y+') scale('+(-r.look*r.size)+' '+r.size+')')
  }
  p.drawX=r.x;p.drawY=r.y
 }
 const seenCels=new Map()
 const tip=(s,dur=53)=>{unique=s;tipUntil=clock+dur}
 const nearby=()=>{
  const d=p=>Math.abs((p.drawX??p.x)-actorX)
  const available=p=>{
   if(p.id===35||p.id===11||!streetFoe06(p)||done.has(p.band))return false
   return d(p)<334
  }
  return walkingCast26().filter(available).sort((a,b)=>d(a)-d(b))[0]
 }
 // 跑图大招。共享实战的动作格和声音，不建立空的战斗或假敌人。
 const fx25=arena.road25
 const back25=mk('roadBack25',by('world'),by('hero'))
 const wash25=by('wash').firstElementChild.cloneNode(true)
 wash25.setAttribute('width',1760);wash25.setAttribute('height',1200)
 const washAlpha25=+wash25.getAttribute('opacity')
 const hit25=mk('hitRoad25',by('world').ownerSVGElement)
 hit25.setAttribute('pointer-events','none')
 back25.append(wash25)
 const shadows25=mk('roadPrints25',back25)
 const ring25=mk('roadRing25',back25)
 const flying25=mk('roadNeedle25',by('world'),by('hero').nextSibling)
 for(const g of [back25,flying25]){g.setAttribute('pointer-events','none');g.style.display='none'}
 let after25=[],fast25=0,fade25=0,speedClock25=0,stamp25=0,frac25=0,dart25=null
 const running25=()=>!!(move25||fast25||fade25||dart25)
 const roadRead25=()=>({kind:move25?.kind,frame:move25?.cel,ms:move25?.t,second:move25?.second||false,window:!!fx25.zenWindow19(move25),remaining:fast25,flight:!!dart25})
 const roadSide25=()=>R.cap((actorX-cam)/1280,.04,.96)
 function streetTick25(){
  if(!fast25)return 1
  frac25+=fx25.dilation
  if(frac25+1e-7<1)return 0
  frac25=Math.max(0,frac25-1);return 1
 }
 function wipeBack25(){
  back25.style.display='none';shadows25.replaceChildren();ring25.replaceChildren();after25=[]
 }
 function clearRoad25(){
  if(move25)poseKey=''
  move25=dart25=null
  fast25=fade25=stamp25=speedClock25=frac25=0
   fx25.impactTerminal30(0)
  hit25.replaceChildren();wipeBack25();flying25.replaceChildren();flying25.style.display='none'
 }
 function turnOff25(){
  fast25=0;fade25=240;fx25.cue(false)
 }
 function stepRoad25(dt){
  if(fast25||fade25){
   speedClock25+=dt
   if(fast25){
    fast25=Math.max(0,fast25-dt)
    if(fast25<1e-6)turnOff25()
   }else{
    fade25=Math.max(0,fade25-dt)
    if(!fade25&&!move25)wipeBack25()
   }
  }
  if(dart25){
    const old=dart25.t
    dart25.t+=dt
    if(old<524&&dart25.t>=524)arena.foley23('clink',R.cap((dart25.x+dart25.dir*485-cam)/1280,.05,.95),.42,1.18)
    if(dart25.t>=794){
     dart25=null;flying25.replaceChildren();flying25.style.display='none'
    }
  }
  const a=move25
  if(!a)return
  if(a.melee29)return moveStep29(a,dt)
  const old=a.t,prior=a.cel
  a.t+=dt
  if(a.kind==='家传'){
   if(old<900&&a.t>=900)arena.foley23('quake',roadSide25())
   if(a.second&&old<a.fist19+219&&a.t>=a.fist19+219)arena.foley23('swipe',roadSide25(),.85,.73)
   a.cel=fx25.familyPose25(a)
  }else a.cel=a.t<56?9:a.t<114?10:11
  if(a.t+1e-7>=a.d){
   move25=null
   if(hit25.firstChild){hit25.replaceChildren();fx25.impactTerminal30(0)}
   if(!fast25&&!fade25)wipeBack25()
  }
  if(!move25||prior!==a.cel)poseKey=''
 }
 function paintRoad25(){
  if(move25?.kind==='家传'&&(move25.cel===7||move25.cel===8)){
   const f=move25.cel,z=foot16(actorX,actorY).size
   fx25.impactTerminal30(f,move25.t,power19)
   if(hit25.firstChild==null||hit25.dataset.cell!==String(f)){
    hit25.dataset.cell=f
    hit25.innerHTML='<rect x="-10" y="-10" width="1300" height="740" fill="'+(f===7?'#000':'#fff')+'"/><g stroke-linecap="round" stroke-linejoin="round" transform="translate('+(actorX-cam)+' '+actorY+') scale('+(dir*z)+' '+z+')">'+fx25.pose(move25.kind,f)+'</g>'
   }
  }else if(hit25.firstChild){hit25.replaceChildren();fx25.impactTerminal30(0)}
  const speed=fast25||fade25
  const ring=move25?.kind==='家传'?fx25.ring(move25.t):''
  back25.style.display=speed||ring?'':'none'
  wash25.style.opacity=String(washAlpha25*(fast25?1:fade25/240))
  if(ring||ring25.firstChild){
   ring25.setAttribute('transform','translate('+actorX+' '+actorY+') scale(1.095)')
   ring25.innerHTML=ring
  }
  if(speed){
   wash25.setAttribute('x',cam-225)
   if(fast25&&speedClock25>=stamp25&&by('groundPose16')){
    const draw=by('groundPose16').outerHTML
    const n=fx25.imprint('<g transform="translate('+actorX+' '+actorY+') scale('+dir+' 1)" stroke-linejoin="round" stroke-linecap="round">'+draw+'</g>','roadPrints25')
    after25.push({n,ms:speedClock25,life:jab16?510:680})
    stamp25=speedClock25+(jab16?40:55)
   }
   while(after25.length>fx25.spectrum.length)after25.shift().n.remove()
   after25=after25.filter(({n,ms,life},i)=>{
    const age=(speedClock25-ms)/life
    if(age>=1){n.remove();return false}
    n.style.color=fx25.spectrum[fx25.spectrum.length-after25.length+i]
    n.style.opacity=Math.min(.84,(1-age)*1.3)*(fast25?1:fade25/240)
    return true
   })
  }
  if(dart25&&dart25.t>=56){
   const v=dart25
   flying25.style.display=''
   flying25.setAttribute('transform','translate('+v.x+' '+v.y+') scale('+(v.dir*1.095)+' 1.095)')
   const fx=fx25.needle(v.t)
   if(fx!==v.last){flying25.innerHTML=fx;v.last=fx}
  }
 }
 function streetTarget25(i){
  // 摊位试招不触发接战。离开摊位后，近处有正常可交手的对手就按实战结算。
  if(i===1||teaSpots21.some(near21))return null
  // 秋千上的两人按落地站位计算纵深，高悬的脚底不代表离玩家有两条路远。
  const gap=p=>Math.abs((p.node.dataset.life16==='swing'?p.y:p.drawY)-actorY)
  const candidates=walkingCast26().filter(p=>p.id!==11&&p.id!==35&&streetFoe06(p)&&!done.has(p.band)&&
    p.node.style.display!=='none'&&p.drawX!=null&&Math.abs(p.drawX-actorX)<=(i===2?470:320)&&gap(p)<=169)
  const distance=p=>Math.hypot(p.drawX-actorX,1.4*gap(p))
  return candidates.sort((a,b)=>distance(a)-distance(b))[0]
 }
 function allowCast25(){
  return started&&playhead>=first&&playhead<finalCue&&!held&&!active&&!paused&&!pausedShell&&!gearOpen21&&
   !ending&&!departure16&&!crossing21&&!dragonJump&&learnClock20<0&&finish.hidden&&!document.hidden&&
   !step23&&!shoe20&&freeCup<0&&!freeAuto&&!(canKick05&&clock-canKick05.at<10)
 }
 function prompt25(){
  if(!allowCast25())return null
  const i=nowSlot21()
  if(move25){
   if(move25.melee29)return ['ATTACK',({挑升:'tail.lift()',下拍:'tail.slam()',回旋:'tail.spin()',冲旋:'tail.rush()',回身:'recover()',肘击:'elbow()',空抓:'grab()'})[move25.kind]]
   if(move25.kind==='家传'&&i===0&&fx25.zenWindow19(move25)&&power19>=60)return ['SKILL',['霸拳','空格']]
   return ['SKILL',move25.kind!=='家传'?'inject()':move25.second?'strike()':'shockwave()']
  }
  if(fast25&&i===1)return ['ACCEL',['收招','空格']]
  if(clock<gearUntil21||clock<tipUntil&&unique?.includes('装备')||!available21(i)||power19<slots21[i][2]||i===2&&dart25||jab16)return null
  return [input16.run?'SPRINT':walkTime?'MOVING':'READY',[slots21[i][1],'空格']]
 }
