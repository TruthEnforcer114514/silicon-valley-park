 function render(t){
  const stageView=by('movie'),focus=active?.i===13||dragonJump?'court':active?.i===15||invite30.on()?'garage':'walk'
  if(stageView.dataset.sceneView!==focus)stageView.dataset.sceneView=focus
  const away05=Math.abs(actorX-2890)
  if(away05>=620||active||freeAuto||freeCup>=0||clock<(parkTalk01??0)){
    parkTalk01=wait05=null
  }else if(parkTalk01===null){
    if(away05>408||Math.abs(actorX-foot05)>2||Math.abs(actorY-listen05)>2)wait05=clock
    if(wait05==null||clock<wait05)wait05=clock
    if(clock-wait05>=12)parkTalk01=clock
  }
  foot05=actorX;listen05=actorY
  if(!jumping02&&mode==='tour'&&clock===startAt[25940]-2&&actorX>25000&&actorX<26900)autoStub01=true
  const receipt=(seen.has(6)&&elapsed-slipAt01>=66)||autoStub01?'issued':'waiting'
  stageView.receiptTick03=elapsed
  if(stageView.dataset.sceneReceipt!==receipt)stageView.dataset.sceneReceipt=receipt
  const opening=playhead<first
  const run=playhead<finalCue
  const vacant02=run&&cam>22600&&cam<24520&&(active?.i===13||done.has(13))
  if(vacant02&&!cans02.firstChild)cans02.innerHTML=sunlight05.cell(arena.dragonStart(0,-1,'seat01empty'),24190)+(alley02.rest||'')
  if(!vacant02&&cans02.firstChild)cans02.replaceChildren()
  const behind=opening?by('car'):cam>17250&&cam<19500?crewBack:by('hero')
  if(layer.nextSibling!==behind)by('world').insertBefore(layer,behind)
  cashRest.style.display=run&&(hopeRest?.side||hopeRest?.book)?'':'none'
  if(by('floorSun05'))by('floorSun05').style.display=!run||active?'none':''
  if(!run){
     if(crewBack.style.display!=='none'){
       for(const p of walkingCast26())dropPasser30(p)
       for(const r of rest30)dropRest30(r)
     }
     restLayer16.style.display=signLayer16.style.display='none';tin05.reset();tin05.show(clock,actorX,actorY,false,false);crewBack.style.display=crewNear.style.display=layer.style.display=speech.style.display='none';return}
  for(const g of [crewNear,crewBack,layer,speech])g.style.display=''
  restLayer16.style.display=signLayer16.style.display=run&&!opening?'':'none'
  renderAlly26()
  const chatter=[]
  // 四个人始终同席。笑场沿用自己的曝光表，与主角距离和方向无关。
  const jumping06=dragonJump&&dragonJump.jump>=0
  for(const p of people){
   const {id,x,y,band,role,node}=p
   if(id===11&&cameo16.at!==null&&(cameo16.away||clock>=cameo16.at+3)){
    signKick16(p);continue
   }
   const isDown=id===21&&dragonRest&&done.has(13)
   const resting=id===36&&hopeRest
   const posX=resting?hopeRest.x:isDown?dragonRest.x:id===21?24190:id===12?6138:id===11?signX16:(streetMarks02[id]?.[0]??x)
   const reach16=id===6||id===7||id>=13&&id<=16?360:300
   const joined=id===3||band===12||id===36&&crossing21?.reentry
   const gone=joined||down16.has(id)||(opening||id===4)||posX<cam-(resting?220:id===21?476:reach16)||posX>cam+(id===21?1660:resting?1500:1280+reach16)||done.has(band)&&!isDown&&!resting||active?.i===band||
    (id===11&&done.has(5))
   if(freeCup>=0||freeAuto)p.take05=null
   if(gone){if(node.firstChild&&(id===21||opening||active?.i===band||done.has(band)||down16.has(id)||farPasser30(posX)))dropPasser30(p);p.slide05=null;p.clearAt02=null;p.motion36=p.take05=null;if(node.style.display!=='none')node.style.display='none';continue}
   if(node.style.display)node.style.display=''
   if(id===35){
    if(node.parentNode!==crewBack)crewBack.append(node)
    p.slide05=null;p.returning=null;p.drawX=x;p.drawY=y
    if(node._key!=='roof20'){
     node._key='roof20'
     node.setAttribute('transform','translate('+x+' '+y+') scale(.635)')
     node.innerHTML=sunlight05.cell('<g data-roof20="watch"><ellipse rx="63" ry="6" cy="-2" fill="#241e3e" opacity=".28"/>'+window.capoeira01({},'low',8)+'</g>',x)
    }
    continue
   }
   if(id===6||id===7){pairDraw03(p);continue}
   if(id>=13&&id<=16){eggsDraw03(p);continue}
   if(resting){p.slide05=null;showHope09(p);continue}
   const parent=(id===11||id===21&&!isDown||band===12)?crewBack:!active&&!opening&&id!==21&&id!==36?node.parentNode:(isDown?dragonRest.y:y)>actorY+10?crewNear:crewBack
   if(node.parentNode!==parent)parent.append(node)
   // 跑图从入镜点起算，镜头内避免按世界时钟跳进动作中段。E 可在设施处重放。
   const cueKey=({4:0,6:'swing',7:'swing',9:1,10:1,11:1,12:1,13:'egg',14:'egg',15:'egg',16:'egg',17:2,18:2,19:2,20:2,24:3,25:3,26:4,27:4,28:4,29:4,30:4,31:4,32:'photo',33:'photo',34:'photo',35:'photo',2:5,3:5,21:'ball',22:'ball',23:'ball',37:6,38:6})[id]
   const forced=timed.get(cueKey)
   const reveal01=!(id===3&&(!seen.has(5)||clock-(timed.get(5)??-1e4)<31))&&!(id===2&&(!seen.has(5)||clock-(timed.get(5)??-1e4)>17))&&!(id===18&&actorX<12990)&&!((id===37||id===38)&&(!seen.has(6)||forced===undefined||clock-forced>115))
   if(!reveal01)p.take05=null
   const offset=id>=26&&id<=31?(id-26)*5:[13,14,15,16].includes(id)?(id-13)*4:id===7?8:0
   if(reveal01&&!opening&&(!active||id!==36)&&!freeAuto&&freeCup<0&&Math.abs(actorX-x)<(id===8?554:id===11?860:620)){
    if(!p.take05||p.take05.start>clock+64||p.take05.event!==forced){
     const replay=forced!==undefined&&clock-forced<25
     p.take05={start:clock+(replay&&id===38?31:replay&&id===37?8:replay?offset:id>=26&&id<=31?0:offset%5),event:forced,dir:id===6||id===4||id>=13&&id<=16||id>=26&&id<=30?1:id===7||id===11||id===31?-1:actorX<x?-1:1}
    }
   }
   const step=p.take05?clock-p.take05.start:-1,lap=id===11&&step>=0?goalTick03(clock)-25:step<0?-1:id===36||id===37||id===38?step:step%(id>=26&&id<=31?84:76+id%4*3)
   const riverClock03={"26":[16,4,4,5,7,3,3,6,6,4,4,22],"27":[18,5,5,5,6,4,5,4,5,4,7,16],"28":[14,5,5,4,3,3,3,8,6,5,6,22],"29":[13,5,5,2,3,7,9,4,5,5,5,21],"30":[14,5,4,5,4,3,3,6,4,6,6,24],"31":[14,5,7,5,3,4,4,6,7,6,5,18]}
   const atRiver03=!opening&&(!active||id!==36)&&freeCup<0&&id>=26&&id<=31
   const ticketTime03={"2":[2,1,2,1,2,1,1,1,2,1,2,2],"37":[4,3,3,2,2,2,4,2,3,3,3,5],"38":[4,2,3,2,3,3,2,2,3,4,3,5]}
   const ticketShow03=ticketTime03[id]&&(!active||id!==36)&&!opening&&freeCup<0&&p.take05
   const cel=ticketShow03?(()=>{let z=lap;for(let i=0;i<12;i++){z-=ticketTime03[id][i];if(z<0)return i}return 11})():atRiver03?(()=>{let u=lap<0?0:lap;for(let i=0;i<12;i++){u-=riverClock03[id][i];if(u<0)return i}return 11})():!opening&&(!active||id!==36)&&freeCup<0&&lap>=0&&lap<(id===2?18:36)?Math.floor(lap/3):-1
   const pulse=(clock+id*15)%101,beat=Math.floor((clock+id*9)/4)
   let pose=role==='shield'?'guard':'rest',left=actorX<x?-1:1,px=x,py=y,face=0
   if(pulse<13&&pose==='rest')pose='gasp'
   if(cel<0&&[5,19,25].includes(id)){
    const k=p.take05?Math.max(0,lap-36)*3:(clock+id*21)%146
    if(k<96){
     px+=(k<48?k:96-k)*1.35
     left=k<48?1:-1
     pose='park'+Math.floor(k/4)%8
    }else {if(k<105&&id!==24)pose='parkBrake'}
   }
   if([13,14,15,16].includes(id)){pose=pulse<60?'rest':'gasp';left=1}
   if(id===20)pose=pulse<38?'drawFlare':'rest'
   if(id===37)pose=pulse<38?'gasp':'rest'
   if(id===11||id===35)left=-1
   if(id===35)px+=53
   if(id===11){px=signX16;py=signY16}
   if(id===18){px+=56;py+=21}
   if(id===17)px-=69
   if(id===6)px+=10
   
   if(id===38)px+=40
   if(id===22||id===23){py=384;px=id===22?23347:23596}
   if(id===18||id===30)pose='rest'
   if(band<0)py+=17
   if(active&&id===36)px+=Math.round(p.lean||0)
   if(id===5&&pulse<16)pose='parkHop'
   if(!active||id!==36){
    const mark=streetMarks02[id]
    if(mark){
     const dx=px-x-(id===6?10:id===11?signX16-x:id===18?56:id===38?40:0)
     px=mark[0]+dx*.74
     py=mark[1]
    }
    if(!opening&&id!==21&&band!==12&&id!==36){
     const row=py>actorY+10?crewNear:crewBack
     if(node.parentNode!==row)row.append(node)
    }
    if(id===36){
     const dist=px-actorX
     if(Math.abs(dist)>161||!p.side)p.side=dist>=0?1:-1
     let shift=p.side*Math.max(0,127-Math.abs(dist))
     if(dist*p.side<0){p.side*=-1;shift*=-1}
     if(p.motion36?.at!==clock)p.lean=(p.lean||0)+R.cap(shift-(p.lean||0),-18,18)
     px+=p.lean
    }
   }
   const size=id===11?.743:[4,35,21,36].includes(id)?.89:.835
   if(id===17)pose='rest'
   if(id===24)pose='rest'
   if(id===6&&clock-(timed.get('swing')??-1e5)<30)pose='parkHop'
   if([9,10,12].includes(id)&&clock-(timed.get(1)??-1e5)<36)pose=id===10?'parkBrake':'parkHop'
   if(id===19&&clock-(timed.get(2)??-1e5)<36)pose='parkWave'
   if([32,33,34].includes(id)&&clock-(timed.get('photo')??-1e5)<50)pose='rest'
   if([13,14,15,16].includes(id)&&clock-(timed.get('egg')??-1e5)<56)pose='rest'
   if(id===8&&freeCup>5&&freeCup<68)pose=freeCup<29?'parkBrake':'parkWave'
   if(cel>=0&&id!==11)left=p.take05?.dir??(id===31?-1:1)
   pose=id===11&&!active?'sign':arena.propPose(id,pose,pulse,clock)
   const prop=!window.airCels03.has(id)&&typeof parkProp==='function'?inkBrush04(parkProp(id,pose,pulse,clock,timed,seen,left),'play'):''
   
   const assembly=id===21&&arena.dragonStart
   const teamMode=jumping06?'seat01jump':'seat01circle'
   const di=jumping06?dragonJump.jump:Math.floor((clock+38)/2)%48
   if(assembly){
    left=isDown?dragonRest.look:-1
    if(isDown){px=dragonRest.x;py=dragonRest.y;glance09(dragonRest,size)}
    else{px=24190;py=369}
   }
   if(p.returning&&assembly&&!isDown)p.returning=null
   if(p.returning){
    const f=p.returning,u=R.smooth((clock-f.at)/6)
    px+=Math.round((f.x-px)*(1-u));py+=Math.round((f.y-py)*(1-u))
    if(u>=1)p.returning=null
   }
   // 尚未开演或两次表演之间，仍拿着本人的道具。已落地的行李箱留在原处。
   let quiet03=-1
   if(cel<0&&window.airCels03.has(id)&&!onBins06(id)){
    if(/^park[0-7]$/.test(pose)&&(id===5||id===25))quiet03=7+Number(pose[4])%4
    else if(id===19&&/^park[0-7]$/.test(pose))quiet03=4+Number(pose[4])%4
    else quiet03=(lap>=36||id===2&&lap>=18)?11:0
    if(id===8&&freeCup>=0)quiet03=[0,1,2,3,4,5,6,7,8,9,10,11][Math.min(11,Math.max(0,Math.floor((freeCup-5)/5)))]
    if(!/^(park[0-7])$/.test(pose)&&p.take05)left=p.take05.dir
   }

   if([18,24,26,28,30].includes(id)){
     const f=cel>=0?cel:quiet03>=0?quiet03:0
     if(p.idle27?.look!==left||p.idle27.frame30!==f)p.idle27={look:left,frame30:f,ink:arena.street(id,f,left)}
   }
   const act36=id===36&&(invite30.on()?{phase:'letter',look:-1,f:invite30.frame()}:apricotStep36(p,px,py,cel))
   if(act36)left=act36.look
   else if(cel>=0)seenCels.set(id,(seenCels.get(id)||0)|(1<<cel))
   const key=sunlight05.mode(px)+'|'+(act36?[act36.phase,act36.f,left].join('.'):assembly?(isDown?'down'+arena.dragonTwitch(dragonRest.age+(clock-dragonRest.at)*1000/HZ)+'.'+left+'.'+dragonRest.peek+dragonRest.gaze:teamMode+di+'.'+left):cel>=0?'cue.'+cel+'.'+left:quiet03>=0?'quiet.'+quiet03+'.'+left:[pose,face,left,quiet03,prop].join('|'))
   if(assembly&&!isDown)paintParty02(node,alleyState02())
   else if(node._key!==key){
    const group=assembly?(isDown?arena.dragonDown(dragonRest.age+(clock-dragonRest.at)*1000/HZ,left,dragonRest.peek,dragonRest.gaze):arena.dragonStart(di,left,teamMode)):''
    const view=act36?.phase==="letter"?arena.showLetter30(act36.f,clock):act36?arena.ink36(act36.phase,act36.f,left):assembly?'<g data-phase="'+(isDown?'down':jumping06?'jump':'seat')+'" data-cast="21" data-frame="'+di+'">'+group+'</g>':null
    const celPaint06=sunlight05.cell((assembly&&!isDown?'':'<ellipse rx="59" ry="8" cy="0" fill="#141431" opacity=".18"/>')+(view||(id===35?window.capoeira01({},'stand',0):cel>=0?arena.street(id,cel,left):quiet03>=0?arena.street(id,quiet03,left):arena.portrait(id,role,p.outfit,pose,left,face)+prop)),px)
    node.innerHTML=assembly||opening?celPaint06:sunlight05.passer06(celPaint06,id,left,px)
    if(isDown)node.dataset.glance=dragonRest.peek;else delete node.dataset.glance
    node._key=key
   }
   const prev=p.slide05
   const flow=prev&&clock===prev.at+1&&Math.abs(p.drawX-px)<105&&Math.abs(p.drawY-py)<120
   const moving=flow&&(px!==p.drawX||py!==p.drawY)
   p.slide05={at:clock,ax:flow?p.drawX:px,ay:flow?p.drawY:py,moving,scale:' scale('+(-left*size)+' '+size+')'}
   p.drawX=px;p.drawY=py
   const tr=`translate(${px} ${py}) scale(${-left*size} ${size})`
   if(node.getAttribute('transform')!==tr)node.setAttribute('transform',tr)
  }
  orderStreet30(opening)
  tin05.show(clock,actorX,actorY,!jumping02&&!done.has(13),!active&&!done.has(13),false)
  if(recordTime!==clock){
   const next=ev.render(cam,elapsed/HZ,people)||''
   if(next!==layer._last){layer.innerHTML=inkBrush04(next,'play');layer._last=next}
   recordTime=clock
  }
  photoTick23()
  const s=chatter.join('')
  if(speech._last!==s){speech.innerHTML=s;speech._last=s}
 }

 
