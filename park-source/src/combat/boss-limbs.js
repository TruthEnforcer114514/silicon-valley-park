const chainCels05=new Map()
function celChain05(style,f){
 const k=style+f
 if(chainCels05.has(k))return chainCels05.get(k)
 // Hand-adjusted centerlines. Offset the two boundaries at each tangent,
 // preserving the root normal and the curled end of each pose.
 const data=[0,0,...chainStyles05[style][f]]
 const impact=f===3||f===4,whack=impact&&style==='slam'
 const lengths=[11,12,impact?13:11,whack?21:impact?16:11,whack?24:impact?18:11,impact?14:8,0]
 const edge=sign=>{
  const pts=[]
  for(let i=0;i<=6;i++){
   const j=i*2,x=data[j],y=data[j+1]
   let dx=data[Math.min(j+2,12)]-data[Math.max(j-2,0)],dy=data[Math.min(j+3,13)]-data[Math.max(j-1,1)]
   if(i===0){dx=-1;dy=0}
   const r=lengths[i]*sign/Math.max(.1,Math.hypot(dx,dy))
   pts.push(+(x-r*dy).toFixed(2),+(y+r*dx).toFixed(2))
  }
  return pts.join(' ')
 }
 const pair=[edge(1),edge(-1)]
 const [left,height]=whipArtist08.contact05(pair)
 let art=whipArtist08.paint05(pair,impact?.94:.28)
 if(f===2||f===5){
  const d=({
    low:'M-58 27Q-169 39 -254 7Q-190 28 -58 27M-252 -7Q-192 -38 -71 3Q-188 -51 -252 -7',
    rise:'M-144 16Q-234 -15 -180 -150Q-247 -30 -144 16M-139 30Q-209 11 -223 -63Q-220 21 -139 30',
    dart:'M-70 -46L-254 -138L-175 -87ZM-224 -78L-122 -29L-202 -72Z',
    hook:'M-172 -143C-287 -130 -278 9 -164 -14C-298 28 -290 -145 -172 -143M-248 -123Q-304 -34 -209 1Q-307 -23 -248 -123',
    feint:'M-61 -34Q-131 -207 -198 -70Q-141 -220 -61 -34',
    jab:'M-96 -12L-287 -60L-187 -40ZM-91 -66L-242 -79L-177 -68Z',
    slam:'M-130 -164Q-226 -218 -274 -14Q-249 -219 -130 -164M-188 -195Q-268 -175 -286 -65Q-278 -182 -188 -195'
  })[style]
  art+=g(f===5?'translate(1 2) scale(.81 .83)':'translate(0 0)',fill13(d,'#160f26')+g('translate(1 5)',fill13(d,'#ff9741')))
 }
 const res={art,left,height,data,outline30:whipArtist08.outline30(pair)}
 chainCels05.set(k,res)
 return res
}
function readArm05(id,t){
 const beats=sets05[id]
 let s=0
 for(let i=0;i<beats.length;i++){
  const style=beats[i]
  for(let f=0;f<8;f++){
   s+=ticks05[style][f]
   if(t<s)return {id,i,f,style,...celChain05(style,f)}
  }
 }
}
function beginArms05(q){
 if(q.id05!==36||q.kind!=='punch'||duel?.q!==q)return
 const chase=synced05(q)&&duel.chase30
  const slot=chase?1+chase.seq++%3:(duel.armTurn05||0)%4
  q.lastSwish30=-1;q.link30=0
  if(chase&&clock-chase.lastWhip<132)q.t=Math.max(0,action05(q,q.kind).wind-118)
 if(!chase)duel.armTurn05=slot+1
 q.chain05=slot;q.touched05=-1;q.hurt05=false
 if(slot)gate+=sets05[slot].reduce((v,n)=>v+ticks05[n].reduce((a,b)=>a+b),0)-360
}
function running05(q){
 return q.id05===36&&q.state==='live'&&q.kind==='punch'&&q.chain05>0&&q===duel?.q
}
function wrist30(q,usual){
  if(q.id05!==36||q!==duel?.q||duel.i!==15||duel.open||q.connected09||muted09(q)||apricotMirror09(q))return usual
  return 960
 }
