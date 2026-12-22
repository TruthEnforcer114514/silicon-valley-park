function settleHope09(b){
 const h=b.hope09
 if(!h)return
 const ms=clock-h.at,ts=stumble09.times,ground=stumble09.ground
 const k=ms>=ground?ts.length-1:stumble09.index(ms)
 const ease=t=>{const a=clamp(t,0,1);return a*a*(3-2*a)}
 b.q.x=h.start+(h.origin-h.start)*ease(ms/355)+h.look*scale15*stumble09.pose(k)
 // 回收末拳，给她让出落点。鲸鲸以两只脚交替点地后退。
 if(h.last&&ms<95)beat={...h.last,t:Math.min(.98*cycle,h.last.t+ms)}
 else beat=null
 const dist=h.toHero-h.fromHero,n=Math.max(2,2*Math.ceil(Math.abs(dist)/85)),z=clamp((ms-295)/1420,0,1)*n
 const step=Math.floor(z),p=ease(z-step),dir=step%2===0?1:-1
 x=h.fromHero+(dist/n)*(step+p)
 ox=dir*(dist/n)*Math.sin(Math.PI*p)*.39;oy=dir*Math.sin(Math.PI*p)*3.6
 if(ms>=1715){x=h.toHero;ox=oy=0}
 const cross=t=>h.ms<t&&ms>=t
 if(cross(145))tone12(650,116,.18)
 if(!b.bookSide09&&cross(ts[8]))sound(-1)
 if(!b.bookSide09&&cross(ts[12]))tone12(162,54,.07)
 for(const i of [16,21,26])if(cross(ts[i]))tone12(114,60,.035)
 if(cross(ground)){sound(0);tone12(105,39,.14)}
 h.ms=ms
 if(ms>=ground+840)end12('won')
}
function hopeBody09(q){
 const ms=clock-duel.hope09.at-stumble09.ground
 return '<g data-agent="'+q.id+'" data-phase="hope" data-cast="36" data-face="-1">'+
   tr(q.x,q.z,g('scale('+(-q.look*scale15)+' '+scale15+')',hopeApricot09(ms,q.look,0,!!duel.bookSide09)))+'</g>'
}
function fightDuel09(){
 const out=duelRead()
 if(!out||duel.i!==15)return out
 const h=duel.hope09
 return Object.assign(out,{hopeMs:h?clock-h.at-stumble09.ground:-1,hopeLook:h?.look,bookSide09:duel.bookSide09,cashSide09:duel.cashSide09,hopeScale:scale15})
}
let parkSkins=[]
let parkMuted=false
function streetPose16(f,run,look,punch){
 if(punch>=0)return g('scale('+(1/.455)+') translate(38 0)',whaleClip05('punch',punch))
 const body=f<0?stepStill[2]+idlePose(0,0,0,look):run?g('translate(-75 -2)',sprintCels[f]):g('translate(-35 -6)',runCels[f])
 return g('translate(-228 -470)',body)
}

 function saluteCel16(tilt,lower,blink){
  const eyes=blink?pathInk('M189 125Q201 132 213 125M230 125Q237 131 244 125','none',2.9):cut(46,49)
  const face=rot(-tilt*.4,202,51,cut(31,32))+cut(33,45)+eyes+cut(50,61)
  const head=tr(2*lower,6*lower,rot(tilt,204,146,face))
  const arms=tr(0,3*lower,cut(62,74))
  return stepStill[2]+bodySpace(cut(0,5)+cut(17,30)+head+arms)
 }
