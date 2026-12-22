import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { packFrames, assemble, sheets } from './build.mjs'

const root=fileURLToPath(new URL('..',import.meta.url))
const sheet=(body,file='test.svg')=>({file,source:'<svg><defs>'+body+'</defs></svg>'})

test('跨文件引用、嵌套图层和多字节字符都能正确切片',()=>{
  const first='<g id="base"><g><path d="M1 2"/></g></g>'
  const next='<g id="front" aria-label="🐋"><use href="#base"/></g>'
  const {entries,pages,origins}=packFrames([sheet(first),sheet(next,'next.svg')])
  assert.deepEqual(entries[1],['front',0,first.length,next.length,['base']])
  assert.equal(origins[1],'next.svg')
  assert.equal(pages[0].slice(first.length),next)
})
test('换页时不截断单个图形',()=>{
  const long='<g id="big"><path d="M1 1'+' L2 1'.repeat(105000)+'"/></g>'
  const {pages,entries}=packFrames([sheet(long+'<g id="next"></g>')])
  assert.equal(pages[0],long)
  assert.equal(entries[1][1],1)
  assert.equal(entries[1][2],0)
})
test('拒绝重名、未闭合图层、悬空引用和脚本',()=>{
  for(const bad of ['<g id="x"></g><g id="x"></g>','<g id="x">','<g id="x"><use href="#gone"/></g>',
      '<g id="x"><script>alert(0)</script></g>','<path d="M0 0"/>'])
    assert.throws(()=>packFrames([sheet(bad)]))
})
test('修改真实画格长度后重算后续位置，不写入素材',()=>{
  const first=sheets().next().value
  const before=packFrames([first])
  const mark=' data-check="修改 🐋"'
  const changed=first.source.replace(/<g id="[^"]+"/, match=>match+mark)
  const after=packFrames([{...first,source:changed}])
  assert.equal(before.entries.length,after.entries.length)
  assert.equal(before.entries[0][3]+mark.length,after.entries[0][3])
  assert.ok(after.pages[0].includes(mark))
  const get=(book,[,page,start,len])=>book.pages[page].slice(start,start+len)
  for(const [index,entry] of before.entries.entries()){
    if(index) assert.equal(get(before,entry),get(after,after.entries[index]))
  }
})
function* walk(dir){
  for(const d of readdirSync(join(root,dir),{withFileTypes:true})){
    const name=dir+'/'+d.name
    if(d.isDirectory())yield* walk(name)
    else if(!d.name.startsWith('.'))yield name
  }
}
test('整页重建，检查配套文件、音频、署名和离线资源',()=>{
  const {result,files,report}=assemble()
  const used=new Set(files)
  for(const dir of ['art','audio','data','src','ui'])for(const file of walk(dir))
    assert(used.has(file),'未被打包的文件 '+file)
  for(const file of files.filter(f=>f.endsWith('.ogg'))){
    const b=readFileSync(join(root,file))
    assert.equal(b.toString('ascii',0,4),'OggS',file)
    assert(b.includes('OpusHead'),file)
  }
  assert(report.frames>0 && report.parts>0 && report.audio>0)
  assert(result.includes(readFileSync(join(root,'CREDITS.txt'),'utf8').replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').trimEnd()))
  assert(!result.includes('<!--#code '))
})
