// 取放杯只用原茶车第 58–63 格的身、袖、手指，接杯时倒序放。中间沿用第 15–57 格的喝茶。
// 杯子与手同处角色坐标，杯子在身前、手指后面。完全不调用钱雯的投杯动画。
function drinkPose21(f){
 const i=drink21.tea21
 let ink=''
 if(f>=13&&f<=55){
  ink=teaPose(f+2)
  if(f>=18&&f<=49)ink+=N(3,j=>{const v=((f+2+j*6)%16)/16;return O(56+v*9,-97-v*33,2.8*(1-v)+1,2.8*(1-v)+1,'#fff7e5')})
 }else{
  const cel=f<=6?f+57:f<=12?70-f:f<=61?f+2:125-f
  const tray=tray03(cel)
  if(f===6)teaDisplay21(i,true,teaLeft21[i])
  const [x,y,,,angle]=packet03(cel)
  const straw=cel<61?[[12,-40],[9,-44],[2,-47]][cel-58]:[-4,-52]
  const cup=f<6?'':f<13?G(x,y,1,rot(cel===63?0:angle,milk16(1,straw))):f<=61?tray.cup:cupPalm(134,-130,0,0)
  ink=teaPose(cel)+tray.rear+cup+tray.front
 }
 return '<g data-drink21="'+i+'" data-frame="'+f+'">'+G(0,0,drinkScale21,ink)+'</g>'
}
const marks=[['武峰入场',0],['路边',348],['霸王茶机 · 奶茶',TEA],['公园',2810],['弹球',4190],['早餐杯',5590],['合照',8630],['横街',9640],['领蛋',10860],['旧站',13210],['取餐',15435],['双桥',16600],['河堤',18110],['棋赛',20865],['看台',22040],['后巷',23840],['双人票',25945],['P3',28100]]
let film=[],pauses=[[348,9],[TEA,0],[2860,16],[4160,14],[5410,15],[8650,14],[9630,17],[10872,13],[13250,16],[15435,10],[16640,5],[18165,13],[20700,15],[23840,126],[25940,12],[27940,13],[END,120]]
const startAt={},fps=24
let curr=HOME,stepCount=0
for(let [x,h]of pauses){
 const m=Math.round((x-curr)/V*HZ)
 for(let j=1;j<=m;j++)film.push([curr+(x-curr)*j/m,++stepCount,-1])
 curr=x;startAt[x]=first+film.length
 for(let j=0;j<h;j++)film.push([x,-1,-1])
}
const total=film.length+first-12
for(let [i,row] of marks.entries())row.push(i===0?0:first+film.findIndex(a=>a[0]>=row[1]))
const garageCut=startAt[END],finalCue=garageCut+9
marks.push(["上车",END+1,garageCut-14])
const desk=by('desk'),keys=new Set(),S=x=>('0'+x).slice(-2)
let ready16=false,held=false,playhead=0,lastTime=-1,timer=0,freeCup=-1,freeAuto=false,walkTime=0,dir=1,stopCup=false,poseKey='',clock=0,started=false,lastPx=-1,tip=false
let effectAt=[0,0,0,0,0,startAt[8650],startAt[10872],0,0,0,startAt[9630]-20]
function ends05(frame,alpha){
 if(frame<first){
  const sec=(frame+alpha)/HZ
  loopTurn(sec,true)
  slideLayers05(135*ease((sec-exitFrame/HZ)/1.12)-1500*(1-clamp(sec/1.95))**1.65)
 }else if(frame>=finalCue)paint16.exit20(frame-garageCut,alpha)
}
function restart16(){
 look=0;carry=null
 for(let id of ['hud','car','shadow','curb06','skid','dust','impact'])on(id,true)
 by('hero').removeAttribute('filter');by('hero')._sun05='';move('hero',0);poseKey='';ready16=false;dir=1;freeCup=-1;freeAuto=false;stopCup=false
}
function street16(){
 if(ready16)return
 loopTurn(HAND);set('view','')
 for(let id of ['car','door','backdoor','curb06','skid','dust','impact','hud','shadow'])on(id,false)
 ready16=true;poseKey=''
}
// 跟随按位移偏移，小步点按不甩镜头。开头承接车镜的 135px，回走可以越过该点。
const edges21=[0,1450,4550,7940,9840,12085,14600,17110,19840,22450,25400,27040,Infinity]
const stageOf27=x=>Math.max(0,edges21.findLastIndex(q=>x>=q))
 let lip27=null
 const act21=x=>lip27&&x>=lip27.x-.001&&x<edges21[lip27.a]?lip27.a:stageOf27(x)
 const floor27=a=>lip27?.a===a?lip27.x:Math.max(106,edges21[a])
 const canBack27=a=>recall21&&a<=10&&a>0&&park.retrace21(a)
 function crossed27(n){
   const a=stageOf27(n),old=act21(actorX)
   if(a>old){
     lip27={a,x:Math.min(edges21[a],Math.max(edges21[old],cam+84))}
   }else if(a<old&&canBack27(old))lip27=null
   if(lip27&&lip27.a===a){
     lip27.x=Math.min(edges21[a],Math.max(lip27.x,Math.min(n,cam+84)))
     if(lip27.x>=edges21[a])lip27=null
   }
 }
