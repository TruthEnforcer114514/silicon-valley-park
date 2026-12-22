;(function runtime(entries){
 const defs=document.getElementById('frames30'),movie=document.getElementById('movie')
 const index=new Map(entries.map(e=>[e[0],e])),loaded=new Map(),pages=new Map()
 const uses=movie.getElementsByTagName('use')
 let serial=0,bytes=0,check=0,loads=0,releases=0,timer=0
 function afterPause(){
  if(!timer&&loaded.size)timer=setTimeout(()=>{timer=0;check=0;settle()},1850)
 }
 function settle(){
  const now=performance.now()
  ++serial
  function load(id){
   const src=index.get(id)
   if(!src)return
   let item=loaded.get(id)
   if(item?.serial===serial)return
   const [,page,start,length,deps]=src
   if(!item){
    let raw=pages.get(page)
    if(raw===undefined){
     if(pages.size>=8)pages.delete(pages.keys().next().value)
     raw=document.getElementById('pages30-'+page).textContent
     pages.set(page,raw)
    }
    defs.insertAdjacentHTML('beforeend',raw.slice(start,start+length))
    item={node:defs.lastElementChild,length}
    loaded.set(id,item);bytes+=length;loads++
   }
   item.serial=serial;item.last=now
   for(const d of deps)load(d)
  }
  for(let i=0,n=uses.length;i<n;++i){
   const href=uses[i].getAttribute('href')
   if(href&&href[0]==='#')load(href.slice(1))
  }
  // 先标记整幅画和所有间接引用，再回收。短时间复用同一组步态不反复解析。
  if(now<check&&bytes<8388608){afterPause();return}
  check=now+480
  let spare=false
  for(const [id,s] of loaded){
   if(s.serial===serial)continue
   if(bytes<=6291456&&now-s.last<1800){spare=true;continue}
   s.node.remove();loaded.delete(id);bytes-=s.length;releases++
  }
  if(spare)afterPause()
 }
 // 只观察可玩画面，defs 在画面以外。浏览器合并同一轮 DOM 修改，布局之前补齐当格。
 const ob=new MutationObserver(settle)
 ob.observe(movie,{childList:true,subtree:true,attributeFilter:['href']})
 settle()
 window.framesInUse30=()=>({count:loaded.size,bytes,loads,releases,total:index.size,pages:pages.size})
 window.framesInUse30.flush=()=>{if(ob.takeRecords().length)settle()}
})(__FRAME_INDEX__);