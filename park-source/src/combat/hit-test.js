function impact(){
 if(beat.autoPick&&!free12().some(q=>available(beat.m>>1,q)))beat.m=choose()*2+beat.m%2
 const m=beat.m,i=m>>1
 let q=punchable19().filter(q=>available(i,q)).sort(prefer19)[0]
 if(!q){streak19=null;connect14=null;if(!reflect12())combo=0;return}
 if(inAir19(q)){connect14=null;juggle19(q,'拳',m,0,facing);beat.landedOn=q.id;return}
 const buffered=beat.grabRequest
 if(register12(q,(remaining?[8,9,10]:[9,11,15])[i],'拳',m,0,facing)===false){
    connect14=null
    if(buffered&&floorBox14())liftBox14(floorBox14())
    return
 }
 beat.landedOn=q.id;connect14=q.hp>0?{q,when:clock}:null
 if(buffered&&jabTarget14()){catch14(q);return}
 if(remaining&&q.hp>0&&!q.box)follow={q,i,m,dir:facing,bounds:box(i),depth:y,at:clock+105,svg:pose51(m)}
}
function ghostStrike(){
 const f=follow;follow=null
 if(!f||!live12(f.q)||f.q.state==='down')return
 const [l,t,w,h]=f.bounds,[a,b,c,d]=hurt(f.q)
 if(l>a+c||a>l+w||b>t+h||t>b+d||Math.abs(f.q.z-f.depth)>39)return
 register12(f.q,4,'追击',f.m,0,f.dir);if(duel?.cage)return
 $('double').replaceChildren();$('backdouble').replaceChildren()
 const n=imprint(f.svg,'double');n.style.color='#48ffdb';echo={n,start:clock}
}
const heldStop20=i=>remaining?6:[10.5,16.5,22.5][i]
function hitGrab12(a){
 const q=carried
 if(!q)return
 // 持握到零血仍有拳音、停顿和两格表情。资源和击倒数只在有血时结算。
 if(q.hp<=0){
   impact04(x+facing*125,y-147,a.idx,facing,true,false,true);freeze=Math.max(freeze,heldStop20(a.idx)*gain(0))
   playSfx23(['jab','hook','heavy'][a.idx],(x+facing*125)/1080,.78,1)
   return
 }
 register12(q,emptyApricot09(q)?1:[8,11,14][a.idx],'抓取',[1,3,5][a.idx],0,facing)
}
function strike69(a,reach,height,damage,up,both=false,kind=a.kind){
 a.box=[both?x-reach:facing<0?x-reach:x,y-height,both?reach*2:reach,height+15]
 for(const q of punchable19()){
   const delta=q.x-x
   if(reach<1000&&(Math.abs(y-q.z)>(q.first26&&clock<236?79:spin73(kind)?depth73:45)||(!both&&delta*facing<0)||Math.abs(delta)>reach+60||q.lift>height))continue
   const m=kind==='挑升'?4:kind==='下拍'?1:delta>=0?3:2,dir=Math.sign(delta)||facing
   if(inAir19(q)){if(kind!=='震禅')juggle19(q,kind,m,up,dir);continue}
   register12(q,damage,kind,m,up,dir);if(duel?.cage)return

 }
 if(kind==='震禅')shots=[]
}
function throwBox12(){
 shots.push({box:true,home:true,x:x+facing*96,z:y,dir:facing,t:0,speed:.86,y:y-91,hit:new Set()})
 boxOwner=null;lock69=keys.has('j');sound(-1)
}
function reflect12(){
 let did=false
 for(const s of shots){
   let d=(s.x-x)*facing
   if(s.home||s.dir===facing||d<12||d>248||Math.abs(s.z-y)>39)continue
   did=true;gain19(8,'弹回');s.home=true;s.dir=facing;s.speed=.87;s.t=0;session.ret++
   notify12('原路退回　·　这张卡还给你',980);tone12(680,1500,.095);freeze=Math.max(freeze,28)
 }
 return did
}

