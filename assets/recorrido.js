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
 const groups=[['asfalto',12,'Asfalto','Asphalt'],['concreto',7,'Concreto','Concrete'],['plazas',7,'Plazas','Retail'],['deporte',9,'Deporte','Sports'],['tierra',9,'Tierra','Earthworks']]
 const view=document.createElement('div')
 view.className='inlineWorks'
 view.innerHTML='<div class="categories"></div><div class="viewer"><img loading="lazy" alt=""><div class="tools"><button>'+arrow(180)+'</button><span aria-live="polite"></span><button>'+arrow(0)+'</button><button class="expand"></button></div></div><dialog></dialog>'
 parent.insertBefore(view,parent.lastElementChild)
 const cats=view.firstChild,panel=view.querySelector('.viewer'),photo=panel.firstChild,dialog=view.lastChild
 const [back,next,zoom]=panel.querySelectorAll('button')
 let group=0,index=0,touch
 function show(i){
  const [key,count,es,en]=groups[group]
  index=(i+count)%count
  photo.src='./assets/'+key+'-'+(index+1)+'.webp'
  photo.alt=t(es,en)+' · '+(index+1)
  panel.querySelector('span').textContent=(index+1)+' / '+count
  Array.from(cats.children).forEach((b,k)=>b.setAttribute('aria-pressed',k===group))
 }
 function translate(){
  cats.replaceChildren()
  groups.forEach(([,n,es,en],k)=>{
   const b=document.createElement('button')
   b.textContent=t(es,en)
   b.onclick=()=>{group=k;show(0)}
   cats.append(b)
  })
  back.setAttribute('aria-label',t('Foto anterior','Previous photo'))
  next.setAttribute('aria-label',t('Siguiente foto','Next photo'))
  zoom.innerHTML=t('Ampliar','Enlarge')+arrow(-45)
  dialog.setAttribute('aria-label',t('Galería','Gallery'))
  show(index)
 }
 back.onclick=()=>show(index-1)
 next.onclick=()=>show(index+1)
 photo.ontouchstart=e=>{touch=e.touches[0]}
 photo.ontouchend=e=>{
  if(!touch)return
  const dx=touch.clientX-e.changedTouches[0].clientX
  if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(touch.clientY-e.changedTouches[0].clientY))show(index+Math.sign(dx))
  touch=null
 }
 view.onkeydown=e=>{if(e.key==='ArrowLeft')back.click();if(e.key==='ArrowRight')next.click()}
 zoom.onclick=()=>{
  if(dialog.open)return dialog.close()
  view.style.minHeight=view.offsetHeight+'px'
  dialog.append(panel)
  zoom.textContent=t('Cerrar ×','Close ×')
  dialog.showModal()
  zoom.focus()
 }
 dialog.onclose=()=>{
  view.insertBefore(panel,dialog)
  view.style.minHeight=''
  zoom.innerHTML=t('Ampliar','Enlarge')+arrow(-45)
  zoom.focus({preventScroll:true})
 }
 translate()
 new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
}

function start(){
 const plaza=$('#tonalli')
 if(!plaza)return
 observe.disconnect()
 unlist()
 new MutationObserver(unlist).observe(document.body,{subtree:true,childList:true,characterData:true})
 preview()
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
 <button class="dir next">${arrow(0)}</button></div><div class="meter"></div></div>`
 plaza.after(slot)
 const skip=document.createElement('button')
 skip.type='button';skip.className='downlink';skip.innerHTML=arrow(90)
 plaza.firstElementChild.append(skip)
 skip.onclick=()=>scrollTo({top:scrollY+slot.getBoundingClientRect().top,behavior:'instant'})
 const n=equipment.length,bay=slot.firstElementChild,choices=[...slot.querySelectorAll('.choice')]
 let idx=0,drag=null,raf=0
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
 $('.inspect').innerHTML=t('Ver en obra','See in action')+arrow(90)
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
 let manual=false
 function select(value,automatic=false){
 if(!automatic)manual=true
 idx=(value+n)%n
 const d=equipment[idx]
 slot.style.setProperty('--gold',d[9])
 const photo=$('.workimage')
 photo.src='./assets/'+(d[7]==='tierra-1'?'fondo-suelo':d[7])+'.webp'
 photo.animate([{opacity:0},{}],{duration:440})
 $('.product').innerHTML=art(d)
 $('.product .machine-art').animate([{opacity:0,transform:'translateX(12%) scale(.88)'},{opacity:1,transform:'none'}],{duration:570,easing:'cubic-bezier(.2,.8,.2,1)'})
 labels()
 }
 function update(){
 raf=0
 const r=slot.getBoundingClientRect(),p=clamp(-r.top/(r.height-bay.offsetHeight))

 if(!manual){
 const auto=p<.29?0:p<.53?7:p<.76?8:9
 if(auto!==idx)select(auto,true)
 }
 const approach=clamp(r.top/innerHeight)
 $('.turntable').style.translate=(approach*85)+'% 0'
 const ease=(a,b)=>{let v=clamp((p-a)/(b-a));return v*v*(3-2*v)}
 const enter=ease(.055,.32),finish=ease(.63,.99)
 const sweep=Math.sin(Math.PI*ease(.12,.95))
 for(const [key,value] of Object.entries({enter,finish,side:ease(0,.17),step:p,sweep}))slot.style.setProperty('--'+key,value)
 slot.classList.toggle('detail',p>.19);slot.classList.toggle('arrived',p>.82)
 }
 function request(){if(!raf)raf=requestAnimationFrame(update)}
 $('.inspect').onclick=()=>{manual=true;scrollTo({top:scrollY+slot.getBoundingClientRect().top+(slot.offsetHeight-bay.offsetHeight)*.52,behavior:'smooth'})}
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
 addEventListener('scroll',request,{passive:true});addEventListener('resize',request)
 new MutationObserver(()=>requestAnimationFrame(()=>{labels();about()})).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 // Keep the documentary originals in galleries and use restored backgrounds in decorative placements only.
 function backgrounds(){
 for(const [selector,key] of [
 ['img[src$="asfalto-1.webp"][class*="1.18"]','noche'],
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
 about();originals();select(0,true);update()
 dispatchEvent(new Event("scroll"))
}
const observe=new MutationObserver(start)
observe.observe(document.documentElement,{subtree:true,childList:true});start()
})()
