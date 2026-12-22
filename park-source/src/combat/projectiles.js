const cast05=new Map(window.parkCast05.map(p=>[p.id,p]))
let castIds05=[]
const boss05=id=>id===35||id===21||id===36
const grid05=(t,d)=>clamp(Math.floor(4*t/Math.max(1,d)),0,3)
const def05=new Map()
function action05(q,role){
 const p=cast05.get(q.id05),def=attacks12[role]
 if(!p||role!==p.role||!def)return def
 if(!def05.has(p.id)){
  const a={...def,wind:p.wind,speed:({6:.52,14:.47,29:.58,2:.55,23:.62})[p.id]||.49}
  if(p.id===35)Object.assign(a,{live:214,walk:.30,end:750})
  if(p.id===21)Object.assign(a,{wind:670,live:178,end:305})
  if(p.id===36)Object.assign(a,{live:360,walk:.197})
  def05.set(p.id,a)
 }
 return def05.get(p.id)
}
function street05(id,f,look){if(id===21)return w6Art.raw({look},'rest',0);
 const p=cast05.get(id)
 if((id===35||id===11)&&typeof twinCatStreet06==='function')return `<g data-cast="${id}" data-phase="street" data-frame="${f}">${twinCatStreet06(p,f,look)}</g>`
 if(typeof streetArt05!=='function')return parkFight.portrait(id,p.role,p.outfit,'rest',look,0)
 return `<g data-cast="${id}" data-phase="street" data-frame="${f}">${streetArt05(p,f,look)}</g>`
}
function draw05(q,p,phase,f,face){
 let art=''
 if(boss05(p.id)){
  if(typeof bossArt05==='function')art=bossArt05(q,p,phase,f,face)
 }else if(typeof enemyArt05==='function')art=enemyArt05(q,p,phase,f,face)
 if(!art)return ''
 return `<g data-cast="${p.id}" data-phase="${phase}" data-frame="${f}">${art}</g>`
}
function actor05(q,pose,face){
 if(q.throw14&&q.state==="toss"&&airCels03.has(q))return airCels03.toss(q)
 if(q.ticket30&&q.kind==='call'&&['wind','live','recover'].includes(q.state)){
   const d=action05(q,'call'),f=grid05(q.t,q.state==='recover'?q.until:d[q.state])
   return '<g data-ticket30="'+q.id05+'">'+draw05({...q,id05:37},cast05.get(37),q.state,f,face)+'</g>'
 }
 if(q.backup27&&q.hp>0&&q!==carried&&['wind','live','recover'].includes(q.state)&&q.kind){
    const a=cast05.get(q.art02),d=action05(q,q.kind)
    const phase=q.state,f=grid05(q.t,phase==='recover'?q.until:d[phase])
    const art=draw05({...q,id05:q.art02},a,phase,f,face)
    if(art)return art
 }
 if(roda01(q))return rodaArt01(q,pose,face)
 if(emptyApricot09(q))return limpApricot09(q,pose,face)
 if(q.hp>0&&muted09(q)&&q!==carried&&q.state==='ready')return stunnedArt09(q)
 if(q.idle27&&!q.hitCount&&!q.kind&&q.state==='ready'&&!q.walk&&(!q.place26||world<20)){
   return g('scale('+q.idle27.look*q.look+' 1)',q.idle27.ink)
 }
 const p=cast05.get(q.id05)
 const fine=(z,t,d)=>q.id05===36?{...q,ink36:clamp(Math.floor(t*c36frames[z].length/Math.max(1,d)),0,c36frames[z].length-1)}:q,raw=()=>agentView13(q,pose,face)
 // 按受身时钟逐格画，避免通用倒地缓存固定在第一格。
 if(q.id05===36&&q.state==='down'&&q.hp>0&&q!==carried)return kneelApricot09(q.t,q.look)
 if(p&&q.state==='latch'&&q.latchAt05+q.t<attacks12.leg.live)return draw05(q,p,'live',grid05(q.t+q.latchAt05,attacks12.leg.live),0)||raw()
 if(!p||q.hp<=0||q.state==='toss'||q===carried||q.state==='latch'||q.fall17)return raw()
 if(duel?.q===q){
  const b=duel,age=clock-b.stamp,dt=clock-b.mirror
  if(b.i===13)return dragonStateArt05(q,p)||raw()
  if(b.open&&age<(b.i===15?800:285)&&q.lift<16)return draw05(fine('break',age,800),p,'break',grid05(age,b.i===15?800:285),face)||raw()
  if(!b.open&&b.i===15&&q.mirror05==='ring'&&dt<955)return draw05(fine('ring',dt,955),p,'sync',grid05(dt,955),face)||raw()
  if(!b.open&&clock-b.parry<165)return draw05(fine('guard',clock-b.parry,165),p,'guard',grid05(clock-b.parry,165),face)||raw()
  if(b.chase30&&q.state==='ready'&&!q.walk){
    const age=clock-b.chase30.at
    if(age<126)return draw05({...fine('speed',age,126),mirror05:'speed'},p,'sync',grid05(age,126),face)||raw()
  }
 }
 const phase=q.recover05?'recover':q.state
 if(phase==='recover'&&q.id05===36&&duel?.i===15&&q===duel.q&&q.connected09&&!duel.open&&!muted09(q)){
   return draw05(fine('guard',q.t,q.until),p,'guard',grid05(q.t,q.until),face)||raw()
 }
 if(running05(q)){const v=readArm05(q.chain05,q.t);if(v)return armBody05(q,v)}
 // 让腕足先落地再把重量交还给双脚，保留八张蓄力稿和原命中窗口。
 const landing=q.id05===36&&phase==='wind'&&q.carryAt09!=null&&(q.landing30||Math.abs(world-q.t-q.carryAt09)<1)
 if(landing&&q.t<114)return apricotDraw05(q,'carry',15+Math.floor(q.t/38),0)
 if((phase==='wind'||phase==='live'||phase==='recover')&&(q.kind===p.role||q.kind==='punch'&&['call','shield'].includes(p.role))){
  const def=action05(q,q.kind)
  const f=grid05(q.t,phase==='recover'?q.until:def[phase])
  return draw05(fine(phase,q.t-(landing?114:0),phase==='recover'?q.until:def[phase]-(landing?114:0)),p,phase,f,q.recover05?0:face)||raw()
 }
 if(q.id05===36&&!face&&q.state==='ready'){
  const f=landing09(q)
  if(f>=0)return apricotDraw05(q,'carry',f,0)
  return apricotDraw05(q,'idle',[520,975,1355,1409,1493,1659,1845].filter(t=>t<=world%2080).length,0)
 }
 return raw()
}
// 排演使用正式动作绘制器，样本状态独立于实战。
function sample05(id,phase,f,look=-1){
 const p=cast05.get(id)
 if(phase==='street')return street05(id,f,look)
 const second=phase.startsWith('bare')
 if(second)phase=phase.slice(4)
 const q={id:80+id,id05:id,role:p.role,kind:p.role,outfit:p.outfit,look,state:phase,hp:60,max:60,age:840,lift:0,pace:0,x:540,y:346,z:346,t:f*100,box:p.role==='shield',mirror05:phase==='ring'?'ring':'speed'}
 if(id===21){
  q.walk=phase==='pace'
  q.mouth05=[2,3,1,0][f]
  if(phase==='down')return draw05(q,p,'down',f,-1)||agentView13(q,'flat',-1)
  if(/^punch[0-5]$/.test(phase)){q.punch05=+phase.slice(-1);phase='guard'}
  if(['拳','挑升','下拍','回旋','冲旋','震禅','霸拳'].includes(phase)){q.guard05=phase;phase='guard'}
  if(phase==='wind')phase='pace'
  else if(phase==='live')phase='guard'
  else if(phase==='recover')phase='sync'
 }
 if(second){q.box=false;q.called=true;q.kind='punch'}
 // 排演的普通受击以跪地收束，终场落地另取实战每格的中点，避免整帧边界舍入。
 if(id===36&&phase==='hope'){
  const n=stumble09.times.length-1
  const pre=f<n,ms=pre?stumble09.times[f]-stumble09.ground:(f-n+.5)*1000/24
  return tr(stumble09.travel-stumble09.pose(Math.min(n,f)),0,hopeApricot09(ms,look))
 }
 if(id===36&&phase==='hurt'&&f===3)return kneelApricot09(155,look)
 if(phase==='hurt')return agentView13(q,['hitA','hitB','loft','flat'][f],[1,2,9,-1][f])
 return draw05(q,p,phase==='ring'?'sync':phase,f,0)||agentView13(q,'rest',0)
}
// 五种飞行道具取代统一显卡。投掷与反弹仍由战斗引擎的同一实体负责。
function projectile05(s){
 const p=cast05.get(s.owner05)
 if(!p)return ''
 const line='#11152d',c=s.home?'#81f8ef':p.ink
 const shape=(d,fill,w=2.4)=>`<path d="${d}" fill="${fill}" stroke="${line}" stroke-width="${w}"/>`
 const paper=shape('M-22 -15H12L22 -5V14H-22Z','#fffbe5')+shape('M12 -15V-5H22Z',c,1.5)
 const paths={
   6:paper+shape('M-16 -10V10M-10 -5H7M-10 1H14M-10 7H8','none',1.8),
   14:shape('M-23 -15H23V16H-23Z',c)+shape('M-19 11V-8H19V11Z','#fffdf4',1.6)+shape('M-17 9L-5 -3L3 4L9 -1L17 9Z','#608aba',1),
   29:shape('M-25 -1L-11 -14H23V14H-11Z',s.home?'#81f8ef':'#ffcc58')+shape('M-16 0h3M-5 -8V8M0 -8V8M8 -8V8M15 -8V8','none',3),
   2:shape('M-16 -20H16V20H-16Z',s.home?'#81f8ef':'#df2843')+shape('M-11 -15H10V-12H-11Z','#ffaf70',0),
   23:shape('M-18 -15H18V8L10 15H-18Z',s.home?'#81f8ef':'#3159c2')+shape('M-15 -6H15V-13H-15Z','#ffcf4f',1.1)+shape('M-9 -6V-13M-3 -6V-13M3 -6V-13M9 -6V-13','none',1.4)
 }
 return paths[p.id]||''
}

