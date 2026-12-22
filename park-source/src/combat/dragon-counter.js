 function roofInk20(q,a){
   const s=a.stage27
   const x0=s?s.gx:a.sx,y0=s?s.gy:a.sy,z=s?s.z:a.scale
   const dir=s&&s.t>=875?a.face:-1
   const body=cel02(s?s.pose:'low',s?s.f:8)
   return '<g data-roof20="'+(a.phase||'watch')+'">'+tr(x0,y0,g('scale('+(-dir*z)+' '+z+')',
     (!s?.air&&!s?.ground?oval12(0,-2,63,6,'#241e3e48'):'')+body))+'</g>'
 }
function duelEcho(){return ''}

function pivotDragon30(b){
  const q=b.q
  b.turn22=null;b.last='';b.parry=-9000
  q.look=side12(q);b.side=-q.look
 }
function behind22(q){
 return (x-q.x)*q.look<0
}
function closeGuard22(b){
 const q=b.q
 b.open=false;b.turn22=null;b.last='';b.parry=-9000
 q.look=side12(q);b.side=-q.look
 q.walk=false;q.stun=q.push=q.v=q.lift=q.faceTime=0
 q.y=q.z;q.red08=false;state12(q,'ready')
}
function dragonGuard05(b,kind,m){
 const q=b.q
 const hand=kind==='拳',tail=kind==='挑升'||kind==='下拍'||spin73(kind)
 const strike=hand||tail||kind==='肘击'
 const rear=strike&&behind22(q)
 const switched=remaining>0&&(tail||kind==='肘击')&&b.last==='拳'&&clock-b.parry<740
 
 if(rear||switched||(b.open&&remaining>0)){
  if(!b.open){
   
   b.last='';b.turn22=null;b.parry=-9000;b.stamp=clock;b.smash++;b.breaks19++
   b.face22=q.look;b.entry22=rear?'behind':'switch';playSfx23('switch',q.x/1080,.65)
   b.open=remaining>0;b.drift22=null
  }
  q.walk=false
  return false
 }
 if(q.state==='hit'||q.state==='recover'){
  b.miss++;b.last=kind
  return true
 }
 const pair=kind==='霸拳'&&dragonAligned05(q)
 if(pair){
   if(act69?.hu23)act69.hu23.hit=clock
   b.contact=clock;b.cut++;freeze=Math.max(freeze,42)
  }
 b.parry=clock;b.last=kind;b.miss++
 q.look=side12(q);q.walk=false
 q.guard05=kind==='甩回'||kind==='霸拳'&&!pair?'震禅':(['挑升','下拍','回旋','冲旋','震禅','霸拳'].includes(kind)?kind:'拳')
 q.punch05=m||0
 if(beat&&kind==='拳'){
  beat.block08=q
  b.lastPalm09=clock
  if(!remaining&&facing*(q.x-x)>0){
   const short=300-Math.abs(x-q.x)
   if(short>1)q.push=facing*Math.min(290,short*2.4)
   else{q.push=0;startPush09(q)}
  }
 }
 if(kind!=='震禅')playSfx23(pair?'tiger':'guard',(q.x+x)/2160,pair?1:.91)
 return true
}
function dragonContact05(q,kind){
 const b=duel
 if(b?.i!==13)return
 if(q===b.q){
  if(q.hp>0){
   // 避免高频追拳把低速角色抬离判定。最后一击沿用正常抛物线。
   q.v=q.push=q.fall=q.lift=0;q.y=q.z
   q.look=b.open?b.face22:side12(q);b.side=-q.look
   q.push=Math.sign(q.x-x)*Math.max(0,156-Math.abs(q.x-x))*4.2
   if(!remaining)b.drift22={z:q.z+(q.z>343?-49:49)}
   q.stun=remaining?275:115;q.faceTime=remaining?104:110
  }else{
   shots=[];b.open=false;remaining=Math.min(remaining,80);q.v=330;q.push=(q.x<x?-1:1)*310
  }
  return
 }
 if(q.linked26&&q.hp>0&&q!==carried){
   const hit=kind==='拳'||kind==='追击'||kind==='挑升'||spin73(kind)
   if(hit)q.stagger26=(q.stagger26||0)+(kind==='追击'?1:2)
   if(q.fall||q.stagger26>=8){
     q.stagger26=0
     q.fall=Math.max(q.fall||0,1030)
     const far=q.x<150||q.x>930
     if(!far)q.push=(Math.sign(q.x-x)||facing)*Math.max(735,Math.abs(q.push||0))
     q.v=Math.max(q.v,230)
   }
 }
 if(!b.q.hp||remaining||['追击','震禅','霸拳','摔落'].includes(kind))return
 gain19(['挑升','下拍','甩回','投掷'].includes(kind)?22:spin73(kind)?6:12)
}
// 家传第六至八格的手指外沿距脚底横向 305，龙手前沿横向 117。跟随场深缩放。
function dragonReach05(){return 305*(.46+(y-366)*.00045)/.45+117*scale15-3}

