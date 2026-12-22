// 24 稿。所有小戏按镜头帧或世界位置取样，反向拖动不会吃掉事件。
const theatre24=[]
const onShop24=(x,id,body,fn,range=1080)=>animate(x,id,body,fn,theatre24,range)
const burst24=n(6,i=>u(i*60,p('M-3 -18L0 -39L3 -18Z','#fff196',D,1.1)))
const ticket001=q('M-48 -23H48V9L34 25H-48Z',light)+p('M34 25V9H48Z','#d48345')+tx(-4,11,'001',34,night,'Consolas')
// 早餐杯。包子碰门柱，馅溅上网，包子瘪着落回去。
const serveClock24=k=>{if(held03&&k>=rally03+13)held03=null;return goalTick03(k)}
const paste24=q('M-19 2Q-55 -19 -29 -16Q-9 -13 -18 -38Q-7 -46 3 -14Q31 -48 22 -18Q6 -4 35 1Q43 13 15 15Q3 17 6 32Q3 57 -7 30Q-7 14 -21 19Q-45 20 -19 2Z','#9f3740',2.6,'#702735')+L('M-11 -5Q-7 -11 -1 -6','#f39059',5)+o(30,-25,5,6,'#ae3844')+o(-35,28,5,7,'#8a2c40')
animate(5190,'splat24',g(5250,190,.91,paste24),(t,k,id)=>{const f=serveClock24(k);on(id,f>=14&&f<64);set(id,'translate(0 '+lim(f-18,0,8)+')')})
animate(5300,'bao24',grp('baoWhole24',bun(0,0,.68))+grp('baoCrack24',scale(1.12,.74,bun(0,0,.63))+p('M-36 -5L-20 -14L-21 -1L-14 7L-34 7Z','#ac3341')+L('M-16 -7L-8 0M-16 0L-8 -7M8 -6L16 1M8 1L16 -6',D,3)),(t,k,id)=>{
 const f=serveClock24(k),[x,y]=goalPath03(f)
 const v=lim(f/13),w=lim((f-15)/16),j=lim((f-35)/17),b=lim((f-52)/8)
 const squash=f===13||f===14?.75:f===31||f===52?.78:1
 set(id,'translate('+rnd(x)+' '+rnd(y)+') rotate('+rnd(-173*v+186*w+340*j+7*b)+') scale('+(1/squash)+' '+squash+')')
 on('baoWhole24',f<13||f>=49);on('baoCrack24',f>=13&&f<49)
})
animate(5252,'bonk24',g(5268,183,1.15,burst24),(t,k,id)=>{let f=serveClock24(k);on(id,f>=13&&f<16)})
animate(5560,'pitchShade03',o(0,0,40,7,'#2940375c'),(t,k,id)=>{
 const f=serveClock24(k),[x,y]=goalPath03(f)
 anchor(id,x,429-85*lim((395-y)/135),0,.45+.55*lim((y-155)/240))
})
// 同一号码，按一次快门却计费四份。在进站取餐时露出同样的折角。
onShop24(9093,'photo24',g(9093,345,.87,
 shadow(3,53,95,7)+L('M44 9L79 42Q116 58 133 27V-3','#443447',4)+
 q('M-58 1L-71 55H-60L-43 11H47L59 55H68L58 1Z','#81564b',3,'#4e3743')+
 q('M-82 -32L52 -40L77 -20V24H-79Z','#34475a',3)+
 p('M52 -37L73 -21V21H51Z','#263448')+
   p('M-79 -30L49 -37L68 -24L54 -23L43 -28L-77 -23Z','#527481')+
   n(4,i=>L('M57 '+(i*6-11)+'l10 3','#496670',2))+
   q('M-79 1L8 -2L18 9L-84 14Z','#506978',2.5,'#273345')+
   L('M-78 9L-21 6M-14 6H-5','#91a7a0',2)+p('M-72 16H-55L-58 20H-70Z','#8d7260')+
 L('M-68 -14H15','#172637',10)+o(33,-12,4,4,'#80d6bf')+
 n(4,i=>grp('photoN24'+i,n(i+1,j=>g(-59+26*j,-19-j*2,1,u(-9+j*6,
 q('M-17 -35L15 -33L17 4H-17Z','#f0d9ab',2,'#4b3543')+
 p('M-14 -31H13V-10H-13Z',['#629990','#99576a','#977253','#435076'][j])+
 p('M-10 -20L-10 -27L-4 -24H4L9 -27L9 -17Q8 -12 -1 -13Q-9 -13 -10 -20Z',['#e9b881','#f2cf94','#e2ab71','#fff2c8'][j])+
   (j===1?L('M-6 -19L-3 -20','#382f44',1.5):o(-4,-20,1.5,2,'#382f44'))+(j===3?L('M2 -20L6 -19','#382f44',1.5):o(4,-20,1.5,2,'#382f44'))+p('M-12 0H-7L-9 2H-12Z','#a57051'))))))),(t,k,id)=>{
 let dt=k-765
 if(mode==='walk')dt=Math.floor(k-kicks[5]*.024-15)
 const v=dt<17?-1:lim(Math.floor((dt-17)/5),0,3)
 for(let j=0;j<4;j++){
  const key='photoN24'+j
  on(key,j===v)
  if(j===v)set(key,'translate(0 '+([3,-2,0][dt-17-5*j]||0)+')')
 }
})
// 狐尾从领蛋窗口后甩出。手从蓬松尾毛里先拿错钥匙，再掏出限领的蛋，蛋落回四只盘。
const egg24=q('M-13 1Q-12 -15 -3 -21Q8 -27 14 0Q17 17 0 17Q-15 17 -13 1Z','#ffd090',2.8,'#573047')+o(-2,-3,10,14,'#fff8d8')+o(-6,-7,3,5,'white')
const hand24=q('M119 -11L29 -16L5 -10L1 2L31 15L119 14Z','#282541',4)+q('M20 -17L34 -13L29 14L14 10L11 0Z',light,3)+q('M13 -9Q-4 -17 -11 -8L-16 4Q-20 15 -7 12L-1 8Q8 14 16 5Z','#ffc997',3.5)+L('M-8 2L-11 9M0 4L-2 8','#ad6850',2.2)
const foxTick24=k=>mode==='tour'?k+348-1221:((Math.floor(k-kicks[6]*.024+5+1e-6)%96)+96)%96
onShop24(10690,'bellFoot23',
  '<path d="M-32 7q-3-12 9-16L23-9Q33-8 34 8L29 12L-28 13Z" stroke="#181128" stroke-width="4" fill="#493347"/><path d="M-29 2L28 0L30 4L-29 7Z" fill="#a36440"/><path d="M-24 -6L24 -7L25 -4L-25 -1Z" fill="#efb760"/>',
  (t,k,id)=>set(id,'translate(10654 265)'))
 onShop24(10690,'bellCup23',
  '<path d="M-25 0Q-26-19-6-24L-6-29L-10-30Q-13-36 0-36Q12-37 11-31L6-29V-24Q22-22 26-1L27 3L-27 5Z" fill="#e58d32" stroke="#191228" stroke-width="4.4" stroke-linejoin="round"/><path d="M-19-4Q-15-23 5-20L1-15Q-9-14-11-5ZM-4-34H6L4-32H-5Z" fill="#ffe89c"/><path d="M11-18Q18-15 23-1L6-1Q18-4 11-18Z" fill="#a44929"/><path d="M-22 0L19-2L21 0L-23 3Z" fill="#ffbc53"/>',
  (t,k,id)=>{
    const u=Math.round(k-kicks[6]*.024),dy=[5,5,-5,-2,1,0][u]||0
    const r=[-1,3,-6,5,-3,2,-1,0][u]||0
    set(id,'translate(10654 '+(254+dy)+') rotate('+r+')')
  })
