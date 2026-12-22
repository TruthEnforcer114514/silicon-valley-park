Object.defineProperty(window,"apricotBook06",{get:function gallery(){
 const acc=[]
 const series=(name,n,ms,render)=>acc.push({name,ms:Array.isArray(ms)?ms:Array(n).fill(ms),frames:Array.from({length:n},(_,i)=>render(i))})
 const raw=(key,i,extra={})=>C6.pick({look:-1,id05:36,ink36:i,...extra},key,i,0)
 const motion=(name,key,beat)=>series(name,C6.phases[key].length,beat,i=>raw(key,i))
 motion('街头翻页','street',116)
 motion('抱书','idle',[520,455,380,54,84,166,186,235])
 motion('触手移步','carry',62)
 motion('起腕','wind',62)
 motion('横抽','live',[40,40,37,56,48,39,40,40])
 motion('收腕','recover',60)
 for(let a=1;a<4;a++){
  const times=sets05[a].flatMap(b=>ticks05[b])
  series(['','低扫上挑','斜冲回抽','虚晃突刺下砸'][a],times.length,times,i=>bookStage05(36,'chain',i,a))
 }
 motion('守书','guard',31)
 motion('破防','break',90)
 motion('低头震开','ring',80)
 motion('闪袭','speed',42)
 series('持书受击',6,[34,42,46,52,68,134],i=>raw(...[['hitA',0],['hitB',0],['loft',0],['stagger',1],['stagger',2],['idle',0]][i]))
 series('落膝起身',9,[33,31,34,36,68,47,38,35,90],i=>C6.kneel([0,33,64,98,134,202,249,287,322][i]))
 series('安全对齐命中',6,[48,48,48,48,48,430],i=>raw('idle',0,{ko09:i}))
 series('叹息之墙沉脸',8,51,i=>C6.shade(i))
 const ages=[0,35,42,72,84,108,126,147,168,189,210,235,252,283,294,335,378,390,420,446,497,502,565,625,680,734,758,782,807,832,858,884,910,938,964,990,1015,1040,1064,1080]
 series('注射掉书',ages.length,ages.map((v,i)=>(ages[i+1]??1370)-v),i=>{
  const age=ages[i],f=Math.min(14,4+Math.floor(age/38)),enemy=C6.needle(age)
  const v=syringe09({s:{flipped:true,cy:0},cx:0,ms:age+250,change:0,hero:'',enemy})
  return enemy+g('scale(1.055)',stumble09.book(f,-[0,3,9,18,30,38,42,47,51,53,54][f-4]))+g('scale(1.25)',v.fx)
 })
 series('垂手与提领',9,100,i=>i===0?C6.loose('break',0):g('translate(2 17) rotate('+[-4,-1,2,4,3,1,-2,-4][i-1]+' 0 -156)',C6.loose('held',i-1)))
 series('提起连打',10,[68,45,54,85,34,50,63,55,58,112],i=>C6.loose('held',i,i))
 for(const empty of [true,false]){
  const t=stumble09.times,n=t.length-1
  series(empty?'空手败走与伏地':'落书败走与伏地',n+11,t.slice(1).map((u,i)=>u-t[i]).concat([42,41,42,42,41,42,42,41,42,42,400]),i=>{
    const d=stumble09.pose(Math.min(n,i))
    return tr(85-d,0,i<n?C6.stumble(i,empty):C6.ground(i-n,empty))
  })
 }
 series('空手垂臂',8,140,i=>C6.loose('break',i))
 return acc
}})
function warn12(q,kind){
 const def=action05(q,kind)
 q.kind=kind;q.look=kind==='call'&&q.x>986?1:kind==='call'&&q.x<94?-1:side12(q);q.aim=x;q.base=q.x;q.baseZ=q.z
 q.lastTry=world;q.walk=false;if(q.id05===36){q.connected09=false;q.landing30=false}
 state12(q,'wind')
 if(hands12.includes(kind))gate=def.wind+def.live+120
 beginArms05(q)
}
function commit12(q){
 state12(q,'live')
 const dir=q.look
 if(q.kind==='card'){
   shots.push({t:0,home:false,owner05:q.id05,dir,x:q.x+dir*68,y:q.z-102*scale15,z:q.z,speed:action05(q,'card').speed,hit:new Set()})
   sound(-1)
 }
 if(q.kind==='call'){
   q.called=true;launchFlare12(q)
 }
 if(q.kind==='punch'&&!(synced05(q)&&q.chain05)||q.kind==='dive')sound(-1)
}
function attach12(q){
 if(perfect19(q)||shieldTime||act69?.kind==='家传'||spin73(act69?.kind))return
 let used=onLeg12().map(a=>a.hook)
 if(used.length>=2)return
 q.hook=used.includes(-q.look)?q.look:-q.look
 state12(q,'latch');q.look=-q.hook
 movable12(q,x+q.hook*82,y)
 tone12(500,250,.14)
}
function tickMove12(q,dt){
 if(running05(q))return tickChain05(q)
 if(roda01(q)&&q.dance01?.move&&(q.state==='wind'||q.state==='live')){
  if(q.dance01.burst20)q.t+=dt*.25
  return rodaTick01(q)
 }
 let s=q.state
 const def=action05(q,q.kind)
 if(s==='wind'){
   if(q.t>=def.wind)commit12(q)
   return
 }
 if(s==='latch'){
   q.x=x+q.hook*82;q.z=y;q.y=q.z
   if(q.t>=3650||evading()){
     movable12(q,x+q.hook*134,y);stop12(q,'down',680);session.escaped++
   }
   return
 }
 if(s==='live'){
   const r=clamp(q.t/def.live,0,1),k=q.kind
   if(q.id05===36&&apricotBusy05(q))q.used=true
   let dist=({punch:33,shield:76,dive:292,leg:164})[k]||0
   if(dist&&q.id05!==36)movable12(q,q.base+q.look*dist*(k==='dive'?r:ease(r)),q.baseZ)
   const delta=(x-q.x)*q.look
   if(dist&&!q.used&&(q.id05!==35||r>=.26)&&(q.id05!==36||(r>=.25&&r<.75&&!apricotBusy05(q)))&&Math.abs(y-q.z)<=def.depth&&(q.id05===36?delta>=0&&delta<=(typeof range08==='function'?range08(r):reach36(r)):delta>=-20&&delta<=({punch:107,dive:112,leg:90,shield:126})[k])){
     q.used=true
     if(k==='leg'){q.latchAt05=q.t;attach12(q);if(q.state==='latch')return}
     else{
       let landed=hurtWhale12(q.look,styles12[k][0]);if(q.id05===36){q.connected09=landed;if(landed)flashWhip05(q,r)}
       if(landed&&k==='shield'&&[13,18,24,30].includes(q.id05))q.press03={x:q.x+(delta-41)*q.look,y:q.z-({13:55,18:60,24:67,30:69}[q.id05]),start:clock,dir:q.look}
       if(landed&&k==='dive')q.slide05=true
     }
   }
   if(r>=1){
     if(k==='leg'||k==='dive'){stop12(q,'down',def.end);q.recover05=true}
     else stop12(q,'recover',wrist30(q,def.end))
     q.delay=k==='card'?680:270
   }
 }
}
function think12(q,dt,extra30=0){
 if(q.role==='dummy')return
 q.walk=false
 if(muted09(q))return
 if(duel?.i===13&&duel.q===q)return dragonWalk05(q,dt)
 if(roda01(q))return approach01(q,dt)
 const k=type12(q),def=action05(q,k),dir=side12(q),gap=Math.abs(q.x-x),zDiff=y-q.z
 q.look=dir
 if(q.delay>0){q.delay-=dt;return}
 if(k==='call'&&world<q.rearm)return
 let near=gap<=(synced05(q)?169:def.range)
 let tracks=hands12.includes(k), lane=Math.abs(zDiff)<(k==='call'?999:19)
 if(near&&lane&&(!tracks||gate<=0)&&!(k==='card'&&shots.some(s=>!s.home))){
   warn12(q,k);return
 }
 if(q.id05===36&&apricotMirror09(q))return
 let move=def.walk*(dt+extra30),u=0,v=0
 const wait=tracks&&gate>0
 const aim=wait?(k==='dive'?291:186):k==='card'?425:Math.max(85,def.range-28)
 if(Math.abs(zDiff)>6)v=Math.sign(zDiff)*Math.min(Math.abs(zDiff),move*.65)
 if(gap>aim+12)u=move*dir
 if(gap<aim-14&&wait)u=-move*dir*.55
 if(k==='card'&&gap<295&&!lane)u=-move*dir*.72
 // 身位拥挤时让准备进攻的先走，其他人让出同一排。
 for(const a of free12()){
   if(a===q||a.state==='latch'||a.state==='down'||a.lift>40)continue
   if(Math.abs(a.z-q.z)<60&&Math.abs(a.x-q.x)<119){
     if(a.state==='ready'&&a.id>q.id&&!wait)continue
     if(Math.abs(a.x-x)<gap){u=-move*.63*dir;v=(q.z>345?-1:1)*move*.34}
   }
 }
 if(Math.abs(u)+Math.abs(v)>0){
   const px=q.x,pz=q.z;movable12(q,q.x+u,q.z+v)
   q.walk=Math.abs(px-q.x)+Math.abs(pz-q.z)>.01;q.pace+=Math.abs(px-q.x)+Math.abs(pz-q.z)*1.6
 }
}
// 入场位移实实在在走过场地，受击盒、阴影和脚底同步。不会把画面外的人送到拳头下。
function walkIn26(q,dt){
 const {tx,tz}=q.place26,dx=tx-q.x,dz=tz-q.z
 const len=Math.hypot(dx,1.42*dz)
 const step=Math.min(len,dt*(q.first26?.38:.284))
 q.walk=step>0;q.pace+=step;q.delay=Math.max(0,q.delay-dt)
 if(len<=step+.001){
   q.x=tx;q.z=q.y=tz;q.place26=null
 }else{
   q.x+=dx*step/len;q.z+=dz*step/len;q.y=q.z
 }
 if(Math.abs(dx)>.5)q.look=Math.sign(dx)
 if(!q.place26||q.first26)q.look=side12(q)
}
function update12(dt,wd,slow30){
 if(stopped12())return
 const lead30=slow30&&canChase30(duel?.q)?clamp(clock-dt+slow30-born-chaseDelay30,0,slow30):0
 const bodyMs30=wd+lead30*(1-dilation),rushMs30=bodyMs30+lead30*(whipRate30-1)
 gate=Math.max(0,gate-rushMs30)
 if(banner&&(banner.left-=dt)<=0)banner=null
 stiff=Math.max(0,stiff-dt);shieldTime=Math.max(0,shieldTime-dt)
 if(clock-last>950)combo=0
 if(stiff>0)restartIdle()
 stepFlare12(wd,dt);stepRoster27(wd);stepDrops14(wd);tickShot12(wd)
 for(let q of [...team]){
  if(q.idle27&&(q.walk||q.kind||q.state!=='ready'||q.hitCount))q.idle27=null
  if(q===carried||q.landed19)continue
 if(roda01(q)&&q.state==='evade02'){leap02(q,wd);continue}
  if(q.perch07){
   if(world<q.perch07.wait+q.perch07.ms)continue
   q.perch07=null;q.look=side12(q)
  }
  if(q.ticket30&&q.state==='wind'&&q.kind==='call')continue
  if(q.place26&&q.state==='ready'){walkIn26(q,wd);continue}
  if(q.place26)q.place26=null
  if(q.fall17){moveKO19(q,wd);continue}
  if(q.state==='toss'){moveToss14(q,wd);continue}
  if(q.state==='enter'){runIn12(q,wd);continue}
  const fast30=lead30>1e-6&&q===duel.q
  const bodyStep30=fast30?bodyMs30:wd,turn30=fast30?rushMs30:wd
  q.age+=bodyStep30;q.t+=q.state==='ready'||q.state==='wind'||q.state==='live'?turn30:bodyStep30;q.glint=Math.max(0,(q.glint||0)-dt)
  q.faceTime=Math.max(0,q.faceTime-dt)
  if(q.lift||q.v)[q.lift,q.v]=rackArc(q.lift,q.v,bodyStep30/1000)
  if(q.outZ26)q.z=clamp(q.z+q.outZ26*bodyStep30/1000,267,418)
  q.y=q.z-q.lift
  if(q.push){movable12(q,q.x+q.push*bodyStep30/1000,q.z);q.push*=Math.exp(-bodyStep30/225);if(Math.abs(q.push)<5)q.push=0}
  if(q.state==='out'){if(!q.lift&&q.v<=0)ground19(q);continue}
  if(q.state==='hit'){
    q.stun=Math.max(0,q.stun-bodyStep30)
    if(q.lift)continue
    if(q.fall){stop12(q,'down',q.fall);q.fall=0}
    else if(!q.stun)state12(q,'ready')
    continue
  }
  if(fast30&&synced05(q)){
   if(q.state==='recover'&&q.t>=reel30)state12(q,'ready')
   if(q.state==='ready'){q.delay=0;gate=0}
  }
  if(q.state==='down'||q.state==='recover'){
    if(q.t>=q.until){state12(q,'ready');q.look=side12(q);q.delay=Math.max(185,q.delay)}
    continue
  }
  if(q.state==='ready'){const prev=q.pace;think12(q,turn30,fast30?lead30*(catchRate30-whipRate30):0);if(q.id05===36)carryStep09(q,q.pace-prev)}
  else tickMove12(q,turn30)
 }
 if(session.phase!=='fight')return
 // 最后一人先落地，再结算。世界减速时也要走完抛物线。
 if(duel?.i===15&&!duel.q.hp){
   if(!duel.hope09)return
   settleHope09(duel)
   return
 }
 if(!reserve27.length&&!flare12?.pending&&!team.some(q=>q.hp>0||q===carried)){
   shots=[]
   const airborne=team.some(q=>q.state==='out'&&!q.landed19)
   session.wait=airborne?0:session.wait+dt
   if(!airborne&&session.wait>=(duel?.i===13?280:460)&&team.every(q=>q.landed19)){
     if(practice12()){
       session.wait=0
       let side=x>540?-1:1
       const mode=$('play').value
       spawn12(mode,clamp(x+side*({card:433,dive:306,leg:187,call:340}[mode]||151),70,1010),y,650)
     }else if($('play').value==='mix'&&session.room<2)end12('next')
     else end12('won')
   }
 }
}


