function audio(e){
 if(!window.AudioContext||document.hidden)return
 const waking=!ac||ac.state!=='running'||track06.read().offline
 if(waking&&e?.code==='KeyV'&&!parkMuted&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
  e.preventDefault();e.stopImmediatePropagation()
 }
 try{
  if(!ac)ac=new AudioContext({latencyHint:'interactive'})
  if(ac.state==='suspended'||ac.state==='interrupted'){
   ac.resume().then(()=>track06.warm()).catch(()=>{})
  }
  if(waking)track06.show20()
  else track06.warm()
 }catch(error){console.warn('游戏声音暂不可用',error)}
}
for(const event of ['keydown','pointerdown','pointerup','touchend','click']){
 addEventListener(event,audio,{capture:true,passive:event!=='keydown'})
}
function restoreAudio20(){
 if(!document.hidden&&ac&&(ac.state==='interrupted'||ac.state==='suspended'))audio()
}
addEventListener('focus',restoreAudio20)
addEventListener('pageshow',restoreAudio20)
document.addEventListener('visibilitychange',restoreAudio20)
document.addEventListener('DOMContentLoaded',()=>{
  if(window.intro08?.on&&!ac&&!document.hidden)audio()
 },{once:true})
function sound(kind){impact23(kind,typeof x==='number'?x/1080:.5)}
const liftValues=[6,8,19,26,48,60];
let latched=false;
function latch(on){latched=on;$('latch').classList.toggle('on',on);$('latch').setAttribute('aria-pressed',String(on))}
// Preserve the ballistic arc of a single hit. Drag only removes excess upward
// speed from rapid stacked impulses, never changes free fall or caps altitude.
const gravity=2600;
function rackArc(h,v,s){
 const threshold=h>165?260:h>95?510:690;
 if(v>threshold){
 const excess=v-threshold;
 const damp=1-Math.exp(-100*s);
 h+=excess*damp/100;
 v-=excess*damp
 }
 h+=v*s-gravity*s*s/2;
 return h<=0?[0,0]:[h,v-gravity*s]
}
const ranges=[[108,250,54,176],[50,177,49,165],[24,134,104,239]],cols=['#1673db','#e67311','#ab28b4'],kinds=['直拳','摆拳','勾拳'];
function box(i){let [a,b,c,d]=ranges[i];return [x+(facing>0?a:-b),y-d,b-a,d-c]}
const launchThreshold=36;
const duration=4000, dilation=.20, fastCycle22=232;
let remaining=0,world=0,born=-999,exitAt=-999,history51=[],follow=null,echo=null,nextPrint=0;
const maxGhosts=10;
const spectrum=['#ff3879','#ff4aad','#e54aff','#bd4dff','#556aff','#238aff','#00cdff','#10ffce','#79ff99','#d9ff65'];
function clean51(){
 remaining=world=nextPrint=0;born=exitAt=-999;follow=echo=null;history51=[];
 $('flareChase30').replaceChildren()
 for(const id of ['prints','double','backprints','backdouble'])$(id).replaceChildren()
}
function cue(on){
 if(parkMuted||!ac||!gain(3))return;
 const t=ac.currentTime;
 for(const [hz,end,len,delay] of [[on?155:42,on?34:123,.46,0],[on?960:240,on?65:680,.22,.015],[80,35,.24,.16]]){
 const o=ac.createOscillator(),v=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(hz,t+delay);o.frequency.exponentialRampToValueAtTime(end,t+delay+len);
 v.gain.setValueAtTime(.001,t+delay);v.gain.exponentialRampToValueAtTime((hz>200?.12:.42)*gain(3),t+delay+.012);v.gain.exponentialRampToValueAtTime(.0001,t+delay+len);
 o.connect(v);v.connect(mix23().sfx);o.start(t+delay);o.stop(t+delay+len)
 }
}
function toggle51(){
 if(act69?.kind==="家传")return;if(remaining){remaining=0;exitAt=clock;cue(false)}
 else{remaining=duration;born=clock;nextPrint=clock;exitAt=-999;playSfx23('fast',x/1080);cue(true)}
 paint()
}

