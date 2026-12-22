 function rodaTick01(q){
  const d=q.dance01,b=beats01[d.move]
  // 出招时锁定方向与纵深。第 3 格提脚、第 4 格跨过支点，碰到对手时禁止根节点滑动。
  if(q.state==='wind'){
   const step=frame02(q,duel)
   // 前摇与换脚共用同一时间轴，掌根或支撑脚落地后停止前移。
   const ratio=step===0?0:step===1?b.lead:1
   movable12(q,q.base+q.look*d.length*ratio,q.baseZ)
   if(q.t>=b.wind){
    commit12(q)
    movable12(q,q.base+q.look*d.length,q.baseZ)
   }else return
  }
  const f=frame02(q,duel),first=d.side?6:5
  const tip=d.side?100:b.toe[f-first],h=d.side?106:b.height[f-first]
  const sc=scale15*fit03(q.z)
  if(!q.used&&(f===first||(f===first+1&&d.move!=='wheel'))&&Math.abs(y-q.z)<=b.depth){
   const dx=(x-q.x)*q.look
   if(dx>=-5&&dx<=tip*sc+31){
    q.used=true
    const from=x
    d.hit=hurtWhale12(q.look,'')
    if(d.hit){
     d.count++
     if(session.phase==='fight'){duel.push02={t:0,from,to:x};x=from}
     const kick04=d.side?'side':d.move
     freeze=Math.max(freeze,({high:53,low:43,side:59,wheel:62})[kick04]*gain(0))
     fx.push({cx:q.x+q.look*tip*sc,cy:q.z-h*sc,i:d.move==='low'?0:d.move==='wheel'?2:1,kick04,dir:q.look,grip:false,ghost:false,cosmetic:true,start:clock,world,target:0,num:d.count,slow:false})
    }
   }
  }
  if(q.t>=b.live){
   if(d.burst20){
    if(d.burst20.step<3){stop12(q,'recover',145);q.delay=0;return}
    endDash20(d)
    stop12(q,'recover',d.hit?440:720);q.delay=250;return
   }
   stop12(q,'recover',d.hit?b.end:({high:430,low:520,wheel:500})[d.move])
   q.delay=d.move==='wheel'?315:205
  }
 }
