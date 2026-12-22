 function launchChase30(q,s){
  const frame=Math.floor((clock-s.at)*.03+1e-6)
  if(s.frame===frame&&s.look===q.look&&s.phase===q.state)return
  s.frame=frame;s.look=q.look;s.phase=q.state
  const age=clock-s.at,r=Math.min(1,age/240),dir=-q.look,pulse=.5+.5*Math.cos(age*.029)
  const ref='<use href="#duelInk06-'+q.id+'" filter="url(#rushFlash30)"'
  if(!s.rim){
   const layer=$('flareChase30')
   layer.innerHTML=ref+'/><g/>'+['#ff6932','#ffea65','#ff8643'].map(c=>'<path fill="'+c+'"/>').join('')
   s.rim=layer.firstElementChild;s.flash=s.rim.nextElementSibling
   s.lines=[...layer.querySelectorAll('path')]
  }
  s.rim.setAttribute('transform','translate('+(dir*(4+3*pulse))+' -1)')
  s.rim.setAttribute('opacity',q.state==='live'?0:.62+.23*pulse)
  if(r<1){
   const d=1-r
   const glow=(dx,dy,a)=>ref+' transform="translate('+dx+' '+dy+')" opacity="'+a+'"/>'
   let art=glow(-dir*(3+12*d),-1,.95*d)+glow(dir*(8+27*d),1,.68*d)
   for(const side of [1,-1]){
    art+='<ellipse cx="'+q.x+'" cy="'+(q.z-2-r*175)+'" rx="'+(72+38*r)+'" ry="'+(13+13*r)+'" fill="none" stroke="'+(side===1?'#ff8837':'#fffcc2')+'" stroke-width="'+(side===1?7:4)+'" stroke-dasharray="99 38 46 67" stroke-dashoffset="'+(r*280+side*4)+'" opacity="'+Math.min(1,2*d)+'"/>'
   }
   s.flash.innerHTML=art
  }else if(s.flash.firstChild)s.flash.replaceChildren()
  for(let j=0;j<3;j++){
   const t=((age+j*108)%324)/324,node=s.lines[j]
   node.setAttribute('transform','translate('+(q.x+dir*(54+53*t))+' '+(q.y-39-j*46)+') scale('+dir+' 1)')
   node.setAttribute('opacity',1-t*t)
   node.setAttribute('d','M0 0l'+(64+46*t)+' -4L0 5Z')
  }
 }
function canChase30(q){
  return session.phase==='fight'&&duel?.i===15&&q===duel.q&&!duel.open&&!duel.cage&&!muted09(q)&&q.hp>0
 }
