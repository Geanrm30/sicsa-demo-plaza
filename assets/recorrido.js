;(()=>{
const equipment=[
 ['volquete','Camión volquete','Dump truck','Transporte de material','Material transport','Carga y traslada tierra y agregados entre el acopio y el frente de obra.','Carries soil and aggregates from the stockpile to the work zone.','asfalto-9',2,'#ffc52b'],
 ['tractor','Tractor de orugas','Crawler dozer','Movimiento de tierra','Earthmoving','Empuja y distribuye el suelo para abrir paso y dar forma al terreno.','Pushes and spreads soil to clear and shape the site.','tierra-7',2,'#f6a245'],
 ['niveladora','Motoniveladora','Motor grader','Nivelación','Grading','Perfila la base y ajusta la pendiente para conducir el agua hacia las cunetas.','Shapes the base and sets the cross slope to direct water into drains.','tierra-1',2,'#ffbd69'],
 ['retro','Retroexcavadora','Backhoe loader','Excavación','Excavation','Abre zanjas con el brazo trasero y carga material con la pala frontal.','Digs trenches with the backhoe and moves material with the front bucket.','tierra-9',2,'#fc944a'],
 ['pavimentadora','Pavimentadora','Asphalt paver','Pavimentación','Asphalt paving','Recibe la mezcla del volquete y la extiende en una capa uniforme antes de la compactación.','Receives hot mix from the truck and spreads an even layer before rolling.','asfalto-7',0,'#ffd33b'],
 ['finisher','Finisher','Wheel paver','Pavimentadora de asfalto','Asphalt paving','La regla trasera distribuye y nivela la mezcla asfáltica antes del paso de los rodillos.','The rear screed levels the asphalt mix before the rollers pass over it.','asfalto-5',0,'#ffba26'],
 ['rodillo','Rodillo tándem','Tandem roller','Compactación','Compaction','Sus dos tambores compactan la mezcla y dejan una superficie de rodadura uniforme.','Two steel drums compact the mix and smooth the road surface.','asfalto-3',0,'#efd298'],
 ['asfaltadora','Asfaltadora','Wheeled paver','Extendido de mezcla','Asphalt placement','La tolva recibe la mezcla y la regla la extiende al espesor previsto.','The hopper receives the mix and the screed spreads it to the required thickness.','asfalto-9',0,'#ffc334'],
 ['liso','Rodillo vibratorio','Vibratory roller','Compactación inicial','Initial rolling','La vibración de los tambores de acero ayuda a compactar la mezcla recién colocada.','Vibrating steel drums compact the freshly placed mix.','asfalto-3',0,'#ff8464'],
 ['neumatico','Compactador neumático','Pneumatic roller','Compactación intermedia','Intermediate rolling','Los neumáticos distribuyen la presión sobre el asfalto y ayudan a cerrar los vacíos de la mezcla.','Rubber tires distribute pressure across the asphalt and help reduce air voids in the mix.','asfalto-10',0,'#ffc534']
]
const $=s=>document.querySelector(s),clamp=n=>Math.max(0,Math.min(n,1))
const t=(a,b)=>document.documentElement.lang==='en'?b:a
const arrow=a=>'<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.65" viewBox="0 0 24 24" aria-hidden="true"><path transform="rotate('+a+' 12 12)" d="M3 12h17m-7-7 7 7-7 7"/></svg>'
const mark='./assets/logo-claro.webp'
const art=([id])=>`<span class="machine-art"><img draggable="false" alt="" width="1536" height="1024" src="./assets/${id}.webp"></span>`

function plazaView(plaza){
 const sticky=plaza.firstElementChild
 const cover=document.createElement('article')
 cover.className='opening'
 sticky.append(cover)
 function translate(){
 const header=$('.yardnav').cloneNode(true),copy=$('.yardcopy').cloneNode(true)
 header.querySelector('img').src=mark
 const first=header.querySelector('a')
 first.onclick=e=>{e.preventDefault();scrollTo({top:scrollY+plaza.getBoundingClientRect().top+innerHeight*.62,behavior:'smooth'})}
 header.querySelector('nav').setAttribute('aria-label',t('Secciones','Sections'))
 cover.replaceChildren(header,copy)
 }
 translate()
 new MutationObserver(()=>requestAnimationFrame(translate)).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 const dock=$('a[href="#inicio"] img')
 if(dock){dock.src=mark;dock.classList.add('official')}
 // Keep the existing scrubber, including its preloader and bidirectional easing.
 // On this canvas only, select the nearer frame instead of double exposing it.
 const canvas=sticky.querySelector('canvas'),ctx=canvas.getContext('2d')
 const draw=ctx.drawImage.bind(ctx)
 let timer,last,sharp
 function refine(src){
 const hd=new Image()
 hd.decoding='async'
 hd.onload=()=>{
 if(last!==src)return
 sharp=hd
 const scale=Math.max(canvas.width/hd.width,canvas.height/hd.height)
 const w=hd.width*scale,h=hd.height*scale
 draw(hd,(canvas.width-w)/2,(canvas.height-h)/2,w,h)
 }
 hd.src=src.replace('/seqm/','/seq/')
 }
 ctx.drawImage=function(frame,...args){
 if(this.globalAlpha<.5)return
 this.globalAlpha=1
 if(last!==frame.src){
 last=frame.src;sharp=null;clearTimeout(timer)
 if(last.includes('/seqm/'))timer=setTimeout(refine,125,last)
 }
 draw(sharp||frame,...args)
 }
 function update(){
 const distance=-plaza.getBoundingClientRect().top
 const opacity=1-clamp((distance/innerHeight-.03)/.55)
 cover.style.opacity=opacity
 cover.inert=opacity<.25
 document.body.classList.toggle('atOpening',opacity>.25)
 }
 addEventListener('scroll',update,{passive:true})
 addEventListener('resize',update)
 update()
}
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
 const scenes=[['.method h2','niveladora'],['#empresa figure','volquete'],['#h-cont','neumatico']].map(([selector,id])=>{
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
 const plaza=$('#tonalli')
 if(!plaza)return
 observe.disconnect()
 unlist()
 new MutationObserver(unlist).observe(document.body,{subtree:true,childList:true,characterData:true})
 preview()
 crossings()
 depth()
 plazaView(plaza)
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
 plaza.after(slot)
 const skip=document.createElement('button')
 skip.type='button';skip.className='downlink';skip.innerHTML=arrow(90)
 plaza.firstElementChild.append(skip)
 skip.onclick=()=>scrollTo({top:scrollY+slot.getBoundingClientRect().top,behavior:'instant'})
 const n=equipment.length,choices=[...slot.querySelectorAll('.choice')]
 let idx=0,drag=null
 const refreshQuote=quotePreview(()=>idx)
 function about(){
 const history=$('#h-about + p')
 if(history)history.textContent=t('SICSA se fundó en Nicaragua en 1990. Desde entonces, diseñamos, construimos y supervisamos obras como carreteras, plazas comerciales e instalaciones deportivas.','SICSA was founded in Nicaragua in 1990. Since then, we have designed, built and supervised projects including roads, shopping centers and sports facilities.')
 }
 function labels(){
 const d=equipment[idx],title=item=>t(item[1],item[2])
 skip.setAttribute('aria-label',t('Ir a maquinaria','See machinery'))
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
 idx=(value+n)%n
 refreshQuote()
 const d=equipment[idx]
 slot.style.setProperty('--gold',d[9])
 const photo=$('.workimage')
 photo.src='./assets/'+(d[7]==='tierra-1'?'fondo-suelo':d[7])+'.webp'
 photo.animate([{opacity:0},{}],{duration:440})
 $('.product').innerHTML=art(d)
 $('.product .machine-art').animate([{opacity:0,transform:'translateX(12%) scale(.88)'},{opacity:1,transform:'none'}],{duration:570,easing:'cubic-bezier(.2,.8,.2,1)'})
 labels()
 }
 function labelDetail(){
 const open=slot.classList.contains('detail')
 const btn=$('.inspect')
 btn.setAttribute('aria-expanded',open)
 btn.innerHTML=open?arrow(180)+t('Volver','Back'):t('Ver en obra','See in action')+arrow(0)
 }
 $('.inspect').onclick=()=>{
 slot.classList.toggle('detail')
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