let serial73=0
function imprint(svg,where){
 const prefix='print'+(++serial73)+'_'
 const ids=new Set(Array.from(svg.matchAll(/ id="([^"]+)"/g),m=>m[1]))
 svg=svg.replace(/ id="([^"]+)"/g,(_,id)=>' id="'+prefix+id+'"').replace(/(url\(#|href="#)([\w\u4e00-\u9fff-]+)/g,(all,p,id)=>ids.has(id)?p+prefix+id:all)
 const node=document.createElementNS('http://www.w3.org/2000/svg','g');
 node.innerHTML=svg.replace(/#[0-9a-f]{6}/gi,c=>{
 const h=c.toLowerCase();
 if(h==='#0c091e'||h==='#121544'||h==='#263584')return '#071429';
 if(['#fffdf4','#ffffff'].includes(h))return '#dcfffa';
 return 'currentColor'
 });
 $(where).append(node);return node
}
function tick51(dt){
 if(remaining&&!carried&&!flare12?.pending&&team.length&&!team.some(q=>q.hp>0)){
   remaining=Math.min(remaining,136)
 }
 const slow=Math.min(dt,remaining);

 if(remaining){remaining-=slow;if(!remaining){exitAt=clock;cue(false)}}
 if(follow&&clock>=follow.at)ghostStrike();
 return slow
}
function ghostStack30(stack){
 for(let i=0;i<stack.length;){
  const h=stack[i++],n=h.n
  let a=h.a30,color=spectrum[h.ink30]
  if(i<stack.length&&stack[i].n===n){
   const mix=inks51[h.ink30].map(c=>c*a)
   while(i<stack.length&&stack[i].n===n){
    const top=stack[i++],b=top.a30
    for(let k=0;k<3;k++)mix[k]=mix[k]*(1-b)+inks51[top.ink30][k]*b
    a=b+a*(1-b)
   }
   if(a>0)color='rgb('+mix.map(c=>Math.round(c/a)).join(',')+')'
  }
  if(n._tone30!==color){n.style.color=color;n._tone30=color}
  n.style.opacity=a
 }
}
const inks51=spectrum.map(c=>[1,3,5].map(k=>parseInt(c.slice(k,k+2),16)))
function render51(svg){
 const on=remaining>0,age=on?clock-born:clock-exitAt;
 $('family').classList.toggle('on',on);$('family').setAttribute('aria-pressed',on);
 $('pause51').textContent=pause?'继续 P':'暂停 P';
 $('power').style.display=on?'':'none';
 $('wash').style.opacity=on?1:Math.max(0,1-age/240);
 if(on&&clock>=nextPrint){
 const moving=!!(running||slip||dx||dy||held69&&/^抓1[0-5]$/.test(cel69))
 const attack=!!(beat||act69)
 const print=cleanGhost12(svg),where=y<346||duel?.i===15?'backprints':'prints'
 const last=history51[history51.length-1]
 const n=last&&last.print===print&&last.n.parentNode===$(where)&&!last.n.nextSibling?last.n:imprint(print,where)
 n._count30=(n._count30||0)+1
 history51.push({n,print,start:clock,moving,attack});
 const interval=attack?40:moving?55:30;
 nextPrint=Math.max(clock+1,nextPrint+interval)
 }
 if(echo&&clock-echo.start>=170){echo.n.remove();echo=null}
 const capacity=maxGhosts-Number(!!echo);
 while(history51.length>capacity){const n=history51.shift().n;if(!--n._count30)n.remove()}
 history51=history51.filter((h,index)=>{
 const t=clock-h.start,life=h.moving?680:h.attack?510:430,u=t/life;
 if(u>=1){if(!--h.n._count30)h.n.remove();return false}
 const p=1-u;
 h.ink30=maxGhosts-history51.length+index
 h.a30=(h.attack?.53:1)*Math.min(.92,p*1.4)*(on?1:Math.max(0,1-age/240));
 return true
 });
 if(history51.length)ghostStack30(history51)
 if(echo){
 const u=(clock-echo.start)/170;

 echo.n.style.opacity=.95*(1-u*u);
 }
}
function launch(q,i,m,dir){
 if(q.type)q.v=clamp(q.v*.18+dir*21,-23,23);
 else q.v+=Math.sqrt(2*gravity*liftValues[m]);
}
function pose51(m){
 const [body,front]=bodies[m%2?'R':'L'][2],[arm,hand,flash]=moves[m][1];
 let v=stepStill[m%2]+body+arm+front+hand+flash;
 if(facing<0)v=g('translate(456 0) scale(-1 1)',v);
 return tr(x,y,g('scale('+(.46+(y-366)*.00045)+') translate(-228 -470)',v))
}
const ink=still[0].match(/<path [^>]*>/g);
const cut=(a,b=a)=>ink.slice(a>5?a-11:a,(b>5?b-11:b)+1).join('');
const bodySpace=s=>g('translate(-95.23 -21) scale(1.77419)',s);
const rot=(a,x,y,s)=>g('rotate('+a+' '+x+' '+y+')',s);
const pathInk=(d,c='#263584',w=3)=>'<path fill="'+c+'" stroke="#0c091e" stroke-width="'+w+'" d="'+d+'"/>';
const skin='#ffdab4',cream='#fffdf4';
let quiet=0,idleKind=0,idleStart=0,due=5000,lastKind=0;
const idleLabels=['呼吸','吃算力卡','检查余额','打哈欠'];
function restartIdle(){quiet=idleStart=idleKind=0;due=5000}
function restTick(dt){
 if(running||dx||dy||beat||ox||oy||auto){restartIdle();return}
 quiet+=dt;
 const sel=$('idle').selectedIndex;
 if(sel){idleKind=sel-1;idleStart=0;return}
 if(quiet>=due){
  idleKind=lastKind=lastKind%3+1;idleStart=due;due+=8000
  }else if(quiet-idleStart>=3000)idleKind=0
 if(!duel&&idleKind===1&&!session.bite19&&quiet-idleStart>=28000/24&&quiet-idleStart<34000/24){
  session.bite19=true;gain19(8,'算力卡')
 }
}
const dot39=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
function chip39(bit){
 const P=pathInk;
 const edge=bit?'M-19 0H-8Q-6 7 0 5Q4 13 10 8Q13 13 19 12':'M-19 0H19';
 return P(edge+'V68H-19Z','#245537',3.6)+
 P('M19 14H25V64H19Z','#ffc748',2.6)+P('M22 21h3M22 29h3M22 37h3M22 45h3M22 53h3','none',1.7)+
 '<path fill="none" stroke="#83bb54" stroke-width="1.6" d="M-14 11v31h14v5M-10 5v6h9M14 16v25h-7v18M-15 61h7V45M12 60h3"/>'+
 P('M-11 15H11V38H-11Z','#707e85',2)+P('M-8 18H8V35H-8Z','#263343',1.3)+
 P('M-14 46H-3V54H-14ZM1 46H12V54H1ZM-14 57H-3V63H-14Z','#353847',1.6)+dot39(11,60,2,'#bafd6d')+
 P('M20 31C9 28 5 36 11 40Q6 46 12 49Q9 55 18 56Q32 56 31 43Q31 33 20 31Z',skin,2.7)+
 P('M11 40l10 1M12 49l9 0','none',1.8)
}
// Exposure sheet: first frame at 24 fps, then drawing. Hold the entire cel.
const sheets=[[],
 [[14,'card'],[28,'bite'],[34,'puff'],[38,'chew'],[42,'puff'],[46,'chew'],[50,'puff'],[54,'rest']],
 [[14,'look'],[22,'up'],[40,'look'],[46,'down'],[60,'rest']],
 [[14,'sleepy'],[26,'yawn'],[46,'tear'],[58,'sleepy'],[64,'rest']]];
