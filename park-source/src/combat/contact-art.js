;

// 与鲸鲸原画共用一个节拍，末尾定住收拳的脚，手回到起手。
// 冻结、转身、取消、变速破防都不另启一个白龙计时器。
function fistCel08(t){return t<.13?0:t<.31?1:t<.64?2:t<.85?3:0}
function zoomAt09(z){return .46+(z-366)*.00045}
function zoom08(){return zoomAt09(y)}
function rangePair08(q,i){
 if(duel?.i!==13||duel.q!==q||duel.open||behind22(q)||!q.hp||act69||slip||stiff||q.state!=='ready'||!canHit19(q))return false
 const gap=facing*(q.x-x)
 // 只有相向的对拳使用双人接点。绕背和破防后使用真实拳锋。
 if(gap<=0)return false
 if(beat?.block08===q)return true
 if(beat?.aim08===q&&beat.m>>1===i&&beat.dir08===facing){
  return Math.abs(y-q.z)<=45&&gap<=387
 }
 return Math.abs(y-q.z)<=39&&gap<=364
}
function dragonRoll08(m){
 const b=duel
 if(b?.i!==13||!rangePair08(b.q,m>>1)||punchable19().filter(q=>available(m>>1,q)).sort(prefer19)[0]!==b.q)return m
 const side=m%2,groups=[0,1,2]
 const bags=b.palmBags??=[[],[]]
 let bag=bags[side].filter(i=>groups.includes(i))
 if(!bag.length)bag=groups.slice()
 const j=bag.splice(Math.floor(Math.random()*bag.length),1)[0]
 bags[side]=bag
 return 2*j+side
}