let crossing21=null,recall21=false
function limit21(x,at=actorX){
 const a=act21(at)
 const back=canBack27(a)
 return R.cap(x,back?edges21[a-1]:floor27(a),END)
}
function resetPass21(){if(crossing21?.node){crossing21.node.remove();by('hero').style.visibility='';by('floorSun05').style.visibility=''}crossing21=null;lip27=null}
let look=0,carry=null
const camAt=(x,aim=look)=>{
 if(departure16&&playhead<finalCue)return arrivePoint16(playhead).c
 let delta=x-HOME
 let center=delta<0?135+delta:delta<370?135+delta*delta/740:x-398
 const rear02=aim/465
 if(x>5300&&x<6320)center-=(1-rear02)*170*R.smooth((x-5300)/480)*(1-R.smooth((x-5780)/540))
 if(x>2420&&x<3450)center-=(1-rear02)*104*R.smooth((x-2420)/420)*(1-R.smooth((x-2840)/610))
 if(x>5070&&x<6490)center-=(1-rear02)*103*R.smooth((x-5070)/530)*(1-R.smooth((x-5610)/880))
 if(x>10100&&x<11835)center-=(1-rear02)*139*R.smooth((x-10100)/730)*(1-R.smooth((x-10830)/1005))
 if(x>12600&&x<14085)center-=(1-rear02)*157*R.smooth((x-12600)/640)*(1-R.smooth((x-13246)/839))
 if(x>19730&&x<21880){
  const e=R.smooth((x-19730)/810)*(1-R.smooth((x-21100)/780))
  center+=e*(rear02*493-(1-rear02)*193)
 }
 if(x>25100&&x<27040){
  const u=R.smooth((x-25100)/575)*(1-R.smooth((x-26210)/830))
  center+=u*(rear02*280-(1-rear02)*136)
 }
 if(x>22900&&x<25240){
  center+=rear02*366*R.smooth((x-22900)/710)*(1-R.smooth((x-23750)/785))
  center+=(1-rear02)*84*R.smooth((x-23850)/470)*(1-R.smooth((x-24560)/605))
 }
 if(x>27055&&x<28600){
  const frame=R.smooth((x-27055)/749)*(1-R.smooth((x-27804)/796))
  center+=frame*(rear02*465-152)
 }
 let c=center-aim
 if(mode==='walk'&&window.park?.gate23){
   const a=act21(x),end=window.park.gate23(x)-1196
   if(c>end-100)c=c>end+100?end:c-(c-end+100)**2/400
   if(!canBack27(a)){
     const from=floor27(a)-84
     if(c<from+76)c=c<from-76?from:c+(from+76-c)**2/304
   }
 }
 return R.cap(c,-46,END-868)
}
