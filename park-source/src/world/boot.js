
async function boot16(){
 await document.fonts.ready
 await Promise.all([...document.querySelectorAll('svg image:not([id^=slice16_]):not(#ridge14)')].map(el=>{let img=new Image;img.src=el.href.baseVal;return img.decode()}))
 await Promise.all([...document.querySelectorAll('img[src]')].map(el=>el.decode()))
 by('loading23').textContent='准备就绪'
 await window.intro08.readyFrame;output16(0);started=true;window.intro08.ready()

 if(location.hash==='#learn20'&&!window.studioPage05){
  output16(first);freeMode();park.preview20()
 }
 if(/^#fight(5|13|15)$/.test(location.hash)&&!window.studioPage05){
  output16(first);freeMode();park.practice19()
 }
 if(/^#tea[0-3]$/.test(location.hash)&&!window.studioPage05){
  output16(first);freeMode();park.teaPreview21(+location.hash.slice(-1))
 }
 if(location.hash==='#p3'&&!window.studioPage05){
   output16(first);freeMode();park.teaPreview21(3);park.travel(edges21[11]-10,536)
   crossed27(edges21[11]);park.invite30(edges21[11],536)
 }
 const focus03=/^#s(0[1-9]|1[0-8])$/.exec(location.hash)
  if(focus03&&!window.studioPage05){
   output16(first);freeMode()
   const i=Number(focus03[1])-1
   if(i===1||i===14)park.travel(i===1?1850:23840)
   else if(i===0)park.travel(cone20.x-103,cone20.y)
   else park.travel([620,1895,2820,4190,5530,8510,9640,10855,13160,15365,16680,17670,18700,20820,23840,25935,27692,28820][i])
  }
  const go05=/^#cast=(-?\d+)$/.exec(location.hash)
 if(location.hash==='#court'&&!window.studioPage05){output16(first);freeMode();park.travel(22920)}
 if(location.hash==='#bins'&&!window.studioPage05){
  output16(first);freeMode();park.travel(23840)
 }
 if(location.hash==='#spar'&&!window.studioPage05){
  output16(first);freeMode();park.travel(23840)
 }
 if(location.hash==='#ban'&&!window.studioPage05){
  const c=park.people.find(p=>p.id===36)
  output16(first);freeMode();park.travel(c.x-195,c.y);park.engage(c,false,true)
 }
 if(go05&&!window.studioPage05){
  const id=Number(go05[1]),p=park.people.find(p=>p.id===id)
  if(id===1||id===-2||p&&id!==4){
   output16(first);freeMode()
   park.travel(id===1?TEA:id===-2?28820:[3,21,22,23].includes(id)?23840:p.x-88)
  }
 }
 if(location.search.includes('exit'))output16(garageCut-88)
 await paint16.pool30.ready()
 by('boot23')?.remove()
 if(!location.search.includes('still'))requestAnimationFrame(tick16)
 return true
}
window.movie16={streetBank30:paint16.pool30.read,streetReady30:paint16.pool30.ready,tick02:advanceArena02,total,marks,startAt,output16,at:(x,y=R.tourY(x),a=6,f=450)=>{paint16.exit20(-1);street16();takeHero(x,y,a,-1,stopCup,f)},freeMode,step16,doIt,seek16,peek:()=>[actorX,actorY,mode==='tour'?(film[playhead-first]?.[2]??-1):freeCup,playhead,clock,cam],ready:boot16().catch(error=>{const msg=by('loading23');if(msg)msg.textContent='载入失败，请刷新重试';throw error})}