// 按现有格斗时钟匹配原稿动作。接不住、背向或不在一排，均不播放双人段。
// 对手和鲸鲸始终占据实机位置，人物整格用脚底定位。只有架势的重心移位，不改任何战斗检测。
const tigerSheet23=(function motion(){
 // 时钟单位为 1/60 秒。白帧落位，左向接招使用唯一导出的拳点。
 const keys=[
 [0,'A5','背手'],[34,'A0','上步'],[51,'A1','抽手'],[66,'A2','拧胯'],[78,'A3','沉肩'],
 [92,'B0','催拳'],[94,'C0','送肘'],[98,'C1','穿袖'],[101,'B1','碰拳'],[106,'B2','压腕'],
 [114,'B3','折肘'],[117,'C3','回锋'],[121,'A4','抱架'],[131,'A1','卸力'],[138,'A0','收脚'],[145,'A5','背手']]
 const whale=[[0,10],[14,0],[28,1],[39,2],[50,3],[68,4],[82,5],[93,6],[96,7],[98,8],[100,9],[114,5],[121,10]]
 const get=(a,n)=>a.filter(x=>x[0]<=n).pop()
 const end=166
 const actor=(n,solo=false)=>{
  const [_,id,phase]=get(keys,n),w=get(whale,n)[1],f=n-98,white=w===8,dark=w===7
  const contact=n>=98&&n<114
  const dx=solo||n>=98?224:309,dy=solo||n>=98?114:68
  return {id,w,f,white,dark,phase,dx,dy,contact}
 }
 return {keys,whale,actor,end}
})(),tigerFx23=(function inkStorm(){
 const black='#17102f',paper='#fffdf2',violet='#7951db',lilac='#b9a6ff',cyan='#97f6ff',gold='#ffc963'
 const p=(d,c,w=0,edge=black)=>'<path d="'+d+'" fill="'+c+'"'+(w?' stroke="'+edge+'" stroke-width="'+w+'"':'')+'/>'
 const g=(s,v)=>'<g transform="'+s+'">'+v+'</g>'
 const pos=(x,y,v)=>g('translate('+x+' '+y+')',v)
 const swing=(deg,v)=>g('rotate('+deg+')',v)
 const rnd=(i)=>{let k=Math.sin(i*3.21+5.117)*1695;return k-Math.floor(k)}
 // 平涂的硬边电弧。一个锯齿有独立的窄芯和尖梢。
 function spark(x,y,deg,length,width,k,c=violet,core=paper){
  const h=13*rnd(15*k)+7,h2=8+rnd(94*k)*14,a=56+rnd(k)*19
  const d='M0 0L39 '+(5-h)+'L31 3L'+a+' -4L'+(a-5)+' '+(h2-6)+'L100 1L'+(a-15)+' '+h2+'L'+(a-8)+' 1L24 10L30 '+(10-h)+'Z'
  return pos(x,y,swing(deg,g('scale('+(length/100)+' '+width+')',p(d,c,3.4,black)+p(d,core,1.6,c))))
 }
 function ready(n,id,mono){
  if(n<66||n>95||mono)return ''
  const [x,y]=({A2:[32,-76],A3:[19,-87],B0:[-82,-106],C0:[-115,-105]})[id]||[23,-81]
  let v='',step=Math.floor(n/3),r=n<92?11:21
  for(let i=0;i<(n<77?2:3);i++){
   const a=step*61+i*119,b=step+7*i
   v+=swing(a,spark(-r,0,152+24*rnd(i*8),r*1.4+22*rnd(b),.55,b,i%2?cyan:lilac))
  }
  if(n>=76)for(let i=0;i<2;i++)v+=swing(i*180-step*24,g('scale('+(n<92?.55:.82)+')',p('M-39 1Q-37 -31 -7 -38Q-31 -27 -34 -7L-32 -14Z',i%2?paper:violet)))
  if(id==='A3')v+=spark(7,-3,-30+4*(n%3),34+n%5,.47,n,cyan)
  if(id==='B0'||id==='C0')v+=spark(16,8,-8+n%6,58,.5,n,lilac)
  return pos(x,y,v)
 }
 // 背景冲击波。中间留出对招轮廓，余波分左右咬断，收锋不使用渐变。
 function blast(f,mono){
  let v=''
  if(f<0||f>26)return ''
  if(mono){
   for(let i=0;i<42;i++){
    const a=i*360/42+rnd(i)*6
    if(Math.abs(Math.sin(a*Math.PI/180))<.17)continue
    const r=32+58*rnd(i),t=185+rnd(i*41)*520
    v+=swing(a,p('M'+r+' 0L'+t+' -12L'+(t-47)+' -4L'+(t+40)+' 6Z',black))
   }
   return v
  }
  const u=f-2
  if(u<0)return ''
  const r=[70,90,115,141,172,203,243,285,325,376,426,480,530,585,642,700,754,810,880][u]||950
  if(u<17){
    // 三道弧锋从碰拳点撕开。留缺口，露出两人的拳脊和侧脸。
    const ring=(a,sx,sy,d,c)=>swing(a,g('scale('+sx+' '+sy+')',p(d,c)))
    const cres='M-85 48C-149 -42 -39 -139 43 -88Q-28 -113 -77 -45Q-91 -30 -93 -11L-98 -19Q-103 8 -85 48Z'
    const cut='M-94 -15Q-76 -86 3 -94L-15 -91Q-76 -77 -94 -15Z'
    const rad=r*.01
    for(const a of [25+u*5,211+u*5]){
     v+=ring(a,rad,rad,cres,lilac)+ring(a,rad*.973,rad*.973,cres,paper)+
       ring(a-26,rad*1.08,rad*1.08,cut,cyan)
    }
    if(u<11)for(let i of [17,39,76,114,129,202,243,262,284,313,340]){
      const d=1+rnd(i)*.8,z=(11-u)*.071
      v+=swing(i,pos(.72*r,0,g('scale('+z+')',p('M-9 1L'+(89*d)+' -7L61 0L'+(116*d)+' 1L51 4Z',i%3===1?lilac:paper))))
    }
    for(const side of [-1,1]){
     const q=1-u/19
     for(let i=0;i<5;i++)v+=g('scale('+side+' 1)',pos(37+r*.88+(i%3)*47,[-70,32,78,-47,61][i],p('M0 -1L'+(147*q)+' -5L'+(123*q)+' -3L'+(238*q)+' -3L4 3Z',i%3?paper:lilac)))
    }
  }
  if(f>=5&&f<21)for(const side of [-1,1]){
    let s=side,dx=(f-5)*26
    for(let i=0;i<4;i++){
      const size=(1-(f-6)/17)*(.43+rnd(i+s*5)*.84)
      v+=pos((205+dx+i*34)*s,113,g('scale('+(s*size)+' '+size+')',p('M-6 -2L34 -8L14 -36L53 -17L48 -39L82 -22L116 -42L102 -18L135 -21L94 -1Z','#ffe8cb',2)+p('M31 -2L102 -14L88 -1Z','#cc9ea4')))
    }
  }
  return v
 }
 function fracture(f){
  let v=''
  if(f<0||f>=23)return ''
  const mono=f<2,u=Math.max(0,f-2),pulse=[.84,1.17,1,1,1.12,.84,.63,.58,.32,.27,.19,.11][f]||0
  if(f<8){
    for(const sign of [-1,1]){
     const i=Math.min(3,f>>1)
     v+=g('scale(1 '+sign+')',spark(0,-7,-84+6*i,162+11*(f%3),.81,i,mono?black:lilac,mono?black:paper))
     if(f>1)v+=g('scale(1 '+sign+')',spark(0,-25,-126+i*4,97,1.10,i+8,cyan))
    }
  }
  if(pulse){
   const star='M-5 -18L2 -69L10 -21L36 -37L18 -7L45 3L17 9L30 31L11 21L-1 72L-10 19L-40 34L-19 5L-45 -10L-13 -10L-30 -38Z'
   v+=g('scale('+pulse+')',swing(3-u*1.7,p(star,mono?paper:gold,3)+g('scale(.68)',p(star,mono?black:paper))))
  }
  if(f>=8)for(let i=0;i<17;i++){
   const ang=i*21+11*rnd(i*4),a=(f-6)*(11+rnd(i*19)*15)+24
   if(Math.abs(Math.sin(ang*Math.PI/180))<.33)continue
   v+=pos(0,(f-4)**2*.29,swing(ang,pos(a,0,g('scale('+((23-f)*.06)+')',p('M-11 0L8 -3L18 0L9 3Z',i%3?paper:gold,1.7)))))
  }
  return v
 }
 function returnInk(n){
  if(n<114||n>118)return ''
  const end=[-110,-107,-95,-57,-53][n-114],start=-222+(n-114)*25
  let s=''
  for(let i=0;i<4;i++)s+=pos(0,-109+[21,-19,-11,15][i],p('M'+(start-23*i)+' 0L'+end+' '+(-5+i)+'L'+(end+6)+' '+(3-i)+'Z',i%2?paper:lilac,1))
  return s
 }
 return {ready,blast,fracture,returnInk}
})()
function brace23(b,q,a){
 if(!a.second||a.hu23||a.t>=a.fist19+219||b.open||!q.hp||q.state==='hit'||!dragonAligned05(q))return
 a.hu23={start:a.t,hit:-1,dir:facing,who:q}
}
function clash23(){
 const b=duel,a=act69,h=a?.hu23
 if(!h||b?.i!==13||!h.who.hp||b.open||h.dir!==facing||h.who!==b.q)return null
 const z=a.t-a.fist19
 if(h.hit<0&&(z>=219||!dragonAligned05(b.q)))return null
 if(h.seen===clock&&h.at===a.t&&h.contact===h.hit)return h.data
 h.seen=clock;h.at=a.t;h.contact=h.hit
 const elapsed=clock-h.hit
 // 家传段沿用原本的出手窗口。黑白接触格只计真实时间，不因同一拳击倒旁人延长。
 const n=h.hit<0?(z<168?Math.floor(34+58*clamp((a.t-h.start)/Math.max(1,a.fist19+168-h.start),0,.999)):
   z<194?92:94):elapsed<300?96+Math.floor(elapsed*.06+1e-6):Math.min(145,114+Math.floor((elapsed-300)*.202))
 const {id,f,dark,white,contact}=tigerSheet23.actor(n)
 const ink=(p)=>'<use href="#duet23-'+p+'"/>'
 const dir=h.dir,mono=dark||white,stage=n>=92
 const sw=(.46+(y-366)*.00045)/.45,sd=.89
 // 原画两端的拳锋分别为 (307,-114)、(-224,-114)。两侧共用一个接点，禁止拉长手臂。
 const dx=Math.abs(b.q.x-x),prep=clamp((n-34)/58,0,1),ret=clamp((n-114)/31,0,1)
 const ease=t=>t*t*(3-2*t)
 const spread=307*sw+224*sd-dx
 const center=x+dir*(307*sw-.32*spread)
 const height=y-114*sw+114*(sw-sd)*.24
 const braced=ease(prep)*(1-ease(ret))
 const roll=dir*sd*(n>=98?0:21*ease(prep)),right=center+dir*224*sd
 const qx=b.q.x+(right-b.q.x)*braced+roll,qy=b.q.z+(height+114*sd-b.q.z)*braced
 const fish=x+(center-dir*307*sw-x)*braced,fy=y+(height+114*sw-y)*braced
 const at=(px,py,s,v)=>tr(px,py,g('scale('+(dir*s)+' '+s+')',v))
 const d=id+(dark?'N':white?'P':'')
 const cover=mono?impactPlate30(dark?'#130d20':'#fffdf5'):''
 const storm=tigerFx23
 const behind=dark?'':at(center,height,(sw+sd)/2,storm.blast(f,white))
 const front=dark?'':at(center,height,(sw+sd)/2,storm.fracture(f))
 const hero=stage?at(fish,fy,sw,ink('W'+(dark?7:white?8:n<96?6:n<114?9:n<121?5:10))):''
 const body=at(qx,qy,sd,ink(d)+storm.ready(n,id,mono)+storm.returnInk(n))
 const together='<g data-counter23="'+n+'" data-ink23="'+id+'" data-dir23="'+dir+'" stroke-linejoin="round" stroke-linecap="round">'+
   cover+behind+hero+body+front+'</g>'
 return h.data={art:together,hero:!!hero,mono,n,qx,qy,fish,fy,center,height,sw,sd,contact}
}
function dragonAligned05(q){
 const dx=q.x-x
 return Math.sign(dx)===duel.side&&dx*facing>0&&Math.abs(q.z-y)<17&&Math.abs(Math.abs(dx)-dragonReach05())<12
}
