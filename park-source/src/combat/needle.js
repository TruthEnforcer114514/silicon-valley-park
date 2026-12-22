// 笼内演出
// 笼内与全场共用摆拳、飞针、白龙吊坠及活塞原画。针尖跟随当前目标。
const syringe09=(()=>{
 const ink='#100d27',snow='#fffdf6',sea='#365ce5',lilac='#dcd8f2',blue='#2e3276',ice='#72f0ff',gold='#ffcb53'
 const fill=fill13,stroke=limb13
 const P=(d,c,w=3)=>edge13(d,c,ink,w)
 const T=(x,y,a,s)=>turn12(+x.toFixed(2),+y.toFixed(2),+a.toFixed(2),s)
 const dot=(x,y,r,c,w=0)=>oval13(x,y,r,r,c,ink,w)
 const rect=(x,y,w,h,r,c,b=2.8)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+ink+'" stroke-width="'+b+'"/>'
 const clamp01=t=>Math.max(0,Math.min(1,t))
 const face=(n,tag)=>dazeApricot09(n).replace('data-daze09=','data-'+tag+'09=')
 let charm=''
 function mascot(){
  if(charm)return charm
  // 取白龙现存的角、发卡、脸盘和鬓发，单独裁短脑后两束，成为吊坠的外轮廓。
  const p=cast05.get(21),q={id:101,id05:21,outfit:p.outfit,look:-1,state:'ready',hp:1,leadPhase05:'pace',ink36:0}
  const S=leadClothes05(q,'rest',0,wardrobe13[p.outfit])
  const skull=dragonSkull07(q,[0,0,0],0,'rest',S,dragonHairCue07('pace',0,0))
  const a=skull.top.indexOf('<g data-slot="eyeL"'),b=skull.top.indexOf('<g data-part="fringe">',a)
  const locks=P('M-34 -4C-48 21 -57 33 -60 53Q-52 54 -45 48Q-47 55 -51 60Q-34 62 -29 49Q-18 60 -3 51Q8 59 21 52Q39 70 59 56Q48 52 48 46Q56 49 65 45C43 32 60 8 32 -6Z',snow,3.7)
    +fill('M-44 31L-55 50Q-47 47 -41 43L-46 56L-29 45Q-4 56 27 44L39 55L35 39L52 44L29 17Z',lilac)
  charm=locks+skull.top.slice(0,a)+face(3,'charm')+'</g>'+skull.top.slice(b)
  return charm
 }
 function charmLine(swing,twist){
  const ring=dot(0,0,6.4,ink)+dot(0,0,4,gold)+dot(0,0,1.6,blue)
  const chain=stroke('M0 0V51',ink,6)+stroke('M0 0V51',gold,2.5)
    +dot(0,10,3.5,snow,2)+dot(0,18,3.5,gold,2)
  return T(0,0,swing,chain+T(0,65,twist,g('scale(.67)',mascot()))+T(0,27,0,ring))+ring
 }
 function barrel(fluid){
  const front=-36,mark=-94+Math.round(52*fluid),left=mark-72
  const piston=rect(left,-5,77,10,2,snow)+rect(left-7,-15,10,30,4,blue)
    +stroke('M'+(left-3)+' -10v12',ice,2.3)
  const glass=rect(-99,-14,68,28,5,'#e9f9ff',3.6)
    +(fluid<1?rect(mark+1,-11,front-mark,22,3,'#33d9f5',0)
    +fill('M'+(mark+1)+' 3Q-47 7 -34 -2V9Q-34 11 -38 11H'+(mark+1)+'Z',sea):'')
    +stroke('M-89 -8H-42',snow,2.8)
    +Array.from({length:6},(_,i)=>stroke('M'+(-85+i*9)+' 11v-'+(i%2?6:10),ink,1.8)).join('')
    +rect(mark-2,-11,6,22,1,blue,1.2)
    +rect(-104,-21,9,42,4,snow)+stroke('M-100 -16V14','#93c4ee',2)
  const needle=P('M-27 -2L2 0L-27 3Z',snow,2.1)+rect(-31,-6,12,12,2,sea,2.7)+rect(-38,-14,8,28,3,gold)
  return piston+glass+needle
 }
 const spark=(x,y,k,a=0)=>T(x,y,a,g('scale('+k+')',
   P('M-5 -9L-14 -27L1 -14L9 -18L8 -8L26 -3L13 2L16 12L4 9L-4 24L-9 10L-23 15L-14 3L-24 -6Z',ice,2.8)
   +fill('M-9 -15L0 -7L5 -11L5 -5L15 -3L8 1L11 7L3 4L-2 15L-4 6L-14 8L-8 1L-15 -4L-4 -5Z',snow)))
 // 命中后针杆回弹、活塞分段推进。吊绳相位晚于针筒，针停时大头继续前摆。
 // 每行是这一格截至毫秒数、针尖偏移、针筒角度、注入量、吊绳和挂件转角。
 const held=[
  [35, 5, 3, 2,0,-28,-22],[72,0,-1,11,0,-38,-11],[108,2,0,5,0,-32,8],
  [147,1,0,8,.03,-18,12],[189,1,0,7,.12,5,13],[235,1,0,7,.26,23,7],
  [283,1,0,7,.39,28,-4],[335,1,0,7,.53,17,-9],[390,1,0,7,.68,5,-8],
  [446,1,0,7,.84,-9,-6],[497,4,1,5,1,-16,-1],[565,2,0,8,1,-13,3],
  [625,2,0,7,1,-4,6],[680,2,0,7,1,6,5],[734,0,0,4,1,12,0]
 ]
 const fly=250
 return ({s,ms,change,x,cx,hero,enemy,armed,startX=427,startY=220,headY=168,reach=39,steep=0,miss25=false,prize26=null})=>{
  let fx='',back='',fist
  if(prize26){
   const {angle,swing,glow}=prize26
   const glint=glow>0?spark(61,-3,glow*.75,24):''
   return T(0,0,angle,tr(67,0,barrel(0))+T(-31,19,-angle,g('scale(.69)',charmLine(swing,-swing*.49)))+glint)
  }
  const elapsed=ms-change,active=s.flipped
  const wind=armed&&ms>=change-56
  if(wind||active&&elapsed<(s.fast?67:106)){
   fist=wind?9:elapsed<(s.fast?34:58)?10:11
   hero='<g data-throw09="'+fist+'">'+tr(36,0,g('scale(.95)',whaleClip05('punch',fist)))+'</g>'
  }
  if(!active)return {hero,enemy,fx,back,fist}
  const t=elapsed-fly
  const hitX=cx-reach,hitY=s.cy-headY
  // 注射完毕才失神，维持到破笼过场结束。
  // 失神直接切到连同表情描过的整身原画。
  if(!miss25&&t>=446&&t<594){
   const j=Math.floor((t-446)/37)
   fx+=T(cx+52,s.cy-147,-11,g('scale('+[.73,1,.82,.4][j]+')',P('M-4 -8L-5 -34L3 -33L3 -7Z',gold,2.2)+P('M9 -3L19 -27L25 -22L14 -1Z',gold,2.2)))
  }
  if(t>=1080)return {hero,enemy,fx,back,fist}
  let px,py,angle,pend,twist,fluid=0,size=1
  if(t<0){
   const k=Math.min(8,Math.floor(elapsed*9/fly))
   const u=[0,.103,.221,.347,.47,.6,.735,.857,.951][k]
   px=startX+(hitX-startX)*u
   py=startY+(hitY-startY)*u-29*4*u*(1-u)
   angle=[-26,-23,-21,-18,-14,-9,-5,1,6][k]
   pend=[42,57,61,60,49,38,27,20,11][k]
   twist=[23,17,7,2,-2,-6,-7,-4,-2][k]
   size=[.52,.68,.8,.9,.94,.99,1,1,1][k]
   if(k<3)fx+=spark(startX-16,startY+8,[1.23,.88,.51][k],k*21)
   for(const h of [-1,1])fx+=T(px,py,angle,g('scale('+size+')',
    fill('M-70 '+h*19+'L-205 '+h*25+'L-111 '+h*20+'Z',snow)
    +fill('M-99 '+h*14+'L-234 '+h*19+'L-116 '+h*18+'Z',ice)))
  }else if(miss25){
   if(t>=488)return {hero,enemy,fx,back,fist}
   if(t<218){
    const u=t/218
    px=hitX+119*u;py=hitY+54*u+70*u*u
    angle=8+26*u;pend=14+46*u;twist=-9-36*u
   }else{
    const u=Math.min(1,(t-218)/133),v=Math.min(1,(t-218)/259)
    px=hitX+119+39*v;py=s.cy-4-21*u-14*Math.sin(u*Math.PI)
    angle=34*(1-u)-7*Math.sin(u*Math.PI)
    pend=60+53*u;twist=-45-55*u
    if(t<307)fx+=spark(hitX+119,s.cy-4,(307-t)/112,24)
    if(t>391)size=(488-t)/97
   }
  }else if(t<734){
   const [,dx,dy,r,f,swing,spin]=held.find(row=>t<row[0])
   px=hitX+dx;py=hitY+dy;angle=r;fluid=f;pend=swing;twist=spin
   if(t<124)fx+=spark(px,py,[.87,1.12,.78,.44][Math.floor(t/31)],-8)
  }else{
   // 以挂环为支点。吊牌先碰地，绳子折回，针筒顺势侧躺，再缩成碎光。
   const [,dx,dy,r,a,b,k]=[
    [758,136,194,  1, 14,  8,1],
    [782,149,203, -8, 18, 11,1],
    [807,164,220,-17, 23, 12,1],
    [832,180,241,-22, 31, 14,.98],
    [858,195,263,-26, 51, 14,.96],
    [884,208,285,-20, 72,  7,.94],
    [910,217,311,-15, 96,-10,.92],
    [938,224,338,-10,128,-29,.9],
    [964,230,347, -6,142,-38,.9],
    [990,236,337,  5,130,-33,.88],
    [1015,240,346, 1,144,-36,.85],
    [1040,243,349, 0,149,-39,.61],
    [1064,246,351, 0,150,-43,.32],
    [1080,250,352, 0,151,-45,.09]
   ].find(row=>t<row[0])
   angle=r;pend=a;twist=b-a;fluid=1;size=k
   const rad=angle*Math.PI/180
   px=cx-dx+k*(98*Math.cos(rad)+19*Math.sin(rad))
   py=s.cy-350+dy+k*(98*Math.sin(rad)-19*Math.cos(rad))
   if(t<826)fx+=spark(hitX,hitY,.5*(826-t)/92)
   if(t>914&&t<1020)fx+=T(cx-235,s.cy,0,g('scale('+(1-(t-914)/112)+')',fill('M-63 -2L-99 -17L-79 -13L-86 -25L-50 -3ZM33 -3L57 -18L48 -5L89 -11L74 -3Z',snow)))
  }
  // 贴身时改从头顶斜扎，挂件悬在头侧，给两个人的眼睛让出位置。
  if(steep){
   const inArc=clamp01(elapsed/fly),off=clamp01((t-734)/104)
   const bend=steep*(1-off)
   angle+=bend*(t<0?112*inArc-39:73)
   if(t<0)py-=bend*58*4*inArc*(1-inArc)
   if(t>=734){
    const fall=1-off
    px+=(hitX-px)*fall;py+=(hitY-py)*fall
   }
   size*=1-.23*bend
  }
  const body=T(px,py,angle,g('scale('+size+')',barrel(fluid)+T(-98,19,-angle,charmLine(pend,twist))))
  fx+='<g data-syringe09="'+(t<0?'throw':miss25?'miss':t<446?'inject':t<734?'empty':'drop')+'" data-plunger="'+fluid+'">'+body+'</g>'
  return {hero,enemy,fx,back,fist}
 }
})()

