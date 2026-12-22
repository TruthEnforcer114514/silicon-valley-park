 function cardAt(x,y,s){
 // 两个说话人和物件位置不同。尾巴对准说话人的头发，避开对面的秋千。
 const left=x===2770,w=12*s.length+19,u=left?2710:3068,v=left?y-23:y-5
 let b='M'+(-w+13)+' -26Q'+(-w-4)+' -25 '+(-w-4)+' -11L'+(-w-3)+' 7Q'+(-w-2)+' 21 '+(-w+16)+' 20L-12 20L'+(left?-2:9)+' 34L13 20L'+(w-14)+' 19Q'+w+' 18 '+w+' 4L'+(w-1)+' -14Q'+(w-1)+' -25 '+(w-19)+' -25Z'
 return '<g data-say05="'+(left?6:7)+'" transform="translate('+u+' '+v+') rotate('+(left?-2:2)+')"><path d="'+b+'" fill="#382137" opacity=".25" transform="translate(2 4)"/><path d="'+b+'" fill="#fff5d9" stroke="#17112d" stroke-width="3.2" stroke-linejoin="round"/><path fill="#17112d" d="M'+(-w-5)+' 5q-1 19 26 16q-19 -2 -26 -16"/><text text-anchor="middle" x="0" y="5" font-weight="900" stroke="none" font-family="Microsoft YaHei" font-size="22" fill="#17112d">'+s+'</text></g>'
}

 // 第 18 格用现有手势，停一秒后接第 19 格。
 const closed07="<g transform=\"translate(986 0) scale(-1 1)\"><path fill=\"#ffdab4\" stroke=\"#0c091e\" stroke-width=\"7\" d=\"M401 109Q393 59 431 62Q443 35 475 44Q491 17 527 32Q561 14 580 44Q595 68 583 112Q601 140 571 181Q549 214 466 204Q400 200 401 109Z\"/><path fill=\"#eeae88\" d=\"M404 104Q422 165 477 127Q505 139 558 96L581 119Q561 192 491 201Q410 203 404 104Z\"/><path fill=\"#0c091e\" d=\"M429 59Q423 84 433 114Q433 82 435 59ZM472 43Q464 72 477 105Q472 61 480 40ZM524 28Q516 55 526 91Q526 51 532 28Z\"/><path fill=\"#0c091e\" d=\"M398 109Q413 130 430 112Q452 130 475 102Q500 119 524 92L539 100L528 120L467 125Q416 136 398 109Z\"/><path fill=\"#ffdab4\" d=\"M579 110Q570 90 539 94Q509 97 478 110C457 119 464 153 496 152L523 149Q500 171 468 172Q512 190 548 192Q582 177 585 132Z\"/><path fill=\"#0c091e\" d=\"M581 114Q569 91 539 98Q511 101 481 113C459 124 476 154 501 148Q523 145 539 135Q519 173 470 173Q496 168 514 153Q470 165 463 134Q457 113 480 105Q568 72 583 105Z\"/></g>",raised07="<g data-jj06=\"up\" display=\"inline\" transform=\"translate(986 0) scale(-1 1)\"><path fill=\"#ffdab4\" stroke=\"#0c091e\" stroke-width=\"7\" d=\"M401 109Q393 59 431 62Q441 35 468 43C490 -15 518 -81 544 -141C553 -161 569 -169 587 -161C608 -152 611 -135 602 -114L538 31Q563 19 580 44Q595 68 583 112Q601 140 571 181Q549 214 466 204Q400 200 401 109Z\"/><path fill=\"#eeae88\" d=\"M404 104Q422 165 477 127Q505 139 558 96L581 119Q561 192 491 201Q410 203 404 104Z\"/><path fill=\"#0c091e\" d=\"M429 59Q423 84 433 114Q433 82 435 59ZM465 41Q455 71 469 105Q466 71 472 41ZM535 27Q520 58 526 92Q530 59 543 23ZM507 -57Q521 -55 535 -43Q522 -62 507 -62Z\"/><path fill=\"#0c091e\" d=\"M398 109Q413 130 430 112Q452 130 475 102Q500 119 524 92L539 100L528 120L467 125Q416 136 398 109Z\"/><path fill=\"#ffdab4\" d=\"M579 110Q570 90 539 94Q509 97 478 110C457 119 464 153 496 152L523 149Q500 171 468 172Q512 190 548 192Q582 177 585 132Z\"/><path fill=\"#0c091e\" d=\"M581 114Q569 91 539 98Q511 101 481 113C459 124 476 154 501 148Q523 145 539 135Q519 173 470 173Q496 168 514 153Q470 165 463 134Q457 113 480 105Q568 72 583 105Z\"/></g>"
 let hookPose07=null
 function beckon05(d){
  const body=by('lightBody05')
  let rig=hookPose07
  if(!d||!body){
   if(rig&&rig.body===body){
    body.replaceChildren(...rig.idle)
    body.setAttribute('transform',rig.flip)
   }
   hookPose07=null
   return
  }
  if(!rig||rig.body!==body){
   const node=document.createElementNS('http://www.w3.org/2000/svg','g')
   node.id='hook06'
   // 战斗原画和街景站姿共用同一组鞋底。整体换算到街景坐标，整段不动根节点。
   node.setAttribute('transform','scale('+(foot16(actorX,actorY).size/.455)+') translate(38 0)')
   node.setAttribute('stroke-linejoin','round')
   rig=hookPose07={body,node,idle:Array.from(body.childNodes),flip:body.getAttribute('transform')}
   body.replaceChildren(node)
   body.setAttribute('transform','scale('+(-d.look)+' 1)')
  }
  const cel=arena.hookCel07(d.ms??d.f*54)
  if(cel===18&&rig.cel===18&&!rig.still27&&d.ms>=180){
    rig.node.querySelector('path[d^="M493 361Q714 251"]')?.remove()
    rig.still27=true
  }
  if(cel===rig.cel)return
  const src=arena.whaleClip('punch',cel)
  rig.node.innerHTML=cel===18?src.replace(closed07,raised07):src
  rig.node.dataset.cel07=rig.cel=cel
 }

