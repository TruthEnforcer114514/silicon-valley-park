// 乐园08。家族成员在街景、战斗、受击时共用同一套剪裁；头像和姿势仍由各自原画给出。
// 不向水手服原型写入任何家族字段。先识别根角色，再替换这一格的衣片，保留带道具的手。
// 小智能体 · 角色版 02。取演员骨架的肩、肘、腕、胯和鞋底，单独画衣片、袖笼、鞋和手。
// 尺度与姿态均在 actor 局部空间，衣摆折叠不改变躯干及接触点。
const juniorDress02=(()=>{
 const ink='#100e27',white='#fffdf6',skin='#ffdbb9',tea='#f0af8b',navy='#24335d',deep='#1b1837',silver='#dedbf4',gold='#ffcb55',lilac='#afa5dd',blue='#253885',azure='#45cef7'
 const F=fill13,L=limb13,P=(d,c=white,w=2.85,k=ink)=>edge13(d,c,k,w),E=(x,y,r,c,k='none',w=2)=>oval13(x,y,r,r,c,k,w)
 const r=x=>Math.round(10*x)/10,t=(x,y,a,s,z=1)=>turn12(r(x),r(y),r(a),z===1?s:g('scale('+z+')',s))
 const pi=Math.PI/180,clamp02=(x,a,b)=>Math.max(a,Math.min(x,b))
 const roseSource03=(x,y,z)=>t(x,y,-16,P('M-8 0Q-9 -6 -4 -6Q0 -11 5 -6Q10 -6 8 0Q10 5 5 6Q3 11 -3 8Q-9 8 -8 0Z',white,2.15)+F('M-6 -1Q-5 -7 1 -6Q-3 -4 -2 0Q-4 -2 -6 -1M1 -5Q8 -6 6 2Q5 -2 1 -2Q3 -3 1 -5M5 2Q3 8 -3 5Q0 5 0 1L3 3Z','#9389c3')+F('M-3 -3Q3 -5 4 0Q1 0 1 4Q-4 3 -3 -3',deep),z)
 const gem=(x,y,z,col)=>t(x,y,0,P('M0 -12Q2 -3 11 0Q3 2 0 12Q-2 3 -11 0Q-2 -2 0 -12Z',col,2.2)+F('M0 -5L3 0L0 5L-3 0Z',white),z)
 const sun=(x,y,z)=>t(x,y,0,P('M0 -10L3 -5L7 -7L6 -2L10 0L5 3L7 8L2 6L0 11L-3 6L-8 7L-6 2L-10 -1L-5 -3L-7 -8L-2 -6Z','#ff832e',1.8)+E(0,0,3.7,gold),z)
 const bow=(x,y,a,z,c,ctr=gold)=>t(x,y,a,P('M-4 -3Q-11 -9 -16 -7L-14 6L-5 4L-11 14L-5 12L-2 14L0 4L7 14L8 10L14 10L5 2L15 6L14 -8Q7 -8 2 -3Z',c,2.3)+E(0,0,3.8,ctr,ink,1.7),z)
 // [编号, 袖, 袖内衬, 裤袜, 主色, 第二色, 鞋缘或饰边, 领饰, 裙摆半宽及落点, 袖型]
 const a={
  2:['judge','#211a30','#1c1628','#211a30','#211a30','#362944','#e83f86','#ffc759',46,76,'bell'],
  3:['dragon',white,silver,skin,white,silver,'#8074ac',lilac,49,73,'cloud'],
  4:['roadKid','#302138','#241a30','#24355b','#302138','#a72b45',gold,'#ed476a',45,68,'tight'],
  5:['race',white,'#e8dfcb','#252138','#0f4142','#163d3f',gold,gold,41,57,'sport'],
  6:['moon',white,silver,white,'#303764','#5e629e',gold,'#f0bd4d',47,74,'bell'],
  7:['fox',white,'#d4cdea',white,'#201e2d','#393744',white,'#c7ccf2',48,72,'bell'],
  8:['snow',white,'#e3e3fa',white,white,'#98aed5','#6c7298','#98aed5',47,76,'bell'],
  9:['bao',white,'#bec7f8',skin,'#5551b9','#91dcee','#78d6f2','#ac94f3',41,56,'sport'],
 10:['seed',white,'#bec7f8',skin,'#5551b9','#91dcee','#78d6f2','#88e397',41,56,'sport'],
 12:['star','#243780','#1f2444',skin,'#243780','#ab2840',gold,'#e14536',42,56,'star'],
 13:['code','#211f33','#191627',skin,'#211f33','#302e4b','#bdbed7',white,46,74,'bell'],
 14:['ghost',white,'#e2cfff',skin,'#8356bc','#ba82e7','#e5d6ff','#e7dafa',44,65,'ghost'],
 15:['cursor','#30233c','#211b34','#31203e','#463852','#2d223b','#a42747','#c6bed2',46,62,'tight'],
 16:['anti','#3858be','#2b4087',skin,'#3858be','#5cdbe9','#5cdbe9','#f58492',40,57,'sport'],
 17:['buddy',white,'#d0eee2',skin,'#1e5456','#bde8e1','#1e5456',gold,47,60,'sport'],
 18:['jade',white,'#ffd7ad','#1f2134','#194449','#1e4043',gold,gold,44,77,'bell'],
 19:['ember',white,'#fff1dd',skin,'#282239','#bf8045',gold,gold,40,55,'sport'],
 20:['cable','#393454','#292342','#393454','#393454','#51356a','#ffdf45','#ffdf45',44,60,'tight'],
 22:['dragon','#292237','#1d192e','#a8735f','#292237','#1d192e','#edba71','#edba71',49,73,'cloud'],
 23:['dragon',white,silver,skin,white,silver,'#8074ac',lilac,49,73,'cloud'],
 24:['long','#2d482c','#293440',white,'#519c3c','#84c956',gold,'#65c75f',43,66,'bell'],
 26:['maid',blue,'#1a2454',white,blue,'#405df0',white,azure,52,61,'maid'],
 32:['star','#34366b','#1c1f43',skin,'#34366b','#8177e7','#c48aee',white,44,61,'star'],
 33:['star','#1e1a2f','#362d43','#1e1a2f','#1e1a2f','#362d43','#9994b0',white,49,71,'star'],
 34:['star',skin,skin,skin,'#4240c3','#dcb8fa','#8346bd',white,48,68,'star'],
 37:['apricot','#fff7e3','#f7dbb9',white,'#231c36','#ff842a',gold,'#ff842a',48,72,'cape']
 }
 a[25]=a[5];a[38]=a[37];for(let i=27;i<=31;i++)a[i]=a[26]
 // 横摆、回折角、高度。手持和腾跃的袖重由手腕切线决定。
 const swing={
  rest:[0,0,0],walkA:[6,-12,2],walkB:[2,-6,2],walkC:[-5,13,2],walkD:[-2,4,1],
  coil:[8,-17,10],gasp:[-4,13,5],stagger:[-8,18,4],guard:[-3,10,3],hitA:[-12,31,6],hitB:[-6,16,4],fly:[11,-35,9],
  flat:[7,-30,5],latch:[5,-25,6],loft:[-9,28,8],wind:[-7,17,5],fistA:[6,-25,4],fistB:[11,-37,6],
  drawFlare:[-4,11,4],flare:[2,6,3],flareUp:[6,-13,3],throwA:[-9,19,4],throwB:[9,-23,4],
  enterA:[8,-25,6],enterB:[8,-20,7],enterC:[5,-13,4],enterD:[11,-26,8],enterE:[8,-21,6],enterF:[7,-17,5],
  park0:[6,-14,3],park1:[8,-20,6],park2:[4,-14,3],park3:[-3,7,1],park4:[-6,18,3],park5:[-3,14,6],park6:[2,-6,3],park7:[4,-13,1],
  parkHop:[6,-10,4],parkWave:[3,-7,1],parkMad:[0,1,3],parkBrake:[-9,30,5],
  curbWatch06:[-2,7,2],curbFold06:[-9,25,8],curbPush06:[8,-18,5],curbLift06:[12,-36,6],curbStar06:[-6,23,8],curbCurl06:[-13,39,10]
 }
 const street={r:0,d:2,c:7,p:11,l:5,g:9,w:2,h:-1,m:-5,b:-7,a:-8,e:-11,o:-3,u:-2,t:2,v:5,j:6,k:-2,x:10,y:4,z:1,n:-3}
 const motion=(pose,face)=>{
   if(pose==='held')return face>0?(face%2?[5,-17,4]:[-4,13,1]):[2,-4,-2]
   if(swing[pose])return swing[pose]
   if(pose.startsWith('street')){const n=pose.slice(6);if(!isNaN(+n))return swing['park'+(+n%8)];const d=street[n]||0;return [d,-2.7*d,Math.max(0,Math.abs(d)-2)]}
   const m=/^a05_\d+_(\w+)_(wind|live|recover|break|guard)_([0-3])/.exec(pose)
   if(!m)return [0,0,0]
   const [,kind,phase,k]=m
   const d=({wind:[0,-4,-8,3],live:[8,14,11,7],recover:[1,-6,-4,0],guard:[-4,-8,-3,1],break:[-7,-11,-4,4]})[phase][k]*(kind==='call'?-1:1)
   return [d,-2.7*d,Math.abs(d)*.43+(['leg','dive'].includes(kind)?5:1)]
 }


 function stitch(id,pose,face){
  const skin=id===22?'#a8735f':'#ffdbb9',tea=id===22?'#754435':'#f0af8b',white=id===22?'#292237':id===23?'#fffcf6':'#fffdf6',silver=id===22?'#1d192e':'#dedbf4',lilac=id===22?'#edba71':id===23?'#3459bd':'#afa5dd',panel03=id===23?'#3459bd':white
  const [style,sleeveColor,sleeveShade,hose,c,b,trim,jewel,hw,length,shape]=a[id]
  const rose=(...args)=>{const raw=roseSource03(...args);return id===22?raw.replaceAll('#fffdf6','#edba71').replaceAll('#9389c3','#965c46'):id===23?raw.replaceAll('#9389c3','#3459bd'):raw}
  const [dx,tilt,raise]=motion(pose,face),dragon=style==='dragon',maid=style==='maid',cat=style==='star',apricot=style==='apricot'
  const low=pose==='flat'||pose==='latch',kneel=['coil','streetp','streetc','curbFold06'].includes(pose)
  const [px,py,angle]=poses12[pose]?.[0]||[0,-99,0]
  const prone=low||Math.abs(angle)>50,reach=pose==='held'||pose==='gasp',move=Math.abs(dx)>5
  // 低位把裙摆叠进膝盖弧线，贴地时缩回承重侧，保留身体、花扣和脚的原始尺寸。
  const squat=prone?1:clamp02((-py-10)/(length+Math.abs(Math.sin(angle*pi))*hw*.79+5),.62,1)
  const hinge=prone?26:29,arc=prone?.59:reach?.88:kneel?.89:1
  const drift=pose==='flat'?6:pose==='latch'?4:dx
  const bottomBias=pose.startsWith('a05_26_punch_wind_1')?6:/^a05_(7|10|15|22)_\w+_recover_0/.test(pose)?9:0
  const h=(length-raise-hinge)*squat-bottomBias+(dragon&&!prone&&Math.abs(angle)<11&&!/^street[cdp]$/.test(pose)?Math.min(9,Math.max(0,-py-81)):0)
  const lift=prone?3:cat?5:dragon?8:maid?7:6
  const hem=(u,off=0)=>{
   const w=hw*(arc+(move&&!prone?.04:0)),x0=w*u+drift*(.55+.45*u*u),x=low?Math.max(-12+x0*.06,x0):x0
   let y=hinge+h+(off-lift*u*u-Math.max(0,dx*u)*.52)*squat
   return [r(x),r(y)]
  }
  const pt=(...a)=>hem(...a).join(' '),ed=(u,v,off=0)=>' Q'+pt((u+v)/2,off+lift*(v-u)**2*.25)+' '+pt(v,off)
  const line=(u,v,off,col,w=2)=>L('M'+pt(u,off)+ed(u,v,off),col,w)
  const pleat=(u,v,col)=>F(`M${r(u*17)} 31L${pt(u,-2.5)}L${pt(v,-3)}Z`,col)
  const skirt=(col,w=1,y=0)=>P(`M-19 23Q-27 39 ${pt(-w,y)}${ed(-w,w,y)}Q25 36 19 24Z`,col,3.1)
  const jacket=(col)=>P('M-20 -5Q-29 -1 -25 13L-19 31Q-7 36 20 31L24 15Q30 -2 17 -5Z',col,2.9)
  const sash=(col,y=25,w=8)=>P(`M-22 ${y}Q-3 ${y+3} 21 ${y-1}L22 ${y+w}Q-1 ${y+w+4} -23 ${y+w-1}Z`,col,2.35)
  const wrap=(col,under=white)=>P('M-22 0Q-8 -6 9 -5L23 2L-2 27Z',under,2.3)+P('M-23 0L-10 1L-1 15L10 -2L23 2L7 20L-2 17L-11 20Z',col,1.95)
  const flounce=(n=7,drop=9,col=white)=>{
   let d='M'+pt(-1,-6)
   for(let i=0;i<n;i++){const j=-1+2*i/n;d+=' Q'+pt(j+1/n,drop)+' '+pt(j+2/n,i===n-1?-6:1)}
   return P(d+'L'+pt(.88,-9)+ed(.88,-.9,-9)+'Z',col,2.9)
  }
  const pin=(x,y,svg,scale=1)=>t(x,y,tilt*.44,svg,scale)
  const mark=(u,y,svg,z=1)=>t(...hem(u,y),-16*u+tilt*.33,svg,z*Math.min(squat,1))
  const l=pt(-1),m=pt(0),rt=pt(1)
  let body='',collar=''
  if(dragon&&low){
   body=P('M-15 -2Q-23 9 -15 26L-11 64Q3 69 28 59Q23 48 22 28L20 2Z',panel03,2.95)+F('M-10 33L-9 62L20 61Q4 59 -10 33Z',silver)
    +P('M-16 27Q-2 34 22 29L25 51Q16 65 4 62Q-4 58 -16 27Z',panel03,2.6)+L('M-11 35Q6 40 21 37',lilac,2)
    +P('M-15 22Q2 26 21 22V29Q10 33 -16 30Z',panel03,2.5)
    +rose(19,27,.94)+rose(12,53,.61)
   collar=rose(-10,26,.79)
  }else if(dragon){
   const lace=id===22?'#edba71':id===23?'#74d4fb':'#8e86bb',frost=id===22?'#1d192e':id===23?'#243b82':'#d9d3f1'
   const under=P(`M-18 24Q-27 36 ${pt(-.97,-7)}L${pt(-.71,-9)}Q-17 32 ${pt(.84,-4)}L${pt(.61,-24)}L17 19Z`,frost)+P(`M-22 25Q-29 35 ${pt(-1,-1)}L${pt(-.56,1)}Q-17 44 -11 23Z`,panel03)+L(`M${pt(-.91,-5)}L${pt(-.59,-6)}`,lilac,2.2)
   const apron=P(`M-21 27Q-8 ${r(hinge+h*.82)} ${pt(.28,-1)} Q${pt(.52,5)} ${pt(.61,-1)} Q${pt(.8,0)} ${pt(1,-4)} Q31 39 20 22Z`,panel03,3.1)
     +F(`M-12 32L${pt(.25,-5)}L${pt(.12,-16)}Z M8 31L${pt(.47,-15)}L${pt(.22,-20)}Z`,frost)+
      L(`M-18 32Q0 40 22 38M7 32L9 38`,lace,1.7)+
      L(`M${pt(.48,-5)}Q${pt(.67,-4)} ${pt(.88,-9)}`,frost,2)
   body=under+apron+(id===22?line(.18,.92,-5,'#edba71',1.95)+L('M-23 30Q-28 37 '+pt(-.87,-6),'#edba71',1.7):'')+mark(.31,-6,rose(0,0,.59))+mark(.07,-12,rose(0,0,.38))
     +jacket(white)+F('M-23 8L-11 21L-20 16M23 2L18 24L7 26L20 17Z',frost)
     +P('M-18 -6H19L20 1Q8 4 -15 1Z',white,2.4)
     +L('M15 -2Q-17 9 -20 25',ink,2.2)
     +P('M3 2L6 5L2 9L-2 6ZM-9 9L-6 12L-10 16L-13 13Z',frost,1.75)
     +sash(id===23?'#202747':white,23,7)+F('M-20 26Q-4 31 19 26L19 29Q-4 33 -20 29Z',lilac)
   collar=rose(-21,28,.89)+pin(23,32,P('M-1 -3L4 1L1 7L6 16H-2L0 7L-5 1Z',white,1.85))+rose(20,27,.98)
  }else if(apricot){
   const milk='#fff6df',beige='#f8d8ae'
   body=skirt(c)+P(`M-9 24Q-11 40 ${pt(-.67,-1)}${ed(-.67,.67,-1)}Q9 38 8 24Z`,milk,2.45)
    +pleat(-.45,-.29,beige)+pleat(.24,.08,beige)+line(-.57,.57,-5,gold,1.75)
    +L(`M-16 31Q-27 41 ${pt(-.87,-4)}M15 30Q29 40 ${pt(.88,-4)}`,gold,1.7)
    +P(`M10 29L21 27Q21 37 ${pt(.62,-10)}L${pt(.28,-6)}Z`,b,2)+line(.34,.54,-11,gold)
    +jacket(milk)+P('M-15 1H14L11 20L15 28L-14 27L-11 16Z',c,2)+sash(c,22,9)
    +L('M-12 25Q-10 30 14 25',gold,1.8)+E(13,25,2.5,gold)
   collar=wrap(c)+pin(-2,13,sun(0,0,1.02))
  }else if(maid){
   const apron=P(`M-18 32Q-21 43 ${pt(-.58,-4)}Q${pt(-.3,-1)} ${pt(.13,-5)}Q${pt(.41,-5)} ${pt(.65,-10)}Q24 43 17 32Z`,white,2.65)
   body=flounce(8,11)+skirt(c,1.01,-4)+F(`M-17 34L${pt(-.86,-9)}L${pt(-.52,-8)}ZM19 35L${pt(.76,-10)}L${pt(.61,-8)}Z`,'#172150')
    +apron+mark(-.02,-15,F('M-13 4Q-14 -6 -6 -4Q-4 -4 1 0Q7 0 7 -5L4 -8L9 -7L13 -10L11 -3Q9 6 1 6Q-5 6 -10 4L-13 6Z',b)+E(-7,0,1.4,white)+F('M-1 -6L-5 -10L-2 -9L-1 -12L1 -9L3 -10L2 -6Z',b),.81)
    +jacket(c)+P('M-17 -1L-9 -4L-2 6L8 -4H17L15 26Q-2 30 -16 25Z',white,2.7)
    +sash(white,24,8)+F('M-18 29Q-3 31 18 28L19 31Q0 34 -18 31Z',silver)
   collar=bow(-1,9,tilt*.5,.82,c,'#85daff')+pin(21,29,P('M1 0L11 -4L20 3L11 7L9 5L13 17L4 15L2 5L-3 7Z'),.92)
  }else if(id===24){
   body=skirt(white)+pleat(-.53,-.36,'#d8e3cb')+pleat(.55,.35,'#d8e3cb')
    +P('M-8 19L'+pt(-.46,-2)+ed(-.46,.39,-2)+'L4 20Z','#8ad25f',2.8)
    +line(-.91,.95,-6,gold,2.1)+jacket(white)
    +P('M-15 4L-11 1L17 23L10 26Z','#784632',2.1)+P('M10 2L14 7L-10 27L-16 22Z',white,2.4)
    +sash('#81cc5a',24,9)+bow(-1,32,tilt*.5,.93,'#4a9439','#86d868')
   collar=P('M-13 0Q-29 1 -41 26L-21 25L-14 22L-4 4L14 24L36 26Q27 1 11 -2Z',gold,2.85)
    +L('M-37 23Q-22 24 -19 21M18 22L32 23','#87533b',3.1)+E(-4,5,3.4,'#459848',ink,1.85)
  }else if(id===20){
   body=P('M-18 18L23 19L27 41L5 47L1 41L-4 45L-26 42Z',c,2.85)
    +jacket(c)+P('M-22 9Q-3 11 23 9L23 18Q-3 20 -22 18Z',trim,2.4)
    +L('M-3 0L-1 29',ink,3.1)+sash('#1d1935',26,6)+P('M-7 26L4 25L7 31L-6 32Z','#9690af',1.8,gold)
    +P('M14 24L25 21L31 41L17 44Z',b,2.6)+L('M18 30L25 28',trim,2.7)
   collar=P('M-14 -3L0 5L10 -5L3 5L-2 9L-16 2Z','#231732',2.3)+E(-1,7,3,'#d83e45',ink,1.8)
  }else if(id===19){
   body=P('M-21 25Q-39 40 -26 52Q-16 58 -3 51L0 47Q8 57 25 53Q36 45 22 25Z',c,3.05)
    +F('M-17 32Q-20 46 -13 49Q-18 49 -23 45ZM5 30Q5 46 16 49Q2 49 2 43Z','#221d30')
    +jacket(white)+P('M-21 25Q-7 29 21 23L22 32Q4 36 -23 32Z',c,2.2)
    +L('M-11 5L20 38',ink,8)+L('M-11 5L20 38','#b46a34',4.9)
    +pin(19,35,P('M-12 -9H10L13 6L10 11H-10Z','#80462b',2.55)+P('M-11 -7H10L12 2L1 4L-11 2Z','#a96739',1.65)+E(0,3,2.6,gold,ink,1.3))
   collar=P('M-18 -5Q-4 -3 -3 3Q6 -7 20 -4L25 3Q14 1 7 6L32 20L13 18L-2 12L-24 17L-16 11L-33 17L-21 3Z',white,2.55)
    +L('M-24 15L-11 7M13 10L24 16',gold,2.2)+E(-3,7,3.7,gold,ink,2.15)
  }else if(id===18){
   const sea='#1e4043',shadow='#183135',robe='#194449'
   body=skirt(sea)+pleat(-.47,-.25,shadow)+pleat(.27,.6,shadow)
    +L('M-12 26L'+pt(-.66,-1)+'M9 26L'+pt(.62,-1)+'M-3 26L'+pt(-.12,1)+'M3 26L'+pt(.11,1),ink,2.1)
    +jacket(white)+L('M-7 2L8 12M-14 15L9 -3',ink,2.2)+sash('#da3c3f',23,11)
   collar=P('M-8 -4Q-26 2 -49 39L-35 32L-20 28L-10 12L-3 -2ZM18 -5Q32 7 51 39L32 29L26 28L14 3Z',robe,2.7)
    +L('M-35 30Q-19 26 -14 9M21 10Q23 23 41 31',gold,2.45)
  }else if(id===17){
   const snow='#e4f6e8'
   body=flounce(8,8,white)+skirt(c,1,-4)+pleat(-.55,-.37,'#172735')+pleat(.31,.53,'#172735')
    +jacket(snow)+P('M-17 2L-22 28L-7 34L-1 28L9 34L21 24L10 2Z',b,2.45)
    +P('M-17 0Q-27 5 -42 16L-24 23L-16 19L-3 3L12 17L21 21L42 16Q28 7 15 0Z',white,2.6)
    +L('M-34 16L-22 18L-16 14M12 13L22 16L34 14',b,1.9)
    +E(-3,16,3.8,gold,ink,2.15)+E(-3,25,3.6,gold,ink,2.1)
   collar=bow(-3,6,tilt*.27,.79,c,snow)
  }else if(id===16){
   const inkblue='#2b4087'
   body=P('M-24 26H24L31 50L4 52L0 47L-4 54L-31 51Z',white,2.95)
    +L('M21 38L24 47M16 37L18 46',c,2.5)
    +jacket(c)+F('M-19 11L-6 1L-10 28H-21ZM7 4L21 16L22 28H14Z',inkblue)
    +L('M-5 9V26M3 12L6 25',white,2.4)+sash('#1c1732',28,9)
    +E(-3,33,6.9,white,ink,2.2)+E(-17,33,3,white)+E(11,33,3,white)
   collar=P('M-19 -6Q-12 -8 -4 5Q12 -10 24 -5L31 2Q15 -2 -3 10Q-18 2 -29 5Z',white,2.65)
    +E(-3,10,6.5,'#f58492',ink,2.3)
  }else if(id===15){
   const satin='#493753',shadow='#2d223b',red='#a42747'
   body=skirt(shadow)+P('M-14 23L'+pt(-.81,-3)+ed(-.81,-.53,-2)+'L-7 25ZM6 21L'+pt(.4,-3)+ed(.4,.84,-2)+'L16 24Z',red,2.25)
    +L('M-18 25L'+pt(-.83,-6)+'M11 24L'+pt(.74,-6),satin,5.7)+P('M-6 23L'+pt(-.39,-1)+ed(-.39,.39,-1)+'L5 24Z',satin,2.3)
    +jacket(satin)+P('M-17 -1Q-38 8 -42 22L-18 18L-3 4L16 17L42 21Q32 6 17 -3Z',shadow,2.4)
    +P('M-14 -4L-10 8L-4 2L5 10L12 -5Z',white,2.15)+sash('#211b34',28,5)
    +P('M-11 14H-6V19H-11ZM4 14H9V19H4ZM-11 22H-6V27H-11ZM4 22H9V27H4Z','#c6bed2',1.45)
   collar=pin(-4,8,E(0,0,3.8,red,ink))
  }else if(id===13){
   const steel='#bdbed7'
   body=skirt(white)+pleat(-.52,-.25,silver)+pleat(.45,.31,silver)
    +P('M-19 20L'+pt(-1.08,1)+ed(-1.08,-.52,1)+'L-1 26L'+pt(.54,1)+ed(.54,1.03,1)+'L18 22Z',c,2.9)
    +P('M10 29L'+pt(.66,-2)+ed(.66,.93,-4)+'L18 25Z','#6d6d87',1.85)
    +L('M10 31L'+pt(.64,-6),'#b6c3d4',2.1)+jacket(c)+P('M-11 -2L-3 17L8 -1Z',white,1.95)+sash(steel,22,7)
   collar=pin(-1,26,P('M-6 -4L3 -5L6 3L-5 4Z',white,1.7))
  }else if(id===14){
   const lilac='#bd81e4'
   body=flounce(7,8,white)+skirt(lilac,1,-5)+pleat(-.5,-.31,c)+pleat(.24,.30,c)
    +P('M-12 12L'+pt(-1.15,8)+'L'+pt(-.94,4)+'L'+pt(-.81,13)+'L'+pt(-.43,3)+'L-3 24L'+pt(.54,4)+'L'+pt(.78,14)+'L'+pt(.91,3)+'L'+pt(1.16,8)+'L12 6Z',white,2.6)
    +P('M-9 0Q-25 2 -40 22Q-22 29 -4 17Q19 36 38 20Q27 9 13 0Z',white,2.95)
    +F('M-24 6Q-17 16 -27 18Q-31 14 -24 6ZM19 6Q27 16 21 18Q13 16 19 6ZM-19 29Q-16 45 -24 45Q-28 39 -19 29ZM18 29Q31 45 21 44Q15 41 18 29Z',lilac)
   collar=bow(-3,9,tilt*.25,.91,c,lilac)
  }else if(id===5||id===25){
   const check=P('M-10 -5H9V7H-10Z',ink,2.3)+F('M-9 -5H-3V1H-9ZM-3 1H3V7H-3ZM3 -5H9V1H3Z',white)
   body=skirt(white)+pleat(-.57,-.41,'#eee2d5')+pleat(.61,.43,'#eee2d5')
    +jacket(c)+P('M-17 8L-30 40L-3 34L22 42L16 9L-2 18Z',c,2.5)
    +P('M-10 -2L-3 10L8 0Z',white,2.1)+L('M-13 20Q-4 21 13 20M-14 24Q0 25 14 24',gold,2.25)
   collar=gem(6,10,.43,gold)+pin(16,36,check,.87)
  }else if(id===12){
   body=flounce(7,7,white)+skirt(b,1,-4)
    +P('M-23 26Q-40 38 -30 45Q-18 55 -5 46L-2 42Q6 53 23 48Q31 45 25 29Z',b,2.75)
    +jacket(c)+P('M-12 2L-17 31H17L10 0Z',white,2.45)+sash('#231e36',27,5)
   collar=pin(-3,9,P('M-2 -9L9 0L0 10L-10 0Z','#e14536',2.5,gold))
  }else if(id===8){
   const silk='#b9d3fb',lace='#98aed5',shadow='#e3e3fa',dark='#232238'
   body=flounce(8,9,white)+skirt(white,1,-6)+line(-.96,.93,-12,'#6c7298',2.1)+pleat(-.64,-.49,shadow)+pleat(.62,.41,shadow)
    +P('M-15 24L'+pt(-.65,-22)+'Q'+pt(.02,-13)+' '+pt(.62,-22)+'L15 23Z',silk,2.65)
    +P('M-12 31Q0 30 10 32L9 40Q0 47 -12 39Z',silk,1.65,'#6c7298')
    +jacket(white)+sash(silk,21,7)+L('M-11 4V20M13 1V19',lace,2)
   collar=bow(-2,7,tilt*.43,.88,dark,dark)
  }else if(id===2){
   const plum='#362944',pink='#e83f86'
   body=skirt(plum)+P('M-5 24L'+pt(-.46,-2)+ed(-.46,.46,-2)+'L6 24Z',white,2.65)
     +line(-.96,-.47,-5,pink,3.1)+line(.45,.96,-5,pink,3.1)
     +L('M-9 29L'+pt(-.50,-4)+'M8 29L'+pt(.49,-4),'#933475',2.5)
     +jacket('#211a30')+P('M-9 -2L-2 13L9 0Z',white,2.05)+sash(plum,18,10)
   collar=P('M-20 -2Q-34 3 -37 11L-29 9L-32 13Q-19 13 -15 1ZM19 -2Q34 3 37 11L29 9L32 13Q19 13 15 1Z',white,2.35)
     +pin(-2,22,L('M-8 -4H8M0 -6V4M-6 4H6',gold,2.5)+F('M-8 -3L-12 2L-6 1ZM7 -3L3 1L12 2Z',gold))
  }else if(id===32){
   const dark='#1c1f43',tint='#c48aee',line1='#8177e7'
   body=skirt(c)+pleat(-.53,-.22,dark)+pleat(.22,.53,dark)+line(-.93,.93,-5,line1,2.3)
    +P('M-15 22H15L10 44L1 40L-7 47L-16 40Z',dark,2.45)
    +jacket(c)+P('M-17 0L-1 28L17 0L8 -2L-2 6L-8 -2Z',dark,2.2)+sash(dark,25,7)
    +P('M-1 22L4 32L1 43L-4 37L-6 30Z','#5859c5',2.1)+L('M-13 32L-16 38M11 32L10 37',gold,2.6)
   collar=gem(-2,11,.91,white)+gem(-5,9,.39,tint)
  }else if(id===33){
   const dark='#1e1a2f',graphite='#362d43',glint='#e1dfed',silver='#9994b0'
   body=flounce(7,8,'#ffdebc')+skirt(graphite,1,-4)+pleat(-.77,-.4,dark)+pleat(.15,.52,dark)
    +P('M-17 24L'+pt(-.94,-14)+'Q-21 44 -1 36Q17 49 '+pt(.91,-3)+'L'+pt(.64,-15)+'L18 24Z',dark,2.7)
    +mark(.32,-14,gem(0,0,.7,silver))+mark(-.59,-15,gem(0,0,.38,silver))
    +jacket(dark)+P('M-14 0L-2 17L11 2L1 -1Z',skin,2.05)+sash(dark,22,8)
    +P('M-7 24L-4 20H4L7 24L3 29H-3Z',graphite,2.15,silver)
   collar=gem(-2,7,.77,glint)
  }else if(id===34){
   const edge='#dcb8fa',sky='#82c1ff',plum='#8346bd'
   body=flounce(7,10,edge)+skirt(edge,1,-7)
    +P('M-13 21L'+pt(-.91,-15)+'Q'+pt(-.42,-7)+' '+pt(-.34,-13)+'Q'+pt(.04,-7)+' '+pt(.31,-13)+'Q'+pt(.68,-7)+' '+pt(.93,-16)+'L17 22Z',white,2.8)
    +line(-.77,.39,-17,sky,2.2)+line(.31,.87,-17,'#f78fc2',2.2)
    +jacket(white)+P('M-18 -3L-14 4L-2 12L12 4L14 -3Z',skin,2.2)
    +L('M-14 7L-9 13M10 7L7 13','#c0ceed',2.3)
   collar=sash(plum,15,5)+bow(-2,18,tilt*.26,.95,plum,plum)
  }else if(cat){
   const pale='#a390ed',panel='#34255a'
   body=flounce(7,8)+skirt(c,1,-4)+line(-.9,.9,-9,trim,1.95)
    +P(`M-19 24L${pt(-1,-10)}L${pt(-.54,-14)}L${pt(-.38,-8)}L-3 30L${pt(.36,-8)}L${pt(.57,-14)}L${pt(1,-10)}L19 24Z`,b,2.55)
    +F(`M3 32L${pt(.35,-13)}L${pt(.6,-21)}ZM-7 33L${pt(-.35,-14)}L${pt(-.07,-21)}Z`,c)
    +jacket(b)+P('M-21 0L-10 22L0 28L18 -2Z',white,2)
    +sash(c,24,8)+L('M-16 29Q-2 32 17 29',pale,1.9)
    +pin(-2,29,P('M-20 -5L-5 -2L10 -6L22 -2L11 2L7 9L-3 5L-14 9L-13 4L-20 4Z',panel,2.2)+gem(0,0,.89,jewel))
   collar=P('M-24 -2H-15L-4 11L10 -4L24 0L18 6L9 5L3 15L-4 11L-14 16L-19 5Z',c,2)+pin(-4,10,gem(0,0,.81,gold))
   if(id===32)collar+=pin(20,28,P('M0 -2L8 -8L15 -2L7 3L14 14L7 14L2 8L1 12L-3 14Z','#ac73ec',2))
   if(id===33)collar+=P('M8 29L14 26L19 31L17 37L11 39L7 34Z',gold,1.7)+E(13,33,3.4,b)
   if(id===34)collar+=bow(18,28,-15,.75,c,white)
  }else if(style==='moon'){
   // 月扣短披肩。裙子的深浅片和白褶用同一组下摆锚点。
   body=flounce(7,8,'#d9d9f0')+P(`M-18 25L${pt(-1,-10)}Q${pt(-.9,-4)} ${pt(-.69,-7)}Q${pt(-.52,2)} ${pt(-.24,-4)}Q${pt(0,-1)} ${pt(.23,-4)}Q${pt(.46,1)} ${pt(.64,-7)}Q${pt(.82,-4)} ${pt(1,-9)}Q27 37 18 23Z`,white,3.0)
   for(const k of [-.69,-.24,.23,.64]){
    const off=Math.abs(k)>.5?-7:-4,u=r(k*16)
    body+=F(`M${u} 31L${pt(k-.12,off-.8)}L${pt(k,off)}Z`,silver)+L(`M${u} 32L${pt(k,off)}`,'#373560',1.6)
   }
   body+=P(`M-24 19L${pt(-1.04,-3)}L${pt(-.76,-12)}L-9 29L9 30L${pt(.78,-13)}L${pt(1.05,-7)}L20 21Z`,c,2.3)+jacket(white)+sash(c,19,11)+L('M-10 23L11 28M10 22L-9 27',b,1.7)+pin(16,30,P('M-6 0H5V16L-1 20L-6 15Z',c,1.7)+L('M-2 5V14M3 6L-1 9L3 13',white,1.6))
   collar=P('M-18 -4L-5 4L10 -5L20 -2L-2 15Z',white,2.4)+
    P('M-6 13Q-16 16 -13 19L-7 20L-3 17L3 21L8 18Q10 17 2 12Z',white,2.1)
    +pin(-2,11,P('M-4 -4Q-17 -15 -30 4L-23 13Q-11 12 -2 5Q10 15 28 11L32 1Q13 -11 6 -5Z',c,2.6)+L('M-27 5Q-16 10 -7 4M6 5Q17 11 28 6',gold,2.5)+gem(-17,1,.34,gold)+gem(19,0,.35,gold)
      +P('M4 -9Q-5 2 8 1Q5 9 -4 7Q-12 4 -9 -4Q-5 -12 4 -9Z',gold,2.1))
  }else if(style==='fox'){
   body=flounce(7,6,deep)+skirt(c,1,-3)+line(-.9,.9,-8,'#57546a',1.85)
    +P(`M-17 25Q-26 41 ${pt(-.83,-8)}${ed(-.83,-.03,-5)}L-4 26L${pt(.62,-10)}L${pt(.91,-16)}Q28 38 15 21Z`,white,2.45)
    +pleat(-.38,-.28,silver)+L(`M-6 30L${pt(-.07,-8)}M8 31L${pt(.67,-15)}`,'#8d8ba1',1.6)
    +mark(-.46,-12,P('M-1 -5L4 -1L1 4L-4 -1Z',white,1.5))
    +jacket(white)+P('M-20 0L-5 12L16 -4L12 19L-1 25L-9 17Z',c,2.5)
    +sash(c,21,10)+L('M-18 25Q0 30 18 25',b,1.8)+E(13,27,3,gold,ink,2.2)
   collar=bow(-1,9,tilt*.52,.86,c,'#7899b7')+pin(14,28,P('M-3 0L3 0L6 19L0 15L-4 19Z',deep,1.9)+E(0,2,2.1,white,ink,1.35))
  }else if(style==='bao'||style==='seed'){
   const violet='#7366df',teal='#79dcee'
   body=skirt(violet,1,-2)+P(`M-16 22L${pt(-.95,-6)}${ed(-.95,.9,-4)}Q29 30 14 22Z`,white,2.5)
    +pleat(-.61,-.48,'#cedcf8')+pleat(.14,.23,'#d6e5fb')
    +P(`M6 25L${pt(.4,1)}L${pt(.88,-4)}L19 21Z`,white,2.2)+line(.48,.77,-5,teal,2)
    +jacket(white)+P('M-19 22L-17 15L21 29L17 34Z',teal,2.35)+P('M-24 27L18 10L22 20L-20 34Z',violet,2.6)
    +F('M-17 28L16 15L16 18L-17 31Z',white)
    +pin(15,29,P('M-4 -3L3 -4L7 14L-1 16Z',deep,1.85)+F('M-1 0H2V8H-1Z',teal))
   collar=P('M-9 -3L-3 6L4 -4H16L5 9L-3 11L-19 2Z',c,2.15)
    +pin(-3,11,E(0,0,5.8,white,ink,1.9)+E(0,0,3.3,jewel))
  }else if(style==='roadKid'){
   body=flounce(6,9,'#9b2343')+skirt('#761c38',1,-4)+P(`M-23 23Q-23 36 ${pt(-1.03,-5)}L${pt(-.6,-6)}L${pt(-.4,-17)}L${pt(-.31,-11)}L-6 32L${pt(.46,-10)}L${pt(.51,-15)}L${pt(.68,-6)}L${pt(1,-6)}Q23 36 16 20Z`,c,2.7)
    +L(`M-11 31L${pt(-.7,-10)}M0 30L${pt(.62,-10)}`,'#e7b052',1.9)
    +jacket(c)+P('M-20 7Q-18 18 -23 24L-3 36L19 26L14 6Z','#25192d',2.25)+P('M-6 22L0 16L6 22L0 30Z',gold,1.85)+E(0,22,2.1,'#8f203e')
   collar=bow(-2,9,tilt*.45,.89,b,gold)+pin(-1,9,L('M-6 -4L7 6M-5 6L6 -5',gold,3))
  }else if(style==='code'){
   body=skirt(c)+flounce(6,7,white)
     +P(`M-20 31Q-23 35 ${pt(-.84,-14)}Q${pt(-.52,-9)} ${pt(-.28,-13)}Q${pt(.12,-8)} ${pt(.42,-13)}L${pt(.82,-15)}L16 28Z`,silver,2.45)
     +P(`M-24 23Q-28 38 ${pt(-1.1,-1)}L${pt(-.62,2)}Q-12 42 -11 25ZM12 25L${pt(.5,-9)}L${pt(.63,2)}Q${pt(.88,4)} ${pt(1.09,-3)}L20 22Z`,c,2.8)
     +F(`M-19 34L${pt(-.88,-4)}L${pt(-.66,-5)}ZM13 33L${pt(.63,-7)}L${pt(.87,-5)}Z`,b)
     +mark(.76,-11,P('M-6 0L0 -6L6 0L0 6Z',deep,1.5,silver))
     +jacket(c)+P('M-12 -1L11 -2L10 28L-11 28Z',silver,2.5)+E(-1,18,1.9,ink)+sash(deep,22,8)
     +P('M8 23L16 22L17 29L9 30Z',deep,1.75,gold)+P('M-5 24H2V30H-5Z',silver,1.75)
   collar=P('M-13 -1L-24 7L-15 11L-19 14L-9 19L-8 3L6 7L9 19L15 13L21 10L13 0Z',b,2.2)+bow(-2,7,tilt*.48,.85,white,white)
  }else if(style==='ghost'){
   const wisp=(u,v)=>`Q${pt(u,v)} `
   body=flounce(6,11,'#ad87ed')+P(`M-18 25L${pt(-1,-10)} ${wisp(-.84,-3)}${pt(-.64,-8)} ${wisp(-.47,1)}${pt(-.24,-6)} ${wisp(0,3)}${pt(.24,-6)} ${wisp(.47,1)}${pt(.64,-8)} ${wisp(.84,-3)}${pt(1,-10)}L18 25Z`,'#e2cfff',2.65)
    +P(`M-22 17Q-38 26 ${pt(-1.09,-7)}Q${pt(-.78,-5)} -8 30Q-4 42 12 39Q${pt(.68,-5)} ${pt(1.09,-10)}Q25 18 22 18Z`,c,2.7)
    +F(`M-10 19L${pt(-.61,-8)}L${pt(.61,-8)}L8 19Z`,'#e2cfff')
    +L(`M${pt(-.98,-11)}Q${pt(-.68,-10)} -14 26M12 28Q${pt(.61,-10)} ${pt(.94,-13)}`,white,2.1)
    +jacket('#e2cfff')
   collar=P('M-24 -2Q-5 -4 -3 6Q10 -6 20 -4L29 16Q26 26 17 23Q10 28 4 22L-3 10L-8 21Q-14 27 -20 24Q-26 24 -29 15Z','#4c3c88',2.5)
   +L('M-25 15Q-23 21 -18 19Q-13 22 -11 18M12 18Q14 21 18 19Q24 20 25 16',white,2.6)+bow(-3,10,tilt*.4,1.02,b,b)
  }else if(style==='anti'){
   body=skirt(white)+line(-.91,.91,-6,'#60d9d9',3)
   for(const k of [-.68,-.25,.19,.64])body+=pleat(k,k+.13,silver)+L(`M${r(16*k)} 24L${pt(k,-2)}`,navy,1.7)
   body+=jacket(c)+P('M-7 9H4L10 32H-14Z',white,1.8)
    +P('M-20 6Q-22 23 -25 31L-12 34L0 6L6 35L26 31L20 3Z',c,2.45)
    +E(-16,26,2.7,gold,ink,1.3)+E(13,26,2.7,gold,ink,1.3)
   collar=P('M-22 1L-16 -2L-3 5L16 -3L22 5L-3 14Z',white,2.8)+L('M-19 2L-3 10L16 1',c,2.1)
    +pin(-4,12,P('M0 0Q-13 0 -13 11Q-5 10 0 4Q1 10 8 15Q9 8 0 0Z',white,1.9)+E(0,0,5.2,'#ee4b58',ink,2.1)+E(-1.5,-1.6,1.3,white))
  }else if(style==='cursor'||style==='judge'){
   const judge=style==='judge'
   body=skirt(b)
    +pleat(-.4,-.25,c)+pleat(.35,.15,c)
    +P(`M-22 24Q-24 37 ${l}L${pt(-.68,-1)}L${pt(-.53,-7)}Q-11 39 -9 28ZM6 26Q14 45 ${pt(.46,-5)}L${pt(.83,-1)}L${pt(1.04,-7)}L18 20Z`,c,2.5)
    +line(-.91,-.71,-5,trim,1.8)+line(.68,.89,-7,trim,1.8)+jacket(c)
    +sash(deep,24,7)
   if(judge)collar=P('M-17 -1H14L9 11L0 8L-9 12Z',white,2)+pin(0,14,L('M-10 -1H10M0 -5V7M-6 7H6',gold,2.2)+F('M-8 0L-13 6H-4ZM8 0L4 6H13Z',trim))
   else collar=wrap(b)+pin(-1,12,P('M-7 -4L0 -8L8 -4L7 4L1 9L-7 4Z',trim,2)+F('M-6 -3L0 0L5 -3L1 6Z',deep))
  }else if(style==='snow'){
   const snow=style==='snow',dark=snow?navy:c
   body=skirt(dark)+P(`M-8 24Q-11 38 ${pt(-.65,-4)}${ed(-.65,.64,-4)}L9 29Z`,white,2.3)
    +pleat(-.42,-.28,silver)+pleat(.23,.41,silver)+line(-.94,-.78,-5,white,2)+line(.8,.93,-5,white,2)
    +jacket(snow?white:dark)+sash(dark,23,8)
   collar=wrap(dark)+(snow?bow(-2,13,tilt*.48,.94,dark,gold):pin(0,14,L('M-5 -6H5L-6 6H6',white,3)))
  }else if(['jade','long','cable','ember','buddy'].includes(style)){
   const dark=style==='cable'||style==='jade',cloth=dark?c:white
   body=skirt(cloth)+pleat(-.58,-.39,b)+pleat(.15,.36,b)+pleat(.7,.55,b)+line(-.95,.95,-5,trim,2.35)
    +jacket(c)+P('M-14 0L-2 11L11 0L17 24Q-3 29 -17 24Z',style==='cable'?b:white,2.1)
    +sash(c,23,8)+L('M-18 28Q-3 31 18 27',b,2.2)
   if(style==='long')collar=wrap(c)+bow(-3,13,tilt*.45,.93,b,gold)+pin(20,28,E(0,3,5,gold,ink,1.95)+L('M-4 4H4M0 5V7',ink,1.5))
   else if(style==='jade')collar=P('M-16 0L1 6L12 -1L21 2L-2 15L-13 22L-19 21L-12 13Z',b,2.1)+L('M-9 9L-4 7',gold,2.8)+E(-11,18,2.3,gold)
   else if(style==='ember')collar=wrap(c)+pin(-2,14,P('M-9 -4L4 -7L10 -2L6 4L-7 6Z',b,2)+L('M-5 0H4',white,2))
   else collar=P('M-20 -2L-8 2L-10 16H10L9 1L18 -2L14 21L-14 23Z',c,1.85)+L('M-6 19H6',trim,2)+pin(-1,11,E(0,0,5.3,trim,ink,1.65))+ (dark?L('M-9 25Q-8 36 15 35L17 42',b,2.3)+E(17,42,3,trim,ink,1.4):'')
  }else{
   body=skirt(white)+pleat(-.62,-.43,silver)+pleat(.43,.69,silver)+line(-.91,.91,-5,trim,2.25)
    +F(`M-16 26L${pt(-.81,-3)}L${pt(-.6,-4)}L-14 31ZM11 28L${pt(.49,-6)}L${pt(.7,-6)}L18 26Z`,c)
    +jacket(c)+P('M-20 5L-1 12L19 3L20 26H-18Z',white,2)+sash(c,23,7)
   collar=wrap(c)+L('M-16 1L-4 13L-8 13M8 8L17 1',b,1.95)
   collar+=F('M-20 25H-14V29H-20ZM-7 26H0V30H-7ZM7 26H14V30H7Z',white)+E(-1,13,4.5,trim,ink,1.65)
  }


  if(low&&!dragon){
   // 侧身压在地面时，取近侧肩线和侧缝。过长的外套前片向内折。
   const fold=pose==='flat'?8:4
   body=g('translate('+fold+' 0) scale(.81 1)',body)
   collar=g('translate('+fold+' 0) scale(.81 1)',collar)
  }
  // 脚尖用扁椭圆，后跟略高。落脚点在脚腕下方 8.5 px。
  const shoe=dragon?
    P('M-15 6Q-17 -2 -8 -5Q-3 -4 0 -9L10 -10L13 -4L13 5L9 6L7 3Q2 9 -15 6Z',white,2.65)
      +F('M-6 4Q-1 3 6 -4L6 1Q3 6 -6 4',silver)+rose(-9,-2,.56)
   :maid?P('M-17 5Q-18 -6 -10 -7Q-6 -15 11 -9L15 5Q2 8 -17 5Z',blue,3.05)+
      P('M-11 -6Q-6 -14 8 -8L10 -6L4 -4H-9Z',white,2.1)+E(-7,-6,3,white,ink,1.75)
   :apricot?P('M-16 5Q-17 -3 -8 -6L2 -12L12 -9L14 5Q-4 9 -16 5Z',c,3.05)+
      F('M-9 -5L0 1L6 -8L2 -10Z',white)+L('M-12 3Q-1 5 11 3',gold,1.9)
   :cat?P('M-17 6Q-17 -4 -10 -6Q-5 -12 9 -8L14 5Q2 8 -17 6Z',deep,3.05)+P('M-10 -6Q-6 -12 9 -8L11 -3L-10 -3Z',white,1.85)+E(-7,-5,2.5,white,ink,1.5)+L('M-13 3H10',c,1.9)
   :style==='ghost'||style==='moon'?P('M-15 5Q-17 -4 -12 -6Q-7 -11 -2 -9L10 -11L13 4Q2 10 -15 5Z',deep,2.9)+P('M-10 -5Q-7 -11 4 -7V-4H-10Z',white,1.8)+E(7,-6,3,c,ink,1.4)+E(7,-6,1.6,trim)
   :shape==='sport'?P('M-16 5Q-17 -5 -8 -5L-4 -10L2 -7L11 -10L13 5Q-2 9 -16 5Z',c===white?navy:c,2.85)+F('M-8 -4L0 -8L6 -6L-3 -1Z',jewel)+L('M-13 3Q-4 5 10 3',white,2.1)
   :P('M-16 5Q-18 -4 -9 -6L-1 -11L5 -9L11 -10Q15 -4 13 5Q-1 9 -16 5Z',c,2.85)+F('M-8 -5L-1 -9L6 -6L1 -4Z',b)+L('M-13 3Q-2 5 10 3',trim,2)
  // 顺肌肉方向收细，再沿胫骨线加脚环 / 靴口。
  const tipAngle=(q,p)=>Math.atan2(q[0]-p[0],p[1]-q[1])/pi
  function contour(at,rows){
    const points=rows.map(([u,ra,rb=ra])=>{
     const [x,y]=at(u),[xa,ya]=at(Math.max(0,u-.1)),[xb,yb]=at(Math.min(1,u+.1))
     const rx=yb-ya,ry=xa-xb,n=Math.hypot(rx,ry)||1
     return [r(x-rx/n*ra)+' '+r(y-ry/n*ra), r(x+rx/n*rb)+' '+r(y+ry/n*rb)]
    })
     const a=points.map(p=>p[0]),b=points.map(p=>p[1]).reverse()
    return 'M'+a[0]+'C'+a.slice(1).join(' ')+'L'+b[0]+'C'+b.slice(1).join(' ')+'Z'
  }
  function stockings({atT:at,base}){
   const p=at(1),q=at(.73),a=tipAngle(q,p)
   const uv=Math.hypot(p[0]-at(0)[0],p[1]-at(0)[1])
   const shoeTop=(s,z=1)=>t(...p,a,s,z)
   const leg=uv<18?base:P(contour(at,[[0,9],[.38,9.2],[.73,8.1],[1,7.45]]),hose,2.8)
   if(uv<15)return leg
   if(dragon)return leg+shoeTop(P('M-9 -11Q0 -9 9 -11V-6Q0 -3 -9 -6Z',white,2.2)+P('M-2 -7L1 -3L-2 1L-5 -3Z',lilac,1.6))
   if(style==='race')return leg+shoeTop(P('M-9 -22Q1 -25 9 -22L8 -4H-8Z',c,2.6)+L('M-7 -18L6 -19M-5 -12L1 -11',gold,2.4),uv<28?.8:1)
   if(id===33)return leg+shoeTop(L('M-8 -15L8 -15','#e1dfed',2.7))
   if(id===34)return leg+shoeTop(P('M-10 -13Q1 -10 10 -13V-5H-10Z',white,2.25))
   if(cat)return leg+shoeTop(P('M-9 -1L-11 -11L-8 -14L-10 -20Q1 -23 9 -20L11 -12L9 -10L11 0Z',white,2.75)+L('M-8 -17L7 -17',c,2.3)+F('M-7 -13Q3 -14 9 -10L0 -10L4 -7L-6 -9Z',silver),uv<28?.81:1)
   if(maid)return leg+shoeTop(P('M-9 -4L-10 -11Q-4 -13 -2 -10Q2 -13 5 -10Q9 -12 10 -10L8 -4Z',white,2.2))
   if(id===24)return leg+shoeTop(P('M-10 -19Q-2 -22 8 -19L10 -3H-11Z','#664031',2.45)+L('M-6 -15L1 -12L-5 -9',gold,2.65),uv<28?.76:1)
   if(id===20)return uv<23?leg:leg+P(contour(at,[[0,11],[.23,12],[.46,12],[.66,13]]),c,2.75)+t(...at(.6),a,P('M-12 -4L12 -4L12 3L-12 3Z',trim,2.35),uv<33?.8:1)+shoeTop(P('M-9 -13H10L9 -3L-11 -3Z',b,2.5)+L('M-6 -10L3 -6M3 -10L-6 -6',gold,2))
   if(id===19)return leg+shoeTop(P('M-8 -20H8L9 -2H-10Z',white,2.2)+P('M-9 -13L9 -12L10 -3H-9Z',c,2.5)+P('M-5 -11H2V-4H-5Z',gold,1.7),uv<28?.81:1)
   if(id===17)return leg+shoeTop(P('M-10 -17Q-4 -15 0 -17L11 -16L8 -3H-9Z',white,2.6),uv<26?.82:1)
   if(id===16)return leg+shoeTop(P('M-9 -20Q0 -24 8 -20L10 -4H-10Z',white,2.6)+L('M-7 -18Q-1 -20 7 -18',c,2.2),uv<28?.78:1)
   if(id===15)return leg+shoeTop(P('M-10 -18H9L10 -3H-10Z','#463852',2.6)+L('M-8 -13L8 -16',ink,2.6)+E(-4,-13,1.95,'#c6bed2'))
   if(id===13)return leg+shoeTop(P('M-9 -14H10V-4H-9Z',white,2.35))
   if(id===14)return leg+shoeTop(P('M-10 -17H9V-4H-9Z',c,2.45)+L('M-7 -16L7 -8M-5 -9L6 -16',white,2.3))
   if(style==='bao'||style==='seed')return leg+shoeTop(P('M-10 -21Q1 -24 10 -21L8 -5H-9Z',white,2.4)+L('M-7 -18H7M-5 -13H4',id===10?'#a658bc':jewel,2.3),uv<28?.79:1)
   if(shape==='sport')return leg+shoeTop(L('M-7 -13Q0 -11 7 -13M-7 -9Q0 -7 7 -9',c===white?navy:c,1.85))
   return leg+shoeTop(L('M-7 -10Q0 -8 7 -10',style==='moon'?silver:b,1.8))
  }
  function sleeveAt(at,base,side){
   if(dragon&&pose==='rest'){
    // 起身双拳护腰，肘弯收在身侧、流袖从腕后垂下。站姿时握拳、肩、脚与接战末张同相。
    const rear=side<0, [x,y]=at(1)
    const right=P('M-3 -3Q-19 -9 -13 -17Q-8 -25 -1 -18Q8 -13 12 1Z',skin)+
      P('M1 -15L15 -2L8 8L-4 -4Z',white,2.7)+
      P('M12 -6Q15 8 28 29Q14 32 11 44Q1 41 -6 8Z',white,2.9)+
      F('M0 1Q10 10 16 28Q10 25 12 35Q4 25 0 1Z',silver)+L('M11 39Q14 30 24 28',lilac,1.9)+
      P('M-4 -7Q7 -8 14 -4L16 4L7 12Q2 8 -5 9Q-10 0 -4 -7Z',white,2.65)+L('M8 -4Q4 3 9 9',lilac,2.4)
    return t(x,y,rear?-5:4,g('scale('+(rear?-1:1)+' 1)',right))
   }
   const p=at(1),u=at(0),el=at(.47),dx=p[0]-u[0],dy=p[1]-u[1],length=Math.hypot(dx,dy),small=length<33
   const pivot=(v,s,z=1)=>t(...at(v),tipAngle(at(Math.max(0,v-.28)),at(Math.min(1,v+.28))),s,z)
   const flare=dragon?16:cat||shape==='bell'||shape==='ghost'?14:apricot?12.5:11.5
   const lens=small?Math.max(.72,length/32):1
   const span=clamp02(1-12.6/Math.max(20,length),.58,.84)
   const drop=dragon?.26:id===9||id===10||id===33?.28:0
   const first=at(drop),end=at(span),vec=tipAngle(at(span-.2),p)
   const fw=flare*lens
   const sleeve=length<15?base:P(contour(at,[[drop,10.5*lens],[.39,13*lens],[.61,fw+1],[Math.min(1,span+.1),fw-1]]),sleeveColor,2.9)
   const hand=length<15?base:L(`M${r(end[0])} ${r(end[1])}L${r(p[0])} ${r(p[1])}`,ink,17)+L(`M${r(end[0])} ${r(end[1])}L${r(p[0])} ${r(p[1])}`,sleeveColor,12)
   let cap=E(...u,10.1,dragon?skin:sleeveColor,ink,2.85)
   if(dragon||id===9||id===10||id===33){
    const top=`M${r(u[0])} ${r(u[1])}L${r(first[0])} ${r(first[1])}`
    cap=L(top,ink,21.2)+L(top,skin,15.6)
   }
   // 肘部朝上向下均让袖袋垂向地面。腕口顺着前臂的外切线。
   let drape=''
   if(dragon&&length>=24&&!prone){
    const X=el[0],Y=el[1],Z=side*(Math.abs(dx)>length*.57?5:8),fall=(move?21:26)+Math.abs(dx)*.11
    const near=(x,y)=>r(X+x*Z)+' '+r(Y+y*fall)
    drape=P(`M${r(first[0])} ${r(first[1])}Q${near(1.8,.08)} ${near(2,.49)}Q${near(2,.8)} ${near(2.8,.95)}Q${near(1.4,1.27)} ${near(.3,1.07)}Q${near(-1,.93)} ${near(-1,.2)}L${r(end[0])} ${r(end[1])}Z`,white,2.85)
     +F(`M${near(.7,.29)}Q${near(.8,1)} ${near(2.3,.95)}Q${near(.1,1.41)} ${near(-.7,.51)}Q${near(-.2,.77)} ${near(.7,.29)}`,silver)
   }
   const sh=F(`M${-flare+1} -10Q-1 -5 ${flare-3} -13Q-1 -2 ${-flare+1} 0Z`,sleeveShade)
   const band=(col,trace)=>P(`M${-flare} -4Q0 -1 ${flare} -4L${flare-.6} 5Q0 9 ${-flare+.6} 5Z`,col,2.7)+L(`M${-flare+2} 1Q0 4 ${flare-2} 1`,trace,2)
   const cuff=id===24?band('#67412f','#873d2b'):
    id===20?band(trim,trim):
    id===19?band(white,'#deb588'):
    id===18?band(white,'#f7d2a6'):
    id===17?band(white,'#d0eee2'):
    id===16?P('M-12 -12Q1 -8 12 -13L11 2Q0 7 -11 3Z',trim,2.7)+band(side<0?'#f58492':gold,side<0?'#f58492':gold):
    id===15?band(trim,trim):
    id===14?band(white,b):
    style==='race'?band(ink,ink)+F('M-10 -2H-5V3H-10ZM-5 -6H0V-1H-5ZM0 -1H5V4H0ZM5 -5H10V0H5Z',white):
    id===8?band('#6c7298','#6c7298'):
    id===32?band('#c48aee','#c48aee'):
    id===33?band('#362d43','#9994b0'):
    id===9||id===10?band('#fffcf6',id===9?'#8d6ccf':'#4ad2ea'):
    maid?P('M-11 -5Q1 -2 11 -5L14 4Q10 10 6 6Q0 11 -4 6Q-11 10 -14 5Z',white,2.8)+L('M-8 1Q-1 3 8 1',silver,1.7):
     dragon?P('M-15 -9Q-8 -7 0 -8Q10 -8 15 -9L15 3Q7 7 0 6Q-10 7 -15 3Z',white,2.7)+L('M-11 -3Q0 0 11 -3',lilac,1.95)+F('M-14 3Q-3 -1 14 3Q2 7 -14 3Z',lilac):cat?band(white,c):apricot?band(c,gold):style==='code'?band(c,silver)+P('M-4 -3H4V4H-4Z',c,1.6,gold):band(style==='snow'?navy:c,trim)
   const upper=dragon||id===9||id===10?pivot(drop,P('M-11 2V-4Q0 -1 11 -4V2Q0 5 -11 2Z',white,2.3)+L('M-9 0Q-1 3 10 0',lilac,1.5),lens):
      apricot?t(u[0],u[1]-(pose==='flat'&&side<0?9:0),prone?angle:0,g('scale('+side+' 1)',P('M-8 -6Q7 -13 14 3L22 21Q12 26 -7 12Z',white,2.5)+L('M-2 12Q10 19 18 19',gold,1.5)+sun(8,9,.6)),small?.87:1):
       maid?pivot(.13,P('M-11 3Q-15 -4 -9 -6Q-8 -11 -3 -9Q6 -13 8 -6Q14 -4 10 5Q2 11 -11 3Z',blue,2.65),lens):''
   if(id===34)return base
   return drape+hand+cap+sleeve+t(...end,vec,(length>28?sh:'')+cuff,lens)+upper
  }
  const qAt=(sx,sy,ex,ey,x,y)=>u=>[(1-u)*(1-u)*sx+2*u*(1-u)*ex+u*u*x,(1-u)*(1-u)*sy+2*u*(1-u)*ey+u*u*y]
  const fist=P('M-11 -4Q-10 -12 -4 -11L6 -10Q12 -9 12 -4L12 5Q9 10 0 10L-6 9Q-13 8 -11 -4Z',skin,2.85)+F('M-10 -5Q-4 -6 0 -4L-10 -3ZM-10 0L-1 1L-10 2Z',ink)
  const palm=P('M-10 -4Q-7 -12 2 -10Q10 -9 10 -2Q13 8 2 10Q-3 12 -5 8Q-10 8 -10 2Q-13 -1 -10 -4Z',skin,2.85)+F('M-9 -4Q-6 -7 0 -3Q-6 -4 -7 -1Z',tea)
  const glove=dragon&&pose==='rest'?g('scale(.86)',fist):pose==='held'||low?P('M-9 -4Q-5 -11 2 -9Q11 -8 10 2Q9 11 4 9Q0 14 -4 10Q-9 12 -9 4Q-13 2 -9 -4Z',skin,2.75)+L('M-4 9L-4 6M3 9V6',tea,1.6):/^wind|^fist|_punch_|^parkMad/.test(pose)?fist:palm


  let tail=''
  if(dragon){
    const col=id===3?white:id===22?'#292237':'#6a7391',shade=id===3?silver:id===22?'#1d192e':'#3a425d'
    tail=P('M12 42Q65 65 74 24Q82 27 80 35L84 33L81 42L86 40L78 51L82 50Q66 70 15 59Z',col,3.05)+F('M28 59Q63 65 76 38Q73 62 43 64Z',shade)
     +L('M45 52L51 61L57 48L63 57L68 42L74 49M42 61L46 55L57 61M58 48L71 52',id===3?'#beb3ed':id===22?'#6e5362':shade,1.65)+(id===23?P('M66 43L74 24Q82 27 80 35L84 33L81 42L86 40L78 51L74 48Z','#74d4fb',2.35)+F('M71 40L75 30L76 43Z','#effcfe'):'')
   }else if(cat){
    tail=L('M19 39C65 71 83 34 68 12Q61 -3 74 -2',ink,14)+L('M19 39C65 71 83 34 68 12Q61 -3 74 -2',id===12?white:id===32?'#8177e7':c,8.3)+(id===12?L('M65 0Q68 -4 74 -2','#b32a43',8.35)+bow(71,18,12,.86,'#3c73b7','#7ba7e3'):'')+(id===34?L('M66 5Q64 -2 74 -2','#dcb8fa',8.1):'')
   }else if(id===8)tail=P('M8 39Q36 62 56 18Q63 23 68 21Q78 15 79 7Q93 21 87 35L91 34Q79 76 11 55Z','#e3e3fa',3.2)+F('M72 21Q76 19 79 14L84 23L82 31L78 28L71 33L70 27L62 28L58 20L64 24Z',white)
  else if(id===7)tail=P('M11 39Q76 42 83 -15L94 -6L100 -22Q112 3 107 26L112 24Q108 41 94 46L99 48Q67 74 17 53Z','#211f2c',3.1)+F('M76 12Q82 1 84 -9L95 0L99 -15Q110 5 104 30L108 28L100 37L96 23L91 28L87 16L80 22Z',white)+F('M48 43Q66 45 78 35Q66 49 54 48L55 51L35 46Z','#35334b')
   else if(id===24)tail=L('M9 39Q72 70 74 29',ink,15.9)+L('M9 39Q72 70 74 29','#704333',10.25)+L('M70 43Q74 37 74 29','#91d967',10.25)
  else if(id===20)tail=P('M9 39Q74 67 81 28Q92 30 88 47Q81 72 15 58Z','#523371',3.25)+L('M27 47L24 59M41 49L40 60M59 49L61 59M77 42L82 49',ink,2.2)
  else if(id===18)tail=L('M17 48Q69 68 79 39',ink,10)+L('M17 48Q69 68 79 39','#1e3941',5)+P('M77 44Q72 28 79 24Q90 18 100 26L94 26Q102 31 100 37Q91 31 82 44Z','#d8d9ec',2.85)+F('M77 32Q83 36 88 33L80 41Z',white)
  else if(id===16)tail=L('M19 37Q65 63 79 40Q90 17 72 15Q62 17 69 26',ink,12.5)+L('M19 37Q65 63 79 40Q90 17 72 15Q62 17 69 26','#5cdbe9',7.2)
  // 飘带从腰节分开。屈膝时折到腰后，水平扑出时两边一起向脚侧扬起。
  const ribbons=(ch)=>{
   const [X,Y]=putPoint12(ch,0,23),n=Math.min(41 , Math.max(13,-Y-8)),s=clamp02(dx,-7,7),x=58+s
   const ribbon=prone||n<17?
    P('M-4 -3Q28 -32 64 -12L42 -12L44 -7L6 3Z','#9276e7',2.6)+P('M10 -6Q36 -15 55 -4L46 2L47 5L-1 2Z','#87d6e8',2.5):
    P(`M-10 -2Q${-49+s} 1 ${-60+s} ${r(n)}Q${-44+s} ${r(n-13)} -7 9Z`,'#87d6e8',2.45)+
    P(`M7 -5Q48 -7 ${x} ${r(n)}L${x-14} ${r(n-11)}L${x-22} ${r(n-6)}L13 10Z`,'#9276e7',2.55)+
    F(`M15 3Q42 7 ${x-8} ${r(n-12)}L25 10Z`,'#a3c9f8')+E(40,r(n-16),2.5,white)
   return tr(X,Y,ribbon)
  }
  const wing=''
  if(tail)tail=t(15,37,prone?-angle-36:clamp02(tilt*.36-angle*.83-(move?7:0),-58,15),tr(-15,-37,tail),prone?.74:1)
  function ankles(k,f,n){
   const plant=v=>v[1]>-11&&k!=='held'?[v[0],r(-8.45-.22*Math.max(0,Math.abs(v[2])-1)),...v.slice(2)]:v
   if(k==='rest'&&dragon)return [[-28,-8.8,1,-23,-30],[27,-8.8,3,19,-32]]
   if(k==='curbCurl06')return [[-22,-25,30,-43,-23],[31,-28,-37,26,-32]]
   if(k==='curbPush06')return [[-36,-20,19,-14,-31],[65,-28,-27,21,-23]]
   if(k==='flat')return [[68,-24,-69,43,-24],[79,-19,-72,40,-14]]
   if(k==='enterB')return [[8,-9,5,-18,-28],[33,-24,47,-4,-47]]
   if(k==='enterE')return [[32,-24,47,-4,-47],[10,-9,5,-17,-29]]
   if(k==='walkD')return [[10,-9,0,12,-28],[-12,-15,20,-23,-39]]
   if(/^enter[AD]$/.test(k)){const back=[45,-32,45,2,-23],front=[-34,-9,-1,-36,-32];return k==='enterA'?[front,back]:[back,front]}
   if(/^a05_28_dive_live_[12]_/.test(k))return [[43,-31,30,-5,-33],n]
   return [plant(f),plant(n)]
  }
  const posture=(ch,side,arm,k)=>{
    if(low)return putPoint12(ch,arm?(side<0?-5:16):8+side*6,arm?10:41)
    return putPoint12(ch,side*(arm?20:12)+(arm?0:dx*.16),arm?10:28+13*squat)
  }
  return {lead05:true,junior02:id,shoulder05:20,hip05:12,arm:sleeveColor,leg:hose,sleeveWidth:18,legWidth:15.5,limbBorder:2.9,handBorder:2.85,line:ink,hand:skin,
   ready02:dragon&&pose==='rest'?[[-30,-78,-48,-62],[24,-74,51,-62]]:null,foot:()=>shoe,torso:()=>`<g data-dress="${style}" data-junior02="${id}">${body}</g>`,accessory:()=>collar,
   palm:({side})=>g('scale('+(side<0||side==='Far'?-1:1)+' 1)',glove),
   sleeve:({base,atT,side})=>atT?sleeveAt(atT,base,side):base,
   parkSleeve:(base,side,fold,...v)=>sleeveAt(qAt(...v),base,side),
   stocking:stockings,joint07:posture,ankles,fitFeet07:true,underHem:(k,i,ch,legs)=>legs,
   tail02:ch=>id===9||id===10?layer13('tail',ribbons(ch)):tail?layer13('tail',turn12(...ch,id===7&&pose.startsWith('street')?t(18,36,-9,tr(-18,-36,tail)):tail)):'',wing02:ch=>wing?layer13('wing',turn12(...ch,wing)):'',
   sock02:(base,...v)=>stockings({base,atT:qAt(...v)})}
 }
 const cache=new Map()
 return (q,pose,face,S)=>{
  const slot=q?.outfit||'',id=+q?.id05||(/^p\d+$/.test(slot)?+slot.slice(1):0)
  if(!a[id]||!S||S.lead05||!(slot==='apricot'||slot[0]==='p'))return null
  const key=id+'|'+pose+'|'+face
  let dress=cache.get(key)
  if(!dress){
    dress=stitch(id,String(pose||'rest'),face)
    if(cache.size>250)cache.clear()
    cache.set(key,dress)
  }
  const out={...S,...dress}
  if(S.palm&&S.palm!==wardrobe13[slot]?.palm)out.palm=S.palm
  return out
 }
})()


