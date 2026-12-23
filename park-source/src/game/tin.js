 function setUpTin05(mk,crewBack,by) {
 const air=mk('tinShadow05',by('world'),crewBack)
 const tin=mk('tin02',by('world'),by('hero'))
 const fx=mk('tinHit05',by('world'),by('hero'))
 const shape=(d,c='#0c091e')=>'<path fill="'+c+'" d="'+d+'"/>'
 const oval=(x,y,r,h,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+c+'"/>'
 air.innerHTML=oval(-2,0,26,5,'#3018314b')+oval(-1,0,19,3,'#240f2945')
 // 空饮料罐的金属底缘、卷口、拉环与凹痕。易拉环会随翻滚转动。
 tin.innerHTML=shape('M-20 -13L-15 -12L8 -15L14 -14Q17 -17 21 -14Q26 -9 25 2L23 12Q21 17 17 15L12 13L-15 14Q-23 17 -24 4Q-25 -10 -20 -13Z')+
  shape('M-18 -10L-13 -9L9 -12L18 -10L18 11L5 10L-17 12Q-21 4 -18 -10Z','#bc4c38')+
  shape('M-17 5L-11 7L-3 6L-6 2L14 4L16 11L-17 12Z','#802d37')+
  shape('M-11 -9L-6 -10L-12 11L-16 11Z M-8 11L0 -11L8 -12L1 10Z','#ffda7a')+
  shape('M-12 -8L7 -11L12 -10L-12 -6Z','#fff3c8')+
  shape('M-14 6L-3 3L-6 5L6 4L-8 8Z','#9f4330')+
  shape('M-18 -11Q-22 -1 -17 12Q-22 12 -22 0Q-22 -11 -18 -11Z','#fff8ce')+
  oval(18,0,7,15,'#150e29')+oval(18,0,5,12.8,'#9fadc4')+oval(19,0,4,10.6,'#f7dec1')+
  '<g id="tab05">'+oval(18,5,2.9,5.2,'#311e32')+shape('M16 3L16 -6Q18 -11 21 -6L20 3Z','#665873')+oval(18.6,-4,1.2,2,'#e3e2dc')+'</g>'
 const zap=shape('M-23 -5L-54 -10L-41 -17L-67 -37L-29 -21L-37 -15Z M-6 -32L-8 -56L3 -40Z M-33 10L-58 20L-44 7Z M13 -19L27 -40L30 -31Z','#fffbc7')+
   shape('M-61 -12L-70 -17L-58 -21Z M-42 -43L-40 -53L-30 -44Z M-32 13L-35 25L-14 15Z','#ffbf43')
 const curve=v=>4*v*(1-v)
 const rootX=23961,rootY=360
 let at=null,shoot=null,landingX=23916,landingY=560,last=0,spare=false
 function reset(){at=shoot=canKick05=null;spare=false}
 const fade=(node,b)=>{const v=b?'':'none';if(node.style.display!==v)node.style.display=v}
 const set=(node,v)=>{if(node.getAttribute('transform')!==v)node.setAttribute('transform',v)}
 const pos=(x,y)=>'translate('+Math.round(x)+' '+Math.round(y)+')'
 function show(clock,x,y,ready,live,quiet,note) {
   const on=live&&x>22540&&x<25360
   fade(air,on);fade(tin,on);fade(fx,false)
   if(!on||clock<last||Math.abs(clock-last)>4)reset()
   last=clock
   if(!on){reset();return}
   const beyond=x>25180||x<22800
   if(beyond&&at!=null)reset()
   if(quiet&&at!=null){shoot=canKick05=null}
   const guide=crossing21?.guide
   if(ready&&!quiet&&at===null&&(guide?crossing21.rollTin:x>=23275&&x<=24500)){
     at=clock
     landingX=guide?x-72:Math.max(23912,Math.min(23978,x+(x<23935?76:-74)))
     landingY=Math.round(Math.max(392,Math.min(682,y)))
   }
   let t=at==null?-1:clock-at,k=shoot==null?-1:clock-shoot
   let px=rootX,py=rootY,z=0,ang=107,spin=0,rock=0,scale=.82,phase='lean'
   let flash=null
   if(t>=0){
     if(t<10){
       rock=[0,0,0,0,1,2,3,2,-4,-8][t]
       if(t===9){ang=96;px-=2;flash=[px+10,py-29,.4]}
     }else if(t<15){
       const a=(t-9)/6
       rock=[-4,4,2,-1,0][t-10];px-=16*a;py+=12*a
       z=8*curve(a);ang=96-99*a*a;phase='tip'
     }else{
       const s=Math.min(1,(t-15)/18),u=1-(1-s)*(1-s)
       px=landingX+(rootX-16-landingX)*(1-u)-9*Math.sin(s*Math.PI)
       py=rootY+12+(landingY-rootY-12)*u;scale=.82+.18*u
       ang=-3+15*u+Math.sin(3*Math.PI*s)*6*(1-s);spin=720*u
       z=t<20?9*curve((t-15)/5):t<24?3*curve((t-20)/4):0
       phase=t>=33?'rest':'roll'
     }
   }
   if(k>=0){
     const {face:r,hitX,hitY}=canKick05,tx=23983,ty=359
     if(k<4){phase='wind';const v=k/4;px+=(hitX-px)*v;py+=(hitY-py)*v;spin+=v*125}
     else if(k<=16){
       phase='fly'
       const a=(k-4)/12
       px=hitX+(tx-hitX)*a+r*14*curve(a);py=hitY+(ty-hitY)*a
       z=43*curve(a)+28*a;scale=1-.18*a;ang=12+524*a*r;spin=720+a*360
       if(k<6)flash=[hitX,hitY-17,k===4?.64:.3]
     }else if(k<37){
       phase='rebound'
       const a=(k-16)/21,u=1-(1-a)*(1-a)
       landingX=24046;landingY=409
       px=tx+(landingX-tx)*u;py=ty+(landingY-ty)*u
       z=k<24?28*(1-(k-16)/8)+49*curve((k-16)/8):k<30?14*curve((k-24)/6):k<34?4*curve((k-30)/4):0
       scale=.82+.18*u;ang=12+524*r*(1-u);spin=360*(1-u)
     }
     if(k>=16&&k<=24){
       rock=[7,10,5,-4,-6,-2,3,-1,0][k-16]
       if(k<=18)flash=[tx,ty-42,[1,.78,.46][k-16]]
     }
     if(k>=37){shoot=canKick05=null;phase='rest'}
   }
   if(rock||spare){
     const group=by('mate21')?.querySelector('[data-can="22"]')
     if(group){
       const home=group.dataset.anchor05||group.getAttribute('transform')
       group.dataset.anchor05=home
       set(group,rock?home+' rotate('+rock+' 0 119)':home)
       const rider=group.nextElementSibling
       if(rider&&!rider.hasAttribute('data-can')){
         const start=rider.dataset.anchor05||rider.getAttribute('transform')
         if(start){rider.dataset.anchor05=start;set(rider,rock?'translate('+(rock*1.66)+' '+(-.45*Math.abs(rock))+') '+start:start)}
       }
     }
     spare=!!rock
   }
   if(flash){fade(fx,true);if(!fx.firstChild)fx.innerHTML=zap;set(fx,pos(flash[0],flash[1])+' scale('+flash[2]+')')}
   const lift=Math.max(0,Math.abs(Math.sin(ang*Math.PI/180))*10+Math.abs(Math.cos(ang*Math.PI/180))*6-6)
   set(air,pos(px,py)+' scale('+(scale*Math.max(.45,1-z/180)).toFixed(2)+')')
   set(tin,pos(px,py-(15+lift)*scale-z)+' rotate('+Math.round(ang)+') scale('+scale.toFixed(2)+')')
   set(by('tab05'),'translate(18 0) scale(.42 1) rotate('+Math.round(spin)+') scale(2.38 1) translate(-18 0)')
   if(phase!==tin.dataset.phase05)tin.dataset.phase05=phase
   const ahead=(py>y+4||Math.abs(px-x)<60&&Math.abs(py-y)<23||k===4)&&phase!=='rebound'
   const hero=by('hero')
   if(ahead!==!!(hero.compareDocumentPosition(tin)&4))hero.parentNode.insertBefore(tin,ahead?hero.nextSibling:hero)
 }
 function canKick(clock,x,y){
   return at!==null&&clock-at>=33&&shoot===null&&Math.abs(landingX-x)<=84&&Math.abs(landingY-y)<=26
 }
 function kick(clock,x,y){
   if(!canKick(clock,x,y))return false
   const dx=landingX-x,face=dx<0?-1:1,d=Math.max(70,Math.abs(dx))
   shoot=clock;canKick05={at:clock,face,reach:d-39,hitX:x+d*face,hitY:y}
   return true
 }
 return {show,kick,reset,canKick}
}
