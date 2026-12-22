// 白龙。脚底为原点，面向左。手只在来招一侧接防，不产生伤害判定。
// 每格先定肩根、头角及发尾，再定远近两脚与膝，最后落腕与肘。
// 脚 [x,y,角,膝x,膝y]，腕 [x,y,肘x,肘y,掌角,手型]。背手时腕由肩线反推。
function dragonArt05(q,p,phase,f,face=0){
 return drawGuardDragon05(q,p,phase,f,face)
}


// 07 的发束以头心为原点，正 X 朝角色背后，开合与腿的相位错开。
// 按招式和画格取发形、丝带角。落地先抛起，下一格才到最宽的轮廓。
function dragonHairCue07(mode,k,hr=0){
 const keys={
  pace:[1,2,3,2],sync:[1,1,2,1],拳:[2,4,6,5],挑升:[2,4,6,4],下拍:[5,6,4,2],
  回旋:[2,5,6,4],冲旋:[4,6,5,3],震禅:[4,5,6,3],raise:[1,2,3,4],霸拳:[5,7,6,4],
  recover:[4,2,0,1],break:[4,1,0,3],down:[0,0,0,0],
  laugh:[1,1,0,1,2,3,2,0,1,3,2,1],jump:[1,0,0,2,4,6,5,3,2,1,0,1]
 }
 const index=keys[mode]?.[k]??1
 return {
  fan07:index,tilt07:hr,mode07:mode,frame07:k,
  ribbon07:[-11,-3,3,10,17,28,38,52][index]+(k%2?4:-1)
 }
}
function dragonSkull07(q,h,face,pose,S,cue,sway=0){
 const frame=(raw,info)=>typeof raw==='function'?raw({...info,...cue}):raw
 let lengths=''
 // 战斗热区按真实身高测量。后发直接以头心为起点摆动，避免嵌套反转放大边界框。
 cue.capture07=art=>{lengths=art}
 const skull=headParts13(q,h,face,pose,{...S,
  backHair:info=>frame(S.backHair,info),
  fringe:info=>g('rotate('+sway*.15+' 0 -96)',frame(S.fringe,info)),
  headwear:info=>{
   const raw=frame(S.headwear,info)
   return g('rotate('+sway*.12+' 0 -96)',dragonOrnament07(raw,{...info,...cue}))
  }
 })
 if(lengths)skull.rear=tr(h[0],h[1],lengths)+skull.rear

 // 下颌是围领的落点。按鲸鲸的脸宽收发帽，后发单独留长，不跟着角梢缩短。
 if(cue.mode07!=='down'){
  const fit=(art,ky)=>g('translate('+h[0]+' '+(h[1]+40)+') scale(.89 '+ky+') translate('+(-h[0])+' '+(-h[1]-40)+')',art)
  skull.top=fit(skull.top,.89)
  skull.rear=fit(skull.rear,/^(?:pace|sync|拳|jump)$/.test(cue.mode07)?1.075:.89)
 }
 return skull
}

