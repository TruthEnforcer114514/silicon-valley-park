const registry02=__json("art/boss/kicks.json")
const grip02={58:[402,211],56:[415,229],52:[389,209],53:[351,211],54:[405,215],55:[351,207],72:[403,208],73:[342,210],74:[404,213],75:[352,210]}
const sequence02={
 stand:[80],ginga:[0,1,2,4,7,5,6,68,69,3,70,71],
 high:[8,9,10,11,12,13,14,16,15,17,18,19],
 low:[20,21,22,23,24,25,26,60,61,62,63,28,29,30,31],
 wheel:[32,33,34,36,37,38,37,39,40,33,41,42,43],side:[32,33,34,35,64,65,66,65,67,40,33,41,42,43],
 guard:[44,45,46,47],break:[48,49,50,51],hurt:[53,54],held:[52,53,54,55],
 defy:[72,73,74,75],leap:[76,77,78,79,29,30,31],lift:[58,56,52,52,52],loft:[56,57,58],flat:[59],rise:[58,51,29,47]
}
function cel02(move,f){
 if(move==='hurt')return recoilGem03(f>=0&&f<6?f:0)
 const list=sequence02[move]||sequence02.stand,id=list[clamp(f|0,0,list.length-1)]
 const [l,t,w,h]=registry02[id],[ax,s]=pins02[id]
 let X=(l-ax)*s,Y=-h*s
 if(move==='held'||move==='defy'||move==='lift'){
  const [neckX,neckY]=grip02[id]
  X=(l-neckX)*s-13;Y=(t-neckY)*s-149
 }else if(move==='wheel'||move==='side'){
  // 两种支撑各走自己的翻身弧，正面与侧面不在命中帧强切。
  const palm={34:[488,478],35:[389,477],36:[527,494],37:[492,494],38:[588,484],39:[484,486],40:[481,476],64:[429,485],65:[375,485],66:[380,487],67:[445,481]}[id]
  if(palm){X=(l-palm[0])*s+41;Y=(t-palm[1])*s}
  if(id===33&&f>5)X=(l-402)*s
 }else if(move==='low'){
  const pin={20:[268,0,-48],21:[267,0,-48],22:[485,471,49],23:[481,476,49],24:[484,465,49],25:[518,467,49],26:[505,471,49],60:[488,468,49],61:[470,469,49],62:[220,478,-62],63:[251,483,-62],28:[323,486,-34],29:[463,0,49],30:[492,0,49],31:[460,0,49]}[id]
  if(pin){X=(l-pin[0])*s+pin[2];if(pin[1])Y=(t-pin[1])*s}
 }else if(move==='leap'&&id===77)Y-=32
 return '<use data-cel02="'+id+'" href="#gm02-'+id+'" transform="translate('+X.toFixed(2)+' '+Y.toFixed(2)+') scale('+s+')"/>'
}
window.capoeira01=(q,move,f)=>cel02(move,f)

 function roda01(q){
  return q.id05===35&&duel?.i===5&&duel.q===q&&typeof window.capoeira01==='function'
 }
 // 数值单位依次为毫秒、战场宽/深坐标。toe 是第 5、6 格靴尖相对人物根节点的横距。
 const beats01={
  high: {wind:402,live:142,end:340,travel:46,depth:33,toe:[132,77],height:[133,127],lead:.40},
  low:  {wind:347,live:158,end:482,travel:24,depth:26,toe:[168,111],height:[20,17],lead:.42},
  wheel:{wind:470,live:198,end:351,travel:95,depth:39,toe:[208,208],height:[110,110],lead:.47}
 }
 const fit03=z=>clamp(zoomAt09(z)/.451,.90,1.08)
 const names01=['high','low','wheel']

 // 只接管本体站定后的起手。落地、挨打、被抓和击飞都由各自原状态推进。
 function dashKick20(q,d,dt){
  if(duel.dropDone20===false||q.entry04&&clock<q.entry04.ms)return false
  if(!d.burst20){
   if(d.round<(d.next20||0)||duel.open||duel.knocked||muted09(q)||q.lift||q===carried)return false
   d.burst20={step:0,t:0}
   d.move=d.pick='';d.side=false;d.step=0;q.walk=false
   playSfx23('fast',q.x/1080);tone12(182,725,.32)
  }
  const s=d.burst20
  if(!s.step){
   q.look=side12(q);s.t+=dt;d.step=s.t
   if(!s.click&&s.t>=460){s.click=true;playSfx23('clink',q.x/1080,.83,1.18)}
   if(s.t<760)return true
  }
  // 在闪现这一拍锁定目标。此后既不吸附也不跟踪，K 或纵向移动均能躲开。
  const move=names01[s.step],b=beats01[move],sc=scale15*fit03(y)
  const gap=b.toe[0]*sc+13
  let side=facing||-side12(q)
  if(x+side*gap<72||x+side*gap>1008)side=-side
  s.fromX=q.x;s.fromZ=q.z;s.fromLook=q.look;s.at=world;s.prev=d.move
  s.step++
  movable12(q,x+side*gap,y)
  d.move=move;d.hit=false;d.length=0;d.round++;d.step=0;d.side=false
  warn12(q,'dive')
  playSfx23('blink',q.x/1080,.91,1+.074*s.step)
  return true
 }
 function endDash20(d){
  if(!d?.burst20)return
  d.burst20=null
  // 下一轮至少隔开三次正常攻防，不因震禅打断而立即重启。
  d.next20=d.round+3
 }
 function dashInk20(q){
  const d=q.dance01,s=d?.burst20
  if(!s||!q.hp||q===carried||q.fall17||q.landed19)return ''
  const ink=['#fb56ae','#8a6bff','#15c8fc','#52f6bf']
  const ghost=(X,Z,look,move,frame,i,a)=>{
   const sc=scale15*fit03(Z)
   return '<g opacity="'+a+'" filter="url(#dashInk20-'+i+')">'+tr(X,Z,g('scale('+(-look*sc)+' '+sc+')',cel02(move,frame)))+'</g>'
  }
  let back=''
  if(!s.step){
   const u=s.t/760,p=1-u
   for(let j=0;j<4;j++){
    const v=(j<2?-1:1)*(j%2?32:64)*p
    back+=ghost(q.x+v,q.z,q.look,u<.55?'ginga':'guard',u<.55?Math.floor(s.t/70):Math.min(3,Math.floor((s.t-418)/86)),j,.19+.18*u)
   }
   // 启动时两圈断弧向脚底收拢，沿用加速残影的四色顺序。
   for(let j=0;j<2;j++){
    const t=(u*1.65+j*.5)%1,r=114-t*62
    back+='<ellipse cx="'+q.x+'" cy="'+(q.z-8-(1-t)*111)+'" rx="'+r+'" ry="'+(r*.21)+'" fill="none" stroke="'+ink[2+j]+'" stroke-width="4" stroke-dasharray="84 18 36 10" stroke-dashoffset="'+(u*280)+'" opacity="'+(.24+.65*t)+'"/>'
   }
  }else{
   const age=world-s.at
   if(age>313)return ''
   const a=Math.max(0,1-age/313),dx=s.fromX-q.x,dz=s.fromZ-q.z
   // 精确留下上一落点。近距离残影略向背后散开，防止全部压在同一张脸上。
   back+=ghost(s.fromX,s.fromZ,s.fromLook,s.prev||'guard',s.prev?sequence02[s.prev].length-1:3,0,.32*a)
   for(let j=1;j<=3;j++){
    const p=(4-j)/4,spread=Math.max(0,135-Math.abs(dx))*(-q.look)
    back+=ghost(q.x+(dx+spread)*p,q.z+dz*p,q.look,d.move,j-1,j,a*(.19+j*.105))
   }
  }
  return '<g data-dash20="'+s.step+'">'+back+'</g>'
 }
 function approach01(q,dt){
  const d=q.dance01||(q.dance01={round:0,step:0,move:'',pick:'',count:0})
  if(dashKick20(q,d,dt))return
  const dir=side12(q),gap=Math.abs(x-q.x),dz=y-q.z
  q.look=dir
  if(!d.pick){
   if(d.round<3)d.pick=names01[d.round]
   else{
    const best=gap>187?'wheel':gap<136?'low':'high'
    d.pick=d.move!==best?best:best==='high'?(d.round%2?'wheel':'low'):'high'
   }
  }
  const def=beats01[d.pick]
  d.step+=dt
  q.delay=Math.max(0,q.delay-dt)
  if(q.entry04&&clock<q.entry04.ms)return
  const side=d.pick==='wheel'&&((d.wheels||0)%2===1)
  const ideal=(side?100:def.toe[0])*scale15*fit03(q.z)+18, reach=ideal+def.travel
  const line=Math.abs(dz)<=Math.min(17,def.depth-7)
  // 先探脚，再落胯。退距只在收招换步的时间内发生，贴墙不等待退路。
  if(line&&gap<=reach&&q.delay<=0&&gate<=0&&(d.round>0||d.step>=840)){
   d.move=d.pick
   if(d.move==='wheel'){
    const count=d.wheels||0
    d.side=side
    d.wheels=count+1
   }else d.side=false
   d.round++;d.pick='';d.step=0;d.hit=false
   d.length=Math.min(def.travel,Math.max(0,gap-ideal))
   warn12(q,'dive')
   gate=def.wind+def.live+70
   return
  }
  const phase=Math.floor(d.step/70)%12
  const pace=dt*[.09,.26,.36,.24,.10,.18,.27,.36,.28,.18,.23,.12][phase]
  let dx=0
  if(gap>reach)dx=dir*Math.min(gap-ideal,pace)
  else if(!line||q.delay>0)dx=-dir*Math.min(Math.max(0,reach-10-gap),pace*.85)
  const steer=Math.sign(dz)*Math.min(Math.abs(dz),pace*.83)
  const px=q.x,pz=q.z
  movable12(q,q.x+dx,q.z+steer)
  const delta=Math.hypot(q.x-px,q.z-pz)
  q.walk=delta>.01;q.pace+=delta
 }
