const rooms12=[
 {name:'左右夹击',px:427,list:[['punch',583,346,270],['dive',103,356,1340]],hint:'先手打断近身拳，留意身后的飞扑。'},
 {name:'拖住她',px:444,list:[['leg',651,347,210],['leg',174,359,1050],['card',941,315,1570]],hint:'被抱腿时点 L 清场。也能按 U 把它提起来。'},
 {name:'红色信号',px:255,list:[['shield',419,346,350],['call',737,346,450],['card',969,277,1690]],hint:'U 抢箱，J 扔向信号员。也可绕过盾牌打断呼叫。'}
]
rooms12.push({name:'小 小克 · 风车互伤',px:226,list:[['punch',387,346,740],['call',723,352,1070],['shield',946,277,1960]],hint:'U 抓人，按住 L 移动甩人。撞到双方掉血，松开 L 投出。'})
const hands12=['punch','dive','leg','shield']
let team,shots,carried,boxOwner,uid,session,shieldTime,stiff,banner,gate
const practice12=()=>!['mix','A','B','C','trio'].includes($('play').value)
const stopped12=()=>session.phase!=='fight'
const onLeg12=()=>team.filter(q=>q.state==='latch')
const free12=()=>team.filter(live12)
const speed12=()=>slip||spin73(act69?.kind)?1:[1,.53,0][Math.min(2,onLeg12().length)]
const recoil12=()=>stiff>0?-facing*12:0
const state12=(q,s)=>{q.recover05=false;q.state=s;q.t=0;q.used=false}
const type12=q=>q.role==='call'&&q.called||q.role==='shield'&&!q.box?'punch':q.role
const side12=(q)=>Math.sign(x-q.x)||q.look||-1
const live12=q=>!q.perch07&&(!q.place26||q.x>=68&&q.x<=1012)&&q.state!=='toss'&&q.hp>0&&q!==carried&&q.state!=='out'&&(q.state!=='enter'||q.x>=68&&q.x<=1012)
const stop12=(q,s,t=0)=>{state12(q,s);q.until=t}
function notify12(message,msec=1100){
 banner={message,left:msec}
}
const health27={"punch":92,"dive":96,"leg":76,"card":74,"call":84,"shield":108}
function spawn12(role,X,Z,delay){
 const origin27=castIds05[uid],hp=origin27&&health27[role]||attacks12[role].hp
 const q={role,x:X,z:Z,y:Z,lift:0,v:0,type:0,id:++uid,hp,max:hp,red08:false,look:Math.sign(x-X)||-1,box:false,guardHits:0,called:false,delay,age:999,pace:0,hitCount:0,step:0,push:0,lastTry:-9999,stun:0,faceTime:0,face:-1}
 q.id05=castIds05[q.id-1]||0;q.outfit=q.id05?(parkSkins[q.id-1]||houseLook13):'sailor';state12(q,'ready');team.push(q);return q
}
function round12(){
 $('floor19').replaceChildren();cacheArt12.clear();selectWhole13();connect14=null;drops14=[];team=[];shots=[];flare12=null;carried=boxOwner=flight69=null;uid=0
 reserve27=[];next27=0
 shieldTime=stiff=gate=0;banner=null
 time=combo=chain=ox=oy=phase=dx=dy=stride=freeze=0;last=-9999;fx=[];strikeCount=gripCount=0;restAt=-1
 sprinting=running=queued=false;slip=requestStep=beat=act69=pending69=null;held69=0;lock69=false;cel69='';facing=guard=1;turnAt=-Infinity;keys.clear()
 clearSprint();restartIdle();clean51()
 const mode=$('play').value,room=rooms12[session.room]
 x=practice12()?341:room.px;y=346
 session.phase='ready';session.wait=0
 if(practice12())spawn12(mode,({leg:537,dive:657,card:877,call:672})[mode]||491,346,430)
 else for(const args of room.list)spawn12(...args)
}
function reset(){
 pause=auto=false;clock=total=0;latch(false);reset69()
 session={auto19:0,handLoss17:0,breaks17:0,turns15:0,sweeps16:0,links:0,pitches:0,bumps:0,drops:0,pickups:0,room:Math.max(0,['A','B','C','trio'].indexOf($('play').value)),phase:'ready',loss:0,kills:0,calls:0,cancel:0,smacks:0,reversals:0,steals:0,ret:0,combo:0,hits:0,escaped:0}
 round12();paint()
}
function block12(nx,ny){
 for(const q of free12()){
   if(q.lift>35||['down','live','latch'].includes(q.state)||Math.abs(q.z-ny)>33)continue
   if(Math.abs(q.x-x)>=100&&Math.abs(q.x-nx)<100)nx=q.x+Math.sign(x-q.x)*100
 }
 return clamp(nx,32,1048)
}
function movable12(q,X,Z){
 q.x=clamp(X,Math.min(q.x,68),Math.max(q.x,1012));q.z=clamp(Z,Math.min(q.z,267),Math.max(q.z,418));q.y=q.z-q.lift
}
function hurt(q){return [q.x-52*scale15,q.y-193*scale15,104*scale15,191*scale15]}
function available(i,q){if(rangePair08(q,i))return true;
 if(q.first26&&clock<142&&q.state==='ready'&&canHit19(q)&&Math.abs(y-q.z)<=87&&facing*(q.x-x)>=0&&Math.abs(q.x-x)<=(i===2?102:176))return true
 if(!canHit19(q)||q.state==='latch'||Math.abs(y-q.z)>39||facing*(q.x-x)<=0)return false
 const [l,t,w,h]=box(i),[a,b,c,d]=hurt(q)
 return l<=a+c&&a<=l+w&&b<=t+h&&t<=b+d
}
function choose(){
 for(const q of punchable19().sort(prefer19)){
   if(facing*(q.x-x)<=0)continue
   let up=rackArc(q.lift,q.v,cycle*.31/1000*(remaining?dilation:1))[0]>=launchThreshold
   for(let j of up?[2,1,0]:Math.abs(q.x-x)<=211?[1,0]:[0,1])if(available(j,q))return j
 }
 return 0
}
function pick12(){
 const grip=onLeg12()
 if(grip.length)return grip.find(q=>(q.x-x)*facing>0)||grip[0]
 const score=q=>Math.abs(q.x-x)+(facing*(q.x-x)<0?210:0)
 return free12().filter(q=>q.grabbable!==false&&q.lift<1&&Math.abs(q.z-y)<=(q.first26&&clock<142?54:39)&&Math.abs(q.x-x)<=185).sort((a,b)=>score(a)-score(b))[0]
}
function cut12(q){
 if(q.state==='wind'&&q.kind==='call'&&!q.ticket30){session.cancel++;q.rearm=world+2280;notify12('哑火　·　增援被阻止');tone12(840,310,.12)}
}
function take12(q){
 if(q&&roda01(q)){if(!canLift02(duel)||!near02(q)||!q.grabbable)return;Object.assign(duel,{heldAt:clock,lastHit:-9999,defy:0,punches:0,knocked:false,open:false,waitU:0})}
 if(!q||!live12(q)||q.grabbable===false)return
 q.idle27=null
 connect14=null;cut12(q)
 const leg=q.state==='latch'
 facing=Math.sign(q.x-x)||facing;follow=null;q.push=q.v=q.lift=q.stun=q.faceTime=0;q.fall=0;q.y=q.z
 if(q.box){
   q.box=false;boxOwner=q;held69=2;session.steals++;stop12(q,'recover',810)
   movable12(q,x+facing*164,y);notify12('箱子到手　·　按 J 朝前投掷');tone12(400,920,.12)
 }else{
   if(leg){session.reversals++;notify12('反拎　·　它松手了')}
   restAt=-1;carried=q;held69=1;state12(q,'held');playSfx23('catch',x/1080)
 if(roda01(q)){q.sizeGrip04=fit03(q.z);q.grabbable=false;if(q.dance01)q.dance01.move=''}
 }
 start69('抓举')
 if(carried&&q.entry04){
  const u=1-ease(clock/q.entry04.ms);act69.entryX=u*q.entry04.dx;act69.entryY=u*q.entry04.dy
 }
 stride=0;cel69=held69===1?'抓0':'俯身'
 if(carried){act69.fromX=x;act69.toX=clamp(x,facing<0?188:32,facing>0?892:1048)}
}
function release12(ko=false){
 if(carried&&roda01(carried)){duel.defy=0;duel.heldAt=0;carried.grabbable=false}
 if(carried){
   let q=carried;carried=null
   if(q.hp<=0)dropGrip20(q)
   else{movable12(q,x+facing*133,y);q.stun=0;stop12(q,'recover',440);q.look=-facing;q.delay=300}
 }else if(held69===2){drop14(x+facing*45,y,facing,true);boxOwner=null}
 held69=0;act69=null;cel69='';chain=0;dx=dy=0;pending69=null
 if(ko){lock69=false;clearSprint()}
}
function input69(k,now){
 if(duel?.defy&&roda01(duel.q))return true
 if(k==='u'&&!duel?.q?.perch07?.roof20&&inputU02())return true
 if(!['l','u','j','k'].includes(k))return false
 if(k==='k'&&!act69&&!held69)return false
 if(k==='j'&&!act69&&!held69&&!sprinting)return false
 keys.add(k)
 if(k==='k'){
   if(act69?.kind==='家传'||clock<stepUntil19||act69?.kind==='抛箱')return true
   if(held69)release12()
   act69=pending69=null;cel69='';askStep(now);return true
 }
 if(slip)return true
 if(held69){
   if(k==='l'&&held69===1&&!onLeg12().length){if(carried?.hp>0)prepToss14();else if(carried?.hp===0)release12();return true}
   if(k==='u'&&(!act69||act69.kind==='连打')){lock69=keys.has('j');if(held69===2)start69('抛箱');else release12()}
   if(k==='j'&&held69===2){
     if(!act69){lock69=true;start69('抛箱')}
     else if(act69.kind==='抓举')act69.throwNext=true
   }
   if(k==='l'&&onLeg12().length&&act69?.kind!=='抛箱'){release12();start69('回旋');cel69='回旋0'}
   return true
 }
 if(act69){if(k==='l'&&['挑升','下拍'].includes(act69.kind))act69.link=true;return true}
 if(k==='l'&&onLeg12().length){start69('回旋');cel69='回旋0';return true}
 if(k==='u'){tapU14();return true}
 if(beat){if(k==='l'){if(beat.grabRequest)beat.throwRequest=true;else pending69='l'}return true}
 if(k==='j'){lock69=false;start69('肘击');cel69='左肘'}
 else start69(sprinting?'冲旋':choose()===2?'下拍':'挑升')
 return true
}
function register12(q,amount,kind,m,force,dir){
 if(q.hp<=0||q.state==='down')return false
 if(duelGuard(q,kind,m,amount)){
   if(kind==='拳'&&!duel?.cage){freeze=Math.max(freeze,17*gain(0));if(duel?.i!==13)playSfx23('guard',q.x/1080,.81)}
   streak19=null
   return false
 }
 const held=q===carried,now=clock
 const reverse=typeof twinCatCounter19==='function'&&twinCatCounter19(q)||typeof apricotCounter19==='function'&&apricotCounter19(q)
   ||!duel&&q.state==='recover'&&q.t<=350&&q.kind&&q.kind!=='call'
 if(roda01(q)){
   if(kind==='霸拳'){amount=34;force=423}
   if(kind==='震禅')force=128
   if(kind==='抓取'){duel.punches++;duel.lastHit=clock}
   endDash20(q.dance01)
   if(q.dance01)q.dance01.move=''
  }
 if(q.state==='toss'&&q.throw14){q.throw14=null;q.v=q.push=0}
 if(!held&&q.box){
   const stopped=kind==='拳'&&q.look===-dir
   const heldSide=q.look
   drop14(q.x+heldSide*36,q.z,heldSide)
   q.box=false;q.guardHits=0
   if(stopped){
     q.glint=135;q.walk=false;stop12(q,'recover',525);freeze=Math.max(freeze,28*gain(0))
     notify12('箱子挡了一拳　·　U 接箱',675)
     return false
   }
   notify12('算力箱脱手　·　靠近按 U',850)
 }
 if(remaining&&['挑升','下拍','回旋','冲旋','肘击','抓取'].includes(kind))amount=Math.max(1,Math.round(amount*.65))
 if(remaining&&duel?.i===13&&q===duel.q)amount=Math.max(1,Math.round(amount*.58))
 cut12(q);if(q.state==='latch')session.escaped++
 const i=m>>1
 q.age=0;q.red08=true;q.hp=q.role==='dummy'||q.linked26?q.hp:Math.max(hpFloor30(q),q.hp-amount)
 damage69+=amount;combo=now-last<950?combo+1:1;last=now;total++
 session.combo=Math.max(combo,session.combo)
 if(!held){
   if(q.state==='latch')movable12(q,x+dir*123,y)
   q.hitCount++;q.face=m;q.look=-dir;q.faceTime=kind==='拳'?98:116
   q.stun=kind==='扫开'?225:kind==='震禅'?(roda01(q)?breakTwinCat21:1180):kind==='断线'?710:kind==='下拍'?390:kind==='甩回'||kind==='投掷'?640:kind==='回旋'||kind==='冲旋'?365:270
   q.delay=215;state12(q,'hit')
   if(kind==='拳'||kind==='追击')launch(q,i,m,dir)
   else q.v=force
   if(['肘击','投掷','霸拳','甩回','撞飞'].includes(kind)){q.push=dir*(kind==='霸拳'?1410:920);q.fall=630}
 if(roda01(q)&&kind==='霸拳'){q.push=dir*59;q.fall=1950;q.stun=0;freeze=Math.max(freeze,66)}
   if(kind==='下拍'||(spin73(kind)&&force<0)){q.fall=kind==='下拍'?360:580;if(spin73(kind))q.push=dir*340}
 }
 if(q.hp===0){
   q.grabbable=false;q.zero23=clock;session.kills++
   if(connect14?.q===q)connect14=null
   if(!held){q.push=dir*(kind==='霸拳'?1220:530);q.v=kind==='下拍'?-1500:Math.max(285,q.v);q.faceTime=165;state12(q,'out')}
 }
 let strong19=false
 if(kind==='拳'&&!remaining&&!held){
  const hits=streak19?.q===q&&clock-streak19.at<430?streak19.hits+1:1
  strong19=hits>=3
  streak19=strong19?null:{hits,at:clock,q}
  if(strong19&&q.hp>0&&!duel){q.push=dir*325;q.faceTime=153;q.stun=Math.max(q.stun,340)}
 }else if(kind!=='追击')streak19=null
 const cx=held?x+facing*125:q.x+dir*18,cy=held?y-147:q.y-118*scale15
 impact04(cx,cy,i,dir,held,kind==='追击')
 dragonContact05(q,kind)

 earned19(q,kind,reverse)
 let hold=kind==='拳'?(remaining?12:[35,55,75][i]*(combo>1?.6:1)):held?heldStop20(i):kind==='扫开'?12:spin73(kind)?9:kind==='追击'?[23,32,41][i]:kind==='霸拳'?0:45
 if(!remaining&&!held){
  if(kind==='拳')hold=strong19?75:35
  else if(['肘击','挑升','下拍','投掷','摔落','甩回'].includes(kind))hold=75
  if(!q.hp&&kind!=='追击')hold=120
 }
 freeze=Math.max(freeze,hold*gain(0))
 if(kind!=='震禅'){
   const finishing=!q.hp
   const heavy=strong19||['霸拳','肘击','下拍','甩回','投掷','摔落'].includes(kind)
   const voice=finishing?'ko':kind==='追击'?'chip':heavy?'heavy':kind==='抓取'?'hook':i===0?'jab':i===1?'hook':'heavy'
   playSfx23(voice,cx/1080,remaining?.85:spin73(kind)&&!finishing?.87:1,remaining?1.09:1)
 }
}
