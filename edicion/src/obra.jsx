const Scope=U.createContext(null)
function useCopy(){
 const {lang,c}=fn()
 return {t:(es,en)=>lang==='en'?en:es,c}
}
function SiteWork({children}){
 const [selected,set]=U.useState(()=>{
  try{
   const saved=JSON.parse(sessionStorage.getItem('obra'))
   return Array.isArray(saved)?[...new Set(saved.filter(i=>Number.isInteger(i)&&i>=0&&i<10))]:[]
  }catch{return []}
 })
 function toggle(i){set(old=>old.includes(i)?old.filter(k=>k!==i):[...old,i])}
 U.useEffect(()=>{try{sessionStorage.setItem('obra',JSON.stringify(selected))}catch{}},[selected])
 return <Scope.Provider value={{selected,toggle}}>{children}</Scope.Provider>
}
function Arrow({rot=0}){return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" style={{transform:'rotate('+rot+'deg)'}} aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>}
function Fleet({ready}){
 const {t,c}=useCopy(),{selected}=U.useContext(Scope)
 return <section id="inicio" data-label={c.nav.items[0][1]} className={'fleet '+(ready?'fleetReady':'')}>
 <div className="yard opening">
 <div className="slant"/><header className="yardnav wrap"><img src="./assets/logo-claro.webp" alt="SICSA Ingenieros Constructores"/><nav aria-label={c.nav.main}>{[c.nav.items[1],['#maquinaria',t('Maquinaria','Equipment')],...c.nav.items.slice(2,4),['#contacto',c.nav.contact]].map(([link,title])=><a key={link} href={link}>{title}</a>)}</nav><button type="button" className="yardMenu" aria-controls="menu-principal" onClick={e=>{e.stopPropagation();const b=document.querySelector('.no-print button[aria-controls="menu-principal"]');if(b&&b.getAttribute('aria-expanded')!=='true')b.click()}}>{t('Menú','Menu')}<span aria-hidden="true"><i/><i/></span></button></header>
 <div className="wrap yardmid">
 <div className="yardcopy"><div className="mini"><em/> {t('Ingenieros constructores','Engineers & builders')} &nbsp; / &nbsp; Nicaragua</div>
 <h1>{t('Ingeniería','Engineering')}<br/>{t('que construye','that builds')}<span>.</span></h1>
 <p>{c.hero.sub}</p>
 <div className="yardlinks"><a className="ybtn" href="#cotizar">{c.hero.cta1}{selected.length?' ('+selected.length+')':''}<Arrow rot={-45}/></a><a href="#servicios">{c.hero.cta2}<Arrow rot={90}/></a></div></div>
 <div className="machine">
  <div className="baseShadow"/>
  <img src="./assets/volquete.webp" alt={t('Camión volquete','Dump truck')} fetchPriority="high"/>
 </div>
 </div>
 <div className="yardfoot wrap">
  <a href="#maquinaria" className="mini down"><Arrow rot={90}/>{t('Ver maquinaria','See equipment')}</a>
  <span className="mini">{t('Camión volquete','Dump truck')}</span>
 </div>
 </div></section>
}
function Steps(){
 const {t}=useCopy(),[i,set]=U.useState(0)
 const steps=[
 [t('Definir el alcance','Project scope'),t('Cuéntanos qué quieres construir, dónde y para cuándo. Si tienes medidas, fotos o planos, puedes compartirlos por WhatsApp.','Tell us what you need, where and when. Share dimensions, site photos or plans on WhatsApp.'),'plazas-6'],
 [t('Revisar el terreno','Site review'),t('El acceso de la maquinaria, los niveles y el drenaje del sitio influyen en la solución técnica.','Equipment access, elevations and drainage inform the technical approach.'),'tierra-1'],
 [t('Preparar el presupuesto','Cost estimate'),t('Con el alcance definido, se calculan las cantidades de obra, los materiales y el equipo necesario.','With the scope agreed, quantities, materials and equipment can be estimated.'),'concreto-3'],
 [t('Construir y supervisar','Build and supervise'),t('Durante la ejecución se revisan los avances frente a los planos y las especificaciones del proyecto.','During construction, progress is checked against project drawings and specifications.'),'asfalto-7']]
 return <section className="method"><div className="wrap"><div className="mini"><em/>{t('Proceso de obra','Our process')}</div><h2>{t('Del plano a la obra.','From plan to project.')}</h2><div className="methodGrid"><div>{steps.map(([name,info],k)=><div key={k}><button aria-expanded={i===k} onClick={()=>set(k)}><small>0{k+1}</small>{name}<Arrow rot={i===k?45:-45}/></button>{i===k&&<p>{info}</p>}</div>)}</div><figure><img key={i} src={'./assets/'+steps[i][2]+'.webp'} alt={steps[i][0]} loading="lazy" width="1280" height={{'plazas-6':960,'tierra-1':960,'concreto-3':722,'asfalto-7':719}[steps[i][2]]||960}/><figcaption className="mini">SICSA &nbsp; / &nbsp; 0{i+1} — 04</figcaption></figure></div></div></section>
}
function Clients(){
 const {t}=useCopy(),{selected,toggle}=U.useContext(Scope)
 const groups=[[t('Empresas','Businesses'),t('Accesos, estacionamientos y locales comerciales.','Access roads, parking lots and retail spaces.'),'plazas-5',3],[t('Instituciones','Institutions'),t('Instalaciones deportivas, andenes y espacios de uso común.','Sports facilities, walkways and shared spaces.'),'deporte-2',4],[t('Propietarios','Property owners'),t('Preparación de terrenos y pavimentos para viviendas.','Site preparation and paving for residential projects.'),'concreto-1',2]]
 return <section className="wrap people"><h2>{t('Para quién construimos.','Who we build for.')}</h2><div>{groups.map(([name,txt,img,n])=><a key={name} href="#cotizar" onClick={()=>{if(!selected.includes(n))toggle(n)}}><figure><img src={'./assets/'+img+'.webp'} loading="lazy" alt=""/></figure><strong>{name}<Arrow rot={-45}/></strong><p>{txt}</p><span>{t('Solicitar presupuesto','Request an estimate')}</span></a>)}</div></section>
}
function items(c){return [...['asfalto','concreto','tierra','plazas','deporte'].map(k=>c.cat[k][0]),c.quote.building,c.quote.rental,...c.services.more.slice(0,2).map(v=>v[0]),c.quote.other]}
function Picks(){
 const {t,c}=useCopy(),{selected,toggle}=U.useContext(Scope),names=items(c)
 return <div className="picks"><h3>{t('Servicios','Services')}</h3><div>{names.map((v,i)=><button aria-pressed={selected.includes(i)} type="button" key={i} onClick={()=>toggle(i)}><img loading="lazy" alt="" src={'./assets/t/'+['asfalto-3','concreto-2','tierra-7','plazas-4','deporte-2','plazas-3','tierra-1','plazas-6','asfalto-7','concreto-5'][i]+'.webp'}/><span>{v}</span><b aria-hidden="true">{selected.includes(i)?'✓':'+'}</b></button>)}</div></div>
}
function Summary(){
 const {selected,toggle}=U.useContext(Scope),{t,c}=useCopy()
 return <div className="scope" aria-live="polite"><div className="mini">{t('Servicios seleccionados','Selected services')} · {selected.length}</div>{selected.length?selected.map(i=><button key={i} type="button" onClick={()=>toggle(i)} aria-label={t('Quitar ','Remove ')+items(c)[i]}>{items(c)[i]} <span>×</span></button>):<p>{c.quote.unknown}</p>}</div>
}

function ServiceDeck(){
 const {t,c}=useCopy(),[active,choose]=U.useState(0)
 const {selected,toggle}=U.useContext(Scope)
 const services=c.services,photos=['asfalto-5','plazas-3','fondo-suelo']
 const options=[[0,1],[5,3,4],[2,6]][active]
 return <section id="servicios" data-label={services.label} aria-labelledby="h-serv">
 <div className="wrap">
 <div className="mini"><em/>{services.label}</div>
 <h2 id="h-serv">{t('Servicios de construcción.','Construction services.')}</h2>
 <div className="serviceDeck">
  <div className="serviceList">{services.tabs.map(([name,desc],i)=><div key={i} className={i===active?'expanded':''}>
   <button className="serviceSwitch" aria-expanded={active===i} aria-controls={'service-'+i} onClick={()=>choose(i)}><small>0{i+1}</small>{name}<Arrow rot={active===i?90:0}/></button>
   <div id={'service-'+i} hidden={i!==active}><p>{desc}</p>
    <div className="serviceActions"><small>{t("Cotizar","Get a quote")}</small>{active===i&&options.map(index=><a key={index} href="#cotizar" onClick={()=>{if(!selected.includes(index))toggle(index)}}><span>{items(c)[index]}</span><Arrow rot={-45}/></a>)}</div>
   </div>
  </div>)}</div>
  <figure><img key={active} src={'./assets/'+photos[active]+'.webp'} loading="lazy" alt={services.tabs[active][0]}/><figcaption className="mini">{t('Obras de SICSA','SICSA projects')} &nbsp; / &nbsp; 0{active+1}</figcaption></figure>
 </div>
 <div className="specialties">{services.more.map(([title,copy],i)=><details key={i}><summary>{title}</summary><p>{copy}</p></details>)}</div>
 </div></section>
}

function Highlights(){
 const {c}=useCopy()
 return <section id="obras" data-label={c.featured.label} aria-labelledby="h-obras"><div className="wrap">
 <div className="mini"><em/>{c.featured.label}</div><div><h2 id="h-obras">{c.featured.h2}</h2></div><div hidden/>
 </div></section>
}

function OurWork(){
 const {t}=useCopy()
 const points=[
 [t('Seguridad ocupacional','Site safety'),t('Definir accesos, señalizar las zonas de trabajo y separar el paso de personas del recorrido de la maquinaria.','Plan site access, mark work zones and separate pedestrians from equipment routes.')],
 [t('Control de calidad','Quality control'),t('Revisar los planos y acordar cómo comprobar los materiales, las medidas y los acabados de cada etapa.','Review the plans and agree on checks for materials, dimensions and finishes at each stage.')],
 [t('Compromiso ambiental','Environmental care'),t('Planificar el control del polvo y el ruido, el manejo de residuos y la protección de los drenajes.','Plan for dust and noise control, waste handling and protection of drainage systems.')]]
 return <section className="ourWork wrap" aria-labelledby="criteria">
 <h2 id="criteria">{t('Antes de iniciar la obra.','Before work begins.')}</h2>
 <div className="principles">{points.map(([title,text],i)=><div key={i}><small>0{i+1}</small><h3>{title}</h3><p>{text}</p></div>)}</div>
 </section>
}

function Quote(){
 const {c,t}=useCopy(),q=c.quote,{selected}=U.useContext(Scope)
 const [fields,set]=U.useState({name:'',company:'',place:'',message:''})
 const [phone,route]=U.useState('50587912024'),[machine,pick]=U.useState(null)
 U.useEffect(()=>{
  const choose=e=>pick(e.detail)
  window.addEventListener('sicsa:equipment',choose)
  return ()=>window.removeEventListener('sicsa:equipment',choose)
 },[])
 U.useEffect(()=>{if(machine&&!selected.includes(machine.service))pick(null)},[selected,machine])
 const machineName=machine?t(machine.es,machine.en):''
 const clean=x=>x.trim()
 const needsDetails=!selected.some(i=>i!==9)
 const body=[
  selected.length?t('Servicios','Services')+': '+selected.map(i=>items(c)[i]).join(', '):'',
  machineName?t('Equipo','Equipment')+': '+machineName:'',
  clean(fields.place)?t('Ubicación','Location')+': '+clean(fields.place):'',
  clean(fields.message)
 ].filter(Boolean).join('\n')
 const preview=q.text(clean(fields.name)||t('[tu nombre]','[your name]'),'',body,clean(fields.company),false)
 function submit(e){
  e.preventDefault()
  if(!clean(fields.name)||(needsDetails&&!clean(fields.message)))return
  if(!['50587912024','50586197763'].includes(phone))return
  window.open('https://wa.me/'+phone+'?text='+encodeURIComponent(preview),'_blank','noopener,noreferrer')
 }
 U.useEffect(()=>{if(!needsDetails)document.getElementById("cot-msg")?.setCustomValidity("")},[needsDetails])
 const bind=k=>({value:fields[k],onChange:e=>{const el=e.target;el.setCustomValidity(el.required&&!clean(el.value)?t('Completa este campo.','Please fill out this field.'):'');set({...fields,[k]:el.value})}})
 return <section id="cotizar" data-label={q.label} aria-labelledby="h-cot"><div className="quoteGrid wrap">
  <div><div className="mini"><em/>{q.label}</div><h2 id="h-cot">{q.h2}</h2><p>{t('Elige los servicios y revisa el mensaje antes de abrir WhatsApp.','Choose services and review your message before opening WhatsApp.')}</p><Picks/></div>
  <form onSubmit={submit}>
   <Summary/>
   {machine&&<button type="button" className="machineTag" onClick={()=>pick(null)} aria-label={t('Quitar equipo','Remove machine')}><img src={'./assets/'+machine.id+'.webp'} alt=""/><span>{machineName}</span><b>×</b></button>}
   <div className="contactFields"><label>{q.name}<input id="cot-nombre" name="nombre" autoComplete="name" maxLength={60} required placeholder={q.namePh} {...bind('name')}/></label>
   <label>{t('Empresa (opcional)','Company (optional)')}<input id="cot-empresa" name="empresa" autoComplete="organization" maxLength={80} placeholder={t('Empresa','Company')} {...bind('company')}/></label></div>
   <label>{t('Ubicación de la obra (opcional)','Project location (optional)')}<input id="cot-lugar" name="lugar" maxLength={120} placeholder={t('Municipio y departamento','Town and department')} {...bind('place')}/></label>
   <label>{q.msg}{!needsDetails?t(" (opcional)"," (optional)"):""}<textarea id="cot-msg" name="msg" required={needsDetails} maxLength={500} rows={4} placeholder={t('¿Qué necesitas construir? Incluye medidas y fechas si las tienes.','What do you need built? Include dimensions and dates if available.')} {...bind('message')}/><small>{fields.message.length} / 500</small></label>
   <fieldset><legend>{q.sendTo}</legend>{['50587912024','50586197763'].map(n=><label key={n}><input type="radio" name="num" checked={phone===n} value={n} onChange={()=>route(n)}/>{' +505 '+n.slice(3,7)+' '+n.slice(7)}</label>)}</fieldset>
   <details className="draft"><summary>{t('Vista previa del mensaje','Preview message')}</summary><CopyDraft text={preview}/></details>
   <details className="draft">
    <summary>{t('Privacidad y uso de datos','Privacy and data use')}</summary>
    <p>{t('El borrador se prepara en este dispositivo. Al continuar, el texto se comparte con WhatsApp en un enlace que puede quedar en el historial. Revísalo antes de enviarlo a SICSA para cotizar. Evita incluir datos bancarios, documentos o información sensible.','This device prepares the draft. Continuing shares the text with WhatsApp through a link that may remain in your history. Review it before sending it to SICSA for a quote. Avoid bank details, ID documents or sensitive information.')}</p>
    <p>{t('El navegador guarda tu preferencia de idioma. GitHub Pages aloja este sitio y puede registrar tu dirección IP. Google recibe datos de conexión si abres su mapa. Para consultas sobre tus datos, usa los canales de contacto de SICSA.','Your browser saves your language preference. GitHub Pages hosts this site and may log your IP address. Google receives connection data if you open its map. Contact SICSA with questions about your data.')}</p>
   </details>
   <small>{t('Al continuar, WhatsApp recibe el borrador del mensaje.','Continuing shares your draft with WhatsApp.')}</small>
   <button type="submit">{t('Continuar en WhatsApp','Continue to WhatsApp')}<Arrow rot={-45}/></button>
  </form></div></section>
}

function ProjectStrip({cat,index,count,label,move}){
 const bar=U.useRef(null)
 U.useLayoutEffect(()=>{
  const el=bar.current,thumb=el.children[index]
  el.scrollTo({left:thumb.offsetLeft+(thumb.offsetWidth-el.clientWidth)/2,
   behavior:matchMedia(window.sicsaMotion.reduce).matches?'instant':'smooth'})
  if(el.contains(document.activeElement))thumb.focus({preventScroll:true})
 },[cat,index])
 return <div ref={bar} className="projectStrip" role="group" aria-label={label}>
  {Array.from({length:count},(_,i)=><button type="button" key={i}
   aria-label={label+' '+(i+1)+' / '+count} aria-current={i===index?'true':undefined}
   tabIndex={i===index?0:-1} onClick={()=>move(i-index)}>
   <img alt="" src={TA(cat,i)} draggable="false"/>
  </button>)}
 </div>
}

function CopyDraft({text}){
 const {t}=useCopy(),message=U.useRef(null)
 const [status,update]=U.useState('')
 U.useEffect(()=>{update('')},[text])
 async function copy(){
  try{
   await navigator.clipboard.writeText(text)
   update(t('Mensaje copiado','Message copied'))
  }catch{
   const selection=window.getSelection(),range=document.createRange()
   range.selectNodeContents(message.current)
   selection.removeAllRanges()
   selection.addRange(range)
   update(t('Usa Copiar en el menú de selección.','Choose Copy in the selection menu.'))
  }
 }
 return <div><p ref={message}>{text}</p><button type="button" className="copyDraft" onClick={copy}>
 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16H4a1 1 0 0 1-1-1V5a2 2 0 0 1 2-2h10a1 1 0 0 1 1 1v1"/></svg>
 {t('Copiar mensaje','Copy message')}</button><small role="status">{status}</small></div>
}

function ContactLinks(){
 const {t}=useCopy()
 return <div className="contactLinks">
  <a href="#cotizar">{t('Solicitar presupuesto','Request an estimate')}<Arrow rot={-45}/></a>
  <a href="#inicio">{t('Volver al inicio','Back to top')}<Arrow rot={-90}/></a>
 </div>
}
