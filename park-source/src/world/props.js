// 近景人物手上的道具，在待机帧与手腕一起替换。坐标与 22 版头肩、脚底一致。
function parkProp(id,pose,pulse,t,timed,seen,left){
 if(id===2||id===37||id===38)return ""
 if(id>=26&&id<=31)return ""
 const ink='#0e0c23',cream='#fff7df',red='#ee5a53',blue='#333758',gold='#ffcd50'
 const path=(d,c,w=3)=>`<path d="${d}" stroke="${ink}" stroke-width="${w}" fill="${c}"/>`
 const box=(x,y,w,h,c,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${ink}" stroke-width="3"/>`
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${ink}" stroke-width="2.7" fill="${c}"/>`
 const at=(x,y,r,s)=>`<g transform="translate(${x} ${y}) rotate(${r})">${s}</g>`
 const text=(n,y,r,c=ink)=>`<text text-anchor="middle" x="0" y="${y}" font-family="Consolas,Microsoft YaHei" font-size="${r}" font-weight="bold" stroke="none" fill="${c}" transform="scale(${left===1?-1:1} 1)">${n}</text>`
 const hand=(x,y)=>dot(x,y,8.4,'#ffefe6')
 const rise=pose.endsWith('Up')?8:0
 const arms=(w,h,prop)=>at(-4,h-rise,0,prop+hand(-w,6)+hand(w,6))
 if(pose.startsWith('park'))return ''
 if(id===11)return '' // 边线 双子猫 由本人持牌。
 if([13,14,15,16].includes(id)){
  const flip=id===16&&pulse<28
  const eggs=id===15?`<path fill="none" stroke="#fff9e4" stroke-width="3.5" stroke-dasharray="4 5" d="M-33 -2Q-39 -14 -27 -27Q-17 -32 -15 -9L-15 -3ZM-8 -3Q-12 -20 0 -30Q12 -19 9 -3ZM16 -2Q14 -18 28 -26Q37 -22 36 -3Z"/>`:''
  return arms(34,-58,at(0,0,flip?-168:0,eggs+path('M-49 -5H49L34 9H-34Z','#a4b7d8')+box(-50,-7,100,7,cream)))
 }
 if([32,33,34].includes(id))return arms(30,-60,box(-34,-16,68,36,cream)+text('001',10,24)+path('M23 -16H34V-5Z',red,2))
 if(id===24)return arms(32,-61,box(-38,-23,76,46,gold)+box(-40,-27,80,11,cream)+(seen.has(3)&&t-(timed.get(3)??-1e4)>=55?text('已送达',6,16):box(-9,-17,16,30,'#d69253',1)))
 if(id===17)return at(-14,-61,-8,box(-23,-23,46,46,cream)+box(-17,-17,14,17,red,1)+path('M4 -13H16M4 -5H16M-15 7H17M-15 13H8','none',2))+hand(-36,-53)
 if([26,27,28,29,30,31].includes(id)){
  const z=(t+300-(id-26)*13)%100
  if(z<34)return arms(32,-57,box(-41,-28,82,48,'#de8d4d')+box(-43,-34,86,12,'#ffa954')+box(-9,-34,18,23,cream,1)+text('↑↑',11,16))
 }
 if(id===3&&seen.has(5)&&t-(timed.get(5)??-1e4)>=31)return arms(28,-63,path('M-21 -28Q-52 -29 -20 1M20 -28Q55 -28 20 1',gold)+path('M-24 -35H24Q22 -11 4 -6V6L15 11H-15L-4 6V-6Q-22 -11 -24 -35Z',gold)+box(-21,10,42,10,blue)+text('★',-14,16))
 if(id===2)return at(-17,-86,-12,path('M-18 4L-39 3V-5L-17 -4',cream)+dot(-12,0,10,gold)+dot(-12,0,3,ink))
 if(id===21)return (rise?'':hand(-48,-66-rise))+at(-48,[-55,-36,-28,-26,-42,-52][Math.floor(t/3)%6],15,dot(0,0,25,'#f78945')+path('M-24 0H24M0 -24V24M-17 -17Q2 1 -19 16M17 -17Q-1 -2 18 16','none',2.6)+(rise?hand(-1,-23):''))
 if(id===38||id===37){
  const age=t-(timed.get(6)??-1e4)
  if(seen.has(6)&&id===38&&age>=52&&age<240)return at(-36,-61,-18,path('M-22 -13H15L22 -6V13H-22V4Q-16 0 -22 -4Z',gold,2.3)+text('Ⅲ',7,18,'#873338')+hand(-10,12))
 }
 return ''
}