// 相馆专属。震禅只打断。霸拳落地后才有一次限时抓举，不把打断、受击与可抓当成同一件事。
function twinCatCounter19(q){
 return !!q&&roda01(q)&&q.state==='recover'&&!q.slipped02&&
   !!q.dance01?.move&&!q.dance01.hit&&q.t<q.until
}
const breakTwinCat21=1850
function guard02(b,kind){
 const q=b.q
 if(q===carried)return !!b.defy
 if(q.state==='evade02')return true
 if(kind==='震禅'){
  b.open=true;b.stamp=clock;b.knocked=false;b.waitU=0;b.dodge=-999
  q.grabbable=false;q.fall=q.v=q.lift=q.push=0;q.walk=false;q.y=q.z
  gate=0;tone12(1640,221,.19)
  return false
 }
 if(kind==='霸拳'){
  if(b.open&&clock-b.stamp<=breakTwinCat21){
   b.knocked=true;b.open=false;q.grabbable=false;connect14=null
   return false
  }
  return true
 }
 if(b.knocked)return true
 if(b.open||muted09(q)||q.state==='toss'||kind==='投掷'||kind==='摔落')return false
 // 踢空后第一拳打开短连段。后两拳不能刷新计时或重复吃反击奖励。
 if(q.state==='recover'&&q.dance01?.burst20)return true
 if(twinCatCounter19(q)){b.replyUntil19=clock+510;return false}
 if(q.state==='hit'&&clock<b.replyUntil19)return false
 if(q.state==='recover'&&q.t<225&&!q.slipped02)return false
 b.parry=clock;b.miss++;b.last=kind
 if(q.state==='ready')q.look=side12(q)
 tone12(620,410,.075)
 return true
}
function canLift02(b){
 const q=b.q
 return !!b.knocked&&q.hp>0&&q.state==='down'&&q.t<q.until-210&&q.lift<1
}
function near02(q){return Math.abs(q.x-x)<=185&&Math.abs(q.z-y)<=39}
function inputU02(){
 const b=duel
 if(!b||!roda01(b.q)||held69||slip)return false
 const q=b.q
 if(act69?.kind==='家传'&&b.knocked&&near02(q)){b.waitU=clock+515;return true}
 if(act69)return false
 if(canLift02(b)&&near02(q)){q.grabbable=true;take12(q);return true}
 if(near02(q)&&q.state==='ready'&&clock-(b.dodge??-999)>410){
  b.dodge=clock
  q.look=side12(q);q.slipped02=true
  stop12(q,'recover',240);q.delay=50
 }
 return true
}
function leaveGrip02(b){
 const q=b.q,dir=facing,sx=clamp(x+dir*116,75,1005)
 const room=dir>0?1000-sx:sx-80,outward=room>92
 b.air02={x:sx,z:y,end:clamp(outward?sx+dir*168:x-dir*185,84,996),dir}
 b.defy=0;b.heldAt=0;b.knocked=false;b.open=false;b.waitU=0;b.escapes=(b.escapes||0)+1
 carried=null;held69=0;act69=pending69=follow=connect14=beat=null;cel69=''
 chain=0;queued=false;lock69=false;ox=oy=dx=dy=0;restartIdle()
 q.look=-dir;q.grabbable=false;q.v=q.push=q.stun=q.faceTime=q.fall=0
 q.lift=71*fit03(y);movable12(q,sx,y);state12(q,'evade02');gate=0
 whoosh15(1,.115);tone12(685,1090,.076)
}
function leap02(q,wd){
 const a=duel.air02
 q.t+=wd
 const r=Math.min(1,q.t/472)
 q.lift=(1-r)*(71+198*r)*fit03(a.z)
 movable12(q,a.x+(a.end-a.x)*r,a.z)
 if(r===1&&!a.landed){a.landed=true;tone12(186,69,.062)}
 if(q.t>=632){
  q.lift=0;q.y=q.z;q.look=side12(q);q.delay=142;q.slipped02=false
  if(q.dance01)Object.assign(q.dance01,{step:0,pick:'',move:''})
  state12(q,'ready');duel.air02=null
 }
}
function tickTwin02(b,dt){
 const q=b.q
 // 停帧保留拳脚接触。恢复世界时钟后，在约五帧内消化旧版的 28 像素击退。
 if(b.push02){
  const p=b.push02,u=clamp(p.t/86,0,1)
  x=p.from+(p.to-p.from)*(1-(1-u)*(1-u))
  p.t+=dt
  if(u>=1)b.push02=null
 }
 if(q===carried){
  if(!q.hp){if(clock-(b.lastHit||0)>144){release12(false);b.defy=0}return}
  if(act69?.kind==='投人'||act69?.kind==='风车')return
  if(!b.defy&&((b.punches>=7&&clock-b.lastHit>=109)||clock-b.heldAt>3340)){
   b.defy=clock;act69=pending69=null;cel69='抓0';tone12(736,314,.093)
  }
  if(b.defy&&clock-b.defy>=510)leaveGrip02(b)
  return
 }
 if(!q.hp)return
 if(b.open&&clock-b.stamp>=breakTwinCat21)b.open=false
 if(b.knocked&&q.state!=='down'&&q.state!=='hit'){b.knocked=false;b.waitU=0}
 q.grabbable=canLift02(b)
 if(q.grabbable&&b.waitU>=clock&&!act69&&!stiff&&!slip&&near02(q)){take12(q);return}
 if(q.state!=='recover')q.slipped02=false
}
function frame02(q,b){
 const d=q.dance01,def=d&&beats01[d.move]
 if(!def)return 0
 const idx=(n,ms)=>clamp(Math.floor(n*q.t/ms),0,n-1)
 const [wind,live,back]=d.move==='wheel'?(d.side?[6,2,6]:[5,2,6]):d.move==='high'?[5,2,5]:[5,2,8]
 if(d.move==='wheel'&&q.state==='live')return wind+Number(q.t>=132)
 return q.state==='wind'?idx(wind,def.wind):q.state==='live'?wind+idx(live,def.live):wind+live+idx(back,q.until)
}

