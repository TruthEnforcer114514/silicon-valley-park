function jabTarget14(){
 if(!connect14)return
 const {q,when}=connect14
 if(q.hp<=0||q.state!=='hit'||q.grabbable===false||q.box||!team.includes(q)||clock-when>235||Math.abs(q.z-y)>42||Math.abs(q.x-x)>344||q.lift>132)return
 return q
}
function catch14(q){
 const want=beat?.throwRequest
 connect14=null
 take12(q)
 session.links++
 if(want)act69.tossNext=true
 tone12(290,570,.056)
}
function tapU14(){
 // 被抱腿时先解围，J 同帧按下也不截走 U。
 if(onLeg12().length){take12(pick12());return}
 const q=jabTarget14()
 if(q){catch14(q);return}
 const b=floorBox14()
 if(b&&(beat?.tried||!beat)){liftBox14(b);return}
 // 在出拳前半格按 U 时等这一拳确认命中，挥空不吸附旁人。
 if(beat){if(!beat.tried)beat.grabRequest=true;return}
 if(queued||keys.has('j')&&!lock69){
   if(!beat){startPunch();beat.grabRequest=true}
   return
 }
 const target=pick12()
 if(target)take12(target)
 else notify12('靠近同排目标，或在拳头命中时按 U',780)
}
// 肩、肘、握点和对手姿势按格换画。循环使用玩家时钟，脱手后交给世界时钟。
const scale15=.8
function prepToss14(){
 if(!carried||carried.hp<=0||['投人','风车'].includes(act69?.kind))return
 if(act69?.kind==='抓举'){act69.tossNext=true;return}
 follow=connect14=null;lock69=keys.has('j')
 start69('风车')
 Object.assign(act69,{d:Infinity,index:-1,turns:0,edge:92,sweepFrame:-1,hitAt:new Map(),moving16:null,label:'起甩'})
 cel69='风-1'
 if(!keys.has('l'))releaseWind15(act69)
}
function releaseWind15(a){
 if(a!==act69||a.kind!=='风车'||!carried)return
 const dir=Number(keys.has('d'))-Number(keys.has('a'))
 if(dir)facing=dir
 const power=Math.min(3,a.turns)
 start69('投人')
 Object.assign(act69,{d:352,level:power,label:'抬膝蓄力',dir:facing})
 cel69='风8';lock69=keys.has('j')
}
// 旋转中保持同一转向，松手再按方向选出手侧。纵向按街道透视减半。
function travelWind16(a,dt){
 const u=Number(keys.has('d'))-Number(keys.has('a')),v=Number(keys.has('s'))-Number(keys.has('w'))
 const k=dt*.286/(Math.hypot(u,v)||1)
 const px=x,py=y
 if(u||v)walkBounded(u*k,v*k*.5)
 a.moving16=(x===px&&y===py)?null:{angle:Math.atan2(y-py,(x-px)*facing)*180/Math.PI}
}
// 判定与这一格的握点、头身姿势一起移动。按经过的动作格去重，跨越第八格不会连扣两次。
function sweepWind16(a){
 if(a.index<0)return
 const [L,U,R,D,dz]=swingArt15.contacts[a.index]
 const left=x+(facing>0?L:-R),right=left+R-L,top=y+U,bottom=y+D
 a.box=[left,top,right-left,bottom-top]
 const level=Math.min(3,Math.floor(a.sweepFrame/8))
 for(const q of free12()){
   if(q.state==='down'||a.sweepFrame-(a.hitAt.get(q.id)??-8)<8)continue
   const [l,t,w,h]=hurt(q)
   if(Math.abs(q.z-y-dz)>50||l>right||l+w<left||t>bottom||t+h<top)continue
   const dir=Math.sign(q.x-x)||Math.sign((left+right)*.5-x)||facing
   a.hitAt.set(q.id,a.sweepFrame)
   a.hits++;session.sweeps16++
   const damage=5+level
   register12(q,damage,'扫开',dir>0?3:2,150+level*16,dir)
   if(q.hp>0&&!(duel?.i===13&&duel.q===q))q.push=dir*(125+level*11)
   if(windImpact17(a,dir,damage))return
 }
}
function windTick15(a,dt){
 if(!keys.has('l')||(carried&&roda01(carried)&&clock-duel.heldAt>=3340)){releaseWind15(a);return}
 travelWind16(a,dt)
 while(a.t>=a.edge){
   const i=a.index=(++a.sweepFrame)%8
   if(i===7){a.turns++;session.turns15++;if(a.turns===3)tone12(750,1110,.066)}
   if(i===0||i===4)whoosh15(Math.min(a.turns,3),.11)
   a.label='风车 '+a.turns+' 圈'
   a.edge+=[83,68,57,51][Math.min(3,a.turns)]
   cel69='风'+i
   if(a.t>=a.edge){sweepWind16(a);if(act69!==a)return}
 }
 sweepWind16(a)
}
function pitchTick15(a){
 const t=a.t
 if(t<62)cel69='风8'
 else if(t<114){cel69='风9';a.label='挥臂'}
 else{
   if(!a.hit){a.hit=true;pitch15(a)}
   cel69=t<174?'风10':t<258?'风11':'风12'
 }
}
function pitch15(a){
 const q=carried;if(!q)return
 const dir=a.dir,level=a.level
 const X=clamp(x+dir*145,86,994),end=clamp(X+dir*[406,545,695,829][level],89,991)
 carried=null;held69=0;a.label=level===3?'满力投球':'投出'
 q.look=-dir;q.v=q.push=q.stun=q.fall=0;q.x=X;q.z=y;q.y=y-53;q.lift=53;q.faceTime=0
 const span=Math.max(172,Math.min(542,Math.abs(end-X)/[.84,1.16,1.54,1.93][level]+42))
 q.throw14={dir,X,end,level,span,hit:new Set()}
 state12(q,'toss');session.pitches++;playSfx23('toss',x/1080);whoosh15(2+level,.19)
 tone12(320+level*48,60,.082);freeze=Math.max(freeze,(19+9*level)*gain(0))
}
function moveToss14(q,dt){
 const t=q.throw14
 const prev=q.x;q.t+=dt
 const v=Math.min(q.t/t.span,1)
 q.x=t.X+(t.end-t.X)*v
 q.lift=53*(1-v*v)+4*v*(1-v)*[35,27,20,15][t.level]
 q.y=q.z-q.lift
 hitFlight19(q,t,prev,t.X)
 if(v>=1){
   q.throw14=null;q.y=q.z;q.lift=0
   register12(q,19+t.level*4,'摔落',1,0,t.dir)
   q.v=q.push=q.fall=0;q.faceTime=0
   if(q.hp>0)stop12(q,'down',710)
   else ground19(q)
   tone12(166,44,.126)
 }
}
function airtime14(q){
 const u=q.t/q.throw14.span
 const i=Math.min(8,Math.floor(u*9))
 // 飞行抛物线连续，动作保持九格。最后两格摊开，直接衔接趴地。
 const c=['tumble','fastball','fastball','fastball','fastball','fastball','fastball','throwArc','stream'][i]
 if(airCels03.has(q)){const a=airCels03.sample(q);return {pose:c,X:q.x,Y:q.y+a.y,r:a.r}}
return {pose:c,X:q.x,Y:q.y+30*clamp((u-.79)/.21,0,1),r:[78,138,219,305,378,453,513,558,622][i]}
}
function motion14(q){
 if(q.state!=='toss')return ''
 const u=q.t/q.throw14.span
 if(u>.94)return ''
 const ink='#fffced',s=q.throw14.level
 const streak=solid12('M-16 -32L-125 -35L-49 -27Z M-38 -9L-170 -10L-35 -4Z M-40 22L-137 26L-28 28Z M-15 40L-78 43L-12 45Z',ink)+solid12('M-20 -22L-103 -25L-20 -19Z M-26 17L-138 18L-29 21Z','#263584')
 return tr(q.x,q.y-76,g('scale('+(q.throw14.dir*(.77+s*.16))+' 1)',streak))
}
// 抛物线的两张独立肢体格使用同一副头脸与衣装。
poses12.throwArc=[[3,-96,9],[6,-137,6],[-45,-30,20,-6,-49],[-23,-13,18,18,-26],[-61,-106,-36,-98],[35,-104,34,-79]]
poses12.throwCurl=[[1,-97,-8],[-8,-130,13],[-26,-29,45,-49,-72],[23,-32,-12,-22,-74],[-47,-86,-34,-58],[36,-76,38,-79]]

