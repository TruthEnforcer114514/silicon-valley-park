 // 字格源自第一幕高清字符版，两个眨眼状态在装配时转为 Unicode 文本行。
 const monitor=by('selfTerm'),output=by('outputTerm'),consolePane=by('consoleLayer'),input=by('cmdInput'),editor=by('editorTerm')
 const cmdNames=['/equip','/music','/cast','/help','/status','/use','/fight','/sound','/hud','/resume']
 const hist=[]
 let histIndex=0,pausedShell=false
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const n2=x=>String(x).padStart(2,'0')
 for(const line of document.querySelectorAll('.rule'))line.textContent='─'.repeat(166)
 const meter=(v,len=10)=>{const q=R.cap(Math.round(len*v/100),0,len);return `<i>[</i><strong>${'█'.repeat(q)}</strong><i>${'░'.repeat(len-q)}]</i>`}
 const slots21=[['J','词场转动',40],['K','使俺胃舒坦',100],['L','安全对齐',100]]
 const available21=i=>i===0||!!active?.options.banDemo||i===1&&done.has(5)||i===2&&done.has(13)&&(!prize26||prize26.got)
 const gearWalk21=new Set()
 let primary21=null,gearOpen21=false,pick21=-1,gearUntil21=-1,boot21=false,castKey21=''
 const nowSlot21=()=>primary21??0
 const keyOf21=s=>s.ultimate==='pollute'?2:s.ultimate==='sandevistan'?1:0
 function setSlot21(i,announce=true){
  if(!available21(i))return false
  primary21=i
  if(active)arena.select21(i)
  gearUntil21=announce?clock+26:-1
  if(i===2&&announce&&done.has(13)&&!sunset26&&!active?.options.banDemo){
    sunset26=true;pickupRest30=1000;alignAt30=performance.now()
    scoreSync06()
  }
  return true
 }
 function drawSlots21(choice,auto=false,ok=false){
  let html=slots21.map(([key,name,cost],i)=>{
   const can=available21(i),sel=can&&choice===i
   const cls=sel?'sel21':can?'':'off21'
   return '<div class="'+cls+'"'+(can&&!auto?' data-equip21="'+i+'"':'')+'><span class="on21">'+(sel?'❯':'')+'</span><span class="'+(sel?'slot21':'')+'">'+key+'</span><span>'+(can?name:'····')+'</span><span>'+(can?(nowSlot21()===i&&(!auto||ok||prize26)?'<b>✓ </b>':'')+'算力 '+cost:'—')+'</span></div>'
  }).join('')
  html+='<footer>'+(auto&&prize26?alignFoot30():ok?'<b>✓</b> 已装备　<b>空格</b> 施放　　<b>I</b> 打开终端':'<b>J K L</b> 选择　 松开 <b>I</b> 装备　 <b>Esc</b> 取消')+'</footer>'
  by('gear21').classList.toggle('chosen24',!auto&&gearOpen21&&pick21>=0);ui('gear21',html)
 }
 function quick21(){
  const i=pick21>=0?pick21:nowSlot21()
  const live=active&&arena.status()
  watch('EQUIP','/equip '+slots21[i][1],live?live.hunger:power19,false,live)
  monitor.hidden=false
  drawSlots21(i)
 }
 function finishGear21(apply){
  if(!gearOpen21)return
  gearOpen21=false
  if(apply&&pick21>=0)setSlot21(pick21)
  arena.foley23(apply&&pick21>=0?'ok':'back',.36,.68)
  pick21=-1;ui('gear21','')
  if(apply)for(const c of gearWalk21){
   if(active){active.movement.add(c);arena.down(({KeyA:'a',KeyD:'d',KeyW:'w',KeyS:'s',ArrowLeft:'a',ArrowRight:'d',ArrowUp:'w',ArrowDown:'s'})[c])}
   else keys.add(c)
  }
  gearWalk21.clear()
  if(active)panel(arena.status());else cues()
 }
 function gearKeys21(e){
  if(gearOpen21&&e.type==='keyup')gearWalk21.delete(e.code)
  if(!gearOpen21){
   if(e.type!=='keydown'||e.code!=='KeyI'||e.repeat||e.ctrlKey||e.altKey||e.metaKey||!started||playhead<first||playhead>=finalCue||pausedShell||paused||held||ending||departure16||crossing21||dragonJump||learnClock20>=0||!finish.hidden||freeAuto||freeCup>=0||active&&arena.status().scene27||active&&arena.status().phase!=='fight')return false
   gearOpen21=true;pick21=-1;releaseChain18();arena.foley23('open',.36,.7)
   if(!active)ui('parkPanel','')
   gearWalk21.clear()
   for(const c of (active?active.movement:keys))if(['KeyA','KeyD','KeyW','KeyS','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(c))gearWalk21.add(c)
   if(active){arena.unfocus();active.movement.clear()}
   keys.clear();clearStride16();quick21()
  }
  e.preventDefault();e.stopImmediatePropagation()
  if(e.type==='keyup'&&e.code==='KeyI')finishGear21(true)
  else if(e.type==='keydown'&&!e.repeat){
   if(e.code==='Escape')finishGear21(false)
   else{
    const i=['KeyJ','KeyK','KeyL'].indexOf(e.code)
    if(i>=0){
     pick21=available21(i)?i:-1
     arena.foley23(pick21<0?'back':'key',.36,.72,.92+i*.09)
     quick21()
    }
   }
  }
  return true
 }
 addEventListener('blur',()=>finishGear21(false))
 document.addEventListener('visibilitychange',()=>{if(document.hidden)finishGear21(false)})
 function demoGear21(){
  const f=playhead
  if(f<89||f>=first){
   if(boot21){boot21=false;ui('gear21','')}
   return false
  }
  boot21=true
  const entered=f>=119
  if(entered&&primary21===null)setSlot21(0,false)
  if(f>=150){ui('gear21','');watch('READY',slots21[0][1]+' · 已装备',power19);return true}
  const line='/equip '+slots21[0][1],n=R.cap(Math.floor((f-90)*line.length/26),0,line.length)
  watch(entered?'READY':'EQUIP',entered?[slots21[0][1],'空格']:line.slice(0,n),power19,f>=119&&f<122)
  drawSlots21(f>=104?0:-1,true,entered)
  return true
 }
 function command21(s){
  if(s.phase!=='fight'||s.held||s.duel?.cage?.done)return ''
  const i=keyOf21(s),a=s.ready21
  if(i===0&&a.zen)return (s.zen19?'霸拳':slots21[0][1])+'|空格'
  if(i===1&&a.speed)return (s.remaining?'收招':slots21[1][1])+'|空格'
  if(i===2&&a.infect)return slots21[2][1]+'|空格'
  return ''
 }
 function lifeBar30(life=arena.life21){
  const max=arena.lifeMax21
  const fill='█'.repeat(life),empty='░'.repeat(max-life)
  ui('lifeTerm25','<span'+(life<=2?' class="low25"':'')+'>生命 <i>[</i><span class="units25">'+fill+'<i>'+empty+'</i></span><i>]</i> '+life+'/'+max+'</span>')
 }
 function watch(word,act,hunger=100,blink=false,status=null){
  monitor.hidden=!visible||ending||!finish.hidden
  if(monitor.hidden)return
  for(const [j,f] of [...by('faceTerm').children].entries())f.style.visibility=j===+blink?'inherit':'hidden'
  lifeBar30(status?.life21)


  ui('meterTerm',meter(hunger)+` <strong>${Math.floor(hunger)}%</strong>`)
  ui('stateTerm',`<b>${word}</b>`)
  if(!window.intro08?.on&&!boot21&&!gearOpen21&&!prize26){
   const a=arena.track06.read()
   if(a.muted)act='V 恢复声音'
  }
  if(Array.isArray(act)){
   const [move,key]=act
   const value=move+key
   if(castKey21!==value){
    castKey21=value
    by('actionTerm').innerHTML='<b>cast</b> '+move+' <span class="castKey21">['+key+']</span> '
   }
   return
  }
  castKey21=''
  if(by('actionTerm').textContent!==act)by('actionTerm').textContent=act
 }
 // 终端只显示能按的键和动作，不在画面里交代事件结果。
 function action05(){
  // 指令 /use 在关闭命令行前同样查询这里。因此此处不把命令行本身计作暂停。
  if(move25)return null
  if(!started||playhead<first||playhead>=finalCue||held||active||dragonJump||paused||departure16||ending||learnClock20>=0)return null
  if(step23||shoe20||jab16||freeCup>=0||freeAuto||canKick05&&clock-canKick05.at<9)return null
  if(!done.has(13)&&tin05.canKick(clock,actorX,actorY))return tin05
  const i=ev.zones.findIndex(near21)
  if(i<0){
   const z=oldZones.find(near21)
   if(z&&(z.kick===5||z.kick===10)&&camera23)return null
   if(z?.key===22770&&!paint16.canShoot23(clock/HZ))return null
   return z?.tea21!=null&&!teaLeft21[z.tea21]?null:z
  }
  if(!ev.ready(i,elapsed/HZ))return null
  if(i===1){
   // 包子在落点与球门间循环。落到脚边后才允许再踢，空中不拽回。
   const [x,y]=goalPath03(goalTick03(clock))
   if(y<356||Math.abs(x-actorX)>102)return null
  }
  return ev.zones[i]
 }
 function key05(k,a,hot=false){
  const tag=hot?'strong':'b'
  return '<span><'+tag+'>'+k+'</'+tag+'>'+a+'</span>'
 }
 function keys05(list,links=false){
  const bar=by('keysTerm')
  const off=!list||pausedShell
  if(bar.hidden!==off)bar.hidden=off
  if(help.hidden!==(!links||off))help.hidden=!links||off
  if(!off)ui('contextTerm',list)
 }
 function walkKeys05(){
  if(dragonJump){keys05('');return}
  if(held){keys05(key05('Esc','继续',true),true);return}
  const action=action05()
  let line=key05('WASD',mode==='tour'?'接管':action?'移动':'')
  if(action)line+=key05('E','互动',true)+key05('J','连拳')+key05('L','尾扫')
  else line+=key05('双击','快跑')+key05('J','连拳')+key05('K','闪身')+key05('L','尾扫')
  keys05(line,true)
 }
 function fightKeys05(s){
  if(s.phase==='won')return keys05(key05('WASD','继续'))
  if(s.phase==='lost')return keys05('')

  if(s.held===1&&s.hp===0)return keys05(key05('J','连打')+key05('U','放下',true)+key05('K','闪身'))
  if(s.held)return keys05(key05('J','连打',true)+key05('L','甩出')+key05('U','松手')+key05('K','闪身'))
  const cage=s.duel?.cage
  const row=t=>'<span class="moves19">'+t+'</span>'
  const key=(k,a,on=true,amount=0)=>'<span class="'+(on?'hot19':'cool19')+'">'+key05(k,a,on&&amount>0)+(amount?' <em>'+amount+'</em>':'')+'</span>'
  const zen=s.ultimate==='zen',poll=s.ultimate==='pollute',second=s.zen19
  const charge=second?60:40
  const activeZen=second?'霸拳':slots21[0][1]
  const qReady=s.ready21.zen
  const speed=s.remaining>0&&!cage
  const ready=zen?qReady:poll?s.ready21.infect:s.ready21.speed

  const cast=key('空格',poll?slots21[2][1]:zen?activeZen:speed?'收招':slots21[1][1],ready,zen?charge:speed&&!poll?0:100)
  if(cage?.return21>=0)return keys05('')
  if(cage)return keys05(row(key05('按住 J','破门',true)+key05('I','终端')+cast))
  const moves=key('J','连拳')+key('K','闪身',s.kReady19)+key('U','抓取')+key('L','尾扫')+key05('I','终端')
  keys05(row(moves)+row(cast))
 }
function showHands30(f){
 // 看信、眨眼和抬眼借用上车致意的头部原画。碰拳保持原来的四个 pose 和接触闪光。
 if(f<20||f>=56)return ''
 if(f<38){
   const u=R.smooth((f-20)/4)*(1-R.smooth((f-32)/5))
   return '<g transform="translate(-228 -470)">'+arena.saluteCel16(-6*u,-.5*u,f===21||f===22)+'</g>'
 }
 const id=f<46?'j1':f<48?'j2':f<52?'j3':'j4'
 return '<g data-response30="'+id+'" transform="translate(4 5) scale(1.78)">'+use(id,'translate(-152 -279) scale(.5)')+
  (f===48||f===49?spark(17/.88,-89/.88,.78/.88):'')+'</g>'
}
