function getPose12(q){const echo=duelEcho(q);if(echo)return echo;
 if(q.state==='hit'||q.state==='out'){
   if(q.state==='out'&&q.landed19)return 'flat'
   if(q.faceTime<=0&&q.lift>43)return 'loft'
   return q.hitCount%2?'hitA':'hitB'
 }
 if(q.state==='latch')return 'latch'
 if(q.state==='down')return 'flat'
 if(q.state==='enter')return 'enter'+'ABCDEF'[Math.floor(q.t/84)%6]
 if(q.state==='wind'){
   if(q.kind==='call')return q.t<340?'drawFlare':q.t<1470?'flare':'flareUp'
   const named={leg:'coil',dive:'coil',call:'flare',shield:'guard',punch:'wind',card:'throwA'}
   return named[q.kind]
 }
 if(q.state==='live')return {leg:'fly',dive:'fly',shield:'guard',card:'throwB',call:'flareUp',punch:Math.floor(q.t/72)%2?'fistB':'fistA'}[q.kind]
 if(q.box)return 'guard'
 if(q.state==='recover'&&q.t<420)return q.role==='shield'?'stagger':'gasp'
 if(q.walk&&q.state==='ready')return ['walkA','walkB','walkC','walkD'][Math.floor(q.pace/23)%4]
 return 'rest'
}
function face12(q){
 if(q.state==='toss')return q.red08?9:0
 if(q.state==='down'||(q.state==='out'&&(q.landed19||q.faceTime<=0)))return -1
 if(q.faceTime>0&&q.face>=0){
    if(beat?.landedOn===q.id){
      const t=beat.t/cycle
      if(t>=.85)return 9
      return 1+[0,0,1,2,3,3][q.face]*2+Number(t>=.64)
    }
    return 1+[0,0,1,2,3,3][q.face]*2+Number(q.faceTime<=45)
 }
 return q.red08?9:0
}

 function loadSwing16(q,a){
   // 给定小幅离座高度和实际台阶落差，解自由落体的起跳速度与飞行时间。
   const h=a.id===6?14:11,d=Math.max(1,q.z-a.sy)
   const v=2*(h+Math.sqrt(h*(h+d))),air=1000*Math.sqrt(2*(v+d)/4400)
   q.perch07={...a,v,air,ms:air+142}
   q.walk=false
   q.entry04=null
 }
 function spring16(q,draw=false){
   const a=q.perch07,t=world-a.wait,u=clamp(t/a.air,0,1)
   const land=t-a.air
   if(draw&&t<0){
    const seat=document.getElementById('seat16'+(a.id-6))?.transform.baseVal.getItem(0).matrix
    if(seat){a.moveX=(seat.e-a.ax)/a.zoom;a.moveY=(seat.f-a.ay)/a.zoom}
   }
   const x0=a.sx+(a.moveX||0),y0=a.sy+(a.moveY||0)
   const X=x0+(q.x-x0)*u,Y=y0-a.v*u+(q.z-y0+a.v)*u*u
   const pose=t<0?'sit16':u<.16?'lift16':u<.49?'parkHop':u<.71?'open16':u<1?'reach16':land<29?'catch16':land<79?'bend16':land<115?'settle16':'rest'
   return {pose,X,Y,r:0,u}
 }
 function springPaint16(q){
   const a=q.perch07,{X,Y,pose,u}=spring16(q,true)
   let art=''
   if(pose==='sit16'&&world<5){
     art=g('scale('+(1/a.zoom)+') translate('+a.offsetX+' '+a.offsetY+')',a.seat)
   }else{
     const trk=window.swingActors03.drop(a.id,world-a.wait,u,a.air)
     const look=u<.3&&world<a.wait+.3*a.air?(a.id===6?1:-1):q.look
     const raw=pose==='rest'?actor05(q,'rest',0):trk.svg
     const sole=pose==='rest'?0:trk.sole
     art=g('scale('+(-look*scale15)+' '+scale15+') translate(0 '+sole+')',raw)
   }
   const id=a.id,rx=scale15*(28+15*u),opacity=(.05+.14*u*u).toFixed(3)
   const ink='<g data-agent="'+q.id+'" data-dismount16="'+id+'" data-pose="'+pose+'" data-u="'+u+'">'+tr(X,Y,art)+'</g>'
   const shadow='<ellipse data-foot16="'+id+'" cx="'+X+'" cy="'+(q.z+1)+'" rx="'+rx+'" ry="'+(4.2+2.2*u)+'" fill="#183458" opacity="'+opacity+'"/>'
   return {ink,shadow,front:u>.83&&q.z>y+5}
 }

