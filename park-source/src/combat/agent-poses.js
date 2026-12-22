// 河堤。帧表给定脚点和一张完整原画的固定出图大小。
const riverPages03=__json("art/agents/river.json")
function riverDraw03(id,i,outfit){
 const [x,y,z]=riverPages03[id][i]
 return '<g data-outfit="'+(outfit||'p'+id)+'" data-cel="st'+id+'-'+i+'" data-river03="'+id+'" data-street03="'+i+'" transform="scale('+z+') translate('+(-x)+' '+(-y)+')"><use href="#river03-S'+id+'-'+i+'"/></g>'
}
function riverPose03(q,pose,face){
 const n=q.id05
 if(pose==='latch'&&n===27){
  const [x,y,z]=keys03[n][11]
  return '<g data-junior03="'+n+'" data-ankle03="" transform="scale('+z+') translate('+(-x)+' '+(-y)+')"><use href="#jr03-J'+n+'-11"/></g>'
 }
 if(pose==='parcel'||pose==='parcelUp')return riverDraw03(n,pose==='parcel'?0:1,q.outfit)
 const j=['rest','walkA','walkB','walkC','walkD','hitA','hitB','held','loft','flat'].indexOf(pose)
 if(j>=0)return jrFrame03(n,j,face)
 if(/^enter[A-F]$/.test(pose))return jrFrame03(n,[1,2,3,4,1,2][pose.charCodeAt(5)-65],face)
 if(/^park\d+$/.test(pose))return jrFrame03(n,[1,1,2,2,3,3,4,4][(parseInt(pose.slice(4))||0)%8],face)
 if(pose==='guard'&&n===30&&q.box!==false)return paintArc03(n,0,strike03[n][1],q.look)
 const extra={stagger:5,gasp:0,coil:6,fly:8,throwA:5,throwB:4,parkBrake:6,parkHop:3,parkWave:1,parkMad:0,guard:0,wind:2,fistA:1,fistB:3,latch:8,flare:2,flareUp:0}
 return jrFrame03(n,extra[pose]??0,face)
}
// 用整幅空中稿替换压扁的站姿。世界坐标、命中盒和松手帧继续由战斗时钟给出。
const airCels03=window.airCels03=(()=>{
 const boxes={"2":[18,38],"3":[26,28],"5":[10,32],"6":[19,30],"7":[22,43],"8":[28,29],"9":[8,30],"10":[10,39],"12":[26,27],"13":[27,32],"14":[24,32],"15":[19,34],"16":[25,37],"17":[26,28],"18":[36,24],"19":[26,28],"20":[28,28],"22":[21,32],"23":[28,35],"24":[34,26],"25":[10,32],"26":[16,39],"27":[16,39],"28":[22,25],"29":[16,39],"30":[16,39],"31":[27,32],"32":[28,31],"33":[21,28],"34":[22,23],"37":[20,27],"38":[20,27]}
 const id=q=>typeof q==='number'?q:(q.art02||q.id05)
 const has=q=>!!boxes[id(q)]
 function cel(q,k,x=0,y=0){
   const n=id(q)
   if(!boxes[n])return ''
   return '<g data-air03="'+n+'-'+k+'" data-outfit="'+(q.outfit||'p'+n)+'" transform="translate('+x+' '+y+')"><use href="#fly03-'+n+'-'+k+'"/></g>'
 }
 function wind(q,i){
  if(!has(q))return ''
  return cel(q,[0,1,2,4,5,6,3,8,2,5,1][i+1],0,-119)
 }
 function sample(q){
   const u=Math.max(0,Math.min(1,q.t/q.throw14.span))
   const i=[.105,.208,.302,.4,.502,.61,.723,.835,.92,1.1].findIndex(a=>a>u)
   const k=[3,4,5,6,7,5,8,9,10,11][i]
   const r=[78,118,207,287,369,444,519,624,704,720][i]
   const [left,bottom]=boxes[id(q)]
   const t=Math.max(0,Math.min(1,(u-.81)/.19))
   const y=t*(96-bottom)*scale15
   const x=-left*t
   return {r,k,x,y}
 }
 function toss(q){
   let {k,x}=sample(q);return cel(q,k,x,-96)
 }
 function grip(q,p){
  let i=[.17,.34,.5,.65,.8,.93,1.1].findIndex(n=>n>p)
  let k=[0,1,2,9,9,10,11][i],a=[0,-8,-13,-6,-12,-4,0][i]
  let [cx,y]=boxes[id(q)],u=Math.max(0,(p-.7)/.3)
  return '<g transform="rotate('+a+')">'+cel(q,k,-cx*u,(30-y)*u)+'</g>'
 }
 function fall(q,d,k){
   const sign=Math.sign(d.targetRot)
   const f=[1,3,4,5,6,7,9,11][k]
   const r=d.rot+(d.targetRot-d.rot)*[0,.28,.62,.86,1,1,1,1][k]+sign*[0,0,27,117,214,289,303,270][k]
   const [cx,y]=boxes[id(q)]
   const u=k===7?1:k===6?.25:0
   return '<g transform="rotate('+r+') scale('+(-sign)+' 1)">'+cel(q,f,-cx*u,(30-y)*u)+'</g>'
 }
 return {has,cel,wind,sample,toss,grip,fall,ids:Object.keys(boxes).map(Number)}
})()

