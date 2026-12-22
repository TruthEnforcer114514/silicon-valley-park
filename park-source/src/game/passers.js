 const layer=mk('parkEvents',by('world'),by('hero')),speech=mk('parkBanter',by('world'))
 for(const p of [...people].sort((a,b)=>a.y-b.y)){
  p.node=mk('mate'+p.id,crewBack);p.node.setAttribute('stroke-linecap','round');p.node.setAttribute('stroke-linejoin','round')
 }
 function dropPasser30(p){
   const node=p.node
   if(!node.firstChild)return
   node.replaceChildren()
   node._key=''
   if(p.id===21)node._partyLast=null
   p.idle27=null
 }
 function farPasser30(x){return x<cam-560||x>cam+1840}
 const lastAllies26=new Map()
 function renderAlly26(){
   for(const [i,p] of lastAllies26){
     const wave=waves23.get(i)
     const show=wave?.art&&!done.has(i)&&active?.i!==i&&p.x>=cam-145&&p.x<=cam+1425&&playhead>=first&&playhead<finalCue
     const display=show?'':'none'
     if(p.node.style.display!==display)p.node.style.display=display
     if(!show){
       if(!wave?.art||done.has(i)||active?.i===i||farPasser30(p.x))dropPasser30(p)
       continue
     }
     if(!p.node.firstChild){
       const art=wave.art,x=p.x
       p.node.innerHTML='<ellipse rx="59" ry="8" fill="#141431" opacity=".18"/>'+sunlight05.cell(arena.street(art,0,-1),x)
     }
     const layer=p.y>actorY+10?crewNear:crewBack
     if(p.node.parentNode!==layer)layer.append(p.node)
     const face=actorX>=p.x?-1:1
     const tr='translate('+p.x+' '+p.y+') scale('+(face*.835)+' .835)'
     if(p.node.getAttribute('transform')!==tr)p.node.setAttribute('transform',tr)
   }
 }
 function updateAlly26(i){
   lastAllies26.get(i)?.node.remove();lastAllies26.delete(i)
   const art=waves23.get(i)?.art
   if(!art||quota23[i].some(id=>!down16.has(id)))return
   const [x,y]=streetMarks02[groups[i].ids.at(-1)]
   const node=mk('reserve26-'+i,crewBack)
   node.setAttribute('stroke-linejoin','round');node.setAttribute('stroke-linecap','round')
   node.style.display='none'
   lastAllies26.set(i,{...ally23(i),role:waves23.get(i).line[0].role,x,y,drawX:x,drawY:y,node})
 }
 const walkingCast26=()=>lastAllies26.size?people.concat([...lastAllies26.values()]):people
 // 终场接到地图。纸钞沿用战斗场的原点、镜头偏移和缩放，人物坐标另按最后的脚底换算。
 const restLayer16=mk('fallen16',by('world'),crewBack)
 // 镜头附近的倒地者与白龙和路人一起按脚底排序，远处只存末帧记录。
 const rest30=[]
 function placeRest30(i,remains,dx,dy,z){
   const transform='translate('+dx+' '+dy+') scale('+z+')'
   for(const r of remains){
     rest30.push({name:'rests16-'+i+'-'+rest30.length,node:null,transform,
       id:r.id,pose:r.flat?'flat':'gasp',svg:r.svg,x:dx+z*r.x,y:dy+z*r.z})
   }
 }
 function dropRest30(r){
   if(r.node){r.node.remove();r.node=null}
 }
 function showRest30(r){
   const node=r.node=mk(r.name,restLayer16)
   node.setAttribute('transform',r.transform)
   node.setAttribute('stroke-linejoin','round');node.setAttribute('stroke-linecap','round')
   node.dataset.rest16=r.id;node.dataset.pose=r.pose
   node.innerHTML=r.svg
 }
 let drawnDepth30
 function orderStreet30(opening){
   drawnDepth30=actorY
   const rear=[],near=[]
   for(const p of walkingCast26()){
     const {node}=p
     if(node.style.display==='none'||!node.firstChild)continue
     if(node.parentNode===crewBack||node.parentNode===crewNear){
       const depth=p.drawY??p.y
       const pinned=opening||active||p.id===6||p.id===7||p.id===11||p.id===35||p.band===12||p.id===21&&!dragonRest
       const row=pinned?node.parentNode===crewNear:depth>actorY+10
       const stack=row?near:rear
       stack.push({node,y:depth})
     }
   }
   for(const r of rest30){
     if(opening||r.x<cam-210||r.x>cam+1490){
       if(r.node){
         if(opening||farPasser30(r.x))dropRest30(r)
         else if(r.node.parentNode!==restLayer16)restLayer16.append(r.node)
       }
       continue
     }
     if(!r.node)showRest30(r)
     const stack=r.y>actorY+10?near:rear
     stack.push(r)
   }
   // 仅在先后次序变动时移动节点。相同落点沿用队列顺序。
   function arrange(layer,list){
     list.sort((a,b)=>a.y-b.y)
     let next=null
     for(let i=list.length-1;i>=0;i--){
       const n=list[i].node
       if(n.parentNode!==layer||next&&!(n.compareDocumentPosition(next)&4))layer.insertBefore(n,next)
       next=n
     }
   }
   arrange(crewBack,rear);arrange(crewNear,near)
 }
 const signLayer16=mk('bunSign16',by('world'),crewBack)
 const cameo16={at:null,away:false,fly:0,look:-1}
 const down16=new Set()
 const signX16=5706,signY16=349
 function clearCameo16(){
  jab16=null;cameo16.at=null;cameo16.away=false
  for(const r of rest30)dropRest30(r)
  rest30.length=0
  down16.clear();signLayer16.replaceChildren();restLayer16.replaceChildren()
 }
 function signKick16(p){
  const f=cameo16.away?31:clock-cameo16.at
  if(f>=3){
   if(!signLayer16.firstChild)signLayer16.innerHTML=window.bunBoard16()
   const t=Math.min(1,(f-3)/15),b=R.cap((f-18)/6)
   const lift=150*(1-t)+315*t*(1-t)+47*b*(1-b)
   signLayer16.setAttribute('transform','translate('+(signX16-67+92*t)+' '+(signY16-9-lift)+') rotate('+(-9-269*t-4*b)+') scale(.63)')
  }
  if(f>=29||cameo16.away){
   dropPasser30(p);if(p.node.style.display!=='none')p.node.style.display='none';p.slide05=null;cameo16.away=true;return
  }
  if(f<3)return
  const h=f-3,u=Math.max(0,h-7)/19
  const dx=cameo16.fly*R.smooth(h/4)+u*(584+168*u)
  const jump=u*(1160-330*u)
  const sgn=h<7?-cameo16.look:-1
  const frame=h<5?[0,1,2,4,5][h]:h<7?2:Math.min(3,Math.floor((h-7)/3))
  const raw=window.capoeira01({},h<5?'hurt':h<7?'guard':'leap',frame)
  const hit=h<3?'<path transform="translate('+(-cameo16.look*53)+' -112) scale('+(1-h*.22)+')" fill="#fff4ab" stroke="#2a2031" stroke-width="2.5" d="M0 -34L7 -11L32 -24L16 0L37 13L9 11L-6 36L-8 9L-35 11L-17 -5L-27 -28L-6 -14Z"/>':''
  const x=signX16+dx,y=signY16-jump
  const node=p.node
  node.style.display=''
  node._key='jump16'+h
  node.setAttribute('transform','translate('+x+' '+y+')')
  node.innerHTML='<g data-escape16="'+h+'"><g transform="scale('+(sgn*.743)+' .743)">'+sunlight05.cell(raw,x)+'</g>'+hit+'</g>'
  p.slide05={at:clock,ax:p.drawX,ay:p.drawY,moving:h>7,scale:''}
  p.drawX=x;p.drawY=y
  if(h===0)arena.foley23('chip',.6)
  if(h===7)arena.foley23('spring',.6,.8,1.14)
 }
 const cashRest=mk('parkCash09',by('world'),crewBack)
