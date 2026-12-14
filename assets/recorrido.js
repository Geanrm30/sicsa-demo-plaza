;(()=>{
const equipment=[
 ['volquete','Camión volquete','Dump truck','Transporte de material','Material transport','Carga y traslada tierra y agregados entre el acopio y el frente de obra.','Carries soil and aggregates from the stockpile to the work zone.','asfalto-9',2,40.5,54.5,8,0,'#ffc52b'],
 ['tractor','Tractor de orugas','Crawler dozer','Movimiento de tierra','Earthmoving','Empuja y distribuye el suelo para abrir paso y dar forma al terreno.','Pushes and spreads soil to clear and shape the site.','tierra-7',2,47,43,8,-2,'#f6a245'],
 ['niveladora','Motoniveladora','Motor grader','Nivelación','Grading','Perfila la base y ajusta la pendiente para conducir el agua hacia las cunetas.','Shapes the base and sets the cross slope to direct water into drains.','tierra-1',2,83.5,44,9,3,'#ffbd69'],
 ['retro','Retroexcavadora','Backhoe loader','Excavación','Excavation','Abre zanjas con el brazo trasero y carga material con la pala frontal.','Digs trenches with the backhoe and moves material with the front bucket.','tierra-9',2,50.6,47.5,6.2,-26,'#fc944a'],
 ['pavimentadora','Pavimentadora','Asphalt paver','Pavimentación','Asphalt paving','Recibe la mezcla del volquete y la extiende en una capa uniforme antes de la compactación.','Receives hot mix from the truck and spreads an even layer before rolling.','asfalto-7',0,42.5,60,12,-12,'#ffd33b'],
 ['rodillo','Rodillo tándem','Tandem roller','Compactación','Compaction','Sus dos tambores compactan la mezcla y dejan una superficie de rodadura uniforme.','Two steel drums compact the mix and smooth the road surface.','asfalto-3',0,48.6,70.7,6.1,0,'#efd298']
]
let motor
function loadMotor(){
 return motor??=new Promise((resolve,reject)=>{
 const script=document.createElement('script')
 script.src='./assets/visor.js';script.onload=()=>resolve(window.Sicsa3D);script.onerror=reject;document.head.append(script)
 })
}
const $=s=>document.querySelector(s),clamp=n=>Math.max(0,Math.min(n,1))
const t=(a,b)=>document.documentElement.lang==='en'?b:a
const arrow=a=>'<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.65" viewBox="0 0 24 24" aria-hidden="true"><path transform="rotate('+a+' 12 12)" d="M3 12h17m-7-7 7 7-7 7"/></svg>'
const art=d=>'<span class="machine-art"><img class="bodywork" draggable="false" alt="" src="./assets/'+d[0]+'.webp"><img class="decal '+d[0]+'" alt="" src="./assets/logo.webp"></span>'
function start(){
 const plaza=$('#tonalli')
 if(!plaza)return
 observe.disconnect()
 const slot=document.createElement('section')
 slot.id='maquinaria';slot.className='showcase'
 slot.innerHTML=`<div class="bay">
 <img class="workimage" alt="">
 <div class="wrap baytop"><div class="mini"><em></em><span></span> &nbsp; / &nbsp; SICSA</div><div class="mini counter"></div></div>
 <div class="park"><button class="adj before" tabindex="-1"></button><button class="adj after" tabindex="-1"></button>
 <div class="turntable"><div class="plinth"></div><div class="product"></div><div class="mesh"></div></div></div>
 <div class="baycopy" aria-live="polite"><div><div class="mini"></div><h1></h1>
 <button class="inspect"></button><div class="moreinfo"><p></p><a href="#cotizar"></a></div>
 </div></div><div class="chooser"><button class="dir prev">${arrow(180)}</button>
 ${equipment.map(d=>'<button class="choice">'+art(d)+'</button>').join('')}
 <button class="dir next">${arrow(0)}</button></div><div class="meter"></div></div>`
 plaza.after(slot)
 const skip=document.createElement('button')
 skip.type='button';skip.className='downlink';skip.innerHTML=arrow(90)
 plaza.firstElementChild.append(skip)
 skip.onclick=()=>scrollTo({top:scrollY+slot.getBoundingClientRect().top,behavior:'instant'})
 const n=equipment.length,bay=slot.firstElementChild,stage=$('.mesh'),choices=[...slot.querySelectorAll('.choice')]
 let idx=0,drag=null,near=false,model,progress=0,ticket=0,raf=0
 function labels(){
 const d=equipment[idx],title=item=>t(item[1],item[2])
 skip.setAttribute('aria-label',t('Ir a maquinaria','See machinery'))
 slot.dataset.label=$('.baytop span').textContent=t('Maquinaria','Machinery')
 $('.baytop .counter').textContent='0'+(idx+1)+' — 0'+n
 $('.baycopy .mini').textContent=t(d[3],d[4])
 $('.baycopy h1').textContent=title(d)
 $('.inspect').innerHTML=t('Explorar en 3D','Explore in 3D')+arrow(90)
 $('.moreinfo p').textContent=t(d[5],d[6])
 $('.moreinfo a').innerHTML=t('Cotizar este servicio','Request an estimate')+arrow(-45)
 $('.prev.dir').setAttribute('aria-label',t('Máquina anterior','Previous machine'))
 $('.next.dir').setAttribute('aria-label',t('Siguiente máquina','Next machine'))
 choices.forEach((button,k)=>{
 button.setAttribute('aria-pressed',String(k===idx))
 button.setAttribute('aria-label',t('Elegir ','Choose ')+title(equipment[k]))
 })
 for(const sign of [-1,1]){
 const btn=$(sign<0?'.adj.before':'.adj.after'),data=equipment[(idx+n+sign)%n]
 btn.setAttribute('aria-label',title(data));btn.innerHTML=art(data)
 }
 }
 async function render(){
 const current=++ticket
 model?.dispose();model=null
 $('.turntable').classList.remove('loaded')
 if(!near)return
 try{
 const api=await loadMotor()
 if(current!==ticket)return
 const result=await api.mount(stage,idx)
 if(current!==ticket){result.dispose();return}
 model=result;model.set(progress);$('.turntable').classList.add('loaded')
 }catch(e){console.warn('Vista de producto',e)}
 }
 function select(value){
 idx=(value+n)%n
 const d=equipment[idx]
 slot.style.setProperty('--gold',d[13])
 $('.workimage').src='./assets/'+d[7]+'.webp'
 $('.product').innerHTML=art(d)
 $('.product .machine-art').animate([{opacity:0,transform:'translateX(12%) scale(.88)'},{opacity:1,transform:'none'}],{duration:570,easing:'cubic-bezier(.2,.8,.2,1)'})
 labels();render()
 }
 function update(){
 raf=0
 const r=slot.getBoundingClientRect(),p=clamp(-r.top/(r.height-bay.offsetHeight))
 if(!near&&r.top<innerHeight*1.6&&r.bottom>0){near=true;render()}
 const ease=(a,b)=>{let v=clamp((p-a)/(b-a));return v*v*(3-2*v)}
 const enter=ease(.055,.32),finish=ease(.79,.99)
 progress=ease(.19,.86);model?.set(progress)
 for(const [key,value] of Object.entries({enter,finish,side:ease(0,.17),step:p,spin:ease(.13,.29)*(1-finish)}))slot.style.setProperty('--'+key,value)
 slot.classList.toggle('detail',p>.19);slot.classList.toggle('arrived',p>.82)
 }
 function request(){if(!raf)raf=requestAnimationFrame(update)}
 $('.inspect').onclick=()=>scrollTo({top:scrollY+slot.getBoundingClientRect().top+(slot.offsetHeight-bay.offsetHeight)*.52,behavior:'smooth'})
 $('.moreinfo a').onclick=()=>{
 const btn=document.querySelectorAll('.picks button')[equipment[idx][8]]
 if(btn?.getAttribute('aria-pressed')==='false')btn.click()
 }
 choices.forEach((btn,k)=>btn.onclick=()=>select(k))
 $('.adj.before').onclick=$('.prev.dir').onclick=()=>select(idx-1)
 $('.adj.after').onclick=$('.next.dir').onclick=()=>select(idx+1)
 slot.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();select(idx+(e.key==='ArrowRight'?1:-1))}}
 const park=$('.park')
 park.onpointerdown=e=>{if(!e.target.closest('.mesh,button')){drag=e.clientX;park.setPointerCapture(e.pointerId)}}
 park.onpointerup=e=>{if(drag!==null&&Math.abs(e.clientX-drag)>36)select(idx+Math.sign(drag-e.clientX));drag=null}
 park.onpointercancel=()=>drag=null
 addEventListener('scroll',request,{passive:true});addEventListener('resize',request)
 new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 const gallery=$('#proyectos')
 function originals(){gallery.querySelectorAll('img[src*="/t/"]').forEach(img=>img.src=img.getAttribute('src').replace('/t/','/'))}
 new MutationObserver(originals).observe(gallery,{childList:true,subtree:true})
 originals();select(0);update()
}
const observe=new MutationObserver(start)
observe.observe(document.documentElement,{subtree:true,childList:true});start()
})()