;
// 安全对齐与使俺胃舒坦占同一必杀槽。出手时锁人，针尖追踪头部，不占用普通拳的命中。
let learnedFast24=false,slot09=false,cast09=null
const controlTime09=3000
function emptyApricot09(q){return q.id05===36&&duel?.q===q&&!!duel.bookSide09&&q.hp>0}
function muted09(q){return emptyApricot09(q)||q.silenced05>clock}
function groundBook09(side,ms=1000){
 const frame=Math.min(14,4+Math.floor(ms/38))
 const slide=[0,3,9,18,30,38,42,47,51,53,54][frame-4]
 const mark=stumble09.book(frame,-slide)
 return tr(side>0?815:265,350,g('scale('+(side*.844)+' .844)',mark))
}
function limpApricot09(q,pose,face){
 const held=pose==='held'||q===carried
 const hurt=!held&&(q.state==='hit'||q.state==='toss')
 const frame=Math.floor(Math.max(0,clock-duel.stamp)/(held?100:140))%8
 const impact=held?face:hurt&&q.faceTime>0?([1,5,7][q.face>>1]||1):0
 const body=stumble09.emptyBody(held?'held':hurt?'hurt':'break',frame,impact)
 if(!held)return body
 // 手指抓住后领，鞋跟在空中一前一后摆动。
 const tilt=[-4,-1,2,4,3,1,-2,-4][frame]
 return g('translate(2 17) rotate('+tilt+' 0 -156)',body)
}
function aimInjection09(){
 const live=team.filter(q=>q.hp>0&&!q.landed19)
 const distance=q=>q===carried?0:Math.hypot(q.x-x,(q.z-y)*1.4)
 return live.sort((a,b)=>distance(a)-distance(b))[0]
}
function fireInjection09(){
 if(!trial05||hunger69<100||cast09||duel?.bookSide09)return
 if(duel?.cage){
  if(duel.cage.down('pollute'))hunger69=0
  return
 }
 const q=aimInjection09()
 if(!q)return
 const side=q===carried?facing:Math.sign(q.x-x)||facing
 cast09={q,side,at:clock+56,x,y,hit:false}
 armed05=true;hunger69=0
 tone12(490,1220,.11)
}
function tickInjection09(){
 const v=cast09
 if(!v)return
 const age=clock-v.at
 if(!v.hit&&v.q.hp<=0)v.q=aimInjection09()
 const q=v.q
 if(!q||q.hp<=0||age>=1330){cast09=null;armed05=false;return}
 if(v.hit||age<250)return
 v.hit=true
 interrupt05(q)
 q.silenced05=v.at+250+controlTime09
 // 正在伸出的腕、扑击与抓腿当场收住；已经打出的抛物线仍然落地。
 if(['wind','live','latch','ready','recover'].includes(q.state)){
  cut12(q)
  if(q.state==='latch')session.escaped++
  Object.assign(q,{walk:false,delay:0,kind:'',connected09:false,mirror05:'',used:true,carryAt09:null})
  state12(q,'ready')
 }
 if(duel?.q===q){
  duel.parry=duel.mirror=-9000;duel.copy=false
  if(duel.i===15){
   q.chain05=0;q.touched05=-1;q.hurt05=false;q.mirror05=''
   duel.until09=0;gate=0
  }
 }
}
function pollutionState09(){
 const q=team.find(a=>a.hp>0&&muted09(a))
 if(q)return {target:q.id05,permanent:emptyApricot09(q),ms:emptyApricot09(q)?null:Math.max(0,q.silenced05-clock)}
 return cast09?{target:cast09.q.id05,flight:true}:null
}
function stunnedArt09(q){
 if(q.id05===36){
  const j=Math.floor((clock-trialMark05)/98)%8
  return apricotDraw05({...q,ko09:Math.min(5,Math.floor((clock-trialMark05)/48))},'idle',j,0).replace('data-daze09=','data-injected09=')
 }
 return agentView13(q,'rest',9)
}
function castFacing09(){return cast09&&clock-cast09.at<106&&!held69&&!act69&&!slip?cast09.side:0}
function castPunch09(svg){
 if(!castFacing09())return svg
 const age=clock-cast09.at,f=age<0?9:age<58?10:11
 return '<g data-throw09="'+f+'">'+g('translate(266 470) scale(2.1978022)',whaleClip05('punch',f))+'</g>'
}
function castArt09(){
 if(!cast09)return ''
 const {q,at,x:ox,y:oy,side}=cast09
 if(clock<at||q.hp<=0)return ''
 const mir=n=>side>0?n:1080-n
 const held=q===carried,l=held?{X:x+facing*119,Y:y-39}:layout12(q)
 const cx=mir(l.X),gap=cx-mir(ox),low=q.state==='down'
 const steep=clamp((320-gap)/125,0,1)
 const height=(low?60:q.id05===36||q.id05===21?158:127)+steep*17
 const startX=mir(ox)+Math.min(178,Math.max(42,gap*.49))
 const {fx}=syringe09({s:{cy:l.Y,flipped:true},ms:clock,change:at,cx,hero:'',enemy:'',startX,startY:oy-129,headY:height,reach:low?16:34-29*steep,steep})
 return side>0?fx:g('translate(1080 0) scale(-1 1)',fx)
}

;
// 破门只触发一次。右直拳收回时门已经离开铰链，再屈膝、挑笼、跑出。
const banFinish09={door:352,wind:323,meet:385,lift:443,clear:768,run:674,exit:1060}
// 门锁按原来的战斗时钟结算。压哨出针时只延后道具松手，等失神表情先落定。
const rip27={cash:275,wait:774,step:598,swing:294}
 rip27.hit=rip27.cash+rip27.wait+rip27.step+rip27.swing
const slip09={release:(tear,change)=>Math.max(tear+100,change+800),hit:180}
