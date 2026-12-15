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

// Intro de portada. La escena se mueve con el desplazamiento y libera la portada original.
function introSicsa(hero){
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const yard=hero.querySelector('.yard')
 if(!yard||reduce.matches)return
 const stage=document.createElement('div'),canvas=document.createElement('canvas')
 const ctx=canvas.getContext('2d')
 if(!ctx)return
 const skip=document.createElement('button')
 const original=Array.from(yard.children)
 Object.assign(stage.style,{position:'absolute',inset:'0',zIndex:'8',background:'#151619',overflow:'hidden'})
 Object.assign(canvas.style,{width:'100%',height:'100%',display:'block'})
 Object.assign(skip.style,{position:'absolute',bottom:'6%',right:'5%',padding:'12px 19px',border:'1px solid #ffffff60',borderRadius:'32px',color:'#fff',fontSize:'14px',background:'#15161abe',cursor:'pointer'})
 stage.append(canvas,skip)
 yard.prepend(stage)
 const spacer=document.createElement('div')
 spacer.style.height='165svh'
 hero.append(spacer)
 yard.style.position='sticky'
 yard.style.top='0'
 const gold='#ffc326',white='#faf7ed',black='#101115',pi=Math.PI
 const mix=(a,b,k)=>a+(b-a)*k
 const ease=(v,a=0,b=1)=>.5-.5*Math.cos(pi*clamp((v-a)/(b-a)))
 const rand=i=>{const x=Math.sin(i*129.31+23)*17883;return x-Math.floor(x)}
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
 function label(str,x,y,size,c=white,align='center',weight=800,max=1400){
  ctx.textAlign=align;ctx.font=weight+' '+size+'px "Hanken Grotesk Variable",Arial,sans-serif'
  ctx.fillStyle=c;ctx.fillText(str,x,y,max)
 }
 function grad(x,y,X,Y,...colors){
  const g=ctx.createLinearGradient(x,y,X,Y)
  colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g
 }
 function local(x,y,angle,action){
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);action();ctx.restore()
 }
 let w,h,portrait,en
 function industrial(){
  rect(0,0,1440,900,grad(0,0,0,900,'#17191c','#393b3c','#171819'))
  for(let j=0;j<30;j++){
   const x=j*52-10,y=620-rand(j)*170
   rect(x,y,58,680-y,'#212328')
   for(let k=0;k<7;k++)rect(x+6,y+k*20,40,3,'#303237')
   rect(x+13,y-18,2,18,'#22232a')
  }
  rect(0,690,1440,210,grad(0,690,0,900,'#222428','#101114'))
  rect(0,690,1440,2,'#67686b')
  for(let i=0;i<1800;i++)rect(rand(i)*1440,690+rand(i+36)*210,rand(i+12)*5,1,'#ffffff16')
 }
 const N=13400
 const sample=document.createElement('canvas')
 sample.width=1100;sample.height=300
 const pen=sample.getContext('2d')
 pen.font='900 294px Arial';pen.fillStyle='white';pen.textAlign='center'
 pen.fillText('SICSA',550,250,1060)
 const alpha=pen.getImageData(0,0,1100,300).data
 const letters=[]
 for(let i=0;i<alpha.length;i+=4)if(alpha[i+3]>128)letters.push(i/4)

 pen.clearRect(0,0,1100,300)
 pen.save();pen.translate(550,150);pen.scale(.8,.8)
 pen.lineWidth=6;pen.strokeStyle='#fff'
 function outline(...arr){
  pen.beginPath()
  for(let i=0;i<arr.length;i+=2)pen.lineTo(arr[i],arr[i+1])
  pen.stroke()
 }
 outline(-424,-152,148,-152,175,-177,238,-177,238,-158,185,-158,154,24,-354,24,-424,-152)
 for(let i=-350;i<150;i+=54)outline(i,-149,i+31,22)
 outline(-382,-59,165,-59)
 outline(197,23,219,-141,332,-141,374,-44,418,-27,425,60,375,60,346,22,252,22,211,62,-145,62)
 outline(238,-120,320,-120,348,-52,230,-52,238,-120)
 outline(233,-31,279,-31)
 for(const X of [-277,-142,299])for(const r of [16,32,55,62]){
  pen.beginPath();pen.arc(X,97,r,0,2*pi);pen.stroke()
 }
 pen.restore()
 const truck=[],pixels=pen.getImageData(0,0,1100,300).data
 for(let i=3;i<pixels.length;i+=4)if(pixels[i]>128)truck.push(i>>2)
 const points=Array.from({length:N},(_,i)=>{
  const u=rand(i*7),v=rand(i*7+1),z=rand(i*7+2),edge=i%4
  let x=(edge===0?0:edge===1?1:u)*740-370
  let depth=(edge===2?0:edge===3?1:z)*390-195
  const y=(i%8<4?Math.floor(v*6)/5:v)*400-200
  if(i%8>=4){x=Math.round(x/74)*74;depth=Math.round(depth/65)*65}
  const l=letters[Math.floor(rand(i*7+4)*letters.length)]
  const a=rand(i+901)*2*pi
  const j=truck[Math.floor(rand(i+224)*truck.length)]
  const tx=(j%1100-550)*1.16,ty=(Math.floor(j/1100)-144)*1.16
  return {x,y,depth,u,v,tx,ty,lx:(l%1100-550)*1.19,ly:(Math.floor(l/1100)-145)*1.19}
 })
 function scene(p){
  const a=.42+p*2.1,c=Math.cos(a),s=Math.sin(a)
  const bloom=ctx.createRadialGradient(720,460,0,720,460,660)
  bloom.addColorStop(0,'#281d10');bloom.addColorStop(1,'#090b0f')
  rect(0,0,1440,900,bloom)
  const move=ease(p,.14,.36),end=ease(p,.52,.724)
  const spread=Math.sin(move*pi)+Math.sin(end*pi)
  ctx.globalCompositeOperation='lighter'
  for(const pt of points){
   const z=pt.depth*c-pt.x*s
   let x=(pt.x*c+pt.depth*s)*1.08,y=pt.y*.91+z*.4
   x=mix(mix(x,pt.tx*1.35,move),pt.lx,end)+spread*(pt.u-.5)*880+spread*145*Math.sin(pt.v*5+p*17)
   y=mix(mix(y,pt.ty*1.35,move),pt.ly,end)+spread*265*Math.cos(pt.u*5+p*17)+spread*z*.42
   const r=(.72+pt.v*1.92)*(1+.38*Math.sin(p*32+pt.x)+.38*spread)*(1+z/1210)
   rect(720+x,435+y,r,r,pt.u>.74?'#ffeac2ef':'#ffac22be')
   if(pt.u>.93)dot(720+x,435+y,r*3,'#fe8e2025')
  }
  ctx.globalCompositeOperation='source-over'
  for(let i=0;i<210;i++){
   const x=(rand(i)*1520+p*210)%1520-40,y=rand(i+90)*900-p*90
   dot(x,y,rand(i+232)**5*6+.75,'#ffbb4938')
  }
  ctx.globalAlpha=ease(p,.71,.79)*.82
  ctx.font='900 294px Arial';ctx.textAlign='center';ctx.fillStyle=gold
  ctx.save();ctx.translate(720,435);ctx.scale(1.19,1.19);ctx.fillText('SICSA',0,105,1060);ctx.restore()
  ctx.globalAlpha=1
  const k=p<.27?0:p<.59?1:2
  label((en?['STRUCTURES','EQUIPMENT','ENGINEERS & BUILDERS']:['ESTRUCTURAS','MAQUINARIA','INGENIEROS CONSTRUCTORES'])[k],720,780,32)
  rect(650,119,140,2,gold)
  label('0'+(k+1)+'   /   03',720,100,19,gold)
 }

 let raf=0,last=0,p=0
 function render(v){
  const fade=ease(v,.79,.96)
  stage.style.opacity=1-fade
  stage.hidden=v>=.96
  stage.inert=v>.84
  for(const el of original)if(el.inert!==(v<.84))el.inert=v<.84
  if(stage.hidden)return
  en=document.documentElement.lang==='en'
  const title=en?'Enter site ↓':'Entrar al sitio ↓'
  if(skip.textContent!==title)skip.textContent=title
  ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0)
  rect(0,0,w,h,'#151619')
  ctx.save()
  const scale=Math.min(w/1440,h/900)
  ctx.translate(w/2,h/2)
  ctx.scale(scale,scale)
  ctx.translate(-720,-450)
  scene(v)
  if(!portrait)rect(-300,-60,2040,220,grad(0,-60,0,160,"#0a0b0dd9","#10111400"))
  ctx.restore()
  if(portrait){
   label(en?'Engineering in motion':'Ingeniería en movimiento',w/2,h*.25,w*.062,white,'center',800,w*.9)
   label('NICARAGUA    /    SICSA',w/2,h*.77,w*.032,gold)
  }
  const left=w*.05
  const font=Math.min(19,Math.max(13,w*.014))
  label('SICSA',left,h*.086,font*1.4,white,'left',900)
  rect(left,h*.086+9,42,3,gold)
  label(en?'ENGINEERING & CONSTRUCTION':'INGENIERÍA Y CONSTRUCCIÓN',left,h*.086+30,font*.78,'#dedede','left',600)
  const y=h*.94-21
  rect(left,y,Math.min(w*.34,280),2,'#ffffff35')
  rect(left,y,Math.min(w*.34,280)*clamp(v/.85),2,gold)
  label(en?'SCROLL TO EXPLORE':'DESLIZA PARA EXPLORAR',left,y-12,Math.max(10,font*.73),white,'left',600,w*.4)
 }
 function frame(now){
  raf=0
  const target=clamp(-hero.getBoundingClientRect().top/Math.max(1,spacer.offsetHeight))
  const dt=Math.min(100,now-last);last=now
  p+=(target-p)*(1-Math.exp(-dt/125))
  if(Math.abs(target-p)<.0001||target===1)p=target
  else raf=requestAnimationFrame(frame)
  render(p)
 }
 function request(){
  if(raf||stage.hidden&&hero.getBoundingClientRect().top<=-spacer.offsetHeight)return
  last=performance.now()-16
  raf=requestAnimationFrame(frame)
 }
 function resize(){
  w=yard.clientWidth;h=yard.clientHeight;portrait=h>w
  const d=Math.min(2,devicePixelRatio)
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
  p=clamp(-hero.getBoundingClientRect().top/Math.max(1,spacer.offsetHeight))
  render(p)
 }
 skip.onclick=()=>{
  window.scrollTo({top:scrollY+hero.getBoundingClientRect().top+spacer.offsetHeight,behavior:'instant'})
  p=1;render(p)
  yard.querySelector('nav a')?.focus({preventScroll:true})
 }
 const observer=new ResizeObserver(resize)
 observer.observe(yard)
 const lang=new MutationObserver(request)
 lang.observe(document.documentElement,{attributeFilter:['lang']})
 window.addEventListener('scroll',request,{passive:true})
 reduce.addEventListener('change',()=>{
  cancelAnimationFrame(raf);observer.disconnect();lang.disconnect()
  window.removeEventListener('scroll',request)
  render(1);stage.remove();spacer.remove()
  yard.style.position='';yard.style.top=''
 },{once:true})
 resize()
 document.fonts.ready.then(request)
}

function start(){
 const hero=$("#inicio")
 if(!hero)return
 observe.disconnect()
 introSicsa(hero)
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
