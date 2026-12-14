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
const $=s=>document.querySelector(s),clamp=n=>Math.max(0,Math.min(n,1))
const t=(a,b)=>document.documentElement.lang==='en'?b:a
const arrow=a=>'<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.65" viewBox="0 0 24 24" aria-hidden="true"><path transform="rotate('+a+' 12 12)" d="M3 12h17m-7-7 7 7-7 7"/></svg>'
const art=([id])=>`<span class="machine-art"><img draggable="false" alt="" width="1536" height="1024" src="./assets/${id}.webp"></span>`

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
function preview(){
 const parent=$('#obras .wrap')
 const groups=[
  ['asfalto-4','Asfalto','Asphalt'],
  ['concreto-4','Concreto','Concrete'],
  ['plazas-4','Plazas','Retail'],
  ['deporte-4','Deporte','Sports'],
  ['tierra-7','Tierra','Earthworks']
 ]
 const view=document.createElement('div')
 view.className='inlineWorks'
 view.innerHTML='<div class="categories"></div><div class="viewer"><img loading="lazy" alt=""></div>'
 parent.insertBefore(view,parent.lastElementChild)
 const cats=view.firstChild,photo=view.querySelector('img')
 let group=0
 function show(k){
  group=k
  const [key,es,en]=groups[k]
  photo.src='./assets/'+key+'.webp'
  photo.alt=t(es,en)
  Array.from(cats.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===k))
 }
 function translate(){
  cats.replaceChildren()
  groups.forEach(([,es,en],k)=>{
   const b=document.createElement('button')
   b.textContent=t(es,en)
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
 const services=$('#servicios'),year=document.createElement('span')
 year.className='founded'
 year.setAttribute('aria-hidden','true')
 year.textContent='1990'
 $('#empresa figure').append(year)
 let frame=0
 function draw(){
  frame=0
  const r=services.getBoundingClientRect()
  if(r.top<innerHeight&&r.bottom>0){
   const f=clamp((innerHeight-r.top)/(innerHeight+r.height))
   services.style.setProperty('--drift',((f-.5)*8)+'%')
  }
  const y=year.getBoundingClientRect()
  year.style.translate='0 '+((clamp(y.top/innerHeight)-.5)*24)+'%'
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
 <div class="baycopy" aria-live="polite"><div><div class="mini"></div><h1></h1>
 <button class="inspect"></button><div class="moreinfo"><p></p><a href="#cotizar"></a></div>
 </div></div><div class="chooser"><button class="dir prev">${arrow(180)}</button>
 <div class="thumbs">${equipment.map(d=>'<button class="choice">'+art(d)+'</button>').join('')}</div>
 <button class="dir next">${arrow(0)}</button></div></div>`
 hero.after(slot)
 new IntersectionObserver(([entry])=>document.body.classList.toggle("atOpening",entry.intersectionRatio>.3),{threshold:[0,.3]}).observe(hero)
 const n=equipment.length,choices=[...slot.querySelectorAll('.choice')]
 let idx=0,drag=null
 const refreshQuote=quotePreview(()=>idx)
 function about(){
 const history=$('#h-about + p')
 if(history)history.textContent=t('SICSA se fundó en Nicaragua en 1990. Desde entonces, diseñamos, construimos y supervisamos obras como carreteras, plazas comerciales e instalaciones deportivas.','SICSA was founded in Nicaragua in 1990. Since then, we have designed, built and supervised projects including roads, shopping centers and sports facilities.')
 }
 function labels(){
 const d=equipment[idx],title=item=>t(item[1],item[2])
 slot.dataset.label=$('.baytop span').textContent=t('Maquinaria','Machinery')
 $('.baytop .counter').textContent=String(idx+1).padStart(2,'0')+' — '+n
 $('.baycopy .mini').textContent=t(d[3],d[4])
 $('.baycopy h1').textContent=title(d)
 labelDetail()
 $('.moreinfo p').textContent=t(d[5],d[6])
 $('.moreinfo a').innerHTML=t('Cotizar este servicio','Request an estimate')+arrow(-45)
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
 const photo=$('.workimage')
 photo.src='./assets/'+(d[7]==='tierra-1'?'fondo-suelo':d[7])+'.webp'
 if(!reduced.matches)photo.animate([{opacity:0},{}],{duration:440})
 $('.product').innerHTML=art(d)
 if(!reduced.matches){
  const opts={duration:380,easing:'cubic-bezier(.18,.78,.18,1)'}
  $('.product .machine-art').animate([{opacity:0,transform:'translateX('+direction*34+'%) scale(.93)'},{opacity:1,transform:'none'}],opts)
  $('.baycopy>div').animate([{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],opts)
 }
 labels()
  scheduleTour()
 }
 // Only explicit input chooses the machine. Scrolling scrubs its own shot.
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const stage=$('.bay'),rig=$('.turntable'),photo=$('.workimage')
 const bar=document.createElement('div')
 bar.className='tourProgress'
 stage.append(bar)
 // Normalized time, horizontal travel (%), vertical travel (%), camera scale.
 const paths={
  volquete:[[0,14,0,.88],[.36,-6,0,1.03],[.72,-9,-3,1.16],[1,0,0,1]],
  tractor:[[0,11,1,.94],[.48,-10,0,1.09],[.78,-4,0,1.15],[1,0,0,1]],
  niveladora:[[0,15,0,.86],[.38,4,0,1.08],[.7,-10,0,1.12],[1,0,0,1]],
  retro:[[0,-9,0,.92],[.3,4,1,1],[.68,6,-5,1.14],[1,0,0,1]],
  pavimentadora:[[0,12,0,.92],[.4,1,0,1.04],[.76,-9,-2,1.17],[1,0,0,1]],
  finisher:[[0,-12,0,.89],[.32,-4,-2,1.06],[.65,8,-3,1.16],[1,0,0,1]],
  rodillo:[[0,12,0,.91],[.42,-9,0,1.11],[.76,6,0,1.05],[1,0,0,1]],
  liso:[[0,-12,0,.92],[.47,8,0,1.1],[.79,-6,0,1.12],[1,0,0,1]],
  neumatico:[[0,2,-3,.84],[.38,0,0,1],[.74,-3,-1,1.17],[1,0,0,1]]
 }
 const ease=x=>x*x*(3-2*x)
 let pending=0
 function tour(){
  pending=0
  const rect=slot.getBoundingClientRect()
  const travel=rect.height-stage.offsetHeight
  if(reduced.matches||travel<=0){
   rig.style.transform=photo.style.transform=photo.style.clipPath=''
   stage.style.removeProperty('--side')
   stage.style.removeProperty('--reveal')
   return
  }
  if(rect.top>innerHeight||rect.bottom<0)return
  const p=clamp(-rect.top/travel),entry=clamp(rect.top/innerHeight)
  const frames=paths[equipment[idx][0]]
  const end=frames.findIndex((f,i)=>i>0&&p<=f[0])
  const a=frames[end-1],b=frames[end],t=ease((p-a[0])/(b[0]-a[0]))
  const mix=k=>a[k]+(b[k]-a[k])*t
  const reveal=ease(clamp(p/.68)),detail=slot.classList.contains('detail')
  const range=detail ? .35 : innerWidth<850 ? .48 : 1
  const x=mix(1)*range+Math.sign(frames[0][1])*ease(entry)*66
  const zoom=1+(mix(3)-1)*range
  rig.style.transform='translate(-50%,-50%) translate('+x+'%,'+mix(2)*range+'%) scale('+zoom+')'
  bar.style.transform='scaleX('+p+')'
  stage.style.setProperty('--side',detail?1:ease(clamp(p*4)))
  stage.style.setProperty('--reveal',detail?1:reveal)
  photo.style.clipPath='inset(0 0 0 '+(detail?0:100*(1-reveal))+'%)'
  photo.style.transform='scale('+(1.16-.16*p)+')'
 }
 function scheduleTour(){if(!pending)pending=requestAnimationFrame(tour)}
 addEventListener('scroll',scheduleTour,{passive:true})
 addEventListener('resize',scheduleTour)
 reduced.addEventListener('change',scheduleTour)
 const reveals=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   reveals.unobserve(entry.target)
   if(!reduced.matches)entry.target.animate([{opacity:0,translate:'0 20px'},{opacity:1,translate:'0 0'}],{duration:450,easing:'cubic-bezier(.2,.75,.25,1)'})
  }
 })
 document.querySelectorAll('.method h2,.methodGrid,.inlineWorks,.picks,#h-cont,#h-about,.categories,footer .wrap').forEach(el=>reveals.observe(el))
 function labelDetail(){
 const open=slot.classList.contains('detail')
 const btn=$('.inspect')
 btn.setAttribute('aria-expanded',open)
 btn.innerHTML=open?arrow(180)+t('Volver','Back'):t('Ver en obra','See in action')+arrow(0)
 }
 $('.inspect').onclick=()=>{
 slot.classList.toggle('detail')
 scheduleTour()
 labelDetail()
 }
 $('.moreinfo a').onclick=()=>{
 const btn=document.querySelectorAll('.picks button')[equipment[idx][8]]
 if(btn?.getAttribute('aria-pressed')==='false')btn.click()
 }
 choices.forEach((btn,k)=>btn.onclick=()=>select(k))
 $('.adj.before').onclick=$('.prev.dir').onclick=()=>select(idx-1)
 $('.adj.after').onclick=$('.next.dir').onclick=()=>select(idx+1)
 slot.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();select(idx+(e.key==='ArrowRight'?1:-1))}}
 const park=$('.park')
 park.onpointerdown=e=>{if(!e.target.closest('button')){drag=e.clientX;park.setPointerCapture(e.pointerId)}}
 park.onpointerup=e=>{if(drag!==null&&Math.abs(e.clientX-drag)>36)select(idx+Math.sign(drag-e.clientX));drag=null}
 park.onpointercancel=()=>drag=null
 addEventListener('resize',labels)
 new MutationObserver(()=>requestAnimationFrame(()=>{labels();about();refreshQuote()})).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 // Keep the documentary originals in galleries and use restored backgrounds in decorative placements only.
 function backgrounds(){
 for(const [selector,key] of [
 ['#servicios img[src$="tierra-1.webp"]','suelo'],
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
 const gallery=$('#proyectos')
 function originals(){gallery.querySelectorAll('img[src*="/t/"]').forEach(img=>img.src=img.getAttribute('src').replace('/t/','/'))}
 new MutationObserver(originals).observe(gallery,{childList:true,subtree:true})
 about();originals();select(0)
 dispatchEvent(new Event("scroll"))
}
const observe=new MutationObserver(start)
observe.observe(document.documentElement,{subtree:true,childList:true});start()
})()