function grounded30(d) {
 // 对打底稿的原有分层。毫秒、躯干、头、近臂、远臂、腿、尾的角度，尾根的偏移，落地点。
 // 以衣带附近为重心，坐标为原画单位。最后一列只决定这一格身体最低点。
 const keys=[
   [0,    0,  0,  0,  0,  0, 0, 0, 98],
   [64,  -8, -7, -9,  4,  3, 9, 0,102],
   [110,-17, -9,-14, -1, -8,13, 0,107],
   [154,-29,-10,-16, -8,-12,13, 0,111],
   [200,-42, -8,-13,-12,-17,10, 0,110],
   [246,-53, -4,  0,-16,-17, 4, 2,105],
   [292,-65,  4, 12,-21,-12, 3, 6,101],
   [342,-77, 10, 29,-25, -4, 0,10, 96],
   [394,-87, 17, 48,-27,  4, 4,24, 88],
   [435,-94, 22, 60,-27, 21, 9,36, 77],
   [474,-88, 20, 61,-25, 10,14,32, 75],
   [522,-89, 16, 67,-24, 14,12,34, 76],
   [565,-93, 14, 72,-22, 24, 7,38, 78],
   [614,-92, 16, 70,-21, 21, 8,37, 77],
   [683,-92, 16, 70,-21, 22,10,37, 77]
 ]
 const ms=d.ms
 const j=keys.findLastIndex(k=>ms>=k[0])
 const [,angle,h,arm,hand,leg,tail,root,floor]=keys[j]
 const size=(.46+(d.y-366)*.00045)*1.77419
 if(d.j!==j){
   const eyes=j===0?cut(46,49):pathInk('M189 125Q201 132 213 125M230 125Q237 131 244 125','none',2.9)
   const locks=rot(-h*.45,202,51,cut(31,32))
   const back=rot(h*.55,204,146,cut(3,5))
   const head=rot(h,204,146,locks+cut(33,45)+eyes+cut(50,61))
   const shoe=rot(leg,191,231,stepStill[2].slice(stepStill[2].indexOf('>')+1,-4))
   const fin=tr(root,0,rot(tail,151,211,cut(0,2)))
   const front=rot(arm,161,159,cut(62,70))
   const far=rot(hand,229,159,cut(71,74))
   const body=fin+back+shoe+cut(17,30)+head+far+front
   const ink=g('rotate('+angle+') translate(-191 -180)',body)
   d.body=window.parkFight.sunBody30?ink:(window.parkFight.lightCel05?.(ink)??ink)
   d.j=j
 }
 const u=clamp((ms-65)/370,0,1),hop=clamp((ms-435)/130,0,1)
 const alt=u*(1-u)*148+hop*(1-hop)*26
 const drift=1-(1-u)*(1-u)
 const cx=d.sx+(d.tx-d.sx)*drift
 const cy=d.y+Math.min(20,419-d.y)*drift
 const last=keys[j+1]||keys[j]
 const ground=floor+(last[8]-floor)*clamp((ms-keys[j][0])/(last[0]-keys[j][0]||1),0,1)
 const yTop=cy-(ground*size+alt)
 const scale='scale('+(-d.dir*size)+' '+size+')'
 drawActor23(cx,yTop,scale,d.body)
 const rest=ms>=435?3:ms>=297?2:ms>=169?1:0
 if(rest&&d.settle!==rest){
   d.settle=rest
   targetArt(rest)
   if(rest===3)dragonSpeech09(null)
 }
 const actor=$('actor')
 if(actor.dataset.landed30==null)$('over').after(actor)
 actor.dataset.landed30=j
 actor.style.opacity=1
 $('whaleShade').setAttribute('cx',cx)
 $('whaleShade').setAttribute('cy',cy)
 $('whaleShade').setAttribute('rx',71+drift*30)
}
function pluckFist30(n,angle,trace,grip,k){
 // 左摆拳原图。衣身最后两笔是上臂，与前臂、拳面、挥线同绕肩窝转动。
 const [body,front]=bodies.L[n],[arm,fist,line]=moves[2][n-1]
 const cutAt=body.lastIndexOf('</g>')+4
 const shoulder=part=>rot(angle,263,264,part)
 const recede=part=>k===1?part:g('translate(365 250) scale('+k+') translate(-365 -250)',part)
 const far=shoulder(body.slice(cutAt)+recede(arm))
 const head=front.match(/<g transform="translate\(-95\.23 -21\) scale\(1\.77419\)">.*?<\/g>/)?.[0]
 const toward=head?front.replace(head,tr(2,3,rot(n===1?5:9,260,233,head))):front
 return tr(-228,-470,stepStill[0]+body.slice(0,cutAt)+far+toward+grip+
    shoulder(recede(fist)+(trace?line:'')))
}
function examine30(dip,blink,returning,step){
 // 上车时致意的原画。取下远手单独握针，眼睛随低头的节拍略往下看。
 let sprite=saluteCel16(15*dip,1.04*dip,blink)
 if(step>0)sprite=sprite.replace(stepStill[2],feetAt(21*step,9*step))
 if(!blink&&dip>0)sprite=sprite.replace(cut(46,48),tr(1.2*dip,1.9*dip,cut(46,48)))
 return tr(-228,-470,sprite.replace(cut(71,74),'')+(returning?moves[2][2]:''))
}
