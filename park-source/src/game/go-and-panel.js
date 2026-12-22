 const invite30=p3Entry30()
function lamp30(){
 // 每行 13 列字样、2 列空白和 3 个四列箭头，箭头之间各留 1 列。每一行都是真实的 Unicode 文本。
 const type=['▄█▀▀▀  ▄█▀▀█▄','██ ▀██ ██  ██','▀█▄▄█▀ ▀█▄▄█▀']
 const head=['▀█▄ ','  ██','▄█▀ ']
 const rows=type.map((word,n)=>'<span class="word30 w'+n+'">'+word+'</span>  '+
   [2,3,4].map(j=>'<span class="run30 r'+j+'">'+head[n]+'</span>').join(' '))
 const html='<div class="go30" role="status" aria-label="向右前进，按 D 或右方向键"><div class="print30" aria-hidden="true">'+rows.join('\n')+'</div></div>'
 const box=by('parkPanel')
 let sign=null
 function reset(){
   sign=null
   if(box.firstElementChild?.classList.contains('go30'))ui('parkPanel','')
 }
 function route(){return barrier23(act21(actorX))?0:Infinity}
 function arm(i){
   reset()
   if(ending||departure16||recall21&&!done.has(13)||route()<280)return
   sign={i,stage:act21(actorX),start:actorX,time:0,delay:i===0?1800:i===13||i===5?420:160}
 }
 function step(dt){
   if(!sign||held||paused||document.hidden||active||gearOpen21||learnClock20>=0||prize26||crossing21||ending||departure16||pausedShell)return
   if(freeAuto||freeCup>=0||dragonJump||camera23){reset();return}
   sign.time+=dt
   if(sign.exit==null&&((sign.time>sign.delay+470&&actorX>sign.start+156)||(sign.time<sign.delay&&actorX>sign.start+200)))sign.exit=sign.time
 }
 function draw(show){
   if(!sign)return ''
   const t=sign.time-sign.delay,x=actorX-sign.start
   if(ending||departure16||act21(actorX)!==sign.stage||route()<220||x< -158||
      (sign.i===0&&x>90)||(sign.exit!=null&&sign.time-sign.exit>=145)||x>580||t>8050||recall21&&!done.has(13)){
     reset();return ''
   }
   if(!show||t<0||held||mode!=='walk'||gearOpen21||pausedShell||dragonJump||camera23||!album23.hidden||freeAuto||freeCup>=0||
      jab16||step23||move25||shoe20||t>=2850&&t<6540)return ''
   const u=t>=6540?t-6540:t
   // 只更新档位，避免反复排字。游戏暂停、切换终端、失焦都不会消耗这段时间。
   const beam=Math.floor(u/120)%6
   const remaining=Math.min((t>=6540?8050:2850)-t,sign.exit==null?Infinity:145-(sign.time-sign.exit))
   const inout=remaining<145?4+Math.ceil((145-remaining)/37):Math.min(4,Math.floor(u/38))
   if(box.dataset.beam30!==String(beam))box.dataset.beam30=beam
   if(box.dataset.print30!==String(inout))box.dataset.print30=inout
   return html
 }
 return {reset,arm,step,draw}
}
 const forward30=lamp30()
 function cues(){
  if(active||learnClock20>=0)return
  if(invite30.on()){invite30.cueOff();return}
  if(prize26){prizeHud26();return}
  if(crossing21){monitor.hidden=true;keys05('');return}
  const live=playhead>=first&&playhead<finalCue&&!ending&&!departure16,show=visible&&finish.hidden
  editor.hidden=!api.editor||!show||ending
  if(!editor.hidden)by('timeTerm').textContent=mode==='walk'?'x='+Math.round(actorX):'f='+playhead+'/'+total
  ui('parkSlip','')
  ui('parkPanel',forward30.draw(show&&live))
  if(gearOpen21)return
  if(show&&demoGear21()){keys05('');return}
  if(boot21&&playhead>=first){ui('gear21','');boot21=false}
  const car=playhead<first,tea=freeCup>=0||freeAuto
  if(!show||!live||tea){
   monitor.hidden=true;keys05('');ui('parkGuide','')
   if(show&&car&&playhead>=107)watch(playhead<116?'WINDUP':playhead<123?'IMPACT':'LANDING',playhead<123?'knuckle.tap()':'stance()',power19,playhead>=119&&playhead<122)
   return
  }
  const dirKey=keys.has('KeyD')||keys.has('ArrowRight')?'right':keys.has('KeyA')||keys.has('ArrowLeft')?'left':keys.has('KeyW')||keys.has('ArrowUp')?'up':keys.has('KeyS')||keys.has('ArrowDown')?'down':''
  if(dragonJump&&!held){watch('BUSY','…',power19,false);keys05('');return}
  const left26=edgeHint26()
  if(left26){watch('WAIT','← 在场 '+left26,power19);walkKeys05();ui('parkGuide','');return}
  
  const hint25=prompt25()
  if(hint25){
    watch(hint25[0],hint25[1],power19,clock%112>=108)
    if(move25&&!move25.melee29)keys05('')
    else walkKeys05()
    ui('parkGuide','');return
  }
  const prompt=held?'await resume':mode==='tour'?'run --auto':jab16?(jab16.side?'straight()':'jab()'):dirKey?(input16.run?'sprint ':'move ')+dirKey:clock<tipUntil?'event.done()':'await input'
  const name=held?'PAUSED':mode==='tour'?'AUTO':jab16?'ATTACK':dirKey?(input16.run?'SPRINT':'MOVING'):'READY'
  watch(name,clock<gearUntil21?'已装备 '+slots21[nowSlot21()][1]:clock<tipUntil&&!api.editor?unique:prompt,power19,clock%112>=108)
  walkKeys05()
  ui('parkGuide','')
 }
 function panel(s){
  const avoid23=active.i===5&&s.duel?.dropDone20===false&&8826-cam>901
  if(avoid23!==!!active.avoid23){
    active.avoid23=avoid23
    by('parkPanel').classList.toggle('perch23',avoid23)
  }
  const g=groups[active.i]
  help.hidden=editor.hidden=true
  if(!visible||!finish.hidden){monitor.hidden=true;ui('parkSlip','');ui('parkPanel','');ui('parkGuide','');return}
  ui('parkSlip','');ui('parkGuide','')
  const line21=command21(s)
  watch(s.phase==='won'?'CLEAR':s.remaining?'ACCEL':s.held===2?'CARRY':s.held?'GRAB':s.state,line21?line21.split('|'):s.counter19&&!s.duel?.cage?(s.counter19.text+(s.counter19.amount?' +'+s.counter19.amount:'')):s.command,s.hunger,s.blink,s)
  fightKeys05(s)

  const top=`<b>$</b> watch fight  <strong>${g.title}</strong>`

  const stats=`<i>在场</i> ${s.left}  <i>连击</i> ×${n2(s.combo)}`+(s.duel?`  <strong>BOSS ${s.duel.hp}/${s.duel.max}</strong>`:'')
  const equipped=s.trial?['<i>ULT</i> '+slots21[keyOf21(s)][1]]:[]
  ui('parkPanel',[top,stats,...equipped,...(s.remaining?[`<strong>×${s.dilation.toFixed(2)}</strong>  ${(s.remaining/1000).toFixed(1)} s`]:[])].join('\n'))
 }
 const pop=(head,line,more)=>{
  monitor.hidden=help.hidden=editor.hidden=true;ui('parkSlip','');ui('parkGuide','');ui('parkPanel','')
  const fail=active&&arena.status().phase==='lost'
  finish.hidden=false
  finish.firstElementChild.innerHTML=`<b>jj@local</b> ~ $ ${paused?'pause':fail?'retry --local':'exit --summary'}\n${fail?'<span class="error">×</span>':paused?'<strong>Ⅱ</strong>':'<b>✓</b>'} ${esc(head)}\n<i>  ${esc(line)}</i>\n\n<b>❯</b> ${esc(more)}`
 }

 const explain='可用指令  /status 状态     /use 互动     /fight 交手    /cast 附近人物与招式\n          /equip 装备技能  /hud 界面     /sound 总声    /music 音乐 0–100\n          /resume 返回     /help 帮助'
 function shell(open){
  if(open)releaseChain18()
  pausedShell=open;consolePane.hidden=!open
  keys.clear()
  if(open){
   keys05('')
   if(active)arena.unfocus()
   output.textContent=explain;input.value='/';histIndex=hist.length
   input.focus({preventScroll:true})
  }else{input.blur();if(active)panel(arena.status());else cues()}
 }
 function execute(){
  const raw=input.value.trim()
  const [cmd,arg,...tail]=raw.toLowerCase().split(/\s+/)
  if(!raw||raw==='/'){shell(false);return}
  hist.push(raw);if(hist.length>32)hist.shift();histIndex=hist.length
  const reply=msg=>{output.textContent='❯ '+raw+'\n'+msg;input.value='/'}
  if(!cmdNames.includes(cmd))return reply('× 未知游戏指令。输入 /help 查看列表。')
  if(cmd==='/equip'){
   const i=slots21.findIndex(([k,n])=>k.toLowerCase()===arg||n===arg)
   if(i<0||tail.length||!available21(i))return reply('· /equip '+slots21.filter((_,j)=>available21(j)).map(a=>a[1]).join(' | '))
   setSlot21(i);shell(false);return
  }
  if(cmd==='/music'){
   if(tail.length||arg&&!/^(100|[1-9]?[0-9])$/.test(arg))return reply('用 /music 切换音乐，或输入 /music 0 到 /music 100')
   const v=arena.track06.change(arg?Number(arg):null);save23()
   return reply('音乐 '+v+'%'+(soundOn?'':'　总声已关闭，按 V 开启'))
  }
  if(tail.length||arg)return reply('× 参数有误。输入 /help 查看用法。')
  if(cmd==='/help')return reply(explain)
  if(cmd==='/cast'){
   const group=people.filter(p=>p.id!==4&&(onBins06(p.id)?Math.abs(24190-actorX)<760&&!done.has(13):Math.abs(p.x-actorX)<760)&&!done.has(p.band)&&!(p.id===11&&done.has(5))).sort((a,b)=>a.x-b.x)
   if(action05()?.key===TEA)return reply('钱雯　霸王茶机　·　E 互动')
   return reply(group.map(p=>p.name+(onBins06(p.id)&&!active||p.id===18&&actorX<12990||p.id===38&&!seen.has(6)||p.id===6&&parkTalk01===null?'':'　'+p.skill)).join('\n')||'附近没有等候出场的人物。')
  }
  if(cmd==='/status'){
   const s=active&&arena.status()
   return reply(`位置 ${stops[closest()][1]}  x=${Math.round(actorX)}  y=${Math.round(actorY)}\n互动 ${stamps.size}  胜场 ${done.size}/${rounds06()}  ${slots21[1][1]} ${done.has(5)?'✓':'·'}  ${slots21[2][1]} ${done.has(13)?'✓':'·'}  音效 ${soundOn?'on':'off'}`+(s?`\n生命 ${s.life21}/${s.maxLife21}  在场 ${s.left}  算力 ${s.hunger}  连击 ${s.combo}`:''))
  }
  if(active&&['/use','/fight'].includes(cmd))return reply('× 正在交手。')

  if(cmd==='/fight'&&(move25||!nearby()||freeAuto||freeCup>=0||playhead<first||playhead>=finalCue))return reply('· 附近没有可交手的人。')
  if(cmd==='/use'&&!action05())return reply('· 等走到互动点再试。')
  shell(false)

  if(cmd==='/fight')engage(nearby())
  if(cmd==='/use')doIt()
  if(cmd==='/hud'){visible=!visible;if(active)panel(arena.status());else cues()}
  if(cmd==='/sound'){soundOn=!soundOn;arena.soundOn(soundOn);tip(soundOn?'声音开启':'声音关闭',24)}
  if(cmd==='/resume'&&held)freeze16(false)
 }
 function shellKey(e){
  if(e.type!=='keydown')return
  if(!pausedShell){
   if(e.code!=='Slash'||e.repeat||paused||ending||freeAuto||freeCup>=0||shoe20||!finish.hidden)return false
   e.preventDefault();e.stopImmediatePropagation();shell(true);return true
  }
  e.stopImmediatePropagation()
  if(e.isComposing)return true
  if(['Escape','Tab','Enter','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault()
  if(e.code==='Escape')shell(false)
  if(e.code==='Enter'&&!e.repeat)execute()
  if(e.code==='ArrowUp'||e.code==='ArrowDown'){histIndex=R.cap(histIndex+(e.code==='ArrowUp'?-1:1),0,hist.length);input.value=hist[histIndex]||'/'}
  if(e.code==='Tab'){
   const matches=cmdNames.filter(v=>v.startsWith(input.value.toLowerCase().trim()))
   if(matches.length===1)input.value=matches[0]
   else output.textContent=matches.length?matches.join('   '):explain
  }
  return true
 }
 by('slashKey').onclick=e=>{
  by('slashKey').blur()
  gearKeys21(new KeyboardEvent('keydown',{code:'KeyI'}))
 }
 by('gear21').onclick=e=>{
  if(!gearOpen21)return
  const row=e.target.closest('[data-equip21]')
  if(row){pick21=+row.dataset.equip21;finishGear21(true)}
  else if(e.target.closest('footer'))finishGear21(false)
 }

 consolePane.onclick=e=>{if(e.target===consolePane)shell(false)}
 by('runTerm').onclick=()=>{api.editor=false;cues()}
 by('toggleTerm').onclick=()=>{if(!ending)freeze()}

 by('autoTerm').onclick=()=>{freeMode();cues()}

