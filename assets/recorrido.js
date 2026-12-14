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
// The first five service choices and the project filters share the catalog order.
function addService(index){
 const button=document.querySelectorAll('.picks button')[index]
 if(button?.getAttribute('aria-pressed')==='false')button.click()
}
function preview(){
 const parent=$('#obras .wrap')
 const groups=[
  ['asfalto-2','Asfalto','Asphalt','Obra de pavimentación asfáltica','Asphalt paving project'],
  ['concreto-4','Concreto','Concrete','Preparación del terreno junto al camión mezclador','Site preparation beside the concrete mixer'],
  ['tierra-7','Tierra','Earthworks','Tractor de orugas nivelando el terreno','Crawler tractor grading the site'],
  ['plazas-4','Plazas','Retail','Acceso en construcción frente a locales comerciales','Access road under construction in front of retail units'],
  ['deporte-4','Deporte','Sports','Campo deportivo con graderías','Sports field with spectator seating']
 ]
 const view=document.createElement('div')
 view.className='inlineWorks'
 view.innerHTML='<div class="categories" role="group"></div><div class="viewer"><img loading="lazy" alt=""><div class="workLinks"><a href="#proyectos"></a><a href="#cotizar"></a></div></div>'
 parent.insertBefore(view,parent.lastElementChild)
 const cats=view.firstChild,photo=view.querySelector('img')
 const [projects,quote]=view.querySelectorAll('a')
 let group=0
 function show(k){
  group=k
  const [key,es,en,alt,altEn]=groups[k]
  photo.src='./assets/'+key+'.webp'
  photo.alt=t(alt,altEn)
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)photo.animate([{clipPath:'inset(0 6% 0 0)',opacity:.55},{clipPath:'inset(0)',opacity:1}],{duration:320,easing:'ease-out'})
  projects.setAttribute('aria-label',t('Ver proyectos de '+es,'View projects in '+en))
  quote.setAttribute('aria-label',t('Cotizar este servicio de '+es,'Request a quote for '+en))
  Array.from(cats.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===k))
 }
 projects.onclick=()=>document.querySelectorAll('#proyectos [role="group"] button')[group+1]?.click()
 quote.onclick=()=>addService(group)
 function translate(){
  cats.setAttribute('aria-label',t('Categorías de obra','Project categories'))
  projects.innerHTML=t('Ver proyectos','View projects')+arrow(45)
  quote.innerHTML=t('Cotizar este servicio','Get a quote')+arrow(-45)
  cats.replaceChildren()
  groups.forEach(([,es,en],k)=>{
   const b=document.createElement('button')
   b.type='button'
   b.innerHTML='<small aria-hidden="true">0'+(k+1)+'</small>'+t(es,en)+arrow(0)
   b.onclick=()=>show(k)
   cats.append(b)
  })
  show(group)
 }
 translate()
 new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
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
 if(matchMedia("(prefers-reduced-motion:reduce)").matches)return
 const services=$('#servicios')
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