// 外围特效按格换形。不在主角或受击角色脸上叠满屏闪光。
const fxPath05=(d,c,stroke='none',width=2)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${width}"/>`
function ring05(X,Y,t,inverse){
 const f=Math.floor(t/58)
 // 命中后仅留爆发粒子。蓄力时不显示脚下收圈、朝向或计时标记。
 if(t<900||f>19)return ''
 const r=[60,132,215,264,295][f-15],h=r*.26,c=inverse?'#ffab62':'#80ebff'
 let v=''
 for(let j=0;j<8;j++){
  const a=(j*45+f*9)*Math.PI/180,u=Math.cos(a),w=Math.sin(a)
  const tail=12
  v+=fxPath05(`M${u*r} ${w*h}l${u*19-3} ${w*12+tail}l${5-u*13} ${-tail-w*9}Z`,j%3?c:'#fff9dd','#16305d',1.3)
 }
 return tr(X,Y-6,v)
}
function floor05(){
 let a=''
 const b=duel,q=b?.q
 if(act69?.kind==='家传')a+=ring05(x,y,act69.t,false)
 if(b?.i===15&&!b.open&&q.mirror05==='ring')a+=ring05(q.x,q.z,clock-b.mirror,true)
 for(const u of team){
   if(roda01(u))continue;
  if(!u.id05||u.hp<=0||u===carried||u.state!=='live'||!['dive','leg','shield'].includes(u.kind))continue
  const f=grid05(u.t,action05(u,u.kind).live),length=[20,62,91,33][f],col=cast05.get(u.id05).ink
  let tails=fxPath05(`M-28 0l${-length} -8L-41 -9ZM-56 -15l${-length*.85} -18L-76 -21Z`,col,'#131831',1.8)
  if(f>=2)tails+=fxPath05('M-91 -5q-22 -5 -24 -15q-13 2 -12 9q-19 7 -21 -10q-13 21 25 20Z','#fff7da','#2e2745')
  a+=tr(u.x,u.z,g('scale('+u.look+' 1)',tails))
 }
 if(b?.chase30)launchChase30(q,b.chase30)



 if(b?.cashSide09)paintCash09(clock-b.cashAt09,b.cashSide09)
 return a
}
function signals05(){
 let v=castArt09()+pushStars03()
 if(trialTarget05&&trialMark05>=0&&clock-trialMark05<480){
  const q=trialTarget05,f=Math.floor((clock-trialMark05)/60)
  for(let i=0;i<6;i++){
   const a=(i*59-16)*Math.PI/180,r=61+f*9
   v+=tr(q.x+r*Math.cos(a),q.y-101+r*.8*Math.sin(a),g(`rotate(${i*61+f*14}) scale(${f<5?1:(8-f)/3})`,fxPath05('M-8 -7H-14V5H4V1H-9V-2H-4V-8Z',i%2?'#7affd3':'#ffbb6b','#162043',1.7)))
  }
 }
 const b=duel,q=b?.q
 dragonSpeech09(b?.i===13&&q.hp>0&&!act69?.hu23?q:null)
 if(!q||q.hp<=0)return v
 if(b.i===13&&!act69?.hu23)v+=dragonSignals05(q)

 return v
}

