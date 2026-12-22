function tick69(dt,scaled,boostMs){
 if(duel?.defy&&roda01(duel.q)){cel69='抓0';time+=dt;paint();return true}
 if(!act69&&pending69&&!beat&&!slip)start69(choose()===2?'下拍':'挑升')
 if(!act69&&held69===1&&carried?.hp===0&&!freeGrip27(carried)&&clock-(carried.zero23??-Infinity)>=230){
   lock69=keys.has('j');release12()
 }
 if(!act69&&held69){
 if(held69===1&&keys.has('j')){grabPunch72()}
 else if(held69===2&&keys.has('j')&&!lock69){start69('抛箱');lock69=true}
 else{
 let u=+keys.has('d')-keys.has('a'),v=+keys.has('s')-keys.has('w'),d=Math.hypot(u,v)||1
 if(held69===2){
 const fast=!!fastKey&&keys.has(fastKey)
 if(u||v){
 if(u)facing=u
 const ms=fast?540:720, speed=fast?.285:.145
 walkBounded(u*dt*speed/d,v*dt*speed*.5/d)
 stride=(stride+dt*720/ms)%720
 cel69=(fast?'抱箱跑':'抱箱走')+Math.floor(stride/120)
 }else{stride=0;cel69='持箱'}
 paint();return true
 }
 if(u||v){walkBounded(u*dt*.145/d,v*dt*.075/d);stride=(stride+dt)%720}
 cel69=u||v?'抓'+(10+Math.floor(stride/120)):'抓0'
 paint();return true
 }}
 let a=act69;if(!a)return false
 let t=a.t+=(dt+(a.kind==='连打'?boostMs*.45:0)),k=a.kind,once=(time,cb)=>{if(t>=time&&!a.hit){a.hit=true;cb()}}
 if(k==='风车')windTick15(a,dt)
 else if(k==='脱手')cel69=t<68?'风'+a.lostIndex:(a.lostIndex>=3&&a.lostIndex<=6?'回身':'风12')
 else if(k==='投人')pitchTick15(a)
 else if(k==='挑升'){
 cel69=cel29(k,t)
 once(196,()=>strike69(a,267,143,24,996))
 if(a.link&&t>=link29(k)[1]){start69('下拍');cel69='翻鳍'}
 }else if(k==='下拍'){
 cel69=cel29(k,t)
 once(105,()=>strike69(a,260,315,31,-2150))
 if(a.link&&t>=link29(k)[1]){start69('回旋');cel69='回旋0'}
 }else if(k==='回旋'||k==='冲旋'){
 const rush=k==='冲旋'
 const u=Number(keys.has('d'))-Number(keys.has('a')),v=Number(keys.has('s'))-Number(keys.has('w'))
 const dist=Math.min(dt,a.d-(t-dt))*(rush?.56:.34)/(Math.hypot(u,v)||1)
 const guard30=duel?.i===13&&!duel.open&&duel.q.hp>0&&duel.q.state==='ready'&&!behind22(duel.q)
 if(u||v)walkBounded(u*dist,v*dist*.5)
 else if(rush&&!a.steered)walkBounded(facing*.56*Math.min(dt,Math.max(0,220-(t-dt))),0)
 if(u||v)a.steered=true
 if(guard30&&behind22(duel.q))pivotDragon30(duel)
 a.box=[x-208,y-height73,416,height73+15]
 cel69=cel29(k,t)
 while(a.hits<(rush?4:6)&&t>=32+a.hits*49){a.hits++;strike69(a,208,height73,rush?2:5,a.hits===(rush?4:6)?-580:140,true)}
 }else if(k==='回身')cel69='回身'
 else if(k==='肘击'){
 cel69=cel29(k,t)
 if(t<214){walkBounded(facing*dt*.58,0);if(!a.hit&&punchable19().some(q=>Math.abs(y-q.z)<=45&&(q.x-x)*facing>0&&Math.abs(q.x-x)<205&&q.lift<=175)){a.hit=true;strike69(a,151,175,18,820)}}
 }else if(k==='抓举'){
 if(held69===1)x=a.fromX+(a.toX-a.fromX)*ease78(t/74)
 cel69=held69===1?'抓0':t<118?'俯身':'持箱'
 }
 else if(k==='连打'){
 cel69=t<cycle*.13?'抓0':'抓'+(1+a.idx*3+(t<cycle*.31?0:t<cycle*.64?1:2))
 once(cycle*.31,()=>hitGrab12(a))
 }else if(k==='抛箱'){
 cel69=t<95?'持箱':'抛出'
 once(95,()=>{held69=0;throwBox12()})
 }else if(k==='家传'){
 if(!a.rung&&t>=900){a.rung=true;ding69();strike69(a,1200,540,4,235,true,'震禅');$('stat').textContent='收圈 · 空格接拳'}
 const z=t-(a.fist19??1140)
 const i=familyPose25(a)
 if(a.second&&z>=0){
 a.label='杀鲸霸拳'
 once(a.fist19+219,()=>strike69(a,420,310,120,1110,false,'霸拳'))
 }
 cel69='家'+i
 }
 if(act69===a&&t>=a.d){
 if(k==='抓举'&&a.tossNext&&held69===1){act69=null;prepToss14()}
 else if(k==='抓举'&&a.throwNext&&held69===2){lock69=keys.has('j');start69('抛箱');cel69='持箱'}
 else
 if(['挑升','下拍','回旋','冲旋'].includes(k)){start69('回身');cel69='回身'}
 else if(k==='连打'&&keys.has('j')&&(freeGrip27(carried)||carried?.hp>0||clock-carried?.zero23<365)){grabPunch72();act69.autoChain=true;act69.t=t-a.d;cel69='抓0'}
 else{act69=null;cel69=held69===1?'抓0':held69===2?'持箱':''}
 }
 time+=dt;paint();return true
}
let collect30=false
 const paintSlots30=new Map()
 let whaleSlot30=null
 function commit30(){
   collect30=false
   for(const [id,ink] of paintSlots30)drawLayer23(id,ink)
   paintSlots30.clear()
   if(whaleSlot30){drawActor23(...whaleSlot30);whaleSlot30=null}
 }