function body03(q,pose,face){
 if(pose==='held'&&airCels03.has(q)){
   const fly={1:7,2:6,3:7,4:8,5:7,6:2,7:7,8:3,10:1}[face]
   if(fly!=null)return airCels03.cel(q,fly,-8,-111)
 }
 if(riverPages03[q.id05])return riverPose03(q,pose,face)
 const n=q.id05
 if(pose==='latch'&&[7,12,15,17,27,34].includes(n)){
  const z=keys03[n][11][2],ax={7:189,12:202,15:202,17:219,27:219,34:206}[n]
  const ay={7:205,12:223,15:241,17:210,27:238,34:226}[n]
  return '<g data-junior03="'+n+'" data-ankle03="" transform="scale('+z+') translate('+(-ax)+' '+(-ay)+')"><use href="#jr03-J'+n+'-11"/></g>'
 }
 if(!airCels03.has(n))return ''
 if(/^enter[A-F]$/.test(pose))return jrFrame03(n,[1,2,3,4,1,2][pose.charCodeAt(5)-65],face)
 if(/^park\d+$/.test(pose))return jrFrame03(n,1+((+pose.slice(4))%4),face)
 if(pose==='guard'&&q.box&&strike03[n])return paintArc03(n,0,strike03[n][1],q.look)
 const k=['rest','walkA','walkB','walkC','walkD','hitA','hitB','held','loft','flat'].indexOf(pose)
 if(k>=0)return jrFrame03(n,k,face)
 const extra={stagger:5,gasp:0,coil:6,fly:8,parkBrake:6,parkHop:3,parkWave:1,parkMad:0,guard:0,wind:1,throwA:10,throwB:11,fistA:1,fistB:3,latch:8,drawFlare:0,flareUp:0,flare:0}
 return jrFrame03(n,extra[pose]??0,face)
}
// 原有命中、移动、呼援时钟不变，破盾和失援后走空手动作。
function perform03(q,p,phase,f,face=0){
 if(q.kind==='punch'&&p&&(p.role==='shield'||p.role==='call')&&[13,18,20,24,30,31,37].includes(p.id)){
  const part=['wind','live','recover'].indexOf(phase)
  if(part>=0){
   const k=4*part+Math.max(0,Math.min(3,f|0))
   const key=['a05',p.id,'punch',phase,f,face].join('_')
   return '<g data-outfit="'+p.outfit+'" data-cel="'+key+'" data-enemy-art="'+p.prop+'" color="'+p.ink+'" data-fist03="'+p.id+'-'+k+'"><use href="#fist03-B'+p.id+'-'+k+'"/></g>'
  }
 }

 if(!p||(q.kind||p.role)!==p.role)return ''
 const id=p.id,chain=strike03[id]
 if(!chain)return ''
 const ix={wind:0,live:4,recover:8}[phase]
 if(ix===undefined)return ''
 const a=ix+Math.max(0,Math.min(3,f|0))
 const k=chain[0]?.[a]??a
 const key=['a05',id,p.role,phase,f,face].join('_')
 let art=paintArc03(id,k,chain[k+1],q.look)
 if(p.role==='shield'){
  const thrust=pushCel03(q,phase,f)
  if(thrust)art='<g data-lunge03="'+thrust+'" transform="translate(-'+thrust+' 0)">'+art+'</g>'
 }
 const [back,top]=slash03(id,k,p)
 return '<g data-outfit="'+p.outfit+'" data-cel="'+key+'" data-enemy-art="'+p.prop+'">'+back+art+top+'</g>'
}
// 呼援光芯使用整身原画上的实点，屏幕坐标仍由 layout12 统一计算。
function lightTip03(q,f){
 const seq={20:[[132,126],[169,250],[213,216],[191,39]],31:[[103,236],[117,256],[209,248],[189,128]],37:[[56,183],[73,173],[51,171],[262,60]]}[q.ticket30?37:q.id05]
 if(!seq)return null
 const c=strike03[q.ticket30?37:q.id05],k=c[0]?.[f]??f,[x,y,z]=c[k+1]
 return [(seq[f][0]-x)*z,(seq[f][1]-y)*z+30]
}
function paintProp03(id,k,look){
 if(id===18){
  const [x,y,a,z]=[[67,182,0,1],[70,168,8,.91],[67,163,14,.97],[58,143,18,.85],[55,147,0,.63],[50,137,0,.53],[34,154,-8,.29],[34,153,-10,.29],[37,207,-12,.31],[56,170,8,.7],[69,167,2,.98],[69,179,0,1]][k]
  return '<g transform="translate('+x+' '+y+') rotate('+a+') scale('+(look===1?-z:z)+' 1)"><path d="M-32 -16H32M-32 16H32" stroke="#78d7be" stroke-width="2.7"/><text text-anchor="middle" x="0" y="6" font-weight="900" font-size="16" font-family="Arial,Microsoft YaHei" fill="#fffcf6">BOSS出差</text></g>'
 }
 return ''
}
function paintArc03(id,k,entry,look){
 const [x,y,z,r]=entry
 return '<g data-junior03="'+id+'" data-strike03="'+k+'" transform="scale('+z+') rotate('+r+') translate('+(-x)+' '+(-y)+')"><use href="#jr03-A'+id+'-'+k+'"/>'+paintProp03(id,k,look)+'</g>'
}
function slash03(id,k,p){
 const F=(d,c='#1d1835')=>'<path d="'+d+'" fill="'+c+'"/>',mist='#fff8e7',c=p.ink
 let back='',top=''
 if(k>=4&&k<=7&&p.role==='dive'){
   if(k<7)back=F('M31 -106L133 -110L62 -100ZM43 -49L161 -57L78 -49L94 -46ZM43 -34L147 -18L62 -30Z')+F('M41 -91L147 -82L84 -83ZM88 -62L138 -60L112 -58Z',mist)
   if(k===4)back+=F('M12 -11L28 -14L21 -18Q52 -16 65 -10L84 -10L71 -7Q106 -7 117 0H28Z',mist)
 }
 if(id===22&&k>=6&&k<=9){
   const mark=[24,69,79,74][k-6]
   back+=F('M-101 -2Q-87 -11 -44 -8L-64 -6L'+mark+' -4L'+(mark-37)+' -2L'+(mark+16)+' 1Q-71 4 -101 -2Z','#393353')+F('M-84 -5Q-52 -8 -9 -4L-21 -4L-2 -3Q-56 -4 -84 -5Z','#b5a2f5')
 }
 if(id===3||id===38){
   if(k===4||k===7)back+=F('M-123 -104Q-109 -146 -48 -137Q-97 -135 -123 -104M-115 -86Q-112 -63 -47 -62Q-92 -67 -115 -86Z')+F('M-116 -114Q-92 -138 -63 -134Q-90 -132 -116 -114Z',mist)
   if(k===6&&id===3)back+=F('M-109 -32Q-129 -61 -105 -96Q-116 -66 -109 -32M-99 -24Q-72 -6 -43 -9Q-72 -2 -99 -24Z')
 }
 if(id===23&&k===4)back+=F('M-104 -113Q-61 -149 -5 -109Q-55 -135 -104 -113Z')+F('M-96 -105L-37 -115L-47 -111L-32 -111Z',mist)
 return [back,top]
}

