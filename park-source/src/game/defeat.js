function lossLetter30(d,was){
 if(d.ms<486)return
 const ms=d.ms,reduce=d.reduce
 const v=(from,dur)=>R.cap((ms-from)/dur),ease=(from,dur)=>R.smooth(v(from,dur))
 if(!d.sheet){
   const sheet=d.sheet=by('ash30')
   d.tone=sheet.querySelector('.dusk30')
   d.nibs=[...sheet.querySelectorAll('[data-nib30]')].map(node=>[node,...node.dataset.nib30.split(',').map(Number)])
   d.dots=[...sheet.querySelectorAll('[data-dot30]')].map(node=>[node,...node.dataset.dot30.split(',').map(Number),+node.dataset.r])
   by('mark30').setAttribute('opacity',0)
   by('wet30').setAttribute('mask','url(#wick30)')
   by('flood30').setAttribute('opacity',0)
   for(const [node] of d.dots)node.setAttribute('opacity',0)
   sheet.hidden=false
 }
 // 终端仍在前景，右先左后熄灭，落字从两道亮线收尽后才开始。
 if(was<1390)d.tone.style.opacity=ease(486,886)
 const at=1170
 if(ms<at)return
 if(was<at)arena.foley23('rushInk30',.48,.78)
 if(was<at+168&&ms>=at+168)arena.foley23('ink30',.5,1)
 if(was<at+749){
   const mark=by('mark30'),t=ms-at
   // 笔触各自推进。着纸时略亮，干后保留纸白里的划线。
   if(t<323&&!reduce){
     for(const [node,a,len] of d.nibs)node.setAttribute('stroke-dashoffset',1-ease(at+a,len))
     by('flood30').setAttribute('opacity',ease(at+217,95))
   }else by('wet30').removeAttribute('mask')
   const high=reduce?0:ease(at+48,144)*(1-ease(at+218,516))
   by('light30').setAttribute('opacity',high*.74)
   mark.setAttribute('opacity',ease(at,reduce?360:100))
   if(!reduce){
     for(const [node,x,y,vx,vy,b,r] of d.dots){
       const j=v(at+b,488),k=1-(1-j)**3
       node.setAttribute('opacity',j===1||!j?0:.91*R.smooth(j/.1)*(1-R.smooth((j-.23)/.77)))
       if(j>0&&j<1)node.setAttribute('transform','translate('+(x+vx*k)+' '+(y+vy*k+17*j*j)+') rotate('+(Math.atan2(vy,vx)*57.29578)+') scale('+(r*(1-.68*j))+')')
     }
   }
 }
 if(ms<1720)return
 if(!d.button){
   finish.dataset.lost23=''
   finish.firstElementChild.innerHTML='<button type="button" data-retry23 aria-keyshortcuts="R" disabled><span class="rule30" aria-hidden="true"></span><kbd>R</kbd><span class="label30">从检查点开始</span><span class="rule30" aria-hidden="true"></span></button>'
   d.button=finish.querySelector('[data-retry23]')
   finish.hidden=false
 }
 const btn=d.button
 btn.style.opacity=ease(1720,247)
 btn.style.setProperty('--spread30',reduce?1:ease(1740,432))
 if(!reduce)btn.style.transform='translateY('+(1-ease(1720,326))*.4+'cqw)'
 if(!d.ready&&ms>=1930){
   d.ready=true
   btn.disabled=false
 }
 if(ms>=2175)d.inkEnd=true
}
let returnFade30=0
function acceptRetry30(){
 const d=down30
 if(!d?.ready)return
 d.ready=false;d.button.disabled=true;d.button.setAttribute('data-pressed30','')
 d.accepted=0
 arena.foley23('ok',.5,.72)
}
function veil30(ms){
 const el=by('curtain30')
 el.hidden=ms<=0
 el.style.opacity=R.smooth(ms)
}
function returnStep30(d,dt){
 d.accepted+=R.cap(dt,0,100)
 if(!d.reduce&&d.accepted<112){veil30(d.accepted/112);return}
 revive21()
 if(!d.reduce){returnFade30=187;veil30(1)}
}
let down30=null
function shutTerm30(node,t,reduce){
 if(node.hidden||t<0)return
 const k=R.cap(t/303)
 if(k===1){
   node.hidden=true
   node.style.removeProperty('--dark30')
   node.style.removeProperty('--crt30')
   node.removeAttribute('data-crt30')
   return
 }
 const h=reduce?1:1-.972*R.smooth(k/.56)
 const width=reduce?1:1-R.smooth((k-.61)/.39)
 node.setAttribute('data-crt30','')
 node.style.setProperty('--crt30','scale('+width+','+h+')')
 const fade=reduce?1-k:1-.93*R.cap((k-.77)/.23)
 node.style.setProperty('--dark30',fade)
}
function defeat23(s){
 const {left,zoom}=active.options
 const dir=s.impact30||-s.facing
 // 只碰版边才向场内让出头发和鞋跟所需的长度。
 const lo=(162-left)/zoom,hi=(1118-left)/zoom
 const sx=R.cap(s.x,(124-left)/zoom,(1156-left)/zoom)
 const tx=R.cap(s.x+dir*95,lo,hi)
 down30={ms:0,j:-1,dir,sx,tx,y:s.y,ready:false,reduce:matchMedia('(prefers-reduced-motion: reduce)').matches}
 keys.clear();active.movement.clear();clearStride16()
 by('movie').dataset.down30=''
 watch('DOWN','',s.hunger,true,s)
 by('actionTerm').textContent=''
 scoreSync06()
 arena.grounded30(down30)
}
function stepDefeat30(dt){
 const d=down30
 if(d.accepted!=null){returnStep30(d,dt);return}
 if(d.inkEnd)return
 const was=d.ms
 d.ms+=R.cap(dt,0,100)
 if(was<=700)arena.grounded30(d)
 const pan=R.cap((active.options.left+d.tx*active.options.zoom)/1280,.06,.94)
 if(was<435&&d.ms>=435)arena.foley23('floor',pan,.86,.84)
 if(was<566&&d.ms>=566)arena.foley23('shoe',pan,.44,.77)
 shutTerm30(by('parkPanel'),d.ms-665,d.reduce)
 shutTerm30(monitor,d.ms-762,d.reduce)
 if(was<863&&d.ms>=863&&visible)arena.foley23('cut',.76,.28,.70)
 if(was<960&&d.ms>=960&&visible)arena.foley23('cut',.22,.31,.55)
 lossLetter30(d,was)
}
function resetDown30(){
 if(!down30)return
 down30=null;by('ash30').hidden=true
 delete by('movie').dataset.down30
 delete by('actor').dataset.landed30
 by('front').append(by('actor'))
 by('whaleShade').setAttribute('rx','71')
 finish.hidden=true
 delete finish.dataset.lost23
 finish.firstElementChild.replaceChildren()
 for(const node of [monitor,by('parkPanel')]){
  node.style.removeProperty('--dark30')
  node.style.removeProperty('--crt30')
  node.removeAttribute('data-crt30')
 }
}
function retryInput30(e){
 if(e.ctrlKey||e.altKey||e.metaKey)return
 e.preventDefault();e.stopImmediatePropagation()
 if(e.type!=='keydown'||e.repeat)return
 if(e.code==='KeyV'){soundOn=!soundOn;arena.soundOn(soundOn)}
 if(!down30.ready)return
 if(e.code==='Tab'){down30.button.focus({preventScroll:true});return}
 if(e.code==='KeyR'||(document.activeElement===down30.button&&['Enter','Space'].includes(e.code)))acceptRetry30()
}
