;
// 小克 致命收势。每张原画的横移、头心、肩线、腕点、裙褶与脚跟均从脚下地面量。
// 时间从命中算起。落书后不再把书跟在腰上，镜头及朝向转换只做一次。
const stumble09=(()=>{
 const ink='#0c091e',ivory='#fffdf4',skin='#ffdab4',shade='#f2d6b7',navy='#231c36',gold='#ffcd63',orange='#ff8939'
 const P=(d,c,w=2.8)=>edge13(d,c,ink,w),F=fill13,L=limb13,G=turn12
 const cache=[],bare=[],loose=new Map(),travel=174
 // 击中，撒手，书角磕地，三步，脚软，前扑。两张原画间不对五官作拉伸。
 const times=[0,54,112,182,256,304,352,394,433,474,520,586,
  660,735,809,890,974,1052,1130,1206,1285,1360,1435,1510,1580,1650,1714,
  1780,1840,1890,1934,1976,2017,2058,2100,2142]
 const ground=times[times.length-1]
 function index(ms){let k=0;while(k<times.length-2&&ms+.0001>=times[k+1])k++;return k}
 // 位移（展开的伏地稿坐标），头、肩、两侧手心、裙角、腰的落点。
 const keys=[
 [0,  5,-145,17, 3,-107, 5, -21,-72, 15,-71,0,0,0,0],
 [0,  5,-149,21, 2,-109, 4, -22,-72, 14,-71,0,0,0,0],
 [0,  1,-148,13, 1,-108, 2, -24,-72, 15,-70,0,0,0,0],
 [0, -2,-145, 8, 0,-106, 0, -24,-72, 13,-70,0,0,0,0],
 [0, -4,-143, 5,-2,-105,-2, -28,-69, 18,-68,0,0,0,0],
 [0, -6,-141, 3,-3,-104,-3, -33,-63, 24,-61,0,0,0,0],
 [0, -7,-139, 2,-3,-103,-3, -38,-55, 31,-54,0,0,0,0],
 [0, -8,-138, 0,-4,-102,-4, -40,-47, 36,-46,0,0,0,0],
 [0, -9,-137,-1,-4,-102,-4, -41,-42, 39,-40,0,0,0,0],
 [0, -9,-136,-2,-4,-102,-4, -40,-41, 37,-39,0,0,0,0],
 [0,-10,-137,-3,-5,-102,-5, -39,-42, 35,-42,0,0,0,0],
 [0,-11,-137,-4,-5,-102,-5, -39,-42, 34,-42,1,0,0,0],
 [2,-12,-137,-3,-6,-103,-4, -37,-43, 32,-42,2,1,0,0],
 [6,-13,-139,-2,-7,-104,-5, -35,-44, 30,-43,5,3,1,0],
 [11,-14,-138,-3,-7,-103,-6,-34,-43, 29,-43,7,4,2,0],
 [17,-14,-134,-5,-7,-100,-6,-35,-41, 30,-40,5,2,2,2],
 [22,-12,-136,-3,-6,-101,-4,-38,-41, 32,-41,2,1,2,1],
 [25,-11,-137,-1,-6,-102,-3,-40,-42, 35,-42,1,1,3,0],
 [31,-12,-138, 0,-6,-103,-4,-42,-43, 38,-44,3,3,5,0],
 [36,-14,-136,-3,-7,-102,-6,-44,-42, 39,-42,5,4,6,1],
 [41,-16,-133,-6,-8,-100,-7,-45,-41, 38,-40,4,2,4,2],
 [44,-14,-135,-5,-8,-101,-6,-43,-41, 36,-41,2,1,2,1],
 [48,-14,-136,-4,-7,-102,-6,-41,-42, 34,-42,3,2,2,1],
 [52,-15,-136,-5,-8,-102,-7,-39,-42, 32,-41,5,3,2,1],
 [56,-17,-134,-7,-9,-101,-8,-38,-41, 31,-41,6,3,2,2],
 [60,-18,-130,-9,-10,-98,-9,-39,-39, 29,-38,4,1,2,3],
 [62,-19,-130,-10,-10,-98,-9,-40,-39,28,-38,2,0,2,4],
 [62,-17,-131,-9,-9,-99,-8,-40,-40,29,-39,2,1,1,2],
 [62,-15,-133,-7,-8,-101,-7,-40,-40,30,-40,2,1,1,1],
 [64,-14,-134,-6,-7,-102,-6,-41,-41,30,-41,2,1,1,1],
 [69,-13,-135,-5,-6,-103,-5,-42,-42,29,-41,2,1,1,1],
 [80,-12,-136,-4,-6,-103,-4,-43,-43,29,-42,3,1,2,1],
 [102,-11,-137,-3,-6,-104,-4,-42,-46,30,-43,3,1,2,1],
 [168],[172],[travel]]
 // 两脚相对于命中点。着地脚保持不动，另一只鞋先提踵、再越过脚面。
 const shoes=[
 [-12,0,0,12,0,0],[-17,-4,8,12,0,0],[-24,-7,6,12,0,0],[-32,-4,-6,12,0,0],[-35,0,-3,12,0,0],
 [-35,0,0,8,-2,13],[-35,0,0,-4,-5,15],[-35,0,0,-20,-7,5],[-35,0,0,-39,-3,-6],[-35,0,0,-46,0,0],
 [-37,-1,12,-46,0,0],[-44,-4,9,-46,0,0],[-53,-5,1,-46,0,0],[-63,-2,-6,-46,0,0],[-68,0,0,-46,0,0],
 [-68,0,0,-45,0,0],[-68,0,0,-44,0,0],[-68,0,0,-43,0,0],[-68,0,0,-42,0,0],[-68,0,0,-40,0,0]]
 const pose=i=>keys[i][0]
 // 封底先触地，回弹一次后摊平。之后始终按同一世界位置画。
 const pages=[[ -7,-92,-6,1],[-7,-94,-6,1],[-7,-93,-6,1],[-7,-90,-6,1],
 [-8,-86,-8,1],[-10,-79,-13,1],[-12,-64,-19,1],[-15,-42,-24,.95],[-18,-14,-19,.82],
 [-21,-6,-6,.85],[-23,-12,6,.74],[-24,-5,13,.67],[-24,5,10,.56],[-24,1,6,.58],[-24,6,7,.54]]
 function book(i,d){
  const [u,v,a,h]=pages[Math.min(i,14)]
  const mark=P('M-23 -20L23 -20L25 21L-23 22Z','#64303a',2.6)
   +P('M-23 -17Q-24 -23 -18 -24L23 -24L20 -16L-21 -13Z','#ffedbb',2.2)
   +P('M-22 -18L24 -18L24 22L-22 22Z','#913938',2.8)
   +L('M-16 -13H19V17H-16ZM-20 -10H-17M-20 9H-17',gold,1.5)
   +(i<12?P('M9 22V31L14 27L19 31L18 22Z',orange,1.9):'')+cover08(2,2,15)
  const depth=[3.5,7,12,14,14][Math.min(4,Math.max(0,i-10))]
  // 封面只有透视缩短，厚度另画。书页夹在两块外伸的硬壳之间。
  const folio=P('M-24 0L24 0L25 '+Math.min(4,depth)+'V'+depth+'L21 '+(depth+2)+'H-21Q-26 '+depth+' -26 '+(depth*.5)+'Z','#782938',2.8)
   +P('M-20 1H23V'+(depth-1)+'Q7 '+(depth-.8)+' -19 '+(depth-1)+'Z','#fff0c8',1.9)
   +(depth>=7?g('scale(1 '+depth/14+')',L('M-15 5H14M-7 8H19','#d09259',.95)+L('M-22 4V9',gold,1.5)):'')
  const flat=G(u+d,v,a,(i>=10?tr(0,22*h,folio):'')+g('scale(1 '+h+')',mark)
    +(i>=12?P('M8 12L15 12L13 27L10 24L6 27Z',orange,1.55):''))
  return '<g data-fallen-book="'+Math.min(i,14)+'">'+(i>=8?oval13(d-24,32,31,5,'#28122e45'):'')+flat+'</g>'
 }
 const emptyBody=C6.loose,art=C6.stumble
 return {art,emptyBody,ground,pose,index,travel,book,times}
})()

