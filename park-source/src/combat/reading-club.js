const w6Art=(()=>{
 const use=id=>'<use href="#w6-'+id+'"/>'
 const at=(t,s)=>'<g transform="'+t+'">'+s+'</g>'
 const tr=(x,y,s)=>at('translate('+x+' '+y+')',s)
 const zoom=(k,s)=>at('scale('+k+')',s)
 const line=(d,c='#100e27')=>'<path fill="'+c+'" d="'+d+'"/>'
 const edges=(d,c='#fffcf7',w=3)=>'<path stroke="#0e0b24" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" fill="'+c+'" d="'+d+'"/>'
 // 裁片号：[脚底中线、地面、全身比例、口心、口心、口角、口型倍率]
 const pin={
  D0:[285,594,.408,258,277,0,1.18],D1:[280,593,.408,250,279,0,1.18],D2:[267,589,.410],D3:[286,589,.410],
  M0:[269,594,.409,258,276,0,1.18],M1:[250,594,.409,242,277,0,1.18],M2:[275,589,.41,241,293,0,1.18],M3:[271,589,.41,213,293,0,1.18],
  T0:[250,481,.5],T1:[250,481,.5],T2:[250,481,.5],T3:[250,480,.5],T4:[250,480,.5],T5:[250,480,.5],
  P0:[249,470,.501,220,214],P1:[203,470,.503,160,229],P2:[233,470,.494],P3:[258,474,.501,186,253,-4],P4:[197,478,.5,167,167,12],P5:[195,478,.498],
  A0:[245,454,.522,196,210],A1:[240,454,.522,203,210],A2:[242,448,.518,184,265,-9],A3:[219,449,.505,225,151,6],A4:[218,449,.514],A5:[220,405,.518],
  B0:[225,479,.506],B1:[205,482,.498],B2:[207,481,.506],B3:[210,460,.514],B4:[222,427,.502],B5:[211,443,.521],
  F0:[224,461,.51],F1:[219,445,.518],F2:[241,439,.54],F3:[227,383,.54],F4:[227,383,.54],F5:[227,383,.54],
  G0:[242,487,.509],G1:[217,462,.515],G2:[220,458,.517],G3:[216,476,.507],G4:[222,482,.506],G5:[214,420,.511]
 }
 function cel(id,lip=-1,overlay='',extra='',offset=''){
  const [x,y,s,u,v,r=0,k=1]=pin[id]||pin[id.slice(0,2)]
  const talk=lip>=0&&u?'<g data-slot="mouth" data-lip06="'+lip+'">'+at('translate('+u+' '+v+') rotate('+r+') scale('+k+') translate(-231 -219.5)',use('lip'+lip))+'</g>':''
  if(id==='P2')overlay+='<path d="M173 213Q176 210 180 213T186 213Q188 213 190 216" fill="none" stroke="#774250" stroke-width="3.2" stroke-linecap="round"/>'
  if(id==='G5')overlay+=line('M186 211H209V232H186Z','#ffdec0')+edges('M191 216Q198 214 204 215Q206 227 200 227Q194 227 191 216Z','#ff9998',3)
  const ink='<g data-drawing06="'+id+'" transform="'+offset+'scale('+s+') translate('+(-x)+' '+(-y)+')">'+use(id)+overlay+talk+'</g>'
  return ink+extra
 }
 // 袖子接管前景手时，把原画挡住的拳头收进里衬。肩口从贴肤的袖箍接到肘弯。
 const nearPatch={
  P0:edges('M267 256Q273 232 292 238Q310 242 314 257L316 293Q295 321 264 293L255 278Z','#fffcf7',5.4)+
   line('M261 274C284 285 295 275 308 254Q305 290 279 295Z','#d4cdf7'),
  P3:edges('M230 278Q228 264 239 260Q250 254 261 262Q277 268 285 289L287 316Q258 331 229 311Z','#fffcf7',5.4)+
   line('M232 294Q255 307 278 282Q277 308 253 315L233 309Z','#d4cdf7'),
  P4:edges('M202 248Q205 220 227 220Q251 222 254 251L267 291Q234 288 207 274Z','#fffcf7',5.6)+
   line('M206 253Q225 273 249 244Q249 271 216 274Z','#d4cdf7')
 }
 // 远肩朝出掌方向转。原本留在胸前的握拳、袖束和竖向袖口全部让给肩膀和后发。
 const farPatch={
  P4:line('M116 240Q116 212 144 212L154 218L157 258L140 270L122 269Z')+
   line('M121 218Q106 242 124 270L128 300Q141 289 140 259L145 234Z','#d4cdf7')+
   line('M125 254Q129 269 126 281Q149 267 135 233Z','#a99ee0')+
   edges('M107 238Q117 207 156 218Q146 232 142 250L111 251Z','#ffdec0',5.6)+
   
   line('M160 224Q171 216 179 221L155 241L146 257L143 248Q147 234 160 224Z','#fffcf7'),
  P1:line('M137 259Q148 243 166 253L163 288L157 319L136 312Z')+
   line('M120 260Q117 285 130 294Q129 283 134 277Q131 292 142 303L144 291Q146 304 156 308Q153 289 160 278L153 260Z','#d4cdf7')+
   edges('M118 271Q126 249 161 251Q153 262 151 280L119 282Z','#ffdec0',5.6)
 }
 function boxing(j,f,lip,chant,close){
  const near=j%2,hook=j>>1,active=f===2||f===1
  const frame=f===0?'P0':f===1?(near?'P3':'P1'):f===3?(hook===2?'P0':'P3'):hook===2?'P4':near?'P0':'P1'
  const dx=close>.51&&active?7:0
  return tr(dx,0,cel(frame,chant?lip:0,active?(near?nearPatch[frame]:farPatch[frame]):''))
 }
 // 末端两格以手背为轴回腕，冲击线和白袖一起减速。
 const arc=(n,reverse=false)=>{
   const a=reverse?'scale(-1 1)':''
   const trail=n===0?'M-108 -80Q-74 -126 -5 -106Q-63 -131 -108 -80ZM-107 -97Q-87 -118 -62 -116Q-82 -114 -107 -97Z':
    n===1?'M-101 -47Q-96 -103 -57 -123Q-83 -100 -101 -47ZM-112 -67L-114 -41L-118 -69L-106 -62L-103 -83Z':
    'M-96 -122Q-78 -54 -11 -81Q-71 -60 -96 -122ZM-94 -88Q-76 -63 -48 -69Q-80 -68 -94 -88Z'
   return at(a||'scale(1)',line(trail)+tr(-2,3,line(trail,'#fffdf7')))
 }
 const kicks={
  '挑升':['A1','A2','A2','P3'],'下拍':['A3','A4','A3','P0'],
  '回旋':['D3','A1','A2','A0'],'冲旋':['A2','A4','P2','A0'],
  '震禅':['D2','D3','A4','P0'],'raise':['A0','P0','P3','P1'],
  '霸拳':['P1','P1','A1','P0'],'recover':['P3','A0','D1','T0'],
  'break':['B0','B1','B2','B3']
 }
 function flat(f,peek='doze',look=-1,gaze=look){
  const spotted=peek==='caught',uncertain=peek==='squint',alert=peek==='watch'||spotted
  const side=gaze===look?'L':'R'
  const id=(spotted?'F5':alert?'F4':uncertain?'F3':'')+side
  let fx='',overlay=peek==='watch'?at('translate(131 335) rotate(-6) scale(.89) translate(-231 -219.5)',use('lip0')):''
  if(spotted)fx=edges('M-101 -76L-114 -84L-110 -91L-98 -81ZM-103 -70L-116 -70L-117 -76L-104 -74Z','#ffcf6e',2.1)
  else if(f===1||f===3)fx=tr(-57,4,line('M-21 -18L-29 -32L-26 -33L-19 -19ZM-22 -14L-35 -22L-34 -25L-21 -17Z'))
  else if(f===2)fx=line('M82 -87Q104 -92 116 -68Q106 -87 82 -87ZM97 -92Q110 -91 118 -79Q110 -89 97 -92Z')
  return '<g data-face-part="'+(peek==='doze'?'vacant':peek)+'" data-gaze09="'+gaze+'">'+cel(id.length>1?id:'F3',-1,overlay,fx)+'</g>'
 }
 function full(q,z,f,m,walking,scale){
  if(z==='down')return flat(f,q.peek09,q.look,q.gaze09)
  if(z==='pace'||z==='sync'){
   if(walking)return cel('M'+f,m)
   return cel('T'+(q.eyesClosed05?4:m))
  }
  const id=(kicks[z]||kicks.recover)[f]
  let fx=''
  if(z==='break'&&f<2)fx=tr(f?76:71,f?-178:-160,edges('M0 -11Q-12 1 -6 9C-3 14 10 11 7 4Z','#a9e6fe',2)+line('M-4 1Q-6 5 -2 8L0 6Q-4 4 -4 1Z','#fffdf7'))
  if(z==='回旋'&&f<=2||z==='挑升'&&f<2||z==='冲旋'&&f===0)fx+=tr(-12,z==='冲旋'?29:0,arc(f))
  if(z==='下拍'&&f<=1)fx+=at('translate(0 -84) rotate(38 -85 -80)',arc(f))
  if(z==='震禅'&&f===1)fx+=tr(-40,-16,at('scale(.77 1)',arc(0)))
  if(z==='raise'&&f===3){
   // 蓄力时手还未从袖口送出，先把肘折到胸侧。
   return cel(id,0,farPatch.P1,fx)+edges('M-39 -108Q-47 -108 -52 -95Q-56 -81 -42 -81Q-29 -85 -33 -96Z')+
    line('M-50 -93Q-43 -87 -35 -94Q-42 -80 -48 -85Z','#d4cdf7')+
    edges('M-54 -100Q-60 -103 -59 -111Q-58 -117 -54 -118L-45 -117Q-37 -112 -41 -107Q-39 -101 -45 -99L-52 -99Z','#ffdec0',2.9)+
    line('M-58 -112Q-50 -111 -48 -109L-58 -110ZM-58 -107Q-54 -107 -50 -105H-58Z')
  }
  if(z==='霸拳'&&f<=1){
   // 特殊霸拳在 05 的接触点 (-95,-90) 锁两格。袖口按演员景深校正，脚底不动。
   const cx=-95/scale,cy=-90/scale
   return cel(id,0,farPatch.P1,fx)+tr(cx,cy,
     edges('M1 -13Q26 -12 '+(-cx-44)+' '+(-110-cy)+'Q'+(-cx-34)+' '+(-108-cy)+' '+(-cx-36)+' '+(-94-cy)+'Q'+(-cx-41)+' '+(-77-cy)+' 0 12Z')+
     line('M5 6Q28 14 46 -6Q39 14 6 11Z','#d4cdf7')+edges('M12 -14Q16 -21 24 -14Q26 -4 25 2T22 16Q15 19 11 12Z')+line('M17 -9Q22 -3 16 12Q22 9 23 1Z','#d4cdf7'))
  }
  return cel(id,id==='A4'||id==='P2'||z==='break'?-1:0,'',fx)
 }
 function held(f){
  const id=f<0||f===9?'G1':f===0?'G0':f%2?(f===5?'G3':'G2'):f===8?'G1':'G4'
  const [x,y]={G0:[238,245],G1:[209,214],G2:[216,222],G3:[214,199],G4:[215,219]}[id]
  return '<g data-drawing06="'+id+'" transform="translate(-13 -149) scale('+(pin[id][2]*1.11)+') translate('+(-x)+' '+(-y)+')">'+use(id)+'</g>'
 }
 function generic(q,pose,face){
  if(pose==='held')return held(face)
  if(pose==='flat'||pose==='down')return flat(0,q.peek09,q.look,q.gaze09)
  let id=pose==='rest'&&face===9?'T5':({
    hitA:'B1',hitB:'B2',fly:'B4',loft:'B4',toss:'F0',drop:'F2',stream:'G1',tumble:'G2',latch:'P2',
    guard:'P0',stagger:'B0',gasp:'B3',coil:'P3',wind:'A0',fistA:'A1',fistB:'D3',parkHop:'G5',
    walkA:'M0',walkB:'M1',walkC:'M2',walkD:'M3',
    enterA:'G5',enterB:'A5',enterC:'P3',enterD:'P0',enterE:'A0',enterF:'T0'
  })[pose]||'T0'
  if(q.state==='hit'&&face>0)id=face===9?'B0':face%2?id==='B1'?'B1':'B2':id==='B1'?'P5':'P2'
  if(q.state==='toss')id=pose==='stream'?'F0':pose==='loft'?'B4':'G3'
  return zoom(1.11,cel(id))
 }
 function raw(q,pose,face){
  return '<g data-boss="21" data-outfit="p21" data-cel="'+pose+'" data-expression="'+face+'">'+generic(q,pose,face)+'</g>'
 }
 function gallery(){
  const actor=(id)=>zoom(1.11,cel(id,id[0]==='M'?0:-1))
  const row=(name,ids,ms)=>({name,ms,frames:ids.map(id=>typeof id==='string'&&id.charAt(0)!=='<'?actor(id):id)})
  const phase=(name,z,ms)=>row(name,[0,1,2,3].map(f=>zoom(1.11,full({},z,f,0,false,1.11))),ms)
  return [
   row('背手 · 踱步',['D0','M0','M1','M2','M3','D1','T0','T4','T0'],[290,135,135,135,135,145,175,83,260]),
   row('跟念 · 口型',['T0','T2','T3','T1','T0','T4','T5'],[210,190,185,175,230,90,420]),
   row('落脚 · 起势',['A5','G5','P3','P0','A0','T0'],[80,74,74,84,114,256]),
   phase('挑升 · 向下卸力','挑升',[46,49,39,44]),
   phase('下拍 · 双袖托顶','下拍',[46,49,39,44]),
   phase('回旋 · 侧掌拨开','回旋',[46,49,39,44]),
   phase('冲旋 · 沉肩','冲旋',[46,49,39,44]),
   phase('词场转动 · 合臂','震禅',[46,49,39,44]),
   {name:'霸拳 · 提肘接拳',ms:[55,56,54,54,46,49,39,44],get frames(){return ['raise','霸拳'].flatMap(z=>[0,1,2,3].map(f=>window.parkFight.sample(21,z,f,-1)))}},
   phase('收势 · 理袖','recover',[90,90,100,200]),
   phase('破防 · 慢一拍','break',[58,58,57,57]),
   row('受击 · 卸力',['P0','B1','P5','B2','P2','B0','B3'],[150,65,90,65,90,140,180]),
   row('被提 · 连打',[0,1,2,0,5,6,0,7,8,-1].map(held),[185,70,85,130,70,85,130,70,85,300]),
   row('腾空 · 跌落',['G3','B4','F0','F2','B5',flat(0)],[74,84,81,69,76,320]),
   row('装晕 · 偷看',[flat(0),flat(1),flat(2),flat(3),flat(0,'squint'),flat(0,'watch'),flat(0,'caught'),flat(0)],[500,85,85,130,140,540,270,460])
  ]
 }
 return {boxing,full,held,raw,cel,gallery}
})()
window.dragonBook06=w6Art.gallery();window.dragonBook06.push(...__json("art/boss/book-timing.json"))


