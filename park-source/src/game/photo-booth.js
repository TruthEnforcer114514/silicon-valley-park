 const samples23={
   '踢路锥':[['ball'],['clink',.6,.7],['floor',.9,1.1],['ball',.56,.8]],
   '踢回越界球':[['ball'],['net'],['pop']],
   '补给茶':drink23,'抢奶茶':[...drink23,['air'],['swipe'],['clink',.82,1.2]],
   '敲空盘':[['bell'],['clink',.42,1.2],['pop']],
   '按快门':[['key',.77],['key',.67,1.3]],
   '照相亭':[['coupon',.73],['key',.72]],
   '踩投递机':[['stamps'],['pop'],['coupon']],
   '碰掉吸管':[['pop',.6],['straw'],['clink',.56,1.31]],
   '推送货车':[['wood',2,.81],['wood',1.9,.83],['wood',1.75,.9],['wood',2.12,1]],
   '推秋千':[['air',1.38,.81],['air',1.04,1.13]],
   '弹簧马':[['spring'],['ball',.45]],
   '踢罐头':[['ball',.77,1.24],['tin'],['clink',.43],['tin',.68,1.12],['tin',.38,1.2]],
   '投篮':[['ball'],['rim',.63],['net'],['stamps',.82],['ball',.66,.91],['back',.54,.9],['ball',.55,1.1],['ball',.41,1.2]],
   '碰球槽':[['ball'],['spring',.79,1.13]],
   '取双人票':[['stamps'],['stamps',.9,1.1],['coupon']]
 }
 let playing='',soundAt=-1,nextNote=0,soundOn=true
 function cue(name){playing=name;soundAt=elapsed;nextNote=0}
 function music(){
  const score=notes[playing]
  if(!score)return
  while(nextNote<score.length&&score[nextNote][0]<=elapsed-soundAt){
   const click=nextNote,[,lo,hi,d]=score[nextNote++]
   if(!soundOn)continue
   if(playing==='投篮'&&click===5&&paint16.shots23()>=3){arena.foley23('bell',.62,.77,1.1);continue}
   if((playing==='抢奶茶'||playing==='补给茶')&&click===3&&drink21&&teaLeft21[drink21.tea21]===1){
     arena.foley23('bottom',.44);continue
   }
   const art=samples23[playing]?.[click]
   if(art)arena.foley23(art[0],.54,art[1],art[2]);else arena.note(lo,hi,d)
  }
  if(nextNote>=score.length)playing=''
 }

 const ui=(id,str)=>{const el=by(id);el.hidden=!str;if(str&&el._last!==str){el.innerHTML=str;el._last=str}}
 const finish=by('parkFinish'),help=by('parkHelp')
 const album23=by('album23')
 let camera23=null,photo23=null,serial23=0
 const stub23=by('receipt14')?.innerHTML||''
 function resetAlbum23(){
   serial23=0;camera23=photo23=null
   album23.hidden=true;album23.replaceChildren()
   if(by('receipt14'))by('receipt14').innerHTML=stub23
 }
 function exposed23(){
   const node=by('lightBody05')
   if(!node)return null
   const subject=node.cloneNode(true)
   subject.removeAttribute('id');subject.removeAttribute('filter')
   for(const child of subject.querySelectorAll('[id]'))child.removeAttribute('id')
   window.framesInUse30.flush()
   const bounds=node.getBBox()
   const facing=node.getAttribute('transform')?.includes('(-1')?-1:1
   const slide=facing*(bounds.x+bounds.width/2)
   return {svg:subject.outerHTML,cx:slide,cy:bounds.y+bounds.height/2,w:bounds.width,h:bounds.height}
 }
 function paper23(frames){
   const total=frames.length,height=total===1?235:552
   const snap=frames.map((s,i)=>{
     const h=total===1?181:158
     const zoom=Math.max(s.w/181,s.h/h,1)*(total===1?1.07:[1.04,.94,.83][i])
     const w0=184*zoom,h0=h*zoom
     const l=(s.cx-w0/2).toFixed(2),top=(s.cy-h0/2-(total===3?i*4:0)).toFixed(2)
     const sky=['#89cfdd','#e99868','#87beb3'][i],base=['#718baa','#cc7061','#679790'][i]
     return '<g transform="translate(10 '+(10+i*166)+')"><path fill="'+sky+'" d="M0 0H184V'+h+'H0Z"/><path d="M0 '+(h-28)+'L184 '+(h-48)+'V'+h+'H0Z" fill="'+base+'"/>'+
      '<path d="M0 14L55 0H94L0 26ZM151 0H174L0 52V47Z" fill="#fffad1" opacity=".48"/><svg x="0" y="0" width="184" height="'+h+'" viewBox="'+[l,top,w0.toFixed(2),h0.toFixed(2)].join(' ')+'" overflow="hidden">'+s.svg+'</svg>'+
      '<path d="M0 0H184V'+h+'H0Z" fill="none" stroke="#473040" stroke-width="3"/></g>'
   }).join('')
   return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 204 '+height+'"><path d="M0 1L203 0L205 '+height+'L-1 '+(height-2)+'Z" stroke="#20192b" stroke-linejoin="round" stroke-width="5" fill="#fff2d6"/>'+snap+
     '<g transform="translate(0 '+(height-26)+')"><path d="M12 -4h48v7H12zM66 -4h7v7h-7z" fill="#b57249"/><path d="M15 -3H32V1H15Z" fill="#f49e62"/><text font-family="Consolas,monospace" font-size="22" font-weight="bold" x="184" y="8" text-anchor="end" fill="#584654">'+String(serial23%1000).padStart(3,'0')+'</text></g></svg>'
 }
 function shoot23(booth){
   camera23={at:clock,marks:booth?[12,29,46]:[15],booth,frames:[]}
   if(booth&&by('receipt14'))by('receipt14').innerHTML=stub23
 }
 function print23(c){
   serial23++
   const strip=paper23(c.frames)
   photo23={at:clock,strip:c.booth}
   album23.classList.toggle('strip23',c.booth);album23.innerHTML=strip
   if(c.booth){
     const slot=by('receipt14')
     if(slot)slot.innerHTML='<g transform="translate(-15 0) scale(.148)">'+strip.replace('<svg ','<svg width="204" height="552" ')+'</g>'
   }
   arena.foley23('print',.73,.95)
 }
 function showAlbum23(){
   if(!photo23){album23.hidden=true;return}
   const t=clock-photo23.at
   const preview=paused&&!ending
   const can=t>=0&&t<94&&!active&&!ending&&!departure16&&!gearOpen21&&!pausedShell&&Math.abs(actorX-(photo23.strip?9465:8665))<1640
   album23.hidden=!preview&&!can
   if(album23.hidden)return
   album23.classList.toggle('wide23',preview)
   if(preview)return
   const enter=1-R.smooth(t/8),exit=R.smooth((t-81)/13)
   album23.style.transform='translateY('+(-66*enter+40*exit)+'%) rotate('+(6-11*enter+4*exit)+ 'deg)'
   album23.style.opacity=(1-exit)*(1-enter*.82)
 }
 function photoTick23(){
   if(camera23){
     const c=camera23,u=clock-c.at
     if(u<0||u>82||active||Math.abs(actorX-(c.booth?9465:8665))>720)camera23=null
     else if(c.marks.length&&u>=c.marks[0]){
       c.marks.shift()
       const sample=exposed23()
       if(sample)c.frames.push(sample)
       arena.foley23('shutter',c.booth?.44:.35,.98,1+.045*c.frames.length)
     }else if(!c.marks.length&&u>=(c.booth?53:23)){
       if(c.frames.length)print23(c)
       camera23=null
     }
   }
   if(!album23.hidden||photo23&&clock-photo23.at<=94)showAlbum23()
 }
 let listen05=0,foot05=-1,wait05=null,parkTalk01=null,autoStub01=false,slipAt01=-1e4,elapsed=0,sceneClock=-1,intro=true,active=null,paused=false,visible=true,tipUntil=-1,unique='',recordTime=-1,ending=false
 const mk=(id,parent,before=null)=>{
  const n=document.createElementNS('http://www.w3.org/2000/svg','g');n.id=id;parent.insertBefore(n,before);return n
 }
 const crewBack=mk('parkBack',by('world'),by('hero')),crewNear=mk('parkNear',by('world'),by('hero').nextSibling)