// 箱、牌、烤盘和双箱。只改举物姿势的前伸量，不移动角色判定或镜头。
function pushCel03(q,phase,f){
 // 各张持物整姿，脚底轴至托盘 / 牌 / 箱的前缘，单位为战斗层像素。
 const reach={13:[70,73.5,64.5,62],18:[66,73.5,59.5,50.5],24:[66.5,73.5,67,59],30:[73,77.5,73.5,75]}[q.id05]
 if(!reach||!Number.isFinite(q.base)||phase==='wind')return 0
 const gap=(q.aim-q.x)*q.look
 const extend=clamp((gap-99)/17,0,1)
 if(phase==='recover')return f===0?+((83-reach[3])*.54*extend/scale15).toFixed(2):0
 if(phase!=='live')return 0
 // 126 像素判定，鲸鲸在腰腹高度的轮廓距身轴约 43。头两格先送肩。
 const t=1-[.77,.26,0,0][f]*clamp((gap-137)/39,0,1)
 return +((83-reach[f])*t*extend/scale15).toFixed(2)
}
function pushStars03(){
 let fx=''
 for(const q of team){
  const mark=q.press03
  if(!mark)continue
  const age=clock-mark.start
  if(age<0||age>112)continue
  const n=age<33?0:age<66?1:2
  const stroke='#281d34',hot='#ffbd3c',paper='#fffdf3',p=(d,c,w=0)=>fxPath05(d,c,w?stroke:'none',w)
  let a=''
  if(n===0)a=p('M-17 -14L-3 -7L4 -22L8 -7L20 -9L12 1L23 11L6 8L0 22L-5 7L-18 13L-11 1Z',hot,2.2)+p('M-12 -9L1 -4L4 -15L6 -4L14 -6L8 2L16 8L4 5L0 14L-3 4L-11 9L-7 1Z',paper)
  if(n===1)a=p('M-22 -18L-3 -7L5 -27L6 -5L17 -11L10 1L29 15L5 7L-2 23L-5 6L-15 10L-10 0Z',paper,1.8)+p('M-8 -6L1 -2L3 -9L5 -1L12 7L2 3L-1 11L-3 2Z',hot)
  if(n===2)a=p('M-27 -19L-10 -12L-21 -23ZM8 -23L2 -14L6 -32ZM12 8L31 15L25 18ZM-4 16L-3 28L-9 33Z',hot,1.4)
  fx+=tr(mark.x,mark.y,g('scale('+(-mark.dir)+' 1)',a))
 }
 return fx
}