// 倒地原稿自身水平翻转，外层还会按角色朝向翻转。只移动虹膜，保持眼睑在原位。
function dragonPeek09(frame,mode,look,gaze){
 const at=frame.indexOf('<g data-face-part="vacant"')
 if(at<0||!['squint','watch','caught'].includes(mode))return frame
 const side=(look===1?1:-1)*(gaze===1?1:-1)
 const squint=mode==='squint',caught=mode==='caught'
 const line='#0c091e',violet='#463e76',lilac='#afa7ef',F=fill13
 // 站立时的半垂紫瞳、浅色下弧和单个眼神光。远眼更窄，睁开也慢半拍。
 function eye(i){
  const [x,y]=i?[102,56]:[-8,62]
  const width=i?.78:1,open=squint?(i?.46:.67):1
  const iris=edge13(caught?'M-19 1Q-19 -16 -2 -17Q18 -18 18 1Q19 24 0 24Q-19 24 -19 1Z':'M-19 -10H18Q21 24 0 24Q-19 24 -19 -10Z',violet,line,3.5)+
   F('M-16 12Q0 1 16 12Q1 33 -16 12Z',lilac)+oval13(4,-1,3.3,3.3,'#fff',line,0)
  const lid=caught?'M-35 -8Q-34 -33 -3 -34Q30 -36 35 -10Q41 20 10 25Q-36 31 -35 -8Z':
   squint?'M-39 -5Q-12 -12 39 -7L38 1Q3 -2 -36 5Z':'M-40 -17Q-10 -22 40 -18L39 -6Q0 -10 -38 -4Z'
  const white=caught?F('M-28 -3Q-27 -24 -5 -24Q24 -27 29 -7Q33 19 8 21Q-27 25 -28 -3Z','#fffdf9'):''
  const l=F(lid,line)+white
  const pup=caught?g('translate('+(side*10)+' -6) scale(.8 .89)',iris):g('translate('+(side*15)+' '+(squint?2:0)+') scale(1 '+open+')',iris)
  return '<g data-slot="eye'+(i?'R':'L')+'" data-iris="dragon" transform="translate('+x+' '+y+') scale('+width+' 1)">'+
   (caught?l:'')+'<g data-pupil09="'+side+'">'+pup+'</g>'+(caught?'':l)+'</g>'
 }
 const brow=F(caught?'M-36 14Q-13 -8 10 9Q-14 1 -36 14ZM83 12Q103 -7 124 12Q101 3 83 12Z':
  squint?'M-34 36Q-12 25 9 34Q-10 30 -34 36ZM85 30Q105 23 123 30Q108 18 85 30Z':
  'M-36 30Q-21 18 9 27Q-17 24 -36 30ZM80 24Q104 15 122 27Q105 22 80 24Z','#805d76')
 const mouth=caught?edge13('M32 101Q33 85 49 85Q63 84 63 101Q64 117 50 117Q31 117 32 101Z','#7d3041',line,4.5)+
   F('M36 105Q46 100 60 104Q58 115 49 115Q38 114 36 105Z','#ff97ae'):
   F(squint?'M32 98Q50 95 62 98L59 103Q47 100 33 103Z':'M32 94Q45 101 61 95Q53 107 33 99Z','#9b4443')
 return frame.slice(0,at)+'<g data-face-part="'+mode+'" data-gaze09="'+gaze+'">'+brow+eye(0)+eye(1)+
  '<g data-slot="mouth">'+mouth+'</g></g></g>'
}

function dragonOrnament07(raw){return raw}
function dragonLocks06(info,original){
 const base=typeof original==='function'?original(info):original
 const {pose,face}=info,ink='#0c091e',snow='#fffdf4',cool='#d9d8fc',violet='#b4b2e4'
 const p=(d,c=snow,w=3.05)=>edge13(d,c,ink,w),s=(d,c=cool)=>fill13(d,c)
 const back=base.indexOf('M-161 69Q-211 -93')
 const crown=face===0?'':back<0?base:base.slice(base.lastIndexOf('<path',back))
 if(pose==='flat'){
   const rest=p('M-65 25Q-27 20 -8 -4L46 -13Q66 24 96 14Q92 31 74 30Q88 45 118 26Q114 44 92 47L-49 47Q-80 46 -75 33Q-67 42 -49 39Z')+
    s('M59 20Q88 48 110 35Q92 54 42 36L-18 42L-53 40L-15 31Z')
   if(info.capture07){info.capture07('<g data-hair="dragon-long">'+rest+'</g>');return crown}
   return '<g data-hair="dragon-long">'+g('scale(-1 1) rotate(10) scale(3.15457) rotate(-7)',rest)+crown+'</g>'
 }
 const n=info.fan07??({guard:3,wind:4,coil:6,fistA:5,fistB:7,parkHop:4,loft:5,fly:6,walkA:2,walkB:3,walkC:2,held:0}[pose]??1)
 const hr=info.tilt07??0
 const locks=cascade08(info,n)
 const drawn='<g data-hair="dragon-long" data-keyhair="'+n+'">'+locks+'</g>'
 if(info.capture07){info.capture07(drawn);return crown}
 return g('scale(-1 1) rotate(17) scale(3.15457) rotate('+(-hr)+')',drawn)+crown
}
function dragonWing05(...a){return pearlWing08.wing(...a)}
function dragonTail05(x,y,angle=-10){
 return drawGuardDragon05.tail(x,y,angle)
}