// 单独在靴尖之上绘制三拍。演员本身仍然走战斗的遮挡和投影。
function kickInk04(f,t,v){
 const {cx,cy,dir,kick04:m}=f
 if(t<0||t>=113||!v)return ''
 const i=t<26?0:t<60?1:2
 const a=({high:19,low:-9,wheel:-22,side:-35})[m],z=({high:1,low:.84,wheel:1.08,side:1})[m]
 const draw=(c,d)=>'<path fill="'+c+'" d="'+d+'"/>'
 let art=''
 const burst=['M-34 -4L-11 -9 -15 -32 2 -15 20 -34 15 -9 39 -6 15 5 19 29 1 14 -19 31 -13 9Z',
 'M-48 1L-14 -8 -20 -40 -2 -16 22 -41 16 -6 47 -4 15 7 19 36 -2 12 -26 33 -14 6Z']
 if(i<2){
  const d=burst[i]
  art+='<path d="'+d+'" fill="#ffb131" stroke="#27112e" stroke-width="3.1" stroke-linejoin="round"/>'+draw('#fff4a3','M-29 -1L-7 -6 -11 -23 1 -10 13 -23 10 -6 28 -3 9 4 12 19 0 9 -13 19 -8 4Z')
  art+=draw('#fffefa','M0 -24L6 -5 24 0 6 5 0 22 -6 5 -24 0 -6 -5Z')
 }
 if(i){
  for(const [k,angle] of [-144,-106,-58,-20,14,52,89,151].entries()){
   if(m==='low'&&angle>15&&angle<166)continue
   const r=[0,28,52][i]+[9,6,20,2,15,4,9,10][k],l=(i===1?1:.62)*[19,26,32,40,25,20,29,22][k],w=(i===1?4.5:2.2)*(k%2?.84:1)
   art+='<g transform="rotate('+angle+') translate('+r+' 0)">'+draw(k%2?'#ffc33f':'#fff3ad','M0 0L'+l*.23+' '+(-w)+' '+l+' 0 '+l*.24+' '+w+'Z')+'</g>'
  }
  const x=i===1?37:54
  art+='<g transform="translate('+x+' -25) scale('+(i===1?1:.65)+')">'+draw('#fffefa','M0 -12L3 -3 10 0 3 3 0 12 -3 3 -10 0 -3 -3Z')+'</g>'
 }
 return '<g data-kickmark="'+m+'" data-beat="'+i+'" transform="translate('+cx+' '+cy+') scale('+dir*v*z+' '+v*z+') rotate('+a+')">'+art+'</g>'
}
function frontKick04(q){
 const m=q.dance01.move,b=beats01[m]
 return Math.abs(q.z-y)<=b.depth&&(q.state==='live'||(q.state==='wind'&&q.t>=b.wind-37)||(q.state==='recover'&&m!=='wheel'&&q.t<39))
}
function kickFrame04(m,f,t,state,b){
 const tag=u=>'<use data-smear04="'+m+'-'+u+'" href="#kick-'+m+'-'+u+'"/>'
 if(state==='wind'&&t>=b.wind-37)return tag('in')
 const out=m==='wheel'||m==='side'?132:b.live
 if(state==='live'&&t>=out&&t<out+39)return tag('out')
 if(state==='recover'&&out===b.live&&t<39)return tag('out')
 return cel02(m,f)
}
function rodaArt01(q,pose,face){
 const d=q.dance01,b=duel
 const inGrip=q===carried||pose==='held'
 const scale=inGrip?(q.sizeGrip04||fit03(q.z)):fit03(q.z)
 const group=(move,f)=>{
  const art=move==='high'||move==='low'||move==='side'||move==='wheel'?kickFrame04(move,f,q.t,q.state,beats01[d.move]):cel02(move,f)
  const tr04=inGrip?'translate(-13 -149) scale('+scale+') translate(13 149)':'scale('+scale+')'
  return '<g transform="'+tr04+'" data-roda01="'+move+'" data-step01="'+f+'">'+art+'</g>'
 }
 if(pose==='held'||q===carried){
  if(act69?.kind==='抓举')return group('lift',Math.min(4,Math.floor(act69.t/33)))
  if(b.defy){const t=clock-b.defy;return group('defy',t<154?0:t<247?1:t<337?2:t<421?1:3)}
  const t=clock-(b.lastHit??-1000)
  return group('held',t<105?(b.punches%2?1:2):t<168?3:0)
 }
 if(q.state==='evade02')return group('leap',q.t<111?0:q.t<311?1:q.t<472?2:q.t<532?3:q.t<569?4:q.t<603?5:6)
 if(q.landed19)return group('flat',0)
 if(q.state==='down'||pose==='flat'){
  if(q.t<92)return group('loft',2)
  if(q.t>q.until-210)return group('rise',grid05(q.t-q.until+210,210))
  return group('flat',0)
 }
 if(q.state==='toss'||q.fall17)return group('loft',q.t<122?0:1)
 if(b.knocked||q.state==='out')return group('loft',q.t<141?0:q.lift<15&&q.v<0?2:1)
 if(b.open&&q.state==='hit'&&clock-b.stamp<breakTwinCat21)return group('break',Math.min(3,Math.floor((clock-b.stamp)/105)))
 if(q.state==='hit'||pose==='hitA'||pose==='hitB')return group('hurt',(q.hitCount%2)*3+(q.t<63?0:q.t<153?1:2))
 if(d?.burst20&&!d.burst20.step&&d.burst20.t>=418)return group('guard',Math.min(3,Math.floor((d.burst20.t-418)/86)))
 if(q.slipped02&&q.state==='recover')return group('guard',grid05(q.t,240))
 if(d?.move&&['wind','live','recover'].includes(q.state))return group(d.side?'side':d.move,frame02(q,b))
 if(!b.open&&b.miss&&clock-b.parry<185)return group('guard',grid05(clock-b.parry,185))
 if(q.state==='ready'&&muted09(q))return group('break',3)
 if(d?.round&&d.step<68&&d.move)return group('guard',3)
 return group('ginga',Math.floor((d?.step||0)/70)%12)
}


