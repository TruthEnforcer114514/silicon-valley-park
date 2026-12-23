
 const arena=window.parkFight,station=R.stations
 function pairDraw03(p){
   const {id,node}=p,api=window.swingActors03
   const sample=paint16.swingPath16(clock,id-6), {x,y,angle}=sample
   const f=((clock%168)+168)%168,k=api.slot(id,f),pose=api.seated(id,k,angle)
   const key='pair03.'+k+'.'+x+'.'+y
   if(node._key!==key){
     const glance=id===6?k===4||k===5:k===6||k===7
     node.innerHTML='<g data-pair16="'+id+'" data-owner03="'+id+'" data-glance="'+(glance?100:0)+'" data-blink="'+Number(k===(id===6?6:4))+'" stroke-linejoin="round" stroke-linecap="round">'+pose.art+'</g>'
     node._key=key
   }
   if(node.parentNode!==crewBack)crewBack.append(node)
   node.dataset.life16='swing'
   node.setAttribute('transform','translate('+x+' '+y+')')
   p.drawX=x;p.drawY=y+34;p.slide05=null;p.returning=null
 }
 function eggsDraw03(p){
   const {id,node}=p
   const phase=paint16.foxTick24(clock)
   const {art,look,x:screen,y,k,act,rise,part}=window.eggActors03.sample(id,phase)
   if(id===13)p.idle27={look,ink:'<g transform="translate(0 '+(-rise)+')">'+art+'</g>'}
   const x=screen+10422
   const key='egg03.'+part+'.'+k+'.'+look+'.'+rise
   if(node._key!==key){
     const shadow='<ellipse rx="'+(54*(1-.08*rise/31))+'" ry="7" fill="#141431" opacity=".18"/>'
     const ink='<g data-dish16="'+id+'" data-action16="'+act+'" data-key03="'+k+'" transform="translate(0 '+(-rise)+')">'+art+'</g>'
     node.innerHTML=shadow+ink
     node._key=key
   }
   const layer=y>actorY+10?crewNear:crewBack
   if(node.parentNode!==layer)layer.append(node)
   node.dataset.life16='egg'
   node.setAttribute('transform','translate('+x+' '+y+') scale('+(-look*.835)+' .835)')
   p.drawX=x;p.drawY=y;p.slide05=null;p.returning=null
 }

 const streetMarks02={
   8:[2494,505],6:[2700,459],7:[3074,510],5:[3394,477],
   9:[5136,463],10:[5324,524],12:[6138,545],11:[5706,349],
   32:[8330,501],33:[8624,558],34:[8855,503],35:[8826,136],
   13:[10647,540],14:[11010,467],15:[11215,566],16:[11470,503],
   17:[12896,512],18:[13048,516],19:[13553,569],20:[13842,557],
   24:[15624,487],25:[15857,532],
   26:[17405,473],27:[17829,496],28:[18071,536],
   29:[18421,495],30:[18845,492],31:[19086,537],
   2:[20631,470],3:[21061,504],
   38:[25726,569],37:[26133,573]
  }
  let jumping02=false,ev=makeParkEvents(),dragonJump=null,dragonRest=null,hopeRest=null
 // 片头独角戏、桶上四人不参加街道配对。保留底包编号和已有通关存档的编号。
 const onBins06=id=>id===21||id===3||id===22||id===23
 const streetFoe06=p=>p.id!==1&&stageOf27(streetMarks02[p.id]?.[0]??p.x)===act21(actorX)&&!down16.has(p.id)&&p.id!==4&&!onBins06(p.id)&&p.band>=0
 const canCall06=Symbol('tin')
 // 后巷独立时钟。场景本身保持 24 帧，四人按 60 帧曝光，首次入镜起计。
 const alley02={elapsed:0,inFrame:false,sound:false}
 function alleyState02(){
  const d=dragonJump
  if(d?.stop>=0){
   const t=Math.min(245,d.stop)
   return t<36?{part:'stop',f:t,from:d.from}:{part:'jump',f:t-36,from:d.from}
  }
  return {part:'loop',f:Math.floor(alley02.elapsed*.06+1e-7)%300}
 }
 function quietAlley02(){
  if(alley02.sound){arena.laugh02('off',0,false);alley02.sound=false}
 }
 function soundAlley02(state){
  if(!soundOn||pausedShell||paused||held||ending||(active&&(active.i!==14||!finish.hidden))||document.hidden||!alley02.inFrame)return quietAlley02()
  const far=.64*R.smooth((actorX-24415)/1040)+.36*R.smooth((actorX-24640)/2080)
  const fade=1-R.smooth((actorX-edges21[11]+270)/270)
  arena.laugh02(state.part,state.f,true,far,fade*(1+.12*far)*(active?.i===14 ? .74 : 1))
  alley02.sound=true
 }
 function resetAlley02(){
  quietAlley02()
  alley02.inFrame=false;alley02.elapsed=0
  const node=by('mate21')
  if(node)node._key=''
 }
 function walkAlley02(dt){
  const visible=(!crossing21?.guide||crossing21.ms>=1200)&&(!active||active.i===14)&&!done.has(13)&&!jumping02&&playhead>=first&&playhead<finalCue&&24190-cam<1100&&actorX<edges21[11]
  if(!visible){
   if(alley02.inFrame)resetAlley02()
   return
  }
  if(!alley02.inFrame){
   alley02.inFrame=true
   // 被拍回时，角色滑落这段走完静拍，第一阵笑声随落地进来。
   alley02.elapsed=((crossing21?.reentry?crossing21.ms+180-(crossing21.guide?1200:0):0)+Math.max(0,dt))%5000
  }else alley02.elapsed=(alley02.elapsed+dt)%5000
  const state=alleyState02()
  soundAlley02(state)
  const node=by('mate21')
  if(node.style.display!=='none')paintParty02(node,state)
 }
 function paintParty02(node,state){
  const key='party02.'+state.part+'.'+state.f+'.'+state.from
  if(node._key===key)return
  const d=dragonJump
  const svg=arena.dragonStart({...state,feet:d?.feet27||d?.layout?.feet,walk27:d?.walk27,looks:d?.layout?.looks,depth:d?.layout?.depth},-1,'seat01party02')
  if(node._partyLast===svg&&node.firstElementChild?.dataset.party02===state.part){
   node.firstElementChild.dataset.frame=state.f
   node._key=key
   return
  }
  node._partyLast=svg
  const phase=state.part==='jump'?'jump':state.part==='stop'?'stop':'seat'
  const art='<g data-phase="'+phase+'" data-cast="21" data-frame="'+state.f+'" data-party02="'+state.part+'" stroke-linecap="round" stroke-linejoin="round"><g data-stage01="seat01circle">'+svg+'</g></g>'
  node.innerHTML=sunlight05.cell(art,24190)
  node._key=key
 }
 // 只留下地面饮料罐，书已入桶。战斗层和回看空桶都不重复绘制书。
 function keepProps02(){
  const tin=by('tin02')
  let rest=''
  if(tin&&tin.style.display!=='none'){
   const floor=[by('tinShadow05'),tin].map(el=>{
    const copy=el.cloneNode(true)
    copy.removeAttribute('id')
    for(const n of copy.querySelectorAll('[id]'))n.removeAttribute('id')
    return copy.outerHTML
   }).join('')
   rest+='<g data-can-rest02="" transform="scale('+(1/.89)+') translate(-24190 -369)">'+floor+'</g>'
  }
  alley02.rest=rest
 }