// 近、远肩共用。袖笼从肩头过去，肘下再饱满一圈，折线和袖口沿前臂转。
// 肘是两段手臂的交点，急转处收一段圆弧，握书和接防时袖口都锚在手腕上。
function dragonSleeve05(S,side,sx,sy,ex,ey,px,py){
 if(S.pearlWing08)return pearlWing08.sleeve(S,side,sx,sy,ex,ey,px,py)
 const w=S.sleeveWidth,edge=S.limbBorder*2
 const dx=ex-px,dy=ey-py,d=Math.hypot(dx,dy)||1,c=Math.min(.46,9/d)
 const a=ex+(sx-ex)*.32,b=ey+(sy-ey)*.32,u=ex-c*dx,v=ey-c*dy
 const base='M'+sx+' '+sy+'Q'+((a+sx)*.5)+' '+((b+sy)*.5-1.5)+' '+a+' '+b+'Q'+ex+' '+ey+' '+u+' '+v+'L'+px+' '+py
 const swell=Math.max(0,Math.min(1,(d-11)/15))
 const bell='M'+u+' '+v+'L'+(px+dx*.4)+' '+(py+dy*.4)
 const line=(col,border)=>limb13(base,col,w+border)+limb13(bell,col,w+5*swell+border)
 const fold=d>22?turn12(u,v,Math.atan2(dx,-dy)*180/Math.PI,
  g('scale('+side+' 1)',fill13('M-12 -3Q-11 1 -7 3L-4 5Q-8 0 -4 -5L-8 -2Q-8 2 -12 -3Z','#9fbec9'))):''
 return S.parkSleeve(line('#100e26',edge)+line(S.arm,0)+fold,side,5,sx,sy,ex,ey,px,py)
}
const drawGuardDragon05=(()=>{
 const ink='#100e26',paper='#fffdf7',gold='#ffce61',jade='#168d85',mint='#75ead9',ice='#b4d8e5',blush='#bb6f66'
 const P=(d,c,w=2.7)=>edge13(d,c,ink,w),L=limb13,F=fill13,E=oval13
 const at=(x,y,r,s,art)=>g('translate('+x+' '+y+') rotate('+r+') scale('+s+')',art)
 const cache=new Map(),part=layer13
 const stand=[[-17,-7,0,-18,-34],[15,-9,0,10,-34]]
 const brace=[[-42,-7,0,-40,-34],[43,-7,0,15,-33]]
 const bend=[[-42,-7,0,-48,-29],[43,-7,0,7,-24]]
 const steps=[
  [[-2,-99,-2,1,-2],[-24,-7,0,-23,-32],[19,-7,4,13,-34]],
  [[0,-101,-1,2,0],[-16,-7,0,-16,-36],[10,-16,8,-3,-35]],
  [[1,-99,1,3,2],[19,-7,4,13,-34],[-24,-7,0,-23,-32]],
  [[0,-101,-1,2,0],[10,-16,6,-4,-36],[-16,-7,0,-17,-36]]
 ]
 const still=[[0,-99,-2,2,0],[-1,-99,-2,1,-1],[-1,-98,-3,1,0],[0,-98,-2,2,1]]
 const stances={
 // 尾尖上挑，掌根向下压。另一只手不离背后。
 挑升:[
  [[-10,-82,-17,-5,-8],...bend,[-76,-46,-50,-45,-82],null],
  [[-9,-85,-16,-6,-5],...bend,[-75,-53,-53,-51,-86],null],
  [[-15,-75,-25,-9,1],...bend,[-73,-33,-54,-34,-95],null],
  [[-7,-89,-12,0,7],...brace,[-44,-49,-42,-54,-52],null]
 ],
 // 双臂托顶，先屈膝卸力，手掌始终在角外。
 下拍:[
  [[4,-84,6,12,7],...bend,[-79,-161,-72,-90,57],[-53,-176,-61,-73,81]],
  [[7,-77,6,13,11],...bend,[-73,-150,-71,-78,58],[-48,-163,-53,-65,76]],
  [[1,-91,1,10,-3],...brace,[-80,-167,-72,-97,60],[-53,-181,-62,-79,80]],
  [[0,-93,-4,8,-6],...brace,[-78,-117,-57,-82,29],[-57,-85,-28,-59,15]]
 ],
 // 侧身拍偏，近掌画弧越过远掌，再向侧后收。
 回旋:[
  [[6,-92,8,13,9],...brace,null,[-75,-98,-39,-71,-25]],
  [[13,-87,16,16,13],...brace,null,[-74,-79,-31,-64,-35]],
  [[8,-81,12,8,-7],...bend,null,[-49,-43,-12,-55,-73]],
  [[2,-91,1,7,-8],...brace,null,[15,-53,38,-74,-127]]
 ],
 // 冲旋需沉胯，以另一掌托腕。
 冲旋:[
  [[-12,-79,-23,-8,-7],...bend,[-82,-58,-57,-47,-8],[-62,-53,-24,-43,-16]],
  [[-4,-72,-17,-3,11],...bend,[-74,-55,-53,-42,-14],[-53,-50,-21,-39,-23]],
  [[-8,-79,-20,-4,6],...bend,[-77,-57,-54,-46,-7],[-57,-52,-25,-41,-11]],
  [[-3,-90,-9,3,-5],...brace,[-54,-66,-43,-56,-15],[-24,-67,10,-51,-12]]
 ],
 // 收圈触身，左掌朝来波，另一掌在胸前撑住。站位不随画格变化。
 震禅:[
  [[-3,-87,-8,1,-6],...brace,[-75,-87,-47,-69,6],[-19,-62,4,-47,-3]],
  [[7,-78,6,9,10],...bend,[-68,-83,-38,-58,3],[-18,-58,8,-41,5]],
  [[1,-86,-4,4,7],...brace,[-70,-85,-45,-64,-4],[-18,-60,9,-47,-13]],
  [[1,-94,-4,6,-3],...brace,[-47,-68,-43,-67,-27],[14,-62,34,-60,-76]]
 ],
 // 举拳只由已经起手的霸拳触发。两个接触格保持拳面固定，随后收拳。
 raise:[
  [[1,-93,-4,6,-3],...brace,[-44,-67,-44,-66,-28],[8,-62,29,-60,-61,'knuckle']],
  [[6,-89,4,7,-7],...brace,[-31,-63,-42,-66,-39,'knuckle'],[-15,-69,21,-56,8,'knuckle']],
  [[1,-80,-6,0,-9],...brace,[-23,-57,-35,-65,5,'knuckle'],[-31,-76,6,-50,16,'knuckle']],
  [[-11,-85,-14,0,0],...brace,[-12,-58,-34,-61,7,'knuckle'],[-69,-81,-25,-59,5,'fist']]
 ],
 霸拳:[
  [[-18,-93,-23,-4,-13],...brace,[-6,-56,-32,-66,5,'knuckle'],[-95,-90,-49,-69,0,'fist']],
  [[-9,-84,-11,2,14],...bend,[-8,-55,-33,-61,4,'knuckle'],[-95,-90,-45,-67,0,'fist']],
  [[-4,-84,-8,3,8],...bend,[-19,-54,-37,-60,12,'knuckle'],[-74,-83,-33,-59,6,'fist']],
  [[1,-90,0,7,3],...brace,[-35,-60,-34,-65,-5,'knuckle'],[-38,-73,5,-53,18,'knuckle']]
 ],
 recover:[
  [[1,-90,0,7,3],...brace,[-35,-60,-34,-65,-5,'knuckle'],[-38,-73,5,-53,18,'knuckle']],
  [[5,-94,5,9,-5],...brace,[-14,-45,-32,-60,-107,'relax'],[-5,-55,25,-54,-113,'relax']],
  [[1,-98,0,8,2],[-30,-7,0,-30,-35],[26,-12,-11,6,-35],[22,-49,-5,-59,-116,'relax'],[39,-45,43,-64,160,'relax']],
  [still[3],...stand]
 ],
 // 追不上那一招。先伸空，肩膀被掀开，迟到的手掌才回到面前。
 break:[
  [[1,-87,5,12,6],...brace,[-64,-68,-42,-57,-33],[-24,-60,12,-48,-72]],
  [[25,-104,23,27,16],[-42,-25,32,-26,-51],[43,-7,0,13,-34],[-63,-121,-33,-83,47],[85,-108,69,-67,52,'relax']],
  [[14,-88,11,14,9],[-40,-13,12,-27,-32],[43,-7,0,14,-30],[-56,-93,-39,-64,12],[61,-57,62,-59,-141,'relax']],
  [[-5,-80,-14,-7,-8],...bend,[-52,-52,-43,-42,-48],[23,-33,36,-46,-152,'relax']]
 ],
 // 肘钉在 (-8,-14)。同一张脸、同一条肩线、同一双鞋，只在第 2 格牵一下近肩。
 down:[[-41,-12,-8,-14,0,'limp'],[-4,-48,-8,-14,13],[-22,-31,-8,-14,35,'limp'],[-41,-12,-8,-14,0,'curl']].map(v=>
  [[-18,-35,-85,7,0],[70,-26,-78,43,-25],[77,-17,-75,39,-12],[-99,-15,-61,-14,-6,'relax'],v])
 }

 // 迎拳的四格分别为开手、截路、吃劲和卸力。脚底固定，第三格才按来拳落掌。
 // 每格定肩胯、两膝、掌缘、肘、掌角。腕在掌内，袖口顺腕停下。
 const guards08=[
  [ // 左直，抬起远手，顶在眉前
   [[-2,-93,-7,2,-6],[-40,-7,0,-34,-36],[42,-7,0,12,-31],[-52,-70,-43,-53,-27]],
   [[-7,-89,-11,-3,-10],[-40,-7,0,-44,-30],[42,-7,0,6,-30],[-84,-107,-51,-55,-14]],
   [[6,-86,4,7,8],[-40,-7,0,-30,-28],[42,-7,0,23,-31],[-92,-146,-61,-76,0]],
   [[4,-90,5,9,13],[-40,-7,0,-27,-32],[42,-7,0,21,-33],[-72,-104,-46,-63,21]]
  ],
  [ // 右直，近手由下向外摊开，翻腕压回
   [[0,-95,-4,4,0],[-40,-7,0,-30,-34],[42,-7,0,16,-31],[-26,-62,16,-46,-44]],
   [[-5,-90,-8,-3,-9],[-40,-7,0,-37,-33],[42,-7,0,9,-28],[-67,-85,-11,-49,-22]],
   [[8,-81,7,3,11],[-40,-7,0,-28,-26],[42,-7,0,18,-26],[-94,-120,-34,-72,2]],
   [[6,-86,4,6,15],[-40,-7,0,-27,-29],[42,-7,0,24,-29],[-58,-76,-4,-53,-33]]
  ],
  [ // 左摆，远肘先贴肋再撑开
   [[-2,-92,-6,3,-3],[-42,-7,0,-31,-32],[42,-7,0,13,-33],[-50,-77,-45,-59,-20]],
   [[-4,-87,-10,-4,-9],[-42,-7,0,-43,-32],[42,-7,0,7,-29],[-86,-113,-54,-62,8]],
   [[4,-82,1,-3,13],[-42,-7,0,-37,-26],[42,-7,0,20,-27],[-97,-128,-60,-65,7]],
   [[9,-88,11,12,16],[-42,-7,0,-24,-32],[42,-7,0,26,-33],[-78,-90,-49,-55,-37]]
  ],
  [ // 右摆，沿拳峰向上斜拨
   [[2,-92,0,5,4],[-42,-7,0,-29,-30],[42,-7,0,18,-31],[-29,-72,18,-52,-16]],
   [[-6,-85,-11,-5,-8],[-42,-7,0,-41,-27],[42,-7,0,9,-30],[-76,-94,-21,-60,-31]],
   [[8,-88,12,13,8],[-42,-7,0,-24,-32],[42,-7,0,19,-30],[-98,-162,-53,-84,-30]],
   [[9,-92,14,18,15],[-42,-7,0,-22,-31],[42,-7,0,24,-34],[-63,-120,-22,-72,15]]
  ],
  [ // 左上勾，先蹲再引拳掠过额角
   [[-3,-89,-8,-2,-5],[-41,-7,0,-38,-30],[42,-7,0,12,-27],[-55,-67,-46,-48,-39]],
   [[-9,-80,-14,-6,-14],[-41,-7,0,-45,-29],[42,-7,0,5,-25],[-102,-139,-66,-66,-20]],
   [[4,-100,9,19,8],[-41,-7,0,-24,-35],[42,-7,0,22,-36],[-87,-222,-77,-126,-34]],
   [[7,-93,11,15,17],[-41,-7,0,-24,-30],[42,-7,0,22,-33],[-77,-136,-57,-72,9]]
  ],
  [ // 右上勾，近腕翻转、抬肘，收掌拉回肩前
   [[0,-90,-5,2,-2],[-41,-7,0,-30,-31],[42,-7,0,15,-29],[-26,-62,14,-44,-56]],
   [[-9,-81,-12,-5,-12],[-41,-7,0,-41,-25],[42,-7,0,6,-25],[-105,-125,-55,-63,-40]],
   [[7,-101,14,24,12],[-41,-7,0,-20,-34],[42,-7,0,19,-36],[-91,-227,-69,-107,-32]],
   [[9,-92,13,16,19],[-41,-7,0,-22,-30],[42,-7,0,24,-33],[-70,-116,-23,-67,14]]
  ]
 ]


 // 前脚顶住，后脚承重。直掌沉肩、摆掌拧腰，上勾先蹲再昂头接。
 // 同一拳的接触和反推共用这一格，反作用力不再通过改变肢体造型来表达。
 // 按鲸鲸眼线校准肩心。直掌沉肩，摆掌转体，上勾的视线略往掌缘追。
 const brace09=[
  [[1,-123,-3,1,1],[-5,-121,-9,-3,-4],[-6,-122,-6,5,4],[3,-121,4,4,11]],
  [[2,-123,-2,0,1],[-4,-113,-7,-3,-4],[-3,-115,-5,2,6],[4,-121,4,4,9]],
  [[1,-123,-3,2,1],[-6,-121,-9,-4,-7],[-7,-122,-11,-4,2],[3,-121,4,4,10]],
  [[2,-123,-3,1,0],[-5,-115,-8,-3,-5],[-4,-114,-7,7,5],[4,-121,4,6,10]],
  [[1,-123,-2,2,0],[-6,-118,-10,3,-8],[-2,-119,1,15,1],[3,-121,3,7,10]],
  [[2,-123,-2,2,0],[-4,-111,-8,3,-6],[-1,-114,2,16,2],[4,-121,4,8,10]]
 ]
 function meet(f,j,point,palm=1,close=0,unit=.888){

  const [,[,ay,ar,ax,ak],[,by,br,bx,bk],[tx,ty]]=guards08[j][f]
  const b=brace09[j][f].slice(),hit=point?.length===2&&point.every(Number.isFinite)
  const drive=hip09[j%2][f]
  b[0]+=-Math.abs(drive)*48+close*11
  b[2]=b[2]*.36-drive*60+close*8
  b[3]=b[3]*.66-close*3
  const A=[-36,ay,ar,ax,ak],B=[36,by,br,bx,bk]
  if(f===1||f===2){
   if(j%2){B[1]=-11;B[2]=15;B[3]=26;B[4]=-31}
   else{A[1]=-10;A[2]=-13;A[3]=-23;A[4]=-30}
  }
  const x=hit?point[0]/unit:-[166,171,181,177,172,173][j],y=hit?point[1]/unit:ty
  const a=[x+36,y+24,tx,-62,0,'receive',x,y,j,f,palm/unit]
  return [b,A,B,j%2?null:a,j%2?a:null]
 }
 function palm(v,S){
  const [x,y,,,angle,type]=v,c=S.hand
  if(type==='receive')return ''
  let hand=''
  if(type==='fist')hand=P('M12 -11C8 -18 -2 -18 -9 -17Q-19 -18 -21 -10Q-24 -6 -21 0Q-24 5 -20 10Q-19 16 -9 17L3 17Q13 17 15 9L15 -5Z',c,3.7)+
   F('M-21 -8Q-13 -8 -5 -5L-21 -5ZM-21 1L-3 3Q-11 5 -21 4ZM-20 10L-7 11L-17 12Z',ink)+
   F('M8 -14Q2 -11 3 -6L9 -2Q5 -6 8 -14Z',ink)
  else if(type==='knuckle')hand=P('M-9 -8Q-2 -12 6 -9Q11 -6 10 3Q10 10 2 10H-4Q-12 10 -12 2Q-13 -5 -9 -8Z',c,2.3)+
   F('M-12 -3L-1 -2L-12 -1ZM-12 2L-1 4H-11Z',ink)
  else if(type==='limp'||type==='curl')hand=P((type==='limp'?'M4 -7Q-2 -9 -7 -5L-15 -4Q-21 -4 -19 2Q-18 6 -12 6':'M4 -7Q-4 -10 -8 -8Q-18 -15 -20 -9Q-20 -5 -14 -3Q-21 0 -18 4L-12 6')+'L-2 7Q7 8 9 3L9 -3Z',c,2.55)+L('M-6 0Q-11 -1 -12 4M-13 1L-16 1',blush,1.45)
  else if(type==='relax')hand=P('M-5 -8Q-11 -6 -10 0Q-10 9 -1 9Q8 10 9 1Q8 -6 3 -7Z',c)+L('M-5 -6Q-1 -6 -1 -2',blush,1.45)
  else hand=P('M-9 -1L-10 -13Q-10 -18 -6 -18Q-2 -23 1 -19Q7 -20 7 -14L7 -5Q12 -8 13 -3Q14 4 6 9Q-9 13 -9 -1Z',c)+
    F('M-7 1Q-4 6 5 5L10 1Q8 7 4 8Q-6 10 -7 1Z','#f7b498')+
    L('M-5 -16L-5 -8M1 -17L1 -9M8 -5L5 0M-5 -2Q-1 -4 2 -2',blush,1.55)
  const weight=type==='fist'?1:type==='knuckle'?1.34:type==='relax'?1.19:type==='limp'||type==='curl'?1.08:1.18
  return at(x,y,angle,weight,hand)
 }
 // 白色鳞腹与发饰同色的翡翠尾鳍。尾根跟腰，倒地时单独摆动末节。
 function tail(...a){return pearlWing08.tail(...a)}
 function paint(q,p,phase,f,face){
  f=Math.max(0,Math.min(3,f|0))
  const k=phase==='guard'?q.guard05||'拳':phase==='wind'?'raise':phase==='live'?'霸拳':phase
  const z=Object.hasOwn(stances,k)||k==='pace'||k==='sync'?k:'拳'
  const flat=z==='down',pause=z==='sync'||q.walk===false,walking=z==='pace'&&!pause,punch=z==='拳'?(q.punch05|0)%6:0
  const m=q.mouth05==null?f:q.mouth05&3
  face=flat?-1:Math.max(0,face|0)
  // 跟鲸鲸共用场深系数，掌心仍锁在同一个世界坐标。
  const zoom=flat?1:1.11*zoomAt09(q.depth09??366)/.46
  const key=[q.id,phase,zoom,z,f,face,punch,m,!!q.chant09,pause,q.eyesClosed05,q.leadPhase05,q.short09,q.size09,flat?q.peek09:null,flat?q.gaze09:null,flat?q.look:null,z==='拳'&&f!==0?q.catch08:null].join('/')
  if(cache.has(key))return cache.get(key)
  if(z==='拳'){
   const [b,A,B,U,V]=meet(f,Math.max(0,punch),q.catch08,q.size09,q.short09,scale15*zoom)
   const j=punch,near=j%2,active=U||V,point=active.slice(6,8),wide=active[10]
   const pivot=q.short09>.51?7:0,wrist=f===1?(near?[7+pivot,-87]:[-50+pivot,-97]):f===2&&!near?[pivot+(j===4?-50:-46),j===4?-121:-102]:putPoint12(b,near?20:-21,near?8:9),[sx,sy]=wrist,[cx,cy]=point

   const side=near?'Near':'Far'
   const turn=[-5,5,13,-12,-19,-14][j]
   const fist=f===2?'<g data-clash22="'+j+'">'+g('rotate('+turn+') scale(1.46)',palm([22,0,0,0,0,'fist'],wardrobe13.p21))+'</g>':''
   const meetHand=f===2?tr(cx,cy,g('scale('+wide+')',parry08(j,(sx-cx)/wide,(sy-cy)/wide,'hand',fist))):''
   const mark='<g data-guard08="'+j+'-'+f+'">'+(f===2?part('hand'+side,meetHand):'')+'</g>'
   const stroke=f===2?part('arm'+side,tr(cx,cy,g('scale('+wide+')',parry08(j,(sx-cx)/wide,(sy-cy)/wide,'arm')))):f===1||f===3?smear09(j,f,point,sx,sy,b):''
   const closed=f===0||f===3

   const poses=w6Art.boxing(j,f,m,q.chant09,q.short09)+stroke+mark
   const result='<g data-boss="21" data-outfit="p21" data-cel="bo21'+phase+f+'" data-phase="'+phase+'" data-defense="拳" data-expression="'+face+'" data-torque09="'+hip09[near][f]+'">'+g('scale('+zoom+')',poses)+'</g>'
   if(cache.size>320)cache.clear()
   cache.set(key,result)

   return result
  }
  const art=w6Art.full(q,z,f,m,walking,zoom)
  const hand=z==='霸拳'&&f<=1?part('handNear',palm(stances[z][f][4],wardrobe13.p21)):''
  const result='<g data-boss="21" data-outfit="p21" data-cel="bo21'+phase+f+'" data-phase="'+phase+'" data-defense="'+z+'" data-expression="'+face+'">'+g('scale('+zoom+')',art)+hand+'</g>'
  if(cache.size>320)cache.clear();cache.set(key,result);return result
 }
 paint.tail=(x,y,angle)=>part('tail',tail(false,0,[x,y],angle))
 return paint
})()