function start(){
 const hero=$("#inicio")
 if(!hero)return
 observe.disconnect()
 unlist()
 new MutationObserver(unlist).observe(document.body,{subtree:true,childList:true,characterData:true})
 preview()
 crossings()
 depth()
 const slot=document.createElement('section')
 slot.id='maquinaria';slot.className='showcase'
 slot.innerHTML=`<div class="bay">
 <img class="workimage" alt="">
 <div class="wrap baytop"><div class="mini"><em></em><span></span> &nbsp; / &nbsp; SICSA</div><div class="mini counter"></div></div>
 <div class="park"><button class="adj before" tabindex="-1"></button><button class="adj after" tabindex="-1"></button>
 <div class="turntable"><div class="plinth"></div><div class="product"></div></div></div>
 <div class="baycopy" aria-live="polite"><div><div class="mini"></div><h2></h2>
 <button class="inspect" aria-controls="machineInfo"></button><div id="machineInfo" class="moreinfo"><p></p><div class="applications"><strong></strong><span></span></div><a href="#cotizar"></a></div>
 </div></div><div class="chooser"><button class="dir prev">${arrow(180)}</button>
 <div class="thumbs">${equipment.map(d=>'<button class="choice">'+art(d,true)+'</button>').join('')}</div>
 <button class="dir next">${arrow(0)}</button></div></div>`
 hero.after(slot)
 new IntersectionObserver(([entry])=>document.body.classList.toggle("readingEquipment",entry.isIntersecting),{rootMargin:"-48px 0px -48px"}).observe(slot)
 const loadStrip=new IntersectionObserver(([entry],observer)=>{
  if(!entry.isIntersecting)return
  for(const img of slot.querySelectorAll('img[data-src]')){
   img.src=img.dataset.src
   img.removeAttribute('data-src')
  }
  observer.disconnect()
 },{rootMargin:'280px'})
 loadStrip.observe(slot)
 new IntersectionObserver(([entry])=>document.body.classList.toggle("atOpening",entry.intersectionRatio>.3),{threshold:[0,.3]}).observe(hero)
 const n=equipment.length,choices=[...slot.querySelectorAll('.choice')]
 let idx=0,drag=null
 const refreshQuote=quotePreview(()=>idx)
 function labels(){
 const d=equipment[idx],title=item=>t(item[1],item[2])
 slot.dataset.label=$('.baytop span').textContent=t('Maquinaria','Machinery')
 $('.baytop .counter').textContent=String(idx+1).padStart(2,'0')+' / '+String(n).padStart(2,'0')
 $('.baycopy .mini').textContent=t(d[3],d[4])
 $('.baycopy h2').textContent=title(d)
 slot.setAttribute('aria-label',t('Catálogo de maquinaria','Equipment catalog'))
 labelDetail()
 $('.moreinfo p').textContent=t(d[5],d[6])
 $('.applications strong').textContent=t('Aplicaciones','Applications')
 $('.applications span').textContent=t(...uses[d[0]])
 $('.moreinfo a').innerHTML=t('Cotizar con este equipo','Request a quote')+arrow(-45)
 $('.prev.dir').setAttribute('aria-label',t('Máquina anterior','Previous machine'))
 $('.next.dir').setAttribute('aria-label',t('Siguiente máquina','Next machine'))
 choices.forEach((button,k)=>{
 button.setAttribute('aria-pressed',String(k===idx))
 button.setAttribute('aria-label',t('Elegir ','Choose ')+title(equipment[k]))
 })
 const strip=$('.thumbs'),button=choices[idx]
 strip.scrollLeft=button.offsetLeft+(button.offsetWidth-strip.clientWidth)/2
 for(const sign of [-1,1]){
 const btn=$(sign<0?'.adj.before':'.adj.after'),data=equipment[(idx+n+sign)%n]
 btn.setAttribute('aria-label',title(data));btn.innerHTML=art(data)
 }
 }
 function select(value){
 const direction=value<idx?-1:1
 idx=(value+n)%n
 refreshQuote()
 const d=equipment[idx]
 slot.style.setProperty('--gold',d[9])
 if(slot.classList.contains('detail'))loadWorkPhoto()
 $('.product').innerHTML=art(d)
 if(!reduced.matches){
  const opts={duration:235,easing:'cubic-bezier(.18,.78,.18,1)'}
  $('.product .machine-art').animate([{opacity:0,transform:'translateX('+direction*9+'%) scale(.985)'},{opacity:1,transform:'none'}],opts)
  $('.baycopy>div').getAnimations().forEach(a=>a.cancel())
  $('.baycopy>div').animate([{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],opts)
 }
 labels()
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const reveals=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   reveals.unobserve(entry.target)
   if(!reduced.matches)entry.target.animate([{opacity:0,translate:'0 20px'},{opacity:1,translate:'0 0'}],{delay:entry.target.matches('.people a,.principles>div,.specialties details')?Array.from(entry.target.parentElement.children).indexOf(entry.target)*85:0,duration:520,easing:'cubic-bezier(.2,.75,.25,1)'})
  }
 })
 document.querySelectorAll('.method h2,.methodGrid,.inlineWorks,.picks,#h-cont,#h-about,.serviceDeck, .specialties details, .people a, .principles>div, .quoteGrid form, #h-proy, #h-cot, #h-serv, #criteria').forEach(el=>reveals.observe(el))
 function loadWorkPhoto(){
 const key=equipment[idx][7]
 $('.workimage').src='./assets/'+(key==='tierra-1'?'fondo-suelo':key)+'.webp'
 }
 function labelDetail(){
 const open=slot.classList.contains('detail')
 const btn=$('.inspect')
 btn.setAttribute('aria-expanded',open)
 btn.innerHTML=open?arrow(180)+t('Volver','Back'):t('Ver ficha y cotizar','Details and quote')+arrow(0)
 }
 $('.inspect').onclick=()=>{
 if(slot.classList.toggle('detail'))loadWorkPhoto()
 labelDetail()
 }
 $('.moreinfo a').onclick=()=>{
  const [,es,en,,,,,,service]=equipment[idx]
  addService(service)
  window.dispatchEvent(new CustomEvent('sicsa:equipment',{detail:{service,es,en,id:equipment[idx][0]}}))
 }
 choices.forEach((btn,k)=>btn.onclick=()=>{if(k!==idx)select(k)})
 $('.adj.before').onclick=$('.prev.dir').onclick=()=>select(idx-1)
 $('.adj.after').onclick=$('.next.dir').onclick=()=>select(idx+1)
 slot.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();select(idx+(e.key==='ArrowRight'?1:-1));if(e.target.matches('.choice'))choices[idx].focus({preventScroll:true})}}
 const park=$('.park')
 park.onpointerdown=e=>{if(!e.target.closest('button')){drag=e.clientX;park.setPointerCapture(e.pointerId)}}
 park.onpointerup=e=>{if(drag!==null&&Math.abs(e.clientX-drag)>36)select(idx+Math.sign(drag-e.clientX));drag=null}
 park.onpointercancel=()=>drag=null
 addEventListener('resize',labels)
 new MutationObserver(()=>requestAnimationFrame(()=>{labels();refreshQuote()})).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 // Keep the documentary originals in galleries and use restored backgrounds in decorative placements only.
 function backgrounds(){
 for(const [selector,key] of [

 ['#cobertura img[src$="deporte-5.webp"], #cobertura img[src$="tierra-2.webp"], footer img[src$="deporte-5.webp"]','campo']
 ]){
 document.querySelectorAll(selector).forEach(img=>{
 const url='./assets/fondo-'+key+'.webp'
 if(img.getAttribute('srcset')!==url)img.srcset=url
 })
 }
 }
 backgrounds()
 new MutationObserver(backgrounds).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 select(0)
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
