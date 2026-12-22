// WALK-STREET-03
window.walkCels03=function walkCels03(id,f,look=-1){
 id=Number(id)
 if(![5,25,9,10,12].includes(id))return ''
 const k=Math.max(0,Math.min(11,f|0)),r=look===1,n='walk03-'+id+'-'+k
 const bib=(id===5||id===25)?'<use data-bib="07" href="#'+n+(r?'-r':'-l')+'"/>':''
 return '<g data-walk-id="'+id+'" data-walk-cell="'+k+'"><use href="#'+n+'"'+(r?' transform="scale(-1 1)"':'')+'/>'+bib+'</g>'
};
function streetArt05(p,f,look=-1){
 if(p.id===3||p.id===22){const k=[4,24,44,62,77,98,106,117,147,194,213,224][Math.min(11,Math.max(0,f|0))];return '<g data-outfit="'+p.outfit+'" data-cel="st'+p.id+'-'+f+'" transform="translate(0 -38) scale(-1 1)">'+window.alleySolo03(p.id,k)+'</g>'}
 if(p.id===17||p.id===18||p.id===19||p.id===24){
  const key=p.id+'-'+Math.max(0,Math.min(11,f|0)),dir=look===1?-1:1
  const label=(p.id===17||p.id===19)?'<use href="#postCV'+key+'-'+dir+'"/>':''
  return '<g data-post03="'+key+'"><use href="#postWhole'+key+'"/>'+label+'</g>'
 }

 const step03=window.walkCels03(p.id,f,look);if(step03)return step03;
 
 if([2,37,38].includes(p.id)){const n=p.id+"-"+Math.min(11,Math.max(0,f|0));return '<g data-cel="st'+n+'" data-outfit="'+p.outfit+'"><use href="#gh03-S'+n+'"/></g>'}

if(p.id===33||p.id===34){
const k03=Math.min(11,Math.max(f|0,0)),cel=p.id+"-"+k03
return '<g data-outfit="'+p.outfit+'" data-cel="st'+cel+'"><use href="#ticket03-S'+cel+(look===1?"R":"L")+'"/></g>'
}

 if(p.id===6||p.id===7)return window.swingActors03.street(p.id,f)

if(p.id===13||p.id===14||p.id===15)return '<g data-outfit="'+p.outfit+'" data-cel="st'+p.id+'-'+Math.min(11,Math.max(f|0,0))+'">'+window.eggActors03.street(p.id,f,look)+'</g>'

 if(p.id===23){const tinFrames23={"B":[[113,265,0.505],[133,260,0.505],[127,261,0.505],[123,261,0.505],[127,260,0.505],[139,257,0.505],[138,257,0.505],[124,270,0.505],[152,253,0.505],[163,253,0.505],[133,266,0.505],[136,263,0.505]],"C":[[112,269,0.505],[106,269,0.505],[108,265,0.505],[115,249,0.505],[127,260,0.505],[120,289,0.602],[119,260,0.602],[118,334,0.602],[111,325,0.602],[130,277,0.602],[106,326,0.602],[109,340,0.602]]}
function tinCel23(key,facing=1){
 const family=key[0],index=+key.slice(1)
 const [x,y,z]=tinFrames23[family][index]
 return '<g data-steelWing03="'+key+'" transform="scale('+(z*facing)+' '+z+') translate('+(-x)+' '+(-y)+')"><use href="#tin03-'+family+'23-'+index+'"/></g>'
}

 if(p.id===23)return '<g data-outfit="'+p.outfit+'" data-cel="st23-'+f+'" transform="translate(0 -39)">'+tinCel23("B"+Math.max(0,Math.min(11,f|0)))+"</g>"}

if([8,16,20,32].includes(p.id)){
const k03=Math.max(0,Math.min(11,f|0))
const mark03=p.id===32?(__json("art/agents/stamps.json")[k03]||"").replace("LEFT",look===1?"-1":"1"):""
return '<g data-outfit="'+p.outfit+'" data-cel="st'+p.id+'-'+k03+'"><use href="#jr03-S'+p.id+'-'+k03+'"/>'+mark03+'</g>'
}
return streetStage05(p,Math.max(0,Math.min(11,f|0)),look)}
const streetStage05=(()=>{
 const poses={
  r:[[0,-97,-1],[-7,-137,14],[-20,-6,0,-17,-31],[21,-6,0,13,-31],0],
  d:[[-4,-89,-8],[-13,-127,6],[-22,-6,0,-30,-28],[22,-6,0,3,-23],3],
  c:[[-9,-77,-15],[-23,-113,-2],[-26,-6,0,-42,-23],[24,-6,0,1,-20],6],
  p:[[-24,-68,-36],[-53,-94,-13],[-21,-6,0,-35,-28],[47,-13,-26,13,-20],11],
  l:[[-14,-93,-17],[-30,-130,3],[-26,-6,0,-30,-29],[23,-7,-6,7,-25],6],
  g:[[-23,-92,-25],[-43,-127,0],[-33,-6,0,-42,-31],[36,-9,-14,8,-29],10],
  w:[[-9,-95,-7],[-21,-133,23],[-26,-6,0,-25,-32],[26,-6,0,13,-32],3],
  h:[[2,-96,3],[-4,-136,3],[-23,-6,0,-18,-30],[19,-6,0,10,-33],-1],
  m:[[3,-93,5],[-3,-133,22],[-29,-6,0,-23,-32],[28,-6,0,20,-28],-3],
  b:[[9,-89,12],[12,-129,26],[-32,-6,0,-20,-24],[28,-6,0,20,-29],-5],
  a:[[15,-98,20],[23,-137,31],[-27,-13,12,-23,-36],[24,-6,0,8,-27],-9],
  e:[[20,-87,23],[29,-126,12],[-39,-9,13,-24,-28],[31,-6,0,11,-22],-10],
  o:[[2,-100,1],[1,-141,23],[-22,-6,0,-17,-35],[19,-6,0,12,-35],-2],
  u:[[-2,-102,-4],[-8,-144,29],[-19,-6,0,-18,-37],[17,-6,0,12,-36],-2],
  t:[[-6,-105,-6],[-17,-145,18],[-16,-9,-14,-15,-38],[15,-10,-17,8,-39],-1],
  v:[[-6,-116,-6],[-17,-157,22],[-23,-23,5,-24,-50],[19,-20,-22,5,-47],1],
  j:[[-10,-136,-8],[-22,-177,27],[-35,-51,1,-41,-65],[31,-52,-45,2,-59],6],
  k:[[2,-125,5],[2,-165,15],[-28,-42,17,-32,-58],[30,-34,-23,7,-55],-3],
  x:[[-16,-98,-22],[-33,-133,-2],[-38,-10,12,-32,-37],[43,-27,-47,6,-28],9],
  y:[[-13,-102,-15],[-24,-142,5],[29,-32,-42,-6,-31],[-23,-18,-11,-36,-42],4],
  z:[[-7,-92,-8],[-17,-131,8],[3,-6,0,-17,-26],[20,-23,-41,-6,-27],1],
  n:[[-7,-98,2],[-6,-137,-4],[-20,-6,0,-17,-30],[19,-6,0,10,-29],-3]
 }
 const memo=new Map(),ink='#17132e',cream='#fff4d0',white='#fffdf4',red='#ef5346',amber='#ffbe44',aqua='#7cedeb',blue='#335579',wood='#a55339'
 const P=(d,c,w=2.6,l=ink)=>edge13(d,c,l,w),F=fill13,L=limb13,C=oval13
 const A=(x,y,s,a=0,z=1)=>g('translate('+x+' '+y+') rotate('+a+') scale('+z+')',s)
 const B=(x,y,w,h,c,r=4,t=2.5,l=ink)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+l+'" stroke-width="'+t+'"/>'
 const D=(x,y,r,c,w=2.2,l=ink)=>C(x,y,r,r,c,l,w)
 const N=(n,cb)=>Array.from({length:n},(_,i)=>cb(i)).join('')
 const star=(x,y,z,c=cream,a=0)=>A(x,y,P('M0 -15Q1 -2 12 0Q1 1 0 15Q-2 1 -12 0Q-2 -2 0 -15Z',c,1.6),a,z)
 const streak=(x,y,c=cream,a=0,z=1)=>A(x,y,F('M0 -6L42 -8L12 -11ZM9 1L74 -1L23 5ZM23 10L48 12L32 15Z',c),a,z)
 const speed=(x,y,c,a=0,z=1)=>A(x,y,F('M-2 16Q19 -21 47 -22L21 -8L28 -9Q10 1 -2 16Z',c)+F('M20 3Q36 -9 48 -9Q28 -3 20 3Z',cream),a,z)
 const plume=(x,y,z=1,a=0)=>A(x,y,P('M-8 0Q3 -12 12 -9Q11 -17 23 -19Q32 -21 37 -10Q46 -13 52 -4L39 -3L43 1L21 -1L19 -4L14 0Z','#ffe2b1',1.6,'#885442')+F('M5 -4L14 -8L15 -5L22 -1Z',white)+D(52,-15,3.8,cream,1.4,wood),a,z)
 const ping=(x,y,c=amber,a=0,z=1)=>A(x,y,P('M-5 6L-17 -9L-9 -6L-11 -25L0 -13L7 -29L10 -8L21 -13L10 4Z',c,2)+F('M-4 4L-6 -9L0 -4L5 -14L5 2Z',white),a,z)
 const drop=A(0,0,P('M0 -12Q14 -2 6 5Q-7 13 -7 2Q-6 -5 0 -12Z','#6cd8ff',1.8)+F('M0 -6Q-6 1 -3 3L-1 2Z',white))
 const flash=(x,y,z=1)=>A(x,y,F('M0 -46L8 -17L20 -27L20 -12L45 -15L25 0L41 14L15 12L10 33L-2 17L-27 30L-18 9L-40 -1L-17 -7L-26 -24L-10 -17Z',amber)+F('M-3 -30L7 -9L25 -14L14 0L30 5L8 9L5 20L-6 7L-24 13L-14 1L-27 -7L-6 -5Z',white),0,z)
 function draw(p,f,look){
  if(riverPages03[p.id])return riverDraw03(p.id,f,p.outfit)
  if(p.id===36)return apricotDraw05({id:346,id05:36,outfit:'apricot',look},'street',f)
  if(p.id===21&&typeof dragonIntro05==='function')return dragonIntro05(f,look,'idle')
  const id=p.id,tag=p.prop,accent=p.ink||aqua,key=[tag,id,p.outfit,f,look].join(':')
  if(memo.has(key))return memo.get(key)
  const T=(n,y,h,c=ink,x=0)=>'<text transform="translate('+x+' '+y+') scale('+(look===1?-1:1)+' 1)" fill="'+c+'" stroke="none" font-size="'+h+'" font-family="Consolas,Microsoft YaHei,monospace" font-weight="bold" text-anchor="middle">'+n+'</text>'
  const V=(...a)=>a[Math.min(f,a.length-1)]
  let code='r',far,near,rear='',front='',effect='',mood='rest',turn=0
  const play=(row,react='',smile='')=>{
   code=row[f]
   if(!poses[code])throw Error('街边关键姿势 '+tag+' '+f)
   mood=react[f]==='!'?'gasp':react[f]==='*'?'wind':smile[f]==='+'?'parkWave':'rest'
  }
  const both=(x,y,w,dy=0,mode='pinch')=>{far=[x-w,y-dy,mode];near=[x+w,y+dy,mode]}
  const prop=(x,y,s,a=0,z=1)=>{front+=A(x,y,s,a,z)}
  const ticket=(n='001',paper=cream)=>P('M-26 -14H27V5L18 14H-26Z',paper)+P('M18 14V5H27Z','#da8349',1.5)+F('M-24 -13H-15L-24 -6Z',red)+T(n,6,18)
  const scribble=L('M-18 -5H7M-18 2H14M-18 9H-3',blue,2.6)
  const carton=(n='',c='#dc8b40')=>P('M-31 -12L-16 -24H32V11L18 23H-31Z',c)+P('M18 -12L32 -24V11L18 23Z',wood,2)+P('M-31 -12L-16 -24H32L18 -12Z','#fed789',2)+F('M-12 -13L3 -23H13L-2 -12V-3L-8 -5L-12 -2Z',cream)+L('M-25 16V8L-28 12M-25 8L-22 12',wood,1.7)+(n?T(n,13,13,ink,1):B(0,8,13,8,cream,1,1)+L('M3 9V15M7 9V15M10 9V15',ink,1.1))
  const steam=(x,y)=>A(x,y,L('M-7 1q-5 -6 0 -11t0 -9M5 -4q-5 -6 0 -11t0 -9',white,2.8))
  const bun=P('M-23 2Q-24 -11 -7 -15L-9 -22L0 -18L7 -23L10 -15Q27 -8 23 6C18 23 -18 22 -23 2Z',cream)+F('M-21 4Q-5 14 20 4Q8 26 -16 11Z','#eda652')+L('M-4 -12L-11 -6M1 -12V-7M7 -12L12 -7',wood,2)+D(-8,1,2,ink,0)+D(8,1,2,ink,0)+L('M-3 4Q0 7 3 4',ink,1.4)
  const hoop=D(0,0,22,'#f5792c',3)+F('M-20 4Q-3 18 19 4Q15 19 3 20Q-14 22 -20 4Z','#ca4433')+L('M0 -21V21M-21 0H21M-16 -14Q-1 0 -16 14M17 -14Q3 0 17 14',ink,2.1)
  const tray=P('M-47 -5H47L40 6H-40Z','#6983a0')+C(0,-5,47,6,'#eaf5e8',ink,2.3)+C(0,-5,38,3,'#99b0bd')
  const egg=P('M0 -15C12 -15 18 13 0 13C-20 13 -10 -15 0 -15Z',cream,2.5)+F('M-7 0Q-6 10 8 3Q4 14 -5 10Z','#f8b46e')
  const star5=P('M0 -11L3 -4L11 -3L5 2L7 10L0 6L-7 10L-5 2L-11 -3L-3 -4Z',amber,2.3)
  switch(tag){

   case 'plug':{
    play('rdlcwlmbauhr','.......!!..*')
    const x=V(-40,-55,-68,-77,-64,-51,-36,-21,-8,-30,-48,-42),y=V(-65,-55,-41,-35,-57,-69,-58,-62,-72,-65,-57,-65)
    const cable='M-100 -28Q-91 8 '+(x-27)+' '+(y+11)+'L'+x+' '+y
    rear+=L(cable,ink,7)+L(cable,amber,3)
    prop(x,y,P('M-22 -11H-3L6 0L-3 11H-22Z',red)+L('M-31 -6H-22M-31 6H-22',ink,4),-8)
    far=[x-5,y+4];near=[x+17,y+7]
    if(f>=9)effect+=A(67,-131,drop,8)
    break
   }
   case 'shell':{
    play('rdclwtuvldcn','.........!!.')
    rear+=A(-83,-2,P('M-41 -2L-31 -11L-29 -42H-14V-35H10V-44H29L31 -10L43 0Z','#e8a55b')+F('M-27 -35H-17V-14L-31 -9Z','#ffdf81')+P('M-8 -3V-13Q1 -28 10 -13V-3Z',wood,2))
    const x=V(-37,-46,-55,-60,-79,-94,-95,-96,-89,-85,-84,-79),y=V(-38,-27,-22,-49,-78,-109,-125,-103,-73,-45,-43,-45)
    prop(x,y,P('M-36 6Q-34 -27 -6 -28Q29 -32 35 8L26 1L16 13L6 2L-7 11L-18 -2L-26 9Z',white)+F('M-32 2Q-26 -20 -10 -23L-17 -15L-21 -6L-26 6Z','#ffd0a0')+L('M12 -17L7 -11L14 -7L9 3',wood,1.8),V(3,12,-3,-7,6,-4,-12,4,1,7,-6,15))
    far=f<9?[x-14,y+6]:[-41,-49,'open'];near=f<9?[x+26,y+3]:[29,-60]
    if(f>=9)effect+=plume(-61,-34,.55)+star(-112,-86,.8)
    break
   }
   case 'memo':{
    play('rhdwwruonhhr','.......!..','.....+++')
    const fold=V(0,1,2,3,3,3,3,3,2,1,0,0),x=-33-fold*7,y=V(-53,-54,-56,-58,-64,-60,-61,-64,-59,-56,-56,-56)
    prop(x,y,B(-19,-20,37,40,blue,4)+B(-16,-17,31,34,cream,2,1)+N(fold,j=>A(j*16+20,0,P('M-6 -17L10 -20V16L-6 18Z',j%2?'#b8d6e5':cream,1.8)+L('M-2 -9H7M-2 0H6M-2 7H5',blue,1.7)))+T('8w',4,14))
    far=[x-15,y+9]
    near=f<5?[x+16+fold*16,y+7]:f<9?[V(0,0,0,0,0,36,46,41,43),-125+(f%2)*5,'point']:[x+16+fold*16,y+8]
    if(f>=5&&f<9)effect+=star(60,-143,1,accent)+star(73,-124,.5)
    if(f>8)effect+=A(55,-96,L('M-9 4Q7 8 9 -8',ink,3)+D(12,-16,3,ink,0))
    break
   }
   case 'tea':{
    play('rduowbaebmhr','....!!!!!...')
    const cup=P('M-11 -10H11L8 15H-8Z','#c07143')+B(-13,-14,26,6,cream,2,2)+L('M0 -14L3 -25',ink,3.4)+N(3,i=>D(-5+i*5,10-i%2*4,1.8,ink,0))
    const x=V(-21,-28,-33,-43,-57,-58,-55,-59,-55,-54,-52,-52),y=V(-47,-41,-63,-60,-49,-56,-50,-43,-54,-56,-51,-50)
    prop(x,y,A(-14,0,cup,-6)+A(14,0,cup,6)+P('M-29 0H29L26 17H-27Z','#eead54')+L('M-19 0L0 -25L20 0',ink,3),V(0,3,0,-6,13,-13,6,-7,9,0,-7,0))
    far=[x,y-19];near=f<4?[x+26,y+8]:[V(0,0,0,0,50,74,45,80,48,74,41,29),V(0,0,0,0,-92,-127,-120,-140,-112,-122,-86,-65),'open']
    if(f>3&&f<10)effect+=speed(60,-151,accent,f%2?10:153,.72)
    if(f>=7){const h=poses[code][0],d=({r:0,d:2,c:7,p:11,l:5,g:9,w:2,h:-1,m:-5,b:-7,a:-8,e:-11,o:-3,u:-2,t:2,v:5,j:6,k:-2,x:10,y:4,z:1,n:-3})[code],deg=-.972*d-(Math.abs(d)>5?7:0)-9;const top=putPoint12(h,...putPoint12([15,37,deg],78,-47));effect+=A(top[0],top[1]-(f===7?8:0),egg,23+h[2]+deg)}
    break
   }
   case 'bib':case 'sprint':case 'straw':{
    const race=tag==='bib',st=tag==='straw'
    play(st?'xyzzxygdebbn':'rwdclpcgxzyx',st?'........!!!.':'.....**.....')
    const low=code==='p'||code==='c'
    const bib=P('M-25 -14L25 -13L24 14H-25Z',cream)+T(st||race?'07':'CV',8,21)+D(-20,-8,2,red,0)+D(20,-8,2,red,0)
    const [sx,sy,r]=poses[code][0]
    prop(sx-6,sy+28+(race&&f<3?f*2:0),bib,r+(f===2?13:0))
    if(race){
     const x=V(0,3,12,16,4,0,0,0,0,0,0,0),yy=f<5?-47+f*4:-39
     rear+=A(39+x,yy,P('M0 -10Q31 -19 64 -7Q48 0 59 11Q23 6 0 12Z',white,2)+N(6,j=>B(5+j%3*16+8*(j>2),-8+8*(j>2),8,8,ink,0,0)),f<5?44-f*6:f%2?0:9)
    }
    if(tag==='sprint'&&f>=7)rear+=A(f<9?-39:28,-49,P('M-18 -4L49 -10L66 -4L46 1L-18 8Z',red,1.5)+L('M-12 1L36 -4',cream,2),f<9?-27:9)
    if(!st&&f<3)both(sx-6,sy+31,23)
    else if(low){far=[-52,-10,'open'];near=[4,-13,'open']}
    else if(st&&f>6){far=[-37,-70,'open'];near=f>=9?[39,-92,'point']:[71,-96,'open'];turn=-12;effect+=A(58,-137,drop,27)}
    else {const a=f%3===0;far=a?[-62,-86]:[30,-62];near=a?[43,-61]:[-54,-78]}
    if(st){const u=V(-54,-63,-58,-66,-69,-71,-77,-82,-88,-90,-91,-91),v=V(-68,-71,-67,-72,-63,-68,-51,-28,-19,-16,-23,-5);prop(u,v,B(-3,-21,6,42,white,1,2)+L('M-1 -18V18',red,2),f<6?-23:(f-5)*75)}
    if('xyz'.includes(code)){rear+=streak(24,-60,accent,0,1.3)+streak(18,-33,cream,0,.9);effect+=plume(25,-4,.92)}
    if((f===7&&!st)||(f===8&&st))effect+=ping(-51,-16,accent,-32,.65)
    break
   }
   case 'bun':{
    play('rwlgbdouhhcn','...!!....!!.')
    const x=V(-111,-90,-69,-54,-35,-21,-16,-18,-29,-33,-46,-39),y=V(-140,-99,-79,-66,-62,-49,-62,-66,-56,-54,-39,-52)
    prop(x,y,bun,V(-35,-22,-13,5,8,-7,0,0,-6,-15,-16,-17))
    both(Math.max(x,-63),Math.min(-35,Math.max(y+6,-73)),22,3,f<3?'open':'pinch')
    if(f===3)effect+=ping(-84,-81,accent,-45,.8)
    if(f>=7)effect+=N(4,i=>A(x-8-i*5,Math.min(-5,y+20+9*(f-7)+i*5),D(0,0,3+i%2,'#bf4e39',1.3)))
    if(f>=9)turn=-13
    break
   }
   case 'seed':{
    play('rdcclwgppcdh','......!!!!..')
    const x=V(-14,-24,-36,-40,-54,-74,-106,-126,-137),y=V(-54,-38,-24,-23,-46,-64,-75,-62,-24)
    if(f<8)prop(x,y,D(0,0,21,cream)+P('M-20 0Q6 -6 8 -19Q20 -14 19 -4Q11 14 -16 13Z','#6ab36a',2)+L('M-13 -16Q-8 -3 14 13',ink,2),-f*37)
    if(f<6)both(x,y+6,19)
    else if(f<=8){far=[-65,-9,'open'];near=[-21,-9,'open'];effect+=plume(-74,-5,.81,180)+plume(-22,-3,.8)}
    else {far=[-53,-19,'open'];near=[18,-25,'open']}
    if(f===5||f===6)rear+=streak(x+4,y+6,accent,21)
    break
   }
   case 'mitt':{
    play('ruuvkmdclcdn','....!.......')
    const x=V(41,58,71,76,74,48,31,20,8,0,2,10),y=V(-65,-92,-112,-137,-115,-75,-60,-43,-52,-42,-56,-57)
    const paw=P('M-24 1C-39 -12 -20 -31 -13 -18C-13 -38 9 -38 10 -21C29 -30 33 -7 23 -1Q31 24 0 25Q-25 25 -24 1Z',cream)+C(-1,8,14,10,'#f67990')+N(3,i=>D(-17+i*16,i===1?-20:-10,5,'#f67990',0))
    if(f<7){near=[x,y,'glove'];far=[-84,y-2,'glove'];prop(x,y,paw,f%2?18:-12);prop(-84,y-2,paw,-18,.84)}
    else {near=[-8,y-1];far=[-53,y+14];prop(-32,y+10,bun);effect+=star(-62,y-7,.8,accent)}
    if(f===3||f===4)effect+=star(-97,y-14,.8)+star(89,y-22,.77)
    break
   }

   case 'sign':{
    play('wuuvmbaownhd','....!!!....')
    const x=-101,y=V(-72,-90,-115,-125,-121,-111,-99,-108,-124,-118,-96,-87)
    const face=B(-33,-29,66,58,cream,6)+P('M-24 -10H24L20 10H-20Z','#d98542')+L('M-20 -6H19M-15 -1V6M-6 -1V6M5 -1V6M16 -1V6',wood,2)+A(0,-10,bun,0,.54)+T('001',24,14)
    prop(x,y,L('M0 0V57',ink,8)+L('M0 0V57','#e9a559',4)+A(0,0,face,V(180,180,180,180,166,123,50,-12,2,0,0,0)))
    far=[x+5,y+48];near=f<5?[27,-61]:[53,-73,'open']
    if(f>=8)effect+=A(51+6*(f-8),-66+(f-8)*16,ticket(),-13+f*6,.68)
    if(f===4||f===5)effect+=ping(55,-129,accent,22,.76)
    break
   }
   case 'stub':case 'double':case 'fold':{
    const twin=tag==='double',fold=tag==='fold'
    play(twin?'rwhnhrmbrowh':fold?'dclhndwttvut':'dlcgwbmoukuw','....!.....!.')
    const x=twin?-62:V(-62,-68,-64,-77,-57,-47,-57,-76,-87,-92,-90,-95)
    const y=twin?V(-37,-55,-69,-47,-55,-78,-86,-64,-56,-43,-55,-63):fold?V(-38,-39,-44,-57,-62,-52,-54,-66,-73,-84,-71,-68):V(-34,-42,-39,-46,-57,-63,-76,-92,-129,-140,-126,-103)
    if(!twin&&!fold)rear+=A(-86,-22,B(-29,-11,62,32,blue)+B(-23,-8,49,9,ink,3,0)+B(-20,6,20,6,accent,1,0))
    prop(x,y,ticket(),f<4?12-f*3:f%2?-6:4)
    far=[x+18,y+12]
    if(twin){
     const r=V(21,34,44,49,54,57,56,52,27,19,15,13),v=V(-42,-45,-56,-75,-64,-52,-67,-49,-38,-43,-41,-45)
     if(f<8)prop(r,v,ticket(),12)
     else rear+=A(r,v,ticket(),27)
     near=[r-20,v+11]
     turn=V(2,-6,5,12,4,-9,-4,5,-8,12,7,7)
    }else if(fold){near=[x+28,y+6,'point'];if(f<5)effect+=A(x+20,y+8,P('M-13 6L7 -13V6Z',red,2),f*8);else effect+=star(x-28,y-21,.84,accent)}
    else {near=f<7?[23,-50]:[50,-94,'open'];if(f>=7)effect+=star(x-24,y-23,.9)}
    if(twin&&f===7)effect+=A(53,-131,drop,-15)
    break
   }
   case 'camera':{
    play('rldwwobaurdc','.....!!!....')
    const x=V(-14,-18,-29,-36,-42,-44,-26,-21,-28,-36,-41,-41),y=V(-49,-56,-52,-66,-72,-73,-64,-61,-57,-51,-47,-43)
    const cam=B(-31,-15,62,33,blue)+B(-21,-22,15,8,amber,2)+B(4,-25,21,11,white,2)+D(-4,1,15,ink)+D(-4,1,10,'#365e84',2,white)+D(-8,-3,3,aqua,0)+D(22,-6,3,red,0)
    prop(x,y,cam);both(x,y+4,28,0)
    if(f>=4){const j=f-4,dx=V(0,0,0,0,-80,-98,-111,-105,-91,-83,-75,-71),dy=V(0,0,0,0,-66,-96,-123,-117,-93,-65,-40,-21)
     effect+=A(dx,dy,B(-22,-27,44,54,white,1)+B(-17,-22,34,32,accent,1,0)+P('M-14 6L-15 -18L-6 -11H5L15 -18L14 6Z',cream,1.8)+D(-6,-3,2,ink,0)+D(6,-3,2,ink,0)+L('M-12 20L-6 12L-7 19L0 14L-2 19L14 15',blue,1.7),14*j-23)}
    if(f===5||f===6)effect+=flash(-57,-88,f===5?.9:.44)
    break
   }
   case 'tray':case 'tab':case 'flip':{
    const tab=tag==='tab',flip=tag==='flip'
    play(tab?'rhndwroglcch':flip?'rdctvjjkvtcb':'rwlggdbahnnr','......!!..!.')
    const x=flip?-26:tab?-21:V(-12,-23,-35,-51,-57,-41,-19,-9,-12,-22,-25,-17)
    const y=flip?V(-54,-53,-39,-62,-76,-83,-82,-61,-29,-12,-15,-19):V(-48,-50,-55,-58,-57,-61,-59,-58,-57,-58,-57,-55)
    const angle=flip?V(0,-12,-23,25,96,160,180,185,180,182,179,180):0
    prop(x,y,tray,angle)
    if(flip){
     if(f<4)both(x,y+6,40)
     else {far=[-60,-68,'open'];near=[55,-84,'open'];if(f<8)rear+=A(-76,-21,L('M-4 0V-27M4 4V-45M11 -4V-16',accent,3));if(f===9||f===10)effect+=plume(12,-4,.7)}
    }else if(tab){
     far=[x-36,y+4];near=f<4?[x+27,y-7,'point']:f<7?[32,-57]:[-13,-66,'open']
     prop(29,-43,B(-20,-10,40,20,blue,4)+T('Tab',5,15,white),f===3?8:0)
     if(f>2&&f<9)effect+=N(Math.min(3,f-2),i=>A(x-25+i*25,y-18+(f===8?11:0),'<g stroke-dasharray="5 4">'+L('M-9 8C-13 -12 0 -22 6 -10Q18 14 -6 11Z',blue,5.4)+L('M-9 8C-13 -12 0 -22 6 -10Q18 14 -6 11Z',white,2.8)+'</g>'))
     if(f===9)effect+=ping(-19,-67,accent,0,.67)
    }else{
     both(x,y+4,38);turn=f>6?-15:0
     if(f>=7)prop(x,y-4,C(0,0,38,18,'#99bed1',ink,2.5)+C(0,0,17,13,cream,ink)+D(-6,1,2,ink,0)+D(6,1,2,ink,0)+F('M-14 -9Q0 -17 16 -8L6 -1L3 -6L-9 -2Z','#476480')+L('M-17 13L3 -11',white,2))
    }
    break
   }
   case 'screen':case 'cv':case 'label':{
    const cv=tag==='cv',sign=tag==='label'
    play(cv?'rdwlgxzygbbn':sign?'rdhwndwlgwhr':'rhwmoublgxzr','.....!...!..')
    const x=V(-14,-21,-27,-39,-47,-50,-51,-60,-75,-91,-111,-115),y=V(-55,-51,-58,-59,-63,-66,-53,-60,-66,-77,-83,-69)
    const page=B(-24,-22,48,44,white,3,2.7)+B(-21,-20,42,10,accent,2,0)+(cv?T('CV',7,21)+L('M-13 14H12',blue,2):sign?T('布丁',6,16)+N(8,i=>B(-16+4*i,11,2+i%2,7,ink,0,0)):A(0,4,egg,0,.84)+D(13,-12,5,red,1.6))
    if(sign)rear+=A(-79,-28,carton('',wood),-1,1.16)
    const dock=sign&&f>7,xx=dock?-83:x,yy=dock?-21:y
    const card=!sign&&!cv&&f>5?P('M-25 -16H25L34 2L20 15H-26Z',accent)+A(0,0,egg,0,.83):page
    prop(xx,yy,card,dock?0:f<7?4-f*2:(f-7)*(cv?31:51),dock?.68:1)
    if(f<7)both(x,y+8,20);else {far=[-63,-62,'open'];near=sign?[-50,-33,'open']:[37,-60,'open']}
    if(f>=8)effect+=sign?star(-110,-49,.8):streak(x+15,y+9,accent,6,.68)
    if(cv&&f>5)rear+=plume(32,-5,.7)
    break
   }
   case 'job':{
    play('rhdcwbauorhh','.....!.!..')
    const y=V(-53,-55,-46,-43,-60,-57,-61,-66,-61,-58,-58,-57)
    const w=V(0,0,7,16,23,30,46,66,75,75,75,76)
    prop(-12,y,B(-43,-21,86,42,'#387575',5)+B(-33,-14,65,29,cream,2)+D(-19,-4,6,wood,0)+L('M-28 9Q-21 -4 -11 9M-5 -6H23M-5 3H14',wood,3))
    if(f<9)prop(-12+w,y+w*.17,B(-41,-19,82,39,'#e5b883',3)+L('M-38 -17L-2 5L38 -17',wood,2.5)+D(0,2,6,red,1),w*.36)
    far=[-51,y+8];near=[Math.min(75,20+w),y+7];if(f>=9)near=[24,y+7]
    
    break
   }
   case 'wire':{
    play('rhdnwrmouuvh','........!..')
    const coil=cableReel03(f)
    prop(-44,-47,coil,-6+V(0,2,4,1,0,3,-2,2,0,-2,1,0),.89)
    const points=[[24,-33],[51,-68],[74,-99]]
    const n=Math.min(3,Math.floor((f+1)/2))
    for(let i=0;i<3;i++){let [x,y]=points[i];if(i<n)front+=L('M-31 -44Q-14 -32 '+x+' '+y,ink,6.5)+L('M-31 -44Q-14 -32 '+x+' '+y,'#ffde31',3.4);prop(x,y,B(-12,-10,24,20,blue,4)+D(-5,0,3,i<n?amber:white,1)+D(6,0,2.8,i<n?red:white,1))}
    far=[-44,-47];near=f<6?[...points[Math.floor(f/2)],'point']:[52,-80,'open']
    if(f>=6){const y=V(0,0,0,0,0,0,-106,-134,-160,-188,-216,-243);effect+=A(72,y,D(0,0,11,red)+T('!',6,17,white)+L('M-7 16L-6 32M3 16L5 24',amber,3))}
    break
   }

   case 'parcel':case 'box':case 'stack':case 'bell':{
    const pack=tag==='parcel',stack=tag==='stack',bell=tag==='bell'
    play(pack?'rdwuutvohhnd':stack?'dlcwhmrbaemh':bell?'dclwuoubnhrm':'ldcclwtuvtuw',stack?'.......!!...':pack?'.........!..':'............')
    const x=stack?-78:bell?-54:pack?-17:V(-39,-44,-46,-47,-44,-40,-41,-55,-74,-84,-97,-104)
    const y=stack?-31:bell?V(-34,-26,-45,-51,-55,-63,-57,-51,-48,-52):pack?V(-42,-47,-58,-68,-69,-65,-72,-61,-55,-47,-50,-55):V(-22,-24,-24,-26,-43,-58,-69,-75,-85,-78,-71,-65)
    prop(x,y,carton(pack?'★':'',pack?'#ffbb3b':'#e8964d'),f%4===2?3:-2)
    both(x,y+7,28)
    if(pack){
     if(f>=2)effect+=N(Math.min(5,f-1),i=>A(-56+i*20,y-29+(i-2)**2,star5,0,.76))
     if(f>8){turn=-10;rear+=A(-86,-25,P('M-12 -16H12L9 20H-9Z',cream)+B(-15,-21,30,7,amber,2)+L('M0 -20L-3 -35',red,4)+D(1,2,6,wood,0))}
    }
    if(stack){
     const k=V(18,11,0,6,2,0,4,-12,-21,-24,-9,-4)
     rear+=A(-80-k*.34,-68,carton(''),k)
     near=[-52-k*.3,-57,'open'];far=[-98,-35]
     if(f>6)effect+=A(-107,-101,drop,20)
    }
    if(bell){
     const v=V(-33,-47,-64,-86,-117,-98,-120,-98,-121,-92,-71,-69)
     near=[57,v-12];far=[-76,y+10]
     prop(57,v,P('M-16 11Q-10 9 -10 -2Q-10 -12 0 -12Q12 -12 12 2L18 11Z',amber)+D(1,13,4,wood)+B(-3,-23,6,13,blue,2),f%2?36:-36)
     if(f>=4&&f<=8)effect+=A(76,v,L('M0 -14Q15 -4 3 9M7 -21Q27 -5 13 15',cream,3))
     if(f>=8)prop(x-5,y-26,B(-28,-16,58,32,cream,2)+N(12,j=>B(-26+j%3*18+(Math.floor(j/3)%2)*9,-14+7*Math.floor(j/3),9,7,wood,0,0)),V(0,0,0,0,0,0,0,0,42,22,0,0))
    }
    if(tag==='box'&&f>8){near=[-36,-69,'open'];far=[-66,-72,'open'];effect+=streak(-76,-53,accent,-7,.63)}
    break
   }
   case 'strap':{
    play('rdwlmbaebdch','......!!!!..')
    const x=V(-58,-63,-72,-65,-56,-40,-23,-16,-25,-31,-35,-34)
    const line='M-128 -60Q-97 -81 '+x+' -59L16 -55Q65 -44 44 -15Q27 5 -17 -2'
    rear+=L(line,ink,9)+L(line,accent,5)
    prop(x,-59,B(-10,-6,22,13,blue,2)+L('M-8 0H9',cream,3));far=[x,-59];near=[21,-54]
    if(f>=6){for(let j=0;j<Math.min(3,f-5);j++){
     let d='M-36 '+(-34-j*14)+'Q-7 '+(-20-j*14)+' 40 '+(-31-j*14)
     effect+=L(d,ink,8)+L(d,accent,4)
    }}
    if(f>8)effect+=A(54,-122,drop,-16)
    break
   }
   case 'cart':{
    play('rdclgxzyxeba','.........!!.')
    const x=V(-84,-84,-85,-84,-86,-91,-87,-95,-102,-108,-116,-120)
    prop(x,-10,A(-22,0,D(0,0,8,blue)+D(0,0,3,white,0))+A(25,0,D(0,0,8,blue)+D(0,0,3,white,0))+B(-38,-16,76,11,'#468d83',2)+L('M27 -14V-54H41',ink,8)+L('M27 -14V-54H41',accent,4)+A(-9,-35,carton(''),f%2?5:0,.84))
    if(f<9){far=[x+30,-64];near=[x+42,-60]}else{near=[32,-56,'open'];far=[-51,-64,'open']}
    if(f>=4){rear+=streak(x+30,-37,accent,0,.86);effect+=plume(26,-2,.6)}
    break
   }
   case 'whistle':{
    play('rwdmuobmhwrh','..!!........')
    const y=V(-64,-77,-83,-92,-97,-91,-76,-65,-54,-54,-55,-53)
    const x=V(-40,-41,-44,-42,-40,-41,-47,-59,-64,-67,-72,-72)
    if(f<7){prop(x,y,D(-10,1,12,red)+B(-4,-6,25,10,red,2)+D(-10,0,6,'#842f41',1),V(18,11,5,-6,-13,12,38));far=[x-9,y+7]
     if(f>=2)effect+=A(x-31,y,L('M-2 -9L-13 -17M-3 0H-19M-1 8L-12 16',amber,4),f*3)}
    else{far=[-62,-71,'point'];turn=4}
    const w=V(0,0,0,0,0,0,1,2,3,3,3,3)
    if(w){prop(19,-56,B(-40,-19,80,38,ink)+B(-37,-16,74,32,blue,2,1.6,cream)+L('M-18 0L-5 9L21 -10',amber,5),-7);near=[39,-42];if(f===8)effect+=star(65,-87,.94)}
    break
   }
   case 'cup':{
    play('rhdwlhorutrm','.....!..')
    const x=-37,y=V(-51,-54,-50,-56,-61,-56,-57,-53,-65,-72,-61,-56)
    prop(x,y,A(0,0,L('M-16 -19C-42 -33 -33 -2 -12 -1M18 -20C42 -32 38 -3 12 0',wood,5)+B(-4,1,8,20,amber,1)+B(-16,17,32,9,wood,2)+P('M-22 -24H22Q18 12 0 10Q-18 10 -22 -24Z',amber)+F('M-17 -20L-10 -20L-8 -5L-12 -9Z',cream)+T('1',-3,18,wood)))
    far=[-52,y+12];near=f<6?[-16+(f%2?4:14),y-(f%2?5:14)]:[16,y]
    if(f<6)effect+=A(near[0]+3,near[1]+5,P('M-10 -7L7 -10L11 12L-12 13Z',aqua,1.7))
    if(f>=8)effect+=star(-63,y-26,f===9?1.4:.65)
    break
   }
   case 'brush':{
    play('rhdlcwutuglw')
    rear+=A(-100,-75,B(-35,-49,70,98,cream,2)+T('AD',2,27,red)+L('M-22 12H20M-18 21H6',wood,3))
    const x=-103,y=V(-116,-91,-70,-53,-39,-65,-93,-128,-129,-113,-75,-37)
    rear+=B(-127,-116,55,Math.min(82,Math.max(4,f<5?116+y:82)),accent,3,0)
    if(f>7)rear+=P('M-132 -133L-45 -127L-42 -114V'+y+'L-59 '+(y+9)+'L-73 '+y+'L-82 '+(y+15)+'L-91 '+y+'L-110 '+(y+7)+'L-132 '+y+'Z','#8655b4',2)
    prop(x,y,L('M-21 0L-28 0V16L18 29',ink,5)+B(-29,-10,58,19,f<8?accent:'#8655b4',6)+B(-24,-6,46,4,white,2,0))
    far=[x+19,y+29];near=[28,-60]
    if(f>=8)effect+=N(3,i=>D(-109+i*23,y+11+(i%2)*6,4,accent,1.6))
    break
   }
   case 'arc':{
    play('rhdwuuvomabh','........!!..')
    const z=V(0,0,1,2,3,4,6,7,8,8,8,8)
    rear+=N(z,i=>D(93-i*28,-155-i*(7-i)*6.3,4,accent,1.6))
    far=[-59,-56-8*z,'point'];near=[51,-72-z*8,'point']
    if(f>=6){const j=f-6;effect+=A(123-j*51,-185-j*(5-j)*13,hoop,-j*44,.8)}
    if(f>9)effect+=A(55,-124,drop,-8)
    break
   }
   case 'ball':{
    play('rdcldmuvjjkt','........**..')
    const x=V(-59,-65,-72,-76,-70,-62,-68,-92,-102,-104,-113,-124)
    const y=V(-64,-41,-22,-33,-62,-73,-94,-130,-164,-198,-239,-265)
    prop(x,y,hoop,f*29)
    far=f<6?[x+4,y-19]:f<10?[x+8,y+19,'open']:[-82,-173,'flick']
    near=f>=4&&f<8?[x+20,y+10]:f>7?[-68,-132,'open']:[37,-67,'open']
    if(f===2)effect+=plume(-66,-3,.63)+ping(-98,-10,accent,-36,.63)
    if(f>=7)rear+=speed(x-16,y+15,accent,97,.75)+streak(-26,-18,cream,-78,.72)
    break
   }

   case 'ticket':{
    play('rhdclwbauorn','......!!!!..')
    const w=V(29,22,14,9,12,10,29,41,47,51,46,43),y=V(-61,-58,-57,-42,-54,-67,-60,-65,-66,-65,-62,-59)
    both(-4,y+6,w+12)
    const stub=i=>P('M-22 -14H15L22 -7V14H-22V5Q-14 0 -22 -5Z',i===3?amber:cream,2.2)+T(['','Ⅰ','Ⅱ','Ⅲ'][i],7,17,wood)+L('M11 -11V-6M11 -2V3M11 6V12',wood,1.6)
    if(f>6)prop(-6,V(0,0,0,0,0,0,0,-42,-72,-57,-34,-26),stub(3),f*12-114)
    prop(-4-w,y,stub(1),f<6?-10:11)
    prop(-4+w,y,stub(2),f<6?9:-9)
    if(f===6)effect+=flash(-2,-58,.55)
    if(f>8)effect+=star(16,-34,.78)
    break
   }
   case 'book':{
    play('rhdnhrmwoutm','.....!.!.')
    const x=f<6?-14:-36,y=V(-52,-51,-46,-56,-61,-62,-57,-55,-57,-60,-57,-52)
    prop(x,y,B(-32,-23,65,49,'#b95644',5)+B(-28,-20,56,40,cream,2,1.8)+L('M-1 -19V20M-21 -10H-8M-21 -1H-8M-21 9H-8M6 -10H20M6 -1H20',wood,1.7)+(f>4?L('M8 4L18 15M9 15L18 4',red,3.6):L('M7 10H19',wood,1.8)))
    if(f<3)prop(x+V(-19,-6,9),y,P('M-11 -18L10 -21V19L-11 15Z',white,1.5),V(-18,-6,4))
    far=[x-24,y+8];near=f<5?[x+27,y+6]:f<7?[x+14,y+8,'point']:[57,V(0,0,0,0,0,0,0,-68,-90,-122,-118,-91)]
    if(f>=7){let [a,b]=near;prop(a,b,B(-6,-29,12,31,red,2)+B(-6,-25,12,8,amber,1,1));effect+=A(a+7,b-35-(f-7)*12,D(0,0,10,red)+T('!',6,16,cream)+L('M0 15L-4 27',amber,4))}
    break
   }
   case 'mirror':{
    play('rwhnldmmwbhn','........!!!.')
    const x=V(-28,-29,-44,-39,-50,-54,-60,-65,-77,-78,-87,-91),y=V(-53,-67,-59,-62,-56,-52,-55,-58,-53,-30,-16,-8)
    if(f<5)both(x,y+8,23)
    else {far=[-53,-79];near=[28,-83];turn=f>8?-8:5}
    if(f<6||f>=8)prop(x,y,ticket('P3'),V(-9,-11,4,2,9,12,0,0,19,-21,8,-3))
    if(f>=4&&f<=8){
     const ghost=A(-64,-80,C(0,0,22,14,'#d2f2ff','#416db1',3)+L('M-9 -11L-5 1M1 -12L5 0','#416db1',2.7)+B(17,-10,12,19,'#3767c0',3,2))
     rear+=ghost+streak(-47,-96,accent,0,.72)
     if(f>6)effect+=L('M-79 -114L-66 -95L-78 -88L-62 -67L-73 -54',aqua,3)+ping(-71,-75,accent,-21,.71)
    }
    if(f>8)effect+=A(67,-122,drop,13)+N(3,i=>D(-73-i*11,-119-4*i,2.7,ink,0))
    break
   }

   default:play('rwdclwrotrhd')
  }
  const [should,sk,fl,nl,sw]=poses[code],S=leadClothes05({id05:id,outfit:p.outfit},'street'+code,0,wardrobe13[p.outfit]),apricot=p.outfit==='apricot'||S.lead05
  const q={id:id+310,id05:id,role:p.role,outfit:p.outfit,look,box:false}
  const skullPos=[sk[0],sk[1],sk[2]+turn-(juniorTrim03[id]?11:0)]
  const pose=code==='x'?'enterA':code==='p'?'coil':code==='b'?'wind':'rest'
  const cg=({backHair,fringe,headwear})=>{
   const swing=(piece,angle)=>piece?(v=>g('rotate('+angle+' 0 -91)',typeof piece==='function'?piece(v):piece)):piece
   return {backHair:swing(backHair,-sw*.72),fringe:swing(fringe,-sw*.22),headwear:swing(headwear,-sw*.21)}
  }
  const skull=headParts13({...q,streetTrim03:true},skullPos,0,mood,{...S,...cg(S)})
  const at=(v,s)=>A(v[0],v[1],s,v[2])
  const outfit=apricot?{uniform:S.torso({pose,face:0}),collar:S.accessory({pose,face:0})}:parkUniform04.suit('street'+code,0,[-32+sw*.52,53-Math.max(0,-sw),33+sw*.54,52-Math.max(0,sw),sw*.4,4+sw*3])
  const skin=S.hand,outline=S.line
  const palm=(hand,side)=>{
   const [x,y,mode]=hand
   const shape=mode==='flick'?P('M-6 9L-9 1Q-17 -5 -22 -6Q-26 -9 -22 -11L-14 -11Q-13 -15 -7 -14L5 -8L7 -1L4 8Z',skin,2.3,outline)+L('M-13 -11L-7 -9','#a36562',1.7):
    mode==='open'?P('M-6 7Q-9 5 -12 -3Q-11 -8 -7 -5L-5 -3L-6 -12Q-5 -17 -2 -14L0 -11Q5 -19 8 -12L10 -5Q11 5 5 8Z',skin,2.45,outline)+L('M1 -12L2 -8','#b77872',1.3):
    mode==='point'?P('M-7 7Q-10 1 -8 -6L-8 -18Q-5 -22 -2 -17L0 -7Q10 -9 9 1Q8 9 -1 9Z',skin,2.45,outline)+L('M-3 -5Q2 -6 1 -2','#ad7067',1.5):
    P('M-8 -1Q-10 -9 -2 -9Q7 -10 9 -2Q12 8 1 9Q-8 10 -8 -1Z',skin,2.45,outline)+L('M-8 -4Q-2 -6 -3 -1','#b97568',1.45)
   return layer13('hand'+(side===1?'Near':'Far'),A(x,y,g('scale('+(mode==='flick'?1:side)+' 1) scale('+(juniorTrim03[id]?1.1:1)+')',shape),mode==='point'?side*-32:mode==='open'?side*15:0))
  }
  function limb(v,side,arm){
   const [sx,sy]=putPoint12(should,side*(arm?(S.shoulder05||16):(S.hip05||10)),arm?10:43)
   const x=v[0],y=v[1]-(arm?0:4),dx=x-sx,dy=y-sy,len=Math.hypot(dx,dy)||1
   const bend=Math.max(3,Math.min(20,31-len*.34)),sign=dy>=0?side:-side
   const ex=arm?(v[3]??(sx+x)*.5+sign*bend*dy/len):v[3]
   const ey=arm?(v[4]??(sy+y)*.5-sign*bend*dx/len):v[4]
   const w=arm?S.sleeveWidth:S.legWidth, d='M'+sx+' '+sy+'L'+(ex+(sx-ex)*.2)+' '+(ey+(sy-ey)*.2)+'Q'+ex+' '+ey+' '+(ex+(x-ex)*.2)+' '+(ey+(y-ey)*.2)+'L'+x+' '+y
   const base=L(d,outline,w+S.limbBorder*2)+L(d,arm?S.arm:S.leg,w)
   const atT=t=>t<.5?[sx+2*t*(ex-sx),sy+2*t*(ey-sy)]:[ex+(2*t-1)*(x-ex),ey+(2*t-1)*(y-ey)]
   const angle=Math.atan2(ex-x,y-ey)*180/Math.PI
   const pin=(t,s)=>A(...atT(t),s,angle)
   const info={pose,base,atT,side,pin,w,d,start:[sx,sy],angle}
   const label=side===1?'Near':'Far'
   if(arm)return layer13('arm'+label,apricot?S.sleeve(info):parkUniform04.parkSleeve(base,side,4,sx,sy,ex,ey,x,y))
   return layer13('leg'+label,S.stocking?S.stocking(info):base)+layer13('foot'+label,at(v,S.foot({pose,side})))
  }
  const [lf07,ln07]=S.fitFeet07?S.ankles('street'+code,fl,nl):[fl,nl];const legs=limb(lf07,-1,false)+limb(ln07,1,false)
  const body=layer13('body',at(should,outfit.uniform))+layer13('accessory',at(should,outfit.collar))
  far=far||[-34+should[0],should[1]+46];near=near||[32+should[0],should[1]+41]
  const raw=(S.tail02?S.tail02(should):"")+(S.underHem?S.underHem(pose,q.id,should,legs):legs)+skull.rear+(S.wing02?S.wing02(should):"")+limb(far,-1,true)+body+limb(near,1,true)+skull.top
  const hands=(far[2]==='glove'?'':palm(far,-1))+(near[2]==='glove'?'':palm(near,1))
  const result='<g data-outfit="'+p.outfit+'" data-cel="st'+id+'-'+f+'" stroke-linecap="round" stroke-linejoin="round">'+rear+raw+layer13('prop',front)+hands+layer13('accent',effect)+'</g>'
  if(memo.size>90)memo.delete(memo.keys().next().value)
  memo.set(key,result)
  return result
 }
 return draw
})()

;

