 const rounds06=()=>bands23.length+(done.has(13)||tinPact23()?1:0)
 const pack=(title,...ids)=>({title,ids})
 const groups=[
  pack('落客弯',4),pack('沙堡验收',8,6,7),pack('跑错赛道',5),
  pack('早餐杯',9,10,12),pack('合照队',32,33,34),pack('双子猫',35),
  pack('空盘队',13,14,15,16),pack('候车厅',17,18,19,20),pack('取餐台',24,25),
  pack('河堤 · 前排',26,27,28),pack('河堤 · 后排',29,30,31),
  pack('封盘',2,3),pack('小巷口',22,23),pack('绝对防御龙',21),
  pack('检票口',38,37),pack('P3',36)]
 const callSheet=new Map(window.parkCast05.map(p=>[p.id,p]))
 const people=station.flatMap(s=>s.roles.map(r=>{
  const a=callSheet.get(r.id)
  if(!a||a.x!==r.x||a.band!==groups.findIndex(g=>g.ids.includes(r.id)))throw Error('站位与台本不同 '+r.id)
  return {...r,...a,area:a.zone,zone:s.i,y:Math.round(R.at(r.x,.17+r.u*.69))}
 }))
 groups[4].ids=[];groups[5].ids=[35,32,33,34]
 for(const p of people)if(p.id>=32&&p.id<=35){
  p.band=5
  ;[p.x,p.y]=streetMarks02[p.id]
 }
 groups[10].ids=groups[9].ids.concat(groups[10].ids)
 groups[9].ids=[]
 groups[10].title='河堤'
 for(const p of people)if(p.band===9)p.band=10
 groups[1].ids.push(...groups[2].ids)
 groups[2].ids=[]
 for(const p of people)if(p.band===2)p.band=1
 for(const g of groups)g.crew=g.ids.map(id=>people.find(p=>p.id===id))
 // [幕序, 组编号]。桶上四人只在玩家踢罐后加入清场条件。
 const bands23=[[1,1],[2,3],[3,5],[4,6],[5,7],[6,8],[7,10],[8,11],[10,14],[11,15]]
 const quota23=Object.fromEntries(bands23.map(([,i])=>[i,groups[i].ids.filter(n=>!onBins06(n))]))
 quota23[13]=[21,3,22,23]
 const waves23=new Map()
 const ally23=i=>({id:0,band:i,role:'punch',outfit:'sailor',x:actorX,y:actorY})
 const tinPact23=()=>active?.i===13
 const exit26=a=>a===11?28260:edges21[a+1]-96
 function barrier23(a){
   if(a===9&&tinPact23()&&!done.has(13))return [9,13,exit26(a)]
   const pending=bands23.find(([stage,i])=>stage===a&&!done.has(i))
   return pending?[...pending,exit26(a)]:null
 }
 function gate23(at){
   const lock=barrier23(act21(at))
   return lock?Math.max(at,lock[2]):Infinity
 }
 function edgeHint26(){
   if(held||jab16||move25||step23||mode!=='walk'||!keys.has('KeyD')&&!keys.has('ArrowRight'))return 0
   const stage=act21(actorX),lock=barrier23(stage)
   if(!lock||actorX<lock[2]-.05)return 0
   if(lock[1]===13)return 4
   let n=0
   for(const [a,i] of bands23)if(a===stage&&!done.has(i)){
     n+=quota23[i].filter(id=>!down16.has(id)).length
     n+=waves23.get(i)?.line.length||0
   }
   return n
 }

