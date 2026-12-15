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
 intro.innerHTML=` <div class="draftView"><canvas></canvas><div class="paper"></div>
 <svg viewBox="0 0 540 360" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#d1edff" stroke-width=".65" aria-hidden="true">
 <path d="M3 179Q270 141 538 179M50 117L120 69 211 47Q270 67 317 48L416 72 487 100 541 123M50 117L52 190 106 247 198 274 322 278 430 250 536 211M106 247L103 116 210 47 198 274M317 48L322 278M416 72L430 250M103 116Q260 87 432 118L540 126M104 192Q263 224 436 190L264 264Z"/>
 <g stroke="#ffca39"><path d="M269 12V330M10 249H530M83 103H471M198 30V291M322 30V291" stroke-dasharray="5 4" stroke-width=".45"/>
 <path d="M198 34H322M195 37l6-6m118 6 6-6M311 223l52-46h72M144 130l-29-50H42"/>
 <circle cx="311" cy="223" r="3"/><circle cx="144" cy="130" r="3"/>
 <circle cx="269" cy="249" r="18"/><circle cx="269" cy="249" r="23" stroke-dasharray="2 4"/>
 </g>
 <g fill="#ffe490" stroke="none" style="font:5px monospace;letter-spacing:.7px"><text x="232" y="30">SICSA  /  A–01</text><text x="42" y="76">01 / MALLA</text><text x="365" y="173">02 / DIAMANTE</text></g>
 </svg>
 <img class="roadView" src="./assets/deporte-1.webp" alt="" fetchpriority="high">
 <div class="scan"></div></div>
 <div class="roadCaption">
  <div class="mini"><em></em><span></span></div>
  <strong></strong>
  <button type="button"></button>
 </div>`
 const photo=intro.querySelector('.roadView')
 const skip=intro.querySelector('button')
 const original=Array.from(yard.children)
 yard.prepend(intro)
 const draft=intro.querySelector('.draftView')
 const trace=draft.querySelector('canvas')
 const scan=draft.querySelector('.scan')
 function drawPlan(){
  const w=trace.width=photo.naturalWidth,h=trace.height=photo.naturalHeight
  const ctx=trace.getContext('2d')
  ctx.drawImage(photo,0,0)
  const pixels=ctx.getImageData(0,0,w,h),a=pixels.data
  const luma=new Float32Array(w*h)
  for(let i=0;i<w*h;i++)luma[i]=.25*a[i*4]+.6*a[i*4+1]+.15*a[i*4+2]
  for(let i=0;i<w*h;i++){
   const dx=luma[i+2]-luma[i-2],dy=luma[i+2*w]-luma[i-2*w]
   const edge=Math.min(1,Math.hypot(dx,dy)/120)||0
   a[i*4]=11+edge*177+luma[i]*.05
   a[i*4+1]=29+edge*193+luma[i]*.09
   a[i*4+2]=44+edge*210+luma[i]*.13
  }
  ctx.putImageData(pixels,0,0)
 }

 function translate(){
  intro.querySelector('span').textContent=t('SICSA · Infraestructura deportiva','SICSA · Sports facilities')
  intro.querySelector('strong').textContent=t('Del plano al campo','From plan to field')
  skip.innerHTML=arrow(90)+t('Entrar al sitio','Enter site')
 }
 translate()
 new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 let height=0,travel=0,progress=0,last=0,frame=0,ready=false,showing
 const smooth=x=>x*x*(3-2*x)
 function render(p){
  const reveal=smooth(clamp((p-.1)/.49))
  const fade=smooth(clamp((p-.72)/.2))
  const exit=smooth(clamp((p-.08)/.18))
  const pull=smooth(clamp(p/.64))
  draft.style.transform='scale('+(1.19-.19*pull)+')'
  photo.style.clipPath='inset(0 '+100*(1-reveal)+'% 0 0)'
  scan.style.left=100*reveal+'%'
  scan.style.opacity=reveal>0&&reveal<1?1:0
  intro.style.setProperty('--shade',1-exit)
  intro.style.clipPath='polygon(0 0,'+(130-130*fade)+'% 0,'+(100-130*fade)+'% 100%,0 100%)'
  intro.style.opacity=1-smooth(clamp((p-.86)/.08))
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
  drawPlan()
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
