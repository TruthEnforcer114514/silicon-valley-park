function p3Entry30(){
 let d=null
 const read=()=>d&&({ms:d.ms,walk:d.walk,frame:d.f,foot:d.foot})
 const clear=()=>{d=null;poseKey='';by('movie').removeAttribute('data-letter30')}
 const kinds=new Set(['KeyD','KeyA','KeyW','KeyS','ArrowRight','ArrowLeft','ArrowUp','ArrowDown','KeyJ'])
 function key(e){
   if(!d||e.ctrlKey||e.altKey||e.metaKey)return false
   if(kinds.has(e.code)){
     if(e.type==='keyup')d.held.delete(e.code)
     else if(!e.repeat)d.held.add(e.code)
   }else if(e.code==='KeyV'&&e.type==='keydown'&&!e.repeat){soundOn=!soundOn;arena.soundOn(soundOn)}
   e.preventDefault();e.stopImmediatePropagation();return true
 }
 function begin(ax,ay){
   if(d)return true
   if(active||!done.has(14)||done.has(15)||playhead<first||playhead>=finalCue||mode!=='walk'||departure16||crossing21||ending||freeCup>=0||freeAuto)return false
   if(step23||move25||jab16){
     // 已经起手的操作演完，越线后不再续接空挥。
     releaseChain18();return false
   }
   const p=people.find(v=>v.id===36)
   if(!p||ax>p.x-270)return false
   const gx=p.x-522,gy=p.y
   const dist=Math.hypot(gx-ax,(gy-ay)*1.25)
   const walk=Math.max(12,Math.round(dist/300*HZ))*1000/HZ
   d={ax,ay,c0:cam,gx,gy,dist,walk,p,at:clock,ms:0,f:-100,foot:0,body:-1,held:new Set([...keys].filter(c=>kinds.has(c))),fast:fast25}
   forward30.reset()
   clearRoad25();clearStep23();clearStride16();keys.clear();timer=walkTime=0
   p.take05=p.motion36=null;p.lean=0;p.side=1;dir=1;look=0;poseKey=''
   desk.classList.add('hide');cueOff();tick(0)
   return true
 }
 function cueOff(){
   monitor.hidden=help.hidden=editor.hidden=true;keys05('')
   ui('parkPanel','');ui('parkSlip','');ui('parkGuide','')
 }
 function draw(f,walk){
   const body=f>=20&&f<56?f:-1
   if(body<0){
     drawStreet18(walk,-1,clock,true)
   }else if(d.body!==body){
     const frame=showHands30(f)
     poseKey='p3.'+f
     // 独立挂一格，避免修改正常走路原画缓存里的节点。
     walkCel23(null,O(4,0,71,8,'#20234036')+'<g id="lightBody05" stroke-linejoin="round" stroke-linecap="round"><g id="groundPose16">'+frame+'</g></g>')
   }
   d.body=body
   place05(actorX,actorY,cam)
   sunlight05.hero(actorX,actorY)
 }
 function tick(dt){
   if(!d||held)return
   const old=d.f,prior=clock
   const t=d.ms=Math.min(d.walk+2500,d.ms+Math.max(0,Math.min(120,dt)))
   const a=Math.min(1,t/d.walk)
   const u=a<.8?a/.9:1-(1-a)*(1-a)/.36
   const f=d.f=Math.floor((t-d.walk)*HZ/1000+1e-6)
   const dist=d.dist*u
   clock=d.at+Math.floor(t*HZ/1000+1e-6)
   actorX=d.ax+(d.gx-d.ax)*u;actorY=d.ay+(d.gy-d.ay)*u
   cam=d.c0+(exit26(11)-1196-d.c0)*u
   crossed27(actorX)
   const foot=Math.floor((dist+24)/72)
   if(foot>d.foot){
     d.foot=foot
     if(soundOn)arena.foot23('shoe',(actorX-cam)/1280,false,foot%2,true)
   }
   if(soundOn){
     if(old<9&&f>=9)arena.foley23('air',.72,.94,.83)
     if(old<18&&f>=18)arena.foley23('swipe',.72,.64,1.14)
     if(old<46&&f>=46)arena.track06.touch30((t-d.walk)/1000-2)
     if(old<52&&f>=52)arena.foley23('air',.72,.47,.96)
   }
   const step=f<0?Math.floor(dist/12):-1
   draw(f,step)
   if(prior!==clock||old===-100||old!==f){
     elapsed+=Math.max(0,clock-prior);sceneClock=clock
     by('movie').dataset.letter30=String(f)
     scenery(clock/HZ);render(clock/HZ)
   }
   if(f<60)return
   const meet=d;clear()
   timer=0;walkTime=0;look=0
   const k=film.findIndex(a=>a[0]>=actorX-.5)
   playhead=first+(k<0?film.length-1:k)
   drawStreet18(-1,-1,clock);place05(actorX,actorY,cam);sunlight05.hero(actorX,actorY)
   // 沿用真正落脚处。排字结束后才由 AI 自己接近。
   fast25=meet.fast
   engage(meet.p,false,false,invite30)
   if(!active)return
   for(const code of meet.held){
     const k=gameKey({code})
     if(['a','s','d','w'].includes(k)){active.movement.add(code);arena.down(k)}
     else if(k==='j')arena.down(k)
   }
 }
 return {on:()=>!!d,read,tick,key,begin,clear,cueOff,blur:()=>d?.held.clear(),frame:()=>d?.f}
}
