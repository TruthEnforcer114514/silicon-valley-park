const A69=__json("art/hero/attacks.json")
const agentSize=.55
const faces13=__json("art/hero/faces.json")
const accents08=["<g transform=\"translate(221 97) rotate(-9)\" fill=\"#101125\" stroke=\"#fffdf6\" stroke-width=\"2.6\" paint-order=\"stroke\" stroke-linejoin=\"round\"><path d=\"M0 0L55 -14L43 -5ZM-4 -8L32 -30L25 -20ZM1 9L36 12L30 16Z\"/></g>","<g transform=\"translate(242 115) rotate(10)\" fill=\"#101125\" stroke=\"#fffdf6\" stroke-width=\"2.6\" paint-order=\"stroke\" stroke-linejoin=\"round\"><path d=\"M0 0L55 -14L43 -5ZM-4 -8L32 -30L25 -20ZM1 9L36 12L30 16Z\"/></g>","<g transform=\"translate(102 30) rotate(-137)\" fill=\"#101125\" stroke=\"#fffdf6\" stroke-width=\"2.6\" paint-order=\"stroke\" stroke-linejoin=\"round\"><path d=\"M0 0L55 -14L43 -5ZM-4 -8L32 -30L25 -20ZM1 9L36 12L30 16Z\"/></g>","<g transform=\"translate(185 40) rotate(-43)\" fill=\"#101125\" stroke=\"#fffdf6\" stroke-width=\"2.6\" paint-order=\"stroke\" stroke-linejoin=\"round\"><path d=\"M0 0L55 -14L43 -5ZM-4 -8L32 -30L25 -20ZM1 9L36 12L30 16Z\"/></g>"]
const bodyForm13="M-25 -19Q-25 5 -39 10C-70 23 -72 72 -72 109C-72 157 -47 175 1 175C51 175 73 148 73 108C73 59 68 21 39 10Q25 5 25 -19Z"
const footForm13="M-23 -4C-22 -17 13 -19 23 -6C40 14 35 29 14 29H-9Q-32 29 -23 -4Z"
const hair01=(()=>{
const ink='#472b43',milk='#fffdfa',shade='#e1dfed',pearl='#f6f4fb',skin='#fff0e9'
const path=(d,f=milk,w=3.6,s=ink)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>',line=(d,w=2.5,s=ink)=>path(d,'none',w,s),flat=(d,c)=>path(d,c,0),ell=(x,y,a,b,f,w=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'" stroke="'+ink+'" stroke-width="'+w+'"/>'
const back=path('M80 248C45 126 169 69 256 87C380 71 477 189 445 289Q467 346 418 366Q429 355 429 343Q411 391 358 387L366 376Q284 403 215 390L190 396L195 384Q142 407 104 384L119 379Q75 379 55 348L69 349Q27 327 45 281Z',shade)+flat('M82 290Q102 384 199 361L180 382Q126 398 110 384L132 376Q77 372 67 346L79 348Z','#c9c6dd')
const front=path('M231 95C212 83 213 53 247 39Q287 22 309 53C319 9 267 1 235 18C190 41 185 81 231 95Z',pearl,3)+flat('M202 69Q209 8 287 18C246 7 198 36 202 69Z',milk)+
path('M93 221Q40 245 35 289C21 347 61 353 96 326L88 311Q41 346 52 298Q57 268 103 256M392 149C452 172 475 272 432 283L423 266Q461 237 392 169',pearl,3)+
path('M229 96C161 64 68 124 53 233Q45 288 19 296Q44 314 73 284C49 339 65 385 109 385Q95 378 97 358C110 393 152 396 178 376C152 383 136 358 144 317Q152 358 193 369Q181 357 180 332Q195 344 219 329C189 323 187 296 207 269Q223 247 236 211Q250 253 275 270L265 294Q314 296 332 235Q357 252 365 268Q376 265 377 251Q397 303 369 332Q396 328 410 302Q416 349 381 367Q407 369 425 346Q443 314 431 251C425 142 320 54 229 96Z',pearl,4)+
flat('M58 262Q51 287 27 298Q55 301 80 267Q52 361 101 381Q88 357 103 322Q120 369 148 370Q129 353 148 299Q160 345 185 358L177 324Q197 337 210 330Q170 323 191 270L154 289Q123 300 117 263Q92 291 72 294Z',shade)+
flat('M238 206Q251 245 278 263L278 236Q291 271 270 291Q309 289 329 231L321 207L314 241Q310 215 307 213Q296 259 289 259L287 231Z',shade)+
flat('M383 233Q405 294 376 329Q400 318 412 291L421 311Q430 285 413 231L409 254Z',shade)+
line('M230 98Q240 94 259 106M228 99Q212 94 196 107M112 228Q105 278 73 309Q114 312 147 259M156 171Q106 266 178 324M212 179Q202 250 223 240M277 270Q284 247 279 228M329 236Q326 198 308 174M377 251L365 202M398 171Q414 198 420 232',2.7,'#877990')+
flat('M103 177Q138 115 193 113Q136 136 118 180ZM157 182Q168 158 180 157L169 180ZM196 175Q200 147 218 151L214 174ZM259 135Q276 130 290 157L273 155ZM353 143Q369 145 381 167L366 160Z','#fff')+
path('M325 197L366 182L371 194L330 208ZM339 221L376 207L380 218L344 232Z',milk,3)

return {back,front}})()
function heldArt72(n,zoom){
 if(n.startsWith('风'))return swingArt15(+n.slice(1),carried,zoom,Math.min(3,act69?.turns||0))
 let v=hold06(n,A69[n]);if(n==='抓0')v=lift04(v,zoom)
 if(v.includes('data-crate=')){
 const sign=facing<0?-1:1
 // Keep the load horizontal. Compensate for the screen-space height of the box.
 let dx=0,dy=Math.max(0,35.5/zoom-35.5/.451)
 if(act69?.kind==='抛箱'){
 const u=ease78((act69.t-36)/59)
 dx=(107/zoom-82)*u
 dy=dy*(1-u)+(148-Math.max(85,y-312)/zoom)*u
 }
 const moving=act69?.kind==="抛箱"
 v=v.replace(/translate\((310|398) ([\d.]+)\)/g,(_,cx,cy)=>'translate('+(+cx+dx)+' '+(+cy+dy)+')')
 if(moving){
 const low=n==='俯身'
 const wx=(low?398:310)+dx-57/zoom,wy=(low?391:322)+dy+23/zoom
 const ax=low?240:166,ay=low?369:337
 const bridge='<path d="M'+ax+' '+ay+' Q'+ax+' '+(wy+13)+' '+wx+' '+wy+'" stroke="#0c091e" stroke-width="53" fill="none" stroke-linecap="round"/><path d="M'+ax+' '+ay+' Q'+ax+' '+(wy+13)+' '+wx+' '+wy+'" stroke="#263584" stroke-width="40" fill="none" stroke-linecap="round"/>'
 const pos=v.lastIndexOf('<g transform="translate(',v.indexOf('data-crate'))
 v=v.slice(0,pos)+bridge+v.slice(pos)
 }
 return v.replace('scale(2.2172949002217295)','scale('+sign/zoom+' '+1/zoom+')').replace(/data-grip="(-?1)" transform="translate\([^)]+\)"/g,(_,side)=>'data-grip="'+side+'" transform="translate('+side*57/zoom+' '+23/zoom+')"')
 }
 return n.startsWith('抓')?v.replace('scale(1.2195121951219512)', 'scale('+agentSize/zoom+')'):v
}
let bag72=[],last72=-1
function grabPunch72(){
 if(!bag72.length){
 bag72=[0,1,2]
 for(let i=2;i;i--){let j=Math.floor(Math.random()*(i+1));[bag72[i],bag72[j]]=[bag72[j],bag72[i]]}
 if(bag72[2]===last72)[bag72[0],bag72[2]]=[bag72[2],bag72[0]]
 }
 start69('连打');act69.idx=last72=bag72.pop();act69.d=cycle
}
function skill72(){
 if(!$('slot72').selectedIndex)return family69()
 if(act69?.kind==='家传')return
 if(!remaining){
 if(hunger69<100){$('stat').textContent='使俺胃舒坦需要 100 算力';return}
 hunger69-=100
 }
 toggle51()
}
let act69,held69,flight69,pending69,lock69,hunger69,cel69,damage69
const mode69=()=>held69||1
function cel29(k,t){
 switch(k){
  case '挑升': return t<82?'转身':t<196?'铲入':'挑升'
  case '下拍': return t<84?'翻鳍':t<164?'下拉':'拍地'
  case '冲旋':case '回旋': return '回旋'+Math.floor(t/49)%3
  case '肘击': return t<214?'左肘':'刹停'
  case '空抓': return '空'+(t<33?2:t<66?0:t<115?1:2)
  case '回身': return k
 }
}
function link29(k){return k==='挑升'?['下拍',310]:k==='下拍'?['回旋',260]:null}
const durations69={挑升:465,下拍:380,回旋:360,冲旋:295,回身:72,肘击:325,抛箱:315,抓举:165,家传:1280}
function reset69(){bag72=[];last72=-1;
 act69=held69=flight69=pending69=null;lock69=false;hunger69=60;cel69='';damage69=0;clearCombat19()
}
let stepUntil19=0,pulse19=null,streak19=null
function clearCombat19(){reserve23=null;stepUntil19=0;pulse19=streak19=null}
function gain19(n,msg=''){
 if(remaining||n<=0)return
 const v=Math.min(n,100-hunger69)
 hunger69+=v
 if(msg||v>0&&hunger69===100)pulse19={text:msg||'满格',amount:v,until:clock+440}
 if(v>0&&hunger69===100)playSfx23('ok',.32,.77)
}
function perfect19(q){
 if(!evading())return false
 if(!slip.perfect19&&!shieldTime&&session.phase==='fight'){
  slip.perfect19=true;gain19(15,'闪避')
  playSfx23('slip',x/1080)
 }
 return true
}
function earned19(q,kind,reverse){
 if(duel?.i===13||remaining||['追击','震禅','霸拳','撞飞','扫开'].includes(kind))return
 if(kind==='摔落'||kind==='投掷'||kind==='甩回')gain19(15,'投掷')
 else if(kind==='拳'||kind==='抓取')gain19(3)
 else if(!act69||!act69.paid){gain19(8);if(act69)act69.paid=true}
 if(reverse)gain19(20,'反击')
}
const impactTerminal30=(function terminal30(){
 const small='@#%&+?*=/01|_:;}~$^X<>',wide='＃＄％＆＊＋－／：＝？＠'
 const calm=window.matchMedia('(prefers-reduced-motion: reduce)')
 let cut=null
 const scramble=(text,p,t,salt)=>{
  if(p>=1)return text
  let s='',i=salt
  for(const c of text){
   const slot=++i
   if(c===' '||c==='\n'||(slot*37%97+1)<=97*p){s+=c;continue}
   const table=c.codePointAt(0)>=0x2e80?wide:small
   const k=(slot*13+t*7+Math.floor(slot/3)*11)%table.length
   const g=table[k]
   s+=g===c?table[(k+1)%table.length]:g
  }
  return s
 }
 function meter(n,max){
  const k=Math.max(0,Math.min(8,Math.round(8*n/max)))
  return '['+'█'.repeat(k)+'░'.repeat(8-k)+']'
 }
 function update(cell,now,roadPower){
  if(!cell){
   if(!cut)return
   delete $('movie').dataset.ink30
   delete $('selfTerm').dataset.cli30;delete $('parkPanel').dataset.cli30
   cut=null
   return
  }
  const road=roadPower!=null,light=cell===8,monitor=$('selfTerm'),prompt=$('parkPanel')
  if(!cut||cut.road!==road||!light&&cut.light||now<cut.at){
   cut={at:now,road,light,title:road?'':(prompt.querySelector('strong')?.textContent||'')}
  }
  cut.light=light
  const age=now-cut.at
  const step=Math.floor(age/11)
  // 低帧率下白底可能只画一次，反相的第一格就必须读得清。
  const progress=calm.matches||light?1:age<12?0:Math.min(.90,age/49)
  const tone=light?'paper':'ink'
  if($('movie').dataset.ink30!==tone)$('movie').dataset.ink30=tone
  const hp=life30.hp,charge=Math.floor(road?roadPower:hunger69)
  const self='jj@local ~ $ 霸拳\n生命 '+meter(hp,lifeMax21)+' '+hp+'/'+lifeMax21+'\n算力 '+meter(charge,100)+' '+charge+'%'
  const left=scramble(self,progress,step,1)
  if(monitor.dataset.cli30!==left)monitor.dataset.cli30=left
  if(road)return
  const boss=duel?.q
  const watch='$ watch fight  '+cut.title+'\n在场 '+String(team.filter(q=>q.hp>0).length).padStart(2,'0')+'   连击 ×'+String(combo).padStart(2,'0')+
    (boss?'\nBOSS '+meter(boss.hp,boss.max)+' '+boss.hp+'/'+boss.max:'')
  const right=scramble(watch,progress,step,28)
  if(prompt.dataset.cli30!==right)prompt.dataset.cli30=right
 }
 return update
})()
function impactPlate30(color){
 return '<rect x="-310" y="-340" width="1700" height="1160" fill="'+color+'"/>'
}
function flash12(){
 if(duel?.i===13){
    const s=clash23()
    drawLayer23('flash69',s?(s.mono?s.art:''):dragonFlash05())
    impactTerminal30(s?.mono?(s.n<98?7:8):0,clock)
    return
  }
 impactTerminal30(cel69==='家7'?7:cel69==='家8'?8:0,clock)
 const flash=cel69==='家7'||cel69==='家8';if(!flash&&!$('flash69').firstChild)return
 $('flash69').innerHTML=flash?impactPlate30(cel69==='家7'?'black':'white')+tr(x,y,g('scale('+((.46+(y-366)*.00045)*facing)+' '+(.46+(y-366)*.00045)+') translate(-228 -470)',A69[cel69]+A69.rays[cel69])):''
}
function ease78(raw){let t=clamp(raw,0,1);return t*t*(3-2*t)}
function projectile78(f){
 const u=Math.min(1,f.t/f.ms),angle=360*ease78(u)*f.dir
 const rad=angle*Math.PI/180
 const extent=50.5*Math.abs(Math.sin(rad))+26.5*Math.abs(Math.cos(rad))+9
 const px=f.x+(f.end-f.x)*u
 const py=Math.min(347.5-extent,f.y+(312-f.y)*u-4*f.arc*u*(1-u))
 return {px,py,angle}
}
const crate69="<g data-crate=\"true\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\"><rect x=\"-57\" y=\"-33\" width=\"114\" height=\"66\" rx=\"9\" stroke=\"#0c091e\" stroke-width=\"5\" fill=\"#657180\"/><g transform=\"translate(-48 -26)\"><g stroke=\"#0d1829\" stroke-width=\"3\"><rect width=\"96\" height=\"23\" rx=\"4\" fill=\"#132c36\"/><path fill=\"#4eac73\" d=\"M4 4H81V18H4Z\"/><path d=\"M12 6V16M19 6V16M26 6V16M33 6V16M40 6V16M47 6V16M54 6V16\" stroke=\"#193643\"/><path d=\"M69 9h5M87 9h3\" stroke=\"#f9de75\"/></g></g><g transform=\"translate(-48 2)\"><g stroke=\"#0d1829\" stroke-width=\"3\"><rect width=\"96\" height=\"23\" rx=\"4\" fill=\"#132c36\"/><path fill=\"#4eac73\" d=\"M4 4H81V18H4Z\"/><path d=\"M12 6V16M19 6V16M26 6V16M33 6V16M40 6V16M47 6V16M54 6V16\" stroke=\"#193643\"/><path d=\"M69 9h5M87 9h3\" stroke=\"#f9de75\"/></g></g></g>"
function start69(kind){
 act69={kind,t:0,d:durations69[kind],hits:0,label:kind};pending69=null;beat=null;queued=false;chain=0;running=false;clearSprint();ox=oy=dx=dy=0;restartIdle()
 if(kind==='挑升'||kind==='下拍'||kind==='回旋'||kind==='冲旋'||kind==='肘击')playSfx23('swipe',x/1080)
}
function familyPose25(a){
 const t=a.t,z=t-(a.fist19??1140)
 if(a.second&&z>=0)return z<168?5:z<219?6:z<261?7:z<302?8:z<535?9:5
 return t<225?0:t<410?1:t<590?2:t<900?3:4
}
function second25(a){
 a.second=true;a.fist19=Math.max(1140,a.t);a.d=a.fist19+620
}
function zenWindow19(a=act69){
 return a?.kind==='家传'&&!a.second&&a.t>=730&&a.t<=1250
}
function family69(){
 if(act69?.kind==='家传'){
 const a=act69
 if(zenWindow19()&&hunger69>=60){second25(a);playSfx23('surge',x/1080);hunger69-=60;$('stat').textContent='接拳成功'}
 else if(!a.second)$('stat').textContent=hunger69<60?'HUNGER 不足':'未到收圈节拍'
 return
 }
 if(held69||slip||flight69)return
 if(hunger69<40){$('stat').textContent='词场转动需要 40 算力';return}
 if(remaining)toggle51();follow=null
 auto=false;latch(false);requestStep=null;hunger69-=40;start69('家传');cel69='家0';act69.label='词场转动';playSfx23('drum',x/1080)
}
const spin73=k=>k==='回旋'||k==='冲旋'
const depth73=72, height73=226
function ding69(){playSfx23('quake',x/1080)}
function feetAt(X,Y){
 const rear=tr(-X,-Y,shoes[0]),front=tr(X,Y,shoes[1]);
 return '<g stroke="#0c091e" stroke-width="6" fill="#fffdf4"><path d="M170 373 L'+(147-X)+' '+(450-Y)+' l32 1 L216 380Z"/><path d="M249 390 L'+(272+X*.45)+' '+(418+Y*.4)+' L'+(260+X)+' '+(450+Y)+' h46 Q'+(315+X)+' '+(422+Y)+' 334 371Z"/></g>'+rear+front
}
function freeGrip27(q){
 return q&&q!==duel?.q&&q.role!=='dummy'
}