const sets05=[[],['low','rise'],['dart','hook'],['feint','jab','slam']]
const ticks05={
 low:[61,76,38,63,53,56,53,46],
 rise:[75,81,37,71,67,52,54,61],
 dart:[65,72,39,63,57,58,51,57],
 hook:[88,91,37,72,69,49,47,73],
 feint:[71,93,41,70,46,53,62,78],
 jab:[196,64,35,54,43,37,49,46],
 slam:[83,132,44,82,75,58,64,67]
}
const chainStyles05={
 // tip central curve: two arcs + closing turn. Start (0,0). Narrow end bends around.
 low:[
 [-35,20,-97,23,-122,13,-144,2,-123,-22,-109,-10],
 [-45,26,-112,25,-137,13,-178,-8,-154,-39,-134,-24],
 [-47,9,-127,-18,-162,2,-194,22,-208,20,-227,15],
 [-65,-7,-95,20,-174,19,-205,19,-235,14,-236,-5],
 [-68,2,-143,29,-190,14,-219,6,-223,-12,-212,-24],
 [-62,20,-124,24,-153,-3,-183,-31,-202,-34,-212,-30],
 [-36,20,-99,21,-121,-20,-144,-60,-187,-47,-173,-33],
 [-29,14,-89,21,-103,-17,-120,-59,-164,-39,-143,-27]],
 rise:[
 [-35,14,-86,21,-109,2,-145,-25,-167,-15,-150,-3],
 [-41,17,-124,30,-157,8,-198,-18,-203,4,-183,9],
 [-56,27,-170,29,-189,-5,-206,-39,-170,-59,-197,-74],
 [-66,28,-160,29,-183,-43,-208,-125,-172,-143,-163,-117],
 [-75,26,-167,25,-178,-59,-192,-161,-151,-151,-146,-134],
 [-60,13,-131,25,-150,-62,-162,-122,-146,-149,-131,-138],
 [-39,19,-113,27,-121,-42,-130,-125,-91,-107,-92,-83],
 [-35,13,-76,20,-84,-23,-90,-62,-61,-53,-67,-37]],
 dart:[
 [-34,12,-73,12,-94,-19,-126,-64,-94,-75,-87,-51],
 [-50,16,-80,-2,-87,-51,-92,-92,-123,-95,-123,-70],
 [-64,7,-128,-54,-161,-72,-182,-83,-197,-88,-218,-98],
 [-65,16,-109,-36,-161,-63,-194,-80,-218,-98,-245,-116],
 [-58,1,-142,-60,-174,-74,-201,-86,-233,-102,-250,-92],
 [-76,15,-135,-69,-176,-101,-212,-129,-238,-110,-229,-97],
 [-51,17,-102,-17,-136,-83,-171,-151,-208,-118,-202,-101],
 [-49,21,-95,-12,-115,-61,-137,-116,-192,-101,-186,-73]],
 hook:[
 [-41,20,-92,22,-113,-43,-133,-106,-182,-117,-191,-85],
 [-56,24,-112,4,-130,-67,-146,-130,-226,-111,-206,-71],
 [-44,18,-136,-26,-176,-80,-219,-138,-263,-58,-215,-34],
 [-45,21,-108,-36,-157,-86,-219,-149,-277,-21,-189,-32],
 [-69,4,-94,-67,-162,-77,-239,-88,-231,5,-152,-33],
 [-44,18,-95,-88,-165,-62,-211,-45,-165,27,-122,-28],
 [-34,22,-101,-65,-136,-39,-178,-8,-102,25,-99,-13],
 [-47,12,-65,-48,-99,-21,-127,1,-81,22,-79,-3]],
 feint:[
 [-37,23,-82,24,-100,-32,-119,-91,-142,-64,-135,-50],
 [-34,6,-65,24,-90,-60,-108,-121,-135,-104,-132,-86],
 [-39,25,-109,-16,-127,-68,-160,-163,-174,-94,-182,-62],
 [-71,23,-91,-93,-147,-86,-194,-80,-183,-32,-210,-27],
 [-59,31,-84,-79,-132,-83,-145,-84,-187,-81,-182,-38],
 [-47,11,-71,-20,-96,-54,-126,-95,-158,-71,-143,-49],
 [-34,17,-69,5,-76,-29,-88,-84,-118,-42,-102,-30],
 [-30,9,-68,7,-73,-9,-88,-56,-99,-16,-79,-20]],
 jab:[
 [-24,10,-48,9,-55,1,-78,-25,-88,4,-67,3],
 [-42,0,-91,24,-110,-12,-125,-41,-108,-38,-93,-37],
 [-45,17,-118,-41,-166,-57,-211,-72,-218,-65,-232,-56],
 [-68,2,-120,-24,-189,-42,-223,-51,-239,-52,-262,-49],
 [-74,-4,-171,-39,-197,-47,-215,-53,-243,-55,-259,-66],
 [-47,11,-120,-11,-157,-53,-182,-82,-235,-101,-241,-89],
 [-35,8,-88,22,-133,-58,-170,-124,-224,-115,-222,-84],
 [-52,12,-102,-27,-115,-92,-125,-142,-202,-141,-202,-110]],
 slam:[
 [-44,17,-91,-13,-110,-100,-124,-165,-184,-165,-189,-128],
 [-57,29,-89,-21,-93,-117,-99,-200,-177,-190,-196,-144],
 [-56,22,-94,-83,-139,-131,-195,-191,-244,-131,-247,-88],
 [-56,-4,-122,-148,-190,-112,-240,-86,-232,-4,-260,0],
 [-68,-18,-104,-121,-175,-92,-221,-73,-205,28,-274,14],
 [-67,20,-134,-94,-169,-54,-199,-19,-172,27,-222,12],
 [-74,13,-94,-63,-135,-35,-175,-8,-135,19,-172,13],
 [-38,14,-67,-42,-97,-17,-127,8,-82,13,-115,12]]
}