// 起手和回收锁脚，接住才分开。拳、掌在两人中心连线的中垂线上相遇。
// 肩和手肘承接场深差，手掌的体量不再跟随初始站距缩小。
const station09=344
function stepPair08(j,f,z,gap,dy){
 const [u,v]=knuckles08[j][2],U=gap/2
 const k=U/(u*z)
 return {slide:0,back:0,point:[-U,v*z+dy],u:U,v:v*z,k,ky:1,b:-184,palm:1,gap,z,j,f}
}
/* palm-station06 */
function startPush09(q){
 const j=beat.m,dir=facing,gap=dir*(q.x-x),at=beat.t,preX=x,preD=q.x
 const hitX=(preX+preD)/2,half=Math.max(300,gap)/2
 // 钉住的是碰前的中点。贴墙时两脚的中点可向空旷侧平移，拳掌仍须接在原点。
 const center=clamp(hitX,(dir>0?109:75)+half,(dir>0?1005:970)-half)
 x=center-dir*half;q.x=center+dir*half
 q.entry04=null
 const snap=stepPair08(j,2,zoom08(),2*half,y-q.y)
 if(center!==hitX){
  snap.u=dir*(hitX-x)
  snap.k=snap.u/(knuckles08[j][2][0]*snap.z)
  snap.point[0]=dir*(hitX-q.x)
 }
 beat.push09={at,hitX,hitY:y+snap.v,dir,gap,snap,preX,preD}
}
function cushion09(age,t){
 const a=clamp(age/30,0,1)
 return (1-(1-a)**2)*(1-ease((t-.55)/.09))
}
function syncPair08(q){
 if(!beat||!rangePair08(q,beat.m>>1))return null
 if(beat.tried?beat.block08!==q:punchable19().filter(a=>available(beat.m>>1,a)).sort(prefer19)[0]!==q)return null
 const j=beat.m,t=beat.t/cycle,f=fistCel08(t)
 if(t>=.85)return null
 const p=beat.push09
 if(!p)return {...stepPair08(j,f,zoom08(),facing*(q.x-x),y-q.y),dir:facing}
 const age=beat.t-p.at,wave=f===2?cushion09(age,t):0
 const back=wave*clamp(p.dir>0?x-109:970-x,0,12)
 const slide=wave*clamp(p.dir>0?1005-q.x:q.x-75,0,12)
 return {...p.snap,f,dir:p.dir,back,slide,age,hitX:p.hitX,hitY:p.hitY}
}
function match09(){
 return duel?.i===13&&beat?syncPair08(duel.q):null
}
function whaleBase09(){
 const h=match09()
 return x-(h?h.dir*h.back:0)
}
function reach09(h,art,mark=false){
 const {k,ky,b}=h,ty=470+b
 if(mark&&h.f===2){
  const [u,v]=knuckles08[h.j][2],s=clamp(k,.875,1)
  return '<g data-fist09="1" transform="translate('+(228+k*u)+' '+(470+v)+') scale('+s+') translate('+(-228-u)+' '+(-470-v)+')">'+art+'</g>'
 }
 return `<g ${mark?'data-fist09="1" ':''}transform="translate(228 ${ty}) scale(${k} ${ky}) translate(-228 ${-ty})">${art}</g>`
}
function pairArm09(h,body,arm,front,hand,fx,back){
 if(!h)return body+arm+front+hand+fx+back
 const palm=reach09(h,hand+back,true)
 const motion=h.f===1&&h.j===2?g('translate(405 0) scale(.83 .93) translate(-405 14)',fx):fx
 const depth=clamp((h.gap-44)/168,.19,1)
 const emphasis=h.f===1&&depth<1?g('translate(0 296) scale(1 '+depth+') translate(0 -296)',motion):motion
 // 在袖根处改变前臂长度。肩接缝跟随原画裁切线，不随距离裂开。
 const root=h.j%2?346:h.j===4&&h.f===2?300:365
 const u=knuckles08[h.j][2][0],k=clamp((h.u/h.z-root+228)/(u-root+228),.22,1.55)
 const sleeve=g('translate('+root+' 0) scale('+k+' 1) translate('+(-root)+' 0)',arm)
 return body+sleeve+front+palm+reach09(h,emphasis)
}
function defend08(q,p,h,chant=false){
 const actor={...q,look:-h.dir,walk:false,guard05:'拳',punch05:h.j,catch08:h.point,
  size09:h.palm,short09:clamp((209-h.gap)/116,0,1),chant09:chant,mouth05:chant?q.mouth05:0}
 return `<g data-meet="${h.j}" data-time="${h.f}">${draw05(actor,p,'guard',h.f,0)}</g>`
}
// 只有接点出火星。高挑、横拨和直推的火花按各自的受力方向分叉。
function glint08(j,age=0,k=1){
 const d=j>=4?-66:j===2?24:j===3?-21:j?8:-6
 const ink='#231631',sun='#ffc534',white='#fffbe8',cyan='#7ff7f0'
 const P=(d,c,w=1.8)=>fxPath05(d,c,ink,w),E=fill13
 const small=clamp(.64+.36*k,.68,1)
 const f=age<9?0:age<29?1:2
 const hit=P('M-4 -8L-21 -28L-10 -24L-10 -43L2 -21L9 -29L5 -11L18 1L8 4L15 20L7 16L10 36L-4 16L-11 23L-7 8L-20 1Z',sun,2)+E('M-2 -7L-13 -22L-5 -16L-7 -30L1 -12L5 -16L3 -6L12 0L4 2L8 12L4 10L6 23L-2 10L-6 14L-4 4L-12 1Z',white)
 const half=(a,b)=>g(`scale(${a})`,b)
 const arc=f===1?
   P('M-4 -13Q-14 -20 -20 -44L-12 -38L-16 -58Q-6 -46 -4 -31L1 -39Q-3 -28 2 -15Z',sun)+
   E('M-13 -36L-14 -46Q-6 -34 -4 -20Z',white)+P('M7 -17Q22 -31 19 -47Q28 -29 7 -17Z',white,1.5)+P('M-24 -27L-35 -35L-29 -25Z',cyan,1.4):
   P('M-11 -40L-23 -64L-15 -58L-17 -71Q-8 -61 -11 -40Z',sun,1.5)+P('M17 -33Q24 -41 24 -57Q31 -41 17 -33Z',white,1.5)+P('M-35 -41L-45 -52L-38 -49Z',cyan,1.2)
 const art=f?arc+half(-.84,arc)+(f===1?E('M-5 0L-1 -15L4 -3L12 0L2 4L1 16L-2 5L-12 1Z',white):''):hit
 return `<g data-impact="palm" data-kick="${f}">`+g(`rotate(${d}) scale(${small})`,art)+'</g>'
}
function pair08(j,f,look=-1,age=0,gap=344){
 if(f>=2)gap=Math.max(gap,station09)
 const z=.46,h=stepPair08(j,f,z,gap,0),p=cast05.get(21),wave=f===2?cushion09(age,.31+age/180):0
 const X=-gap/2,D=X+gap+12*wave,A=X-12*wave
 const q={id:101,id05:21,role:p.role,outfit:p.outfit,hp:60,look:-1,box:false,state:'ready',z:346,y:346,x:D}
 const hero=tr(A,0,g('scale('+(z/.455)+') translate(38 0)',whaleClip05('punch',j*4+f,h)))
 const other=tr(D,0,g('scale('+scale15+')',defend08(q,p,{...h,j,f,dir:1})))
 return g('scale('+(-look*.823)+' .823)',oval12(A,0,67,6,'#29164532')+oval12(D,0,49,5,'#29164532')+hero+other+(f===2?tr(X+h.u,h.v,glint08(j,age,h.palm)):''))
}