const foxOrigin=9310+1671
theatre24.push('<defs><clipPath id="foxWindow24"><path d="M10738 103H11076V251H10738Z"/></clipPath></defs>')
onShop24(11000,'fox24','<g clip-path="url(#foxWindow24)">'+grp('fullFox03',workers05.fox03())+grp('blink24',tx(0,0,'!',38,'#ffdf54','Arial',0,D,5))+'</g>',(t,k,id)=>{
 const f=foxTick24(k),lift=R.smooth((f-12)/4)*(1-R.smooth((f-24)/4))
 on(id,f>1&&f<65);if(by('ghostEggs24'))on('ghostEggs24',f<44)
 const slide=workers05.rummage03(f)
 anchor('fullFox03',foxOrigin+15+slide,181)
 const out=R.smooth((f-1)/9)*(1-R.smooth((f-54)/11)),dip=R.smooth((f-27)/4)*(1-R.smooth((f-32)/4))
 anchor('blink24',foxOrigin-50+14*lift+55*(1-out),185-22*lift+15*dip,-15);on('blink24',f>=15&&f<=23)
})
// 从侧帘后伸出的袖子和尾巴共用一个遮挡边界。
theatre24.push(g(11070,104,1,q('M-9 0H31L30 132L11 135L-5 128Q8 85 -3 54Z','#882a36',3.3)+p('M-5 4H4L13 99L4 128L1 124L5 76Z','#db6041')+p('M18 4H25L25 129L15 127L22 101Z','#4c2339')+q('M-13 -2H33V14L26 20L15 15L5 21L-11 14Z','#cf4635',3)+L('M-9 10H27','#ffbf73',3)))
for(let j=0;j<12;j++)onShop24(10940,'egg24_'+j,egg24,(t,k,id)=>{
 const f=foxTick24(k)-32-j*1.18,slot=j%4, v=lim(f/12)
 const x=foxOrigin+5, dest=9310+1476+slot*86+Math.floor(j/4)*19
 on(id,f>=0);anchor(id,x+(dest-x)*v,158+90*v-(248-24*slot)*v*(1-v)-5*Math.sin(Math.PI*lim((f-12)/3)),(slot%2?1:-1)*35*(1-v),.71)
})
theatre24.push(n(4,i=>g(10800+86*i,277,.57,
 q('M-74 -34L70 -36L69 -26L-73 -24Z','#da9b64',1.7,'#774135')+
 L('M-65 -31L-29 -32M-19 -32L-9 -32','#f7c584',1.7))))
const street24=grp('shopPlays24',theatre24.join(''))
// 入口上方的翻牌保留原路标完整轮廓。先写无广告，再翻出赞助。
const adPanel24=g(22054,76,.91,
  pipe('M-172 -87V-34M177 -87V-34','#5f5860',5)+
  q('M-221 -46L216 -50L220 38L-218 43Z','#263348',4)+
  q('M-210 -35L204 -39L208 29L-210 32Z','#1e4950',2,'#c59462')+
  tx(-2,7,'本 场 无 广 告',34,'#f4d59e','Microsoft YaHei',3)+
  grp('flap24',g(72,39,1,u(-4,q('M-111 -21H89L116 -4V24H-110Z','#ac472c',3,'#542f36')+
    g(-81,1,1,n(8,i=>u(i*45,p('M-3 -17H3L2 -4H-2Z','#ffcd85'))))+
    tx(12,11,'小克',31,'#fff2c8','Microsoft YaHei',4)))))
animate(22050,'ad24',adPanel24,(t,k,id)=>{
 const f=(actorX-21590)/18
 const sc=[.12,.55,1.1,1][lim(Math.floor(f),0,3)]
 on('flap24',f>=0);set('flap24','scale(1 '+sc+')')
})
