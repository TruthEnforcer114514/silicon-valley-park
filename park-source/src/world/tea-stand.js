// TEAHOST-WHOLE-03
const qWhole03=__json("art/stage/tea.json")
const qOrder03=[0,0,0,2,3,54,4,4,55,55,6,6,5,5,7,7,7,8,8,8,8,9,9,9,8,8,8,10,10,10,48,48,48,49,49,49,50,50,51,51,51,51,50,50,52,52,52,53,53,53,11,11,12,12,13,13,56,56,14,57,15,58,16,17,18,60,60,19,21,61,20,22,23,63,64,65,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,43,44,45,46,47]
function teaHost24(f,done){
 const route=[[2001,341.4,-12],[2007,280,-39],[2011,220,-66],[2021,165,-94],[2041,119,-124],[2068,91,-155],[2099,75,-185],[2133,78,-215],[2169,99,-244],[2205,134,-273],[2229,179,-302],[2238,228,-333],[2244,280,1],[2260,274,4],[2274,278,3],[2286,281,1],[2297,280,0],[2306,280,0],[2313,280,2],[2320,281,10],[2325,285,23],[2327,287,31],[2321,270,25],[2312,260,17],[2309,257,13],[2298,254,9],[2284,241,4],[2271,248,1],[2261,256,-2],[2253,265,-2],[2253,279,0],[2253,280,0],[2253,280,0],[2253,280,0],[2253,280,0],[2253,280,0]]
 const frame=done?99:Math.min(99,f),k=qOrder03[Math.max(0,frame)],[body,hand]=qWhole03[k]
 const [cx,cy,roll04]=route[Math.max(0,frame-64)]
 const mark=(name,s)=>'<g data-tea02="'+name+'">'+s+'</g>'
 const drawing='<g id="teaHostFace"><g data-q-drawing="'+k+'">'+body+'<g data-q-detail="'+k+'"/></g></g>'
 const back=G(2130,226,1,'<g data-tea02="shopHost" data-tea-frame="'+frame+'"><g data-q-pose="'+k+'" data-tea02="left-arm">'+drawing+'</g></g>')
 const front=!hand?'':frame===96?G(2130,226,1,mark("release",hand)):'<g id="grip04">'+G(2130,226,1,mark("left-fingers",hand))+'</g>'
 return {back,front,cx,cy,roll04}
}
function teaWorld(f,done){
 if(f<0&&!teaLeft21[0])done=true
 const stamp=f+'|'+done
 if(stamp===teaStamp)return;teaStamp=stamp
 const hand=by('teaOut')
 if(f<0)by('hero').before(hand)
 else by('teaFX').before(hand)
 const Y=TEAY,X=TEA
 let a='',fx=''
 if(f<0)a=done?'':cupPalm(2035,Y-141,1,0)
 else if(f<4)a=cupPalm(2035,Y-141,1,0)
 const pose03=tray03(f)
 let behind03='',front03=''
 if(pose03){
  behind03=G(X,Y,1,pose03.rear)
  a=G(X,Y,1,pose03.cup)
  front03=G(X,Y,1,pose03.front)
 }
 if(f===4||f===5)fx+=G(X+185,Y-141,f===4?1:1.14,P('M27 -23L46 -39L34 -21ZM33 3L56 -2L34 8ZM27 18L43 29L29 22Z','#fff2a9'))
 if(f===63||f===64)fx+=G(X+147,Y-160,f===63?.81:1,P('M26 -14L48 -33L36 -16ZM-33 -24L-53 -46L-31 -34ZM27 3L54 -5L35 8Z','#fff8c0'))
 if(f===76||f===77)fx+=G(2245,302,f===76?.32:.24,P('M-62 -31L-129 -67L-78 -8ZM59 -28L112 -73L77 -14Z','#ffe896'))
 if(f>=20&&f<=51)fx+=N(3,i=>{let z=((f+i*6)%16)/16;return O(X+56+z*9,Y-97-z*33,2.8*(1-z)+1,2.8*(1-z)+1,'#fff7e5')})
 const teaHost=teaHost24(f,done)
 if(!done&&f<5)a=O(2034,Y-114,24,4,'#291d4659')+a
  let slip03=''
  if(done||f>=94){
 const stampY=done?1:clamp((f-94)/5)
 slip03=G(2254,330,1,P('M-62 -6H62V6H-62Z','#3b224b',cupInk,3)+twist('scale(1 '+stampY+')',P('M-53 0H53V41L46 37L39 43L30 37L23 43L14 38L3 43L-5 37L-12 43L-24 37L-33 42L-40 37L-53 42Z','#fff5c8',cupInk,2.6)+'<text y="27" text-anchor="middle" font-size="21" font-family="Microsoft YaHei" font-weight="bold" fill="#77363e">实付 0.00</text>'))
 }
 if(done||f>=64)a=cupPalm(teaHost.cx,teaHost.cy,0,teaHost.roll04)
 put('teaHostStage',teaHost.back+inkBrush04(slip03,'play'))
 put('teaOut', behind03+(f>=4&&f<15?'':milkCrop('cup04',a))+front03+teaHost.front);put('teaFX',fx)
}

const HZ=24,TEA=1850,TEAY=R.tourY(TEA),CUP=100,first=156
const teaSpots21=[[1850,512],[7240,435],[23078,426],[26221,443]].map(([x,y],i)=>({
  x,y:i?y:TEAY,r:i?92:93,depth:34,tea21:i,key:i?x:TEA
 }))
const teaLeft21=teaSpots21.map(()=>3)
let drink21=null
function startTea21(target){
 drink21=target;freeAuto=true
 if(!target.tea21)stopCup=false
}
function resetTea21(){
 if(drink21){
  const i=drink21.tea21
  drink21=null;freeCup=-1;freeAuto=false;poseKey=''
  teaDisplay21(i,false,teaLeft21[i])
 }
}
function refillTea21(i){
 if(!Number.isInteger(i)||!teaSpots21[i])return
 if(drink21?.tea21===i)resetTea21()
 teaLeft21[i]=3
 teaDisplay21(i,false,3)
 if(i===0){stopCup=false;teaStamp='';teaWorld(-1,false)}
}
