 function engage(p,spar=false,banDemo=false,source=null,marks27=null){
  if(!p||active||(!streetFoe06(p)&&!(p.id===21&&source===canCall06&&!done.has(13))))return
  if(!p||freeCup>=0||freeAuto||playhead<first||playhead>=finalCue)return
  const roadMs25=fast25
  clearRoad25()
  clearStep23();clearStride16();jab16=null
  keys.clear();freeMode();place05(actorX,actorY,cam);desk.classList.add('hide')
  const i=p.band,b=groups[i]
  if(i===15&&hopeRest)clearHope09()
  const crew=i===5?(spar?[b.crew[0]]:[b.crew[0],...b.crew.slice(1).sort((a,c)=>(c===p)-(a===p))]):i===13&&spar?[p]:i===13?[p,...[3,22,23].map((id,j)=>{
    const q=people.find(a=>a.id===id),sgn=actorX<p.x?1:-1
    const dx=[-74,-150,120][j]*sgn
    return {...q,x:p.x+dx,y:p.y,drawX:(p.drawX??p.x)+dx,drawY:p.drawY}
  })]:[p,...b.crew.filter(q=>streetFoe06(q)&&q!==p)]

  const {zoom,py}=foot16(actorX,actorY)
  const px=R.cap((actorX-cam-49)/zoom,32,1048)
  const left=actorX-cam-px*zoom,top=actorY-py*zoom
  const foot07=i===13&&!spar?(marks27||landAlley02()):null
  const streetFeet26=q=>{
    const mark=streetMarks02[q.id]
    if(q.node?.style.display==='none')return mark||[q.x,q.y]
    const t=q.node?.transform.baseVal
    if(t?.numberOfItems&&q.node.dataset.life16!=='swing'&&q.id!==35){
      const m=t.getItem(0).matrix
      return [m.e,m.f]
    }
    return [q.drawX??q.x,q.drawY??q.y]
  }

  const list=crew.map((q,n)=>{
   let side=(q.drawX??q.x)>=actorX?1:-1
   if(px<245)side=1
   if(px>818)side=-1
   if(i===5&&!spar){
    const X=((q.drawX??q.x)-cam-left)/zoom,Z=((q.drawY??q.y)-top)/zoom
    return [q.role,R.cap(X,74,1006),n===1?py:n?R.cap(Z,272,410):py,[0,320,850,1310][n]]
   }
   if(foot07){
    const feet=foot07.land[n]
    return [q.role,(feet[0]-cam-left)/zoom,(feet[1]-top)/zoom,[0,3648,2587,1886][n]]
   }
   if(i===13){
    const sign=px>690?-1:1
    let xi=px+[188,-102,338,485][n]*sign
    if(n===1&&xi<68)xi=px+101
    if(n===3&&xi>980)xi=px-289
    if(n===2&&xi>970)xi=px-220
    return [q.role,R.cap(xi,64,1016),R.cap(py+[0,0,28,-33][n],270,410),[0,720,1380,2090][n]]
   }
   const ph=(q.drawX??q.x)-cam-left,sx=ph/zoom
   let l=n?R.cap(sx,91,990):R.cap(px+side*R.cap(Math.abs(sx-px),128,166),91,990)
   if(i===15&&source===invite30)return [q.role,sx,py,465]
   if(i===15&&!n&&!banDemo&&!spar){
    const gap=R.cap(Math.abs((q.drawX??q.x)-actorX)/zoom,155,264)
    l=R.cap(px+side*gap,91,990)
   }

   const z=n?R.cap(((q.drawY??q.y)-top)/zoom,278,406):py
   return [q.role,l,z,i===1&&q.id===5?0:465+n*540]
  })
  const drawn=crew
  const entry=drawn.map((q,j)=>{
   if(i===1&&!spar&&!banDemo&&(q.id===6||q.id===7)&&q.node.dataset.life16==='swing'&&q.node.firstChild){
    const sx=(q.drawX-cam-left)/zoom,sy=(q.drawY-top)/zoom
    const outward=q.id===6?-1:1
    // 避开通用编队的大跨度换位。落地时两人仍保持原有左右次序。
    const side=Math.abs(sx-px)<81?outward:Math.sign(sx-px)
    const mark=sx+outward*(q.id===6?29:24)
    const goal=side>0?Math.max(mark,px+112):Math.min(mark,px-112)
    const X=R.cap(!j?px+side*R.cap(Math.abs(goal-px),112,157):goal,70,1008)
    const Z=R.cap(py+(j?outward*10:0),278,369)
    list[j][1]=X;list[j][2]=Z
    const m=q.node.transform.baseVal.getItem(0).matrix
    const offsetX=m.e-q.drawX,offsetY=m.f-q.drawY
    return {swing16:true,id:q.id,sx,sy,wait:q.id===6?52:124,offsetX,offsetY,zoom,ax:m.e,ay:m.f,seat:q.node.innerHTML}
   }
   if(foot07)return null
   const [u,v]=streetFeet26(q)
   return [(u-cam-left)/zoom,(v-top)/zoom]
  })
  const options={idle27:crew.map(m=>m.node?.style.display!=="none"?m.idle27:null),roadMs25,wave23:waves23.get(i),power19,banDemo,spar,entry:spar?[]:entry,ids:crew.map(q=>q.id),infect:done.has(13),group:i,unlock:i===13?done.has(5):i===15?done.has(13):true,left,top,zoom,px,py,list,skins:crew.map(q=>q.outfit),slow:done.has(5)&&i!==5}
  if(banDemo&&i===15)Object.assign(options,{unlock:true,slow:true,infect:true,entry:[]})
  forward30.reset()
  active={i,p,options,drawn,elapsed:0,finished:0,world:0,movement:new Set()}
  by('hero').style.visibility='hidden';render(clock/HZ)
  sunlight05.duel(actorX,left,zoom,cam);arena.start(options);arena.select21(nowSlot21())
  const live=arena.status()
  // 有针但未装备时，小克 保持常态战曲。首次装备由 scoreSync06 优先续播决战曲。



  active.boss12=banDemo||spar?0:i===15&&p.id===36?11:i===5?6:i===13?7:0
  scoreSync06();panel(live)
 }