const chaseDelay30=500,whipRate30=2.65,catchRate30=2.72,reel30=66
function synced05(q){
 return remaining>1e-6&&clock-born+1e-6>=chaseDelay30&&canChase30(q)
}
// 实际命中和绘制共用优先级。仅抽击第 3 至 6 格按主腕的最远点判定。
function apricotBusy05(q){
 const b=duel
 if(b?.i!==15||q!==b.q)return false
 if(b.open)return clock-b.stamp<800&&q.lift<16
 return clock-b.parry<165||apricotMirror09(q)
}
// 加速只改追步和进攻时钟。抄招期间保留原有格挡。
function apricotMirror09(q){
 const b=duel
 if(b?.i!==15||q!==b.q||b.open||muted09(q))return false
 return q.mirror05==='ring'&&clock-b.mirror<955||
   act69?.kind==='家传'&&!act69.echo05
}
function duelTick(dt){
 const b=duel
 if(!b||session.phase!=='fight')return
 const {q,i}=b
 if(q.perch07?.roof20)return dropFromRoof20(q,b,q.perch07)
 if(roda01(q))return tickTwin02(b,dt)
 if(i===13)return dragonTick05(b)
 if(i===15&&!b.open){
  if(muted09(q)){q.mirror05='';return}


  const a=act69
  if(a?.kind==='家传'&&!a.echo05){a.echo05=true;q.mirror05='ring';b.mirror=clock}
 }
}
function duelRead(){
 if(!duel)return null
 const {i,q,key,open,miss,copy,parry,smash,cut}=duel
 const out={hp:q.hp,max:q.max,open,key,miss,copy,parry:clock-parry<180&&miss>0&&q.hp>0,smash,cut,sync:!!synced05(q)}
 if(roda01(q))out.dash20=q.dance01?.burst20?.step??-1
 if(roda01(q))Object.assign(out,{gap:Math.round(q.x-x),depth:Math.round(q.z-y),canGrab:q.grabbable,carried:q===carried,punches:duel.punches,escapes:duel.escapes,refuse:!!duel.defy,state:q.state})
 if(i===15)Object.assign(out,{cage:duel.cage?.read(),exposed:apricotWindow09(duel)})
 if(i===5)Object.assign(out,{dropDone20:duel.dropDone20,roof20:q.perch07?.phase||q.state,down20:team.slice(1).filter(a=>!a.hp).length,dropHit20:duel.dropHit20})
 if(i===13)Object.assign(out,{gap:Math.round(q.x-x),depth:Math.round(q.z-y),linked26:duel.aides.filter(a=>a.linked26).length,marks26:duel.aides.map(a=>a.hitCount),palms19:0,ripostes19:0,breaks19:duel.breaks19,entry22:duel.entry22,whiff19:false,guard:q.guard05,look:q.look,wakes:duel.wakes,contact:duel.contact,downMs:duel.ground<0?-1:clock-duel.ground})
 return out
}
// 首领开战时共用一套字标。字标使用游戏时钟，可以暂停，期间不推进伤害和算力计时。
 let bout27=null
 const gathering27=()=>duel?.q?.perch07?.stage27||null
 const locked27=()=>!!(bout27||gathering27())
 function resetBout27(){
   bout27=null;$('opening27')?.remove()
   const movie=$('movie')
   movie.removeAttribute('data-duel27')
   movie.style.removeProperty('--photo-y20');movie.style.removeProperty('--photo-x27')
 }
 function startBout27(i){
   const movie=$('movie')
   movie.setAttribute('data-duel27',i)
   const tag=document.createElementNS('http://www.w3.org/2000/svg','svg')
   tag.setAttribute('viewBox','0 0 1280 720')
   tag.setAttribute('aria-label','蒸斗');tag.id='opening27'
   tag.innerHTML=__text("art/ui/duel.svgpart")
   movie.appendChild(tag)
   bout27={i,ms:0,tag,chars:[...tag.lastElementChild.children],first:'',press:new Set()}
   renderBout27(0)
 }
 function renderBout27(dt){
   const b=bout27,was=b.ms,t=b.ms+=dt
   const tail=ease((t-668)/156)
   b.tag.style.opacity=1-tail
   for(const [i,n] of b.chars.entries()){
     const age=t-i*121,d=i?1:-1
     const u=ease(age/110),v=ease((age-110)/71)
     if(was<i*121+103&&t>=i*121+103)playSfx23('drum',.5+d*.095,i?1.05:.86,i?.83:1.21)
     const s=1.245-.305*u+.06*v+.13*tail
     const xx=d*(112+46*(1-u)+tail*118),yy=(i?-3:3)-9*(1-u)-tail*23
     n.setAttribute('transform','translate('+xx+' '+yy+') scale('+s+')')
     n.setAttribute('opacity',clamp(age/36,0,1))
   }
   if(t+1e-5<824)return
   resetBout27()
   if(b.i===5&&duel)duel.dropDone20=true
   // 遭遇第一击仍有效。过场中只保留未松开的走位、连打，不代放技能。
   if(b.first==='elbow27'){
     window.parkFight.elbow23();if(!b.press.has('j'))window.parkFight.up('j')
   }else if(b.first){
     const k=b.first,hold=keys.has(k)||b.press.has(k)
     keys.delete(k);window.parkFight.down(k)
     if(!hold)window.parkFight.up(k)
   }
   paint()
 }

