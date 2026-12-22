// 归零与触地分开。出手时活人优先，只有玩家本人的拳、肘和鲸尾可以追加空中表演。
// 不把零血目标送回 free12，抓取、转抓、风车、箱子和增援都不会把它当成活人。
// 触地由 ground19 一处确认，离手、起飞的第一格和落地前的最后一格都可受击。
const inAir19=q=>q.state==='out'&&!q.landed19
const canHit19=q=>q.state!=='down'&&!q.landed19&&(live12(q)||inAir19(q)||(q.state==='toss'&&q.throw14!=null))
const punchable19=()=>team.filter(canHit19)
const prefer19=(a,b)=>Number(!a.hp)-Number(!b.hp)||Math.abs(a.x-x)-Math.abs(b.x-x)
function ground19(q){
 if(!q.landed19&&q.id05!==36)playSfx23('floor',q.x/1080,q.id05===21||roda01(q)?1.3:1)
 if(roda01(q)){duel.knocked=false;duel.open=false}
 q.landed19=true;q.grabbable=false
 q.fall17=q.throw14=null
 q.v=q.push=q.lift=q.stun=q.fall=q.faceTime=q.glint=0
 q.y=q.z;q.face=-1;q.walk=false
 if(duel?.i===15&&duel.q===q)landHope09(q);else q.x=clamp(q.x, q.look>0?80:106,q.look>0?974:1000)
}
// 命中已经归零的空中目标，只改变姿态与惯性。无掉落、资源、击倒、追击或转抓。
function juggle19(q,kind,m,force,dir){
 if(duel?.i===15&&duel.q===q)return
 if(!inAir19(q))return
 const d=q.fall17
 if(d){
   q.lift=Math.max(2,q.z-d.gy-62)
   q.v=d.rise-gravity*q.t/1000
   q.push=0;q.fall17=null
 }
 q.look=-dir;q.face=m;q.hitCount++;q.t=0;q.faceTime=100
 q.v=kind==='拳'?Math.min(650,Math.max(40,q.v*.45)+Math.sqrt(2*gravity*liftValues[m])):force
 q.push=dir*(kind==='下拍'?110:kind==='肘击'?940:395)
 q.y=q.z-q.lift
 impact04(q.x,q.y-118*scale15,m>>1,dir,false,false,true);freeze=Math.max(freeze,(remaining?5:13)*gain(0))
 sound(m>>1)
}
// 释放后沿用投人的出手轨迹和碰撞规则，起点取最后一格的握点。每个路人只结算一次。
function throwKO19(q,d,dir,level,exclude){
 d.level=level;d.dir=dir;d.hit=exclude
 d.rise=326+level*38
 d.span=1000*(d.rise+Math.sqrt(d.rise*d.rise+2*gravity*Math.max(0,q.z-25-d.y0)))/gravity
 d.dest=clamp(d.x0+dir*(355+level*70),106,974)
 d.gy=d.y0
 const sign=d.rot<0?-1:d.rot>0?1:dir*d.mirror
 d.targetRot=sign*90
 q.look=sign*d.mirror
 q.x=d.x0;q.lift=Math.max(1,q.z-d.gy-28);q.y=q.z-q.lift
 q.v=q.push=q.stun=q.fall=q.faceTime=0
 q.fall17=d;q.throw14=null;q.grabbable=false
 state12(q,'out')
 carried=null;held69=0;follow=connect14=null
 session.pitches++;session.auto19++
 lock69=keys.has('j')
 whoosh15(2+level,.17)
}
// 普通抓取松手时，让零血角色从当前后领位置自然落地。无出手力、撞人结算或拾取资格。
function dropGrip20(q){
 const node=$('actor').querySelector('[data-held="'+q.id+'"] [data-outfit]')
 const at=node?.getCTM(),scene=$('scene').getCTM()
 const point=at&&scene?new DOMPoint(11,-105).matrixTransform(scene.inverse().multiply(at)):null
 const x0=point?.x??x+facing*132,y0=point?.y??y-150
 const height=Math.max(1,y-25-y0)
 q.x=x0;q.z=y;q.lift=height;q.y=y-height;q.look=-facing
 q.grabbable=false;q.fall=q.v=q.push=q.faceTime=q.stun=0
 q.throw14=null;follow=connect14=null
 q.fall17={grip20:true,layer:1,mirror:facing,x0,y0,gy:y0,rise:0,
   dest:clamp(x0+facing*10,106,974),span:1000*Math.sqrt(2*height/gravity)}
 state12(q,'out')
}
function windKO19(q,a,dir){
 const d=swingArt15.anchor(a.index);d.face=a.contactFace
 q.z=clamp(y+swingArt15.contacts[a.index][4]*.45,267,418)
 // 同一圈刚撞过的人不再吃一次投掷伤害。
 const recent=new Set([...a.hitAt].filter(([,n])=>a.sweepFrame-n<8).map(([id])=>id))
 session.kills++;session.breaks17++
 throwKO19(q,d,dir,Math.min(3,a.turns),recent)
 start69('脱手')
 Object.assign(act69,{lostIndex:a.index,d:158,label:'甩出'})
 cel69='风'+a.index
}
function moveKO19(q,dt){
 const d=q.fall17,prev=q.x
 q.t+=dt
 const u=Math.min(1,q.t/d.span),t=u*d.span/1000
 q.x=d.x0+(d.dest-d.x0)*u
 d.gy=d.y0-d.rise*t+gravity*t*t*.5
 q.lift=Math.max(0,q.z-d.gy-25);q.y=q.z-q.lift
 if(!d.grip20&&Math.abs(q.x-d.x0)>24)hitFlight19(q,d,prev,d.x0)
 if(u>=1)ground19(q)
}
function hitFlight19(q,d,prev,origin){
 for(const a of free12()){
   if(a===q||a.state==='down'||d.hit.has(a.id)||Math.abs(a.z-q.z)>46||a.lift>q.lift+102||d.dir*(a.x-origin)<-62)continue
   if(a.x<Math.min(prev,q.x)-78||a.x>Math.max(prev,q.x)+78)continue
   d.hit.add(a.id)
   register12(a,20+d.level*3,'撞飞',d.dir>0?3:2,523+38*d.level,d.dir)
   session.bumps++
 }
}
function dropArt17(q){
 if(roda01(q)&&q.fall17?.grip20){const d=q.fall17,t=q.t/d.span;return tr(q.x,d.gy+25+38*(1-t),g('scale('+d.mirror*scale15+' '+scale15+')',cel02('loft',t<.45?0:t<.9?1:2)))}
 const d=q.fall17,p=Math.min(1,q.t/d.span)
 if(d.grip20){
   // 只切姿态，重心按世界时间下落。最后一格仍悬空，躺平格只由地面层绘制。
   const [pose,angle,pivot]=p<.24?['held',0,11]:p<.49?['tumble',-15,7]:p<.74?['tumble',-37,0]:p<.9?['stream',-56,-9]:['stream',-72,-21]
   if(airCels03.has(q))return '<g data-agent="'+q.id+'" data-drop-body="true" data-pose="'+pose+'" data-face="-1">'+tr(q.x,d.gy,g('scale('+d.mirror+' 1) scale('+scale15+')',airCels03.grip(q,p)))+'</g>'
   const art=agentView13(q,pose,-1)
   return '<g data-agent="'+q.id+'" data-drop-body="true" data-pose="'+pose+'" data-face="-1">'+tr(q.x,d.gy,g('scale('+d.mirror+' 1) rotate('+angle+') scale('+scale15+') translate('+(-pivot)+' 105)',art))+'</g>'
 }
 const f=q.t<62?d.face:q.t<121?d.face+1:-1
 const pose=q.t<96?d.pose:p<.7?'tumble':'stream'
 const k=Math.min(7,Math.floor(8*p))
 const rot=d.rot+(d.targetRot-d.rot)*[0,.28,.62,.86,1,1,1,1][k]+Math.sign(d.targetRot)*[0,0,27,117,214,316,360,360][k]
 if(airCels03.has(q))return '<g data-agent="'+q.id+'" data-drop-body="true" data-pose="'+pose+'" data-face="'+f+'">'+tr(q.x,d.gy,g('scale('+d.mirror+' 1) scale('+scale15+')',airCels03.fall(q,d,k)))+'</g>'
 const art=agentView13(q,pose,f)
 return '<g data-agent="'+q.id+'" data-drop-body="true" data-pose="'+pose+'" data-face="'+f+'">'+tr(q.x,d.gy,g('scale('+d.mirror+' 1) rotate('+rot+') scale('+scale15+') translate(-11 105)',art))+'</g>'
}
// 贴地后只绘制一次，与活动角色按落点排序。换皮时单独替换，换场清空。
function drawFloor19(q){
 if(q.floorNode19?.parentNode===$('floor19')&&q.floorOutfit19===q.outfit)return
 const n=q.floorNode19||document.createElementNS('http://www.w3.org/2000/svg','g')
 n.id='fallenInk30-'+q.id
 n.setAttribute('data-agent',q.id);n.setAttribute('data-face','-1');n.setAttribute('data-pose','flat')
 n.innerHTML=oval12(q.x,q.z+1,86*scale15,6.4,'#18345830')+tr(q.x,q.z,g('scale('+(-q.look*scale15)+' '+scale15+')',agentView13(q,'flat',-1)))
 q.floorOutfit19=q.outfit;q.floorNode19=n
 if(!n.parentNode)$('floor19').appendChild(n)
 newFloor30=true
}