function patchLayer30(node,id,html){
 if(!html||!node.firstChild||node._first23!==node.firstChild||node._last23!==node.lastChild)return false
 if(id==='shadows'){
  const change=/(?:^| )(transform|cx|cy|rx|ry|opacity)="([^"]*)"/g
  const parts=html.match(/<(?:ellipse|use) [^>]*\/>/g)
  if(!parts||parts.length!==node.childElementCount||parts.join('')!==html)return false
  const shape=html.replace(change,'')
  if(shape!==node._mark23.replace(change,''))return false
  for(let i=0;i<parts.length;i++){
   const el=node.children[i]
   for(const [,k,v] of parts[i].matchAll(change))if(el.getAttribute(k)!==v)el.setAttribute(k,v)
  }
  return true
 }
 if(id!=='targets'&&id!=='over'||!html.includes('id="duelInk06-'))return false
 const root=/(<g id="duelInk06-\d+" [^>]*><g transform=")(translate\([^"]+\))/g
 const moves=[]
 const still=html.replace(root,(_,lead,xy)=>{moves.push(xy);return lead})
 if(!moves.length||still!==node._mark23.replace(root,'$1'))return false
 const old=node.querySelectorAll('g[id^=duelInk06-]>g:first-child')
 if(old.length!==moves.length)return false
 for(let i=0;i<moves.length;i++)if(old[i].getAttribute('transform')!==moves[i])old[i].setAttribute('transform',moves[i])
 return true
}
function releaseBattle30(){
 // 离场已在街上留下倒地动作、脚点和进度，只撤销战斗渲染层。
 if(duel?.chase30)endChase30(duel)
 for(const id of ['shadows','lanes','floor19','debris','backprints','backdouble','targets','prints','double','actor','pulse51','effects','over','kickStars04','debug','flash69','flareChase30']){
  const el=$(id)
  if(!el)continue
  el.replaceChildren()
  el._mark23=el._sprite23=''
  el._first23=el._last23=el._outer23=el._units30=null
 }
 for(const q of team)q.floorNode19=q.idle27=null
 cacheArt12.clear();history51=[];echo=follow=null
 collect30=false;paintSlots30.clear();whaleSlot30=null
}
let newFloor30=false
function drawLayer23(id,markup){
 if(collect30){paintSlots30.set(id,markup);return}
 const node=$(id)
 if(markup===node._mark23&&node._first23===node.firstChild&&node._last23===node.lastChild)return
 if(!patchLayer30(node,id,markup))node.innerHTML=markup
 node._mark23=markup;node._first23=node.firstChild;node._last23=node.lastChild
}
function drawActor23(x,y,a,svg){
 if(collect30){whaleSlot30=[x,y,a,svg];return}
 const node=$('actor')
 if(!svg){if(node.firstChild)node.replaceChildren();node._sprite23='';node._outer23=null;return}
 const same=node._outer23&&node._outer23===node.firstChild&&node._sprite23===svg
 if(!same){
   node.innerHTML=tr(x,y,'<g id="whaleLocal30" transform="'+a+'">'+svg+'</g>');node._sprite23=svg;node._outer23=node.firstChild
   return
 }
 const outer=node._outer23,inner=outer.firstChild,t='translate('+x+' '+y+')'
 if(outer.getAttribute('transform')!==t)outer.setAttribute('transform',t)
 if(inner.getAttribute('transform')!==a)inner.setAttribute('transform',a)
}
function paint(){
 if(duel?.chase30&&(!synced05(duel.q)||duel.chase30.cast!==born))endChase30(duel)
 if(protectedApricot30()&&!duel.cage&&duel.q.hp<=banFloor30)beginBan09(duel)
 if(duel?.cage)return drawCageLayer09(duel.cage)
 // 在最后一次命中结算完才释放抓取和输入，所有击倒方式进同一段原画。
 if(duel?.i===15&&duel.q.hp===0&&!duel.hope09){
  const q=duel.q
  if(q===carried){q.x=x+facing*132;q.z=y;q.look=-facing}
  state12(q,'out');ground19(q)
 }
 const m=beat?beat.m:0,t=beat?beat.t/cycle:0,atk=!!beat,n=atk?fistCel08(t):0;
 const zoom=.46+(y-366)*.00045;
 let upper;
 const waiting=!atk&&!dx&&!dy&&!ox&&!oy&&!auto;
 if(waiting)upper=idlePose(quiet,dragonFaceOn05()?0:idleKind);else if(!n)upper=still[0];else if(n===3){const h=match09();upper=still[1][m%2]+(h?reach09(h,moves[m][2]):moves[m][2])}else{
 const [body,front]=bodies[m%2?'R':'L'][n],[arm,hand,fx]=moves[m][n-1];upper=pairArm09(match09(),body,arm,front,hand,fx,(m===3&&n===2&&duel?.i===13&&typeof whaleKnuckle08==='function'?whaleKnuckle08():''))}
 if(!waiting&&duel?.i===13&&duel.q.hp>0)upper=ringFace09(upper,dragonFaceOn05())
 const feet=dx||dy||ox||oy?feetAt(ox/zoom,oy/zoom):stepStill[n===1||n===2?m%2:2];
 let svg=feet+'<g id="torso">'+upper+'</g>';
 if(running){
 const cel=Math.floor(stride*6/500+1e-7)%6;
 if(sprinting){
 const streak=cel===1||cel===4?'<path fill="#263584" d="M-9 301l109 -9 -8 6ZM14 322l99 -13 -3 6Z"/>':'';
 const dust=cel===0||cel===3?'<path fill="#fffdf4" stroke="#263584" stroke-width="3" d="M181 469Q133 472 123 459Q111 441 131 446Q130 426 147 444L169 459Q152 432 168 440Z"/>':'';
 svg=g('translate(-75 -2)',streak+dust+sprintCels[cel])
 }else svg=g('translate(-35 -6)',runCels[cel])
}
 if(slip)svg=slideCels[slip.cel];
 if(cel69)svg=heldArt72(duel?.i===13&&(cel69==='家7'||cel69==='家8')?'家6':cel69,zoom);svg=gathering27()?heroMeet27(gathering27()):castPunch09(svg);if((castFacing09()||facing)<0)svg=g('translate(456 0) scale(-1 1)',svg);
 if(window.parkFight?.lightCel05&&!window.parkFight.sunBody30)svg=window.parkFight.lightCel05(svg)
 cam=0;visuals();
 if($('actor').parentNode!==$('front'))$('front').append($('actor'));
 drawActor23(whaleBase09()-cam,y,'scale('+zoom+') translate(-228 -470) rotate('+recoil12()+' 228 465)',clash23()?.hero?'':svg);

 render51(tr(x,y,g('scale('+zoom+') translate(-228 -470)',svg)));
 $('info').textContent=(pause?'暂停　':'')+(dy<0?'向上':dy>0?'向下':'')+(dx>0?'向右':dx<0?'向左':dy?'侧移':'原地')+'　'+(slip?(slip.cel?'后撤':'前滑'):running?(sprinting?'奔跑':'小跑'):brake?'刹车':atk?names[m]:dx||dy?'微调':idleLabels[idleKind]);
 flash12();hud12();
}
function advance(dt){
 const elapsed30=dt,hits30=session.loss
 clock+=dt;tickInjection09();
 const slowTime=tick51(dt);if(duel?.cage){paint();return}
 if(duel?.i===15&&synced05(duel.q)&&!duel.chase30)startChase30(duel)
 let hold=Math.min(freeze,dt);freeze-=hold;dt-=hold;
 if(!dt){if(!locked27())mend21(elapsed30,hits30);paint();return}
 // Camera and player follow the input clock. The rack, ball and fragments share simulated time.
 const scaled=dt-Math.max(0,slowTime-hold)*(1-dilation);
 world+=scaled;
 update12(dt,scaled,Math.max(0,slowTime-hold));duelTick(dt);if(locked27()){paint();return}mend21(elapsed30,hits30);readKey23(dt);if(duel?.hope09){paint();return}if(stiff>0||stopped12()){paint();return}


 if(tick69(dt,scaled,Math.max(0,slowTime-hold)))return; if(requestStep&&(!beat||beat.tried))beginStep();
 if(slip)return advanceStep(dt);
 dx=+keys.has('d')-keys.has('a');dy=+keys.has('s')-keys.has('w');
 

 const punch=latched||(keys.has('j')&&!lock69)||queued;
 if(!beat&&punch&&!pending69){if(dx&&!keys.has('shift')&&!running)facing=dx;startPunch()}
 if(beat){beat.t+=dt-Math.max(0,slowTime-hold)*(1-cycle/fastCycle22);if(beat.t+1e-7>=cycle){let extra=Math.max(0,beat.t-cycle);beat=null;if(punch&&!pending69&&(!auto||time%720+dt<540)){if(dx&&!keys.has('shift'))facing=dx;startPunch(extra)}else chain=0}}
 if(beat||keys.has('shift')||auto){clearSprint()}
 if(dx||dy)brake=0;
 const stopping=brake>0;
 if(stopping){dx=lastX;dy=lastY}
 const norm=Math.hypot(dx,dy)||1,sliding=beat||keys.has('shift')||stopping;
 sprinting=!!(fastKey&&keys.has(fastKey)&&!sliding&&({a:-dx,d:dx,w:-dy,s:dy})[fastKey]>0);
 if(sprinting){lastX=dx;lastY=dy}
 running=!!((dx||dy)&&!sliding);
 if(running){if(dx)facing=dx;const priorStep=Math.floor(stride/250);stride=(stride+dt)%500
   if(priorStep!==Math.floor(stride/250))foot23(window.park?.surface23?.()||'shoe',x/1080,sprinting,priorStep,true)
 }else stride=0;
 const amp=stopping?85.1*(brake**2-Math.max(0,brake-dt)**2)/(180*dt):running?(sprinting?153.18:85.1):17;
 brake=Math.max(0,brake-dt);
 let sx=dx*amp/norm,sy=dy*amp*.5/norm;
 const px=x,py=y;walkBounded(sx*dt/movePeriod,sy*dt/movePeriod);if(px===x)sx=0;if(py===y)sy=0;
 if(running){ox=oy=phase=0;if(!(sx||sy))running=sprinting=false}else if(sx||sy){
 phase=(phase+dt/310)%1;
 const lead=Math.sign(sx||sy),swing=lead*.19*(1-Math.cos(phase*Math.PI*2));
 const r=1-Math.exp(-dt/28);
 ox+=(sx*swing-ox)*r;oy+=(sy*swing-oy)*r
 }else{phase=0;ox*=Math.exp(-dt/37);oy*=Math.exp(-dt/37);if(Math.abs(ox)+Math.abs(oy)<.08)ox=oy=0}
 if(beat&&!beat.tried&&beat.t>=cycle*.31){beat.tried=true;impact()}
 time+=dt;restTick(dt);paint()
}
