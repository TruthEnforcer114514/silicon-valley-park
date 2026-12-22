// Builds a single offline page. Usage: node tools/build.mjs [--check]
import { readFileSync, writeFileSync, mkdirSync, readdirSync, realpathSync } from 'node:fs'
import { resolve, dirname, relative, isAbsolute } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Script } from 'node:vm'
import { createHash } from 'node:crypto'
import { strict as assert } from 'node:assert'

const root = realpathSync(fileURLToPath(new URL('..', import.meta.url)))
const seen = new Set()
const loaded = new Set()

function pathOf(file) {
  const local = realpathSync(resolve(root, file))
  const part = relative(root, local)
  assert(!part.startsWith('..') && !isAbsolute(part), '文件必须在源码根目录内 ' + file)
  return local
}
function bytes(file) {
  loaded.add(file)
  return readFileSync(pathOf(file))
}
function text(file) {
  return bytes(file).toString('utf8').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
}
function jsLiteral(value) {
  return JSON.stringify(value).replace(/<\/script/gi, m => '<\\/' + m.slice(2))
}
function table(file) {
  return JSON.parse(text(file), (_, value) => {
    if (value && typeof value === 'object' && Object.hasOwn(value,'$svg')) {
      assert.equal(Object.keys(value).length, 1, '图元引用旁不能有别的属性 ' + file)
      return text(value.$svg)
    }
    return value
  })
}
function safeBlock(s, name) {
  assert(!/<\/script\b/i.test(s), '请将脚本结束标签转义 ' + name)
  return s
}