function heroMeet27(s){
   if(s.skid!=null)return slideCels[s.skid]
   let art=streetPose16(s.walk??-1,false,facing,s.punch??-1)
   if(s.taunt&&s.punch===18)art=window.park.raised27(art,s.t>180)
   if(s.impact&&s.punch===22&&s.t>=1932)art=art.replace(/<path [^>]*d="M493 361Q714 251[^>]*>/,'')
   return g('translate(228 470)',art)
 }
 function dropFromRoof20(q,b,a){
   if(!a.stage27){
     // 被提着的最后一人也需放下并落地，此前不接管操作。
     if(team.slice(1).some(o=>o.hp>0||!o.landed19))return
     const side=a.sx>=540?1:-1,lane=352,hx=540-side*197
     const held=[...keys].filter(k=>['a','s','d','w','j'].includes(k))
     clearBanInputs09();reserve23=null
     for(const k of held)keys.add(k)
     a.lane=lane;a.face=-side
     const dist=Math.hypot(x-hx,(y-lane)*1.32)
     const heroScale=(.46+(lane-366)*.00045)/.455,gemScale=fit03(lane)
     const contactX=hx+side*198*heroScale,contactY=lane-211*heroScale
     const shift=a.sx*1.095+49
     a.stage27={side,hx,dist,fx:x,fy:y,dir:facing,at:world,shift:clamp(shift,161,1119)-shift,
       pace:dist<5?0:clamp(dist/.233,289,2220),step:0,
       contactX,contactY,cx:contactX+side*102*gemScale,cy:contactY+102*gemScale,
       gx:a.sx,gy:a.sy,z:a.scale,pose:'low',f:8}
     $('movie').setAttribute('data-duel27','5')
     b.dropHit20=false
     state12(q,'drop20')
   }
   const s=a.stage27,d=s.side,ms=world-s.at
   const t=s.t=ms-167-s.pace-158
   const launch=1160,hit=1890,back=hit+125
   const rise=ease(ms/673)*(1-ease((t-launch-181)/493))
   const style=$('movie').style
   style.setProperty('--photo-y20',(86*rise/12.8).toFixed(5)+'cqw')
   style.setProperty('--photo-x27',(s.shift*rise/12.8).toFixed(5)+'cqw')
   const gait=s.pace?clamp((ms-167)/s.pace,0,1):1
   const r=gait<.15?gait*gait/.255:gait>.85?1-(1-gait)*(1-gait)/.255:(gait-.075)/.85
   x=s.fx+(s.hx-s.fx)*r;y=s.fy+(a.lane-s.fy)*r
   facing=ms<164?s.dir:gait<.96&&Math.abs(s.hx-s.fx)>4?Math.sign(s.hx-s.fx):d
   const walk=r>0&&r<1,dist=s.dist*r
   s.walk=walk?Math.floor(dist/17)%6:null
   if(walk&&Math.floor((dist+22)/51)>s.step){
      foot23('shoe',x/1080,false,s.step++%2,true)
   }
   s.taunt=t>=0&&t<1180
   s.punch=s.taunt?window.parkFight.hookCel07(t):t<hit-119?null:t<hit-73?20:t<hit?21:t<back+36?22:t<back+91?23:null
   const mark=(name,when,fn)=>{if(t>=when&&!s[name]){s[name]=true;fn()}}
   mark('salute',27,()=>playSfx23('air',x/1080,.75,.91))
   mark('ready',940,()=>playSfx23('shoe',a.sx/1080,.86,.89))
   mark('dive',launch,()=>whoosh15(2,.15))
   mark('answer',hit-93,()=>playSfx23('swipe',.44,.91,.91))
   mark('impact',hit,()=>{
     playSfx23('heavy',.5,1.1,.88);playSfx23('clink',.5,.63,.82)
     fx.push({cx:s.contactX,cy:s.contactY,i:2,kick04:'high',dir:d,grip:false,ghost:false,cosmetic:true,start:clock,world,target:0,num:1,slow:false})
   })
   mark('brake',back+92,()=>playSfx23('skid',.5-d*.18,.71,.94))
   mark('down',back+460,()=>playSfx23('shoe',.5+d*.18,1,.86))
   const scale=scale15*fit03(a.lane)
   if(t<launch){
     a.phase=walk?'walk':t<0?'wait':t<920?'taunt':'coil'
     s.pose='low';s.f=t<940?8:9
   }else if(t<back){
     const u=clamp((t-launch)/(hit-launch),0,1)
     a.phase=u<.69?'jump':u<1?'kick':'clash'
     const bend=Math.max(22,((s.cx-a.sx)*d+72)*.52)
     s.gx=a.sx+(s.cx-a.sx)*u+d*bend*4*u*(1-u)
     s.gy=a.sy+(s.cy-a.sy)*u*u-232*u*(1-u)
     s.z=a.scale+(scale-a.scale)*u
     s.air=true;s.pose=u<.67?'leap':'high'
     s.f=u<.16?0:u<.37?1:u<.67?2:u<.798?4:5
   }else{
     const f=t-back,u=clamp(f/460,0,1),v=clamp(f/369,0,1)
     x=s.hx-d*68*v*(2-v)
     s.skid=f<91?null:f<203?1:f<335?0:null
     a.phase=u<1?'rebound':'land'
     s.gx=s.cx+d*99*u*(1.38-.38*u)
     s.gy=s.cy+(a.lane-s.cy)*u*u-168*u*(1-u)
     s.z=scale;s.air=u<1;s.ground=!s.air
     s.pose=f<150?'high':f<559?'leap':f<659?'high':'stand'
     s.f=f<71?6:f<150?8:f<460?2:f<559?3:f<659?9:0
   }
   s.height=clamp(a.lane-s.gy,0,310)
   if(t<back+808)return
   q.perch07=null;q.look=a.face;q.walk=false;q.delay=310
   movable12(q,s.gx,a.lane);state12(q,'ready')
   gate=0;guard=facing;restartIdle()
   startBout27(5)
 }
