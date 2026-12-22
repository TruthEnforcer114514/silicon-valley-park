// 街边演出。每行 12 张关键格，脚底 (0,0)，面向画面左侧。
// 身体表按肩心、头心、两只鞋跟及膝、裙摆惯性排列。腕点由实际道具决定。
window.eggActors03=(function makeEggActors03(){
 const marks=[
 [10647,540,10701,446,33,46,75,89],
 [11010,467,10839,438,35,50,76,92],
 [11215,566,10992,436,34,53,74,94],
 [11470,503,11154,452,32,56,72,96]
 ]
 const use=(id,k,look,part)=>{
   if(id<13||id>16||!Number.isInteger(id))return ''
   const i=Math.max(0,Math.min(11,k|0))
   if(part==='S'&&id===16)return '<use href="#jr03-S16-'+i+'"/>'
   const letters=id===15?caption(part,i,look):''
   return '<g data-egg-hand16="'+id+'" data-egg-frame03="'+part+id+'-'+i+'"><use href="#egg03-'+part+id+'-'+i+'"/>'+letters+'</g>'
 }
 function caption(part,i,look){
    const t=(part==='S'?[[0,-62.92,0.642,0],[-1.28,-60.35,0.642,0],[-7.7,-61.63,0.642,0],[-9.63,-57.78,0.642,0],[-7.06,-54.57,0.642,0],[-8.35,-55.21,0.642,0],[-7.7,-55.21,0.642,0],[-5.14,-55.21,0.642,0],[-3.21,-53.29,0.642,0],[-3.85,-62.27,0.642,0],[-2.57,-62.27,0.642,0],[-1.93,-62.27,0.642,0]]:[[2.86,-75.79,0.543,0],[7.15,-66.49,0.543,0],[1.43,-71.5,0.543,0],[-3.57,-72.22,0.543,0],[2.15,-80.08,0.543,0],[-7.15,-62.92,0.543,0],[-2.86,-95.81,0.543,0],[-7.15,-71.5,0.543,0],[5.72,-82.22,0.543,0],[5.72,-62.2,0.543,0],[-7.86,-77.94,0.543,0],[1.43,-65.78,0.543,0]])[i]
    if(!t)return ''
    const [x,y,z,r]=t
    return '<g transform="translate('+x+' '+y+') rotate('+r+') scale('+(look===1?-z:z)+' '+z+')" fill="none" stroke="#fffdf5" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round"><rect x="-12" y="-6.7" width="24" height="13.4" rx="2" fill="#345575" stroke="#13132c" stroke-width="2"/><path d="M-8 -3H-3M-5.5 -3V3M2 3V-1Q-2 -3 -2 1Q-2 4 2 2M5 -4V2Q9 4 9 1Q9 -2 5 0"/></g>'
 }
 const clamp=x=>Math.max(0,Math.min(1,x))
 const smooth=x=>{const t=clamp(x);return t*t*(3-2*t)}
 const point=(id,phase)=>{
  const [ax,ay,bx,by,out,arrive,away,home]=marks[id-13]
  const u=smooth((phase-out)/(arrive-out))*(1-smooth((phase-away)/(home-away)))
  return [ax-10422+(bx-ax)*u,ay+(by-ay)*u-22*Math.sin(Math.PI*u)]
 }
 const frame=(id,k,look=-1)=>use(id,k,look,'D')
 const street=(id,k,look=-1)=>use(id,k,look,'S')
 function sample(id,phase){
   const [ax,ay,bx,by,out,arrive,away,home]=marks[id-13]
   const t=Math.max(0,Math.min(96,phase)),p=Math.floor(t),hop=p-arrive
   const [x,y]=point(id,t)
   const dir=bx>ax?1:-1,goal=id===13||id===14?1:-1,queue=id===13?1:-1
   const rise=hop>=2&&hop<=9?31*Math.sin(Math.PI*(hop-1)/9):0
   let look=queue,k=0,act='queue',part='D'
   if(id===16&&p>=32&&p<35){
      part='S';k=[8,4,2][p-32];act=p===32?'queue':'gather'
   }else if(p<32){part='S';k=Math.min(11,Math.max(0,Math.floor((p-3)/2.5)))}
   else if(p<=out)k=11
   else if(p<arrive){
      look=dir
      act='gather'
      const span=arrive-out
      k=p===arrive-1?4:id===16&&p===35?0:Math.floor((p-out-1)*([1,2,2,3][id-13]*4)/(span-2))%4
   }else if(p<away){
      look=goal
      act='cheer'
      k=hop<=1?5:hop<=3?6:hop<=7?7:hop<=9?8:hop<13?9:p>=away-3?4:11
   }else if(p<home){
      look=-dir
      act='return'
      k=p===home-1?11:p===away?10:p>=home-2?4:Math.floor((p-away-1)*([1,2,2,3][id-13]*4)/(home-away-3))%4
   }else{k=11}
   return {art:use(id,k,look,part),look,x,y,k,act,part,rise}
 }
 function view(phase){
   return [13,14,15,16].map(id=>sample(id,phase)).sort((a,b)=>a.y-b.y).map(({art,look,x,y,rise})=>
    '<g transform="translate('+x+' '+y+') scale('+(-look*.835)+' .835)"><ellipse rx="'+(54*(1-.08*rise/31))+'" ry="7" fill="#141431" opacity=".18"/><g transform="translate(0 '+(-rise)+')">'+art+'</g></g>').join('')
 }
 return {sample,frame,street,view,marks}
})()
window.swingActors03=(()=>{
 const marks={
 "S6": [
  [
   21,
   150,
   256,
   0.51
  ],
  [
   20,
   149,
   253,
   0.51
  ],
  [
   21,
   146,
   250,
   0.51
  ],
  [
   21,
   144,
   245,
   0.51
  ],
  [
   21,
   131,
   258,
   0.51
  ],
  [
   21,
   139,
   261,
   0.51
  ],
  [
   21,
   144,
   264,
   0.51
  ],
  [
   21,
   147,
   262,
   0.51
  ],
  [
   22,
   146,
   257,
   0.51
  ],
  [
   22,
   146,
   253,
   0.51
  ],
  [
   21,
   146,
   254,
   0.51
  ],
  [
   21,
   149,
   256,
   0.51
  ]
 ],
 "S7": [
  [
   191,
   170,
   243,
   0.521
  ],
  [
   196,
   170,
   243,
   0.521
  ],
  [
   200,
   171,
   244,
   0.521
  ],
  [
   207,
   170,
   244,
   0.521
  ],
  [
   208,
   171,
   244,
   0.521
  ],
  [
   208,
   171,
   244,
   0.521
  ],
  [
   211,
   172,
   245,
   0.521
  ],
  [
   209,
   173,
   246,
   0.521
  ],
  [
   203,
   173,
   246,
   0.521
  ],
  [
   196,
   168,
   241,
   0.521
  ],
  [
   195,
   171,
   245,
   0.521
  ],
  [
   194,
   169,
   243,
   0.521
  ]
 ],
 "L6": [
  [
   112,
   322,
   0.62
  ],
  [
   116,
   318,
   0.62
  ],
  [
   104,
   296,
   0.62
  ],
  [
   124,
   315,
   0.62
  ],
  [
   132,
   317,
   0.62
  ],
  [
   126,
   305,
   0.62
  ],
  [
   123,
   315,
   0.62
  ],
  [
   125,
   325,
   0.62
  ],
  [
   126,
   306,
   0.62
  ],
  [
   109,
   269,
   0.62
  ],
  [
   113,
   308,
   0.62
  ],
  [
   110,
   319,
   0.62
  ]
 ],
 "L7": [
  [
   100,
   301,
   0.644
  ],
  [
   105,
   299,
   0.644
  ],
  [
   106,
   295,
   0.644
  ],
  [
   112,
   296,
   0.644
  ],
  [
   112,
   313,
   0.644
  ],
  [
   117,
   302,
   0.644
  ],
  [
   119,
   306,
   0.644
  ],
  [
   121,
   311,
   0.644
  ],
  [
   122,
   286,
   0.644
  ],
  [
   108,
   254,
   0.644
  ],
  [
   106,
   294,
   0.644
  ],
  [
   106,
   301,
   0.644
  ]
 ],
 "G7": [
  null,
  [
   156,
   450,
   0.435
  ],
  [
   157,
   450,
   0.435
  ],
  [
   157,
   450,
   0.435
  ],
  [
   156,
   450,
   0.435
  ],
  [
   160,
   437,
   0.435
  ]
 ]
}
 const pick=(n,rows)=>{let i=0;while(i+1<rows.length&&rows[i+1][0]<=n)i++;return rows[i][1]}
 const glance={6:[[0,0],[11,1],[17,2],[25,3],[33,4],[41,5],[51,6],[54,7],[82,8],[90,9],[105,10],[117,11],[139,0],[148,1],[156,0]],7:[[0,0],[31,1],[41,2],[46,3],[53,4],[57,5],[66,6],[73,7],[90,8],[100,9],[117,10],[139,11]]}
 const slot=(id,f)=>pick((f%168+168)%168,glance[id])
 const prec=n=>Number(n.toFixed(3))
 const put=(family,k,x,y,s,dir=1)=>'<g data-whole-swing="'+family+'-'+k+'" transform="translate('+prec(x)+' '+prec(y)+') scale('+prec(dir*s)+' '+s+')"><use href="#sw03-'+family+'-'+k+'"/></g>'
 function seated(id,k,angle=0){
   const family='S'+id, flip=id===6?-1:1
   const [mx,my,seat,z]=marks[family][k]
   const hy=(my-seat)*z-5,hx=52+Math.tan(angle)*hy
   const sx=hx-mx*z*flip,sy=-seat*z-5
   const art=put(family,k,sx,sy,z,flip)
   const rope=(a,b)=>{
    const d='M'+prec(52+a*Math.tan(angle))+' '+a+'L'+prec(52+b*Math.tan(angle))+' '+b
    return '<path d="'+d+'" fill="none" stroke="#241c33" stroke-width="6"/><path d="'+d+'" fill="none" stroke="#a57145" stroke-width="3.6"/><path d="'+d+'" transform="translate(-.8)" fill="none" stroke="#f9da86" stroke-width="1.4"/>'
   }
   const hand='<path transform="translate('+prec(hx)+' '+prec(hy)+') scale('+flip+' 1)" d="M-6 -2.4q2 1 4 .7M-6 .7q1.5 .8 4 .6" stroke="#b37362" stroke-width=".95" stroke-linecap="round" fill="none"/>'
   const peg='<rect x="46.7" y="-6.4" width="10.6" height="11.4" rx="2.2" fill="#ded69b" stroke="#241c33" stroke-width="1.7"/><circle cx="52" cy="-.5" r="2.45" fill="#684133" stroke="#241c33" stroke-width="1.3"/>'
   const line=rope(prec(hy+5.1),-.55)+peg+rope(-94,prec(hy-5.1))
   return {art:art+line+hand,hy,hx}
 }
 function street(id,k){
   k=Math.min(11,Math.max(0,k|0))
   const {art}=seated(id,k)
   const seat='<path d="M-59 -8H60L65 0L60 9Q0 14 -61 9L-65 0Z" fill="#428a8a" stroke="#211b33" stroke-width="3"/>'
   const ropes='<path d="M-52 -168V0M52 -168V0" stroke="#473543" fill="none" stroke-width="6"/><path d="M-52 -168V0M52 -168V0" stroke="#f1cd8c" stroke-width="2.6" fill="none"/>'
   return '<g data-cel="st'+id+'-'+k+'" data-outfit="p'+id+'" transform="translate(0 -36) scale('+(id===6?-1:1)+' 1)">'+ropes+seat+art+'</g>'
 }
 function drop(id,t,u,air){
   let family='L'+id,k=0,sole=0
   if(t<0){
     if(id===6)k=t<-29?0:1
     else if(t<-100)k=1
     else{family='G7';k=pick(t,[[-100,1],[-82,2],[-62,3],[-44,4],[-23,5]])}
   }else if(u<1){
     k=pick(u,[[0,2],[.13,3],[.29,4],[.41,5],[.59,6],[.78,7],[.925,8]])
     sole=0
   }else k=pick(t-air,[[0,8],[30,9],[72,10],[105,11]])
   const [x,y,z]=marks[family][k]
   return {svg:put(family,k,-x*z,-y*z,z),family,k,sole}
 }
 return {marks,glance,slot,seated,drop,street}
})()

