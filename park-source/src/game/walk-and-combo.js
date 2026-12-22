 function roadCast25(){
  if(!allowCast25())return
  const i=nowSlot21(),a=move25
  if(!available21(i))return
  if(a&&!a.melee29){
   if(i===0&&fx25.zenWindow19(a)&&power19>=60){
    fx25.second25(a);power19-=60;arena.foley23('surge',roadSide25());cues()
   }
   return
  }
  if(i===1&&fast25){turnOff25();cues();return}
  if(i===2&&dart25)return
  const cost=slots21[i][2]
  if(power19<cost){tip('需要算力 '+cost+'%',17);gearUntil21=-1;cues();return}
  const target=streetTarget25(i)
  if(target&&join23(target,' ')){arena.up(' ');panel(arena.status());return}
  freeMode()
  gearUntil21=tipUntil=-1
  power19-=cost
  if(i===1){
   fast25=fx25.duration;fade25=stamp25=speedClock25=frac25=0
   wipeBack25();arena.foley23('fast',roadSide25());fx25.cue(true)
  }else{
   if(fast25&&i===0)turnOff25()
   jab16=null;walkTime=0;clearStride16()
   if(i===0){
    move25={kind:'家传',t:0,d:fx25.zenMs,cel:0}
    arena.foley23('drum',roadSide25())
   }else{
    move25={kind:'投针',t:0,d:162,cel:9}
    dart25={x:actorX,y:actorY,dir,t:0};fx25.charge()
   }
   poseKey='';drawStreet18(-1,-1,clock);matchBody16(actorX,actorY);sunlight05.hero(actorX,actorY)
  }
  paintRoad25();cues()
 }
 // 出拳只看镜头内的实际落脚点。场边举牌的 双子猫 不加入战斗编队。
 // 拳键独立于方向键。按住连发，点按最多预存下一拳。
 function advancePunch18(dt){
  jab16.ms+=dt*(fast25?arena.punchCycle18/fx25.fastCycle22:1)
  if(jab16.ms+1e-7<arena.punchCycle18)return false
  const old=jab16
  jab16=null
  if(old.extra29){
    const m=old.extra29
    if(openWith23(m.key)){
     if(!m.down)arena.up(m.key)
     if(old.down)arena.down('j')
    }else if(old.down&&move25?.melee29)move25.follow={key:'j',down:true,heldOnly:true}
  }else if(old.down||old.next)punch16(1-old.side,old.down,Math.max(0,old.ms-arena.punchCycle18))
  return !!active
 }

 function safe29(){
  return !held&&!document.hidden&&!shoe20&&!freeAuto&&freeCup<0&&playhead>=first&&playhead<finalCue&&!(canKick05&&clock-canKick05.at<10)
 }
 function startMove29(kind,age=0,follow=null){
   freeMode()
   const d=kind==='空抓'?fx25.times29.抓举:fx25.times29[kind]
   move25={melee29:true,kind,t:age,d,cel:fx25.cel29(kind,age),link:false,follow}
   jab16=null;walkTime=0;clearStride16()
   if(kind!=='回身')arena.foley23(kind==='空抓'?'air':'swipe',roadSide25(),kind==='空抓'?.58:1)
   poseKey=''
   drawStreet18(-1,-1,clock);matchBody16(actorX,actorY);sunlight05.hero(actorX,actorY)
   cues()
 }
 function endMove29(a){
   move25=null;poseKey=''
   const next=a.follow
   if(next){
    if(next.key==='j')punch16(0,next.down)
    else if(openWith23(next.key)&&!next.down)arena.up(next.key)
   }
   if(!active&&!move25&&!jab16){
     drawStreet18(-1,-1,clock);matchBody16(actorX,actorY);sunlight05.hero(actorX,actorY)
   }
 }
 function moveStep29(a,dt){
   const before=a.t,k=a.kind,prev=a.cel
   a.t+=dt
   const spent=limit=>Math.max(0,Math.min(limit,a.t)-Math.min(limit,before))
   let dx=0,dy=0
   if(k==='肘击')dx=dir*.58*spent(214)
   if(k==='冲旋'||k==='回旋'){
    const u=+(keys.has('KeyD')||keys.has('ArrowRight'))-(keys.has('KeyA')||keys.has('ArrowLeft'))
    const v=+(keys.has('KeyS')||keys.has('ArrowDown'))-(keys.has('KeyW')||keys.has('ArrowUp'))
    if(u||v){
     const step=(k==='冲旋'?.56:.34)*spent(a.d)/Math.hypot(u,v)
     dx=u*step;dy=v*step*.5;a.steered=true
    }else if(k==='冲旋'&&!a.steered)dx=dir*.56*spent(220)
   }
   const link=a.link&&fx25.link29(k)
   if(link&&a.t>=link[1]){
    startMove29(link[0],Math.max(0,a.t-Math.max(before,link[1])),a.follow)
   }else if(a.t+1e-7>=a.d){
    if(k==='挑升'||k==='下拍'||k==='回旋'||k==='冲旋')startMove29('回身',Math.max(0,a.t-a.d),a.follow)
    else endMove29(a)
   }else{
    a.cel=fx25.cel29(k,a.t)
    if(a.cel!==prev)poseKey=''
   }
   return dx||dy?{dx:1.095*dx,dy:1.095*dy}:null
 }
 function queueMove29(k){
   const a=move25
   if(!a?.melee29)return false
   if(k==='k'){
     if(stepDelay23<=1e-5){move25=null;stepIn23();cues()}
   }else if(k==='l'&&fx25.link29(a.kind)){
     a.link=true
   }else if(k===' '){
     roadCast25()
   }else if(['j','l','u'].includes(k)){
     a.follow={key:k,down:true}
   }
   return true
 }
 function openWith23(k){
   if(!safe29())return false
   if(queueMove29(k))return false
   if(jab16){jab16.extra29={key:k,down:true};return false}
   if(step23&&step23.t<125){step23.jab=false;step23.extra29={key:k,down:true};return false}
   if(step23){step23=null;poseKey=''}
   const turn=+(keys.has('KeyD')||keys.has('ArrowRight'))-(keys.has('KeyA')||keys.has('ArrowLeft'))
   if(turn)dir=turn
   const grab=k==='u',run=!grab&&input16.run
   const pick=[]
   for(const p of walkingCast26()){
     const side=p.id===11
     if(p.id===35||p.node.style.display==='none'||p.drawX==null)continue
     if(side?grab||cameo16.at!==null||done.has(5):!streetFoe06(p)||done.has(p.band))continue
     const swing=p.node.dataset.life16==='swing'
     if(grab&&(p.id===36||swing))continue
     const dx=p.drawX-actorX,x=Math.abs(dx),y=Math.abs(p.drawY-actorY)
     const range=grab?166:side?180:run&&dx*dir>0?314:230
     if(x>range||y>(grab?59:swing?208:side?109:85))continue
     pick.push({p,dx,cost:x+.72*y+(dx*dir<0?76:0)})
   }
   const target=pick.sort((a,b)=>a.cost-b.cost)[0]
   if(target&&target.p.id!==11){
     if(run&&target.dx*dir>0&&join23(target.p,'')){arena.rush29();return true}
     return join23(target.p,k)
   }
   if(target){
     dir=target.dx>=0?1:-1
     Object.assign(cameo16,{at:clock-(timer<.60?1:0),away:false,look:dir,fly:dir*31})
   }
   startMove29(grab?'空抓':run?'冲旋':'挑升')
   return false
 }

 function punch16(side=0,down=true,ms=0){
  if(step23&&step23.t<125){step23.extra29=null;step23.jab=true;return}
  if(step23){step23=null;poseKey=''}
  if(shoe20||held||document.hidden||freeCup>=0||freeAuto||playhead<first||playhead>=finalCue||canKick05&&clock-canKick05.at<10)return
  if(jab16){jab16.down=true;jab16.next=true;return}
  const turn=+(keys.has('KeyD')||keys.has('ArrowRight'))-(keys.has('KeyA')||keys.has('ArrowLeft'))
  if(turn)dir=turn
  const picks=[]
  for(const p of walkingCast26()){
   if(p.id===35)continue
   const side=p.id===11
   if(side?cameo16.at!==null||done.has(5):!streetFoe06(p)||done.has(p.band))continue
   if(p.node.style.display==='none'||p.drawX==null)continue
   const x=p.drawX-actorX,dx=Math.abs(x),dy=Math.abs(p.drawY-actorY)
   const sitting=p.node.dataset.life16==='swing'
   const range=p.id===35?272:p.id===36?258:side?180:input16.run&&!sitting&&dy<=65&&x*dir>0?267:187
   if(dx>range||dy>(sitting?208:side?109:p.id===36||p.id===35?128:94))continue
   picks.push({p,x,score:dx+.72*dy+(x*dir<0?76:0)})
  }
  const target=picks.sort((a,b)=>a.score-b.score)[0]
  if(target&&target.p.id!==11){
   const elbow=input16.run&&dir*(target.p.drawX-actorX)>0&&target.p.node.dataset.life16!=='swing'
   if(join23(target.p,elbow?'':'j')){
     if(elbow)arena.elbow23()
     if(!down)arena.up('j')
   }
   return
  }
  if(!target&&input16.run){startMove29('肘击',0,down?{key:'j',down:true,heldOnly:true}:null);return}
  freeMode()
  if(target){
   dir=target.x>=0?1:-1
   Object.assign(cameo16,{at:clock-(timer<.60?1:0),away:false,look:dir,fly:dir*31})
  }
  jab16={side,ms,down,next:false,reach:target?R.cap(Math.abs(target.x)-138,0,59):0}
  clearStride16();walkTime=0
  arena.swing18()
  drawStreet18(-1,-1,clock);matchBody16(actorX,actorY)
 }
 const near21=z=>{
   if(z.tea21===0)return actorX>=1740&&actorX<=2304&&Math.abs(z.y-actorY)<=124
   return Math.abs(z.x-actorX)<=z.r&&Math.abs(z.y-actorY)<=z.depth
 }
 const travel=(x,y=R.tourY(x))=>{
  if(invite30.on())invite30.clear()
  forward30.reset()
  clearRoad25()
  camera23=null;if(photo23)photo23.at=-1e8;album23.hidden=true
  lip27=null
  x=limit21(x,x)
  clearStride16();jab16=null
  if(cameo16.at!==null){cameo16.away=true;cameo16.at=-1e6}
  resetAlley02();alley02.leave=false;tin05.reset()
  held03=null;rally03=-1e6
  parkTalk01=wait05=null
  if(dragonJump)beckon05(null);dragonJump=null;by('hero').style.visibility=''
  for(const p of people){p.slide05=null;p.motion36=p.take05=null;p.sidestep=p.returning=null;p.stepY=p.lean=0;p.clearAt02=null;p.shop16=null}
  keys.clear();carry=null;look=0;dir=1;freeAuto=false;freeCup=-1;walkTime=0;timer=0
  let i=film.findIndex(a=>a[0]>=x)
  paint16.resetCourt06();jumping02=true;try{seek16(first+Math.max(0,i));freeMode()}finally{jumping02=false}freeCup=-1;if(x<1425)stopCup=false
  takeHero(x,y,-1,-1,stopCup,clock)
  bar()
 }

