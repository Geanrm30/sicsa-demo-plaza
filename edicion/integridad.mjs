import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const root=new URL('../',import.meta.url)
const page=new URL('index.html',root)
const html=readFileSync(page,'utf8')
let count=0
const updated=html.replace(/<(?:script|link)\b[^>]*>/g, tag=>{
 if(tag.includes('application/ld+json'))return tag
 if(!tag.startsWith('<script')&&!tag.includes('rel="stylesheet"'))return tag
 const path=tag.match(/(?:src|href)="(\.\/assets\/[\w.-]+\.(?:js|css))(?:\?v=[\w]+)?"/)?.[1]
 assert(path,'Only local scripts and styles are allowed')
 count++
 const data=readFileSync(new URL(path,root))
 const hash=createHash('sha384').update(data).digest('base64')
 // ?v= cambia con el archivo: el navegador no reutiliza una copia vieja que ya no cumple el hash
 const version=createHash('sha256').update(data).digest('hex').slice(0,10)
 return tag.replace(/((?:src|href)=")\.\/assets\/[\w.-]+\.(?:js|css)(?:\?v=\w+)?"/,'$1'+path+'?v='+version+'"').replace(/ integrity="[^"]*"/g,'').replace('>', ' integrity="sha384-'+hash+'">')
})
assert(count>=7)
if(process.argv[1].endsWith("build.mjs")||process.argv.includes('--write'))writeFileSync(page,updated)
else assert(html===updated,'Run node edicion/integridad.mjs --write after asset changes')
