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
  if(!matchMedia(window.sicsaMotion.reduce).matches)photo.animate([{clipPath:'inset(0 6% 0 0)',opacity:.55},{clipPath:'inset(0)',opacity:1}],{duration:320,easing:'ease-out'})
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
 if(matchMedia(window.sicsaMotion.reduce).matches)return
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

function roadEntrance(hero){
 const yard=hero.querySelector('.yard')
 if(!yard)return
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const intro=document.createElement('div')
 intro.className='roadIntro'
 intro.innerHTML=` <div class="outside"></div>
 <img class="truckZoom" alt="" src="./assets/volquete.webp">
 <div class="glassView">
 <img class="roadView" src="./assets/carretera.webp" alt="" fetchpriority="high">
 <svg class="dashboard" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
 <defs>
 <linearGradient id="dashS" x2="0" y2="1"><stop stop-color="#54535a"/><stop offset=".07" stop-color="#22242c"/><stop offset=".4" stop-color="#0d1018"/><stop offset="1" stop-color="#030609"/></linearGradient>
 <linearGradient id="wheelS" x2="0" y2="1"><stop stop-color="#474348"/><stop offset=".14" stop-color="#1b1b20"/><stop offset=".5" stop-color="#090a0e"/></linearGradient>
 <linearGradient id="tintS" x2="0" y2="1"><stop stop-color="#00101e" stop-opacity=".93"/><stop offset=".44" stop-color="#0a0d13" stop-opacity=".1"/><stop offset="1" stop-color="#11141a" stop-opacity=".44"/></linearGradient>
 </defs>
 <path fill="url(#tintS)" d="M0 0H1440V900H0Z"/>
 <path fill="#090b10" stroke="#292a31" stroke-width="9" d="M0 0H1440V730L1280 110Q1270 73 1210 73H192Q140 73 130 114L0 740Z"/>
 <path fill="#101116" d="M632 38h80v67h-80zM556 85h235q12 0 12 12v53q0 12-12 12H556q-12 0-12-12V97q0-12 12-12Z"/>
 <rect x="553" y="93" width="240" height="59" rx="8" fill="#293744"/>
 <path fill="#121920" d="M553 138l67-34 30 12 40-11 36 20 67-15v42H553Z"/>
 <path fill="none" stroke="#090c0f" stroke-width="8" d="M31 653L707 619M661 621L386 669M754 657l568-28M1269 632l-231 43"/>
 <path fill="url(#dashS)" d="M0 656Q700 603 1440 660V900H0Z"/>
 <path fill="#08090e" stroke="#494447" stroke-width="7" d="M52 887l36-165q6-41 82-48q194-31 416 0q62 6 78 66l27 147Z"/>
 <g id="instruments"></g>
 <path fill="#101217" stroke="#595455" stroke-width="4" d="M745 735h248l14 141H726Z"/>
 <path stroke="#34383c" stroke-width="5" d="M760 750h216M760 762h216M760 774h216M760 786h216M760 798h216"/>
 <rect x="769" y="820" width="194" height="40" rx="5" fill="#080909"/>
 <text x="866" y="846" text-anchor="middle" style="font:18px monospace;letter-spacing:5px" fill="#ffbb55">SICSA</text>
 <path d="M1085 725h309" stroke="#bb8951" stroke-width="3"/>
 <ellipse cx="372" cy="917" rx="298" ry="296" fill="none" stroke="#05070a" stroke-width="65"/>
 <ellipse cx="372" cy="917" rx="298" ry="296" fill="none" stroke="url(#wheelS)" stroke-width="55"/>
 <path d="M72 847l195 14q100-39 216 0l188-14-50 53H130Z" fill="url(#dashS)"/>
 </svg></div>
 <div class="roadCaption">
  <div class="mini"><em></em><span></span></div>
  <strong></strong>
  <button type="button"></button>
 </div>`
 const photo=intro.querySelector('.roadView')
 const skip=intro.querySelector('button')
 const original=Array.from(yard.children)
 yard.prepend(intro)
 const glass=intro.querySelector('.glassView')
 const dashboard=intro.querySelector('.dashboard')
 const truck=intro.querySelector('.truckZoom')
 const vehicle=yard.querySelector('.machine img')
 const instruments=dashboard.querySelector('#instruments')
 for(const [x,r,a] of [[190,48,35],[310,77,-45],[480,77,46],[598,45,-40]]){
  const ticks=Array.from({length:41},(_,i)=>
   '<path stroke="'+(i>34?'#ed6930':'#ffe0a7')+'" stroke-width="2" transform="rotate('+(i*6-120)+')" d="M0 -'+(r-7)+'v'+(i%5?4:10)+'"/>').join('')
  instruments.innerHTML+='<g transform="translate('+x+' 776)"><circle r="'+r+'" fill="#16181d" stroke="#79726d" stroke-width="4"/>'+ticks+'<path transform="rotate('+a+')" fill="#ff7727" d="M-4 8L0 -'+(r-11)+' 4 8Z"/><circle r="9" fill="#27252a"/></g>'
 }

 function translate(){
  intro.querySelector('span').textContent=t('SICSA · Infraestructura vial','SICSA · Road infrastructure')
  intro.querySelector('strong').textContent=t('En ruta','On the road')
  skip.innerHTML=arrow(90)+t('Entrar al sitio','Enter site')
 }
 translate()
 new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 let height=0,travel=0,progress=0,last=0,frame=0,ready=false,showing
 const smooth=x=>x*x*(3-2*x)
 function render(p){
  // Coordinates of the windshield on the 768 x 512 dump truck cutout.
  const box=vehicle.getBoundingClientRect(),base=yard.getBoundingClientRect()
  const fit=box.width/768
  const zoom=smooth(clamp((p-.13)/.68))
  const factor=Math.exp((1-zoom)*Math.log(Math.max(base.width/42,base.height/25)/fit))
  const k=fit*factor
  truck.style.visibility=p<.19?"hidden":"visible"
  const cx=base.width*.5+(box.left-base.left+213*fit-base.width*.5)*zoom
  const cy=height*.5+(box.top-base.top+204*fit-height*.5)*zoom
  truck.style.width=box.width+'px'
  truck.style.left=truck.style.top='0'
  truck.style.transform='translate('+(cx-213*k)+'px,'+(cy-204*k)+'px) scale('+factor+')'
  const opening=smooth(clamp((p-.19)/.23))
  const w=base.width*(1-opening)+100*k*opening
  const h=height*(1-opening)+47*k*opening
  glass.style.width=base.width+'px'
  glass.style.height=height+'px'
  glass.style.transform='translate('+(cx-w/2)+'px,'+(cy-h/2)+'px) scale('+w/base.width+','+h/height+')'
  glass.style.clipPath='polygon('+12*opening+'% '+14*opening+'%,'+(100-4*opening)+'% '+2*opening+'%,'+(100-16*opening)+'% 100%,0 '+(100-8*opening)+'%)'
  glass.style.opacity=1-smooth(clamp((p-.4)/.29))
  const close=smooth(clamp(p/.29))
  dashboard.style.transform='scale('+(1+close*.68)+')'
  dashboard.style.opacity=1-close
  photo.style.transform='scale('+(base.width/w*(1-opening)+opening)+','+(height/h*(1-opening)+opening)+')'
  const fade=smooth(clamp((p-.74)/.19))
  const exit=smooth(clamp(p/.17))
  intro.style.opacity=1-fade
  intro.lastElementChild.style.opacity=1-exit
  intro.lastElementChild.style.transform='translateY('+exit*32+'px)'
  yard.style.setProperty('--road-entry',fade)
  const active=p<.83
  if(active!==showing){
   showing=active
   for(const node of original)node.inert=active
   intro.inert=!active
  }
  intro.hidden=p>=.94

 }
 function tick(now){
  frame=0
  const top=hero.getBoundingClientRect().top
  const target=travel?clamp(-top/travel):1
  const dt=Math.min(100,now-last)
  last=now
  progress+=(target-progress)*(1-Math.exp(-dt/187))
  if(Math.abs(target-progress)<.0001||top<=-travel)progress=target
  else frame=requestAnimationFrame(tick)
  render(progress)
 }
 function request(){
  if(frame||!travel||scrollY>travel+height&&progress===1)return
  last=performance.now()-16
  frame=requestAnimationFrame(tick)
 }
 function resize(){
  cancelAnimationFrame(frame)
  frame=0
  hero.classList.toggle('roadStory',ready&&!reduced.matches)
  height=yard.offsetHeight
  travel=hero.classList.contains('roadStory')?Math.max(0,hero.offsetHeight-height):0
  progress=travel?clamp(-hero.getBoundingClientRect().top/travel):1
  render(progress)
 }
 skip.onclick=()=>{
  const top=scrollY+hero.getBoundingClientRect().top+travel
  window.scrollTo({top,behavior:'instant'})
  progress=1
  render(1)
  yard.querySelector('.yardnav a')?.focus({preventScroll:true})
 }
 intro.hidden=true
 photo.decode().then(()=>{
  ready=true
  resize()
  addEventListener('scroll',request,{passive:true})
  new ResizeObserver(resize).observe(yard)
  reduced.addEventListener('change',resize)
 }).catch(()=>{photo.remove();intro.remove()})
}