function sight14(){
  if(active||done.has(14)||waves23.has(14)||act21(actorX)!==10||mode!=='walk'||!started||jumping02||held||freeAuto||freeCup>=0)return
  const p=groups[14].crew.find(q=>q.id===38)
  if(p&&streetFoe06(p))join23(p)
}
 function join23(p,attack=''){
   const stride23=input16.run,move=[...keys].filter(c=>['KeyA','KeyD','KeyW','KeyS','ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(c))
   engage(p)
   if(!active)return false
   for(const code of move){active.movement.add(code);arena.down(gameKey({code}))}
   if(stride23&&move.length&&!attack)arena.runIn23(gameKey({code:move[0]}))
   if(attack)arena.down(attack)
   return true
 }

 const stops=[
 [520,'落客弯','路边'],[TEA,'霸王茶机','钱雯'],[2655,'沙坑和秋千','公园'],[4190,'球槽','两条跑道'],
 [5370,'早餐杯','球门'],[8540,'赛后合照','相馆'],[9620,'横街','照相亭'],[10800,'领蛋窗','街角'],
 [13160,'旧车站','候车厅'],[15380,'取餐台','车站后门'],[16680,'过溪','双桥'],
 [17670,'河堤','前排'],[18565,'河堤','后排'],[20830,'棋桌','决赛'],
 [23840,'后巷','运动馆后门'],[25715,'双人票','检票口'],[27692,'P3','桥下'],[28820,'出口','停车场']]
 const oldZones=[
  ...(typeof teaSpots21==='undefined'?[{key:TEA,x:TEA,y:TEAY,r:93,depth:34}]:teaSpots21),
  ...[2847,3023].map(x=>({key:2935,x,y:421,r:88,depth:39,label:'推秋千',cue:'swing'})),
  {key:3372,x:3506,y:416,r:96,depth:37,label:'弹簧马'},
  ...[450,589].map(y=>({key:4190,x:4190,y,r:124,depth:37,label:'碰球槽'})),
  {key:8650,x:8665,y:475,r:106,depth:36,label:'按快门',cue:'photo',kick:5},
  {key:9640,x:9465,y:475,r:95,depth:36,label:'照相亭',kick:10},
  {key:10860,x:10690,y:462,r:101,depth:42,label:'敲空盘',cue:'egg',kick:6},
  {key:22770,x:22661,y:423,r:103,depth:37,label:'投篮',cue:'ball'}
 ]
 const done=new Set(),seen=new Set(),stamps=new Set(),timed=new Map()
 let power19=60,tea19=false

 // 短音效复用格斗引擎的合成器。事件只由动作格点触发，暂停时不走独立定时器。
 const notes={
  '踢路锥':[[0,178,63,.086],[3,620,253,.046],[9,118,58,.084],[13,153,79,.04]],
  '踢回越界球':[[0,280,73,.18],[13,585,88,.085],[24,1322,850,.1]],
  '踩投递机':[[1,415,640,.07],[4,854,955,.13],[21,936,298,.17]],
  '碰掉吸管':[[0,823,720,.054],[6,624,700,.054],[15,166,616,.18]],
  '推送货车':[[0,175,53,.12],[5,295,108,.13],[11,348,185,.12],[18,215,339,.12]],
  '吹终场哨':[[0,1292,1596,.17],[6,1498,1744,.23]],
  '取双人票':[[2,559,334,.12],[9,559,334,.12],[17,1233,886,.2]],
  '补给茶':[[6,445,790,.063],[21,176,353,.093],[29,205,325,.095],[39,158,301,.095],[61,324,184,.085]],
  '抢奶茶':[[5,478,1244,.115],[21,176,353,.093],[29,205,325,.095],[39,158,301,.095],[58,315,157,.13],[65,268,944,.18],[75,713,128,.11],[82,1212,1187,.16]],
  '按快门':[[0,488,748,.075],[7,681,852,.06]],
  '敲空盘':[[0,962,965,.18],[3,1324,1320,.24],[25,569,166,.12]],
  '推秋千':[[0,559,735,.18],[13,677,371,.22]],
  '弹簧马':[[0,185,830,.17],[6,723,199,.24]],
  '踢罐头':[[4,321,106,.09],[16,1053,432,.13],[17,610,512,.08],[24,745,383,.07],[30,418,337,.045]],
  '投篮':[[0,268,104,.12],[27,493,228,.08],[29,418,212,.16],[32,430,250,.06],[36,225,80,.07],[40,220,80,.06],[42,419,288,.06],[47,215,93,.06]],
  '碰球槽':[[0,125,414,.09],[4,613,244,.12]],
  '照相亭':[[0,560,740,.068],[8,669,700,.06]]
 }
 // 事件沿用原来编定的分拍。每拍替换为对应道具声，空位保留电子音。
 const drink23=[['straw'],['gulp',1,.99],['gulp',.85,.94],['gulp',.89,.89],['pop',.67,.93]]