// 甩动时手脚在外侧滞后；转近景时收膝而不改变人偶尺寸。
poses12.stream=[[0,-106,0],[-8,-148,3],[-19,-6,-16,-14,-43],[13,-4,7,2,-38],[-33,-42,-39,-72],[28,-49,33,-87]]
poses12.tumble=[[-1,-100,5],[-10,-142,17],[-43,-24,43,-49,-61],[31,-22,34,7,-53],[-58,-81,-33,-74],[46,-65,29,-50]]
poses12.windNear=[[0,-102,-7],[-4,-139,21],[-34,-43,31,-43,-84],[47,-47,53,12,-58],[-55,-108,-40,-79],[41,-91,44,-65]]
poses12.windFar=[[0,-100,-2],[-10,-137,4],[-50,-43,-21,-55,-65],[29,-52,14,-4,-61],[-46,-125,-38,-106],[36,-79,47,-86]]
poses12.fastball=[[0,-95,-4],[-9,-131,22],[-35,-38,-11,-54,-85],[27,-38,17,-5,-60],[-38,-111,-45,-80],[27,-99,48,-80]]
function whoosh15(tier,sec){
 if(parkMuted||!ac||!gain(3)||mute)return
 const d=ac.currentTime,n=Math.ceil(ac.sampleRate*sec)
 const b=ac.createBuffer(1,n,ac.sampleRate),ch=b.getChannelData(0)
 let v=49
 for(let i=0;i<n;i++){v=(v*16807)%2147483647;ch[i]=v/1073741824-1}
 const s=ac.createBufferSource(),f=ac.createBiquadFilter(),a=ac.createGain()
 s.buffer=b;f.type='bandpass';f.frequency.setValueAtTime(250+tier*72,d)
 f.frequency.exponentialRampToValueAtTime(950+tier*190,d+sec*.36)
 f.frequency.exponentialRampToValueAtTime(142,d+sec)
 a.gain.setValueAtTime(.00001,d);a.gain.linearRampToValueAtTime((.31+.035*tier)*gain(3),d+sec*.23);a.gain.exponentialRampToValueAtTime(.001,d+sec)
 s.connect(f);f.connect(a);a.connect(mix23().sfx);s.start();s.stop(d+sec)
}

// 只有成功擦中一个在场角色才结算一次。握住的角色只受反冲，不再触发命中计数、资源、音效、停顿和飞散物。
function windImpact17(a,dir,damage){
 const q=carried
 const loss=q.linked26?0:Math.min(damage,Math.max(0,q.hp-hpFloor30(q)))
 q.hp-=loss;q.hitCount++;q.red08=true
 session.handLoss17+=loss
 a.lossFlash=(a.lastImpact===a.t?a.lossFlash:0)+(q.linked26?damage:loss)
 a.lastImpact=a.t;a.lossUntil=a.t+280
 a.contactCel=a.sweepFrame
 a.contactFace=dir===facing?3:5
 if(q.hp>0)return false
 windKO19(q,a,dir)
 return true
}
// 手上仍沿用甩动的身体格。脸独立走一格冲击、一格留痕，再切回挂泪脸。
function windFace17(q){
 const a=act69
 if(q===carried&&a?.kind==='风车'&&a.contactFace){
   const gap=a.sweepFrame-a.contactCel
   if(gap===0||gap===1)return a.contactFace+gap
 }
 return q.red08?9:0
}