function layout12(q){
 if(q.perch07?.swing16)return spring16(q)
 if(q.state==='toss')return airtime14(q)
 const pose=getPose12(q)
 let X=q.x,Y=q.y,r=0
 if(q.entry04&&clock<q.entry04.ms&&q.state==='ready'){
   const u=1-ease(clock/q.entry04.ms)
   X+=u*q.entry04.dx;Y+=u*q.entry04.dy
 }
 if(pose==='fly'&&q.id05!==28&&!roda01(q)){
   Y-=(q.kind==='dive'?34:6)*Math.sin(Math.PI*q.t/action05(q,q.kind).live)
   if(q.kind==='leg')Y+=16
 }
 if(pose==='rest'&&q.state==='ready'&&!roda01(q)&&!(duel?.stroll07&&q===duel.q)&&!(q.id05===36&&apricotMirror09(q)))Y-=Math.floor(world/460+q.id)%2
 if(pose==='latch'){X=x+q.hook*82;Y=y+2}
 if(pose==='flat'&&q.state==='out')r=0
 return {pose,X,Y,r}
}
const cacheArt12=new Map()
function targetArt(rest30=0){
 const tiger23=clash23()
 let duelTop05=''
 let back='',front='',shadows='',flares=''
 const local30=new Map()
 const whale30=clash23()?.hero?null:[whaleBase09()-cam,y,shieldTime>0&&Math.floor(shieldTime/105)%2?.65:1]
 if(whale30)local30.set('actor',whale30)
 function projection30(full,raw){
   const at=local30.get(full)
   if(!at)return raw
   const [px,py,a]=at,ref=full==='actor'?'whaleLocal30':'local30-'+full
   const sub=raw.replace('href="#'+full+'"','href="#'+ref+'"').replace(/transform="([^"]+)"/,(m,t)=>'transform="'+t+' translate('+px+' '+py+')"')
   if(a===1)return sub
   return sub.includes(' opacity="')?sub.replace(/opacity="([^"]+)"/,(_,n)=>'opacity="'+(+n*a)+'"'):sub.replace('<use ','<use opacity="'+a+'" ')
 }
 for(let q of [...team].sort((a,b)=>a.z-b.z)){
  if(rest30&&q!==duel?.q&&q.hp>0&&!q.fall17&&!q.perch07&&q!==carried&&!q.lift&&q.state!=='toss'){
   const release=rest30<3&&q.kind&&['wind','live','recover'].includes(q.state)
   q={...q,state:release?'recover':'ready',kind:release?q.kind:null,t:rest30*110,until:265,
      idle27:null,recover05:false,walk:false,glint:0,faceTime:0,look:rest30===3?side12(q):q.look}
  }
  if(q===duel?.q&&tiger23){
   duelTop05=tiger23.mono?'':tiger23.art
   shadows+=oval12(tiger23.qx,tiger23.qy+1,55,6.4,'#18345830')
   continue
  }
  if(q===carried)continue
  if(q.landed19){
   if(duel?.hope09&&duel.q===q){
    back+=hopeBody09(q)
    shadows+=oval12(q.x,q.z+1,(clock-duel.hope09.at<1930?52:126)*scale15,6.4,'#18345830')
   }else{
    const dragon=q.id05===21&&duel?.i===13
    let art
    if(dragon){
      art=tr(q.x,q.z,g('scale('+(-q.look*scale15)+' '+scale15+')',dragonDown05(duel.ground<0?0:clock-duel.ground,q.look)))
      shadows+=oval12(q.x,q.z+1,86*scale15,6.4,'#18345830')
    }else{
      drawFloor19(q)
      art='<use href="#'+q.floorNode19.id+'"/>'
    }
    const body='<g data-fallen30="'+q.id05+'" data-agent="'+q.id+'" data-x30="'+q.x+'" data-depth30="'+q.z+'">'+art+'</g>'
    if(q.z>y+5)front+=body;else back+=body
   }
   continue
  }
  if(q.perch07?.roof20){
   const a=q.perch07,ink=roofInk20(q,a)
   if(a.stage27?.air)front+=ink
   else back+=ink
   if(a.stage27?.air||a.stage27?.ground)shadows+=oval12(a.stage27.gx,a.lane,48-a.stage27.height*.068,6,'#23143142')
   continue
  }
  if(q.perch07?.swing16){
   const jump=springPaint16(q)
   if(jump.front)front+=jump.ink;else back+=jump.ink
   shadows+=jump.shadow;continue
  }
  if(q.perch07){
   const a=q.perch07,t=clamp((world-a.wait)/a.ms,0,1),s=t*t*(3-2*t)
   const x0=a.x+(q.x-a.x)*s,y0=a.y+(q.z-a.y)*s,z=a.scale+(scale15-a.scale)*s
   const ink=t<.33?dragonIntro05(a.id,-1,'seat01watch'):g('scale('+(-side12(q))+' 1)',actor05(q,t<.84?'parkHop':'coil',0))
   back+='<g data-agent="'+q.id+'" data-perch07="'+a.id+'">'+tr(x0,y0,g('scale('+z+')',ink))+'</g>'
   if(t>0)shadows+=oval12(q.x,q.z,34*s,5,'#23143134')
   continue
  }
  let l=layout12(q),{X,Y,pose,r}=l
  if(q.id05===21&&duel?.q===q){const h=syncPair08(q);if(h){X=q.x+h.dir*h.slide;Y=q.y;q.look=-h.dir;l={...l,X,Y}}}
  let f=face12(q)
  let frame30
  let art=q.fall17?dropArt17(q):motion14(q)+'<g id="duelInk06-'+q.id+'" data-agent="'+q.id+'" data-pose="'+pose+'" data-face="'+f+'">'+(frame30=tr(X,Y,g('scale('+(-q.look)+' 1) scale('+scale15+') rotate('+r+' 0 -96)',actor05(q,pose,f))))+'</g>'
  if(!q.fall17&&frame30){
   const id='duelInk06-'+q.id
   art=art.replace(/(<g id="duelInk06-\d+" [^>]+><g transform="translate\([^"]+\)"><g )/,(m)=>{
    local30.set(id,[X,Y,1])
    return m+'id="local30-'+id+'" '
   })
  }
  if(duel?.chase30&&q===duel.q&&frame30){
   inkChase30(q,frame30,X,Y,r)
   back+=duel.chase30.fan30
  }
  if(roda01(q)&&q.dance01?.burst20)back+=dashInk20(q)
  if(q.id05===21&&duel?.i===13&&dragonFocus05(q))duelTop05=art;else if(q.fall17?q.fall17.layer>=0:((q.id05===36&&frontWhip05(q))||(q.id05===35&&(roda01(q)&&q.dance01?.move?frontKick04(q):q.state==='live'&&q.kind==='dive'&&q.t<action05(q,q.kind).live*.5))||q.state==='toss'||q.state==='latch'||(q.z>y+5&&q.state!=='down'&&q.state!=='out')))front+=art
  else back+=art
  if(window.parkFight?.cast06&&!q.fall17)shadows+=projection30('duelInk06-'+q.id,window.parkFight.cast06('duelInk06-'+q.id,X,q.z))
  shadows+=oval12(X,q.z+1+(q.entry04&&q.state==="ready"?Y-q.y:0),(pose==='flat'?86:43)*scale15,6.4,'#18345830')
  flares+=flareHand12(q,l)
 }
 if(window.parkFight?.lightCel05){const paint05=window.parkFight.lightCel05;back=paint05(back);front=paint05(front);duelTop05=paint05(duelTop05)}
 if(!rest30)for(const s of shots){
  let thing=s.box?crate69:projectile05(s)||'<use href="#gpu" transform="scale(.61) translate(-48 -11)"/>'
  front+=turn12(s.x,s.y,s.t*(s.box?.57:1.2)*s.dir,thing)
  if(!s.box)front+=tr(s.x,s.y,g('scale('+(-s.dir)+' 1)',solid12('M26 -4L79 -2L25 0ZM28 5L64 9L29 8Z',s.home?'#148eff':cast05.get(s.owner05)?.ink||'#923ebb')))
 }
 if(window.parkFight?.cast06)shadows+=projection30('actor',window.parkFight.cast06('actor',whaleBase09()-cam,y))
 drawLayer23('lanes',floor05()+(flare12?.duet30?flareSky12(true):''))
 if(duel?.i===15&&duel.q.hp>0){
   const halo=(id,u)=>'<use href="#'+id+'" filter="url(#ray06)" transform="translate('+u+' -2.7)"/>'
   shadows+=projection30('actor',halo('actor',.65))+projection30('duelInk06-'+duel.q.id,halo('duelInk06-'+duel.q.id,-1.3))
  }
 drawLayer23('shadows',shadows)
 drawLayer23('targets',back+boxes14(false))
 drawLayer23('over',front+boxes14(true)+flares+(rest30?'':flareSky12())+duelTop05+(rest30?'':signals05()))
 $('actor').style.opacity=shieldTime>0&&Math.floor(shieldTime/105)%2?'.65':'1'
}
function hud12(){let s=$("whaleShade");const t=clash23();s.setAttribute("cx",t?.hero?t.fish:whaleBase09());s.setAttribute("cy",t?.hero?t.fy:y)}
function end12(phase){
 if(phase==='won'&&protectedApricot30())return
 reserve23=null;session.phase=phase;keys.clear();queued=false;clearSprint()
}
function control12(k){
 if(k==='r'){reset();return}
 
 if(session.phase==='next'||session.phase==='lost'||session.phase==='won'){return}
 if(k==='p'){pause=!pause;paint();return}
 if(k==='.'){pause=true;if(!stopped12())advance(1000/30);paint();return}
 if(pause)return
 if(session.phase==='ready')session.phase='fight'
 if(!['a','s','d','w','shift'].includes(k)&&storeKey23(k))return
 if(stiff>0&&duel?.i===15&&k===' '&&remaining>0&&$('slot72').selectedIndex===1&&!slot09){toggle51();return}
 if(stiff>0&&!['a','s','d','w','j'].includes(k))return
 if(k===' '){
   const sec=act69?.kind==='家传'
   if(!remaining&&hunger69<($('slot72').selectedIndex?100:sec?60:40)&&!act69?.second)notify12('HUNGER 不足',720)
   else if(!$('slot72').selectedIndex&&!sec&&held69)notify12('先放下手里的目标',720)
   else skill72()
   paint();return
 }
 press(k);paint()
}

;
