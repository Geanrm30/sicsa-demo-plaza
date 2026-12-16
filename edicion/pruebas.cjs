const fs=require('fs'),path=require('path'),{chromium}=require('playwright')
const dir=process.argv[2]||path.resolve(__dirname,'..')
;(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM})
try{
const p=await browser.newPage({serviceWorkers:'block',reducedMotion:'reduce'})
p.setDefaultTimeout(4000)
p.on("pageerror",e=>console.error(e.message));p.on("console",e=>{if(e.text().includes("integrity"))console.error(e.text().slice(0,200))})
await p.context().route('**/*',r=>{
 const url=new URL(r.request().url())
 if(url.origin!=='https://sicsa.invalid')return r.abort()
 if(url.pathname==='/marco')return r.fulfill({contentType:'text/html',body:'<iframe src="/"></iframe>'})
 const name=path.basename(url.pathname)||'index.html'
 const file=[path.join(dir,url.pathname),path.join(dir,name==='recorrido.js'?'final14.js':name)].find(f=>fs.existsSync(f)&&fs.statSync(f).isFile())
 return file?r.fulfill({path:file}):r.abort()
})
await p.addInitScript(()=>{window.calls=[];window.open=(...args)=>{window.calls.push(args);return null}})
await p.goto('https://sicsa.invalid/',{waitUntil:'domcontentloaded'})
await p.waitForSelector('.dims input',{state:'attached'})
const checks=await p.evaluate(()=>{
const results=[],check=(s,x)=>results.push((x?'OK  ':'FALLO  ')+s)
check('Página principal interactiva',!document.querySelector('#root').inert&&!document.querySelector('#root').hidden)
const mapa=document.querySelectorAll('iframe'),mapaUrl=mapa.length===1?new URL(mapa[0].src):null,caja=mapa.length===1?[...mapa[0].sandbox]:[]
check('Mapa limitado a Google Maps, diferido y sin referencia',!!mapaUrl&&['https://www.google.com','https://maps.google.com'].includes(mapaUrl.origin)&&mapaUrl.pathname.startsWith('/maps')&&mapa[0].loading==='lazy'&&mapa[0].referrerPolicy==='no-referrer')
check('Mapa aislado sin formularios ni salto de página',caja.length>0&&!caja.some(v=>/top-navigation|forms|modals|downloads/.test(v)))
check('frame-src solo Google',document.querySelector('meta[http-equiv="Content-Security-Policy"]').content.split(';').map(v=>v.trim()).includes('frame-src https://www.google.com https://maps.google.com'))
check('Aviso de privacidad',!!document.querySelector('#cotizar form').textContent.includes('Privacidad'))
check('Sin referencia externa',document.querySelector('meta[name=referrer]').content==='no-referrer')
const policy=document.querySelector('meta[http-equiv="Content-Security-Policy"]').content
for(const rule of ["default-src 'none'","script-src 'self'","connect-src 'none'","form-action 'none'","base-uri 'none'","object-src 'none'"])check(rule,policy.split(';').some(v=>v.trim()===rule))
const f=document.querySelector('#cotizar form')
check('Nombre obligatorio',f.nombre.required&&!f.nombre.validity.valid)
check('Límites de nombre, empresa, ubicación y mensaje',[f.nombre,f.empresa,f.lugar,f.msg].map(i=>i.maxLength).join()==='60,80,120,500')
f.requestSubmit()
check('Formulario vacío sin salida',calls.length===0)
return results
})
await p.fill('#cot-nombre','Prueba Local')
await p.fill('#cot-msg','Acceso A & B, sector #2')
await p.locator('.dims input').first().fill('-2')
await p.evaluate(()=>document.querySelector('#cotizar form').requestSubmit())
checks.push((await p.evaluate(()=>calls.length===0&&!document.querySelector('.dims input').validity.valid)?'OK  ':'FALLO  ')+'Medida negativa bloqueada')
await p.locator('.dims input').first().fill('100')
await p.locator('.dims input').last().fill('6')
for(const num of ['50587912024','50586197763']){
await p.locator('input[value="'+num+'"]').check()
const args=await p.evaluate(()=>{document.querySelector('#cotizar form').requestSubmit();return calls.pop()})
const url=new URL(args[0])
checks.push((url.origin==='https://wa.me'&&url.pathname==='/'+num&&args[2]==='noopener,noreferrer'?'OK  ':'FALLO  ')+'Destino y aislamiento de ventana '+num)
checks.push((url.searchParams.size===1&&url.searchParams.get('text').includes('Acceso A & B, sector #2')&&url.searchParams.get('text').includes('600 m²')?'OK  ':'FALLO  ')+'Texto y superficie conservados '+num)
}
await p.goto('https://sicsa.invalid/marco')
const frame=p.frames()[1]
await frame.waitForSelector('#cotizar',{state:'attached'})
checks.push((await frame.evaluate(()=>document.querySelector('#root').inert&&document.querySelector('#root').hidden)?'OK  ':'FALLO  ')+'Controles inactivos en un marco')
console.log(checks.join('\n'))
if(checks.some(v=>v.startsWith('FALLO')))process.exitCode=1
}finally{await browser.close()}
})()