// SVG groups with IDs are independent animation frames. The browser slices by
// UTF-16 offsets, so use JS string lengths after normalizing the line endings.
export function packFrames(sheets) {
  const entries = [], pages = [], origins = [], ids = new Set()
  let page = ''
  for (const {file, source} of sheets) {
    const matches = /<defs>([\s\S]*)<\/defs>/.exec(source)
    assert(matches, '缺少 defs ' + file)
    const body = matches[1]
    let level=0, start=0, end=0, name=''
    for (const m of body.matchAll(/<g\b[^>]*>|<\/g>/g)) {
      const tag=m[0]
      if (tag !== '</g>') {
        if (tag.endsWith('/>')) continue
        if (level++ === 0) {
          assert(!body.slice(end,m.index).trim(), '画格外有内容 ' + file)
          start=m.index
          name=tag.match(/^<g id="([^"]+)"/)?.[1]
          assert(name && !ids.has(name), '缺少画格名或重名 ' + file + ' ' + name)
          ids.add(name)
        }
        continue
      }
      assert(level>0, '多余的 g 结束标签 ' + file)
      if (--level) continue
      end=m.index+tag.length
      const group=body.slice(start,end)
      assert(!/<\/?script|<!--/i.test(group), '画格里不允许脚本或注释 ' + name)
      if (page && page.length+group.length>524288) {
        pages.push(page)
        page=''
      }
      const refs=[...new Set([...group.matchAll(/href="#([^"]+)"/g)].map(h=>h[1]))]
      origins.push(file)
      entries.push([name,pages.length,page.length,group.length,refs])
      page+=group
    }
    assert(level===0 && !body.slice(end).trim(), '画格未闭合或顶层有散落图元 ' + file)
  }
  if (page) pages.push(page)
  for (const [name,p,first,size,refs] of entries) {
    for (const id of refs) assert(ids.has(id), '画格引用不存在 ' + name + ' -> ' + id)
    const cell=pages[p].slice(first,first+size)
    assert(cell.startsWith('<g id="'+name+'"') && cell.endsWith('</g>'), '画格位置错误 ' + name)
  }
  assert(entries.length,'没有画格')
  return {entries,pages,origins}
}
export function* sheets() {
  for (const name of readdirSync(pathOf('art/frames')).filter(f=>f.endsWith('.svg')).sort()) {
    const file='art/frames/'+name
    yield {file,source:text(file)}
  }
}

// All parts of a subsystem share one lexical scope. No eval or module loader in the game.
function part(file) {
  assert(!seen.has(file), '重复引用了脚本 ' + file)
  seen.add(file)
  return text(file).replace(/^\/\/ @part ([^\n]+)$/gm, (_, child) => part(child.trim()).replace(/\n$/, ''))
}
function gameScript(file, entries) {
  const src=part(file).replace(/__FRAME_INDEX__|__(text|json|base64)\("([^"]+)"\)/g,
    (_, kind, key) => {
      if (!kind) return jsLiteral(entries)
      if (kind==='json') return jsLiteral(table(key))
      if (kind==='text') return jsLiteral(text(key))
      return jsLiteral(bytes(key).toString('base64'))
    })
  assert(!/__FRAME_INDEX__|__(?:text|json|base64)\(/.test(src), '未展开的数据引用 ' + file)
  safeBlock(src, file)
  new Script(src, {filename:file})
  return src
}

export function assemble() {
  seen.clear()
  loaded.clear()
  const {entries,pages}=packFrames(sheets())
  const cast=text('data/cast.json').trim()
  const actors=JSON.parse(cast)
  const ids=new Set(actors.map(p=>p.id))
  assert(ids.size===actors.length && actors.every(p=>p.name && Number.isFinite(p.x)), '角色表有重复编号或缺失字段')
  const route=table('data/route.json')
  for (const [id] of route.cast) assert(ids.has(id),'缺少角色 '+id)
  const notes=safeBlock(text('CREDITS.txt').trimEnd(),'CREDITS.txt')
  function markup(file, depth=0) {
    assert(depth<10, '模板嵌套过深 ' + file)
    return text(file).replace(/<!--#(\w+)(?: ([^>]+?))?-->/g, (_, type,arg) => {
      switch(type) {
        case 'frames': return pages.map((s,i)=>'<script type="text/plain" id="pages30-'+i+'">'+s+'</script>').join('')
        case 'credits': return notes
        case 'code': return gameScript(arg,entries)
        case 'cast': return safeBlock(cast,'data/cast.json')
        case 'base64': return bytes(arg).toString('base64')
        case 'file': return markup(arg,depth+1)
        case 'attribute': return markup(arg,depth+1).replaceAll('&','&amp;').replaceAll('"','&quot;')
        default: throw Error('未知模板指令 '+type+' in '+file)
      }
    })
  }
  const html=markup('src/index.html')
  assert(!/<!--#(?:file|base64|code|attribute|cast|frames|credits)\b/.test(html),'尚有未展开的模板')
  assert(!/<script\s+[^>]*src\s*=|<link\s+[^>]*href\s*=\s*"https?:/i.test(html),'不能引用外部脚本或样式')
  const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  assert.equal(scripts.length,3,'主程序或片头脚本缺失')
  for (const [,s] of scripts.slice(1)) new Script(s)
  const audio=[...loaded].filter(k=>k.startsWith('audio/'))
  const result=Buffer.from(html)
  return {result,files:[...loaded],report:{frames:entries.length,pages:pages.length,actors:ids.size,
    audio:audio.length,parts:seen.size,bytes:result.length,sha256:createHash('sha256').update(result).digest('hex')}}
}

if (process.argv[1] && realpathSync(process.argv[1])===realpathSync(fileURLToPath(import.meta.url))) {
  const check=process.argv.includes('--check')
  if (process.argv.slice(2).some(s=>s!=='--check')) throw Error('用法 node tools/build.mjs [--check]')
  const {result,report}=assemble()
  const dest=resolve(root,'dist/狂扁小模型.html')
  if (check) {
    assert(result.equals(readFileSync(dest)), '实际网页与源码不一致，请重新构建')
    console.log('网页与重建结果逐字节相同')
  } else {
    mkdirSync(dirname(dest),{recursive:true})
    writeFileSync(dest,result)
    console.log('已生成 dist/狂扁小模型.html')
  }
  console.log(JSON.stringify(report))
}