function tickChain05(q){
 const v=readArm05(q.chain05,q.t)
 if(!v||muted09(q)||apricotMirror09(q)){
   if(v)q.connected09=false
   if(!v&&duel?.chase30&&synced05(q))duel.chase30.lastWhip=clock
   q.chain05=0;stop12(q,'recover',wrist30(q,action05(q,q.kind).end));q.delay=270;gate=0;return
 }
 if(synced05(q)){
   if(v.i>0&&v.f===0&&q.link30!==v.i){
    q.link30=v.i
    if(Math.abs(y-q.z)>38||Math.abs(x-q.x)>224){
     q.chain05=0;gate=0;q.delay=0;state12(q,'ready');return
    }
    q.look=side12(q)
   }
   if(v.f>=1&&v.f<=3&&q.lastSwish30!==v.i){
    q.lastSwish30=v.i
    const high=v.style==='jab'||v.style==='rise'
    playSfx23('air',q.x/1080,.72,high?1.47:v.style==='slam'?.9:1.2)
   }
 }
 if(q.touched05===v.i||v.f!==3||apricotBusy05(q))return
 q.touched05=v.i;q.connected09=false
 const sc=scale15*1.178,gap=(x-q.x)*q.look,near=gap/sc-30
 const wide=v.style==='low'?36:v.style==='jab'?25:33
 if(gap<0||near>-v.left||Math.abs(y-q.z)>wide||perfect19(q)||stiff||act69?.kind==='家传'||spin73(act69?.kind))return
 if(!q.hurt05){
   if(!hurtWhale12(q.look,styles12.punch[0]))return
   q.hurt05=true
 }else{
   // 上一击的保护时间原样保留。后段有推力、硬停和击中回声，可在硬停后自主闪身。
   x=clamp(x+q.look*(v.style==='slam'?26:11),32,1048);stiff=65
   sound(1);tone12(v.style==='slam'?110:260,77,.11)
 }
 q.connected09=true
 const [ax,ay]=pointForHit05(v,Math.min(-v.left,Math.max(0,near+(v.style==='rise'?48:v.style==='hook'?18:3))))
 freeze=Math.max(freeze,v.style==='slam'?72:v.style==='rise'?55:43)
 fx.push({cx:q.x-q.look*ax*sc,cy:q.z+(ay-45)*sc,dir:q.look,i:v.f===3?2:1,start:clock,world,grip:false,ghost:false,cosmetic:true,slow:false,target:0,num:v.i,whip05:true})
}
function pointForHit05(v,x){
 let pt=[v.left,v.height],err=Infinity
 for(let j=0;j<2;j++)for(let k=0;k<=28;k++){
  const n=k/28,h=1-n,d=j*6
  const at=i=>v.data[d+i]*h*h*h+3*h*h*n*v.data[d+2+i]+3*h*n*n*v.data[d+4+i]+n*n*n*v.data[d+6+i]
  const a=at(0),b=at(1),t=Math.abs(a+x)+(b<-136?5:0)
  if(t<err){err=t;pt=[a,b]}
 }
 return pt
}
function armBody05(q,v){
 const {id,i,style,f}=v
 const art=apricotDraw05({...q,armStep05:v,ink36:f},'live',f,0)
 return '<g data-chain05="'+id+'" data-beat05="'+(i+1)+'" data-f05="'+f+'" data-arm05="'+style+'">'+art+'</g>'
}



 // 单位是线稿 627 画布像素。围绕鞋底或脚心定位，格间不做路径补间。
 const P05={
 C0:[298,582,.381],C1:[285,582,.381],C2:[295,594,.378],
 C4:[316,574,.391],C5:[297,574,.384],C6:[309,585,.383],C7:[290,585,.384],
 C8:[219,409,.547],C9:[215,409,.547],C10:[197,410,.547],C11:[186,410,.547],
 C12:[200,410,.547],C13:[200,410,.547],C14:[201,410,.547],C15:[212,410,.547],
 D0:[285,594,.409],D1:[280,593,.409],D2:[267,589,.410],D3:[286,589,.410],
 D4:[269,594,.409],D5:[250,594,.409],D6:[275,589,.410],D7:[271,589,.410]
 }
 function newCel05(k,suffix='',dy=0){
   const [u,v,s]=P05[k]
   return '<g data-drawing05="'+k+'" transform="translate(0 '+dy+') scale('+s+') translate('+(-u)+' '+(-v)+')"><use href="#dual05-'+k+'"/>'+suffix+'</g>'
 }
 const cc05={
  idle:[0,0,0,0,0,0,0,0],street:[0,0,0,0,0,0,0,0,0,0,0,0],
  wind:[0,8,9,9,9,4,4,4],live:[10,11,1,1,1,12,13,9],
  recover:[9,13,14,15,15,0,0,0],ring:[0,0,7,7,7,2,2,2,2,2,7,0],
  speed:[4,10,11,1,12,13,15,0],guard:[0,9,10,1,1,12,13,15],
  break:[0,5,5,14,14,15,8,0],hitA:[14,5,5],hitB:[14,5,5],stagger:[5,5,14,14]
 }
 const step05={
  low:[4,10,11,1,1,12,13,9],rise:[9,10,11,1,1,12,13,9],
  dart:[4,10,11,1,1,12,13,10],hook:[10,11,4,4,4,10,9,9],
  feint:[4,10,11,1,12,13,9,8],jab:[0,9,11,1,12,13,14,14],slam:[14,7,2,6,6,14,13,9]
 }
 function accent05(f){
  const z=[.48,.66,.95,1,.94,.81,.7,.54][f]
  return g('translate(6 16) scale('+(-z)+' '+z+')',whipArtist08.paint05(['0 -8 -29 5 -57 8 -70 -9 -95 -43 -108 -35 -108 -26','0 7 -33 21 -72 20 -82 -3 -94 -31 -109 -22 -108 -26'],0,5))
 }
 function dragonMouth05(m,k){
  if(k===2||k===3)return ''
  const [x,y]=[[258,277],[250,279],[],[],[258,276],[242,277],[241,293],[213,293]][k]
  const a=['M-8 -2Q-1 3 8 -2Q3 7 -8 -2Z','M-6 -1Q-4 -10 4 -6Q11 -2 4 6Q-5 10 -6 -1Z','M-10 -5Q0 -8 10 -5Q7 9 -1 7Q-10 6 -10 -5Z','M-10 -3Q1 -4 10 -3Q4 8 -5 4Z'][m]
  return tr(x,y,'<ellipse rx="15" ry="11" fill="#ffdec0"/><g data-slot="mouth">'+edge13(a,m?'#f59391':'#ae5553',m?'#100e27':'#ae5553',m?3:1.4)+'</g>')
 }
 function newDragon05(svg,q,z,f,m,walking){
   if(z==='震禅'&&f<3)return newCel05(f===1?'D3':'D2')
   if(z!=='pace'&&z!=='sync')return svg
   const j=walking?[4,5,6,7][f]:0
   return newCel05('D'+j,dragonMouth05(m,j))
 }
 function fightHead05(h,m,chant,punch,f){
   const lip=chant?m:0
   return '<g data-head05="dragon" transform="translate('+h[0]+' '+(h[1]+40)+') rotate('+h[2]+') scale(.413) translate(-270 -300)" clip-path="url(#crown05)"><use href="#dual05-D0"/>'+dragonMouth05(lip,0)+'</g>'
 }
 // 新版垂手稿保留玩家调好的五官。嘴和水滴仍跟随被抓的逐格时钟。
 window.bookStage05=(role,z,f=0,variant=0)=>{
  const q={id:410,id05:role,look:-1,outfit:role===36?'apricot':'p21',age:0,x:0,y:366,z:366,t:0,hp:60,ink36:f,state:z,walk:z==='pace',mouth05:variant}
  if(role===21)return draw05(q,cast05.get(21),z,f,0)
  if(z==='chain'){
    let style=sets05[variant][f>>3]
    const n=f%8
    return armBody05(q,{id:variant,i:f>>3,f:n,style,...celChain05(style,n)})
  }
  if(z==='empty')return stumble09.emptyBody('held',f,variant)
  if(z==='carry')delete q.ink36
  return apricotDraw05(q,z,f,0)
 }