function start(){
 const hero=$("#inicio")
 if(!hero)return
 observe.disconnect()
 roadEntrance(hero)
 unlist()
 new MutationObserver(unlist).observe(document.body,{subtree:true,childList:true,characterData:true})
 preview()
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
  <div class="fleetArc">${equipment.map(d=>'<button type="button" class="fleetRig">'+art(d,true)+'<span class="fleetBack"></span></button>').join('')}</div>
  <span class="fleetNumber" aria-hidden="true"></span>
  <div class="fleetTitle" aria-live="polite"><small></small><h2></h2></div>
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
 let inView=false,raf=0,tween=null,drag=null,timer,paint
 const refreshQuote=quotePreview(()=>idx)
 function schedule(){
  if(!raf)raf=requestAnimationFrame(renderFleet)
 }
 function restart(){
  clearTimeout(timer)
  if(visible&&inView&&!step&&!drag&&!document.hidden){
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
  find('.fleetNotes p').textContent=step===1?t(d[5],d[6]):step===2?name(d):t(...uses[d[0]])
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
   b.querySelector('.fleetBack').textContent='SICSA   /   '+titles[2]+'  0'+(i+1)+'\n\n'+t(equipment[i][3],equipment[i][4])+'\n'+t(...uses[equipment[i][0]])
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
 find('.fleetPrev').onclick=()=>choose(target-1)
 find('.fleetNext').onclick=()=>choose(target+1)
 find('.fleetExplore').onclick=()=>jump(step?0:1)
 steps.forEach((b,i)=>b.onclick=()=>jump(i))
 find('.fleetQuote').onclick=()=>{
  const [id,es,en,,,,,,service]=equipment[idx]
  addService(service)
  window.dispatchEvent(new CustomEvent('sicsa:equipment',{detail:{service,es,en,id}}))
 }
 slot.onkeydown=e=>{
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return
  e.preventDefault()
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
  if(dragged)choose(Math.round(position))
  restart()
 }
 rigs.forEach((b,i)=>b.onclick=e=>{
  if(dragged&&e.detail)return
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
