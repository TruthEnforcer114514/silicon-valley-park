function dragonWalk05(q,dt){
 const b=duel,a=act69?.kind==='家传'?act69:null
 q.walk=false
 const gap=Math.abs(x-q.x)
 if(b.open)return
 if(b.drift22){
  // 用走步原画错开半个身位。脚底碰撞仍然有效，受击不加无敌帧。
  const step=b.drift22,gapZ=step.z-q.z
  const dz=clamp(gapZ,-.16*dt,.16*dt),Z=q.z+dz
  if(Math.abs(gapZ)<.15||remaining||behind22(q)||syncPair08(q)||free12().some(a=>a!==q&&Math.abs(a.x-q.x)<78&&Math.abs(a.z-Z)<30&&Math.abs(a.z-Z)<Math.abs(a.z-q.z)))b.drift22=null
  else{
   movable12(q,q.x,Z);q.walk=true;q.pace+=Math.abs(dz)*1.4
   return
  }
 }
 if(behind22(q)){
  if(b.turn22==null)b.turn22=world
  if(world-b.turn22<(remaining?360:150))return
  pivotDragon30(b)
 }
 b.turn22=null
// 接近后保持接掌距离，让三位同伴负责进攻。
 if(b.stroll07&&(a||b.open||remaining))b.stroll07=false
 if(b.stroll07){
  if(gap>75)b.side=Math.sign(q.x-x)
  q.look=-b.side
  // 按着拳向后退时让出距离。松手或改变方向便照常踱步。
  if(keys.has('j')&&(+keys.has('d')-keys.has('a'))===-b.side)return
  if(clock-b.parry<160||syncPair08(q))return
  const dx=-b.side*Math.max(0,gap-b.arrive07),dz=y-q.z
  const length=Math.hypot(dx,dz)
  if(length<.05)return
  const rev=clamp((world-65)/175,0,1),pace=Math.min(length,dt*.105*rev*Math.min(1,.22+length/31))
  if(!pace)return
  const X=clamp(q.x+dx*pace/length,75,1005),Z=clamp(q.z+dz*pace/length,267,418)
  for(const t of free12())if(t!==q&&t.lift<=42&&t.state!=='down'&&Math.abs(t.z-Z)<28&&Math.abs(t.x-X)<79&&Math.hypot(t.x-X,t.z-Z)<Math.hypot(t.x-q.x,t.z-q.z))return
  const travel=Math.hypot(q.x-X,q.z-Z)
  q.walk=travel>.01;q.pace+=travel;movable12(q,X,Z);return
 }
 if(a){
  if(b.pair!==a){b.pair=a;b.side=Math.sign(q.x-x)||b.side}
  q.look=-b.side
  if(a.t>=900){brace23(b,q,a);return}
 }else{
  b.pair=null
  if(gap>75)b.side=Math.sign(q.x-x)
  q.look=-b.side
  const striking=(keys.has('j')||queued||latched||beat)&&gap<=364&&Math.abs(y-q.z)<=27
  if(!remaining&&!b.open&&striking&&facing*(q.x-x)>0&&Math.abs(q.z-y)<=45)return
  if(clock-b.parry<160||syncPair08(q))return
 }
 const step=dt*(a ? .31 : .119),dz=y-q.z,dx=x+b.side*(a?dragonReach05():remaining?241:284)-q.x
 const mx=Math.abs(dx)>(a?1:19)?clamp(dx,-step,step):0
 const mz=Math.abs(dz)>(a?1:10)?clamp(dz,-step*.8,step*.8):0
 const X=clamp(q.x+mx,75,1005),Z=clamp(q.z+mz,267,418)
 if((X-x)*b.side<78&&Math.abs(X-x)<=gap)return
 for(const t of free12()){
  if(t===q||t.lift>42||t.state==='down')continue
  if(Math.abs(t.z-Z)<(a?16:34)&&Math.abs(t.x-X)<84&&Math.hypot(t.x-X,t.z-Z)<Math.hypot(t.x-q.x,t.z-q.z))return
 }
 const travel=Math.hypot(q.x-X,q.z-Z)
 q.walk=travel>.02;q.pace+=travel;movable12(q,X,Z)
}
function fallApart26(q,side,used,i){
  q.v=Math.max(q.v,345+i*62)
  const air=(q.v+Math.sqrt(q.v*q.v+2*gravity*Math.max(0,q.lift)))/gravity
  const drag=.225*(1-Math.exp(-air/.225))
  let best=Infinity,dx,dz
  for(const h of [54,112,169,232,-69,-142,-212])for(const v of [0,-52,52,-99,99]){
    const u=clamp(q.x+h*side,110,966),w=clamp(q.z+v,271,412)
    let score=Math.abs(u-q.x)+1.36*Math.abs(w-q.z)+(h<0?35:0)
    for(const [a,b] of used)score+=Math.max(0,1-Math.hypot((u-a)/176,(w-b)/68))*920
    if(score<best){best=score;dx=u-q.x;dz=w-q.z}
  }
  used.push([q.x+dx,q.z+dz])
  q.push=dx/drag;q.outZ26=dz/air;q.look=-(Math.sign(dx)||side)
}
function collapse26(b){
 if(!b||b.i!==13||b.q.hp||b.fell26)return
 b.fell26=true
 release('j');queued=false;pending69=reserve23=null
 shots=[];follow=connect14=flare12=null
 const used=[[x,y],[clamp(b.q.x+b.q.push*.16,80,1000),b.q.z]]
 for(const [i,q] of b.aides.entries()){
   if(!q.hp)continue
   q.hp=0;q.linked26=false;q.grabbable=false;q.zero23=clock;session.kills++
   if(carried===q){
     release12(true)
     continue
   }
   if(q.state==='latch'){q.x=x+q.hook*82;q.y=q.z=y}
   q.throw14=q.perch07=q.place26=null
   q.walk=false;q.kind='';q.fall=q.stun=0;q.faceTime=126
   q.hitCount++;q.face=i%2?3:1
   const dir=Math.sign(q.x-b.q.x)||(i%2?1:-1)
   fallApart26(q,dir,used,i);state12(q,'out')
 }
 playSfx23('heavy',b.q.x/1080,.64,.86)
 paint()
}
function dragonTick05(b){
 const q=b.q
 if(!q.hp){
   if(q.landed19&&b.ground<0)b.ground=clock
   return
 }
 // 只在换词时决定是否续唱。松键要念完本句，下一次连打等「哈希」合上。
 const {k}=dragonBeat05()
 if(k!==b.lyric09){
  b.lyric09=k
  if(k>b.chorusEnd09&&clock-b.lastPalm09<=cycle*1.7){
   if(k===b.chorusEnd09+1)b.chorusEnd09=k+2
   else if(k%3===2)b.chorusEnd09=k+3
  }
 }
 if(b.open&&!remaining)closeGuard22(b)
}

;
