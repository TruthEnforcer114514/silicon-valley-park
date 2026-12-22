const pathA=[[0,709,466,20],[2,744,374,77],[4,776,282,137],[6,806,196,197],[8,835,117,257],[10,866,44,317],[12,898,-23,377],[14,930,-84,437],[16,963,-158,497]]
const pathB=[[0,898,461,24],[2,984,398,87],[4,1069,342,150],[6,1153,296,213],[8,1236,259,276],[10,1318,231,339],[12,1400,214,402],[14,1484,207,465]]
const $=s=>document.querySelector(s),set=(e,v)=>e.setAttribute('transform',v)
const range=$('input'),people=$('#people'),stars=document.querySelectorAll('.shine')
let frame=0,playing=true,start=performance.now()
const data=__json("art/prologue/poses.json");let rate=1
const {a,fx,actor,seq}=data
const T=(x,y,s,z=1)=>'<g transform="translate('+x+' '+y+') scale('+z+')">'+s+'</g>'
function show(f){
frame=f;range.value=f;$('output').value=(f+1)+' / 132'
let j=f-24,t=j-7,u=f-65
const [ground,bits,dep]=fx[Math.min(24,Math.max(0,t+1))]
const cam=([[0,-4],[-5,7],[4,-6],[-3,4],[2,-2],[0,1]][t]||[[3,0],[-2,0],[4,1],[-2,0]][u]||[0,0])
$('#stage').setAttribute('viewBox',(-cam[0])+' '+(-cam[1])+' 1280 720')
$('#loot').style.display=f<76?'':'none'
$('#silk').style.display=u<2?'':'none'
$('#ends').style.display=u<2?'none':''
$('#leftShade').style.display=u<0?'':'none';$('#rightShade').style.display=u<2?'':'none'
people.style.display=u<2?'':'none';people.setAttribute('clip-path',u>=0?'url(#rightOnly)':'none')
stars.forEach((s,i)=>s.style.transform='scale('+((f>=5+i*8&&f<8+i*8)?1:.2)+')')
for(let i=0;i<2;i++){
let v=u-i*2,e=$('#fly'+i),path=i?pathB:pathA
e.style.display=v>=0&&v<path.at(-1)[0]?'':'none'
let [,x,y,b]=path.filter(k=>k[0]<=v).pop()||[0,889,463,-6]
set(e,'translate('+x+' '+y+') rotate('+b+')')
}
let hit=$('#hit');hit.style.display=u>=0&&u<4?'':'none'
set(hit,u<2?'translate(653 485) rotate(-11) scale(.75)':'translate(850 486) rotate(13) scale(.8)')
let hero='',x=188,y=665+dep,angle=0
const sprite=(n,cx,cy=470)=>T(x,y,T(-cx,-cy,a[n]),.63)
if(j>=0&&f<51){
hero=T(0,dep,actor[seq[Math.min(j,21)]])
}else if(f>=51&&f<65){
let k=f-51;x=188+k*22.5;y=686-Math.min(k*6,21)-Math.max(0,Math.min(66,(x-318)*.48))
hero=sprite(9+(Math.floor(k/2)+2)%6,250)
}else if(f>=65&&f<72){
x=[496,555,652,691,710,716,716][u];y=599;hero=sprite(0,250)
}else if(f>=72&&f<76){
x=715;y=599;hero=sprite(0,250)
}else if(f>=76&&f<80){
x=803;y=599;hero=sprite(1,398,470)
}else if(f>=80&&f<88){
x=803;y=598;angle=[3,6,10,15,14,12,11,11][f-80];hero=sprite(2,310,475)
}else if(f>=88){
let k=f-88,n=Math.floor(k/2)%6
x=803+k*21;y=598+Math.max(0,Math.min(67,(x-1180)*.49))
angle=[8,11,13,9,6,5][n];hero=sprite(3+n,310,468)
}
let shadow=j<0?'':'<ellipse cx="'+(x-(f>=76?107:0))+'" cy="'+(y+1)+'" rx="'+Math.min(92,15+j*9)+'" ry="8" fill="#24182d55"/>'
$('#under').innerHTML=T(188,665,ground)+shadow
$('#hero').innerHTML=hero
if($('#sway'))set($('#sway'),'skewX('+(-angle)+')')
let bump=[0,6,13,13,7,0,2,0][f-95]||0;set($('#topLatch24'),'translate(0 '+(-bump)+') rotate('+(-bump*.28)+' 13 -352)')
$('#over').innerHTML=T(188,665,bits)
}
show(0);document.getElementById('stage').setAttribute('viewBox','0 -890 1280 720')