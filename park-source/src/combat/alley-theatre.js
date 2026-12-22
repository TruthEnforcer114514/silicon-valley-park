const dragonTheatre05=(()=>{
 const ink='#100e27',paper='#fffbee',gold='#ffd366',skin='#ffdab4'
 const P=(d,c,w=2.6,k=ink)=>edge13(d,c,k,w),F=fill13,L=limb13,E=oval13
 const A=(x,y,s,a=0,z=1)=>g('translate('+x+' '+y+') rotate('+a+') scale('+z+')',s)
 const R=(s,sign)=>sign===1?s:g('scale(-1 1)',s)
 const drop=P('M-4 0Q-4 -6 -1 -11Q0 -6 4 -2Q8 5 1 6Q-5 6 -4 0Z','#a9f7ff',1.65)+F('M-2 0Q-1 4 0 3L-1 -3Z',paper)
 const thump=P('M-13 0L-24 -17L-11 -13L-13 -32L2 -19L12 -39L15 -15L31 -21L16 2Z',gold,2.3)+F('M-7 -1L-14 -11L-3 -7L-6 -20L4 -10L10 -25L11 -5L18 -8L10 0Z',paper)
 const dash=F('M0 1Q14 -18 43 -17Q17 -12 0 1ZM13 2Q27 -9 39 -6Q27 -5 13 2Z',paper)
 function bin(tone,hero,hit){
  const side=hero?'#2f6570':'#435b74',band=hero?'#c7f4de':'#c0e3eb'
  const floor=E(0,-2,49,6,'#27223938')+[-30,30].map(x=>A(x,-5,E(0,0,6,5,ink)+E(0,0,2,2,band))).join('')
  const wall=P('M-44 -62L-39 -13Q-38 -6 -30 -6Q0 -2 31 -6Q38 -7 39 -14L45 -62Z',tone,3)
    +F('M29 -52L43 -56L38 -14Q37 -8 32 -8L22 -7Z',side)
    +L('M-30 -43L-27 -19M-19 -42L-17 -17M18 -41L16 -18M30 -43L27 -19',side,3.6)
    +P('M-11 -32L-3 -43L9 -41L14 -31L8 -19L-6 -18L-13 -25Z',band,1.65,side)
    +F('M-7 -33L-1 -40L5 -36L3 -35L6 -31L0 -32L-2 -36L-4 -32ZM8 -32L11 -27L8 -22L3 -23L3 -21L-1 -25L4 -28L4 -26L7 -26L5 -30ZM-8 -32L-3 -30L-6 -29L-6 -25L-2 -25L-2 -22L-8 -22L-10 -26L-9 -29L-11 -29Z',side)
  const back=P('M-50 -62C-49 -78 47 -79 50 -62L49 -56L-49 -56Z',band,3)+E(0,-62,44,7,ink)+F('M-41 -61Q-3 -66 40 -61Q27 -55 -1 -56Q-29 -55 -41 -61Z','#24384a')
  const front=P('M-50 -62C-48 -52 46 -52 50 -62L49 -53C44 -43 -46 -44 -49 -54Z',band,2.8)+F('M30 -55Q43 -56 48 -59L47 -54L29 -50Z','#6fa9b7')+P('M-51 -60H-45V-51H-53L-55 -57ZM44 -59H53L54 -52L45 -50Z',side,2.3)
  const clash=hit===10?L('M52 -60L59 -65M52 -53L61 -53M-47 -64L-54 -69',ink,2.8):''
  return [floor+wall+back,front+clash]
 }
 function law(look,open,leaf){
  const cover='#873439',light='#d67c47'
  const label=cover08(1,0,13.8)
  const face=P('M-18 -21L15 -25L19 -23V20L-18 24Z',cover,2.5)+P('M-17 -20L-17 -25L15 -29L15 -24Z',paper,1.8)+F('M-16 -19L-13 -19L-13 22L-16 23Z',light)+L('M-10 -16L13 -19M-10 18L13 16',gold,1.9)+label
  const back=P('M-38 -20L-37 -26Q-19 -30 2 -25L5 -19Z',paper,2)+P('M-41 -22Q-24 -26 0 -20V24L-40 19Z',cover,2.8)+cover08(-23,-1,12.9)+L('M-36 13L-12 16',light,2.3)
  const flutter=leaf===0?P('M-2 -22Q-18 -35 -32 -32L-30 -27Q-13 -27 -2 -22Z',paper,1.8):leaf===1?P('M1 -22Q-2 -33 -15 -32L-14 -28Q-7 -27 1 -22Z',paper,1.8):leaf===2?P('M0 -23Q7 -36 23 -35L19 -28Z',paper,1.8):''
  const ribbon=P('M-7 23L-8 33L-4 30L0 33L-1 21Z','#fb7051',1.35)
  const spine=P('M-7 -21Q-4 -24 1 -21V24H-8Z','#75344a',1.8)+F('M-6 -15H0V-12H-6ZM-7 13H0V16H-7Z',gold)
  return '<g data-book="'+(open?'open':'shut')+'">'+(open?flutter+back+ribbon+A(18,0,face)+spine:A(-9,0,ribbon)+face)+'</g>'
 }
 // 俯读、忍笑、两次仰头。肩心、头心、两只鞋与膝、双手书心、笑口。
 const seats=[
 [[10,-108,-11],[-5,-146,2],[-35,-27,10,-31,-54],[9,-23,-6,0,-50],[-9,-76,-6],0],
 [[9,-106,-13],[-9,-143,-2],[-31,-26,4,-32,-54],[11,-22,-9,-1,-51],[-10,-76,-8],0],
 [[8,-103,-14],[-11,-139,-4],[-28,-25,1,-31,-52],[14,-22,-14,1,-50],[-11,-74,-9],1],
 [[11,-106,-8],[-1,-145,10],[-36,-28,9,-32,-55],[8,-24,-5,-1,-50],[-8,-80,-1],2],
 [[18,-111,3],[16,-151,24],[-51,-41,22,-36,-60],[-2,-32,12,-4,-53],[-5,-77,4],3],
 [[25,-109,14],[30,-149,35],[-61,-57,39,-37,-66],[-15,-43,23,-4,-58],[1,-77,8],4],
 [[22,-104,11],[24,-142,31],[-48,-40,22,-33,-60],[-3,-32,11,-3,-53],[0,-76,6],2],
 [[13,-100,-3],[6,-137,11],[-32,-29,9,-31,-54],[10,-24,-3,1,-52],[-7,-71,-3],2],
 [[22,-110,10],[25,-149,33],[-55,-49,31,-36,-65],[-7,-35,17,-4,-56],[-1,-77,8],4],
 [[26,-111,16],[35,-150,40],[-62,-61,45,-37,-69],[-17,-49,27,-7,-61],[4,-79,12],4],
 [[18,-107,4],[17,-145,24],[-47,-41,22,-35,-60],[-2,-30,10,-3,-54],[-5,-78,3],3],
 [[12,-108,-7],[0,-146,9],[-39,-31,13,-32,-56],[6,-25,-1,-1,-51],[-8,-77,-4],1]
 ]
 // 先盯住鲸鲸，再将书向后抛。第九格书脊磕沿，三个随从这时才闭嘴。
 const launch=[
 seats[0],
 [[8,-96,-18],[-14,-133,-4],[-33,-29,7,-36,-53],[15,-25,-11,4,-53],[-6,-72,-15],0],
 [[4,-106,-11],[-8,-143,5],[-28,-25,6,-34,-48],[20,-23,-10,12,-46],[6,-71,9],0],
 [[-4,-114,-3],[-11,-151,4],[-29,-19,9,-31,-46],[21,-31,-12,11,-53],[14,-80,14],0],
 [[-9,-112,1],[-15,-152,24],[-39,-14,8,-36,-43],[37,-21,-14,14,-50],[29,-80,20],0],
 [[-10,-78,-16],[-30,-115,1],[-40,-7,0,-47,-26],[39,-7,0,9,-24],[24,-51,-6],0],
 [[-3,-94,-5],[-13,-133,10],[-40,-7,0,-44,-33],[39,-7,0,10,-31],[43,-57,-37],0],
 [[7,-102,9],[0,-142,18],[-40,-7,0,-34,-35],[39,-7,0,23,-34],[75,-105,12],0],
 [[4,-99,6],[-2,-139,17],[-40,-7,0,-31,-34],[39,-7,0,22,-32],[88,-125,74],0],
 [[1,-97,2],[-5,-137,15],[-34,-10,6,-30,-33],[36,-7,0,17,-33],[86,-91,141],0],
 [[0,-99,-3],[-7,-140,6],[-27,-7,0,-28,-34],[27,-7,0,9,-34],[70,-61,166],0],
 [[0,-99,-3],[-7,-140,6],[-27,-7,0,-28,-34],[27,-7,0,9,-34],null,0]
 ]

 function grin(s,n,main,stop){
  const slot=(key,art)=>{s=s.replace(new RegExp('(<g data-slot="'+key+'"[^>]*>).*?(</g>)'),(_,a,b)=>a+art+b)}
  if(stop){
   if(!main)slot('mouth',E(0,-2,7,8,'#823642',ink,3))
   return s
  }
  if(n>=2)for(const side of ['L','R']){
    const lid=main?F('M-45 7Q-3 -39 43 4L35 15Q3 -9 -28 15L-47 10L-37 7Z',ink):L('M-18 4Q0 -16 18 4',ink,9)
    slot('eye'+side,lid+(n<3?'':E(main?34:20,main?17:8,main?8:6,main?5:4,'#c0fbff','#3693b2',1.8)))
  }
  const full=P('M-30 -15Q-2 -10 29 -17Q24 18 -2 18Q-26 17 -30 -15Z','#793144',4)
   +F('M-21 5Q-1 -5 18 5Q-2 28 -21 5Z','#ff9292')+F('M-26 -13Q-4 -9 26 -14L23 -7Q0 -3 -24 -7Z',paper)
  slot('mouth',n===0?L('M-13 -2Q0 7 13 -2','#a55042',4):n===1?L('M-17 -2Q-4 10 3 1Q11 8 18 -3','#8c413d',4.4):A(0,n===4?-6:-2,full,0,[0,0,.56,.82,1][n]))
  return s
 }
 function palm(hand,side,hero){
  const [x,y,pose,ang]=hand
  const art=pose==='toss'?P('M-8 5Q-12 1 -10 -7Q-7 -12 -5 -5L-2 -13Q1 -18 3 -13L3 -10Q9 -13 9 -7L7 4Q1 12 -8 5Z',skin)+L('M-5 -5L0 -4M2 -11L2 -7','#bc7760',1.65):
    pose==='hold'?P('M-5 9Q-11 4 -9 -2Q-6 -11 3 -9L8 -8Q12 -5 8 -3Q12 -1 9 3Q10 8 2 9Z',skin)+L('M8 -3L2 -3M9 3L2 3','#c68562',1.4):
    E(0,0,9,9,skin,ink,2.8)+L('M-6 -4Q-1 -5 0 -1','#b67458',1.6)
  return A(x,y,R(art,-side),ang||0,hero?(pose==='hold'?1.31:1.29):1.12)
 }
 function person(id,i,f,look,jump,place01=false){
  const hero=id===21,start=hero&&jump,stop=jump&&(hero||f>=9)
  if(hero&&place01&&(!start||i<7))return w6Read(i,start)
  function w6Read(i,start){
 const a=start?[4,4,5,5,5,5,5][i]:[0,0,1,2,2,3,3,2,3,3,2,0][i]
 // 腰底固定在桶盖上。图中腿长差异来自抬脚，不能以鞋底作为坐姿定位点。
 const [cx,cy]=[[239,357],[230,357],[228,351],[235,348],[219,357],[210,375]][a]
 const [dx,dy,r]=start?[[0,-54,0],[-1,-50,-3],[0,-52,0],[-3,-42,-3],[0,-40,5],[-8,-51,-8],[0,-48,1]][i]:
  [[0,-54,0],[-1,-53,-1],[-2,-54,-2],[0,-57,1],[0,-54,3],[4,-55,7],[3,-53,3],[0,-52,-3],[3,-55,4],[3,-56,8],[0,-55,3],[0,-54,0]][i]
 const page=!start&&i===1?'<path d="M216 255Q186 214 136 215Q158 222 153 235L216 260Z" fill="#fffcf7" stroke="#0e0b24" stroke-width="5"/><path fill="#d4cdf7" d="M151 221Q193 235 208 252L165 234Z"/>':''
 const clap=a===3?'<path d="M83 293L51 286L53 281L85 288ZM92 279L69 259L75 254L97 276ZM104 270L97 241L103 239L109 269Z" fill="#0e0b24"/>':''
 const hit=''
 return '<g data-player="21" data-outfit="p21" data-read06="'+a+'" transform="translate('+dx+' '+dy+') rotate('+r+') scale(.469) translate('+(-cx)+' '+(-cy)+')"><use href="#w6-R'+a+'"/>'+page+clap+hit+'</g>'
}
  if(!hero&&stop)i=[3,11,0][f-9]
  const [base,head,lf,rt,folio,n]=(start?launch:seats)[i]
  const rise=start?[0,0,0,0,0,4,12,17,20,22,24,24][i]:0
  const up=p=>p&&rise?[p[0],p[1]-rise,...p.slice(2)]:p
  const should=up(base),h=up(head),b=start&&i<9?up(folio):folio
  const [x,y]=should
  const q={id:id+510,id05:id,role:'punch',outfit:'p'+id,look,box:false}
  const pose=start?(i<2||i===11?'rest':i===5?'coil':i>=6?'guard':'parkHop'):n>=3?'parkWave':'rest'
  const S=leadClothes05(q,pose,0,wardrobe13[q.outfit])
  const skull=hero?dragonSkull07(q,h,0,pose,S,dragonHairCue07(start?'jump':'laugh',i,h[2])):headParts13(q,h,0,pose,S)
  const outfit=S.lead05?{uniform:S.torso({pose,face:0}),collar:S.accessory({pose,face:0})}:parkUniform04.suit('streetr',0,[-33,51,32,52,1,4])
  const near=(p,dx,dy)=>putPoint12(p,dx,dy)
  const at=(p,a)=>A(p[0],p[1],a,p[2])
  const limb=(v,k,arm)=>{
   const [sx,sy]=near(should,k*(arm?(S.shoulder05||16):(S.hip05||10)),arm?11:45)
   const [px,y0]=v,py=y0-(arm?0:4)
   const ex=arm?v[4]??(sx+px)*.5+k*12:v[3],ey=arm?v[5]??(sy+py)*.5+9:v[4]
   if(hero&&arm)return dragonSleeve05(S,k,sx,sy,ex,ey,px,py)
   const w=arm?S.sleeveWidth:S.legWidth,d='M'+sx+' '+sy+'L'+(ex*.8+sx*.2)+' '+(ey*.8+sy*.2)+'Q'+ex+' '+ey+' '+(ex*.8+px*.2)+' '+(ey*.8+py*.2)+'L'+px+' '+py
   const base=hero&&!arm?dragonCalf08(sx,sy,ex,ey,px,y0,S.leg):L(d,ink,w+S.limbBorder*2)+L(d,arm?S.arm:S.leg,w)
   return arm?(S.lead05?S:parkUniform04).parkSleeve(base,k,4,sx,sy,ex,ey,px,py):base+at(v,S.foot({pose,side:k}))
  }
  const box=bin(hero?'#4bb9ac':id===22?'#9694c6':id===3?'#e7aa53':'#76abc9',hero,start?i:-1)
  const open=!start||i<2
  let left,right,fx='',book='',sink='',back=false
  if(hero){
   if(b){
    if(i===10&&start)sink=A(13,-62,P('M-16 -18L15 -24L18 4Q0 8 -18 5Z','#a84d32',2.2)+L('M-13 -15L11 -19',gold,2))
    else book=at(b,law(look,open,start?3:i))
   }
   if(open){
    left=[...near(b,-41,4),'hold',b[2],x-54,y+25]
    right=[...near(b,42,9),'hold',b[2],x+45,y+24]
   }else{
    left=[null,null,[-12,-86],[-42,-85],[-52,-83],[-52,-46],[-41,-48],[-22,-57],[-7,-57],[11,-60],[48,-53],[56,-51]][i]
    right=i<=6?[...near(b,23,8),'hold',b[2]]:[null,null,null,null,null,null,null,[65,-92,'toss',50,51,-70],[59,-74,'toss',84,50,-73],[46,-54,'fist',0,53,-66],[47,-61,0,0,56,-69],[49,-62,0,0,58,-72]][i]
    if(i>=5&&i<=6)left[1]-=rise
    if(i>=7&&i<=9){right[1]-=rise;right[5]-=rise}
    back=i>=10
   }
   if(start){
    if(i===2||i===3)fx=A(-40,-29,dash,-56,.84)+A(23,-36,dash,-114,.75)
    if(i===5||i===6)fx=[-1,1].map(k=>R(A(i===5?52:61,-3,P('M0 0Q8 -3 13 -12Q20 -17 23 -10Q31 -10 31 -5L43 -1Q20 2 0 0Z','#fff1ce',1.3,'#a6785d'),0,i===5?1:.57),k)).join('')
    if(i===7)fx=A(43,-49-rise,dash,-42,.91)
    if(i===8)fx=A(52,-89-rise,dash,-23,.84)
    if(i===9)fx=A(95,-127,dash,104,.48)+A(101,-70,thump,43,.54)
   }
  }else{
   left=stop?[x-31,y+41]:id===3?[x-35-n*2,y+46-n*8,n>2?'toss':'fist',-23+n*6]:id===22?[x-32-n,y+38-n*4]:[x-43+n*3,y+20+n*4,'toss',-36+n*9]
   right=stop?[x+20,y+36]:id===3?[x+3,y+34-n*4]:id===22?[x-7+n*3,y+15-n*3]:[x-12+n*4,y+26+n*2]
  }
  if(!stop&&n>=3){
   const [hx,hy]=h
   const k=i===5||i===9?1:0
   fx+=A(hx-62-k*8,hy+9+k*4,drop,-110,k?.94:.68)+A(hx-50-k*9,hy+26+k*3,drop,-116,.5)
   if(hero)fx+=A(hx-82,hy-10,L('M0 0L-16 -4M-1 -7L-10 -17M-2 7L-17 12',ink,3.4),i===5?12:-6)
  }
  const arms=limb(left,-1,true),other=limb(right,1,true)
  const body=hero&&start&&i>=5?S.gown08(should,'jump',i):at(should,start&&i===5?g('scale(1 .87)',outfit.uniform+outfit.collar):outfit.uniform+outfit.collar)
  const tail=hero&&typeof dragonTail05==='function'?dragonTail05(start?x+7:12+(x-14)*.3,y+38+Math.min(20,rise),(start?[2,5,8,10,4,-3,1,7,8,8,7,4]:[2,4,5,3,-2,-4,-1,4,1,-5,-4,-1])[i]):''
  // 两个小龙把腿朝桶边收，给白龙的尾尖和龙角让出空隙。
  const frontFoot=id===23?[lf[0]*.52+9,lf[1]-4,lf[2],lf[3]*.55,lf[4]]:id===3?[lf[0]*.78,lf[1]+1,lf[2],lf[3]*.84,lf[4]]:lf
  const wing=hero?dragonWing05(x+7,y+12,(start?[1,3,-6,-16,-6,-8,-12,-5,-2,0,1,1]:[1,3,4,1,-3,-7,-4,3,-1,-9,-3,0])[i],start&&i>1&&i<8?.98:.85):''
  // 抛书时远肘先背过去。落定两格与实战背手共用同一层次，手掌不再穿出后发。
  const tuck=start&&i>=7?dragonBack08(should,i&3,false):null
  const rest=back?tuck.behind:tuck?tuck.far:arms
  const raw=tail+skull.rear+wing+limb(frontFoot,-1,false)+limb(rt,1,false)+rest+body+(back?'':other)+grin(skull.top,n,hero,stop)+(back?tuck.front:'')
  const hands=back?'':(start&&i>=7?'':palm(left,-1,hero))+palm(right,1,hero)
  if(place01){
   if(start&&i>=2&&i<=6)fx=''
   if(start&&i===7)book=A(0,-15,book)
   if(start&&i===8){book=A(-29,-92,book);fx=''}
   if(start&&i===9){book=A(-75,-158,book);fx=''}
   if(start&&i>=7&&book)book='<g data-book07="">'+book+'</g>'
   if(start&&i>=7)return '<g data-player="21" data-outfit="p21">'+w6Art.cel(['A5','G5','P3','A0','T0'][i-7])+book+fx+'</g>'
   return '<g data-player="'+id+'" data-outfit="'+q.outfit+'">'+raw+book+hands+fx+'</g>'
  }
  return A(hero?53:30,hero?-5:-3,box[0]+sink+box[1])+'<g data-player="'+id+'" data-outfit="'+q.outfit+'">'+raw+book+hands+'</g>'+fx
 }
 const cache=new Map()
 const seats01=(function tinSeats01(){
 const seats={3:[-109,-203,.76,110,-65],23:[138,-151,.80,116,-35],22:[-198,-115,.78,110,-7],21:[0,-126,1,134,0]}
 const order=[3,23,22,21]
 const ink='#0c091e'
 const fill=(d,c=ink)=>'<path d="'+d+'" fill="'+c+'"/>'
 const oval=(x,y,w,h,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'"/>'
 const at=(t,s)=>'<g transform="'+t+'">'+s+'</g>'
 function can(id,tilt=0,open=0,throwFrame=-1,loose=""){
  const [x,y,,width,floor]=seats[id]
  const [base,lit,dark,shade]={21:['#80b7ba','#c3e1d9','#458088','#304e66'],3:['#beb798','#e6dfb9','#827e73','#524e57'],22:['#99a9c6','#d4deea','#65748e','#393a5b'],23:['#8faec2','#c2d6df','#637e98','#343d57']}[id]
  const h=(floor-y)/120,w=width/120
  const foot=oval(-4,117,67,8,'#291f414a')+oval(-2,116,49,6,'#17162d7a')
  const press=id===23?'L54 43L48 49L52 54':id===21?'L54 59L51 65L53 68':''
  const dent=id===23?'L50 42L43 50L48 55':id===21?'L50 57L47 65L49 68':''
  const shell=fill('M-56 4Q-55 32 -49 102L-52 104L-51 113Q-49 120 -15 120Q20 122 45 117Q52 116 52 110L52 102L49 101L56 4Z')+
   fill('M-54 10Q-51 61 -45 104Q-8 112 45 102L52 9Z',base)+
   fill('M-52 17Q-49 65 -44 100L-34 103L-39 34L-37 39L-37 20Z',lit)+
   fill('M-55 10L56 4'+press+'L49 103Q36 107 23 107L25 16Z')+
   fill('M-53 14L52 9'+dent+'L45 101Q35 104 18 105Q24 65 21 27L-5 28L-3 25L-50 22Z',dark)+
   fill('M-53 15L53 5L51 19Q46 26 28 27L33 24Q6 29 -30 23Q-13 23 -7 21L-51 21Z',shade)+
   fill('M-49 106Q-9 114 48 105L47 111Q17 119 -46 113Z',shade)+
   fill('M-47 106Q-24 111 3 111L-15 113L-42 111Z',lit)
  // 三条金属压筋各有不同的落笔位置。磕痕跟随外轮廓。
  const rib=(x,a,z)=>at('translate('+x+' 0) rotate('+a+' 0 36) scale(1 '+z+')',
   fill('M-3 34Q-4 35 -4 42L-3 89Q-2 98 2 92L3 72L1 89Q0 91 -1 87Z',shade)+
   fill('M1 31L4 35L4 70L2 81Z',lit))
  const grooves=id===3?rib(-25,-2,.95)+rib(0,0,1.01)+rib(27,3,.96):
   id===22?rib(-22,-5,.91)+rib(3,1,.98)+fill('M17 45L31 54L35 71L26 61L11 60L25 57Z',shade)+fill('M17 63L27 61L39 79L26 65Z',lit):
   rib(-24,-3,.98)+rib(-1,0,1.04)+rib(29,2,.97)
  const nick=id===21?fill('M49 59L45 68L32 63L42 63Z M42 70L47 70L40 82Z',shade)+fill('M44 68L39 73L40 69L30 64Z',lit):
   id===23?fill('M44 50L34 45L44 46L50 42Z',shade)+fill('M36 48L42 53L45 65L40 55Z',lit):''
  const handles=[-1,1].map(d=>at('scale('+d+' 1) rotate('+(d===-1&&id===22?23:id===3&&d===1?-20:0)+' 52 31)',
   fill('M48 22L56 21L58 24Q73 21 69 35L63 50Q59 56 51 51L49 42L55 43L59 34L56 34L56 38L47 40Z')+
   fill('M49 25L54 24L54 36L49 37Z',lit)+oval(51,29,1.6,1.5,shade)+
   fill('M56 27Q69 24 65 35L60 47Q59 51 53 48L53 46L57 47L63 32L56 31Z',base))).join('')
  const rim=fill('M-60 0C-58 -16 56 -17 61 0L59 12C56 25 -57 26 -60 9Z')+
   fill('M-57 1C-56 -13 56 -13 58 0L56 10C28 20 -35 20 -57 8Z',dark)+
   oval(0,1,55,8,ink)+fill('M-56 6Q-37 12 -5 13L-31 14L-55 10Z',lit)
  const handle=at('translate('+({3:5,21:0,22:-6,23:3}[id])+' 0) rotate('+({3:-3,21:2,22:-6,23:5}[id])+')',
   fill('M-18 -1L-15 -16Q-14 -24 -8 -23L9 -22Q15 -22 15 -15L17 -3L8 -2L7 -13L-6 -13L-8 -1Z')+
   fill('M-15 -4L-13 -16Q-12 -21 -8 -21L10 -20L13 -18L14 -6L11 -5L9 -16L-8 -16L-10 -4Z',lit))
  const lid=fill('M-64 0L-57 -8Q-47 -18 8 -16Q50 -17 57 -8L65 1L63 9C51 24 -47 23 -63 10Z')+
   fill('M-61 1L-55 -6C-44 -17 42 -17 55 -7L61 1Q27 16 -61 1Z',base)+
   fill('M-60 3Q9 18 61 2L59 7C46 18 -43 19 -59 8Z',dark)+
   fill('M-57 -3Q-52 -11 -17 -13L-43 -7L-49 -3Z M-56 5L-28 10L-43 10Z','#fff6df')+
   fill('M-45 -3Q-13 -12 43 -4Q-7 -8 -45 -3Z',shade)+
   fill('M-62 0Q8 15 62 0C46 12 -31 15 -62 0Z')+handle
  let cover=at('translate('+(61*open)+' '+(-4-10*open-Math.abs(tilt)*.7)+') rotate('+(tilt+85*open)+')',lid)
  let inside=''
  if(id===21&&throwFrame>=23&&throwFrame<79){
   const n=throwFrame
   // 从左边缘翻起，开到尽头时被桶沿挡一下。书沉进桶后盖子才往回扣。
   const angle=n<37?85*Math.sin((n-23)*Math.PI/28):
    n<45?[85,83,80,78,77,77,78,79][n-37]:
    n<62?79-9*((n-45)/17)**2:n<72?70*Math.cos((n-62)*Math.PI/20):[0,6,9,7,3,0,2][n-72]
   cover='<g data-lid24="'+angle.toFixed(2)+'">'+at('translate(-57 -4) rotate('+(-angle)+') translate(57 0)',lid)+'</g>'
   if(loose){
    // 与开口内圈椭圆共用几何。先画桶口再放书，前沿逐步吃掉书角、书页和封面。
    const card=at('scale('+(1/w)+' '+(1/h)+')',loose)
    inside=n<51?card:'<clipPath id="mouth24" clipPathUnits="userSpaceOnUse"><path d="M-190 -350H190V1H55A55 8 0 0 1 -55 1H-190Z"/></clipPath><g clip-path="url(#mouth24)">'+card+'</g>'
   }
  }
  const clink=Math.abs(tilt)>=4?at('scale('+(tilt>0?-1:1)+' 1)',fill('M59 -14L66 -27L70 -24Z M66 -8L79 -16L80 -12Z')):''
  return '<g data-can="'+id+'" data-tin04="" transform="translate('+x+' '+y+') scale('+w+' '+h+')">'+foot+shell+grooves+nick+handles+rim+inside+cover+clink+'</g>'
 }
 return {seats,can,order}
})()

const poster02=__json("art/boss/poster.json")
// timing in 60Hz exposures. Four independently held cels. Coordinates local to the lids, then local to the alley.
// 机械龙 · 每帧只有整张原画，以坐骨或足底作支点。
const tinFrames23={"B":[[113,265,0.505],[133,260,0.505],[127,261,0.505],[123,261,0.505],[127,260,0.505],[139,257,0.505],[138,257,0.505],[124,270,0.505],[152,253,0.505],[163,253,0.505],[133,266,0.505],[136,263,0.505]],"C":[[112,269,0.505],[106,269,0.505],[108,265,0.505],[115,249,0.505],[127,260,0.505],[120,289,0.602],[119,260,0.602],[118,334,0.602],[111,325,0.602],[130,277,0.602],[106,326,0.602],[109,340,0.602]]}
function tinCel23(key,facing=1){
 const family=key[0],index=+key.slice(1)
 const [x,y,z]=tinFrames23[family][index]
 return '<g data-steelWing03="'+key+'" transform="scale('+(z*facing)+' '+z+') translate('+(-x)+' '+(-y)+')"><use href="#tin03-'+family+'23-'+index+'"/></g>'
}
function read23(part,f,at){
 const choice=(n,rows)=>{let i=0;while(i+1<rows.length&&rows[i+1][0]<=n)i++;return rows[i][1]}
 if(part==='jump'){
   const pose=choice(f,[[0,2],[35,3],[43,4]])
   return tinCel23('C'+pose)
 }
 if(part==='stop'&&f>=8)return tinCel23('C'+choice(f,[[8,0],[11,1],[21,2]]))
 // 桶盖上依次是看清、憋笑、拍膝和后仰。187 到 205 格四人读下一行。
 const pose=choice(at,[
  [0,0],[26,1],[48,0],[58,1],[76,2],[86,3],[92,4],[97,3],
  [102,4],[107,5],[113,6],[118,7],[122,8],[128,10],[133,6],[139,5],
  [145,4],[150,7],[154,8],[159,9],[166,8],[170,10],[174,5],
  [178,6],[182,4],[185,2],[187,1],[211,3],[215,5],[219,7],[224,8],
  [229,9],[235,8],[239,10],[245,5],[250,6],[254,7],[259,8],[264,10],
  [270,6],[276,4],[284,2],[290,11],[298,0]
 ])
 return tinCel23('B'+pose)
}
function dive23(t,facing){
 const n=t<5?5:t<11?6:t<18?7:t<25?8:t<31?9:t<37?10:11
 return tinCel23('C'+n,t<11?1:facing)
}

function readParty02(part,f,env) {
 const {seats,feet,can,from=0,order,stand}=env
 const frame=part==='loop'?f:part==='stop'?from:0
 const group=(x,y,art,r=0,z=1,sign=1)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+(sign*z)+' '+z+')">'+art+'</g>'
 const pick=(v,T)=>{let i=0;while(i+1<T.length&&T[i+1][0]<=v)i++;return T[i]}
 const ink='#100e27'
 const path=(d,c='none',w=2,k=ink)=>'<path d="'+d+'" fill="'+c+'" stroke="'+k+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
 const pop=path('M-14 0L-21 -10L-8 -6L-7 -18L0 -9L9 -16L8 -5L20 -6L12 2L-2 0Z','#ffc14a',1.55)+path('M-10 -3L-6 -2L-4 -8L0 -4L6 -9L5 -3L13 -3L7 1Z','#fffdf2',0)
 const tick=path('M-12 -2L-24 -6M-9 -9L-16 -19M0 -12L0 -23','none',3.1)
 const tear=path('M0 1C-14 -4 -18 -1 -15 3Q-13 7 0 1Z','#b8ebff',1.4)
 const shadow=(x,y,w)=>group(x,y,'<ellipse rx="'+w+'" ry="5.4" fill="#21162f" opacity=".22"/>')
 const dust=(n,x,y,size=1)=>{
    if(n<0||n>=18)return ''
    const shape=['M0 0Q9 -1 13 -7Q17 -10 20 -6Q23 -9 29 -7Q34 -3 29 -2L12 0Z','M2 0Q14 -2 20 -13Q27 -18 33 -10Q42 -15 45 -8Q47 -1 39 -2L17 0Z','M20 -5Q24 -19 34 -13Q39 -7 32 -6L27 -6M47 -4Q44 -11 51 -11Q60 -7 51 -4Z','M37 -12Q40 -18 46 -15Q48 -11 43 -10ZM60 -8L63 -12L66 -9L63 -6Z'][Math.min(3,n>>2)]
    return [-1,1].map(k=>group(x+14*k*size,y,path(shape,'#fff2cc',1.15,'#af7f6c'),0,size,k)).join('')
 }
 const puff=(u)=>u<0||u>13?'':group(-34-u*2,-56-u*1.4,path(['M-8 0Q-1 -12 6 -6Q12 -8 15 -3L21 -2Q5 5 -8 0Z','M-12 1Q-16 -8 -8 -9Q-4 -17 3 -10Q10 -12 10 -5L20 -2Q7 8 -12 1Z','M-11 -5Q-14 -14 -8 -14Q-2 -13 -5 -6ZM7 0Q4 -7 10 -7Q16 -5 12 -1Z','M-12 -12L-8 -15L-7 -11ZM12 -4L16 -5L14 -1Z'][u>>2],'#fff2cc',1.1,'#a2746a'),u)
 const book=(v=0)=>'<g data-book02="loose">'+path('M-32 -8L8 -13L31 -6L26 9L-13 12L-34 7Z','#612135',2.7)+path('M-32 -6L-13 0L29 -5L26 5L-13 9L-32 5Z','#ffe1af',1.8)+path('M-29 1L-12 5L24 1','none',1.25,'#bb7d5c')+path('M-33 -9L8 -16L32 -8L-12 1Z','#9c362c',2.3)+path('M-9 -8L-3 -10L-4 -13L2 -11L9 -13L7 -10L16 -8L9 -7L12 -5L4 -6L-1 -4L0 -7Z','#ffbd3f',1.05)+path('M-1 -9L5 -10L7 -8L2 -7Z','#fff5db',0)+path('M-1 5L2 14L5 11L9 13L6 5Z','#ff8b33',1.5)+'</g>'
 const cel=(k,x,y,r,z,ax,ay,sign=1)=>{
   const [w,h]=poster02[k]
   return group(x,y,'<use href="#gr02-'+k+'" x="'+(-ax*w)+'" y="'+(-ay*h)+'"/>',r,z,sign)
 }
 const who=(id,a)=>'<g data-player="'+id+'" data-alley02="'+part+'" data-beat02="'+f+'">'+a+'</g>'
 const other={3:0,22:1,23:2}
 const code=(i,a)=>i===0?'O'+a:'Pairs'+([0,1,4,5,0,1,0,8,8,9,9,0][a]+(i===2?2:0))
 function child(id){
   const i=other[id],turn=i===2?1:-1
   const t=(frame-[3,-8,10][i]+300)%300
   const rows=[
    [0,0,2,2],[17,0,1,6],[30,0,3,9],[53,0,4,13],[68,0,3,9],[77,1,1,6],[82,1,-1,4],[87,1,2,9],[92,1,-1,5],
    [97,2,4,10],[103,1,-1,2],[108,3,-5,-6],[115,3,-2,-1],[122,2,3,12],[130,2,5,16],[135,1,0,4],[140,3,-4,-7],[147,3,-6,-14],[154,3,-2,-7],[160,2,4,13],[168,2,6,16],[177,1,-1,5],
    [187,0,5,15],[197,1,3,9],[203,2,5,14],[209,3,-3,-5],[216,3,-6,-13],[222,2,3,13],[229,2,6,21],[235,1,-1,5],[242,3,-3,-5],[249,3,-4,-11],[255,2,3,11],[262,1,3,7],[268,1,1,4],[276,0,4,9],[284,0,1,6],[294,0,2,2]
   ]
   let [k,a,dy,r]=pick(t,rows)
   if((i===1&&t>=125&&t<129)||(i===2&&t>=220&&t<226))a=1
   if(frame>=180 && frame<224){
     const lean=[185,180,187][i],release=[209,206,211][i]
     if(frame>=lean && frame<release){a=0;dy=5;r=15}
     else if(frame<lean && frame>=lean-5){a=1;dy=2;r=8}
     else if(frame>=release && frame<release+4){a=1;dy=2;r=9}
     else if(frame>=release+4 && frame<release+8){a=2;k=t-(frame-release-4);dy=4;r=12}
   }
   if(part==='stop'&&f>=[4,1,8][i]){
     const u=f-[4,1,8][i]
     ;[,a,dy,r]=pick(u,[[0,1,4,7],[3,4,-3,-6],[8,4,1,1],[14,4,0,0]])
   }
   if(part==='jump'){
     const u=f-launch[id]
     ;[,a,dy,r]=pick(u,[[-99,4,0,0],[-16,4,1,4],[-10,0,3,7],[-6,6,6,12]])
   }
   if(id===23){
     let s=read23(part,f,frame)
     if(part==="loop"&&[107,133,170,215,245].some(t=>frame>=t&&frame<t+4))s+=group(-42,-11,pop,-22,.72)
     if(part==="loop"&&[159,229].some(t=>frame>=t&&frame<t+5))s+=group(-40,-93,tear,14,.74)
     if(part==="stop"&&f>=11&&f<18)s+=group(-50,-103,tick,-26)
     return group(-6,-1,s)
   }
   const n=code(i,a),z=i===0?.555:.512
   let body=cel(n,0,dy,-r,z,i===0?.45:.47,a===3?.78:.789)
   if((a===4||a===6)&&i>0)body=cel('Rise'+((i===2?4:0)+(a===6?1:0)),-1,dy-1,-r*.48,.425,.45,.792)
   if(a===2&&part==='loop'&&t-k<5)body+=group(-37,0,pop,-22,.75)
   if(a===3&&part==='loop'&&t-k<7)body+=group(-45,-91,tear+group(1,11,tear,-17,.7),18,.9)
   if(part==='stop'&&f>=[7,4,11][i]&&f<[14,11,18][i])body+=group(-50,-103,tick,-26)
   return group(i===2?-6:9,-1,body,0,1,turn)
 }

 const launch={21:23,22:39,23:51,3:64},land={21:61,22:72,23:76,3:99}
 function lead(){
   const rows=[
    [0,'m1',0,0,0],[12,'r1',0,1,-1],[20,'m0',-1,1,-1],[29,'m0',-2,2,-3],[33,'r0',-2,3,-4],[40,'r0',-1,2,-1],[49,'m1',0,-2,1],[60,'r1',0,0,-1],
    [71,'m2',0,1,-2],[79,'r2',0,-1,0],[86,'m3',-1,2,-3],[90,'r2',0,0,1],[95,'l1',0,3,-3],[99,'m2',0,3,-6],
    [104,'l2',0,0,0],[109,'r3',1,-2,4],[115,'m4',1,0,1],[119,'l3',0,1,-3],[123,'r4',0,4,-8],[128,'m6',0,4,-11],
    [134,'m4',1,-1,3],[139,'l4',2,-4,4],[145,'r5',3,-3,11],[151,'l5',3,-4,5],[155,'m7',4,-3,6],[161,'l2',1,-1,1],[167,'m5',0,2,-4],
    [173,'r4',0,4,-6],[178,'r6',-1,5,-10],[182,'m2',-2,2,-4],[186,'m1',-1,2,-3],[206,'m2',-1,2,-3],[209,'m3',0,0,0],
    [212,'m4',0,-1,3],[216,'r3',0,-3,5],[219,'m5',0,2,-3],[223,'l3',0,4,-7],[227,'r6',0,5,-8],
    [232,'m7',1,-2,5],[237,'l5',2,-4,7],[243,'m7',3,-3,7],[248,'r6',1,3,-4],[253,'m6',-1,6,-8],
    [258,'m8',-1,2,-1],[265,'l6',0,1,1],[274,'m8',0,2,-2],[279,'r1',0,1,-1],[289,'m1',0,0,0]
   ]
   let [k,key,x,y,r]=pick(frame,rows)
   const meeting=part==='stop'
   if(meeting&&f>=2){
    ;[,key,x,y,r]=pick(f,[[2,frame>=94&&frame<=260&&(frame<186||frame>=206)?'m3':'m1',-1,3,-3],[5,'m9',0,-4,2],[10,'r8',0,-1,0],[15,'l7',0,2,-1],[19,'m10',0,0,2],[27,'r9',-1,0,-2]])
   }
   if(part==='jump'){
    ;[,key,x,y,r]=pick(f,[[0,'r9',-1,0,-2],[4,'m10',-2,3,-3],[8,'r9',0,-2,1],[10,'r10',0,-5,4],[14,'r11',-1,-2,0],[18,'r11',-3,6,-6],[21,'r11',-4,3,-8]])
   }
   const n=(key[0]==='m'?'Main':key[0]==='l'?'L':'Read')+key.slice(1)
   const ax={l1:.38,l2:.428,l3:.44,l4:.498,l5:.48,l6:.407,l7:.381,r0:.40,r1:.39,r2:.375,r3:.446,r4:.37,r5:.452,r6:.37,r7:.38,r8:.37,r9:.386,r10:.454,r11:.38,m7:.46,m4:.43,m6:.38,m5:.39,m0:.4,m11:.46}
   let body=cel(n,x-3,y,r,key[0]==='l'?.546:.628,ax[key]||.393,key==='r5'?.82:key==='m7'?.81:key==='l4'||key==='l5'?.85:.792)
   if(part==='jump'&&key==='r10'){
     // Embarrassed silent throw. The eyes recover before the book arcs back.
     body+=group(x-3,y,group(-.454*299,-.792*336,path('M102 93Q122 89 147 93L146 131Q128 148 105 132Z','#ffdbb7',0)+path('M118 118Q125 114 133 118','none',2.7,'#783941')),r,.628)
   }
   if(part==='loop'){
    for(const t of [123,173,223]){
     const z=f-t
     if(z>=0&&z<7)body+=group(-46,-6,pop,-27,z<3?1:.68)
     if(z>-6&&z<1)body+=group(-55,-22,path('M-6 -28Q-16 -14 -3 0M-12 -27Q-18 -19 -16 -11','none',2,'#fff9df'))
    }
    if(key==='m3'||key==='r2')body+=group(-61,-103,path('M-2 -7Q-6 -2 -2 5M-8 -7Q-12 -2 -8 5','none',2.6),-19)
    for(const t of [140,150,232,242]){
      const z=f-t
      if(z>=0&&z<10)body+=group(-34-z*3,-115-z*2+z*z*.25,tear+group(9,10,tear,-32,.75),13,.96)
    }
   }
   if(meeting&&f>=5&&f<13)body+=group(-53,-117,tick,-19)
   if(meeting&&f>=15&&f<19)body+=group(-41,-50,path('M0 0L-14 -4M2 -5L-10 -15M2 4L-10 9','none',2.7))
   return body
 }
 function dropBook(){
   if(f<10||f>=65)return ''
   if(f<54){
    const u=(f-10)/45
    return group(14+6*u+76*Math.sin(Math.PI*u),-49*(1-u)-174*4*u*(1-u),book(),-63+488*u,1.06)
   }
   // 书角擦到里沿，翻直后下坠。最后一格在前沿下完全被遮住。
   const [x,y,r]=[[24,-23,54],[21,-19,62],[17,-18,69],[14,-17,76],[11,-15,81],[9,-11,85],[8,-5,88],[7,4,91],[6,16,94],[5,30,97],[4,48,100]][f-54]
   return group(x,y,book(),r,1.06)
  }
 const defaultFeet={21:[16,180,.984],3:[-136,110,.984],22:[-231,269,.984],23:[191,233,.984]}
 function flight(id){
   const [sx,sy,sz]=seats[id],[x,y,z]=(feet||defaultFeet)[id]
   const main=id===21,i=other[id],t=f-launch[id],a=f-land[id]
   const facing=env.looks?.[id]===1?-1:1
   const u=Math.min(1,t/(land[id]-launch[id]))
   const bend={21:-8,22:-6,23:23,3:-24}[id]
   const tx=sx+(x-sx)*u+bend*4*u*(1-u)
   const start=sy+(main?39:30),height={21:32,22:72,23:69,3:65}[id]
   const fall=main&&u>.76?u+.52*(u-.76)**2*(1-u)/(.24*.24):u
   const ty=start+(y-start)*fall*fall-height*4*fall*(1-fall)
   const s=sz+(z-sz)*u
   let body=''
    if(id===23&&a<18)body=dive23(t,facing)
    else if(id===23)body=stand(id)
    else if(a<0){
      if(main){
        const [_,n,rotation]=pick(u,[[0,0,-3],[.155,1,-4],[.32,1,-1],[.48,1,2],[.59,2,3],[.75,2,1],[.9,2,-1]])
        body=cel('D'+n,0,n===1?-13:0,rotation,.606,[.37,.38,.35][n],n===1?.87:.99,n===2?facing:1)
      }else{
        const front=u<.34?(i===2?1:-1):facing
        const angle=[-12,-18,10][i]+[19,22,-18][i]*u
        if(i===0){
          const n=u<.16?'O6':u<.61?'O7':'O8'
          body=cel(n,0,0,angle,.574,.422,.945,front)
        }else{
          const n=i===1?8:10
          if(u<.56)body=cel('Pairs'+n,0,0,angle,.574,.446,.945,front)
          else body=group(0,0,'<use href="#alley03-dive'+n+'" x="-130" y="-295"/>',angle*.58,.574,front)
        }
      }
    }else if(main&&a<20){
       const [_,n,rot,dx]=pick(a,[[0,3,-2,0],[5,3,0,0],[10,4,1,0],[15,4,0,0]])
       // 以当格承重足而非整张画布对齐。正向和反向使用同一侧的支点。
       const anchors=[[133,338],[109,417],[114,416],[152,411],[132,417]]
       const [px,py]=anchors[n-3], [w,h]=poster02['D'+n]
       const heel=py+(rot<0?-37:43)*Math.tan(rot*Math.PI/180)
       body=cel('D'+n,dx,0,rot*facing,.616,px/w,heel/h,facing)
    }else if(!main&&a<[19,28,26][i]){
       const breath=id===22?-1.25:0
       if(a<7)body=cel(i===0?'O9':i===1?'Pairs9':'Pairs11',0,breath,0,.574,i===0?.43:.475,.994,facing)
       else if(i===0&&a<11)body=cel('O10',-3*facing,0,0,.614,.408,.99,facing)
       else if(i===0&&a<15)body=cel('O11',-5*facing,0,0,.619,.408,.99,facing)
       else if(i>0&&a<(i===1?16:14))body=cel('Rise'+(i===1?2:6),0,breath,0,.487,.464,.997,facing)
       else if(i>0&&a<(i===1?22:20))body=cel('Rise'+(i===1?3:7),0,breath,0,.494,.451,.996,facing)
       else body=group(0,breath,'<use href="#alley03-guard'+id+'"/>',0,1,facing)
    }else body=stand(id)
   const ground=shadow(x,y,(main?68:53)*(a<0?.55+.45*u:1))
   return {y:ty,ground,art:who(id,group(tx,ty,body,0,s)+dust(a,x,y,main?.46:.68))}
 }
 if(env.solo03)return child(env.solo03)
 let out='',movers=[]
 for(const id of order){
   const [x,y,z]=seats[id]
   const jump=part==='jump',a=f-launch[id]
   const shake=part==='stop'&&f<11?[-3,2,5,-4,1,-2,1,0,1,0,0][f]:0
   const tilt=shake*(id===21?1:.42)+(jump&&a>=0&&a<12?Math.sin(a*.6)*3:0)
   if(jump&&id===21&&f>=23)out+=can(id,0,0,f,dropBook())
   else out+=can(id,tilt,0)
   if(jump&&a>=0){movers.push(flight(id));continue}
   out+=who(id,group(x+tilt*.5,y-2,shadow(0,0,id===21?43:37)+(id===21?lead():child(id)),tilt*.68,z))
   if(jump&&id===21&&f>=10&&f<23)out+=group(x,y,dropBook())
 }
 movers.sort((a,b)=>a.y-b.y)
 return out+movers.map(v=>v.ground).join('')+movers.map(v=>v.art).join('')
}
 window.alleySolo03=(id,f)=>readParty02('loop',f,{...seats01,solo03:id})
 function callParty02(state){
  const {part,f,from,feet,looks}=state
  function stand(id,look=looks?.[id]??-1){
   const who=cast05.get(id),q={...who,id:id+80,id05:id,look,t:0,walk:false,depth09:state.depth??330,mouth05:2,pace:0,state:'ready',age:999,lift:0,box:false,hp:60,y:346,z:346}
   const dist=state.walk27?.[id]
   q.walk=dist!=null;q.pace=dist||0
   const f=Math.floor(q.pace/(id===21?16:14))%4
   const pic=id===21?draw05(q,who,'pace',f,0):body12(q,q.walk?'walk'+'ABCD'[f]:'rest',0,wardrobe13[who.outfit])
   // 22 在战斗队列中是第三位，开场呼吸在上一格。按战斗倍率还原一个像素。
   const breath=id===22?'translate(0 -1.25) ':''
   return '<g transform="'+breath+'scale('+(-look)+' 1)">'+pic+'</g>'
  }
  return readParty02(part,f,{...seats01,feet,looks,from,stand})
 }

 function read01(f,part){
  if(part==="seat01party02")return callParty02(f)

  const jump=part.startsWith('seat01jump'),duo=part==='seat01pair'||part==='seat01jumpPair',entry=part==='seat01entry'
  if(part==='seat01watch'){
   return R(person(f,0,11,-1,true,true),f===3||f===22?-1:1)
  }
  if(part==='seat01empty')return seats01.order.map(id=>seats01.can(id)).join('')
  const cacheKey=part+':'+f
  if(cache.has(cacheKey))return cache.get(cacheKey)
  const time=entry?0:f
  const beats=[0,0,0,0,1,1,1,1,2,2,1,1,2,2,3,4,5,5,6,7,6,7,6,7,4,8,9,9,9,8,6,7,6,7,4,8,8,6,6,7,7,10,11,11,2,1,0,0]
  const painted=seats01.order.map(id=>{
   const [cx,cy,z]=seats01.seats[id],main=id===21
   const mark=jump?f:beats[(time+48-({21:0,3:3,22:5,23:-2})[id])%48]
   const i=jump&&!main?[8,6,7,4,9,5,6,7,3,3,11,0][f]:mark
   const tilt=jump?0:[0,0,0,0,-2,-4,1,3,-3,-5,0,0][i]*(id===3||id===22?-1:1)
   const tin=seats01.can(id,tilt,main&&jump?[0,0,.11,.38,.58,.78,.9,1,1,1,.66,0][f]:0)
   if(duo&&(id===22||id===23))return tin
   const mirror=id===3||id===22?-1:1
   const rider=R(person(id,i,f,-1,jump,true),mirror)
   if(main&&jump){
    return tin+'<g data-foot07="">'+E(0,0,53,7,'#20243b48')+'</g><g data-vault05="0 0">'+rider+'</g>'
   }
   const drop=entry&&(id===22||id===23)?[27,17,6,1,-3,0][f]||0:0
   return tin+A(cx,cy+54*z-Math.abs(tilt)*.5+drop,rider,0,z)
  }).join('')
  const art='<g data-dragon="'+(jump?'jump':'group')+'" data-key="'+f+'" data-stage01="'+part+'" stroke-linecap="round" stroke-linejoin="round">'+painted+'</g>'
  if(cache.size>88)cache.delete(cache.keys().next().value)
  cache.set(cacheKey,art)
  return art
 }
 return (f,look,part)=>{
  if(part.startsWith('seat01'))return read01(f,part)
  const group=part==='group'||part==='jump',jump=part==='jump'||part==='start'
  const key=part+look+':'+f
  if(cache.has(key))return cache.get(key)
  const kid=(id,off,x,y,scale,sign)=>A(x,y,R(person(id,(f+off)%12,f,look,jump),sign),0,scale)
  const art='<g data-dragon="'+part+'" data-key="'+f+'" stroke-linecap="round" stroke-linejoin="round">'+
   (group?kid(3,3,-96,-70,.56,-1)+kid(22,7,-162,-18,.548,-1)+kid(23,10,146,-45,.61,1):'')+
   A(0,0,person(21,f,f,look,jump),0,jump&&f>6?[.832,.846,.861,.878,.888][f-7]:.822)+'</g>'
  if(cache.size>48)cache.delete(cache.keys().next().value)
  cache.set(key,art)
  return art
 }
})()

;
