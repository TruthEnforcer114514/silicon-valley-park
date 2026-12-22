// Optional offline index. Keep the working SVG in its file and preview only the selected layer.
import { packFrames, sheets } from './build.mjs'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const root=fileURLToPath(new URL('..',import.meta.url))
const {entries,pages,origins}=packFrames(sheets())
const base=readFileSync(join(root,'art/frames-common.svg'),'utf8')
const html=readFileSync(join(root,'tools/view.html'),'utf8')
const payload=JSON.stringify({entries,pages,origins,base}).replaceAll('<','\\u003c')
const dest=join(root,'dist','画格预览.html')
mkdirSync(dirname(dest),{recursive:true})
writeFileSync(dest,html.replace('<!--DATA-->',()=>payload))
console.log('已生成 dist/画格预览.html，共 '+entries.length+' 组。')
