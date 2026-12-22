// 第四拳的拳背从原来被手肘挡住的位置翻上来，右缘落在原接点 (570,157)。
// 直接叠在鲸鲸右摆拳上身之后，沿用原稿的未缩放坐标与墨线。
function whaleKnuckle08(){
 const ink='#0c091e',p=(d,c,w=6)=>edge13(d,c,ink,w),s=fill13
 const back=p('M570 157Q583 185 563 207L431 183Q393 177 377 146C363 123 359 100 381 86C380 61 401 43 422 49C430 28 462 28 479 47C506 37 526 57 532 82Q555 92 560 127Q566 139 570 157Z','#ffdab4',7)+
  s('M376 118Q407 169 477 158Q524 149 564 172Q571 178 568 194L446 182Q392 176 376 118Z','#eeae88')+
  s('M379 85Q407 76 435 108Q402 85 378 93ZM419 48Q450 49 471 92Q444 56 415 54ZM475 46Q510 67 515 105Q498 62 471 50ZM531 80L537 106L526 81Z',ink)
 const sleeve=moves[3][1][0]
 const trim=sleeve.slice(sleeve.indexOf('<path fill="#fffdf4"'))
 return '<g data-knuckle08="3">'+back+trim+'</g>'
}


;
// 河畔、秋千和街口的独立演出。共用 22 的脚底零点、头心、表情和双肩骨架。
// 舞台向左为正面。每次替换一格向左行进约 13 个本地单位，后脚跟按反方向补回。
// 每行依次为肩、头、远脚和膝、近脚和膝、远手和肘、近手和肘。
// 附录为左右裙角、褶线偏移、领结角、后发角、刘海角、发饰角、袖褶幅度。

