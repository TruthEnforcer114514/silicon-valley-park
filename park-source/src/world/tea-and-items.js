by('toys').insertAdjacentHTML('beforebegin',inkBrush04(paint16.outside17+paint16.street24,'play'));paint16.paint(0,0,true)
// j4 原坐标内嘴中心 (221.75,139.7)。杯身插到袖口和掌心之间，吸管以嘴为固定端。
const cupInk='#0c091e'
const milk16=(remaining=1,straw=[-4,-52])=>{
 let [ax,ay]=straw
 let top=14-remaining*31,wide=14+3*remaining
 return P('M-20 -21H20L16 18Q15 23 0 23Q-15 23 -16 18Z','#fff6e1',cupInk,3.2)+
 P('M-'+wide+' '+top+'q'+wide+' 3 '+(wide*2)+' 0L14 17Q12 20 0 20Q-13 20 -14 17Z',remaining>.04?'#c67538':'#edbb87')+
 (remaining>.04?N(Math.ceil(remaining*7),i=>O((i*8)%23-10,15-Math.floor(i/3)*6,3,3,'#4f2b48')):'')+
 P('M-16 -16H-12L-9 5L-13 6Z','#fff7d0c7')+P('M-22 -24H22L22 -17H-22Z','#aa8ff5',cupInk,2.7)+
 P('M0 -22L'+ax+' '+ay,'none',cupInk,5.5)+P('M0 -22L'+ax+' '+ay,'none','#ffc3e5',2.4)+
 O(0,-4,8,8,'#fff8df')+P('M-5 -5L-2 -10L1 -6L5 -10L4 -1L-3 0Z','#9264d8')
}

