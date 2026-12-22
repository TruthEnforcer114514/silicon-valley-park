addEventListener('blur',()=>{releaseChain18();keys.clear();clearStride16()})
document.addEventListener('visibilitychange',()=>{if(document.hidden){releaseChain18();keys.clear();clearStride16()}})

// 硅谷乐园 · 七处街景，坐标与总图24的原有道具对齐。以游戏时间采样，折返保留收尾。
// 每次开局单独创建；离屏不拼图、不改状态。
function makeParkEvents(){
 const zones=[
  cone20,
  {x:5680,y:429,r:102,depth:39,label:'踢回越界球'},
  {x:13362,y:423,r:96,depth:32,label:'踩投递机'},
  {x:15543,y:437,r:98,depth:35,label:'碰掉吸管'},
  {x:18739,y:433,r:123,depth:36,label:'推送货车'},
  {x:20820,y:435,r:108,depth:37,label:'吹终场哨'},
  {x:26013,y:465,r:112,depth:38,label:'取双人票'}
 ]
 const when=zones.map(()=>-Infinity), times=zones.map(()=>0)
 const ready=(i,t)=>!!zones[i]&&t-when[i]>=(i===0?1.08:.48)
 let kickSide20=1
 function use(i,t,side=1){
  if(!ready(i,t))return false
  if(!i)kickSide20=side
  when[i]=t
  times[i]++
  return true
 }
 const ink='#29243d',paper='#fff4cd',gold='#ffbf4d',red='#e75339',jade='#41968a',night='#1a2038',dark='#7d413b'
 const clamp=x=>Math.min(1,Math.max(0,x)),move=(t,start,length)=>clamp((t-start)/length),arc=u=>4*u*(1-u)
 const num=v=>Math.round(v*100)/100
 const g=(x,y,s,a=0,k=1,h=k)=>`<g transform="translate(${num(x)} ${num(y)}) rotate(${num(a)}) scale(${num(k)} ${num(h)})">${s}</g>`
 const fill=(c,w,b)=>`fill="${c}" stroke="${w?b:'none'}" stroke-width="${w}"`
 const path=(d,c,w=3,b=ink)=>`<path d="${d}" ${fill(c,w,b)}/>`
 const line=(d,c=ink,w=3)=>path(d,'none',w,c)
 const box=(x,y,w,h,c,r=0,l=3,b=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${fill(c,l,b)}/>`
 const dot=(x,y,r,c,w=3,b=ink)=>`<circle cx="${x}" cy="${y}" r="${num(r)}" ${fill(c,w,b)}/>`
 const text=(x,y,s,z,c=ink)=>`<text x="${x}" y="${y}" font-family="Consolas,Microsoft YaHei,sans-serif" font-size="${z}" font-weight="900" text-anchor="middle" fill="${c}" stroke="none">${s}</text>`
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const shadow=(x,y,w)=>`<ellipse cx="${x}" cy="${y}" rx="${num(w)}" ry="8" fill="#321d4050" stroke="none"/>`
 const glint=path('M0 -20Q2 -3 15 0Q2 3 0 20Q-3 3 -15 0Q-3 -3 0 -20Z',paper,2)
 const spark=(x,y,t,len=.32)=>t<0||t>=len?'':g(x,y,repeat(7,i=>g(0,0,path('M-4 -23L0 -53L5 -21Z',gold,2),51*i)),t*55,.55+arc(t/len)*.65)
 const coupon=(s='001',c=paper)=>path('M-45 -22H45V8L31 24H-45Z',c)+path('M31 24V8H45Z','#d77845',0)+text(-5,11,s,32)
 const cone=path('M-33 -8L-9 -88Q0 -104 9 -88L34 -8Z',red,4)+path('M-14 -65H14L20 -45H-20Z',paper,0)+box(-43,-12,86,15,'#d54b31',4,4)+line('M-32 -5H4','#ffb454',3)
 function load(t,s){
  const side=kickSide20,p=move(s,0,.38),bounce=move(s,.38,.17)
  const h=arc(p),b=arc(bounce),tug=move(s,.055,.19),relax=move(s,.29,.41)
  const pull=tug*(1-.13*relax)
  const cx=cone20.x+side*(h*48+b*8),cy=cone20.y-h*28-b*6
  const rock=side*(37*h-8*b)
  const px=799+58*pull,py=397-12*arc(tug)+11*pull
  const lead='M'+num(px+21)+' '+num(py+6)+' Q'+num(px+53)+' '+num(454-h*42)+' '+num(cx-54)+' '+num(cy-8-h*7)+' T'+num(cx)+' '+num(cy-6)
  const cable=line(lead,ink,7)+line(lead,gold,2)
  const plug=g(px,py,box(-31,-25,62,50,'#334450',8)+box(-32,-24,62,9,'#749498',4,0)+dot(0,2,17,night,2)+line('M-7 -4V3M6 -4V3',paper,3)+box(-4,8,7,4,paper,2,0),9+14*pull)
  const on=s>=.13&&s<.86
  const dial=on?g(765,411,box(-89,-117,156,57,'#314350',1,0)+text(-12,-77,'100%',42,paper)+box(-80,-58,137,12,'#91b278',1,0),0,.85):''
  const tap=s>=0&&s<.09?g(cone20.x-side*31,cone20.y-18,line('M-10 -13L-18 -23M-16 0L-30 -3M-12 9L-22 16',paper,4),0,side,1):''
  return '<g data-cone20="'+(times[0]||0)+'">'+dial+cable+plug+shadow(cx,cone20.y+2,39-h*9)+g(cx,cy,cone,rock,.84)+tap+'</g>'
 }
 const bun=path('M-8 -29L-14 -42L-1 -34L7 -43L12 -31Q44 -16 39 7Q36 31 1 32Q-34 32 -38 10Q-44 -13 -8 -29Z',paper,3.5)+path('M-35 8Q-8 26 35 8Q23 29 0 29Q-29 27 -35 8Z','#f1ae56',0)+line('M-9 -22L-18 -13M2 -24L2 -13M11 -23L20 -13','#b25c3a',3)+box(-15,-4,6,10,ink,3,0)+box(9,-4,6,10,ink,3,0)+line('M-4 5Q0 11 5 5')
 const camera=box(-29,-30,42,19,gold,4)+box(-33,-23,65,45,'#526580',7,4)+box(-44,-18,30,37,night,4)+path('M-42 -10L-67 -23V24L-42 12Z',jade,4)+line('M-59 -12V14',paper,3)+box(-19,-47,39,23,paper,4)+dot(17,-9,6,red)+line('M-22 15H15','#92c2bd',3)
 // Collision on 13. Flash on 23. The existing sideline sign turns after the flash.
 function cup(t,s){
  const f=goalTick03(clock),flash=f>=23&&f<26,recoil=arc(move(f,23,6))
  const tilt=7+13*move(f,0,13)-12*move(f,19,13)-11*recoil
  return shadow(6082,366,56)+g(6082,249,
    line('M-47 117L0 0L55 117M0 0V112','#463542',11)+
    line('M-47 117L0 0L55 117M0 0V112','#a56947',6)+
    line('M-30 74L33 73','#513745',5)+box(-12,16,25,17,'#5f5351',3)+
    g(7*recoil,8*recoil,camera,tilt)+
    (flash?g(5,-36,glint,8,f===23?2.6:1.6):''))
 }
 const mail=box(-39,-26,78,52,'#ffe6a7',5)+line('M-35 22L-5 -4M35 22L5 -4',dark,2)+path('M-38 -24L0 5L38 -24Z',paper,3)+dot(30,-22,10,red,2)
 const mailBase=shadow(5,8,93)+
  path('M-62 -20L42 -22L71 -30L75 -7L50 5L-63 5Z','#354054',3.5)+
  path('M-59 -107L-22 -124L64 -117L67 -22L44 -8L-61 -10Z','#246163',3.6)+
  path('M37 -102L62 -110L65 -25L42 -11Z','#1a444e',0)+
  path('M-58 -104L39 -100L40 -17L-60 -16Z','#328381',2.6,'#1e3645')+
  path('M-58 -97H37L37 -76L-43 -78L-45 -32L-57 -23Z','#1c555e',0)+
  path('M-53 -24L-47 -27L-46 -33L-41 -27L-35 -25L-27 -28L-21 -22L-54 -21Z M31 -62L35 -67L36 -54L31 -51Z','#81b49b',0)+
  line('M-50 -63L-51 -40M23 -31L29 -35','#66aaa1',3)+
  path('M-70 -92L-69 -121Q-67 -131 -53 -134L39 -142Q64 -144 75 -130L77 -101L49 -87L-65 -88Z','#398980',3.6)+
  path('M-66 -121Q-62 -130 -48 -132L39 -139Q53 -140 63 -134L37 -125Z','#98c9a9',0)+
  path('M41 -123L64 -134L73 -129L75 -104L49 -91L47 -114Z','#24525b',0)+
  path('M-68 -119Q-66 -126 -56 -126H35Q48 -125 48 -112L49 -89L-66 -90Z','#50a393',2.5,'#273644')+
  line('M-58 -121H-9M-4 -121H11','#afd3ae',3)+
  path('M-52 -112Q-52 -115 -48 -115H27Q33 -115 33 -110L31 -101L-52 -100Z',night,2.5)+
  line('M-49 -97H30','#acd5ad',2.7)+
  dot(61,-115,7,'#152c3b',2)+dot(60,-117,4,'#dc9151',1.6)+
  g(-11,-54,mail,-5,.69)+
  path('M43 -38L62 -46L64 -27L42 -19Z','#172f41',2)+
  path('M-38 -17L23 -17L45 11L45 17H-61V9Z','#664047',3.5)+
  path('M-37 -18H23L44 8L-60 9Z','#c77442',3)+
  repeat(4,i=>line('M'+(-34+15*i)+' -11l'+(-8+5*i)+' 13','#744041',3))+
  line('M-55 9L40 8','#ffbf67',3)
 function station(t,s){
  const hit=arc(move(s,0,.25)),x=13362,bank=13753
  let out=g(x,403,mailBase,0,1,1-.13*hit)+spark(x,301,s)
  if(!times[2])return out

  // 站里的第二根线绕过投递箱，信封出去以后追着回信跑回来。
  const c=move(s,.74,.22),d=move(s,0,.63)
  const wire='M0 0C45 34 69 -61 126 -29S172 45 210 -6Q271 -77 303 -39'
  const cord=g(13403,392,line(wire,ink,7)+line(wire,gold,2),0,d,d)
  out+=cord+repeat(3,i=>{
   const p=move(s,i*.14,.7),q=move(s,.8+i*.09,.61)
   return p===0?'':g(x+(bank-x)*p-127*q,291-103*arc(p)+52*p-92*arc(q)+25*q+i*10,mail,-20+36*p-30*q+i*4,.85*p**.24)
  })
  return out+spark(bank,318,s-.64)+g(bank,341,box(-63,-42,126,58,'#fef8d7',18)+path('M-25 15L-4 32L0 15',paper)+text(0,-1,'在吗',36)+dot(56,-40,8,red),0,c)
 }
 // 把「已送达」的小票折成有吸管桅杆的纸船，一路能追到桥下。
 const ship=path('M-32 -15L3 -49L40 -9Z','#f8d187')+line('M3 -10L-2 -68',ink,9)+line('M3 -10L-2 -68',red,4)+path('M-3 -65L-36 -56L-1 -46Z',red,2)+path('M-63 -26L-8 -14L63 -28L35 5H-37Z',paper)+path('M-60 -23L-10 -14L-35 1Z','#ed9248',0)+text(7,0,'001',16)
 function pickup(t,s){

  const wrapped=path('M-5 -45H5V30H-5Z',paper,2)+line('M0 -39V23',red,3)+line('M-6 -32H6M-6 20H6',dark,2)
  by('boat16').style.visibility=times[3]?'hidden':''
  if(!times[3])return g(15490,304,coupon(),8)+g(15558,256,wrapped,11)
  const a=move(s,0,.43),fold=move(s,.27,.31),u=move(s,.43,1.86),v=move(s,2.29,5)
  const x=15490+a*128+787*u+539*v,y=304-95*a-132*arc(a)+326*u-185*arc(u)+4*Math.sin(t*5)
  const flap=g(x,y,coupon(),8+347*a,.97,Math.max(.05,1-fold))
  const hull=g(x,y,ship,-17+24*u+3*Math.sin(t*5),.98,.95*fold)
  const wet03=move(s,2.28,.44)
  const wake=u<1?'':g(x,y,
    path('M-115 8Q-61 2 -32 1L38 2L68 6L37 11H-36Z','#22656988',0)+
    line('M-109 5H-43M-68 11H11M29 8H51','#c4f1d1',2.6)+
    (wet03>=1?'':repeat(2,i=>g((i?1:-1)*(37+26*wet03),-16*arc(wet03),
     path('M-18 15Q-31 9 -37 -15Q-24 -14 -18 -4L-10 7Z M-42 -16Q-54 -21 -49 -28Q-41 -27 -42 -16Z','#e0f6d3',1.6,'#428987'),0,(i?-1:1)*(1-wet03),1-wet03))))
  const straw=a<1?g(x-8+76*(1-a),y-14-34*(1-a),wrapped,11+342*a):''
  const stamp=g(15490,303,path('M-48 -23H48V9L32 25H-48Z',paper)+path('M32 25V9H48Z','#cf703e',0)+dot(0,0,18,jade,2)+line('M-9 -1L-2 6L10 -8',paper,5),8,move(s,.05,.24))
  const mark=times[1]?g(-22,-37,bun,12,.37):''
  return wake+spark(15470,228,s)+(fold<1?flap:'')+straw+(fold>0?hull+g(x,y,mark,0,fold):'')
 }
 const parcel=path('M-35 -23L-13 -36H36V15L14 27H-35Z','#e69a50')+path('M14 -22L36 -36V15L14 27Z','#914b3b',2.5)+path('M-35 -23L-14 -36H36L14 -22Z','#fed291',2)+path('M-17 -20L2 -34H14L-4 -21V-6L-11 -10L-17 -6Z',paper,0)+line('M-13 17V2M-21 9L-13 2L-5 9',dark,3)+box(1,10,10,10,paper,0,0)
 const checker=box(-87,-87,174,174,'#bf764b',3,4)+box(-80,-80,160,160,paper,0,2)+repeat(32,i=>box(-80+(i%4)*40+(Math.floor(i/4)%2)*20,-80+20*Math.floor(i/4),20,20,'#5b3840',0,0))+line('M0 -82V82',ink,3)
 const pawn=path('M-16 3Q-6 -3 -7 -21C-23 -33 -12 -47 0 -47C12 -47 23 -33 7 -21Q6 -3 16 3L21 10V16H-21V10Z',paper)+line('M-11 -20H11M-17 7H17',ink,3)
 // 推车。三箱同一叠从右往左起飞，落进箱口以后由前壁遮住。
 const load13=parcel.replaceAll('#29243d','#502f37')
 const mouth13=path('M-75 2L-40 -24L61 -23L73 -17L35 4Z','#c4824a',3,'#512f38')+
  path('M-66 -1L-38 -20L59 -19L64 -17L33 0Z','#62363c',1.8,'#482738')+
  path('M-38 -20L60 -19L59 -12L-35 -13Z','#914336',0)+
  path('M-39 -19L-35 -13L-36 2L-67 0Z','#aa5c36',0)+
  line('M-38 -22L58 -21M38 1L67 -16','#fed07c',2.6)
 const lip13=path('M-74 -1L34 0L72 -20L71 -12L36 7L-73 6Z','#9b5035',2.2,'#61363a')+
  path('M-74 -1H34L72 -20L71 -17L35 3L-74 3Z','#f9ce80',0)+
  line('M-67 5L-35 5M-6 5H26M33 2L36 5','#ce7541',2)+
  path('M-34 0L-11 0L-11 20L-17 16L-26 23L-33 19Z','#efb668',0)+
  line('M-33 1H-13','#ffe5aa',3)
 // 绕两根斜折线翻出，翻到最外侧再回弹。活动纸边有厚度。
 function wing13(side,v,flex){
  const right=side>0,x=right?34:-74,y=1,dx=right?37:35,dy=right?-20:-24
  const r=(Math.PI*.90)*v+flex,h=num(54*Math.sin(r)),w=num(-side*54*Math.cos(r)),z=num(-h+7*side*w/54)
  const edge='M0 0L'+dx+' '+dy+'l'+w+' '+z+'l'+(-dx)+' '+(-dy)+'Z'
  return g(x,y,
   g(0,3,path(edge,'#904836',3,'#592f38'))+
   path(edge,right?'#d9944c':'#ecae5d',2.8,'#53303b')+
   line('M'+num(.88*w+4)+' '+num(.88*z-3)+'l'+(dx-8)+' '+(dy+6),'#ffdb89',2.6)+
   path('M12 -8L'+num(.59*w+13)+' '+num(.59*z-9)+'l9 -6L21 -14Z','#fada898c',0))
 }
 function training(t,s){
  const f=times[4]?Math.round(s*24*1000)/1000:-4
  const bump=(t,len)=>arc(move(f,t,len))
  const knock=bump(18,3)+bump(23,3)+bump(28,3)
  const lid=move(f,7,7),angle=.26*bump(14,3)-.14*bump(17,2)-.19*knock+.29*bump(31,4)
  let cargo='',inset=''
  for(let i=0;i<3;i++){
   const age=f-i*5
   if(age>=18)continue
   const v=move(age,0,18),u=1-(1-v)**2.05
   const x0=18769-i*53,dx=19140-i*5-x0
   const x=x0+dx*u,y=189+123*v-341*v*(1-v)+4*arc(move(age,-2,2))
   const z=.72,tilt=[-2,2,-1][i]*(1-v)+360*(v*v*(3-2*v))
   const q=arc(move(age,-2,2))-.6*arc(move(age,0,3))
   const landing=move(age,14,3)
   if(landing)inset+=g(x-19150,-6,shadow(0,0,26*landing),0,1,.68)
   cargo+=g(x-19150,y-268,load13,tilt,z*(1+.12*q),z*(1-.16*q))
  }
  if(f<7)return g(19150,268,cargo)
  const bend=angle+.12*bump(9,6)
  const rim=mouth13+inset+wing13(-1,lid,bend)+wing13(1,move(f,7.65,6.65),angle)
  const cut='<clipPath id="well13"><path d="M-630 -330H160V-23L72 -20L34 2H-630Z"/></clipPath>'
  const inside=k=>'<g clip-path="url(#well13)">'+k+'</g>'
  const top=g(19150,268,cut+rim+inside(cargo)+lip13)
  if(f<30)return top
  // 棋盘折着弹出来，越过翻盖才展开。桌脚先落地，棋盘压一下再停。
  const slide=move(f,33,11),lift=move(f,30,6),open=move(f,35,8)
  const settle=6*bump(44,3)-3*bump(47,3)+1*bump(50,3)
  const tx=19139+196*slide*slide*(3-2*slide),ty=328-59*lift-112*(1-move(f,36,8)**2)*lift+settle
  const colors=['#be4636','#458284','#d99142','#8e6aad','#528552','#ba5833']
  const seats=repeat(6,i=>{
   const v=move(f,44+i*2,10)
   if(!v)return ''
   const dx=tx-54+22*i,dy=ty+10*(i%2)-74*arc(v)
   return g(19138+(dx-19138)*v,255+(dy-255)*v,pawn.replace(paper,colors[i])+line('M-10 8H10',paper,4),180*(1-v),Math.min(1,v*5)*.54)
  })
  const fold=.52-.017*settle
  const foot=move(f,38,6),lean=-4-8*arc(slide)+2*slide+2*bump(44,3)
  const stand=foot?g(tx,ty,box(-14,32,28,42,'#ab6039',3)+box(-66,71,132,18,'#cc8852',3),0,foot,foot-settle/89):''
  // 棋格随两扇棋盘绕中线翻开，起飞时朝上的是木质背板。
  const hinge=open===1?1:-Math.cos(Math.PI*open)
  const a=.89+.30*open+.07*bump(44,3),pivot=-38*(1-open)
  const board=open===1?g(0,6,box(-87,-87,174,174,'#834638',3,4),lean,a,fold)+g(0,0,checker,lean,a,fold):g(pivot,0,
   g(0,10,box(0,-87,87,174,'#804234',3,4),0,1,1)+
   '<clipPath id="chess13"><rect x="-2" y="-91" width="94" height="186"/></clipPath>'+
   '<g clip-path="url(#chess13)">'+checker+'</g>'+
   g(0,-3,box(0,-87,87,174,'#784437',3,4)+
    (hinge<0?box(1,-86,85,171,'#c17a45',3,3)+
     box(12,-72,61,143,'#9b513d',4,3,'#6a3c3d')+
     line('M18 -60V30M23 -44V-12M64 -49V22M57 22V58','#d3914d',3)+
     path('M23 0L42 -37L61 0L42 37Z','#e1a25e',2,'#f1ba6f')+
     box(1,-65,11,21,'#fac76f',1,2)+box(1,44,11,21,'#fac76f',1,2):
     '<g clip-path="url(#chess13)">'+g(0,0,checker,0,-1,1)+'</g>'),0,-hinge,1),lean,a,fold)
  const table=slide?g(tx,359,shadow(0,0,97),0,.45+.55*slide,.59+.38*slide):''
  if(f<34)return g(19150,268,cut+rim+inside(g(tx-19150,ty-268,board))+lip13)
  return table+top+stand+g(tx,ty,board)+seats
 }
 function chess(t,s){
  // 哨声响后先倔强地立一拍，过重心后加速倾倒。最后两下碰桌的间距缩短。
  const f=times[5]?Math.floor(s*24+.00001):-1
  const a=f<0?0:[0,0,0,2,4,3,0,-5,-13,-19,-20,-21,-22,-27,-37,-54,-72,-89,-81,-77,-82,-89,-86,-89][f]??-89
  const fall=Math.min(1,Math.max(0,-a/89)),r=a*Math.PI/180
  const left=a<0,dx=left?-25:25,xx=20649+dx*(1-Math.cos(r)),yy=219-dx*Math.sin(r)
  const v04=move(f,18,10),lift04=Math.sin(Math.PI*v04)
  const four04=by('moveFour24')
  four04.style.display=f>18?'':'none'
  four04.setAttribute('transform','translate('+(21050+90*v04)+' '+(175+36*v04-54*lift04)+') rotate('+(-19+378*v04)+') scale('+(1.24*v04)+')')
  const zero04=f>=20?g(20913,239,text(0,0,'0',58,'#ffca60'),-3,1,move(f,19,4)):''
  const king=by('fallenKing03')
  if(king&&king.dataset.angle!==String(a)){
   king.dataset.angle=String(a)
   const el=king.firstElementChild
   el.setAttribute('transform','translate('+xx+' '+yy+') rotate('+a+') scale(.8)')
   const shade=el.firstElementChild
   shade.setAttribute('transform','rotate('+(-a)+') translate('+(-fall*52)+' '+((219-yy)/.8)+') scale('+(1+fall*1.24)+' 1)')
  }
  if(f===17||f===18||f===21){
   const b=f===18?6:0
   return zero04+g(20543-b,197-b,line('M-16 4L-30 -1M-7 -6L-14 -19','#ffdc88',3),0,f===21?.47:.86)
  }
  return zero04
 }
 // The two stubs precede the hidden third. The street cels take the tickets at ticks 31 and 52.
 const stub=i=>path('M-57 -27H43L58 -12V27H-57V9Q-42 0 -57 -9Z',i===2?gold:paper,3)+path('M43 -27V-12H58Z','#bb4c38',2)+line('M26 -20V-15M26 -9V-3M26 3V9M26 15V21',dark,2)+text(-9,11,['Ⅰ','Ⅱ','Ⅲ'][i],31,dark)+dot(38,6,6,red,1)
 function ticket(t,s,participants){
  if(!times[6])return ''
  const f=Math.round(s*24)
  if(f>=52)return ''
  const catcher=participants.find(p=>p.id===38)
  const cx=catcher.drawX??25726,cy=catcher.drawY??569
  const side=catcher.take05?.dir??(actorX<cx?-1:1)
  const hall=repeat(3,i=>{
   const goldTicket=i===2,start=[0,3,17][i],catchAt=goldTicket?52:31
   if(f<start||f>=catchAt)return ''
   const k=f-start,a=move(k,0,6)
   const fling=goldTicket?34:21,h=move(f,fling,catchAt-fling)
   const overshoot=[0,0,0,0,0,0,0,2,-1,0][k]||0
   const slot=25773+i*240
   // 先露一条窄边，再从槽口弹起。转折留在手外侧，避开脸和头发。
   const here=goldTicket?6:i===0?33:-25
   const aimX=cx+side*here*.835,aimY=cy-(goldTicket?42:61)*.835
   const progress=h*h*(3-2*h)
   const x=slot+(aimX-slot)*progress+(goldTicket?77:35)*arc(h)*(1-h)
   const feed=323+10*a+overshoot-12*arc(a)
   const y=feed+(aimY-feed)*progress-(goldTicket?109:27)*arc(h)*(1-h)
   const scale=(.72-.39*progress)*(.46+.54*a)
   const tilt=(i-1)*7*a+(goldTicket?-366:0)*progress+((i===0?10:i===1?-9:30)*side-(i-1)*7)*progress
   return g(x,y,stub(i),tilt,scale,scale*(.09+.91*a)*(1-.23*Math.sin(Math.PI*h)))+
    (goldTicket&&k>=1&&k<7?g(slot,315,line('M-42 -5L-54 -14M-13 -15L-17 -27M30 -11L40 -23','#ffe8a2',3),0,1+.1*k):'')
  })
  return hall+(f>8&&f<17?g(26253,322+[0,-2,2,-1][f%4],path('M-32 -3H29L27 5L22 3L18 5L-32 4Z',gold,1.8)):'')
 }
 function render(cam,t,participants){
  let svg=''
  function add(i,x0,x1,draw){
   if(cam+1280<x0||cam>x1)return
   svg+=draw(t,t-when[i],participants)
  }
  add(0,650,1080,load)
  add(1,5570,6200,cup)
  add(2,13250,13950,station)
  add(3,15400,17100,pickup)
  add(4,18560,19450,training)
  add(5,20270,22700,chess)
  add(6,25650,26800,ticket)
  return svg?'<g stroke-linejoin="round" stroke-linecap="round">'+svg+'</g>':''
 }
 return {zones,use,render,ready}

}


