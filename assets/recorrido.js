;(()=>{
const equipment=[
 ['volquete','Camión volquete','Dump truck','Transporte de material','Material transport','Carga y traslada tierra y agregados entre el acopio y el frente de obra.','Carries soil and aggregates from the stockpile to the work zone.','asfalto-9',2,'#ffc52b'],
 ['tractor','Tractor de orugas','Crawler dozer','Movimiento de tierra','Earthmoving','Empuja y distribuye el suelo para abrir paso y dar forma al terreno.','Pushes and spreads soil to clear and shape the site.','tierra-7',2,'#f6a245'],
 ['niveladora','Motoniveladora','Motor grader','Nivelación','Grading','Perfila la base y ajusta la pendiente para conducir el agua hacia las cunetas.','Shapes the base and sets the cross slope to direct water into drains.','tierra-1',2,'#ffbd69'],
 ['retro','Retroexcavadora','Backhoe loader','Excavación','Excavation','Abre zanjas con el brazo trasero y carga material con la pala frontal.','Digs trenches with the backhoe and moves material with the front bucket.','tierra-9',2,'#fc944a'],
 ['pavimentadora','Pavimentadora de asfalto (FINISHER) 01','Asphalt paver (FINISHER) 01','Pavimentación','Asphalt paving','Recibe la mezcla del volquete y la extiende en una capa uniforme antes de la compactación.','Receives hot mix from the truck and spreads an even layer before rolling.','asfalto-7',0,'#ffd33b'],
 ['finisher','Pavimentadora de asfalto (FINISHER) 02','Asphalt paver (FINISHER) 02','Pavimentadora de asfalto','Asphalt paving','La regla trasera distribuye y nivela la mezcla asfáltica antes del paso de los rodillos.','The rear screed levels the asphalt mix before the rollers pass over it.','asfalto-5',0,'#ffba26'],
 ['rodillo','Rodillo tándem 01','Tandem roller 01','Compactación','Compaction','Sus dos tambores compactan la mezcla y dejan una superficie de rodadura uniforme.','Two steel drums compact the mix and smooth the road surface.','asfalto-3',0,'#efd298'],
 ['liso','Rodillo tándem 02','Tandem roller 02','Compactación inicial','Initial rolling','La vibración de los tambores de acero ayuda a compactar la mezcla recién colocada.','Vibrating steel drums compact the freshly placed mix.','asfalto-3',0,'#ff8464'],
 ['neumatico','Compactador neumático','Pneumatic roller','Compactación intermedia','Intermediate rolling','Los neumáticos distribuyen la presión sobre el asfalto y ayudan a cerrar los vacíos de la mezcla.','Rubber tires distribute pressure across the asphalt and help reduce air voids in the mix.','asfalto-10',0,'#ffc534']
]
// Unidades de la flota según las facturas del perfil (sección 05). Solo marca, modelo y año.
const specs={
 volquete:['Mack y White, volquetes de 12 m³ (2000 a 2003)','Mack and White 12 m³ dump trucks (2000 to 2003)'],
 tractor:['Caterpillar D6R (2006) y Case 750L (2005)','Caterpillar D6R (2006) and Case 750L (2005)'],
 niveladora:['Champion 720-A (1996) y Galion T500C (1988)','Champion 720-A (1996) and Galion T500C (1988)'],
 retro:['John Deere 310G (2010), Case 580N (2013) y Case 580 Super M (2007)','John Deere 310G (2010), Case 580N (2013) and Case 580 Super M (2007)'],
 pavimentadora:['Blaw-Knox PF-180H (2000), motor John Deere','Blaw-Knox PF-180H (2000), John Deere engine'],
 rodillo:['Ingersoll-Rand DD-32 (2004), doble tambor','Ingersoll-Rand DD-32 (2004), double drum']
}
const uses={
 volquete:['Acarreo de grava, arena y material de excavación','Hauling gravel, sand and excavated soil'],
 tractor:['Desmonte y conformación de terraplenes','Site clearing and embankment grading'],
 niveladora:['Bases de carretera, cunetas y caminos rurales','Road bases, ditches and rural roads'],
 retro:['Zanjas para tuberías, drenajes y cimentaciones','Utility trenches, drainage and foundations'],
 pavimentadora:['Carreteras y vías urbanas','Highways and city streets'],
 finisher:['Recapeo de vías y pavimentación de accesos','Road resurfacing and access roads'],
 rodillo:['Compactación de calles y estacionamientos','Street and parking lot compaction'],
 liso:['Capas de asfalto en carreteras y accesos','Asphalt courses on highways and access roads'],
 neumatico:['Sellado de mezclas asfálticas en vías y patios','Asphalt compaction on roads and paved yards']
}
const $=s=>document.querySelector(s),clamp=n=>Math.max(0,Math.min(n,1))
const t=(a,b)=>document.documentElement.lang==='en'?b:a
const arrow=a=>'<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.65" viewBox="0 0 24 24" aria-hidden="true"><path transform="rotate('+a+' 12 12)" d="M3 12h17m-7-7 7 7-7 7"/></svg>'
const art=([id],defer=false)=>`<span class="machine-art"><img loading="lazy" decoding="async" draggable="false" alt="" width="1536" height="1024" ${defer?"data-src":"src"}="./assets/${id}.webp"></span>`

// The PDFs retain their permanent URLs. Remove all entry points from the UI,
// including navigation rendered on demand and localized FAQ content.
function unlist(){
 const profile=$('#perfil')
 if(profile){
  profile.inert=true
  profile.removeAttribute('data-label')
 }
 document.querySelectorAll('a[href="#perfil"],a[href*="Perfil-SICSA"]').forEach(a=>{
  const el=a.closest('li')||a
  el.hidden=true
  a.removeAttribute('href')
 })
 document.querySelectorAll('#preguntas p').forEach(p=>{
  if(/perfil de la empresa|company profile/i.test(p.textContent))
   p.textContent=t('En Proyectos puedes ver fotos de nuestras obras por categoría.','Visit Projects to browse our work by category.')
 })
}
// Project filters follow the catalog order; the sixth (buildings) matches the "Edificio u oficinas" service.
function addService(index){
 const button=document.querySelectorAll('.picks button')[index]
 if(button?.getAttribute('aria-pressed')==='false')button.click()
}
// Reveal equipment in the flow of the page, independently of the selector.
function crossings(){
 const scenes=[['.method h2','niveladora'],['#empresa figure','volquete'],['#h-cont','finisher']].map(([selector,id])=>{
  const anchor=$(selector)
  const rig=document.createElement('span')
  rig.className='crossing'
  rig.setAttribute('aria-hidden','true')
  rig.innerHTML=art([id])
  anchor.after(rig)
  return rig
 })
 let frame=0
 function render(){
  frame=0
  for(const rig of scenes){
   const box=rig.getBoundingClientRect()
   const p=clamp((innerHeight-box.top)/(innerHeight*.34+box.height*.4))
   const art=rig.firstChild
   art.style.transform='translateX('+(112*(1-p)**2)+'%)'
   art.style.opacity=clamp(p*3)
  }
 }
 function request(){if(!frame)frame=requestAnimationFrame(render)}
 addEventListener('scroll',request,{passive:true})
 addEventListener('resize',request)
 new ResizeObserver(request).observe(document.body)
 render()
}
// Visual examples stay separate from the quote data sent by the form.
function quotePreview(getSelection){
 const picks=$('.picks')
 const box=document.createElement('aside')
 box.className='quoteVisual'
 box.hidden=true
 $('.scope').after(box)
 const examples=[5,3,1,0,2,3,0,null,null,null]
 let order=[]
 function refresh(){
  const buttons=Array.from(picks.querySelectorAll('button'))
  const active=buttons.map((b,i)=>b.getAttribute('aria-pressed')==='true'?i:-1).filter(i=>i>=0)
  order=order.filter(i=>active.includes(i)).concat(active.filter(i=>!order.includes(i)))
  const service=order.at(-1)
  const choice=getSelection()
  const id=service===6||equipment[choice][8]===service?choice:examples[service]
  box.hidden=id==null
  if(box.hidden){box.replaceChildren();return}
  const data=equipment[id]
  box.innerHTML=art(data)+'<div><small class="mini">'+t('Equipo de referencia','Example equipment')+'</small><strong>'+t(data[1],data[2])+'</strong></div>'
 }
 new MutationObserver(refresh).observe(picks,{subtree:true,attributeFilter:['aria-pressed'],childList:true,characterData:true})
 refresh()
 return refresh
}

function depth(){
 if(matchMedia(window.sicsaMotion.reduce).matches)return
 const services=$('#servicios')
 if(!services)return
 let frame=0
 function draw(){
  frame=0
  const r=services.getBoundingClientRect()
  if(r.top<innerHeight&&r.bottom>0){
   const f=clamp((innerHeight-r.top)/(innerHeight+r.height))
   services.style.setProperty('--drift',((f-.5)*8)+'%')
  }
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 addEventListener('scroll',schedule,{passive:true})
 addEventListener('resize',schedule)
 draw()
}

function mapaCobertura(){
 if(!$('#cobertura'))return
 const regions=[["Boaco", 265, 278, "M272,256 273,256 274,256 275,257 276,258 276,259 277,259 280,260 282,261 284,262 285,262 284,265 285,265 286,264 288,264 291,267 292,268 292,267 292,266 293,267 294,267 295,268 296,267 296,266 296,265 296,264 298,265 299,264 299,262 298,261 299,259 300,258 301,258 302,256 302,254 303,252 305,251 307,251 309,252 312,254 313,255 314,256 315,256 315,257 316,259 317,260 317,262 316,263 316,264 317,264 318,265 317,268 313,273 313,274 312,275 312,276 312,280 312,281 311,282 310,284 308,285 307,287 304,288 302,288 301,288 299,288 298,289 292,293 290,294 286,295 280,296 273,297 268,297 265,297 263,296 262,296 260,297 256,299 253,300 253,301 252,302 252,303 252,306 252,307 252,308 252,309 250,313 250,314 249,314 248,316 248,317 246,327 238,327 233,320 230,317 228,317 227,316 226,315 226,313 226,311 226,308 228,306 228,305 219,297 218,296 218,295 218,294 218,292 218,291 215,288 214,286 213,285 213,283 212,280 213,278 216,276 217,275 222,272 223,269 225,268 243,264 245,265 246,265 247,265 248,265 249,264 250,264 252,263 253,263 254,263 256,263 257,263 257,262 259,260 259,259 260,259 266,259 267,259 268,259 269,259 269,258 270,258 271,258 271,257 271,256 272,256Z"], ["Carazo", 180, 355, "M192,381 192,380 188,379 184,375 175,371 173,370 172,368 170,365 158,356 157,355 160,353 161,352 162,352 164,352 165,351 166,350 167,349 170,347 171,346 173,343 179,338 180,336 182,337 191,341 194,342 196,344 201,346 202,346 202,347 200,351 199,354 200,356 200,358 200,359 200,360 198,362 197,363 197,367 197,368 197,369 199,371 196,374 195,374 195,375 192,381Z"], ["Chinandega", 87, 255, "M131,203 132,203 133,202 135,203 136,203 136,204 136,205 136,206 135,209 134,210 133,211 133,214 134,220 135,224 138,229 139,231 140,234 141,246 141,249 140,252 138,253 137,253 135,254 128,255 127,255 126,256 125,259 123,261 120,262 118,265 115,267 113,269 113,270 112,272 110,275 104,281 103,281 102,282 100,283 95,283 92,285 91,284 89,283 88,282 86,278 85,278 86,282 85,281 82,277 80,275 79,275 72,270 71,269 71,268 70,266 70,267 69,268 57,256 56,253 57,254 58,254 57,253 57,252 56,251 55,250 52,249 50,248 50,249 53,251 54,252 54,253 53,253 52,252 49,250 37,243 35,240 33,238 33,235 35,231 38,229 41,227 43,225 44,221 44,223 44,224 45,224 46,224 47,224 48,225 51,227 52,227 54,230 56,231 56,232 56,234 59,237 64,238 75,238 75,237 69,237 66,237 65,236 66,234 71,232 72,231 96,230 98,230 100,231 101,232 102,230 104,229 107,227 108,226 110,222 111,222 113,221 113,220 113,219 112,219 112,218 113,213 112,211 112,210 113,207 114,206 114,205 119,201 121,200 122,200 124,200 130,203 131,203Z"], ["Chontales", 303, 329, "M302,288 304,288 307,287 308,285 310,284 311,282 312,281 312,280 312,276 312,275 313,274 313,273 317,268 318,265 321,269 324,271 324,272 327,277 329,280 330,282 331,283 331,284 331,285 330,287 330,288 331,292 331,293 332,295 333,295 333,296 334,297 338,303 338,304 337,307 337,310 339,316 346,332 346,333 360,339 356,341 355,342 356,344 356,346 352,345 351,345 350,345 348,345 347,345 346,345 344,345 337,345 336,345 335,345 335,346 328,352 326,353 321,354 320,357 319,357 319,358 318,359 317,360 317,361 316,361 316,362 314,363 313,363 312,362 312,363 311,363 309,364 307,365 307,366 306,366 304,369 260,364 246,327 248,317 248,316 249,314 250,314 250,313 252,309 252,308 252,307 252,306 252,303 252,302 253,301 253,300 256,299 260,297 262,296 263,296 265,297 268,297 273,297 280,296 286,295 290,294 292,293 298,289 299,288 301,288 302,288Z"], ["Costa Caribe Norte", 404, 128, "M310,66 311,65 313,63 310,61 309,60 311,59 312,59 312,55 313,53 315,52 317,51 319,50 323,45 325,44 331,43 334,43 337,44 339,45 341,48 340,48 340,49 339,49 342,50 342,51 342,52 344,53 345,55 347,59 349,58 351,58 355,59 357,60 365,60 364,61 364,63 365,62 367,63 368,64 369,64 370,64 373,63 377,61 379,59 381,56 382,55 383,55 384,58 384,59 386,59 389,59 390,59 392,58 392,56 392,51 393,50 394,50 395,51 396,51 397,52 400,54 401,55 402,55 405,54 406,54 406,53 407,52 408,53 409,53 410,52 409,51 408,50 407,47 408,47 409,47 411,48 412,48 412,49 413,49 415,49 416,49 416,50 418,50 428,50 427,49 427,48 428,46 429,46 431,48 432,48 432,47 433,47 433,48 434,48 435,47 437,46 439,46 441,46 440,45 440,44 439,43 445,43 447,42 447,41 448,40 449,41 450,41 450,42 451,42 450,39 450,38 452,37 454,37 457,37 459,37 460,38 461,37 461,36 462,35 464,34 467,32 468,31 468,30 469,30 470,31 469,29 469,28 470,28 471,29 471,27 472,26 471,25 472,24 473,24 474,24 475,25 476,27 477,27 479,27 481,26 483,24 484,22 485,23 487,24 488,24 488,26 490,25 492,25 496,25 495,26 496,27 497,27 502,27 505,26 506,26 510,26 511,26 511,27 509,28 508,29 506,27 505,28 504,30 503,31 502,32 500,34 499,35 499,37 498,38 497,39 497,40 497,42 496,43 495,45 494,45 491,47 491,46 492,45 493,44 493,43 492,44 491,44 491,43 492,42 493,42 494,42 495,43 495,41 494,39 493,37 493,35 491,34 489,35 488,36 486,37 482,43 480,45 481,44 482,44 483,45 484,49 485,50 486,51 488,52 490,53 491,51 490,50 488,49 489,48 490,49 491,50 492,51 492,49 493,48 494,49 498,67 499,69 500,74 505,88 505,92 505,96 502,102 493,115 490,120 489,121 488,123 483,126 481,129 480,132 477,141 473,154 471,166 471,171 470,173 470,175 468,180 466,187 465,200 465,203 466,204 465,205 466,206 469,226 467,226 462,226 458,226 456,226 446,220 438,214 437,214 437,213 437,212 438,211 440,209 440,208 440,207 439,206 437,206 436,205 435,205 434,205 432,204 424,204 422,204 421,203 421,205 421,206 420,205 419,205 418,206 417,205 416,208 415,208 413,207 411,207 412,207 412,209 413,209 411,209 409,209 408,209 407,209 406,208 406,207 404,201 403,201 401,201 395,203 394,203 393,202 392,202 391,201 390,201 389,201 389,202 388,202 386,204 385,204 383,204 368,204 341,207 339,205 329,192 328,191 327,191 318,199 317,199 315,200 308,199 305,200 302,201 301,203 300,205 299,208 297,211 296,212 295,213 292,214 290,215 288,215 285,213 285,212 283,212 283,211 282,210 281,210 280,209 279,209 278,209 277,209 274,206 273,206 271,205 269,203 264,196 262,192 262,188 262,187 266,184 271,180 273,180 273,179 273,178 273,177 273,175 274,172 274,171 274,170 273,169 272,167 272,166 273,165 274,164 275,163 276,160 276,159 277,159 285,158 298,150 299,150 309,154 310,154 323,134 329,123 330,121 330,120 329,117 330,112 332,100 332,98 332,96 323,96 322,95 321,95 320,93 318,92 316,89 316,88 316,87 317,86 317,85 317,83 318,81 318,80 318,79 318,78 317,78 316,77 314,76 314,75 314,74 314,73 314,72 314,71 315,70 315,69 315,68 315,67 314,67 314,66 313,66 310,66ZM549,85 551,84 553,84 553,85 554,87 553,90 551,91 546,90 545,90 546,90 546,89 548,89 548,87 549,86 549,85Z"], ["Costa Caribe Sur", 397, 308, "M469,226 472,239 468,266 468,272 469,273 470,276 471,279 474,283 475,286 474,289 473,291 471,291 468,291 465,292 463,293 460,293 458,292 459,291 461,290 462,289 462,288 461,287 461,285 458,283 459,276 458,274 459,274 459,273 463,274 466,271 467,267 465,264 465,263 466,262 467,260 467,255 467,254 468,254 468,253 468,250 466,249 463,248 460,248 458,249 457,251 457,253 458,255 460,256 461,257 461,259 461,260 462,260 462,261 462,262 462,263 462,264 462,265 463,267 460,269 454,273 451,275 446,275 444,276 444,277 444,282 444,283 444,282 445,282 446,283 447,283 448,283 449,284 449,288 449,290 448,293 448,294 449,296 451,297 454,297 455,298 454,299 454,301 454,302 454,303 454,302 456,297 457,295 458,295 460,295 460,296 455,305 453,317 454,331 455,333 454,333 453,333 453,331 453,330 450,326 449,324 450,323 451,322 452,319 452,318 450,316 448,314 447,313 443,313 443,315 445,316 447,315 449,316 450,317 450,319 450,320 448,323 448,324 447,326 445,326 441,325 442,326 444,327 445,328 445,329 446,330 446,332 446,333 445,334 444,335 445,336 445,337 445,338 444,339 443,339 441,341 440,342 439,343 438,344 437,345 439,346 440,347 442,349 443,351 444,351 445,352 447,351 447,350 447,349 447,347 448,346 449,346 450,346 452,347 456,365 457,369 457,370 456,371 456,372 455,372 454,372 452,373 451,374 450,375 449,375 448,375 447,376 446,376 445,377 444,380 443,385 442,388 439,388 435,392 434,394 434,395 434,406 437,419 439,424 443,429 444,431 446,435 447,436 449,437 450,439 448,438 445,435 444,433 442,430 441,430 440,430 436,429 435,429 434,429 433,429 432,428 432,427 432,426 431,426 431,425 431,424 431,422 430,422 429,422 428,423 427,423 426,423 425,423 424,423 423,423 422,423 421,424 420,424 419,425 418,424 417,423 416,422 416,421 415,421 411,421 410,421 408,420 407,420 406,420 405,420 404,420 403,419 402,419 401,419 401,418 399,415 398,413 395,411 391,408 386,405 385,405 384,404 383,402 383,401 383,400 382,398 380,397 372,392 369,390 362,387 362,383 361,379 361,378 361,376 363,371 364,369 364,368 364,367 363,364 362,361 362,359 362,357 361,357 361,356 360,355 358,353 356,346 356,344 355,342 356,341 360,339 346,333 346,332 339,316 337,310 337,307 338,304 338,303 334,297 333,296 333,295 332,295 331,293 331,292 330,288 330,287 331,285 331,284 331,283 330,282 329,280 327,277 324,272 324,271 321,269 318,265 317,264 316,264 316,263 317,262 317,260 316,259 315,257 315,256 314,256 313,255 312,254 309,252 307,251 305,251 303,252 302,254 302,256 301,258 300,258 299,259 298,261 299,262 299,264 298,265 296,264 293,259 293,255 292,254 291,252 291,251 291,250 292,249 293,248 295,248 296,248 297,248 298,248 299,247 300,246 300,244 301,244 302,244 304,244 305,245 306,244 308,244 311,243 312,243 318,244 319,245 320,244 321,243 322,243 323,241 324,240 326,240 328,238 330,236 332,235 333,235 335,235 336,235 338,235 338,236 339,236 340,235 341,235 342,233 342,232 342,230 343,227 343,226 346,224 346,223 347,223 346,223 345,224 344,224 343,224 343,223 342,223 342,222 340,219 340,217 339,216 338,216 337,216 337,215 336,215 336,214 337,213 341,207 368,204 383,204 385,204 386,204 388,202 389,202 389,201 390,201 391,201 392,202 393,202 394,203 395,203 401,201 403,201 404,201 406,207 406,208 407,209 408,209 409,209 411,209 413,209 412,209 412,207 411,207 413,207 415,208 416,208 417,205 418,206 419,205 420,205 421,206 421,205 421,203 422,204 424,204 432,204 434,205 435,205 436,205 437,206 439,206 440,207 440,208 440,209 438,211 437,212 437,213 437,214 438,214 446,220 456,226 458,226 462,226 467,226 469,226ZM449,344 448,341 448,337 448,334 451,333 450,334 449,336 449,338 449,340 449,343 449,345 449,344ZM519,317 519,315 520,313 522,312 523,313 522,314 519,317Z"], ["Estelí", 167, 207, "M200,225 196,230 195,232 195,233 194,234 193,234 192,235 189,235 188,236 186,237 185,238 183,241 182,245 169,241 166,240 165,238 165,237 165,236 167,232 168,229 167,226 166,225 165,224 162,220 160,218 160,217 158,217 153,218 146,220 143,221 142,221 140,220 139,220 137,220 136,220 134,220 133,214 133,211 134,210 135,209 144,201 146,198 147,196 151,189 155,186 158,185 159,186 161,186 165,188 169,188 178,185 183,185 185,185 186,186 187,188 188,190 187,191 186,193 186,195 186,197 187,201 185,205 186,207 185,208 184,210 185,212 185,213 193,220 198,223 200,225Z"], ["Granada", 213, 344, "M226,311 226,313 226,315 227,316 228,317 230,317 233,320 238,327 246,327 260,364 221,364 218,365 213,366 211,365 211,364 210,364 209,364 209,365 207,368 206,370 203,371 203,372 202,372 199,371 197,369 197,368 197,367 197,363 198,362 200,360 200,359 200,358 200,356 199,354 200,351 202,347 202,346 204,342 205,340 206,339 210,331 214,322 213,321 210,317 219,313 222,311 223,310 224,310 226,311Z"], ["Jinotega", 258, 158, "M306,72 308,71 312,67 313,66 314,66 314,67 315,67 315,68 315,69 315,70 314,71 314,72 314,73 314,74 314,75 314,76 316,77 317,78 318,78 318,79 318,80 318,81 317,83 317,85 317,86 316,87 316,88 316,89 318,92 320,93 321,95 322,95 323,96 332,96 332,98 332,100 330,112 329,117 330,120 330,121 329,123 323,134 310,154 309,154 299,150 298,150 285,158 277,159 276,159 276,160 275,163 274,164 273,165 272,166 272,167 273,169 274,170 274,171 274,172 273,175 273,177 273,178 273,179 273,180 271,180 266,184 262,187 262,188 262,192 256,195 254,196 251,196 249,197 248,199 246,201 244,204 237,213 233,216 232,217 227,221 221,226 219,228 218,228 216,228 212,228 211,228 211,229 209,230 206,227 204,226 202,225 200,225 198,223 193,220 185,213 185,212 184,210 185,208 186,207 185,205 187,201 186,197 186,195 186,193 187,191 188,190 191,186 193,184 195,184 196,184 198,185 199,183 203,180 204,179 205,178 206,178 207,179 208,178 214,178 215,178 217,179 217,180 218,180 220,180 221,179 222,177 225,175 227,174 228,173 228,167 228,164 229,162 232,157 232,156 233,155 233,150 233,148 234,147 237,145 238,145 239,143 239,141 238,140 237,140 237,139 237,137 238,134 238,132 239,131 240,131 242,131 243,131 245,129 246,129 247,129 247,128 251,127 252,126 253,124 255,123 256,123 258,123 260,122 261,121 261,119 261,118 265,117 267,116 270,114 271,113 272,111 273,109 274,106 275,104 276,103 277,102 278,102 279,102 280,101 280,100 281,99 282,99 285,97 286,97 290,97 292,97 295,96 297,95 298,93 298,91 297,89 295,87 293,86 296,84 296,83 296,82 296,81 299,79 299,78 299,73 300,70 301,68 302,69 304,71 306,72Z"], ["León", 135, 289, "M140,331 138,329 134,322 130,313 129,311 126,309 105,297 103,295 98,292 94,289 87,285 87,283 88,285 90,286 92,287 95,287 92,285 95,283 100,283 102,282 103,281 104,281 110,275 112,272 113,270 113,269 115,267 118,265 120,262 123,261 125,259 126,256 127,255 128,255 135,254 137,253 138,253 140,252 141,249 141,246 140,234 139,231 138,229 135,224 134,220 136,220 137,220 139,220 140,220 142,221 143,221 146,220 153,218 158,217 160,217 160,218 162,220 165,224 166,225 167,226 168,229 167,232 165,236 165,237 165,238 166,240 169,241 182,245 182,247 181,258 180,267 176,269 174,270 173,272 173,273 173,274 173,275 172,276 172,278 172,279 173,280 173,281 174,281 174,282 174,283 174,284 163,293 156,300 155,302 155,304 155,311 155,312 156,312 156,313 157,313 157,315 156,318 154,320 150,323 149,324 147,323 146,323 145,323 143,323 142,323 142,324 141,324 141,325 142,325 142,327 143,327 143,328 143,329 142,330 140,331Z"], ["Madriz", 167, 179, "M133,202 134,202 135,200 136,199 136,197 136,195 135,194 135,193 134,192 133,192 132,191 132,189 134,186 134,185 131,172 131,171 131,167 131,166 131,165 130,164 131,164 131,163 132,163 132,162 135,162 142,163 144,166 144,167 145,168 147,169 148,170 150,170 151,171 152,171 154,170 156,169 157,169 164,169 170,171 174,171 178,170 179,170 181,171 183,172 186,173 187,172 188,169 188,168 191,167 193,167 196,170 197,170 198,172 201,176 204,179 203,180 199,183 198,185 196,184 195,184 193,184 191,186 188,190 187,188 186,186 185,185 183,185 178,185 169,188 165,188 161,186 159,186 158,185 155,186 151,189 147,196 146,198 144,201 135,209 136,206 136,205 136,204 136,203 135,203 133,202Z"], ["Managua", 184, 301, "M157,355 156,354 153,348 152,347 151,346 148,343 146,341 145,338 144,336 144,335 143,334 140,332 140,331 142,330 143,329 143,328 143,327 142,327 142,325 141,325 141,324 142,324 142,323 143,323 145,323 146,323 147,323 149,324 150,323 154,320 156,318 157,315 157,313 156,313 156,312 155,312 155,311 155,304 155,302 156,300 163,293 174,284 174,283 174,282 174,281 173,281 173,280 172,279 172,278 172,276 173,275 173,274 173,273 173,272 174,270 176,269 180,267 198,270 199,271 201,272 203,274 204,275 205,276 211,278 213,278 212,280 213,283 213,285 214,286 215,288 218,291 218,292 218,294 218,295 218,296 219,297 228,305 228,306 226,308 226,311 224,310 223,310 222,311 219,313 210,317 208,316 207,316 205,316 202,318 199,318 197,319 190,325 191,327 192,328 193,329 193,330 193,332 192,334 191,334 190,335 189,336 188,336 187,335 186,335 183,333 180,336 179,338 173,343 171,346 170,347 167,349 166,350 165,351 164,352 162,352 161,352 160,353 157,355Z"], ["Masaya", 197, 332, "M210,317 213,321 214,322 210,331 206,339 205,340 204,342 202,346 201,346 196,344 194,342 191,341 182,337 180,336 183,333 186,335 187,335 188,336 189,336 190,335 191,334 192,334 193,332 193,330 193,329 192,328 191,327 190,325 197,319 199,318 202,318 205,316 207,316 208,316 210,317Z"], ["Matagalpa", 263, 227, "M284,265 285,262 284,262 282,261 280,260 277,259 276,259 276,258 275,257 274,256 273,256 272,256 271,256 271,257 271,258 270,258 269,258 269,259 268,259 267,259 266,259 260,259 259,259 259,260 257,262 257,263 256,263 254,263 253,263 252,263 250,264 249,264 248,265 247,265 246,265 245,265 243,264 225,268 223,269 222,272 217,275 216,276 213,278 211,278 205,276 204,275 203,274 201,272 199,271 198,270 180,267 181,258 182,247 182,245 183,241 185,238 186,237 188,236 189,235 192,235 193,234 194,234 195,233 195,232 196,230 200,225 202,225 204,226 206,227 209,230 211,229 211,228 212,228 216,228 218,228 219,228 221,226 227,221 232,217 233,216 237,213 244,204 246,201 248,199 249,197 251,196 254,196 256,195 262,192 264,196 269,203 271,205 273,206 274,206 277,209 278,209 279,209 280,209 281,210 282,210 283,211 283,212 285,212 285,213 288,215 290,215 292,214 295,213 296,212 297,211 299,208 300,205 301,203 302,201 305,200 308,199 315,200 317,199 318,199 327,191 328,191 329,192 339,205 341,207 337,213 336,214 336,215 337,215 337,216 338,216 339,216 340,217 340,219 342,222 342,223 343,223 343,224 344,224 345,224 346,223 347,223 346,223 346,224 343,226 343,227 342,230 342,232 342,233 341,235 340,235 339,236 338,236 338,235 336,235 335,235 333,235 332,235 330,236 328,238 326,240 324,240 323,241 322,243 321,243 320,244 319,245 318,244 312,243 311,243 308,244 306,244 305,245 304,244 302,244 301,244 300,244 300,246 299,247 298,248 297,248 296,248 295,248 293,248 292,249 291,250 291,251 291,252 292,254 293,255 293,259 296,264 296,265 296,266 296,267 295,268 294,267 293,267 292,266 292,267 292,268 291,267 288,264 286,264 285,265 284,265Z"], ["Nueva Segovia", 183, 156, "M208,122 208,123 207,125 207,128 214,133 217,136 219,137 220,137 221,136 222,136 225,137 226,139 227,141 228,143 231,144 233,144 235,144 237,145 234,147 233,148 233,150 233,155 232,156 232,157 229,162 228,164 228,167 228,173 227,174 225,175 222,177 221,179 220,180 218,180 217,180 217,179 215,178 214,178 208,178 207,179 206,178 205,178 204,179 201,176 198,172 197,170 196,170 193,167 191,167 188,168 188,169 187,172 186,173 183,172 181,171 179,170 178,170 174,171 170,171 164,169 157,169 156,169 154,170 152,171 151,171 150,170 148,170 147,169 145,168 144,167 144,166 142,163 135,162 132,162 132,163 131,163 131,164 130,164 129,164 129,163 129,157 129,156 129,154 130,153 131,152 134,151 136,151 140,152 149,150 153,150 157,152 158,152 160,152 161,151 163,151 165,152 165,153 166,153 167,153 172,153 174,152 176,152 177,150 178,149 179,146 180,143 187,136 191,131 192,130 193,130 194,129 196,128 196,127 197,126 197,125 198,124 200,123 208,122Z"], ["Rivas", 235, 398, "M290,428 286,427 272,422 262,418 258,416 255,414 252,412 249,413 246,417 244,421 241,425 236,423 234,423 232,422 232,420 231,417 229,414 218,402 217,401 216,401 215,400 214,399 211,398 209,397 205,393 203,392 199,388 194,385 193,384 193,383 192,381 195,375 195,374 196,374 199,371 202,372 203,372 203,371 206,370 207,368 209,365 209,364 210,364 211,364 211,365 213,366 218,365 221,364 260,364 304,369 279,418 283,422 293,426 298,428 312,433 321,436 327,439 325,440 322,439 305,433 290,428Z"], ["Río San Juan", 366, 416, "M400,456 399,455 397,453 396,453 396,452 397,451 399,450 398,448 396,446 394,445 393,444 392,444 387,442 386,441 386,440 385,438 384,438 384,436 384,435 383,434 382,435 376,438 375,438 374,438 373,438 372,437 371,437 369,434 368,434 368,433 367,433 361,431 359,430 357,430 355,430 351,427 349,426 346,427 338,432 327,439 321,436 312,433 298,428 293,426 283,422 279,418 304,369 306,366 307,366 307,365 309,364 311,363 312,363 312,362 313,363 314,363 316,362 316,361 317,361 317,360 318,359 319,358 319,357 320,357 321,354 326,353 328,352 335,346 335,345 336,345 337,345 344,345 346,345 347,345 348,345 350,345 351,345 352,345 356,346 358,353 360,355 361,356 361,357 362,357 362,359 362,361 363,364 364,367 364,368 364,369 363,371 361,376 361,378 361,379 362,383 362,387 369,390 372,392 380,397 382,398 383,400 383,401 383,402 384,404 385,405 386,405 391,408 395,411 398,413 399,415 401,418 401,419 402,419 403,419 404,420 405,420 406,420 407,420 408,420 410,421 411,421 415,421 416,421 416,422 417,423 418,424 419,425 420,424 421,424 422,423 423,423 424,423 425,423 426,423 427,423 428,423 429,422 430,422 431,422 431,424 431,425 431,426 432,426 432,427 432,428 433,429 434,429 435,429 436,429 440,430 441,430 442,430 444,433 445,435 448,438 450,439 450,441 452,441 452,440 453,440 453,442 454,442 454,443 454,444 455,445 455,447 456,450 455,453 452,455 445,457 444,457 437,459 435,462 432,461 431,462 430,463 429,463 428,463 427,462 421,457 420,456 419,455 418,455 416,456 415,456 412,458 411,456 410,456 409,457 408,457 406,455 404,455 403,455 401,455 400,456Z"]]
 const host=document.createElement('div')
 $('#cobertura').before(host)
 const root=host.attachShadow({mode:'open'})
 const css=new CSSStyleSheet()
 css.replaceSync(`
 *{box-sizing:border-box}
 section{display:grid;grid-template-columns:42% 58%;align-items:center;padding:5vw 6vw;color:#faf9f3;background:radial-gradient(ellipse at 72% 44%,#393b3d,transparent 53%),#16171a;font:inherit}
 small{color:#ffc326;letter-spacing:.18em;font-size:12px;font-weight:700}
 h2{font-size:clamp(38px,5.3vw,100px);line-height:.99;letter-spacing:-.055em;margin:24px 0}
 p{line-height:1.5;color:#c7c8ca;max-width:360px}
 select,a{font:inherit;font-weight:600;border-radius:9px;padding:15px 18px;display:block;width:min(100%,355px);box-sizing:border-box}
 select{background:#242629;color:white;border:1px solid #ffffff42;cursor:pointer;margin:26px 0 12px}
 a{background:#ffc326;color:#151619;text-decoration:none;display:flex;justify-content:space-between}
 a:hover{background:#ffda6b}
 figure{margin:0;background-image:radial-gradient(#ffffff20 1px,transparent 1px);background-size:18px 18px}
 svg{width:100%;display:block;filter:drop-shadow(0 22px 15px #0008)}
 path{fill:#51565b;stroke:#909397;stroke-width:.85;cursor:pointer;transition:transform .35s,fill .3s}
 .base path{fill:#282b30;stroke:#151619;pointer-events:none}
 .on path{fill:#ffbf18;stroke:#ffe28c;transform:translateY(-8px)}
 circle{fill:#ffcc37;stroke:#141619;stroke-width:2;pointer-events:none}
 .on circle{fill:white;transform:translateY(-8px)}
 figcaption{text-align:center;color:#ccc;font-size:13px;padding:16px}
 @media(max-width:760px){section{display:flex;flex-direction:column;padding:42px 6vw;align-items:stretch}h2{font-size:42px;margin:12px 0}figure{margin-top:15px}select,a{width:100%;margin-top:8px;padding:12px}}
 @media(prefers-reduced-motion:reduce){path{transition:none}}`)
 root.adoptedStyleSheets=[css]
 const shapes=regions.map(([n,x,y,d],i)=>'<g data-i="'+i+'"><title>'+n+'</title><path d="'+d+'"/><circle cx="'+x+'" cy="'+y+'" r="4"/></g>').join('')
 root.innerHTML='<section><div><small></small><h2></h2><p></p><select>'+regions.map(([n])=>'<option>'+n+'</option>').join('')+'</select><a href="#cotizar"></a></div><figure><svg viewBox="0 0 540 456" aria-hidden="true"><g transform="translate(0 18) scale(1 .92)"><g class="base" transform="translate(0 10)">'+shapes.replace(/<circle[^>]+>/g,'')+'</g><g class="top">'+shapes+'</g></g></svg><figcaption></figcaption></figure></section>'
 const el=q=>root.querySelector(q),sel=el('select')
 let chosen=regions.findIndex(r=>r[0]==='Managua')
 function show(i){
  sel.selectedIndex=i
  root.querySelectorAll('.top g').forEach((g,j)=>g.classList.toggle('on',j===i))
  el('figcaption').textContent='●   '+regions[i][0]+(regions[i][0]==='Managua'?t('   /   Oficina central','   /   Head office'):'')
 }
 function selectRegion(i){
  chosen=i
  show(i)
  syncLocation()
 }
 sel.onchange=()=>selectRegion(sel.selectedIndex)
 root.querySelectorAll('.top g').forEach((g,i)=>{
  g.onpointerenter=e=>{if(e.pointerType==='mouse')show(i)}
  g.onclick=()=>selectRegion(i)
 })
 el('svg').onpointerleave=()=>show(chosen)
 el('a').onclick=syncLocation
 function syncLocation(){
  const input=$('#cot-lugar')
  if(input&&(!input.value||regions.some(r=>r[0]===input.value))){
   Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(input,regions[chosen][0])
   input.dispatchEvent(new Event('input',{bubbles:true}))
  }
 }
 function language(){
  el('small').textContent=t('SICSA   /   COBERTURA','SICSA   /   COVERAGE')
  el('h2').innerHTML=t('Dónde<br>trabajamos.','Where<br>we work.')
  el('p').textContent=t('Selecciona el departamento o la región donde quieres realizar tu obra.','Select the department or region for your project.')
  sel.setAttribute('aria-label',t('Ubicación de la obra','Project location'))
  el('a').innerHTML=t('Cotizar en esta zona','Request a quote')+'<span>→</span>'
  show(chosen)
 }
 language()
 new MutationObserver(language).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
}

function serviciosInmersivos(){
 const deck=$('#servicios .serviceDeck')
 if(!deck)return
 const css=new CSSStyleSheet()
 css.replaceSync(`
 #servicios .serviceDeck{position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:center;min-height:clamp(540px,76svh,900px);border-radius:18px;background:#151619;color:#fff;padding:4vw}
 #servicios .serviceDeck figure{display:none}
 #servicios .scenePhoto,#servicios .serviceDeck:before{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;opacity:0;scale:1;translate:none;transform:scale(1.07);transition:opacity .65s,transform 1.4s}
 #servicios .scenePhoto.active{opacity:1;transform:scale(1)}
 #servicios .serviceDeck:before{content:'';opacity:1;z-index:-1;background:linear-gradient(90deg,#090b0ff5,#090b0fbb 39%,#090b0f12 92%)}
 #servicios .serviceList{width:min(640px,60%);position:relative}
 #servicios .serviceSwitch{display:flex;align-items:center;gap:16px;width:100%;text-align:left;font-size:clamp(24px,3vw,56px);letter-spacing:-.045em;line-height:1.07;color:#fff;background:transparent;padding:22px 0;border:none;cursor:pointer}
 #servicios .serviceSwitch svg{margin-left:auto;flex:none}
 #servicios .serviceSwitch small{font:14px monospace;letter-spacing:0}
 #servicios .serviceSwitch[aria-expanded=true]{color:#ffc326}
 #servicios .serviceList>div{border-top:1px solid #ffffff52;background:none}
 #servicios .serviceList p{color:#eee;max-width:410px;line-height:1.5;margin:0 0 18px}
 #servicios .serviceActions{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:22px}
 #servicios .serviceActions a{display:inline-flex;gap:6px;color:white;text-decoration:none;border:1px solid #ffffff70;padding:9px 14px;border-radius:32px;font-size:14px}
 #servicios .serviceActions a:hover{color:#ffc326}
 @media(max-width:760px){#servicios .serviceDeck{padding:185px 20px 25px;align-items:end}#servicios .serviceList{width:100%}#servicios .serviceDeck:before{background:linear-gradient(0deg,#101115 5%,#101115e8 50%,#10111511)}#servicios .serviceSwitch{padding:16px 0;font-size:23px}}
 @media(prefers-reduced-motion:reduce){#servicios .scenePhoto{transition:none}}
 `)
 document.adoptedStyleSheets=[...document.adoptedStyleSheets,css]
 const buttons=Array.from(deck.querySelectorAll('.serviceSwitch'))
 const images=['asfalto-5','plazas-3','fondo-suelo'].map((name,i)=>{
  const img=new Image()
  img.alt=''
  img.loading='lazy'
  img.className='scenePhoto'
  img.src='./assets/'+name+'.webp'
  deck.prepend(img)
  return img
 })
 function paint(){images.forEach((img,i)=>img.classList.toggle('active',buttons[i].getAttribute('aria-expanded')==='true'))}
 let timer
 buttons.forEach(btn=>{
  btn.onpointerenter=e=>{
   if(e.pointerType==='mouse')timer=setTimeout(()=>{if(btn.getAttribute('aria-expanded')!=='true')btn.click()},160)
  }
  btn.onpointerleave=()=>clearTimeout(timer)
  new MutationObserver(paint).observe(btn,{attributes:true,attributeFilter:['aria-expanded']})
 })
 paint()
}

function cotizador(){
 const form=$('#cotizar form'),msg=$('#cot-msg')
 if(!form||!msg)return
 const style=new CSSStyleSheet()
 style.replaceSync(`
 #cotizar .quoteGrid{align-items:start;gap:clamp(22px,4vw,72px)}
 #cotizar .picks button{position:relative;isolation:isolate;overflow:hidden;min-height:clamp(86px,8vw,145px);padding:13px;align-items:flex-end;border-radius:12px;background:#121316;color:white;font-size:clamp(14px,1.24vw,23px);font-weight:650}
 #cotizar .picks img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;transition:transform .5s}
 #cotizar .picks button:hover img{transform:scale(1.07)}
 #cotizar .picks button:after{content:'';position:absolute;inset:0;background:linear-gradient(0deg,#050608ee,transparent 120%);z-index:-1}
 #cotizar .picks button[aria-pressed=true]{box-shadow:inset 0 0 0 2px #ffc326;color:#ffc326}
 #cotizar .picks b{position:absolute;right:9px;top:9px;background:#111b;border:1px solid #fff7;width:25px;height:25px;display:grid;place-items:center;border-radius:50%;margin:0}
 #cotizar .picks button[aria-pressed=true] b{background:#ffc326;color:#111;border:none}
 #cotizar .dims{display:grid;grid-template-columns:1fr 1fr;gap:12px;min-width:0}
 #cotizar .dims>*{min-width:0}
 #cotizar .dims output{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:10px;color:#ffc326;font-size:15px;padding:13px;background:#ffc3260c;border-radius:8px}
 #cotizar .dims output{flex-wrap:wrap}
 #cotizar .isWrong :is(input,textarea,select),#cotizar :is(input,textarea,select).isWrong{outline:1px solid #ff6b5a;outline-offset:2px}
 #cotizar label.isWrong>span{color:#ff8a7a}
 #cotizar .dims strong{font-size:20px;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
 #cotizar .dims small{flex-basis:100%;text-align:right;color:#ffc326b3;font:13px/1.3 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.02em}
 #cotizar .dims small:empty{display:none}
 #cotizar .dims .srOnly{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
 #cotizar .dims input{min-width:0}
 @media(max-width:620px){#cotizar .picks button{padding:9px;min-height:108px}#cotizar .picks button span{overflow-wrap:anywhere}}
 @media(prefers-reduced-motion:reduce){#cotizar .picks img{transition:none}}`)
 document.adoptedStyleSheets=[...document.adoptedStyleSheets,style]
 const panel=document.createElement('div')
 panel.className='dims'
 panel.innerHTML='<label><span></span><input type="number" step="any" min="0.001" max="1000000" inputmode="decimal" placeholder="100"></label><label><span></span><input type="number" step="any" min="0.001" max="1000000" inputmode="decimal" placeholder="6"></label><output aria-live="polite"><span></span><strong aria-hidden="true"></strong><small aria-hidden="true"></small><i class="srOnly"></i></output>'
 msg.closest('label').before(panel)
 const [a,b]=panel.querySelectorAll('input')
 let line='',shown=0,count=0
 // varas cuadradas y manzanas: 1 vara = 0,8359 m; 1 manzana = 10 000 varas²
 const V2=.8359*.8359,MZ=V2*10000
 const strong=panel.querySelector('strong'),small=panel.querySelector('small'),said=panel.querySelector('.srOnly')
 const num=(v,d)=>v.toLocaleString(t('es-NI','en-US'),{maximumFractionDigits:d})
 function countTo(v,final){
  cancelAnimationFrame(count)
  if(!v||matchMedia(window.sicsaMotion.reduce).matches){shown=v||0;strong.textContent=final;return}
  const from=shown,t0=performance.now()
  const step=now=>{
   const k=Math.min(1,(now-t0)/420),e=1-Math.pow(1-k,3)
   shown=from+(v-from)*e
   strong.textContent=k<1?num(shown,shown<100?2:0)+' m²':final
   if(k<1)count=requestAnimationFrame(step)
  }
  count=requestAnimationFrame(step)
 }
 function update(){
  const labels=[t('Largo (m)','Length (m)'),t('Ancho (m)','Width (m)'),t('Área aproximada','Approximate area')]
  panel.querySelectorAll('span').forEach((s,i)=>s.textContent=labels[i])
  const valid=a.validity.valid&&b.validity.valid
  const area=valid&&a.valueAsNumber*b.valueAsNumber
  const result=area?area.toLocaleString(t('es-NI','en-US'),{maximumFractionDigits:6})+' m²':'—'
  const extra=area?'≈ '+num(area/V2,1)+' v²  ·  '+num(area/MZ,area/MZ<1?3:2)+' mz':''
  if(strong.textContent!==result)countTo(area,result)
  small.textContent=extra
  said.textContent=area?result+(extra?' '+extra.replace('v²',t('varas cuadradas','square varas')).replace('mz',t('manzanas','manzanas')):''):''
  const detail=area?a.value+' m × '+b.value+' m ≈ '+result+' ('+extra+')':valid&&a.value?labels[0]+' · '+a.value:valid&&b.value?labels[1]+' · '+b.value:''
  const next=detail?t('Medidas','Dimensions')+' · '+detail:''
  const rest=line&&msg.value.startsWith(line)?msg.value.slice(line.length).replace(/^\n/,''):msg.value
  const value=[next,rest].filter(Boolean).join('\n')
  a.setCustomValidity('')
  if(value.length>msg.maxLength){a.setCustomValidity(t('Acorta el mensaje para incluir las medidas.','Shorten the message to include dimensions.'));return}
  line=next
  if(msg.value!==value){
   Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(msg,value)
   msg.dispatchEvent(new Event('input',{bubbles:true}))
  }
 }
 panel.oninput=()=>{a.setCustomValidity('');update()}
 form.addEventListener('invalid',e=>{
  const field=e.target.closest('label')||e.target
  field.classList.remove('isWrong');void field.offsetWidth;field.classList.add('isWrong')
  if(!matchMedia(window.sicsaMotion.reduce).matches)field.animate([{translate:'0 0'},{translate:'-7px 0'},{translate:'6px 0'},{translate:'-4px 0'},{translate:'2px 0'},{translate:'0 0'}],{duration:380,easing:'ease-out'})
  e.target.addEventListener('input',()=>field.classList.remove('isWrong'),{once:true})
 },true)
 msg.addEventListener('input',()=>{if(a.validity.customError){a.setCustomValidity('');update()}})
 new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 update()
}

function cierre(){
 // Última escena antes del pie: la misma carretera de la portada cierra el recorrido.
 const footer=$('#contacto')
 if(!footer)return
 const host=document.createElement('div')
 host.id='cierre'
 footer.before(host)
 const wordmark=footer.querySelector(':scope > div[aria-hidden="true"].absolute')
 if(wordmark)wordmark.style.display='none'
 const root=host.attachShadow({mode:'open'})
 const style=new CSSStyleSheet()
 style.replaceSync(`
 :host{display:block;height:190svh;background:#101115}
 section{position:sticky;top:0;height:100svh;overflow:hidden;color:white;background:#151619}
 img,.shade{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:72% 50%;transform-origin:72% 48%}
 .shade{background:linear-gradient(90deg,#070b13cc,#070b1355 55%,transparent 83%),linear-gradient(0deg,#090a0ef0,transparent 55%,#090a0e66)}
 article{position:absolute;left:7%;top:44%;transform:translateY(-50%);width:86%;max-width:1100px}
 small,dl{font-family:"IBM Plex Mono",ui-monospace,monospace}
 small{display:flex;align-items:center;gap:16px;color:#ffc326;font-size:clamp(11px,.95vw,15px);letter-spacing:.19em;font-weight:500}
 small:before{content:'';background:currentColor;width:48px;height:2px}
 h2{font-size:min(10vw,17vh);line-height:.91;letter-spacing:-.065em;margin:4vh 0 3vh;font-weight:700}
 b{display:block;color:#ffc326}
 p{margin:0 0 4vh;max-width:34ch;font-size:clamp(16px,1.3vw,21px);line-height:1.45;color:#ffffffc4}
 .acts{display:flex;flex-wrap:wrap;align-items:center;gap:14px 28px}
 a{color:inherit;text-decoration:none;font-weight:650;font-size:clamp(15px,1.2vw,20px)}
 .main{display:inline-flex;align-items:center;gap:32px;border-radius:9px;background:#ffc326;color:#151619;padding:16px 24px;transition:background .2s}
 .main:hover{background:#ffda74}
 .wa{display:inline-flex;align-items:center;gap:10px;padding:12px 0;border-bottom:1px solid #ffffff55;transition:border-color .2s,color .2s}
 .wa:hover{color:#ffc326;border-color:#ffc326}
 a:focus-visible{outline:2px solid #ffc326;outline-offset:4px}
 aside{position:absolute;bottom:max(96px,7%);left:7%;width:86%;border-bottom:1px solid #ffffff40;padding-bottom:16px}
 dl{display:flex;flex-wrap:wrap;gap:8px 48px;margin:0;font-size:clamp(11px,.9vw,14px);letter-spacing:.16em;text-transform:uppercase}
 dl div{display:flex;gap:12px;align-items:baseline}
 dt{color:#ffc326;font-weight:500}
 dd{margin:0;color:#ffffffb3}
 i{position:absolute;bottom:-1px;left:0;width:100%;height:2px;background:#ffc326;transform-origin:left}
 @media(max-width:700px){article{top:40%}h2{font-size:12.5vw}p{font-size:16px}dl{gap:6px 24px}dl div:nth-child(3){display:none}}
 @media(max-height:600px){aside{display:none}article{top:42%}h2{font-size:13vh;margin:2vh 0}p{display:none}}
 @media(prefers-reduced-motion:reduce){:host{height:100svh}}
 `)
 root.adoptedStyleSheets=[style]
 root.innerHTML='<section aria-labelledby="cierre-h"><img alt="" loading="lazy" src="./assets/carretera.webp"><div class="shade"></div><article><small>SICSA &nbsp; / &nbsp; NICARAGUA</small><h2 id="cierre-h"></h2><p class="lede"></p><div class="acts"><a class="main" href="#cotizar"></a><a class="wa" target="_blank" rel="noopener noreferrer"></a></div></article><aside><dl></dl><i></i></aside></section>'
 const q=s=>root.querySelector(s)
 function language(){
  q('h2').innerHTML=t('Construyamos<b>juntos.</b>',"Let’s build<b>together.</b>")
  q('.lede').textContent=t('Cuéntanos qué quieres construir y dónde. Desde Managua atendemos obras en todo el país.','Tell us what you want to build and where. From Managua we take on projects across the country.')
  q('.main').innerHTML=t('Cotiza tu proyecto','Request a quote')+' <span aria-hidden="true">→</span>'
  q('.wa').href='https://wa.me/50587912024?text='+encodeURIComponent(t('Hola, me gustaría recibir información sobre un proyecto con SICSA.','Hello, I would like information about a project with SICSA.'))
  q('.wa').innerHTML='WhatsApp +505 8791 2024 <span aria-hidden="true">↗</span>'
  const facts=[[t('+50 obras','50+ projects'),t('entregadas','delivered')],[t('Desde 1990','Since 1990'),t('ingenieros constructores','engineers and builders')],['Managua',t('obras en todo el país','projects nationwide')]]
  q('dl').innerHTML=facts.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')
 }
 language()
 new MutationObserver(language).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 const calm=matchMedia('(prefers-reduced-motion: reduce)')
 let raf=0
 function draw(){
  raf=0
  const box=host.getBoundingClientRect()
  if(box.bottom<0||box.top>innerHeight)return
  const p=calm.matches?1:clamp(-box.top/Math.max(1,box.height-q('section').offsetHeight))
  const k=p*p*(3-2*p)
  q('img').style.transform='scale('+(calm.matches?1:1+.4*k)+')'
  q('article').style.transform='translateY('+(-42-k*8)+'%)'
  q('b').style.opacity=.3+k*.7
  q('.acts').style.transform='translateY('+(1-k)*18+'px)'
  q('i').style.transform='scaleX('+p+')'
 }
 function request(){if(!raf)raf=requestAnimationFrame(draw)}
 addEventListener('scroll',request,{passive:true})
 addEventListener('resize',request)
 calm.addEventListener('change',request)
 draw()
}

// Draw the crane in the existing intro. React owns dismissal and reduced motion.
function introSicsa(){
 const mask=document.getElementById('sicsa-intro')
 if(!mask)return
 const svg=mask.ownerSVGElement,stage=svg.parentElement
 const word=mask.querySelector('text'),group=word.parentElement
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 if(!ctx)return
 Object.assign(canvas.style,{position:'absolute',inset:'0',width:'100%',height:'100%',background:'transparent'})
 stage.append(canvas)
 svg.style.visibility='hidden'
 stage.style.background='#16171a'
 const gold='#ffc326',pi=Math.PI
 const ease=(v,a,b)=>.5-.5*Math.cos(pi*clamp((v-a)/(b-a)))
 function rect(x,y,w,h,c,r=0){
  ctx.fillStyle=c
  if(!r)return ctx.fillRect(x,y,w,h)
  ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()
 }
 function dot(x,y,r,c){
  ctx.beginPath();ctx.arc(x,y,r,0,2*pi);ctx.fillStyle=c;ctx.fill()
 }
 function path(points,c,line=0){
  ctx.beginPath()
  for(let i=0;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1])
  if(line){ctx.strokeStyle=c;ctx.lineWidth=line;ctx.stroke()}
  else{ctx.fillStyle=c;ctx.fill()}
 }
 function grad(x,y,X,Y,...colors){
  const g=ctx.createLinearGradient(x,y,X,Y)
  colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g
 }
 function local(x,y,angle,action){
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);action();ctx.restore()
 }

 function label(str,x,y,size,color){
  ctx.textAlign='center';ctx.font='900 '+size+'px "Hanken Grotesk Variable",Arial,sans-serif'
  ctx.fillStyle=color;ctx.fillText(str,x,y,202)
 }
 let photo,begin,backdrop,edges
 const ready=(()=>{const im=new Image();im.src='./assets/grua.webp';return im.decode().then(()=>createImageBitmap(im))})()
 ready.then(img=>{photo=img}).catch(()=>{canvas.remove();svg.style.visibility=''})
 function frame(now){
  if(!stage.isConnected||!canvas.isConnected){photo?.close();return}
  requestAnimationFrame(frame)
  const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio,2)
  if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){
   canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
  }
  ctx.setTransform(d,0,0,d,0,0)
  ctx.globalCompositeOperation='source-over'
  ctx.globalAlpha=1
  rect(0,0,w,h,'#16171a')
  if(!photo)return
  if(!begin)begin=now
  // The original SVG animation supplies the zoom clock, including its power4 ease.
  const zoom=Math.max(1,group.transform.baseVal.numberOfItems && group.transform.baseVal.getItem(0).matrix.a||1)
  const p=zoom>1 ? .8:Math.min(.8,(now-begin)/1500)
  // en pantallas anchas la foto se agranda hasta cubrir el ancho, sin cortar las letras abajo
  const fit=Math.min(Math.max(Math.min(w/1470,h/850),w/1590),h/720)
  const top=h*.5-470*fit
  if(top>0||w>1590*fit){
   if(!backdrop||backdrop.width!==canvas.width||backdrop.height!==canvas.height){
    backdrop=document.createElement('canvas')
    backdrop.width=canvas.width;backdrop.height=canvas.height
    const bg=backdrop.getContext('2d')
    bg.setTransform(d,0,0,d,0,0)
    const scale=Math.max(w/1480,h/810)
    bg.filter='blur(22px) brightness(.58)'
    bg.drawImage(photo,w/2-836*scale,h/2-470*scale,1672*scale,941*scale)
    bg.filter='none'
    bg.globalCompositeOperation='destination-out'
    const edge=Math.min(65,fit*100)
    const mask=bg.createLinearGradient(0,top,0,top+941*fit)
    mask.addColorStop(0,'transparent');mask.addColorStop(edge/(941*fit),'black')
    mask.addColorStop(1-edge/(941*fit),'black');mask.addColorStop(1,'transparent')
    bg.fillStyle=mask;bg.fillRect(0,0,w,h)
    edges=null
    const left=w*.5-795*fit,right=left+1672*fit
    if(left>0||right<w){
     // los lados de la foto se funden con el fondo difuminado, sin borde marcado
     edges=document.createElement('canvas')
     edges.width=canvas.width;edges.height=canvas.height
     const eg=edges.getContext('2d')
     eg.setTransform(d,0,0,d,0,0)
     eg.filter='blur(22px) brightness(.58)'
     eg.drawImage(photo,w/2-836*scale,h/2-470*scale,1672*scale,941*scale)
     eg.filter='none'
     eg.globalCompositeOperation='destination-out'
     const f=Math.min(120,90*fit),side=eg.createLinearGradient(left,0,right,0)
     side.addColorStop(0,'transparent');side.addColorStop(f/(right-left),'black')
     side.addColorStop(1-f/(right-left),'black');side.addColorStop(1,'transparent')
     eg.fillStyle=side;eg.fillRect(Math.max(0,left),0,Math.min(w,right)-Math.max(0,left),h)
    }
   }
   ctx.drawImage(backdrop,0,0,w,h)
  }
  ctx.save()
  ctx.translate(w*.5-795*fit,top)
  ctx.scale(fit,fit)
  ctx.drawImage(photo,0,0,1672,941)
    const drop=ease(p,.035,.62),release=ease(p,.63,.79)
  const x=966+152*(1-drop),y=399+250*drop
  const tilt=.056*Math.cos(p*23)*(1-drop)
  const hook=y-259-170*release
  for(const d of [-10,-6,6,10])path([x+d,140,x+d,hook],'#0e0c0a',3)
  rect(x-37,126,74,23,'#241a11',4)
  rect(x-34,129,68,11,gold)
  rect(x-15,hook-10,30,28,grad(x-15,0,x+15,0,'#663710','#ffc326','#623610'),6)
  dot(x,hook+17,8,'#151412')
  if(release<.35){
   ctx.globalAlpha=1-release/.35
   for(const d of [-54,54])path([x,hook+17,x+d,y-167+d*tilt],'#15100c',4)
   ctx.globalAlpha=1
  }
  function letter(ch,X,Y,rot,lit){
   local(X,Y,rot,()=>{
    for(let i=12;i>0;i--)label(ch,-i*.55,i,246,lit?'#824407':'#353331','center',900,202)
    label(ch,0,0,246,grad(0,-178,0,5,...(lit?['#ffdf76','#ffb300','#e98d04']:['#fffef1','#dedcd2','#99958c'])),'center',900,202)
   })
  }
  for(const [ch,X] of [['S',381],['I',536],['C',725],['A',1182]])letter(ch,X,649,0,false)
  letter('S',x,y,tilt,true)
  rect(0,670,1672,271,grad(0,670,0,941,'#17171700','#100d09c9'))

  ctx.restore()
  if(backdrop&&top>0)ctx.drawImage(backdrop,0,0,w,h)
  if(edges&&w>1590*fit)ctx.drawImage(edges,0,0,w,h)
  const fade=ease(p,.62,.8)
  if(!fade)return
  rect(0,0,w,h,'rgba(22,23,26,'+fade+')')
  const cx=w*.5+(536-795)*fit,cy=top+560*fit
  ctx.translate(cx,cy)
  ctx.scale(zoom,zoom)
  ctx.translate(-cx,-cy)
  ctx.globalCompositeOperation='destination-out'
  ctx.globalAlpha=fade
  for(const [ch,x] of [['S',381],['I',536],['C',725],['S',966],['A',1182]]){
   ctx.save()
   ctx.translate(w*.5+(x-795)*fit,top+649*fit)
   ctx.scale(fit,fit)
   label(ch,0,0,246,'#000')
   ctx.restore()
  }
 }
 frame(performance.now())
}
function start(){
 const hero=$("#inicio")
 if(!hero)return
 observe.disconnect()
 introSicsa()
 mapaCobertura()
 serviciosInmersivos()
 cotizador()
 cierre()
 unlist()
 new MutationObserver(unlist).observe(document.body,{subtree:true,childList:true,characterData:true})
 crossings()
 depth()
 const slot=document.createElement('section')
 slot.id='maquinaria'
 slot.className='rigTour'
 const reduced=matchMedia(window.sicsaMotion.reduce)
 const backdrop=i=>'radial-gradient(ellipse at 50% 40%,color-mix(in srgb,'+equipment[i][9]+' 20%,#27282a),#191a1d 58%,#16171a 94%)'
 const n=equipment.length,wrap=i=>(i%n+n)%n
 slot.innerHTML=`<div class="fleetPin">
  <div class="fleetWash"></div><img class="fleetPhoto" alt=""><div class="fleetRings"></div>
  <div class="fleetTop"><div class="mini"><em></em><span></span></div></div>
  <div class="fleetArc">${equipment.map(d=>'<button type="button" class="fleetRig">'+art(d,true)+'<span class="fleetBack" aria-hidden="true"></span></button>').join('')}</div>
  <span class="fleetNumber" aria-hidden="true"></span>
  <div class="fleetTitle" aria-live="polite"><small></small><h2>${equipment[0][1]}</h2></div>
  <div class="fleetNotes"><h3></h3><p></p></div>
  <div class="fleetActions"><button type="button" class="fleetPrev">${arrow(180)}</button>
   <button type="button" class="fleetExplore"></button>
   <button type="button" class="fleetNext">${arrow(0)}</button>
  </div>
  <div class="fleetSteps">${[0,1,2,3].map(i=>'<button type="button">0'+(i+1)+'</button>').join('')}</div>
  <a class="fleetQuote" href="#cotizar"></a>
 </div>`
 hero.after(slot)
 const pin=slot.firstElementChild,find=s=>slot.querySelector(s)
 const rigs=Array.from(slot.querySelectorAll('.fleetRig'))
 const steps=Array.from(slot.querySelectorAll('.fleetSteps button'))
 const arc=find('.fleetArc'),wash=find('.fleetWash')
 const name=d=>t(d[1],d[2])
 let idx=3,position=idx,target=idx,step=0,visible=false
 let inView=false,raf=0,tween=null,drag=null,timer,paint,auto=true
 const refreshQuote=quotePreview(()=>idx)
 function schedule(){
  if(!raf)raf=requestAnimationFrame(renderFleet)
 }
 // La flota avanza sola solo hasta que la persona elige o toca algo; con movimiento reducido no avanza.
 function hold(){auto=false;clearTimeout(timer)}
 function restart(){
  clearTimeout(timer)
  if(auto&&!reduced.matches&&visible&&inView&&!step&&!drag&&!document.hidden){
   timer=setTimeout(()=>choose(target+1),3200)
  }
 }
 function labels(){
  const d=equipment[idx]
  if(step){
   const photo=find('.fleetPhoto')
   const file='./assets/'+(d[7]==='tierra-1'?'fondo-suelo':d[7])+'.webp'
   if(photo.getAttribute('src')!==file)photo.src=file
  }
  const titles=[t('Maquinaria','Machinery'),t('Función','Function'),t('Ficha','Details'),t('Aplicaciones','Applications')]
  slot.dataset.label=titles[0]
  slot.style.setProperty('--gold',d[9])
  slot.setAttribute('aria-label',titles[0])
  find('.fleetTop span').textContent='SICSA  /  '+titles[0]
  find('.fleetTitle small').textContent=t(d[3],d[4])
  find('.fleetTitle h2').textContent=name(d)
  find('.fleetNumber').textContent=String(idx+1).padStart(2,'0')
  find('.fleetNotes h3').textContent=step===1?t(d[3],d[4]):titles[step]
  find('.fleetNotes p').textContent=step===1?t(d[5],d[6]):step===2?(specs[d[0]]?t(...specs[d[0]]):name(d)):t(...uses[d[0]])
  find('.fleetPrev').setAttribute('aria-label',t('Máquina anterior','Previous machine'))
  find('.fleetNext').setAttribute('aria-label',t('Siguiente máquina','Next machine'))
  find('.fleetExplore').textContent=step?t('Volver a la flota ↑','Back to fleet ↑'):t('Explorar equipo ↓','Explore equipment ↓')
  find('.fleetQuote').textContent=t('Cotizar este equipo ↗','Request a quote ↗')
  steps.forEach((b,i)=>{
   b.setAttribute('aria-label',titles[i])
   b.setAttribute('aria-pressed',step===i)
  })
  rigs.forEach((b,i)=>{
   b.setAttribute('aria-label',name(equipment[i]))
   b.setAttribute('aria-pressed',i===idx)
   b.tabIndex=i===idx&&!step?0:-1
   b.querySelector('.fleetBack').textContent='SICSA  '+String(i+1).padStart(2,'0')+'\n\n'+t(equipment[i][3],equipment[i][4])+'\n'+t(...uses[equipment[i][0]])
  })
 }
 function choose(value){
  const previous=idx
  target=value
  idx=wrap(target)
  if(previous!==idx){
   refreshQuote()
   labels()
   paint?.cancel()
   wash.style.background=backdrop(idx)
   if(!reduced.matches){
    paint=wash.animate([{clipPath:'circle(0% at 50% 40%)'},{clipPath:'circle(110% at 50% 40%)'}],{duration:520,easing:'cubic-bezier(.22,.8,.24,1)'})
    const active=paint
    active.onfinish=()=>{if(active===paint)pin.style.background=backdrop(idx)}
    find('.fleetTitle').animate([{translate:'0 32px',opacity:0},{translate:'0 0',opacity:1}],{duration:460,easing:'ease-out'})
   }else pin.style.background=backdrop(idx)
  }
  if(reduced.matches){position=target;tween=null}
  else tween={start:performance.now(),from:position}
  restart()
  schedule()
 }
 function jump(i){
  const y=slot.getBoundingClientRect().top+scrollY+(slot.offsetHeight-pin.offsetHeight)*[0,.36,.64,.95][i]
  window.scrollTo({top:y,behavior:reduced.matches?'instant':'smooth'})
 }
 function renderFleet(now){
  raf=0
  const rect=slot.getBoundingClientRect(),h=pin.offsetHeight,w=pin.clientWidth
  const inFrame=rect.top<h*.32&&rect.bottom>h*.68
  if(inFrame!==inView){inView=inFrame;restart()}
  const progress=clamp(-rect.top/Math.max(1,rect.height-h))
  const next=progress<.18?0:progress<.5?1:progress<.78?2:3
  if(next!==step){
   step=next
   slot.dataset.step=step
   labels()
   restart()
   if(!reduced.matches)find('.fleetNotes').animate([{opacity:0,translate:'0 15px'},{opacity:1,translate:'0 0'}],450)
  }
  if(tween){
   const p=clamp((now-tween.start)/650)
   position=target+(tween.from-target)*(1-p)**4
   if(p===1)tween=null
   else schedule()
  }
  const mobile=w<760&&h>w
  const travel=reduced.matches?Number(step>0):.5-.5*Math.cos(Math.PI*clamp((progress-.08)/.22))
  const size=Math.min(w*(mobile?.82:.405),h*(mobile?.55:.64))
  const gap=mobile?w*.68:size*.78
  const flip=reduced.matches?(step===2?180:0):180*clamp((progress-.435)/.13)+180*clamp((progress-.715)/.13)
  rigs.forEach((b,i)=>{
   const k=wrap(i-position+4.5)-4.5,m=Math.abs(k)
   const primary=i===idx
   const scale=1-.43*clamp(m)-.13*clamp(m-1)
   const x=Math.sign(k)*gap*(Math.min(m,1)+Math.max(0,m-1)*.69)+(primary&&!mobile?w*.18*travel:0)
   const y=h*((mobile?.36:.39)+.04*m+travel*(mobile?-.04:.09))
   const opacity=clamp(3.6-m)*(primary?1:1-travel)
   b.style.visibility=opacity<.01?'hidden':'visible'
   b.style.opacity=opacity
   b.style.zIndex=String(100-Math.round(m*20))
   b.style.width=size+'px'
   b.style.transform='translate(-50%,-50%) translate3d('+x+'px,'+y+'px,'+(-m*38)+'px) rotateZ('+(k*4)+'deg) scale('+(scale*(primary?1+.22*travel:1))+')'
   b.querySelector('.machine-art').style.transform='rotateY('+(-k*12+(primary?flip:0))+'deg)'
   b.querySelector('.fleetBack').style.transform='rotateY('+(180-k*12+(primary?flip:0))+'deg)'
  })
 }
 function read(){
  if(visible)schedule()
 }
 new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  document.body.classList.toggle('readingEquipment',visible)
  if(visible){
   for(const img of slot.querySelectorAll('img[data-src]')){
    img.loading="eager"
    img.src=img.dataset.src
    img.removeAttribute('data-src')
   }
   schedule()
  }
  restart()
 },{rootMargin:'-48px 0px -48px'}).observe(slot)
 new IntersectionObserver(([entry])=>document.body.classList.toggle('atOpening',entry.intersectionRatio>.3),{threshold:[0,.3]}).observe(hero)
 addEventListener('scroll',read,{passive:true})
 addEventListener('resize',read)
 document.addEventListener('visibilitychange',restart)
 reduced.addEventListener('change',()=>{labels();restart();read()})
 find('.fleetPrev').onclick=()=>{hold();choose(target-1)}
 find('.fleetNext').onclick=()=>{hold();choose(target+1)}
 find('.fleetExplore').onclick=()=>{hold();jump(step?0:1)}
 steps.forEach((b,i)=>b.onclick=()=>{hold();jump(i)})
 slot.addEventListener('focusin',hold)
 find('.fleetQuote').onclick=()=>{
  hold()
  const [id,es,en,,,,,,service]=equipment[idx]
  addService(service)
  window.dispatchEvent(new CustomEvent('sicsa:equipment',{detail:{service,es,en,id}}))
 }
 slot.onkeydown=e=>{
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return
  e.preventDefault()
  hold()
  choose(target+(e.key==='ArrowRight'?1:-1))
  if(e.target.closest('.fleetRig'))rigs[idx].focus({preventScroll:true})
 }
 let dragged=false
 arc.onpointerdown=e=>{
  if(step||!e.isPrimary||e.button)return
  dragged=false
  drag={x:e.clientX,from:position,id:e.pointerId}
  restart()
 }
 arc.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return
  const dx=e.clientX-drag.x
  if(!dragged&&Math.abs(dx)<6)return
  dragged=true
  arc.setPointerCapture(e.pointerId)
  tween=null
  position=drag.from-dx/(rigs[idx].offsetWidth*.78)
  schedule()
 }
 arc.onpointerup=arc.onpointercancel=e=>{
  if(!drag||drag.id!==e.pointerId)return
  drag=null
  if(dragged){hold();choose(Math.round(position))}
  restart()
 }
 rigs.forEach((b,i)=>b.onclick=e=>{
  if(dragged&&e.detail)return
  hold()
  if(idx===i)jump(step?0:1)
  else choose(target+wrap(i-idx+4)-4)
 })
 new MutationObserver(()=>{labels();refreshQuote()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 slot.dataset.step='0'
 pin.style.background=backdrop(idx)
 labels()
 schedule()
 const reveals=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   reveals.unobserve(entry.target)
   if(!reduced.matches)entry.target.animate([{opacity:0,translate:'0 20px'},{opacity:1,translate:'0 0'}],{delay:entry.target.matches('.people a,.principles>div,.specialties details')?Array.from(entry.target.parentElement.children).indexOf(entry.target)*85:0,duration:520,easing:'cubic-bezier(.2,.75,.25,1)'})
  }
 })
 document.querySelectorAll('.method h2,.methodGrid,.inlineWorks,.picks,#h-cont,#h-about,.serviceDeck, .specialties details, .people a, .principles>div, .quoteGrid form, #h-proy, #h-cot, #h-serv, #criteria').forEach(el=>reveals.observe(el))
 // Keep the documentary originals in galleries and use restored backgrounds in decorative placements only.
 function backgrounds(){
 for(const [selector,key] of [

 ['#cobertura img[src$="deporte-5.webp"], #cobertura img[src$="tierra-2.webp"], footer img[src$="deporte-5.webp"]','campo']
 ]){
 document.querySelectorAll(selector).forEach(img=>{
 const url='./assets/fondo-'+key+'.webp'
 img.loading='lazy'
 if(img.getAttribute('srcset')!==url)img.srcset=url
 })
 }
 }
 backgrounds()
 new MutationObserver(backgrounds).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 const meter=document.createElement('div')
 meter.className='pageMeter'
 meter.setAttribute('aria-hidden','true')
 document.body.append(meter)
 let scheduled=false
 function progress(){
  if(scheduled)return
  scheduled=true
  requestAnimationFrame(()=>{
   scheduled=false
   meter.style.transform='scaleX('+clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')'
  })
 }
 addEventListener('scroll',progress,{passive:true})
 new ResizeObserver(progress).observe(document.body)
 const viewer=$('dialog')
 if(viewer){
  let origin
  viewer.addEventListener('touchstart',e=>{
   origin=e.touches.length===1&&e.target.matches('img.object-contain')?e.touches[0]:null
  },{passive:true})
  viewer.addEventListener('touchend',e=>{
   if(!origin)return
   const point=e.changedTouches[0],dx=point.clientX-origin.clientX,dy=point.clientY-origin.clientY
   origin=null
   if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.6&&(!window.visualViewport||visualViewport.scale===1)){
    const controls=viewer.querySelectorAll('img ~ button')
    controls[dx<0?1:0]?.click()
   }
  })
 }
 dispatchEvent(new Event("scroll"))
}
const observe=new MutationObserver(start)
observe.observe(document.documentElement,{subtree:true,childList:true});start()
})()