;

// 先取有本体登场的四个家族。其余角色按场内身份与选角簿衣装缩绘，衣片共用原有动作锚点。
;(()=>{
 const base=leadClothes05
 const ink='#0c091e',paper='#fffdf3',navy='#253057',black='#241d37',gold='#ffcd60'
 const P=(d,c,w=2.6)=>edge13(d,c,ink,w),F=fill13,L=limb13,E=(x,y,r,c,w=1.8)=>oval13(x,y,r,r,c,ink,w)
 // 外衣、前襟、里色、细节、裙长、领型
 const designs={
  2:[black,'#39304c','#721f55','#ff86a3',65,'robe'],
  4:['#302037','#201931','#962537','#ffbc59',64,'gothic'],
  5:[navy,paper,'#67bed4','#f9705d',50,'race'],
  6:['#303765','#f9f7ff','#adafea',gold,66,'moon'],
  7:[black,paper,'#514661',paper,62,'fox'],
  8:[paper,'#f9f5ff','#bbb9db',black,60,'fox'],
  9:['#4a58ce',paper,'#73e0ef','#a88aff',51,'seed'],
  10:['#4a58ce',paper,'#73e0ef','#a88aff',51,'seed'],
  13:['#332e4c','#777990','#504867',paper,62,'panel'],
  14:['#655191','#f5eaff','#b59efa','#9a67f3',57,'ghost'],
  15:[black,'#483963','#282749','#ef7382',56,'panel'],
  16:['#265193',paper,'#59dfbc','#ff8582',50,'ribbon'],
  17:[navy,paper,'#529690','#78e7bd',52,'utility'],
  18:['#21655d',paper,'#3e9d88',gold,55,'utility'],
  19:['#bd5330',paper,'#ffb74f',gold,55,'utility'],
  20:['#452e74','#686399',black,'#8cecd7',54,'utility'],
  24:['#245b54',paper,'#54bb8d',gold,55,'utility']
 }
 designs[25]=designs[5]
 const cache=new Map()
 const brooch=(shape,c)=>shape==='moon'?P('M-2 -9Q-4 4 8 0Q3 11 -5 6Q-13 0 -2 -9Z',gold,1.65):
 shape==='gothic'?L('M-6 -6L6 6M-6 6L6 -6',gold,3.1):shape==='fox'?L('M-4 -4H4L-4 4H4',c,2.35):
 shape==='panel'?P('M-6 -5L0 -8L6 -5V4L0 8L-6 4Z',c,1.6)+F('M-5 -4L0 -1L5 -4L0 2V7Z',ink):
 shape==='robe'?L('M-8 -5H8M0 -8V6M-5 6H5',c,1.8)+F('M-8 -4L-12 2H-4ZM8 -4L4 2H12Z',gold):E(0,0,4.2,c,1.5)
 function make(id,pose,face){
  const [coat,front,shade,trim,h,type]=designs[id]
  const shift=/walkA|walkB|wind|take|guard/.test(pose)?-3:/walkC|walkD|enter|live/.test(pose)?4:face>0?5:0
  const y=pose==='flat'?h-8:h,a=-34+shift,b=34+shift
  const tailored=['moon','fox','gothic','robe'].includes(type),sport=['seed','race','ribbon'].includes(type)
  const fore=type==='fox'&&id===8?paper:front,band=type==='fox'&&id===8?navy:coat
  const inset=type==='gothic'?shade:fore
  // 下摆先铺暗色里衬，开衩和侧片随膝盖决定朝向。
  let suit=P(`M-17 27L${a} ${y-7}Q${shift} ${y+5} ${b} ${y-7}L17 27Z`,coat)
    +P(`M-10 28L${shift-21} ${y-4}Q${shift} ${y+3} ${shift+20} ${y-4}L10 28Z`,inset,2)
    +F(`M-6 33L${shift-16} ${y-5}L${shift-8} ${y-4}ZM7 35L${shift+9} ${y-4}L${shift+14} ${y-5}Z`,shade)
    +L(`M${a+4} ${y-11}Q${shift-21} ${y-7} ${shift-18} ${y-7}M${b-4} ${y-11}L${shift+19} ${y-7}`,trim,2)
  if(tailored)suit+=F(`M-19 31L${a} ${y-8}L${shift-17} ${y-16}L-11 33ZM18 32L${b} ${y-8}L${shift+17} ${y-16}L11 33Z`,coat)
    +L(`M${a+1} ${y-8}L${shift-17} ${y-16}L-12 34M${b-1} ${y-8}L${shift+17} ${y-16}L12 34`,ink,2.1)
  if(type==='gothic')suit+=L(`M-10 35L${shift-16} ${y-18}M10 35L${shift+16} ${y-18}`,gold,1.6)
  if(type==='ghost')suit+=P('M-23 25L-31 49Q-26 59 -19 51Q-11 66 -3 53Q7 65 14 52Q25 60 32 47L20 20Z',fore,2.3)
  suit+=P('M-18 -4Q-26 2 -21 16L-17 30L-20 35Q0 41 20 35L17 27L22 5Q19 -6 11 -6Z',fore)
    +F('M-20 4L-8 18L-10 31L-17 28ZM20 4L8 18L10 31L17 28Z',coat)
    +P('M-18 27Q-2 31 18 27L20 35Q-1 40 -19 35Z',band,1.8)
  if(type==='moon')suit+=P(`M9 32L21 32L19 49L14 53L8 47Z`,navy,1.7)+L('M12 37V46M17 37L13 41L17 46',paper,1.5)
  if(type==='race')suit+=F('M-17 29H-11V34H-17ZM-6 30H1V35H-6ZM7 30H13V35H7Z',paper)
  if(sport)suit+=L(`M-18 33L${a+2} ${y-6}M18 33L${b-2} ${y-6}`,shade,3)
  if(type==='utility')suit+=P('M-15 15L-10 5V17H10V5L15 14V30H-15Z',coat,1.7)+L('M-8 23H8',trim,2.2)
  let collar=P('M-20 -3L-9 -5L0 7L10 -5L21 0L0 19Z',band,2.3)
  if(tailored)collar+=P('M-3 14Q-16 3 -16 12L-14 20L-4 17L-9 25L-2 23L1 17L8 26L12 24L5 16L14 20L17 9Q15 5 3 13Z',id===4?'#ab2e44':band,1.65)
  if(type==='ghost')collar+=P('M-25 1Q-11 -10 0 4Q10 -10 25 1L32 33L14 29L0 21L-21 34L-33 28Z','#d9cafe')+E(-6,15,2.3,ink,1)+E(6,15,2.3,ink,1)
  else collar+=tr(0,15,brooch(type,trim))
  const shoe=P('M-15 3Q-14 -5 -6 -6L6 -9Q13 -5 11 5Q-1 8 -15 5Z',band)+L('M-12 2Q0 5 9 2',trim,1.8)
  const cuff=P('M-10 -6Q0 -4 10 -6V5Q1 8 -10 5Z',band,2)+L('M-8 0H8',trim,1.7)
  const sleeve=({base,pin})=>base+pin(.76,cuff)
  const parkSleeve=(base,side,k,sx,sy,ex,ey,x,y)=>base+turn12(x+.26*(ex-x),y+.26*(ey-y),Math.atan2(ex-x,y-ey)*180/Math.PI,cuff)
  return {lead05:true,torso:()=>`<g data-dress="${type}-${id}">${suit}</g>`,accessory:()=>collar,arm:tailored&&id!==4?paper:coat,leg:sport||id===6||id===8?paper:navy,foot:()=>shoe,sleeve,parkSleeve}
 }
 leadClothes05=function selectFamily(q,pose,face,S){
   const a=base(q,pose,face,S)
   if(a.lead05)return a
   const id=q.id05||Number((q.outfit||'').slice(1))
   if(!designs[id])return a
   const key=[id,pose,face].join(':')
   if(!cache.has(key))cache.set(key,make(id,pose,face))
   return {...a,...cache.get(key)}
 }
})()

;
