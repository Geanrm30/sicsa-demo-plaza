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
 const list=[
 ['volquete',t('Camión volquete','Dump truck'),t('Transporte de material','Material transport')],
 ['tractor',t('Tractor de orugas','Crawler dozer'),t('Movimiento de tierra','Earthmoving')],
 ['rodillo',t('Rodillo tándem','Tandem roller'),t('Compactación','Compaction')]]
 const [idx,change]=U.useState(0),slot=U.useRef(null),drag=U.useRef(0),scene=U.useRef(null)
 U.useEffect(()=>{
 const update=()=>{const el=slot.current,b=el.getBoundingClientRect(),p=jc(-b.top/(b.height-el.firstChild.offsetHeight),0,1)
 change(Math.round(p*2))
 document.body.classList.toggle('atFleet',b.bottom>innerHeight*.8)
 el.style.setProperty('--track',p)
 }
 update();addEventListener('scroll',update);addEventListener('resize',update)
 return ()=>{removeEventListener('scroll',update);removeEventListener('resize',update)}
 },[])
 function go(n){const el=slot.current;scrollTo({top:el.offsetTop+(el.offsetHeight-el.firstChild.offsetHeight)*((3+n)%3)/2,behavior:'smooth'})}
 const [id,label,desc]=list[idx]
 return <section id="inicio" ref={slot} data-label={c.nav.items[0][1]} className={'fleet '+(ready?'fleetReady':'')}>
 <div className="yard">
 <div className="slant"/><header className="yardnav wrap"><img src="./assets/logo-claro.webp" alt="SICSA Ingenieros Constructores"/><nav>{[['#tonalli',t('En obra','On site')],...c.nav.items.slice(1,4),['#contacto',c.nav.contact]].map(([link,title])=><a key={link} href={link}>{title}</a>)}</nav></header>
 <div className="wrap yardmid">
 <div className="yardcopy"><div className="mini"><em/> {t('Ingenieros constructores','Engineers & builders')} &nbsp; / &nbsp; Nicaragua</div>
 <h1>{t('Ingeniería','Engineering')}<br/>{t('que construye','that builds')}<span>.</span></h1>
 <p>{c.hero.sub}</p>
 <div className="yardlinks"><a className="ybtn" href="#cotizar">{c.hero.cta1}{selected.length?' ('+selected.length+')':''}<Arrow rot={-45}/></a><a href="#servicios">{c.hero.cta2}<Arrow rot={90}/></a></div></div>
 <div className="machine" ref={scene} onPointerDown={e=>drag.current=e.clientX} onPointerUp={e=>{if(Math.abs(e.clientX-drag.current)>40)go(idx+Math.sign(drag.current-e.clientX))}} onPointerMove={e=>{if(e.pointerType==='mouse'){let b=e.currentTarget.getBoundingClientRect();scene.current.style.setProperty('--dx',(e.clientX-b.left)/b.width-.5);scene.current.style.setProperty('--dy',(e.clientY-b.top)/b.height-.5)}}} onPointerLeave={()=>{scene.current.style.setProperty('--dx',0);scene.current.style.setProperty('--dy',0)}}>
 <div className="baseShadow"/>{list.map(([key,name],i)=><div key={key} className={'vehicle '+(i===idx?'present':i<idx?'past':'future')}><img src={'./assets/'+key+'.webp'} draggable="false" alt={t('Ilustración de ','Illustration of ')+name} aria-hidden={i!==idx}/></div>)}</div>
 </div>
 <div className="yardfoot wrap"><a href="#tonalli" className="mini down"><Arrow rot={90}/>{t('Explorar la obra','Explore the build')}</a>
 <div className="fleetname" key={id} aria-live="polite"><div className="mini">{desc}</div><strong>{label}</strong></div>
 <Viewer/><div className="fstep"><span>0{idx+1}</span><i><b/></i>03</div>
 <div className="fbuttons">{[-1,1].map(d=><button key={d} aria-label={d===1?t('Siguiente máquina','Next machine'):t('Máquina anterior','Previous machine')} onClick={()=>go(idx+d)}><Arrow rot={d===1?0:180}/></button>)}</div></div>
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
function Viewer(){
 const {t}=useCopy(),modal=U.useRef(null),view=U.useRef(null),[active,open]=U.useState(false),[i,set]=U.useState(0),[error,fail]=U.useState(false)
 const names=[t('Volquete','Dump truck'),t('Excavadora','Excavator'),t('Motoniveladora','Grader')]
 U.useEffect(()=>{if(!active)return
 let cleanup,cancel=false
 import('./visor.js').then(m=>{if(!cancel)cleanup=m.mount(view.current,i)}).catch(()=>fail(true))
 return ()=>{cancel=true;cleanup?.()}
 },[active,i])
 return <><button className="view3" onClick={()=>{open(true);modal.current.showModal()}}><svg width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/></svg>{t('Ver equipos en 3D','Explore in 3D')}</button>
 <dialog className="models" ref={modal} onClose={()=>open(false)}><button className="dismiss" aria-label={t('Cerrar','Close')} onClick={()=>modal.current.close()}>×</button><p className="mini">{t('Modelos ilustrativos','Illustrative models')}</p><h2>{names[i]}</h2>{error?<p>{t('Este visor requiere WebGL.','This viewer requires WebGL.')}</p>:<div ref={view} className="vport"/>}<p>{t('Arrastrá para girar el modelo.','Drag to rotate the model.')}</p><div>{names.map((v,k)=><button key={v} aria-pressed={i===k} onClick={()=>set(k)}>{v}</button>)}</div></dialog></>
}
