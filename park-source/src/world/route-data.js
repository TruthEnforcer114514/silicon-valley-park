const data=__json("data/route.json"),runs=__json("art/hero/world-run.json"),cell=__json("art/hero/world-poses.json")

// 武峰头部在世界坐标 28949。露出脸以后再接管，战后原地站立或往回走都不触发。
let departure16=null
const previewEnd16=location.search.includes('exit')||!!window.studioPage05
function departurePart16(){
 if(!departure16)return null
 return playhead===total-1?'thanks':playhead>=finalCue?'board':playhead>=departure16.stop?'nod':'approach'
}
function beginDeparture16(){
 const dx=END-actorX,dy=596-actorY,dc=END-868-cam
 const stop=garageCut-16
 const boost=typeof input16!=='undefined'&&input16.run ? .8 : 0
 jab16=null;if(typeof clearStride16==='function')clearStride16()
 const span=Math.max(12,Math.ceil(dx*HZ/V-boost*4)+5,Math.ceil(1.55*Math.abs(dy)*HZ/J))
 departure16={x:actorX,y:actorY,c:cam,dx,dy,dc,start:stop-span,stop,span,boost,
  pan:Math.max(1,Math.min(span,Math.round(1.26*dc*HZ/V))),stride:walkTime,clock}
 keys.clear();carry=null;look=0;dir=1;mode='tour';timer=0;held=false
 playhead=departure16.start
 desk.classList.add('hide')
}
// 纵深平滑收进 596px 的鞋底标记，最后十格减速，镜头先于鲸鲸刹停。
function arrivePoint16(frame){
 const d=departure16,f=R.cap(frame-d.start,0,d.span),u=f/d.span
 const lead=Math.min(8,f),t=f+d.boost*lead*(1-lead/16)
 const a=R.cap(t/d.pan),c=d.c+d.dc*a*(1.5-.5*a*a)
 const brake=Math.min(10,d.span),tail=Math.max(0,f-d.span+brake)
 const x=d.x+d.dx*(t-tail*tail/(2*brake))/(d.span+d.boost*4-brake/2)
 const y=R.fit(x,d.y+d.dy*R.smooth(u))
 return {x,y,c,branch:{x,y},aim:0,cel:f<d.span?d.stride+f-1:-1,tea:-1}
}
function farewellWhale16(age,face,scale){
 const down=R.smooth((age-8)/6)*(1-R.smooth((age-17)/6))
 const lean=-7+21*down
 const art=window.parkFight.saluteCel16(lean,down,age>=12&&age<=18)
 return '<g data-salute16="'+age+'" transform="scale('+(face*scale)+' '+scale+') translate(-228 -470)">'+art+'</g>'
}
function farewellScale16(){
 if(typeof foot16==='function')return foot16(END,596).size
 const zoom=1.095,lane=R.cap(R.at(END,.55)-346*zoom,146,205)
 return zoom*(.46+(R.cap((596-lane)/zoom,272,413)-366)*.00045)
}
const R=makeRoute(data),{HOME,HAND,END,W,V,J}=data;let cam=0,actorX=348,actorY=580,mode="tour",kicks=Array(20).fill(-1e6);
let rally03=-1e6,held03=null
const goalTick03=k=>mode==='tour'?k+348-867:rally03>-1e5?(k-rally03)%88:(k%88)-8
const goalPath03=f=>{
 const c=(t,d)=>Math.max(0,Math.min(1,t/d)),a=v=>4*v*(1-v)
 const v=c(f,13),w=c(f-15,16),j=c(f-35,17),b=c(f-52,8)
 const [x0,y0]=held03||[5680,395]
 return [x0+(5294-x0)*v+240*w+138*j+8*b,y0+(190-y0)*v-(23+.40*Math.max(0,y0-190))*a(v)+91*w-76*a(w)+114*j-80*a(j)-21*a(b)]
}
const streetArt03=__json("art/stage/street.json")