const drinkScale21=.92
function teaDisplay21(index,hidden,count=3){
 const id='teaCup21_'+index
 for(let j=index===0?1:0;j<3;j++){
  const node=by(id+(j?'_'+j:''))
  if(node)node.style.display=(j<count&&!(hidden&&j===0))?'':'none'
 }
}
;(()=>{
 const ink='#0c091e'
 const p=(d,c)=>P(d,c),q=(d,c,w=3.7)=>P(d,c,ink,w),line=(d,c,w=2.5)=>P(d,'none',c,w)
 const wrap=(id,body)=>'<g id="'+id+'" stroke-linecap="round" stroke-linejoin="round">'+body+'</g>'
 const cup=(i,j,x,y,z=1)=>wrap('teaCup21_'+i+(j?'_'+j:''),G(x,y,z,O(2,23,23,4,'#37183261')+milk16(1,j===2?[8,-50]:j===1?[-9,-51]:[-4,-52])))
 // 原车左侧挂架。两个小杯位于人物后层，保留原有扇子、手臂及右侧回杯路线。
 const shelf=G(2054,194,1,
  q('M-44 0H38L24 14H20L19 6L-31 7L-37 15H-42Z','#a85c56',3)+
  q('M-45 -4L35 -5L43 0L41 6L-46 7Z','#cc9165',3)+
  p('M-43 -2L33 -3L39 0L-43 2Z','#ffe3a2'))
 by('teaHostStage').insertAdjacentHTML('beforebegin',wrap('teaTray21_0',shelf+cup(0,2,2033,173,.83)+cup(0,1,2074,173,.83)))
 // 看台出口的折板小桌，暖木板配带交叉撑杆的墨绿桌腿。
 const stand=O(4,61,101,10,'#4e45283d')+
  q('M-61 3L-49 2L44 54L59 55L60 62H37Z','#667680')+
  q('M53 3L66 5L-32 61L-52 63L-50 55L-38 54Z','#4e6674')+
  line('M-38 57L42 13','#9dbbb1',3)+O(2,33,6,6,ink)+O(2,32,3,3,'#e5b077')+
  q('M-60 4L-53 4L-57 59L-66 61ZM52 4L59 4L65 59L56 58Z','#52717e')+
  p('M-82 0L85 -3L83 9L55 11L-78 13Z',ink)+
  p('M-77 1L80 0L79 6L-74 9Z','#a7664b')+
  q('M-76 -23Q-12 -26 74 -24L85 1L-81 4Z','#edb677')+
  p('M-73 -20L71 -22L74 -17L-75 -16Z M-78 0L12 -2L23 1L-76 2Z','#ffe2a2')+
  line('M-66 -8L-36 -10M56 -4L73 -5','#be7945',2)
 // 球场边的保冷箱。复用边线长凳的金属和计分牌配色。
 const cooler=O(6,59,99,9,'#33193150')+
  q('M-78 -8L77 -10L71 55Q50 63 -67 59L-73 54Z','#264252',4.4)+
  p('M-69 11H67L65 49Q11 55 -65 50Z','#456d76')+
  p('M-67 12L-56 13L-57 45L-64 45Z M-54 49L-12 47L18 50L-54 51Z','#649297')+
  q('M-77 -25L74 -26L84 -4L82 9L-80 10L-84 -3Z','#db9662',4.2)+
  p('M-74 -22L71 -23L79 -3L-80 -2Z','#ffe1a0')+
  p('M-77 -2L79 -3L78 2L-76 4Z','#fff1c1')+
  q('M-13 2L13 1L11 19L-11 20Z','#9d6963',3.2)+p('M-10 4H9L7 9H-9Z','#ffd19a')+
  line('M-51 19V36L-48 40L-32 39L-27 34V19M28 18V34L31 38L48 38L52 34V17','#2d4a59',3)
 // 票窗下方外挑的木制托盘。柜面和出票口保留原位。
 const shelfTicket=p('M-80 -8H55L47 34L-65 29Z','#3f223f57')+
  q('M-66 5L-52 4L-51 19L-63 33L-68 30Z M29 4H40L41 23L34 34L27 30Z','#603d43',3)+
  line('M-63 12L-62 24M34 11L34 23','#d28250',2)+
  q('M-87 -24L43 -26L61 -4L59 8Q-9 13 -94 8L-95 -2Z','#9f6044',4.4)+
  p('M-84 -21L41 -23L56 -5L-91 -2Z','#d3985f')+
  p('M-90 -2L56 -5L53 0Q-3 4 -90 2Z M-81 -18L-49 -20L-59 -17Z','#ffd896')+
  p('M-88 6L-34 4L-11 6L-31 7Z','#774248')
 // 架面、主杯与鲸鲸共用脚底基准和深度倍率。原画第 63 格的杯心位于 (134,-130)。
 const tray=(i,x,y,base)=>wrap('teaTray21_'+i,G(x+134*drinkScale21,y-107*drinkScale21,drinkScale21,base+
  cup(i,1,-43,-38,.93)+cup(i,2,i===3?29:43,-38,.93)+cup(i,0,0,-23)))
 by('hero').insertAdjacentHTML('beforebegin',tray(1,7240,435,stand)+tray(2,23078,426,cooler)+tray(3,26221,443,shelfTicket))
})()
const milkCrop=(id,shape)=>'<g id="'+id+'">'+shape+'</g>'
by('world').insertAdjacentHTML('beforeend',milkCrop('teaOut','')+milkCrop('teaFX',''))
const idle16=use('j4','scale(.88 .88) translate(-152 -279) scale(.5)')
const arc16=(a)=>G(0,0,.497,G(-232,-472,1,rot(a,cell.swing,211,291)))
const cupPalm=(x,y,r,angle=-5)=>G(x,y,1,rot(angle,milk16(r)))
 const rightPunch05=__json("art/hero/right-fist.json")
 const onFloor05=s=>G(0,0,.496,G(-228,-470,1,s))
 // 原拳的命中帧与茶车内置原画共用同一份路径。杯子先在拳后，再沿回收弧到胸口。
 const path05=[[185,-141,0],[184,-142,-2],[179,-144,-6],[128,-116,-14],[65,-91,-8]]
 function takeHook05(f){
  const phase=f===1?'load':f<4?'sweep':f<7?'impact':'return'
  const tag=svg=>'<g data-tea-punch="右摆拳" data-hook05="'+phase+'">'+svg+'</g>'
  if(f<4)return tag(onFloor05(rightPunch05[phase]))
  const [x,y,r]=path05[f-4]
  const tea=milkCrop('cup04',G(x,y,1,rot(r,milk16(1,f===8?[9,-41]:[-4,-52]))))
  if(f<7)return tag(tea+onFloor05(cell.swing+rightPunch05.arc))
  // 收拳时只把杯子插入现成双手下方，手、袖和回收线仍是原路径与原坐标。
  return tag(onFloor05(rightPunch05.reset)+tea+onFloor05(rightPunch05.hands+rightPunch05.returning))
 }
 const pitchTea03=[
 [22,-82,-4,-86,0,0,.8,-23,-87,-1,0,1,'settle'],
 [17,-77,-10,-82,7,7,.81,-30,-80,-4,1,9,'settle'],
 [23,-74,-4,-79,11,11,.86,-30,-75,-5,0,15,'draw'],
 [51,-82,22,-82,8,8,.9,-9,-77,-2,-3,22,'draw'],
 [99,-103,68,-100,2,2,.98,30,-86,4,-5,15,'close'],
 [134,-130,103,-125,-3,-3,1.01,54,-86,9,-8,-1,'graze'],
 [151,-171,117,-133,-12,-22,1,65,-91,11,-10,-13,'loose'],
 [157,-232,122,-142,-39,-31,.99,67,-92,11,-11,-20,'loose'],
 [161,-292,117,-145,-66,-33,.98,66,-99,9,-11,-20,'loose'],
 [171,-347,96,-134,-94,-31,.94,51,-102,6,-11,-13,'wide'],
 [191,-393,62,-112,-124,-24,.89,23,-94,3,-10,-3,'flick'],
 [218,-421,20,-96,-155,-11,.79,-7,-89,0,-9,5,'flick'],
 [249,-437,0,-88,-185,0,.8,-18,-87,-2,-8,9,'settle']]
 const packet03=f=>f>=58&&f<=70?pitchTea03[f-58]:null
 const bits03=cell.body.split(/(?=<[a-z])/),layers03=(i,j)=>bits03.slice(i,j).join('')
 const handBits03=cell.hands.split(/(?=<path)/)
 const ink03='#0c091e', skin03='#ffdab4', blue03='#263584',shade03='#121544',lace03='#fffdf4'
 const outline03=(d,c,w=3)=>P(d,c,ink03,w)
 const tag03=(name,art)=>'<g data-take03="'+name+'">'+art+'</g>'
 // 肩绕腰转，呆毛和尾尖反拍。喝到一半有两次吞咽，每拍嘴端固定。
 function center03(f,lean,chin,tail,extra){
  const paint=s=>G(-160.16,-245.52,.88,s)
  const blink=[28,29,43,44,45,54,55].includes(f)
  const tiltEyes=blink?P('M192 122Q204 129 216 122Q207 135 192 122ZM228 122Q236 129 243 122Q237 135 228 122Z',ink03):G(f>63&&f<73?1:0,f>63&&f<73?-1:0,1,layers03(49,52))+layers03(52,53)
  const head=layers03(33,34)+rot(-tail*.48,layers03(34,36),204,54)+layers03(36,49)+tiltEyes+layers03(53,65)
  const top=rot(lean,rot(-tail*.19,layers03(15,19),183,96)+layers03(19,23),192,221)
  const legs=layers03(0,11)+rot(tail,layers03(11,15),146,207)
  const dress=rot(lean*.32,layers03(23,33),191,192)
  return paint(legs+top+dress+rot(lean,rot(chin,head,219,140),192,221)+extra)
 }
 function sleeve03(row){
  const [, ,wx,wy, ,angle,k,ex,ey,lean,chin,tail,kind]=row
  const sx=-15+lean*1.28,sy=-101+lean*.31
  const endX=wx+4,endY=wy,wide=Math.min(24,14+Math.max(0,wx)*.069),top=ey-wide+6+(wx>115&&kind!=='loose'?3:0)
  const bend=wx<51
  let sleeve
  if(bend){
   sleeve=outline03(`M${sx-6} ${sy-8} C${sx-31} ${sy-6} ${ex-22} ${ey+17} ${ex-6} ${ey+17} Q${ex+7} ${ey+21} ${endX+10} ${endY+14} L${endX+5} ${endY-12} Q${sx+9} ${sy-15} ${sx-6} ${sy-8}Z`,blue03,3.8)+P(`M${ex-13} ${ey} Q${ex-14} ${ey+13} ${endX+4} ${endY+7} L${endX+3} ${endY+13} Q${ex-19} ${ey+22} ${ex-13} ${ey}Z`,shade03)
  }else{
   const u=wx-16,v=wy-15*k
   sleeve=outline03(`M${sx-2} ${sy-13}C${sx+20} ${sy-15} ${ex-16} ${top+9} ${ex+1} ${top+1}C${ex+14} ${top-8} ${u-4} ${v-2} ${endX} ${v}L${endX+2} ${wy+16*k} C${u+1} ${wy+27*k} ${ex+20} ${ey+wide+4} ${ex-4} ${ey+wide} C${ex-26} ${ey+wide-4} ${sx+21} ${sy+16} ${sx} ${sy+16} Q${sx-20} ${sy+10} ${sx-2} ${sy-13}Z`,blue03,3.65)
    +P(`M${sx-4} ${sy+1} Q${sx} ${sy+12} ${ex-12} ${ey+wide-8} Q${ex+16} ${ey+wide+1} ${wx} ${wy+9} Q${ex+24} ${ey+wide+4} ${ex-4} ${ey+wide-3} C${ex-27} ${ey+wide-7} ${sx-10} ${sy+19} ${sx-4} ${sy+1}Z`,shade03)
    +G(ex-5,top+6,1,rot(wx>110?-10:-19,P('M-23 2Q-3 -1 8 14Q3 4 -4 1Q3 1 12 5Q-1 -4 -23 2ZM-5 7Q4 11 8 19Q8 11 -5 7Z',ink03)))
  }
  const cuff=G(wx,wy,k,rot(angle,outline03('M4 -18Q-6 -25 -10 -16Q-19 -16 -16 -6Q-22 0 -16 7Q-18 17 -10 16Q-5 23 5 16L10 0Z',lace03,3.1)+P('M-14 6Q-8 14 3 9V16Q-3 20 -9 14Q-15 14 -14 6Z','#d3d3f4')))
  return tag03('sleeve',G(sx-4,sy,1,outline03('M-7 10Q-14 4 -10 -6Q-12 -13 -4 -15Q2 -23 12 -12L4 3Z',lace03,2.7))+sleeve+cuff)
 }
 function fingers03(row){
  const [x,y,wx,wy,roll,angle,k,ex,ey,lean,chin,tail,kind]=row
  const local=s=>G(wx,wy,k,rot(angle,s))
  const wide=kind==='wide'||kind==='loose', graze=kind==='graze'
  const fist=kind==='flick'||kind==='settle'
  if(fist)return ['',local(outline03('M0 -14Q6 -20 22 -15Q30 -13 29 -7Q35 -4 32 3Q33 12 27 14Q5 18 1 13Q-5 2 0 -14Z',skin03)+P('M31 -7Q21 -9 13 -7L31 -4ZM31 3Q22 1 14 3L31 6Z',ink03))]
  if(wide)return [local(outline03('M0 -13Q7 -18 13 -25Q18 -33 23 -30Q28 -26 22 -18L19 -13L43 -22Q53 -25 51 -17L57 -17Q65 -15 59 -9L52 -5Q60 -6 57 1L46 7Q52 13 40 15Q16 22 0 13Q-5 3 0 -13Z',skin03)+P('M50 -18L26 -9L51 -15ZM53 -7L29 0L53 -4ZM46 5L25 9L46 8ZM16 -15Q24 -16 30 -8Q20 -14 16 -12Z',ink03)),'']
  const rear=local(outline03(graze?'M-1 -11Q15 -25 42 -20C64 -18 62 0 47 1Q44 12 39 14L1 15Z':'M-1 -13Q11 -22 40 -20C62 -18 64 -2 48 1Q42 8 39 16L3 16Z',skin03,3.1))
  const near=graze?'M0 -13Q4 -17 15 -18L30 -17Q39 -14 33 -8L24 -7Q32 -7 32 -1Q31 3 26 4Q32 5 30 10Q27 17 9 16Q-6 16 0 -13Z':
   'M0 -12C3 -19 21 -17 29 -14Q36 -11 32 -6Q31 -4 27 -4Q33 -3 33 2Q33 5 29 6Q34 11 28 15Q20 19 6 16Q-6 15 0 -12Z'
  const front=local(G(0,0,1,'<g transform="scale('+(graze?.87:.91)+' 1)">'+outline03(near,skin03,3.15)+P(graze?'M32 -8Q20 -10 11 -6L30 -6ZM28 2Q19 1 12 4L29 5Z':'M32 -6Q24 -8 13 -6Q25 -6 32 -3ZM31 4Q23 2 12 4Q23 4 31 7Z',ink03)+P('M1 4Q4 16 25 14Q12 18 4 14Z','#efa179')+'</g>'))
  return [rear,front]
 }
 function tray03(f){
  const row=packet03(f)
  if(!row)return null
  const [x,y,wx,wy,roll]=row
  const [rear,front]=fingers03(row)
  const wrist=tag03('palm',rear)
  const cup=f>=64?'':G(x,y,1,rot(roll,milk16(0,f<61?[[12,-40],[9,-44],[2,-47]][f-58]:[-4,-52])))
  const other=f<=59?G(-160.16+(f===59?-4:0),-245.52,.88,handBits03.slice(4).join('')):''
  return {rear:wrist,front:tag03('fingers',front+other),cup}
 }
 function teaPose(f){
  if(f===0||f>=74)return idle16
  const row=packet03(f)
  if(f<=8)return takeHook05(f)
  if(f<15){
   const y=[-84,-81,-82,-84,-85,-84][f-9]
   return G(-160.16,-245.52,.88,cell.body)
    +milkCrop('cup04',G(23,y,1,milk16(1,[11.98,-122.58-y])))
    +G(-160.16,-245.52+y+84,.88,cell.hands)
  }
  if(row){
   const [, , , , , , , , ,lean,chin,tail]=row
   const far=f>=60?G(-163.16,-250.52,.88,rot(lean*.45,handBits03.slice(4).join(''),190,225)):''
   return center03(f,lean,chin,tail,'')+far+sleeve03(row)
  }
  if(f>=71)return center03(f,0,[-6,-3,-1][f-71],[7,5,2][f-71],layers03(65)+cell.hands)
  const r=1-ease((f-19)/33)
  const sip=[0,0,0,-1,-1,-2,-3,-4,-4,-3,0,2,3,2,1,0,0,0,-1,-1,-2,-3,-4,-4,-3,0,2,3,2,1,0,0,0,-1,-1,-2,-3,-3,-2,0,2,2,1][f-15]
  const y=-84+sip
  return center03(f,0,sip*.82,Math.round(5*Math.sin((f-15)*.32)),layers03(65))
   +G(23,y,1,milk16(r,[11.98,-122.58-y]))+O(34.98,-122.58,2.1,1.6,'#58212d')
   +G(-160.16,-245.52+sip,.88,cell.hands)
 }
const spark16=G(0,0,1,N(8,i=>rot(i*45,P('M-3 -35L1 -68L5 -33Z',i%2?'#fff9cc':'#ffcc46'))))
let teaStamp=''
