const Scope=U.createContext(null)
function useCopy(){
 const {lang,c}=fn()
 return {t:(es,en)=>lang==='en'?en:es,c}
}
function SiteWork({children}){
 const [selected,set]=U.useState(()=>{try{return JSON.parse(sessionStorage.getItem('obra'))||[]}catch{return []}})
 function toggle(i){set(old=>old.includes(i)?old.filter(k=>k!==i):[...old,i])}
 U.useEffect(()=>{try{sessionStorage.setItem('obra',JSON.stringify(selected))}catch{}},[selected])
 return <Scope.Provider value={{selected,toggle}}>{children}</Scope.Provider>
}
function Arrow({rot=0}){return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" style={{transform:'rotate('+rot+'deg)'}} aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>}
function Fleet({ready}){
 const {t,c}=useCopy(),{selected}=U.useContext(Scope)
 return <section id="inicio" data-label={c.nav.items[0][1]} className={'fleet '+(ready?'fleetReady':'')}>
 <div className="yard opening">
 <div className="slant"/><header className="yardnav wrap"><img src="./assets/logo-claro.webp" alt="SICSA Ingenieros Constructores"/><nav>{[['#maquinaria',t('Maquinaria','Equipment')],...c.nav.items.slice(1,4),['#contacto',c.nav.contact]].map(([link,title])=><a key={link} href={link}>{title}</a>)}</nav></header>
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
 [t('Definir el alcance','Project scope'),t('Contanos qué querés construir, dónde y para cuándo. Si tenés medidas, fotos o planos, podés compartirlos por WhatsApp.','Tell us what you need, where and when. Share dimensions, site photos or plans on WhatsApp.'),'plazas-6'],
 [t('Revisar el terreno','Site review'),t('El acceso de la maquinaria, los niveles y el drenaje del sitio influyen en la solución técnica.','Equipment access, elevations and drainage inform the technical approach.'),'tierra-1'],
 [t('Preparar el presupuesto','Cost estimate'),t('Con el alcance definido, se calculan las cantidades de obra, los materiales y el equipo necesario.','With the scope agreed, quantities, materials and equipment can be estimated.'),'concreto-3'],
 [t('Construir y supervisar','Build and supervise'),t('Durante la ejecución se revisan los avances frente a los planos y las especificaciones del proyecto.','During construction, progress is checked against project drawings and specifications.'),'asfalto-7']]
 return <section className="method"><div className="wrap"><div className="mini"><em/>{t('Proceso de obra','Our process')}</div><h2>{t('Del plano a la obra.','From plan to project.')}</h2><div className="methodGrid"><div>{steps.map(([name,info],k)=><div key={k}><button aria-expanded={i===k} onClick={()=>set(k)}><small>0{k+1}</small>{name}<Arrow rot={i===k?45:-45}/></button>{i===k&&<p>{info}</p>}</div>)}</div><figure><img key={i} src={'./assets/'+steps[i][2]+'.webp'} alt={steps[i][0]} loading="lazy"/><figcaption className="mini">SICSA &nbsp; / &nbsp; 0{i+1} — 04</figcaption></figure></div></div></section>
}
function Clients(){
 const {t}=useCopy(),{selected,toggle}=U.useContext(Scope)
 const groups=[[t('Empresas','Businesses'),t('Accesos, estacionamientos y locales comerciales.','Access roads, parking lots and retail spaces.'),'plazas-4',3],[t('Instituciones','Institutions'),t('Instalaciones deportivas, andenes y espacios de uso común.','Sports facilities, walkways and shared spaces.'),'deporte-2',4],[t('Propietarios','Property owners'),t('Preparación de terrenos y pavimentos para viviendas.','Site preparation and paving for residential projects.'),'concreto-1',2]]
 return <section className="wrap people"><h2>{t('Para quién construimos.','Who we build for.')}</h2><div>{groups.map(([name,txt,img,n])=><a key={name} href="#cotizar" onClick={()=>{if(!selected.includes(n))toggle(n)}}><figure><img src={'./assets/'+img+'.webp'} loading="lazy" alt=""/></figure><strong>{name}<Arrow rot={-45}/></strong><p>{txt}</p><span>{t('Solicitar presupuesto','Request an estimate')}</span></a>)}</div></section>
}
function items(c){return [...Object.values(c.cat).map(v=>v[0]),c.quote.building,c.quote.rental,...c.services.more.slice(0,2).map(v=>v[0]),c.quote.other]}
function Picks(){
 const {t,c}=useCopy(),{selected,toggle}=U.useContext(Scope),names=items(c)
 return <div className="picks"><h3>{t('¿Qué necesitás cotizar?','What do you need?')}</h3><p>{t('Elegí uno o varios servicios.','Choose one or more services.')}</p><div>{names.map((v,i)=><button aria-pressed={selected.includes(i)} type="button" key={i} onClick={()=>toggle(i)}><img loading="lazy" alt="" src={'./assets/t/'+['asfalto-3','concreto-2','tierra-7','plazas-4','deporte-2','plazas-3','tierra-1','plazas-6','asfalto-7','concreto-5'][i]+'.webp'}/><span>{v}</span><b>{selected.includes(i)?'✓':'+'}</b></button>)}</div></div>
}
function Summary(){
 const {selected,toggle}=U.useContext(Scope),{t,c}=useCopy()
 return <div className="scope" aria-live="polite"><div className="mini">{t('Servicios seleccionados','Selected services')} · {selected.length}</div>{selected.length?selected.map(i=><button key={i} type="button" onClick={()=>toggle(i)} aria-label={t('Quitar ','Remove ')+items(c)[i]}>{items(c)[i]} <span>×</span></button>):<p>{c.quote.unknown}</p>}</div>
}
