 // 脚底以同一份世界落点生成，避免战斗层再次从桶上跳下。
 function landAlley02(){
   // 从售票站回来时鲸鲸站在右边，白龙在桶前落地，黑龙和蓝龙分守两翼。
   const back=actorX>24300
   const hx=back?actorX-78:actorX+R.cap(95-(actorX-23840)*.32,55,99)
   const {zoom,lane}=foot16(hx,actorY)
   const hy=lane+351*zoom
   const ids=[21,3,22,23],depths=[351,274,386,395]
   const offsets=back?[-285,-139,-474,186]:[285,139,-186,474]
   const land=ids.map((id,j)=>[hx+offsets[j],lane+depths[j]*zoom])
   const looks={},feet={}
   const routes=ids.map((id,j)=>{
     const [x,y]=land[j],sx=x+(back?[-76,-72,-89,79]:[R.cap(24308-x,45,88),72,-89,79])[j],sy=y-[69,33,80,83][j]
     const toFoot=(X,Y)=>[(X-24190)/.89,(Y-369)/.89,zoom*.8/.89]
     looks[id]=x>hx?-1:1
     feet[id]=toFoot(x,y)
     return {id,x,y,sx,sy,toFoot,start:[98,119,105,110][j],end:[181,178,173,184][j]}
   })
   return {feet,land,looks,depth:depths[0],hx,hy,x:actorX,y:actorY,cam,aim:hx-(back?791:489),routes}
 }
 function approachAlley27(d,t){
   const m=d.layout
   // 起落各用六分之一程缓进、缓出。中段按实际脚程换步，位置由时间连续插值。
   const along=(a,b)=>{
     const u=R.cap((t-a)/(b-a),0,1)
     return u<1/6?3.6*u*u:u>5/6?1-3.6*(1-u)*(1-u):1.2*u-.1
   }
   const blend=R.smooth(R.cap((t-9)/165,0,1))
   cam=m.cam+(m.aim-m.cam)*blend
   const u=along(102,182)
   actorX=m.x+(m.hx-m.x)*u;actorY=m.y+(m.hy-m.y)*u
   const dist=Math.hypot(actorX-m.x,actorY-m.y)
   const walk=u>0&&u<1
   if(t>=102)drawStreet18(walk?Math.floor(dist/6):-1,-1,clock,true)
   if(walk&&Math.floor((dist+27)/36)>(d.step27||0)){
     d.step27=(d.step27||0)+1
     if(soundOn)arena.foot23('shoe',(actorX-cam)/1280,false,d.step27%2,true)
   }
   place05(actorX,actorY,cam)
   d.feet27={};d.walk27={}
   for(const r of m.routes){
     const v=along(r.start,r.end)
     const x=r.sx+(r.x-r.sx)*v,y=r.sy+(r.y-r.sy)*v
     d.feet27[r.id]=v===1?m.feet[r.id]:r.toFoot(x,y)
     if(v>0&&v<1)d.walk27[r.id]=Math.hypot(x-r.sx,y-r.sy)
   }
 }
 function notice02(kick){
  if(dragonJump||active||done.has(13)||playhead<first||playhead>=finalCue||freeAuto||freeCup>=0)return
  freeMode()
  jab16=null
  const state=alleyState02()
  dir=kick?canKick05.face:(actorX<24190?1:-1)
  dragonJump={p:people.find(p=>p.id===21),at:clock,ms:0,jump:-1,look:actorX<24190?-1:1,pose:false,held:new Set(keys),
   kick,from:state.f,stop:kick?-1:0,layout:landAlley02(),duration:(kick?338:298)*1000/60}
  if(fast25||fade25)wipeBack25()
  keys.clear();timer=0;walkTime=0
  if(kick)cue('踢罐头')
  stamps.add(closest())
  takeHero(actorX,actorY,-1,-1,stopCup,clock)
  render(clock/HZ);soundAlley02(alleyState02());cues()
 }
 function playTin06(dt){
  const d=dragonJump
  d.ms+=dt
  const step=Math.floor(d.ms*.06+1e-7)
  const elapsedTicks=Math.floor(d.ms*HZ/1000+1e-7)
  const gesture=d.ms-(d.kick?750:100)
  const prior=d.stop
  const elapsed27=step-(d.kick?40:0)
  const f=elapsed27<28?elapsed27:Math.max(28,elapsed27-52)
  if(f<0)alley02.elapsed=(alley02.elapsed+dt)%5000
  if(f>=0&&prior<0){
   d.from=alleyState02().f
   if(soundOn)arena.foley23('cut',.6,.71)
  }
  d.stop=f;d.jump=f-36
  if(soundOn){
   const side=R.cap((24190-cam)/1080,.06,.94)
   if(prior<97&&f>=97)arena.foley23('shoe',side,.83,.91)
   if(prior<135&&f>=135)arena.foley23('shoe',side,.46,1.09)
   if(prior<101&&f>=101)arena.foley23('ball',side,.62,.76)
   if(prior<108&&f>=108)arena.foley23('tin',side,.67,.88)
  }
  if(d.jump>=0)approachAlley27(d,d.ms*.06-(d.kick?128:88))
  const state=alleyState02()
  if(clock!==d.at+elapsedTicks){
   const age=clock-d.at
   clock=d.at+elapsedTicks;sceneClock=clock;elapsed+=elapsedTicks-age;music()
   if(!d.pose){
    dir=gesture>=0?-d.look:canKick05?.face??dir
    takeHero(actorX,actorY,-1,-1,stopCup,clock)
    if(gesture>=0)d.pose=true
   }else scenery(clock/HZ)
   render(clock/HZ)
  }else{
   paintParty02(by('mate21'),state)
   if(d.kick&&elapsedTicks>=16&&elapsedTicks<=24)tin05.show(clock,actorX,actorY,true,true,false)
  }
  if(gesture>=0&&gesture<1180)beckon05({look:d.look,ms:gesture})
  else if(gesture>=1180&&!d.finished){beckon05(null);d.finished=true}
  soundAlley02(state)
  if(d.ms+1e-6>=d.duration){
   quietAlley02()
   keepProps02()
   stopTin06(true)
   engage(d.p,false,false,canCall06,d.layout)
   if(active){
    for(const code of d.held){
     const key=gameKey({code})
     if(['a','s','d','w'].includes(key)){active.movement.add(code);arena.down(key)}
    }
     if(d.fast21!=null&&(d.held.has('Space')||d.duration-d.fast21<=150)){
     arena.down(' ');arena.up(' ')
    }
    if(d.held.has('KeyJ'))arena.down('j')
    panel(arena.status())
   }
  }
 }