// 可拾取的地面物有自己的位置。持有和离手由状态交接，舞台上的同一个箱子只画一次。
let drops14=[],connect14=null
function drop14(X,Z,dir,hand=false){
 const origin=clamp(X,60,1020)
 const dest=hand?origin:clamp(origin+dir*77,68,1012)
 drops14.push({x:origin,z:clamp(Z+13,267,427),origin,dest,dir,age:0,hand})
 if(practice12()&&drops14.length>4)drops14.shift()
 session.drops++
 tone12(235,99,.095)
}
function stepDrops14(dt){
 for(let b of drops14){
  let t=b.age;b.age=Math.min(560,t+dt)
  const f=Math.min(1,b.age/390)
  b.x=b.origin+(b.dest-b.origin)*(1-(1-f)**1.38)
  if(t<390&&b.age>=390)tone12(152,45,.113)
 }
}
function floorBox14(){
 if(held69||onLeg12().length)return
 const score=b=>Math.abs(b.x-x)+Math.abs(b.z-y)*2
 return drops14.filter(b=>Math.abs(b.z-y)<=49&&Math.abs(b.x-x)<166).sort((a,b)=>score(a)-score(b))[0]
}
function boxes14(front){
 if(!drops14.length)return ''
 let art=''
 for(const b of drops14){
   if((b.z>y+4)!==front)continue
   const f=Math.min(1,b.age/390),r=Math.max(0,(b.age-390)/170)
   const arc=(b.hand?67:37)*(1-f)+38*4*f*(1-f)+10*4*r*(1-r)
   const a=b.dir*(f<1?-32*Math.sin(Math.PI*f):8*Math.sin(Math.PI*r))
   art+=oval12(b.x,b.z,60,8,'#23396239')+'<g data-drop="true">'+turn12(b.x,b.z-35-arc,a,crate69)+'</g>'
 }
 return art
}
function liftBox14(b){
 drops14.splice(drops14.indexOf(b),1)
 if(Math.abs(x-b.x)>14)facing=Math.sign(b.x-x)
 held69=2;boxOwner=null;follow=connect14=null;session.pickups++
 start69('抓举');cel69='俯身';stride=0
 // 保留按住 J 连打的习惯，但捡箱后要重新按 J 才投出。
 lock69=keys.has('j')
 notify12('接住算力箱　·　J 投出');tone12(350,855,.095)
}
