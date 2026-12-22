 let focus23=0,confirm23=false,safeFull23=true
 const title23=()=>active?groups[active.i].title:playhead<first?'落客弯':departure16?'停车场':stops[closest()][1]
 function header23(what){return '<div class="status23"><span><b>jj@local</b> ~ $ '+what+'</span><i>'+esc(title23())+'</i></div>'}
 function pauseHints23(){
   return '<div class="keys23"><span><em><kbd>WASD</kbd> 移动　双击快跑</em><em><kbd>J</kbd> 连拳　<kbd>K</kbd> 闪身　<kbd>U</kbd> 抓取　<kbd>L</kbd> 尾扫</em></span>'+
     '<span><em>按住 <kbd>I</kbd> ＋ <kbd>J K L</kbd> 换招　<kbd>空格</kbd> 施放　<kbd>E</kbd> 互动</em><button data-note29><kbd>C</kbd> 署名</button><em><kbd>Esc</kbd> 返回</em></span></div>'
 }
 function gauge23(n){
   const b=Array.from({length:20},(_,i)=>'<i class="'+(i<Math.round(n/5)?'up23':'')+'"></i>').join('')
   return '<i data-go23="-1">‹</i><span class="volume23">'+b+'</span><span class="vol23">'+n+'%</span><i data-go23="1">›</i>'
 }
 function save23(){
   try{localStorage.setItem('jj.park.settings.23',JSON.stringify([arena.track06.read().level,arena.levels23(),arena.shake23()]))}catch{}
 }
 function load23(){
   try{
     const pref=JSON.parse(localStorage.getItem('jj.park.settings.23'))
     if(!Array.isArray(pref)||pref.length!==3||!pref.every(x=>Number.isInteger(x)&&x>=0&&x<=100))return
     arena.track06.change(pref[0]);arena.levels23(pref[1]);arena.shake23(pref[2])
   }catch{}
 }
 load23()
 let notes29=false
 function showNotes29(){
   if(by('noteBody29'))return
   const parts=by('source29').textContent.split(/\r?\n/).filter(Boolean).map(line=>{
     if(line.startsWith('【'))return '<h2>'+esc(line.slice(1,-1))+'</h2>'
     const link=line.match(/https:\/\/\S+$/)
     if(!link)return '<p>'+esc(line)+'</p>'
     const label=esc(line.slice(0,link.index).trim())
     const host=new URL(link[0]).hostname.replace(/^www\./,'')
     const tag=host==='creativecommons.org'?'许可原文':host==='github.com'?'GitHub':host.includes('bilibili.com')?'哔哩哔哩':host==='pixiv.net'?'Pixiv':host==='imslp.org'?'IMSLP':'图鉴'
     return '<p>'+label+'　<a target="_blank" rel="noopener noreferrer" href="'+esc(link[0])+'">'+tag+' ↗</a></p>'
   })
   finish.firstElementChild.innerHTML=header23('credits　<i>制作与来源</i>')+
    '<div id="noteBody29" role="region" aria-label="制作与来源" tabindex="0">'+parts.join('')+'</div>'+
    '<div class="end29"><span>↑ ↓ 滚动　PgUp / PgDn 翻页</span><button data-note29>Esc 返回暂停菜单</button></div>'
 }
 function flipNotes29(){
   notes29=!notes29;confirm23=false
   if(!notes29)finish.firstElementChild.replaceChildren()
   pauseRows23()
   arena.foley23(notes29?'open':'back',.5,.64)
 }
 function pauseRows23(){
   if(!paused)return
   if(notes29)return showNotes29()
   const song=arena.track06.read()
   const list=[
    ['继续游戏','<i>Enter</i>'],
    ['游戏声音',soundOn?'<b>开</b>':'<strong>静音</strong>'],
    ['音乐',gauge23(song.level)],
    ['音效',gauge23(arena.levels23())],
    ['战斗震动',gauge23(arena.shake23())],
    ['全屏',!safeFull23?'<i>请用 F11</i>':document.fullscreenElement?'<b>开</b>':'关'],
    [confirm23?'<span class="error">确认从头开始？</span>':'重新开始',confirm23?'<strong>Enter 确认　Esc 取消</strong>':'<i>↺</i>']
   ]
   const html=list.map(([l,r],i)=>'<button class="row23'+(focus23===i?' picked':'')+'" data-pick23="'+i+'"><b>'+(i===focus23?'❯':'')+'</b><span>'+l+'</span><span>'+r+'</span></button>').join('')
   const hint=focus23>=2&&focus23<=4?'<i>← → 调节</i>':'<i>↑ ↓ 选择</i>'
   finish.firstElementChild.innerHTML=header23('pause　'+hint)+'<div class="hold23">'+html+'</div>'+pauseHints23()
 }