/* Idioma dentro del menú del celular: fuera de la portada el botón flotante ES/EN se oculta y el cambio se hace desde aquí */
;(()=>{
 const pill=()=>document.querySelector('button.mini.no-print.fixed[aria-label]')
 const fill=row=>{
  const en=document.documentElement.lang==='en'
  row.querySelector('h2').textContent=en?'Language':'Idioma'
  row.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.l==='en')===en)))
 }
 const add=()=>{
  const nav=document.getElementById('menu-principal')
  if(!nav||nav.querySelector('.menuLang'))return
  const row=document.createElement('div')
  row.className='menuLang'
  row.innerHTML='<h2 class="mini text-mute"></h2><div role="group"><button type="button" data-l="es" lang="es">Español</button><button type="button" data-l="en" lang="en">English</button></div>'
  row.addEventListener('click',e=>{
   const b=e.target.closest('button[data-l]')
   if(!b)return
   e.stopPropagation()
   if((b.dataset.l==='en')!==(document.documentElement.lang==='en'))pill()?.click()
  })
  nav.querySelector('ul')?.after(row)
  fill(row)
 }
 new MutationObserver(add).observe(document.body,{childList:true,subtree:true})
 new MutationObserver(()=>{const r=document.querySelector('.menuLang');r&&fill(r)}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 add()
})()
