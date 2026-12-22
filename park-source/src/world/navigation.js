function loopTurn(now,sub05=false){

const frame=Math.floor(now*24+1e-7),beat=frame/24,t=sub05?now:beat
if(!sub05||frame<exitFrame)show(t,sub05)
if(beat<3.55)return
const pull=ease((now-exitFrame/24)/1.12),z=1+.31*(1-pull)
set('view','translate(640 360) scale('+z+') translate('+(-640+213*(z-1))+' -360)')
for(let [id,f] of [['far',.14],['mid',.81],['near',1],['world',1]])move(id,-135*pull*f)
if(beat<3.65)return
if(frame>=exitFrame){if(!sub05)on('car',false);return}
let ax=452+1100*(t-3.65)**2,rear=ax-253,front=ax+141,back=edge(rear,537),a=Math.atan2(edge(front,537)-back,394)
set('car','translate('+rear+' '+back+') rotate('+(a*180/Math.PI)+') scale(.55) translate(-665 -714)')
if(!sub05)on('car',true)
}


function makeRoute(data){
const {nodes,gates,forks,bosses,accents,W,V,J,SCREEN,HOME,END,HAND,cast}=data
const cap=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),smooth=x=>cap(x)**2*(3-2*cap(x))
const idAt=x=>Math.max(0,nodes.findLastIndex(n=>n[0]<=x))
const stations=nodes.map(([start,focus,region,title,wait,surface,space,pre,idle,act,next,far,slots],i)=>{
 let roles=slots.map(([id,x,u])=>{
 let raw=cast.find(c=>c[0]===id)
 return {id,x,u,name:window.parkCast05.find(person=>person.id===id).name,cue:'',old:raw[1]}})
 let first=roles[0].x,last=roles.at(-1).x
 let end=nodes[i+1]?.[0]??W
 return {i,start,end,focus,region,title,wait,surface,space,pre,idle,act,next,far,roles,first,last,boss:bosses.includes(i),color:accents[i],inAt:Math.max(HAND,(first-882-HOME)/V+HAND),stop:[HOME,2720,5350,7960,10790,13200,15370,18095,20635,23400,25740,27800][i]}
})
const gaps=gates.map(([x,title,hinge,outgoing,incoming,blend],i)=>{
 const a=stations[i],b=stations[i+1],left=a.last+240,right=b.first-240
 return {i,x,title,hinge,outgoing,incoming,blend,left,right,length:right-left,old:b.roles[0].old-a.roles.at(-1).old-480}
})
// 保留 v14 的速度作为排练尺。这里的深度是鞋底可到达的范围，障碍轮廓已留脚底余量。
const keys=[[0,431,683],[850,431,683],[1150,424,675],[1660,362,562],[1960,391,614],[2410,384,683],[3420,385,688],[4190,347,698],[4650,378,669],[5080,388,682],[6070,381,688],[6810,431,637],[7320,421,650],[7700,398,687],[9230,398,687],[9740,419,656],[10200,408,659],[10610,398,688],[11550,398,685],[12220,388,608],[12800,386,672],[13970,378,681],[14600,430,647],[15070,400,660],[15890,407,684],[16680,351,704],[17300,396,677],[19080,394,689],[19840,395,599],[20430,401,673],[21190,409,678],[22040,359,703],[22800,391,683],[23400,375,689],[24600,375,689],[25110,414,621],[25700,443,663],[26090,421,683],[26970,454,692],[27440,373,698],[W,373,698]]
function paintEdges(x){
 const i=cap(keys.findLastIndex(k=>k[0]<=x),0,keys.length-2),a=keys[i],b=keys[i+1],u=smooth((x-a[0])/(b[0]-a[0]))
 return [a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u]
}
// 道路绘制轮廓与脚底范围分开。路缘、道具底座、屏幕下沿都留出跑姿脚尖余量。
const safeRear=[[0,1120,449,180],[1240,1390,452,163],[1970,2325,437,154],[2390,2750,401,90],[4050,4630,361,130],[4630,6340,392,145],[6240,7120,413,168],[7340,7840,411,164],[7950,11260,447,218],[11320,14390,403,170],[14500,16090,409,161],[17340,19370,404,171],[19662,20055,413,132],[21168,21622,412,172],[21632,22439,374,155],[22510,24765,392,180],[24955,26780,435,213],[27340,29440,397,265]]
function edges(x){
 const [a,b]=paintEdges(x)
 let rear=a
 for(const [l,r,h,w] of safeRear)if(x>l-w&&x<r+w)rear=Math.max(rear,a+(h-a)*smooth(Math.min(x-l+w,r+w-x)/w))
 return [rear,Math.min(b,674,674-83*smooth(Math.min(x-19410,20212-x)/260))]
}
const at=(x,p)=>{let [a,b]=edges(x);return a+(b-a)*p}
function lanes(x){
 const [a,b]=edges(x)
 for(let [c,w,t] of forks){
 let v=Math.abs(x-c)/w
 if(v>=1)continue
 const f=c===4190?0:c===16680?1:2
 const half=[48,67,59][f],ramp=[.33,.145,.24][f]
 const h=half*cap((1-v)/ramp),m=[520,527,529][f]
 return [[a,m-h],[m+h,b]]
 }
 return [[a,b]]
}
function fit(x,y,yIntent=0){
 const sides=lanes(x)
 if(sides.length===1)return cap(y,...sides[0])
 let [u,v]=sides
 let side=y<=u[1]?0:y>=v[0]?1:yIntent<0?0:yIntent>0?1:y<(u[1]+v[0])*.5?0:1
 return cap(y,...sides[side])
}
function step(p,dx,dy,dt){
 const N=Math.max(1,Math.ceil(dt*V/2))
 for(let j=0;j<N;j++){
 const old=lanes(p.x),x=cap(p.x+dx*V*dt/N,106,END),sides=lanes(x),y=p.y+dy*J*dt/N
 // 分路尖端不抢方向。横纵一起按时沿端头挪到所选的一侧，松开纵向键时按实际位置走。
 if(old.length===1&&sides.length===2&&dy!==0){
 const target=(sides[0][1]+sides[1][0])*.5
 if((y-target)*Math.sign(dy)<7){p.y=fit(p.x,y,dy);continue}
 }
 if(old.length===2&&sides.length===2)p.y=cap(y,...sides[p.y<=old[0][1]+.0001?0:1])
 else p.y=fit(x,y,dy)
 p.x=x
 }
}
const tourY=(x,way=0)=>{
 let p=.59
 for(let [j,f] of forks.entries()){
 const g=smooth((f[1]+565-Math.abs(x-f[0]))/555)
 p+=g*((way===0?j%2===0:way<0)?.195-.59:.805-.59)
 }
 // 近侧木板给腾空时的鞋留纵深。自由走位和判定沿用原分路。
 const offset=way===0?20*smooth((860-Math.abs(x-16680))/415):0
 return fit(x,at(x,p)+offset)
}
const length=(END-HOME)/V
// 同一弧长的鸟瞰和横版展开。转向沿旧站外墙发生，不切关，不要求反按方向。
const R=205,arcStart=11100,arcEnd=arcStart+Math.PI*R*10
function pos(x,l=0){
 if(x<arcStart)return [145+.1*x,175+l]
 if(x>arcEnd)return [1255-(x-arcEnd)/10,585-l]
 const a=(x-arcStart)/2050
 return [1255+Math.sin(a)*(R-l),380-Math.cos(a)*(R-l)]
}
return {cap,smooth,idAt,stations,gaps,keys,paintEdges,edges,at,lanes,fit,step,tourY,length,pos}
}
if(typeof module!=='undefined')module.exports=makeRoute