function body12(q,pose,face,S=bare13){const all03=body03(q,pose,face);if(all03)return all03;if(q.id05===21)return w6Art.raw(q,pose,face);if((q.id05===11||q.id05===35)&&typeof twinCatDraw06==="function")return twinCatDraw06(q,pose,0,face);if(q.id05===36)return apricotDraw05(q,pose,0,face);S=leadClothes05(q,pose,face,S)
 const [ch,h,lf0,ln0,af0,an0]=poses12[pose],coloring=S.line,af=S.ready02?S.ready02[0]:S.shoulder05&&pose==="rest"?[-43,-49,-41,-77]:af0,an=S.ready02?S.ready02[1]:S.shoulder05&&pose==="rest"?[41,-47,44,-73]:an0
 const [lf,ln]=S.ankles?S.ankles(pose,lf0,ln0):[lf0,ln0]
 const at=(v,part)=>turn12(v[0],v[1],v[2],part)
 const limb=(v,side,arm)=>{
   const start=S.joint07?S.joint07(ch,side,arm,pose):putPoint12(ch,side*(arm?(S.shoulder05||16):(S.hip05||10)),arm?10:43)
   const [x0,y0]=start,[ex,y1]=v,ey=y1-(arm?0:4)
   const k=v[arm?2:3]??(x0+ex)/2,t=v[arm?3:4]??(y0+ey)/2
   const d='M'+x0+' '+y0+'Q'+k+' '+t+' '+ex+' '+ey
   // 皮肤可自定义整条肢体，也可只改横截面、袖口或鞋。
   const w=arm?S.sleeveWidth??14:S.legWidth??15
   const angle=Math.atan2(k-ex,ey-t)*180/Math.PI
   const atT=(u)=>{const z=1-u;return [z*z*x0+2*z*u*k+u*u*ex,z*z*y0+2*z*u*t+u*u*ey]}
   const pin=(u,art)=>turn12(...atT(u),angle,art)
   const base=limb13(d,coloring,w+2*(S.limbBorder??2.05))+limb13(d,arm?S.arm:S.leg,w)
   const f=arm?S.sleeve:S.stocking
   return layer13((arm?'arm':'leg')+(side>0?'Near':'Far'),f?f({d,w,start,base,side,pose,pin,atT,angle}):base)
 }
 const foot=(v,side)=>layer13('foot'+side,at(v,S.foot({pose,side})))
 const hand=(v,side)=>layer13('hand'+side,tr(v[0],v[1],S.palm?S.palm({pose,side}):oval13(0,0,8.1,8.2,S.hand,coloring,S.handBorder??2.1)))
 const skull=headParts13(q,h,face,pose,S)
 const body=layer13('body',at(ch,S.torso({pose,face})))
 const accessory=S.accessory?layer13('accessory',at(ch,S.accessory({pose,face}))):''
 const high=['windNear','fastball','fly','latch','fistB','enterF','enterA','throwB'].includes(pose)
 const propCard=pose==='throwA'?layer13('card',turn12(an[0]+18,an[1]-12,19,'<use href="#gpu" transform="scale(.725) translate(-48 -10)"/>')):''
 const rawLegs=limb(lf,-1,false)+foot(lf,'Far')+limb(ln,1,false)+foot(ln,'Near')
 const legs=S.underHem?S.underHem(pose,q.id,ch,rawLegs):rawLegs
 const farTucked=S.underHem&&['walkA','walkB','walkC','walkD','enterA','enterB','enterE','enterF','throwB','windNear','windFar','throwCurl','fastball'].includes(pose)
 const forearm=limb(an,1,true)
 let art=(S.tail02?S.tail02(ch):"")+legs+skull.rear+(S.wing02?S.wing02(ch):"")+limb(af,-1,true)+(farTucked?hand(af,'Far'):'')+body+accessory+(high?'':forearm)+skull.top+(high?forearm:'')+propCard
 if(pose==='guard'&&q.box)art+=layer13('crate',tr(-45,-55,g('scale('+(1/scale15)+')',crate69)))
 const flare=pose==='flare'||pose==='flareUp'||pose==='drawFlare'
 if(flare){let tool=""
 if(q.called)tool+=turn12(an[0],an[1],0,outline12('M-4 14L-5 -24L5 -24L4 14Z','#665968',2.3)+solid12('M-4 -21H4V-17H-4Z','#ff655a'))
 else tool+=turn12(an[0],an[1],pose==='drawFlare'?36:0,outline12('M-4 14L-5 -29L5 -29L4 14Z','#f83239',2.3)+solid12('M-3 -24H3V-20H-3ZM-3 10H3V13H-3Z','#fff4cb')+solid12('M-3 -19H-1V-7H-3Z','#ffafa4'))

 art+=layer13('signal',tool)}
 art+=(farTucked?'':hand(af,'Far'))+hand(an,'Near')
 if(pose==='fistA'||pose==='fistB')art+=solid12('M-110 -105Q-105 -133 -67 -138Q-97 -127 -110 -105M-112 -77Q-112 -43 -66 -46Q-97 -52 -112 -77M-104 -69Q-98 -54 -78 -54Q-98 -61 -104 -69')
 if(pose.startsWith('enter')){
   if(pose==='enterB'||pose==='enterE')art+=solid12('M19 -2Q28 -1 32 -11L35 -7Q42 -18 48 -11Q48 -7 58 -6L76 -3Q48 1 19 -2','#e3eaf2')
   if(pose==='enterC'||pose==='enterF')art=solid12('M17 -60L100 -56L24 -57ZM45 -43L127 -41L46 -40ZM57 -27L99 -22L56 -23Z','#465c80')+art
 }
 if(pose==='fly'||pose==='throwB')art+=solid12('M46 -65L119 -58L56 -61ZM88 -36L140 -28L95 -32ZM58 -7L135 -1L66 -2Z','#343253')

 return art
}

function agentView13(q,pose,face){
 if(q.art02)q={...q,id05:q.art02,outfit:q.art02===38?'apricot':'p'+q.art02}
 if(q.id05===21)return w6Art.raw(q,pose,face)
 if(roda01(q))return rodaArt01(q,pose,face)
 if(emptyApricot09(q))return limpApricot09(q,pose,face)
 const key=[q.id,q.id05,q.look,q.box,q.called,pose,face,q.outfit].join('|')
 if(!cacheArt12.has(key)){
   const art=body12(q,pose,face,wardrobe13[q.outfit])
   cacheArt12.set(key,'<g data-outfit="'+q.outfit+'" data-cel="'+pose+'" data-expression="'+face+'">'+art+'</g>')
 }
 return cacheArt12.get(key)
}