const C6=(()=>{
 const phases={
  street:'J0 J0 E0 E0 E1 E1 E2 E2 E0 E3 J0 J0',
  idle:'S0 S0 S0 S1 S2 S3 S3 S0',
  carry:'J0 I0 I1 I2 I3 I4 I3 I2 I3 I4 I3 I2 I3 I4 I5 I6 I7 J0',
  guard:'N0 G0 G1 G1 G1 G0 N0 J0',
  wind:'J0 J3 N0 G0 I1 I2 I3 G3',
  live:'G3 I3 I2 R1 R1 R2 N2 R3',
  recover:'R3 I6 I5 I7 R3 J0 J0 J0',
  ring:'J3 F0 F1 F1 F1 O7 O2 O2 O2 F1 J3 J0',
  speed:'N0 I1 I2 G3 G3 I4 I5 J0',
  break:'D0 O5 J2 J1 J3 N0 R3 J0',
  hitA:'O5 R1 J2',hitB:'D0 O5 R1',stagger:'R1 J1 J3',loft:'D0',fly:'D0',held:'J0',rest:'J0',
  down:'D2',kneel:'D0 O5 D1 D1 D2 D2 D3 N0 J0',
  injected:'J0 F2 F2 F3 F3 F3',shade:'J3 F0 F1 F1 F1 F1 F0 J3',
  drop:'L0 L1 L1 L2 L2 L2 L2 L2 L2 L2 L3 H2 H2 H2 H2',
  loose:'T0 T0 T3 T2 T1 T1 T2 T3',
  caught:'U3 U2 U2 U1 U3 U0 U0 U3',
  impact:'B1 K0 B3 B1 B1 K1 B3 K2 K3 B1',
  stumble:'F2 F2 F3 F3 A0 H0 H1 H1 T0 T3 T2 T1 H3 P1 P2 P2 P0 P3 P1 A2 A3 P0 P1 P2 P2 P3 H3 Q0 C0 Q1 C1 Q2 C2 M0 M1',
  collapse:'M1 M2 M2 M3 M3 M3 C3 C3 C3 C3 C3'
 }
 const chains={
  low:'G3 N3 I3 R2 R2 R0 I5 R0',
  rise:'R0 G0 R1 G2 G2 N2 R2 R3',
  dart:'G3 I3 R0 R1 R1 J2 R2 N0',
  hook:'N0 G0 I2 G3 G3 I3 R0 R3',
  feint:'G3 I3 I1 R0 R0 I1 I0 J0',
  jab:'J0 J3 N0 R1 R1 N1 J2 R2',
  slam:'R2 N2 O7 O2 O2 F1 R2 R3'
 }
 for(let p of [phases,chains])for(let k in p)p[k]=p[k].split(' ')
 const clip=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>'
 const ink='#100d23',fire='#ff8a36',light='#fff6df'
 // 实线收锋。每一笔都贴在发梢、袖边、足底的运动轨迹上。
 const cuts={
  run1:['M42 -147Q97 -125 147 -147Q113 -120 42 -147M53 -92Q98 -68 147 -92Q116 -60 53 -92','M59 -134Q117 -113 165 -148Q137 -108 59 -134','M78 -42L152 -51L100 -42Z'],
  run2:['M57 -145Q126 -88 169 -128Q143 -85 57 -145M62 -60L145 -43L121 -42Z','M82 -129Q133 -100 181 -137Q145 -94 82 -129','M108 -76L150 -91L133 -88Z'],
  lift:['M-33 -64Q-108 -61 -140 -118Q-116 -54 -33 -64M-66 -126Q-106 -121 -133 -147Q-105 -115 -66 -126','M-54 -89Q-108 -76 -141 -136Q-108 -71 -54 -89','M-33 -16Q-76 -14 -99 -39Q-68 -11 -33 -16'],
  sweep:['M-31 -62Q-120 -46 -149 -84Q-128 -37 -31 -62M67 -71Q115 -54 151 -86Q123 -47 67 -71','M-71 -106L-158 -129L-120 -115Z M65 -89L168 -120L128 -102Z','M-37 -22Q-94 -8 -120 -50Q-97 -14 -37 -22'],
  down:['M-26 -128Q-51 -183 -132 -193Q-54 -189 -26 -128 M56 -165Q103 -138 147 -139Q93 -133 56 -165','M-50 -146Q-102 -191 -166 -176Q-110 -198 -50 -146','M-74 -134L-146 -153L-113 -150Z'],
  block:['M42 -113Q102 -89 152 -135Q119 -83 42 -113 M67 -81L155 -96L109 -85Z','M41 -123Q102 -99 156 -149Q123 -102 41 -123','M-33 -119L-87 -65L-58 -96Z'],
  jab:['M-38 -144L-160 -130L-97 -144Z M-86 -74L-163 -100L-108 -88Z','M-47 -133Q-113 -135 -158 -107Q-123 -137 -47 -133','M-62 -56L-124 -63L-92 -55Z'],
  toss:['M-99 -65Q-152 -85 -140 -176Q-146 -93 -99 -65 M98 -75Q145 -95 143 -173Q152 -97 98 -75','M-82 -47Q-156 -95 -115 -183Q-145 -91 -82 -47','M-33 -42L-71 17L-55 -18Z M23 -53L75 11L51 -26Z'],
  flop:['M-124 -83Q-134 -135 -73 -194Q-140 -139 -124 -83 M-160 -81Q-164 -129 -111 -173Q-169 -133 -160 -81','M-98 -97Q-115 -154 -40 -211Q-123 -153 -98 -97','M-78 -52L-53 -111L-73 -81Z'],
  hitFloor:['M-137 -51Q-125 -102 -46 -142Q-121 -110 -137 -51 M-166 -38L-113 -121L-155 -73Z','M-145 -42Q-128 -99 -68 -125Q-132 -105 -145 -42','M-33 -41L4 -92L-26 -60Z']
 }
 function speed(id){
  if(!id)return ''
  const d=cuts[id]
  return '<g data-streak06="'+id+'">'+clip(d[0],ink)+clip(d[1],fire)+clip(d[2],light)+'</g>'
 }
 function pose(k,x=0,y=0,streak='',angle=0){
  const w=k[0]==='I'||k[0]==='O'
  const art=w?newCel05('C'+(k[0]==='I'?8+(+k[1]):+k[1])):'<use href="#c6-'+k+'"/>'
  return '<g data-drawing06="'+k+'" transform="translate('+x+' '+y+') rotate('+angle+')">'+speed(streak)+art+'</g>'
 }
 const fig=(...args)=>g('scale(1.178)',pose(...args))
 const boss=(z,f,inside,tags='',face=0)=>'<g data-outfit="apricot" data-boss="36" data-cel="bo36'+z+f+'" data-performance="'+z+'" data-ink36="'+f+'" data-expression="'+face+'" '+tags+'>'+inside+'</g>'
 const solo=(z,f,k,tags='',...args)=>boss(z,f,fig(k,...args),tags)
 function pick(q,z,f,face,points){
  if(z==='flat')return kneel(q.state==='down'?(q.t??155):155)
  if(/^walk[A-D]$/.test(z)){f=3+'ABCD'.indexOf(z.at(-1))*3;z='carry'}
  if(z==='sync')z='speed'
  if(q.ko09!=null){
   const n=Math.max(0,Math.min(5,q.ko09))
   return solo('injected',n,phases.injected[n],'data-daze09="'+n+'"')
  }
  const arm=q.armStep05,m=arm?.style
  let list=m?chains[m]:phases[z]||phases.rest
  let n=m?arm.f:q.ink36??(points?f*2:f|0)
  if(z==='hitA'||z==='hitB'||z==='stagger')n=face>0?Math.min(2,face-1):n
  n=clamp(n|0,0,list.length-1)
  let k=list[n],effect=''
  if(z==='held'&&face>0)k=face===7?'D0':face===5?'R1':'O5'
  if(z==='carry'){
   const [a,b]=port09[n]
   effect=({2:'run1',4:'run2',8:'run1',12:'run2',15:'run1'})[n]
   const v=carryArms09(n,q.air30)+tr(b,-a,pose(k,0,0,effect))
   return boss(z,n,g('scale(1.178)',v),'data-skirt="apricot"',face)
  }
  let rear='',front=''
  if(arm){
    const t=tr(0,-45,arm.art)
    rear=tr(0,-45,accent05(n))+t
    /* apricot-hem07 */
    if(k==='O2'||k==='O7')front='<g clip-path="url(#hem07)">'+t+'</g>'
    else if(['J0','J3','F1','I1','I2','I3','N0','R0'].includes(k))front='<g clip-path="url(#sweep05)">'+t+'</g>'
    if(n===2||n===5)effect=({low:['sweep','run1'],rise:['lift','sweep'],dart:['jab','run1'],hook:['block','run2'],feint:['run1','run2'],jab:['jab','lift'],slam:['down','sweep']})[m][n===2?0:1]
  }else if(['wind','live','ring','speed','guard','recover','break'].includes(z)){
    const [u,v]=wristRoot36(z,n)
    rear=whip08(z,n,u,v)+whipArtist08.guardArm(z,n)
    if(['live','speed','ring'].includes(z))rear+=tr(u,v,whipInk09(z,n))
    effect=({live:{2:'jab',5:'sweep'},guard:{1:'block',5:'run1'},speed:{2:'run1',4:'run2'},ring:{5:'down',8:'sweep'},break:{1:'lift'},recover:{1:'run2'}})[z]?.[n]
  }
  if((z==='live'||z==='wind')&&rear&&duel?.chase30&&q.id===duel.q.id){
   const raw=arm?'<path d="'+arm.outline30+'" fill="currentColor" stroke="#071429" stroke-width="2"/>':''
   duel.chase30.ink={k:(m||z)+n,z,svg:arm?tr(0,-45,raw):rear}
   if(arm&&n>=1&&n<=6){
    // 只用实际抽出的主腕轮廓，围绕腕根叠色。正中的原色鞭始终画在最上面。
    const dir=({low:.78,rise:-1,dart:-1,hook:1,feint:1,jab:-1,slam:1})[m]
    const size=[0,.36,.81,1,.94,.63,.29][n]
    let fan='',rim=''
    for(let j=9;j>0;j--){
     const angle=-dir*j*1.49*size
     const band='<path fill="'+spectrum[10-j]+'" opacity="'+(.91-.039*j)+'" transform="rotate('+angle+')" d="'+arm.outline30+'"/>'
     if(j>2)fan+=band;else rim+=band
    }
    // 宽色带在两人背后，主腕前景只跟两道窄亮边，避开遮脸和投影。
    duel.chase30.ink.fan=tr(0,-45,fan)
    rear=tr(0,-45,rim)+rear
   }
  }
  const torso='<g data-skirt="apricot" data-recoil06="'+(m||z)+'">'+pose(k,0,0,effect)+'</g>'
  return boss(z,n,g('scale(1.178)',rear+torso+front),'',face)
 }
 function kneel(t){
  const i=[33,64,98,134,202,249,287,322].filter(u=>u<=t).length
  return solo('flat',i,phases.kneel[i],'data-kneel09="'+i+'"',0,0,i===1?'lift':i===2?'sweep':'')
 }
 function loose(mode,f,h=0){
  const i=f%8,grip=mode==='held',drop=mode==='drop',reaction=h>0&&h<=9
  let k=drop?phases.drop[clamp(f-4,0,14)]:reaction?phases.impact[h]:grip?phases.caught[i]:phases.loose[i]
  if(!grip&&reaction)k=({1:'K0',2:'A1',5:'B3',6:'H1',7:'K2',8:'H1',9:'H2'})[h]||'H2'
  const fx=({1:'jab',5:'lift',7:'toss',8:'run1'})[h]||''
  const offset={U0:[0,-4],U1:[0,2],U2:[0,-1],K0:[-15,-8],B3:[-19,-4],K1:[-22,-7],K2:[0,-10],K3:[-4,1]}[k]||[0,0]
  return solo(mode,f,k,'data-loose06="'+k+'" data-empty09="'+h+'"'+(drop?'':' data-injected09="5"'),...offset,fx)
 }
 function needle(age){
  if(age<446)return loose('drop',4+Math.floor(age/42))
  const n=Math.min(5,Math.floor((age-446)/56))
  const k=['L3','H2','T2','T1','T2','T3'][n]
  return solo('drop',n+15,k,'data-empty09="0" data-loose06="'+k+'" data-injected09="'+n+'"')
 }
 function shade(i){return solo('shade',i,phases.shade[i])}
 function stumble(i,empty){
  const d=stumble09.pose(i)
  let k=phases.stumble[i]
  if(i<8&&empty)k=['K0','K3','H1','H2','H2','H2','H2','H2'][i]
  const x=i>=27?d-62:0
  const fx=i===0&&empty?'jab':i===31?'flop':i===33?'hitFloor':''
  const arc=k==='C1'?[13,-5,-10]:k==='Q2'?[-3,-2,-2]:[0,0,0]
  const actor=tr(x+arc[0],arc[1],fig(k,0,0,fx,arc[2]))
  const fallen=empty||i<4?'':stumble09.book(i,d)
  return '<g data-stumble="'+i+'" data-loose06="'+k+'" data-daze09="'+Math.min(i,5)+'" stroke-linejoin="round" stroke-linecap="round">'+actor+fallen+'</g>'
 }
 function ground(f,empty){
  const k=phases.collapse[f]
  const impact=f<5?tr(0,0,clip(['M-220 0L-239 -4L-184 -4L-265 -19L-163 -7Z M90 -6L171 -20L135 -4L208 -7L108 0Z','M-187 -1L-258 -5L-205 -5L-249 -13Z M110 -5L187 -11L154 -2Z','M-212 -5L-253 -10L-223 -2Z M146 -4L206 -9L174 -3Z','M-255 -4L-280 -6L-270 -4Z M190 -3L212 -4L208 -2Z','M190 -3L207 -4L202 -2Z'][f],'#ffddab')):''
  const off=[0,-3,-1,0,0,0,0,0,0,0,0][f]
  return '<g data-hope="'+f+'" data-loose06="'+k+'" data-index09="'+Math.min(1,f/3)+'">'+impact+tr(125,off,fig(k))+(empty?'':stumble09.book(34,stumble09.travel))+'</g>'
 }
 return {pick,kneel,loose,needle,shade,stumble,ground,phases}
})()

