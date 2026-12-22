function startPunch(t=0){let z=$('choice').selectedIndex,m=z===4?chain%6:(z?z-1:choose())*2+chain%2;if(!z)m=dragonRoll08(m);beat={t,m,tried:false,autoPick:z===0};if(duel?.i===13&&rangePair08(duel.q,m>>1)){beat.aim08=duel.q;beat.dir08=facing};chain++;queued=false;sound(-1)}
function release(k){if(reserve23?.k===k)reserve23.held=false;if(k==='j'){
  lock69=false
  if(held69===1){
   restAt=clock
   if(act69?.kind==='连打'&&act69.autoChain&&!act69.hit){bag72.push(act69.idx);act69=null;cel69='抓0'}
  }
 }
 keys.delete(k);if(k==='l'&&act69?.kind==='风车'&&!pause)releaseWind15(act69);
 if(k===fastKey){if(sprinting&&!pause)brake=90;fastKey='';sprinting=false}
}
function press(k,now=performance.now()){
 if(keys.has(k))return;if(input69(k,now))return;
 if(k==='a'||k==='d'){guard=facing;turnAt=now}
 if(['w','a','s','d'].includes(k)&&!slip&&!beat&&!keys.has('shift')){
 if(tap===k&&now-tapTime<=250){fastKey=k;tap=''}
 else{tap=k;tapTime=now}
 }
 if(auto){auto=false;$('demo').classList.remove('on')}if(k==='j'&&!keys.has(k))queued=true;keys.add(k);if(k==='k')askStep(now)}
function key(e){return ({ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d'})[e.key]||e.key.toLowerCase()}

// 击中用实时时钟，碎片跟随世界时钟。空出脸和拳的接触区，收拳一格立即让线。
let strikeCount=0,gripCount=0,restAt=-1
function impact04(cx,cy,i,dir,grip,ghost,cosmetic=false){
 strikeCount++
 if(grip){gripCount++;restAt=-1}
 fx.push({cx,cy,i,dir,start:clock,world,target:0,num:strikeCount,slow:remaining>0,grip,ghost,cosmetic})
}
const cuts04=[
 [[-76,59,19,5],[-44,56,33,7],[-33,67,14,3],[5,112,26,5],[21,116,18,3],[-98,67,18,4]],
 [[-110,52,18,4],[-69,62,32,6],[-42,65,18,4],[-20,66,45,8],[-10,74,30,4],[16,73,19,5],[38,70,23,4]],
 [[-131,63,19,5],[-107,68,29,6],[-88,60,46,8],[-77,74,23,4],[-51,67,37,7],[-22,78,24,4],[18,77,21,5]]
]
function pen04(f,t,v){
 const {cx,cy,i,dir,grip,slow}=f
 if(i<0||i>2||t>=(slow?54:[81,94,111][i]))return ''
 if(grip&&(!act69||act69.kind!=='连打'||cel69!=='抓'+(i*3+2)))return ''
 const pass=t<(slow?16:23)?0:t<(slow?32:49)?1:2
 const rim=slow?'#10465e':'#742c40',light=slow?'#68ffdf':'#ffd34c',hot=slow?'#faffff':'#fffbea'
 let out=''
 for(const [j,[angle,r,l,w]] of cuts04[i].entries()){
  if(pass===2&&w<5)continue
  const a=angle+((f.num*17+j*7)%11)-5
  const x0=(grip?r:r*.75)+[0,7,21][pass],len=l*[.92,1.21,.62][pass],h=w*[1,1.25,.58][pass]
  const line=`M0 0 L${len*.35} ${-h*.65} L${len} ${-h*.32} L${len*.54} ${h*.43}Z`
  const glint=`M${len*.35} 0 L${len*.42} ${-h*.46} L${len*1.08} ${-h*.37}Z`
  out+=`<g transform="rotate(${a}) translate(${x0} 0)"><path d="${line}" fill="${j%3===1?light:j%3===2?hot:slow?'#37dcff':'#ff8240'}" stroke="${rim}" stroke-width="1.75"/><path d="${glint}" fill="${hot}"/></g>`
 }
 if(i&&pass===1)out+=`<path fill="${hot}" d="M84 -30l4 -2 2 -7 1 6 5 1 -5 2 -2 6 -1 -5ZM-12 -82l3 -6 3 5 -4 5Z"/>`
 return `<g data-ink04="${f.num}" transform="translate(${cx} ${cy-(grip?17:9)}) scale(${dir*v} ${v})">${out}</g>`
}
// 以腕口为枢轴，五格重画袖子和掌端的弧线。目标与手始终共享同一个位移。
function lift04(v,z,reach29=-1){
 if(!carried&&reach29<0)return v
 if(reach29>=0||act69?.kind==='抓举'){
  const tx=reach29>=0?0:Math.max(-48,Math.min(128,((carried.x+(act69.entryX||0)-x)*facing+45.16)/z-351))
  const ty=reach29>=0?174:Math.max(74,Math.min(215,349+(carried.z+(act69.entryY||0)-y-90)/z))
  const f=reach29>=0?reach29:Math.min(4,Math.floor(act69.t/33))
  const [dx,dy,elbow]=[[tx,ty,55],[tx+5,ty+9,64],[tx*.72,ty*.54,51],[tx*.24,-18,14],[0,-6,5]][f]
  const X=Math.round(dx),Y=Math.round(dy)
  const a=v.indexOf('<g data-grip19="uppercut"'),b=v.indexOf('<g transform="translate(65 -62)',a)
  if(a<0||b<0)return v
  const outer=`M292 228 Q353 ${224+elbow} ${397+X} ${174+Y}L${504+X} ${208+Y} Q${430+X} ${348+Y} 283 274Z`
  const inner=`M297 233 Q356 ${232+elbow} ${400+X} ${180+Y}L${495+X} ${209+Y} Q${427+X} ${338+Y} 286 267Z`
  v=v.slice(0,a)+`<path fill="#0c091e" d="${outer}"/><path fill="#263584" d="${inner}"/><g data-grip19="lift" transform="translate(${X-56} ${Y}) rotate(12 365 250)">`+v.slice(b)
  return v.replace('translate(579 121)',`translate(${579+X} ${121+Y})`)
 }
 if(!act69&&restAt>=0&&clock-restAt<800){
  const t=clock-restAt
  const a=v.indexOf('<path fill="#212f93" stroke="#0c091e" stroke-width="1.30" d="M197 120'),b=v.indexOf('<path fill="#0c091e" d="M192 105',a)
  if(a<0||b<0)return v
  const glance=t>74&&t<147?`<path d="M189 126q13 5 25 -1M230 125q7 5 14 0" stroke="#0c091e" stroke-width="3.7" fill="none"/>`:t>74&&t<505?`<g transform="translate(2 -2)">${v.slice(a,b)}</g>`:v.slice(a,b)
  // 刘海、发箍、五官和鳍一起抬头。抬眼时留一拍过冲，下一拳前回正。
  const start=v.indexOf('<path fill="#0c091e" d="M204 54C197')
  const end=v.indexOf('<path fill="#fffdf4" stroke="#0c091e" stroke-width="3.00" d="M150 154',b)
  const angle=t<74?0:t<109?2:t<151?-3:t<223?-11:t<409?-8:t<458?-5:t<517?-2:0
  if(start<0||end<0)return v.slice(0,a)+glance+v.slice(b)
  return v.slice(0,start)+'<g transform="rotate('+angle+' 209 146)">'+v.slice(start,a)+glance+v.slice(b,end)+'</g>'+v.slice(end)
 }
 return v
}