const lifeMax21=8
const life30=(function whaleLife30(max){
 let hp=max,wait=Infinity
 return {
  get hp(){return hp},
  get wait(){return Number.isFinite(wait)?wait:null},
  reset(){hp=max;wait=Infinity},
  hit(){
   hp=Math.max(0,hp-1)
   wait=hp?5000:Infinity
  },
  step(dt){
   if(hp===0||hp===max||!(dt>0))return false
   wait-=dt
   if(wait>1e-6)return false
   hp++
   wait=hp<max?wait+4000:Infinity
   return true
  }
 }
})(lifeMax21)
function mend21(dt,hits){
 if(session.phase!=='fight'||hits!==session.loss||life30.hp>=lifeMax21)return
 if(duel?.cage||duel?.hope09||!team.some(q=>q.hp>0))return
 life30.step(dt)
 
}
function hurtWhale12(dir,tag){
 if(evading()){perfect19();return false}
 if(stiff||shieldTime||act69?.kind==='家传'||session.phase!=='fight')return false
 reserve23=null;connect14=null;session.loss++;session.hits++;shieldTime=940;
 life30.hit();stiff=153
 if(held69)release12()
 beat=act69=pending69=slip=requestStep=null;queued=running=false;cel69='';combo=chain=0;ox=oy=dx=dy=0;follow=null;clearSprint()
 x=clamp(x+dir*28,32,1048)
 freeze=Math.max(freeze,45);playSfx23('pain',x/1080)
 notify12(tag+'　·　被打断一次',700)
 if(!life30.hp&&!practice12()){session.impact30=dir;end12('lost')}
 return true
}
function tickShot12(dt){
 for(let s of shots){
   s.x+=s.speed*s.dir*dt;s.t+=dt
   if(s.box)s.y=s.z-88-47*Math.sin(Math.PI*s.t/590)
   if(s.home){
     for(let q of free12()){
       if(q.state==='down'||s.gone||s.hit.has(q.id)||Math.abs(s.z-q.z)>42||Math.abs(s.x-q.x)>(s.box?91:64)||q.lift>159)continue
       s.hit.add(q.id);register12(q,s.box?35:24,s.box?'投掷':'甩回',3,485,s.dir)
       if(!s.box)s.gone=true
     }
   }else{
     if(beat?.t>=cycle*.31&&beat?.t<cycle*.64)reflect12()
     if(!s.home&&Math.abs(s.z-y)<32&&Math.abs(s.x-x)<=39){
       hurtWhale12(s.dir,'算力卡')
       s.gone=true
     }
   }
 }
 shots=shots.filter(s=>!s.gone&&s.x>-38&&s.x<1118&&s.t<(s.box?590:2980))
}

// 每格只定原画的支点和等比倍率。地面踢和空翻用同一着地线，拎起后单独按后领定位。
const pins02=[[391,0.525],[337,0.524],[363,0.523],[358,0.512],[376,0.523],[359,0.52],[378,0.521],[354,0.526],
[389,0.524],[362,0.537],[358,0.516],[376,0.516],[376,0.533],[352,0.539],[361,0.536],[366,0.526],
[395,0.531],[360,0.513],[366,0.487],[354,0.523],[360,0.522],[350,0.515],[366,0.487],[357,0.476],
[387,0.458],[409,0.455],[416,0.455],[366,0.44],[366,0.468],[373,0.482],[392,0.5],[358,0.508],
[365,0.516],[390,0.509],[405,0.505],[403,0.51],[416,0.515],[440,0.508],[418,0.517],[419,0.516],
[385,0.502],[308,0.473],[370,0.51],[362,0.523],[362,0.515],[355,0.517],[359,0.477],[347,0.518],
[347,0.52],[352,0.501],[361,0.5],[353,0.481],[386,0.563],[345,0.558],[405,0.563],[350,0.561],
[404,0.48],[383,0.459],[374,0.447],[374,0.444],[381,0.46],[354,0.46],[345,0.461],[340,0.466],
[400,0.511],[342,0.518],[338,0.521],[372,0.512],[469,0.508],[398,0.516],[379,0.513],[359,0.515],
[404,0.559],[342,0.555],[414,0.556],[353,0.555],[446,0.557],[334,0.571],[409,0.563],[331,0.544],
[585,0.218]]
