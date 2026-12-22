// 只改清醒脸。22 的受击、发射、旋转、倒地表情不做全局替换。
function parkExpression(q,pose,face,art){
 if(face===0&&leadName05(q))return leadFace05(q,pose,art)
 if(face!==0||!/^p\d+$/.test(q.outfit))return art
 const id=Number(q.outfit.slice(1)),ink='#15132b',brown='#654158'
 const group=[6,13,15,23,30,35,11,2].includes(id)?'calm':[4,7,14,19,22,32,3].includes(id)?'impish':[5,10,17,21,25,28,31,33].includes(id)?'bold':'soft'
 const marks={
  calm:['M-15 2Q-2 -4 16 -1','M-9 0Q-3 1 10 -1',0],
  impish:['M-14 4Q0 4 15 -4','M-14 0Q-8 8 0 0Q6 7 13 -4',-1],
  bold:['M-13 5Q1 1 16 -3','M-14 -1Q-3 9 14 -5',0],
  soft:['M-16 4Q-3 -5 14 1','M-10 -1Q0 10 10 -1',2]
 }[group]
 const line=(d,c=ink,w=4.1)=>`<path stroke-linecap="round" stroke-linejoin="round" d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`
 const special=['parkBrake','parkWave','parkHop','parkMad'].includes(pose)
 const chin=group==='soft'||group==='impish'
 const head=chin?'M-140 1C-140 -91 -86 -141 9 -141C103 -141 157 -81 157 1C157 79 123 117 57 129C-37 135 -140 98 -140 1Z':
 'M-140 1C-140 -90 -88 -141 9 -141C103 -141 157 -81 157 1C157 72 136 106 63 127C-15 139 -140 93 -140 1Z'
 const cheek=chin?'M-121 57Q-72 118 31 124Q-57 130 -111 81Z':'M-121 56Q-62 111 21 124Q-73 119 -121 56Z'
 art=art.replace(/M-140 1 C-140 -90[^"]+Z/,head)
 const brow=pose==='wind'||pose==='coil'?'M-14 6Q1 4 17 -6':marks[0]
 if(!special)art=art.replace(/(<g data-slot="brow([LR])"[^>]*>).*?(<\/g>)/g,(_,a,side,b)=>a+`<g transform="translate(0 ${marks[2]}) scale(${side==='L'?1:-1} 1)">${line(brow,brown,4.3)}</g>`+b)
 if(!special){
  let mouth=line(marks[1])
  if(id===8)mouth=line('M-10 -1Q-3 3 0 -2Q4 3 11 -1')
  if(id===6)mouth=line('M-8 0Q0 4 9 -1')
  if(pose==='gasp'||pose==='wind')mouth='<ellipse cy="0" rx="7" ry="7.5" fill="#672641" stroke="#21132a" stroke-width="3"/><path d="M-5 3Q0 -2 5 3Q0 9 -5 3" fill="#ff8995"/>'
  art=art.replace(/(<g data-slot="mouth"[^>]*>).*?(<\/g>)/,(_,a,b)=>a+mouth+b)
 }
 // 影色只压在脸缘。双眼保留白模22原稿。
 return art.replace('<g data-slot="browL"',`<path fill="#f3ac83" d="${cheek}"/>`+
   ([6,7,8,10,11,14,26,28,31,35].includes(id)?`<path fill="#f39c93" d="M-44 86q12 -7 23 -1q-7 8 -23 1M118 78q9 -6 17 -2q-5 7 -17 2"/>`:'')+'<g data-slot="browL"')
}

;
// 相馆破防、球馆逐招接防、终场同步。技能时钟跟随鲸鲸，接招与踱步用对手时钟。
let duel=null,trial05=false,armed05=false,trialMark05=-1,trialTarget05=null
// 胜利条件只认本场封号笼的结果。新对局重新锁定。
const banFloor30=12
function protectedApricot30(b=duel){return b?.i===15&&!b.aligned30}
function hpFloor30(q){return protectedApricot30()&&q===duel.q?banFloor30:0}
function resetDuel(opt){
 $('cash09')?.remove();$('book09')?.remove()
 cast09=null;slot09=false
 duel=null;trial05=!!opt.infect;armed05=false;trialMark05=-1;trialTarget05=null
 if(![5,13,15].includes(opt.group))return
 const q=team[0],i=opt.group
 duel={q,i,key:opt.unlock,open:false,stamp:-9000,parry:-9000,copy:false,miss:0,mirror:-9000,smash:0,cut:0}
 if(i===15)duel.aligned30=false
 q.hp=q.max=i===5?62:i===13?78:144
 if(roda01(q)){q.hp=q.max=240;duel.punches=0;duel.waitU=0;duel.escapes=0;duel.knocked=false;duel.defy=0}
 q.box=false;q.grabbable=false
 if(i===13){
  const aides=team.slice(1)
  for(const a of aides)a.linked26=true
  q.hp=q.max=150
  Object.assign(duel,{breaks19:0})
  Object.assign(duel,{lyric09:-1,chorusEnd09:5,lastPalm09:-Infinity,aides,side:Math.sign(q.x-x)||1,step:0,pair:null,contact:-9000,ground:-1,last:'',gain:0,wakes:0})
 }
}
function interrupt05(q){
 armed05=false;trialMark05=clock;trialTarget05=q
 tone12(550,188,.14);tone12(292,64,.24)
}
function duelGuard(q,kind,m,amount){
 if(q.perch07?.roof20)return true
 if(roda01(q))return guard02(duel,kind)
 if(!duel||duel.q!==q){
  return false
 }
 const b=duel
 if(b.i!==15&&muted09(q))return false
 if(b.i===13)return dragonGuard05(b,kind,m)
 if(b.i===15)return protectedApricot30(b)&&guardApricot09(b,kind,amount)
 if(b.open)return false
 if(b.i===5&&kind==='震禅'){
  b.open=true;b.stamp=clock;q.grabbable=true
  tone12(1640,221,.19)
  return false
 }

 b.parry=clock;b.last=kind;b.miss++;if(!roda01(q)||q.state==='ready')q.look=side12(q)
 tone12(620,410,.089)
 return true
}

// 末段落空后整个收腕动作都能反打，受击只保留本轮剩余时间。
function apricotWindow09(b){
 const q=b.q
 if(b.open||b.cage||apricotMirror09(q))return 0
 if(muted09(q))return Math.max(0,q.silenced05-clock)
 if(q.state==='recover'&&!q.connected09)return Math.max(0,(synced05(q)?Math.min(reel30,q.until):q.until)-q.t)
 if(q.state==='hit')return Math.max(0,(b.until09||0)-clock)
 return 0
}
function apricotCounter19(q){
 return duel?.i===15&&duel.q===q&&q.state==='recover'&&!muted09(q)&&apricotWindow09(duel)>0
}
function guardApricot09(b,kind,amount){
 const q=b.q
 if(b.cage)return true
 const family=kind==='震禅'||kind==='霸拳'
 const left=family?0:apricotWindow09(b)
 const dmg=left?amount:0
 // 在普通受击、抛物线、连招和击倒的任何写入之前截住这一击。
 if(q.hp-dmg<=banFloor30){
  beginBan09(b)
  return true
 }
 if(left){
  if(q.state==='recover')b.until09=clock+left
  b.parry=-9000
  return false
 }
 b.miss++;b.last=kind
 // 护书只能占用前摇前半段。起腕后维持锁定朝向，连拳不能把抽击一直压掉。
 const casting=q.state==='live'||q.state==='wind'&&(synced05(q)||q.t>=action05(q,q.kind).wind-180)
 if(!casting){
  if(q.state==='ready')q.look=side12(q)
  b.parry=clock
 }
 if(family){
  b.mirror=clock;q.mirror05='ring'
  if(kind==='霸拳'){b.cut++;freeze=Math.max(freeze,54)}
 }
 tone12(620,190,.089)
 return true
}
function clearBanInputs09(){
 keys.clear();clearSprint();restartIdle();latch(false)
 beat=requestStep=slip=act69=pending69=flight69=follow=echo=connect14=carried=boxOwner=null
 held69=0;lock69=running=auto=queued=false;tap=cel69='';turnAt=-Infinity;guard=facing
 ox=oy=dx=dy=stride=phase=chain=combo=stiff=gate=shieldTime=freeze=0
 banner=flare12=null;shots=[];drops14=[];fx=[]
 armed05=false;trialMark05=-1;trialTarget05=null
 remaining=0;born=exitAt=-999;nextPrint=clock;history51=[]
 $('flareChase30').replaceChildren()
 for(const id of ['prints','double','backprints','backdouble'])$(id).replaceChildren()
}
function clearVault30(){
  $('selfTerm').style.removeProperty('--vault30')
  $('parkPanel').style.removeProperty('--vault30')
 }
 function passHud30(c){
  const fade=z=>{z=clamp(z,0,1);return z*z*(3-2*z)}
  const light=(id,amount)=>{
   const box=$(id).style
   if(amount<=0)box.removeProperty('--vault30')
   else box.setProperty('--vault30',(1-amount).toFixed(3))
  }
  const eye=c.cy-c.lift30
  light('selfTerm',fade((430-c.cx)/85)*fade((238-eye)/50))
  light('parkPanel',fade((c.cx-695)/70)*fade((166-eye)/40))
 }
function drawCageLayer09(c){
 const scene=$('scene'),field=$('field')
 let layer=$('ban09')
 if(!layer){
  layer=document.createElementNS('http://www.w3.org/2000/svg','g')
  layer.id='ban09';field.append(layer)
 }
 scene.style.display='none'
 if(c.cashMs>=0)paintCash09(c.cashMs,c.side)
 if(c.swap30&&c.rise30<1)passHud30(c);else if(c.swap30&&!c.hudRest30){clearVault30();c.hudRest30=true}
 layer.innerHTML=c.svg()
}
function hideBan09(){
 clearVault30()
 $('ban09')?.remove()
 $('scene').style.removeProperty('display')
}
function beginBan09(b){
 if(!protectedApricot30(b)||b.cage)return
 const q=b.q
 b.open=false;q.hp=banFloor30;q.silenced05=0;cast09=null
 const settings={x,y,cx:q.x,cy:q.z,side:1,startLift30:Math.max(0,q.lift||0),fast:remaining>0,held:keys.has('j'),
  allowFast:learnedFast24&&hunger69>=100,infect:trial05}
 impactTerminal30(0)
 clearBanInputs09()
 b.parry=b.mirror=-9000;b.until09=0;b.copy=false
 Object.assign(q,{walk:false,mirror05:'',lift:0,v:0,push:0,faceTime:0,fall:0,stun:0,grabbable:false,y:q.z})
 state12(q,'ready')
 b.cage=createBan09(settings)
 b.fast09=settings.fast
}
function syncBan09(b){
 const c=b.cage,q=b.q
 if(c.fast&&!b.fast09){hunger69=Math.max(0,hunger69-100);b.fast09=true}
 q.hp=c.hp
 if(!c.done)return
 if(c.sendBack21){session.phase='repelled21';return}
 // 只有撕开的信才生成新钞。之前撒过的钱保持原位。
 if(c.cashMs>=0){b.cashSide09=c.side;b.cashAt09=clock-c.cashMs}
 x=c.x;y=c.y;facing=c.side
 clearBanInputs09();hideBan09()
 b.aligned30=trial05&&c.flipped===true
 if(b.aligned30){
  b.bookSide09=c.side
  const book=document.createElementNS('http://www.w3.org/2000/svg','g')
  book.id='book09';book.innerHTML=groundBook09(c.side)
  $('field').insertBefore(book,$('scene'))
 }
 b.open=b.aligned30;b.stamp=clock;b.cage=null;b.parry=b.mirror=-9000
 Object.assign(q,{x:c.cx,z:c.cy,y:c.cy,look:-c.side,walk:false,mirror05:'',grabbable:b.open,
  hp:b.open?banFloor30:q.max,delay:b.open?920:670,age:0,kind:'',carryAt09:null,connected09:false})
 state12(q,'ready')
 // 恢复世界时钟后必须重新起手。离笼的这一拍没有旧残影和自动接拳。
 shieldTime=650
}

function inkLash30(q,s,X,Y,r){
  const a=s.ink
  s.ink=null
  const t='scale('+(-q.look)+' 1) scale('+scale15+') rotate('+r+' 0 -96) scale(1.178)'
  s.fan30=a?.fan?tr(X,Y,g(t,a.fan)):''
  if(a&&a.z===q.state&&a.k!==s.lastInk){
   s.lastInk=a.k
   const n=imprint(tr(X,Y,g(t,a.svg.replace(/ data-[\w-]+="[^"]*"/g,''))),'backprints')
   n.setAttribute('data-wake30',a.k)
   s.lash.push({at:clock,n})
  }else if(!a)s.lastInk=''
  s.lash=s.lash.filter(h=>{
   const age=(clock-h.at)/186
   if(age>=1){h.n.remove();return false}
   const ink=9-Math.floor(10*age)
   if(h.ink!==ink){h.ink=ink;h.n.style.color=spectrum[ink]}
   h.n.style.opacity=.76*(1-age*age)
   return true
  })
 }
function startChase30(b){
  b.chase30={at:clock,cast:born,next:clock,trail:[],seq:0,lastWhip:-Infinity,lash:[]}
  if(b.q.state==='ready'){b.q.delay=0;gate=0}
  playSfx23('fast',b.q.x/1080,.81,1.32)
  tone12(396,1140,.104)
 }
 function endChase30(b){
  for(const h of [...b.chase30.trail,...b.chase30.lash])h.n.remove()
  $('flareChase30').replaceChildren()
  b.chase30=null
 }
 function inkChase30(q,art,X,Y,r){
  const s=duel.chase30
  inkLash30(q,s,X,Y,r)
  const gap=1000/24
  if(q.walk&&q.state==='ready'&&clock+1e-6>=s.next){
   const raw=art.replace(/ data-[\w-]+="[^"]*"/g,'')
   const n=imprint(raw,'backprints')
   n.setAttribute('data-chase30','stride')
   n.style.color='#fff8d1'
   // 按排定的采样点取色，避免 60 Hz 下交替的两、三帧间隔造成相邻两道撞色。
   const t=clock-s.next>gap?clock:s.next
   s.trail.push({t,n})
   s.next=t+gap
  }
  // 停步或挥鞭时不再生成新残影，留下的沿原轨迹收尽，不遮挡真正出招的触手。
  s.trail=s.trail.filter(h=>{
   const u=Math.max(0,clock-h.t+1e-5)/(gap*10)
   if(u>=1){h.n.remove();return false}
   const ink=9-Math.floor(u*10)
   if(h.ink!==ink){
    h.ink=ink
    h.n.setAttribute('filter','url(#rushInk30-'+ink+')')
   }
   h.n.style.opacity=.94*(1-u*u*u)
   return true
  })
 }