function dressStreet03(S,q,pose,face){
 const id=S.junior02
 if(!juniorTrim03[id])return S
 const F=fill13,P=(d,c='#fffcf6',w=2.65)=>edge13(d,c,'#100d25',w),L=limb13
 const white='#fffcf6',blue='#4ad2ea',skin=id===22?'#a8735f':'#ffdbb8',navy='#251e3c',light='#e3dff7'
 const low=pose==='flat'||pose==='latch'||pose==='fly'
 const dragon=id===3||id===22||id===23
 const sh=dragon?1.09:id===8||id===9||id===10?1.18:1.08
 const shoe=S.foot
 const T=(n,v)=>g(n,v)
 const torso=S.torso,add=S.accessory
 const high=dragon||id===6||id===7
 const neck=high?P('M-18 -10Q-9 -20 12 -12L16 -1Q2 5 -16 2Z',id===6?'#313962':id===7?'#262339':id===22?'#292237':white):''
 const out={...S,
  foot:(c)=>T('scale('+sh+' 1.02)',shoe(c)),
  torso:info=>{
    const base=torso(info)
    if(low)return id===12||id===14||id===15||id===17?T('translate('+(id===12?2:6)+' 0)',base):base
    return T('translate(0 -4) scale(1 1.052)',neck+base)
  },
  accessory:info=>'<g data-stitch03="collar">'+(low?T('translate('+(id===18?17:id===17||id===24?10:0)+' 0)',add(info)):T('translate(0 -4) scale(1 1.052)',add(info)))+'</g>'
 }
 if(id===33||id===34){
  out.foot=()=>id===34?P('M-14 5Q-15 -3 -10 -4L-4 -9L3 -10L11 -8L13 4Q1 7 -14 5Z',white)+L('M-8 -6L6 0M-7 0L5 -6','#c0ceed',2.45):P('M-15 5Q-16 -3 -10 -6L-5 -12L11 -10L14 5Q0 8 -15 5Z','#362d43',2.85)+P('M-10 -10L-3 -7L4 -12L7 -6H-9Z','#e1dfed',1.8)
 }
 if(id===34&&!low){
  out.wing02=ch=>{
   const [x,y]=putPoint12(ch,0,5)
   if(y>-64)return layer13('spectrum',tr(x,y,P('M18 -28Q48 -24 71 -9Q84 -1 95 -10Q95 9 78 14L39 6Z','#80e9cd')+P('M26 -1Q61 5 77 13Q84 18 97 15Q78 41 47 20L25 8Z','#ffda64')+P('M17 6Q41 7 58 24Q65 31 74 31Q63 43 46 31L18 18Z','#f78fc2')))
   return layer13('spectrum',tr(x,y,P('M25 -29Q62 -19 61 6Q63 30 78 24Q69 45 49 33L41 7Z','#80e9cd',2.6)+P('M35 -4Q47 10 55 29Q62 41 67 39Q65 49 49 44Q50 59 43 59L29 28Z','#ffda64',2.5)+P('M17 19Q36 23 42 51Q44 58 52 55Q44 67 28 57L17 32Z','#f78fc2',2.6)))
  }
 }
 if(id===9&&!low){
  out.accessory=info=>T('translate(0 -4)',add(info))+P('M11 29L19 26L29 48L18 53Z','#4ad2ea',2.3)+L('M18 34L20 40',white,2.2)
 }
 if(id===13||id===14)out.foot=()=>P('M-16 6Q-17 -3 -12 -6L-3 -12Q6 -13 13 -6L14 6Z',id===13?'#201f32':'#543b7b',3)+P('M-11 -5Q-6 -12 6 -8L10 -5L1 -4Z',white,1.8)+(id===13?L('M-13 3H10',white,2.3):'')
 if(id===24)out.foot=()=>P('M-17 6Q-18 -4 -11 -6L-4 -10L11 -10L14 6Z','#67412f',2.95)+L('M-12 3H11','#ffb325',2.4)
 if(id===20){
  out.foot=()=>P('M-16 5Q-17 -3 -11 -6L-6 -10L11 -10L15 5Z','#503373',2.95)+L('M-12 2H11','#8361b0',1.9)
  out.wing02=ch=>layer13('wing',turn12(ch[0],ch[1]-6,low?0:ch[2]*.6,P('M-18 10Q-32 -18 -52 16Q-45 9 -34 19Q-30 10 -18 16ZM20 8Q34 -18 58 15Q42 10 39 24Q32 12 20 14Z','#ae88d5',2.8)+L('M-30 1Q-33 6 -34 17M32 1Q40 4 39 20','#5a4283',2.8)))
 }
 if(id===19){
   out.foot=()=>P('M-15 6Q-17 -2 -11 -6L-8 -10L10 -9L14 5Z','#302439',2.9)+L('M-12 3H11','#ffc250',2.2)
   out.wing02=ch=>layer13('wing',turn12(ch[0],ch[1],low?-6:ch[2]*.68,P('M-19 -3Q-35 -11 -49 -7Q-47 1 -41 4L-44 5Q-39 12 -34 11L-36 14Q-27 14 -20 7ZM19 -3Q34 -9 48 -8Q47 -1 40 4L43 5Q41 9 33 11L36 13Q25 14 20 7Z',white,2.7)))
 }
 if(id===18)out.foot=()=>P('M-17 5Q-18 -5 -10 -7L-7 -10L11 -10L14 5Q2 8 -17 5Z','#1c2436',2.95)+L('M-12 3L11 3','#2d776f',1.9)
 if(id===17)out.foot=()=>P('M-16 6Q-17 -3 -10 -7L-7 -10L11 -10L14 5Q1 8 -16 6Z','#192f38',2.95)+L('M-11 -6L-3 -7',white,1.8)+L('M-12 3H11','#25465b',1.9)
 if(id===16)out.foot=()=>P('M-18 6Q-18 -5 -12 -6L-6 -10L11 -9L14 6Z','#3858be',2.95)+P('M-18 -2Q0 0 14 -2V6H-18Z',white,2.35)+L('M-10 -7L-3 -8',white,2.5)
 if(id===15)out.foot=()=>P('M-17 5Q-18 -4 -10 -6L-5 -10L11 -10L13 5Q0 7 -17 5Z','#463852',2.95)+L('M-14 2L9 3','#2d223b',2.3)
 if(id===12)out.foot=()=>P('M-18 5Q-18 -4 -11 -7Q-9 -12 8 -9Q15 -9 15 6Z',white,2.85)+L('M-14 2H11','#ab2840',3.8)+L('M-8 -8L-4 -6M0 -8L4 -6','#ffbf4a',2.75)
 if(id===8)out.foot=()=>P('M-17 6Q-19 -5 -11 -8L7 -8Q15 -10 16 6Z',white,2.95)+L('M-13 3H12','#6c7298',2.4)
 if(id===9||id===10){
  const c=id===9?'#8d6ccf':'#833b9a'
  out.foot=()=>P('M-16 5Q-18 -4 -10 -9L3 -11Q13 -12 14 -3L14 5Q2 8 -16 5Z',c,2.95)
   +P('M-11 -6Q-6 -11 5 -8Q0 -3 -11 -6Z',white,1.35)+L('M-13 2Q-2 4 11 2',white,2.4)
 }
 if(id===10){
  const tilt=pose.startsWith('street')?{r:0,d:2,c:7,p:11,l:5,g:9,w:2,h:-1,m:-5,b:-7,a:-8,e:-11,o:-3,u:-2,t:2,v:5,j:6,k:-2,x:10,y:4,z:1,n:-3}[pose[6]]||0:0
  const shorts=P('M-22 -6L-28 12L-22 31L-26 43L-19 52L-4 49L0 40L5 48L24 49L26 38L21 25L24 -2L0 -4Z',white)
   +P('M-19 16L19 13L22 27L-20 29Z',skin)
   +P('M-20 27L21 25L26 47L5 46L0 40L-3 48L-24 44Z','#3a3892')
   +P('M-23 26L21 25L23 32L-23 33Z','#b4ebf6',2.35)
   +P('M-24 39L-4 43L-5 47L-24 44Z','#ffbd47',2)
   +P('M-19 4L20 10L23 18L-18 10Z',blue,2.4)+P('M-19 10L18 -5L17 1L-19 17Z',white,2.35)
  out.torso=()=>'<g data-dress="seed" data-junior02="10">'+(low?T('translate(4 0) scale(.81 1)',shorts):shorts)+'</g>'
  out.accessory=()=>P('M-20 -3L-2 11L14 -4L6 -4L-3 2L-10 -5Z',navy,2)+oval13(-4,9,6.2,6.2,blue,'#100d25',2.25)+oval13(-4,9,3.3,3.3,white)
  out.tail02=ch=>{
   const [x,y]=putPoint12(ch,0,23)
   if(low||y>-36||Math.abs(ch[2])>46)return S.tail02(ch).replaceAll('#9276e7','#b4ebf6').replaceAll('#87d6e8','#b4ebf6')
   const v=Math.min(-y-6,42),turn=ch[2]*.16-tilt*.33
   return layer13('tail',turn12(x,y,turn,P('M-18 2Q-36 7 -47 '+v+'L-29 '+(v-12)+'Q-17 '+(v-19)+' -9 3Z','#b4ebf6')+P('M14 3Q16 '+(v-11)+' 51 '+(v-4)+'Q45 10 16 1Z','#b4ebf6')))
  }
 }
 return out
}
// 连连 的线盘以第一圈上沿为握点，避免换成全身发力格时换手。
function cableReel03(frame){
 const line=(d,c,w)=>limb13(d,c,w)
 const loop=(x,y,r)=>'M'+(x+r)+' '+y+'a'+r+' '+r+' 0 1 1 '+(-2*r)+' 0a'+r+' '+r+' 0 1 1 '+2*r+' 0'
 const wire=d=>line(d,'#100d25',8.3)+line(d,'#ffde31',4.6)
 const bent=[1,-1,0,-2,1,2,1,-1,2,-2,1,0][frame]||0
 return '<g data-coil03="20">'+wire(loop(-2,20+bent*.28,18.5))+wire(loop(1,17,17))+wire(loop(3,14,14.5))+
  wire('M-8 4Q-16 3 -20 '+(-3+bent))+'<path d="M-25 -8L-19 -11L-15 -5L-22 -2Z" fill="#363654" stroke="#100d25" stroke-width="2.5"/></g>'
}


function leadClothes05(q,pose,face,S){
 const issue02=juniorDress02(q,pose,face,S);if(issue02)return dressStreet03(issue02,q,pose,face)
 if(!S||S.lead05)return S
 const item=q?.outfit||'',id=Number(q?.id05??(q?.id===116||q?.id===346?36:q?.id))
 const code=/^p(\d+)$/.exec(item),n=code?Number(code[1]):id
 const family=item==='apricot'?'apricot':n===11||n===12||n>=32&&n<=35?'twinCat':
  n===3||n>=21&&n<=23?'dragon':n>=26&&n<=31?'whale':''
 if(!family)return S
 const palm=S.palm&&S.palm!==wardrobe13[item]?.palm?S.palm:null
 const lead=n===11||n===35||n===21||id===36
 if(lead&&typeof costumeHead05==='function')S=costumeHead05(q,S)
 const dressed=leadCostume05(family,String(pose||'rest'),face,S,n>=32&&n<=34?n:0,!lead)
 if(palm)dressed.palm=palm
 return family==='dragon'?robe08(dressed,lead,pose):dressed
}