const parkUniform04=(function makeUniform04(){
 const S=wardrobe13.sailor,old=S.torso
 const ink=S.line,white=S.arm,navy='#263d67',blue='#36567f',deep='#182748',shade='#bdcde4',sea='#84e1d7',milk='#e1fff2',coral='#ff7375',rose='#c33e54',gold='#ffca65'
 const P=(d,c,w=2.7)=>edge13(d,c,ink,w),F=fill13,L=limb13
 const rnd=x=>Math.round(100*x)/100
 const pt=(x,y)=>rnd(x)+' '+rnd(y)
 // 左右裙角、折线偏移与领结角。落地从受力侧收拢，腾空时外沿滞后于髋部。
 const poses={
  rest:[-32,53,33,52,0,4],
  walkA:[-35,52,32,47,-2,15],walkB:[-30,53,32,51,3,7],
  walkC:[-34,53,36,49,2,-12],walkD:[-30,55,32,52,-1,-6],
  held:[-28,56,28,56,0,-1],
  hitA:[-39,44,31,53,-5,-31],hitB:[-34,51,32,55,-2,-14],
  wind:[-30,55,33,48,2,-21],fistA:[-31,54,36,49,1,17],
  fistB:[-30,54,41,43,5,31],gasp:[-35,52,34,48,1,21],
  coil:[-38,46,36,46,-1,12],fly:[-38,47,31,55,-5,40],
  flat:[-17,48,31,54,2,52],latch:[-22,50,29,55,1,51],
  throwA:[-36,46,31,54,-4,-20],throwB:[-30,55,40,44,4,32],
  drawFlare:[-36,49,35,49,0,13],flare:[-32,51,34,50,2,7],flareUp:[-32,54,31,54,-1,2],
  enterA:[-34,49,38,43,-2,20],enterB:[-32,50,34,46,3,14],enterC:[-35,54,37,48,2,5],
  enterD:[-36,50,38,44,2,8],enterE:[-30,50,33,49,-3,16],enterF:[-37,52,36,50,-3,25],
  guard:[-34,54,33,49,1,6],stagger:[-39,45,29,56,-4,-29],loft:[-40,43,27,55,-5,-39]
 }
 const sewn=new Map()
 function suit(pose,face,cue){
  const key=pose+'|'+face
  if(sewn.has(key))return sewn.get(key)
  let [xl,yl,xr,yr,sw,tilt]=cue||poses[pose]||(pose.endsWith('Up')?[-32,55,33,53,1,-5]:poses.rest)
  if(pose==='held'){
   const force=[0,-1,-.5,1,.35,-1,-.3,.6,.2,0][face]||0
   tilt+=force*26;sw+=force*4
   yl+=2*force;yr-=2*force
  }
  const low=pose==='flat'||pose==='latch'
  // 每一褶都从腰头向下张开；彩带和下摆使用同一条曲线，避免转身时漂出衣片。
  const V=(u,w)=>{
    const v=1-u
    return [v*v*xl+2*v*u*sw+xr*u*u,v*yl+u*yr+v*u*(low?11:18)-w]
  }
  const pos=(u,w=0)=>{
   const [a,z]=V(u,w)
   // 侧缝在急停帧倾角很大，按两边的实际斜率内收织带。
   const left=(w*(-19-xl)/(yl-30)+2.2)*(1-u)**3
   const right=(w*(xr-19)/(yr-30)+2.2)*u**3
   return pt(a+(w>2?left-right:0),z)
  }
  const border=(w=0)=>{
   let d='M'+pos(0,w)
   for(let i=0;i<5;i++){
    const a=i*.2,b=a+.2
    d+='Q'+pos(a+.09,w-1.35)+' '+pos(b,w)
    if(i<4)d+='l0 -1'
   }
   return d
  }
  let skirt=P(border()+'L19 30L-19 30Z',blue)
  let folds=''
  for(let i=1;i<=4;i++){
   const t=i*.2,x=20*(2*t-1),dir=i<3?-1:1
   folds+='M'+pt(x,34)+'L'+pos(t,-.05)+'L'+pos(t-dir*.069,1.4)+'Z'
  }
  skirt+=F(folds,deep)+L(border(4.3),sea,1.9)+L(border(),ink,2.6)
  const blouse=P('M-16 -2Q-22 -1 -22 13L-18 25L-22 31L-20 36Q-1 41 20 36L22 30L19 25Q26 8 17 -2Z',white)+
   F('M-20 12L-13 23L-11 22L-15 29L-1 33L16 30L8 27L16 26L21 14L18 26L21 31Q1 38 -19 33L-20 31L-17 25Z',shade)+
   P('M-20 32Q0 37 20 32L20 38Q0 42 -20 38Z',navy,2)
  const sc=low?.88:1
  const ribbon=g(`translate(-2 20) rotate(${tilt}) scale(${sc})`,
   P('M-5 -1Q-10 6 -13 14L-6 11L-3 15L1 3L8 15L10 11L17 12Q13 6 6 -2Z',rose,2)+
   P('M0 -2Q-10 -10 -15 -8Q-18 -1 -14 6L-2 2L1 3L14 7Q18 -1 14 -8Q7 -7 0 -2Z',coral,2.25)+
   F('M-14 4L-6 0L-14 -1ZM14 5L6 0L14 -2Z',rose)+
   oval13(0,0,4.25,4.25,gold,ink,1.9))
  const collar=P('M-22 3L-3 23L20 4L14 -2L-16 -2Z',navy,2.45)+
   F('M-12 0L-3 13L9 0Z',white)+L('M-18 4L-3 19L16 4',sea,1.85)+ribbon
  const result={uniform:skirt+blouse,collar}
  sewn.set(key,result)
  return result
 }
 // 袖口固定在手腕上方；沿袖中心线回量，兼容出拳的圆弧与跑动的折肘。
 function sleeve(base,side,crease,at){
  const [x,y]=at(1)
  let u=.88
  for(;u>.27;u-=.05){const q=at(u);if(Math.hypot(q[0]-x,q[1]-y)>12)break}
  const [cx,cy]=at(u)
  const a=Math.atan2(cx-x,y-cy)*180/Math.PI
  const sign=side>0?1:-1
  const cuff=turn12(cx,cy,a,g(`scale(${sign} 1)`,

   F(`M-6 -9L${crease-3} -6L3 -10L6 -2L-5 -1Z`,shade)+
   P('M-9 -4Q1 -2 9 -4V5Q1 7 -9 5Z',navy,2.2)+L('M-7 .4Q0 2 7 .4',sea,1.65)))
  // 袖山稍宽，沿肩点至肘部的切向铺出。内褶朝里，挥手和屈肘时跟随袖管。
  const [ox,oy]=at(0),[dx,dy]=at(.145),[ux,uy]=at(.31)
  const path='M'+pt(ox,oy)+'L'+pt(dx,dy)
  const angle=Math.atan2(ox-ux,uy-oy)*180/Math.PI
  const cap=L(path,ink,23.3)+base+L(path,white,18)
  const fold=turn12(ux,uy,angle,g('scale('+sign+' 1)',
    F('M-7 -4Q-3 0 7 -3Q4 0 -5 0L-1 3L-7 1Z',shade)))
  return cap+fold+cuff
 }
 function parkSleeve(base,side,crease,sx,sy,ex,ey,x,y){
  const split=Math.hypot(ex-sx,ey-sy)/(Math.hypot(ex-sx,ey-sy)+Math.hypot(x-ex,y-ey))
  return sleeve(base,side,crease,u=>u<split?[sx+(ex-sx)*u/split,sy+(ey-sy)*u/split]:
   [ex+(x-ex)*(u-split)/(1-split),ey+(y-ey)*(u-split)/(1-split)])
 }
 const loafer=P('M-14 0Q-12 -5 -5 -5L6 -9Q12 -6 10 5Q-2 7 -14 5Z',navy)+F('M-10 -1L-5 -4L-1 0L-10 1Z',sea)+L('M-11 3Q0 5 8 3',milk,1.6)
 const torso=({pose,face})=>suit(pose,face).uniform
 for(const skin of Object.values(wardrobe13)){
   if(skin.torso!==old)continue
   skin.torso=torso
   skin.accessory=({pose,face})=>suit(pose,face).collar
   skin.sleeve=({base,side,atT})=>sleeve(base,side,4,atT)
   skin.foot=()=>loafer
 }
 return {suit,parkSleeve}
})();
const parkView13=(()=>{
 const poseMap={
  park0:[[-8,-99,-10],[-14,-139,8],[-26,-7,10,-23,-37],[29,-21,-34,3,-29],[39,-76,5,-64],[-45,-87,-12,-62],
    [-30,49,35,48,-1,18,-5,1.7,2,4]],
  park1:[[-8,-93,-13],[-15,-132,12],[-13,-6,0,-25,-30],[36,-25,-48,8,-24],[32,-66,4,-56],[-40,-75,-9,-55],
    [-31,48,37,45,1,26,-8,2.6,3,5]],
  park2:[[-7,-97,-11],[-13,-136,9],[0,-6,0,-15,-29],[14,-22,-38,-10,-29],[-4,-57,-19,-60],[0,-63,17,-59],
    [-27,53,33,50,3,14,-2,-1,-1,2]],
  park3:[[-6,-104,-8],[-11,-144,5],[14,-15,-27,1,-35],[-13,-19,3,-26,-43],[-47,-81,-39,-66],[49,-70,35,-66],
    [-33,53,30,56,0,-9,2,-2,-2,3]],
  park4:[[-8,-100,-10],[-14,-140,7],[27,-21,-37,-5,-29],[-26,-7,10,-18,-37],[-62,-91,-45,-67],[60,-81,36,-67],
    [-31,50,36,49,-2,-12,-4,1.2,1,4]],
  park5:[[-9,-93,-13],[-16,-132,12],[35,-25,-49,1,-24],[-13,-6,0,-20,-31],[-54,-80,-44,-60],[56,-72,35,-59],
    [-32,49,37,44,-3,-8,-7,2.8,3,5]],
  park6:[[-7,-97,-10],[-12,-136,9],[13,-22,-38,-16,-29],[0,-6,0,-10,-31],[-30,-55,-34,-70],[29,-58,31,-70],
    [-28,52,34,51,0,4,-3,-.7,-1,2]],
  park7:[[-6,-104,-8],[-11,-144,5],[-14,-20,5,-30,-44],[13,-15,-27,7,-35],[14,-63,-10,-67],[-25,-78,4,-65],
    [-32,54,30,55,2,13,1,-2.4,-2,3]],
  parkBrake:[[11,-90,14],[15,-132,-1],[-36,-8,13,-29,-33],[24,-6,0,2,-28],[-54,-95,-32,-73],[60,-98,42,-69],
    [-39,44,28,54,-6,-29,11,-5,-4,6]],
  parkHop:[[0,-123,-5],[-9,-165,3],[-38,-41,7,-34,-63],[36,-45,-37,4,-55],[-72,-141,-54,-108],[63,-149,49,-114],
    [-34,55,32,56,3,-4,-2,-1,1,4]],
  parkWave:[[-3,-100,-5],[-9,-141,3],[-18,-6,0,-14,-29],[22,-6,0,14,-27],[-36,-53,-38,-71],[66,-138,51,-95],
    [-30,52,31,52,0,8,-4,1,1,4]],
  parkMad:[[-1,-96,-3],[-8,-137,18],[-30,-6,0,-20,-32],[31,-6,0,20,-32],[-21,-62,-50,-74],[22,-63,51,-73],
    [-32,51,32,51,0,0,3,-1,-1,6]]
 }
 for(const [name,points] of Object.entries(poseMap))poses12[name]=points.slice(0,6)
 // 共用 parkHop 的肢体、parkBrake 的膝关节与衣摆动作。鞋尖由收腿到蹬直，触地格两脚同高。
 const from16=poseMap.parkHop,brake16=poseMap.parkBrake
 const cel16=(key,torso,head,lf,ln,af,an,cloth)=>{
   const cel=poseMap[key]=[torso,head,lf,ln,af,an,cloth]
   poses12[key]=cel.slice(0,6)
 }
 cel16('lift16',[-2,-107,-7],[-8,-147,5],[-29,-20,6,-30,-43],[27,-24,-18,7,-42],[-58,-104,-49,-84],[60,-110,43,-87],from16[6])
 cel16('open16',[0,-114,-2],[-5,-156,3],[-33,-25,6,-31,-49],[29,-25,-20,11,-44],[-71,-116,-52,-96],[66,-125,49,-101],from16[6])
 cel16('reach16',[-3,-108,-4],[-8,-150,6],[-28,-12,-2,-26,-34],[23,-9,-4,10,-37],[-65,-96,-48,-83],[61,-108,46,-85],poseMap.park4[6])
 cel16('catch16',[-6,-93,-8],[-12,-132,9],[-25,-6,0,-26,-31],[23,-6,0,4,-29],[-57,-90,-49,-70],[60,-96,43,-70],brake16[6])
 cel16('bend16',[-11,-78,-14],[-18,-114,13],[-25,-6,0,-32,-31],[23,-6,0,-2,-28],[-49,-67,-45,-52],[54,-73,40,-55],brake16[6])
 cel16('settle16',[-4,-92,-6],[-10,-135,6],[-23,-6,0,-22,-33],[21,-6,0,6,-33],[-40,-60,-38,-59],[43,-56,39,-66],poseMap.parkMad[6])
 const cache=new Map(),ink=dark12,skirt='#2b476c',paper='#fffaf6',stripe='#7ee0d9',shadow='#c6d6ef'
 const P=(d,c,w=2.7)=>edge13(d,c,ink,w),L=limb13,F=fill13
 function motion(q,pose,face=0){
   if((q.id05===11||q.id05===35)&&typeof twinCatDraw06==='function')return twinCatDraw06(q,pose,0,face)
   let S=wardrobe13[q.outfit],cue=poseMap[pose]
   if(!cue||S.torso!==wardrobe13.sailor.torso)return agentView13(q,pose,face)
   if(typeof leadClothes05==='function')S=leadClothes05(q,pose,face,S)
   const key=[q.id,q.id05,q.outfit,pose,face].join('|')
   if(cache.has(key))return cache.get(key)
   const [shoulder,head,farLeg,nearLeg,farArm,nearArm,cloth]=cue
   const [xl,yl,xr,yr,fold,bow,hair,fringe,pin,crease]=cloth
   const at=(v,part)=>turn12(v[0],v[1],v[2],part)
   const part=(name,svg)=>layer13(name,svg)
   const picked=(obj,info)=>typeof obj==='function'?obj(info):obj||''
   const shift=(item,a,x,y)=>info=>g('rotate('+a+' '+x+' '+y+')',picked(item,info))
   // 前后发分别绕发根跟拍，发饰保持在鬓角。复用共用脸部表情，不改变战斗用头部。
   const emotion={
    parkBrake:P('M-13 -5Q-10 -13 3 -11Q18 -10 13 5Q9 16 -3 13Q-15 13 -13 -5Z','#ac4251',4)+F('M-9 4Q-4 -1 10 5Q7 13 -1 11Q-8 11 -9 4Z','#ff9886'),
    parkHop:P('M-18 -7Q-4 -3 20 -9Q17 15 2 15Q-12 14 -18 -7Z','#ab394f',4.2)+F('M-11 2Q2 -2 13 3Q7 13 0 12Q-7 11 -11 2Z','#ff9386'),
    parkWave:L('M-15 -3Q-2 13 16 -5',ink,4.4),
    parkMad:L('M-11 2Q-4 -10 9 1',ink,4.7)
   }[pose]
   function mood(raw){
    const frame=S.faceInks?S.faceInks(raw):raw
    if(face!==0||!emotion)return frame
    return frame.replace(/(<g data-slot="brow([LR])"[^>]*>).*?(<\/g>)/g,(_,open,side,end)=>{
     const brow=pose==='parkMad'?L('M-16 9Q-6 17 16 21','#49273b',5.6):
      pose==='parkBrake'?L('M-12 13Q0 1 14 9','#713d51',4.1):L('M-13 10Q-4 -1 13 7','#82475b',3.9)
     return open+(side==='L'?brow:g('scale(-1 1)',brow))+end
    })
   }
   const skull=headParts13(q,head,face,pose,{...S,faceInks:mood,mouth:emotion||S.mouth,backHair:shift(S.backHair,hair,0,-92),
     fringe:shift(S.fringe,fringe,0,-112),headwear:shift(S.headwear,pin,0,-112)})
   const {uniform,collar}=S.lead05?{uniform:S.torso({pose,face}),collar:S.accessory({pose,face})}:parkUniform04.suit(pose,face,cloth)
   function limb(v,side,arm){
    const end=arm?0:1
    const [x,y]=v,ex=v[end+2],ey=v[end+3],tip=arm?y:y-4
    const [sx,sy]=putPoint12(shoulder,side*(arm?(S.shoulder05||16):(S.hip05||10)),arm?10:43)
    const path=`M${sx} ${sy}L${ex+.18*(sx-ex)} ${ey+.18*(sy-ey)}Q${ex} ${ey} ${ex+.18*(x-ex)} ${ey+.18*(tip-ey)}L${x} ${tip}`
    const w=arm?S.sleeveWidth:S.legWidth
    const base=L(path,ink,w+2*S.limbBorder)+L(path,arm?S.arm:S.leg,w)
    const name=side===1?'Near':'Far'
    if(!arm)return part('leg'+name,S.sock02?S.sock02(base,sx,sy,ex,ey,x,tip):base)+part('foot'+name,at(v,S.foot({pose,side})))
    const sleeve=(S.lead05?S.parkSleeve:parkUniform04.parkSleeve)(base,side,crease,sx,sy,ex,ey,x,tip)
    const wave=side===1&&pose==='parkWave'
    const hand=wave?turn12(x,y,13,P('M-5 7Q-11 1 -11 -6Q-10 -9 -7 -7L-4 -3L-5 -13Q-4 -17 -1 -15L1 -12Q6 -17 8 -12L10 -6Q12 3 5 8Z',S.hand,S.handBorder)+L('M1 -12L2 -8','#bc837b',1.3)):
     tr(x,y,S.lead05&&typeof S.palm==="function"?S.palm({pose,side}):oval13(0,0,8.1,8.2,S.hand,ink,S.handBorder))
    return part('arm'+name,sleeve)+part('hand'+name,wave&&S.shoulder05?turn12(x,y,0,g("scale(1.17)",tr(-x,-y,hand))):hand)
   }
   const [lf07,ln07]=S.fitFeet07?S.ankles(pose,farLeg,nearLeg):[farLeg,nearLeg];const legs=limb(lf07,-1,false)+limb(ln07,1,false)
   const back=limb(q.eggJoy16?(pose==='parkHop'?[-44,-89,-50,-94]:[-44,-58,-47,-70]):farArm,-1,true),front=limb(nearArm,1,true)
   const body=part('body',at(shoulder,uniform))+part('accessory',at(shoulder,collar))
   const svg=(S.tail02?S.tail02(shoulder):"")+legs+skull.rear+(S.wing02?S.wing02(shoulder):"")+(pose==='parkMad'?body+back:back+body)+skull.top+front
   const art=`<g data-outfit="${q.outfit}" data-cel="${pose}" data-expression="${face}">${svg}</g>`
   cache.set(key,art)
   return art
 }
 return motion
})()

;