// 入场只演一遍。让路和回位都看插值后的脚底，镜头横移不触发移步。
 function apricotStep36(p,x,y,cel){
  const returning=p.returning&&!p.motion36
  if(!p.motion36||clock<p.motion36.at)p.motion36={x:p.x,y:p.y}
  const m=p.motion36,dx=x-m.x,dy=y-m.y
  if(dx||dy){
   if(m.start==null)m.start=clock
   m.land=null
   m.look=dx?Math.sign(returning?-dx:dx):actorX<x?-1:1
  }else if(m.start!=null&&m.at!==clock&&m.land==null){
   m.land=Math.max(clock,m.start+4)
  }
  if(m.land!=null&&clock>=m.land+3)m.start=m.land=null
  // 入场中途被打断，落地后从被打断的那一格接着演。
  if(m.start!=null&&cel>=0&&m.at!==clock){
   p.take05.start++
   p.take05.dir=actorX<x?-1:1
  }
  m.at=clock;m.x=x;m.y=y
  if(m.start!=null){
   const k=Math.round((clock-m.start)*1000/(48*HZ))
   const f=m.land!=null&&clock>=m.land?15+clock-m.land:k<3?k:3+(k-3)%12
   return {phase:'carry',f,look:m.look}
  }
  if(cel<0)return {phase:'idle',f:Math.floor(clock*1000/(130*HZ))%8,look:actorX<x?-1:1}
 }

 // 只跟着鲸鲸走位和视线走。踱出画面再回来也保留偷看的机会。
 function glance09(r,size){
  if(clock===r.tick)return
  r.tick=clock
  const head=r.x+58*r.look*size,delta=actorX-head,dist=Math.abs(delta),side=delta>=0?1:-1
  const visible=head-cam>45&&head-cam<1235,away=dir===side
  const change=pose=>{r.peek=pose;r.then=clock}
  if(!r.peek){r.gaze=side;r.start=actorX;change('doze')}
  const t=clock-r.then
  if(r.peek==='doze'){
   if(away&&dist>217&&(actorX-r.start)*side>32&&t>=5){
    r.gaze=side;change('squint')
   }
  }else if(r.peek==='squint'){
   if(dist<146){r.start=actorX;change('doze')}
   else if(t>=3)change('watch')
  }else if(r.peek==='watch'){
   r.gaze=side
   if(!visible)r.hidden=clock
   if(!away&&visible&&t>=2&&clock-(r.hidden??-99)>2)change('caught')
   else if(dist<136){r.start=actorX;change('doze')}
  }else if(r.peek==='caught'){
   if(t>=5&&(dist<165||t>=15&&!away&&dist<205)){r.start=actorX;change('doze')}
   else if(away&&dist>220&&t>=9)change('watch')
  }
 }