;
// 终场专用落地原画。基准朝左，远脚、发尾、手腕和食指分别收势。
function hopeApricot09(ms=0,look=-1,tilt=0,empty=false){
 if(tilt<0)return C6.stumble(Math.max(0,35+tilt),empty)
 if(ms<0)return C6.stumble(stumble09.index(ms+stumble09.ground),empty)
 return C6.ground(Math.min(10,Math.floor(ms*24/1000)),empty)
}
// 两个结局都从信封裂口起飞。落地时间和方向只由纸张序号决定，转回正常战斗后仍接同一帧。
const cashFloor09=(()=>{
 const shape=(d,fill,stroke='none',w=0)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
 const outline='#102238',green='#185e50',light='#d5ffb9',gold='#ffe292'
 function bill(k){
  const roll=[0,-4,3,0][k],pale=k===2?'#b7efac':light,dark=k===2?'#298367':green
  const border=`M-27 ${-13+roll}Q-13 -15 0 -13T27 ${-13-roll}V${13-roll}Q13 15 0 13T-27 ${13+roll}Z`
  const note=shape(border,pale,outline,2.5)+shape(`M-23 ${-9+roll}L-19 ${-10+roll*.75}Q-5 -8 4 -9L20 ${-9-roll*.65}L23 ${-6-roll}V${6-roll}L19 ${9-roll*.6}Q-1 8 -20 ${9+roll*.75}L-23 ${6+roll}Z`,'#64bf7d',green,1.45)
   +`<ellipse rx="10.5" ry="11" fill="${dark}" stroke="${pale}" stroke-width="1.6"/>`
   +shape('M4 -5C-4 -10 -8 -1 0 0C8 1 5 9 -4 5M0 -8V8','none','#f4ffd1',2.25)
   +shape('M-20 0L-16 -4L-12 0L-16 4ZM12 0L16 -4L20 0L16 4Z',dark)
  const pile=shape('M-27 -9V15L27 15V-9Z','#54b67b',outline,2.5)+shape('M-26 10H26M-25 5H25','none',green,1.55)
  return `<g id="parkBill09-${k}">${k===3?pile+'<g transform="translate(0 -8) scale(1 .83)">'+note+'</g>'+shape('M-1 -20H10V15H-1Z',gold,outline,1.7)+shape('M0 3H9V13H0Z','#e79a3f'):note}</g>`
 }
 const defs='<defs>'+[0,1,2,3].map(bill).join('')+'</defs>'
 const rng=(n,k)=>{const x=Math.sin(913.71*n+52.41*k)*17519;return x-Math.floor(x)}
 const notes=Array.from({length:66},(_,i)=>{
  const hero=i<4,pile=i>=58
  // 留出收尾时手指的轮廓。
  const x=i===64?465:i===58?660:hero?[463,753,554,892][i]:i<40?61+((i*13)%40)*24.4+rng(i,1)*58:483+rng(i,1)*520
  const y=hero?413-12*i:300+Math.round(132*rng(i,2))
  const rot=(rng(i,3)-.5)*42
  const scale=hero?1.24:(.67+(y-280)*.0019+rng(i,4)*.21)
  const delay=hero?34+i*25:54+Math.round(rng(i,6)*313)
  const flight=hero?1045+i*91:pile?465+Math.round(rng(i,8)*290):560+Math.round(805*rng(i,7))
  const arc=hero?213-i*22:pile?98+42*rng(i,10):36+214*rng(i,10)
  return {i,x,y,scale,rot,pile,delay,flight,arc,turn:(i%2?-1:1)*(pile?85:144+rng(i,9)*265)}
 }).sort((a,b)=>a.y-b.y)
 const r=v=>Math.round(v*10)/10
 const frame=(ms,side)=>{
  let shadow='',piles='',air=''
  for(const {i,x,y,scale,rot,pile,delay,flight,arc,turn} of notes){
   const life=ms-delay
   if(life<0)continue
   const t=Math.min(1,life/flight),u=1-t,soft=pile?0:Math.sin(5*Math.PI*t+i)*Math.sin(Math.PI*t)
   const rest=Math.min(1,Math.max(0,(life-flight)/(pile?130:185)))
   const bounce=Math.sin(Math.PI*rest)*(1-rest)
   const nx=banPaper09.x+(x-banPaper09.x)*t*(1+.87*u)+soft*22-11*(1-rest)*t*Math.sign(x-banPaper09.x)
   const ny=banPaper09.y+(y-banPaper09.y)*t-3.4*arc*t*u+soft*6-bounce*(pile?8:15)
   const angle=(side<0?-1:1)*(rot+turn*u+8*soft+6*bounce)
   const sy=pile?.89-.12*t:Math.max(.1,Math.abs(Math.cos(t*2*Math.PI+i)))*Math.min(1,u*4)+(.52+(.08*(i%3)))*(1-Math.min(1,u*4))+bounce*.24
   const sc=r(scale*Math.min(1,life/131))
   const stamp=pile?3:t===1?0:[1,0,2,0][(Math.floor(life/70)+i)%4]
   const X=r(side<0?1080-nx:nx)
   const svg=`<use href="#parkBill09-${stamp}" transform="translate(${X} ${r(ny)}) rotate(${r(angle)}) scale(${sc} ${r(sc*sy)})"/>`
   if(t===1){
    shadow+=`<ellipse cx="${X}" cy="${y+6}" rx="${r(scale*28)}" ry="${pile?9:5}" transform="rotate(${r(angle)} ${X} ${y+6})"/>`
    piles+=svg
   }else air+=svg
  }
  return `<g data-usd="09" stroke-linecap="round" stroke-linejoin="round">${defs}<g fill="#181631" opacity=".29">${shadow}</g>${piles}${air}</g>`
 }
 const still=[frame(2200,1),frame(2200,-1)]
 return (age,side)=>age<0?'':age>=1960?still[+(side<0)]:frame(Math.floor(age*30/1000)*1000/30,side)
})()

function paintCash09(age,side){
 let layer=$('cash09')
 if(!layer){
  layer=document.createElementNS('http://www.w3.org/2000/svg','g')
  layer.id='cash09'
  $('field').prepend(layer)
 }
 const key=side*Math.min(60,1+Math.floor(age*30/1000))
 if(layer._cashKey!==key){
  layer._cashKey=key
  layer.innerHTML=cashFloor09(age,side)
 }
}

;
