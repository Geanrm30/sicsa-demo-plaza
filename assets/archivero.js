/* Archivo de obras: un estante de carpetas, una por obra, con las fotos del perfil de SICSA. */
;(() => {
const en = () => document.documentElement.lang === 'en'
const t = (es, eng) => en() ? eng : es
const reduced = () => matchMedia(window.sicsaMotion?.reduce || '(prefers-reduced-motion: reduce)').matches
const pad = n => String(n).padStart(2, '0')
const seq = (p, a, b) => Array.from({length: b - a + 1}, (_, i) => p + (a + i))
// Los videos terminan en -v1, -v2…; su portada usa el mismo nombre en .webp, así el visor y las miniaturas los tratan como una foto más
const isVideo = p => /-v\d+$/.test(p)
const countLabel = l => { const v = l.filter(isVideo).length, f = l.length - v; return f + t(' fotos', ' photos') + (v ? '  ·  ' + v + t(v > 1 ? ' videos' : ' video', v > 1 ? ' videos' : ' video') : '') }

// Fotos por obra: c = foto de portada, l = lista. Ruta grande ./assets/<x>.webp, miniatura ./assets/t/<x>.webp
const fotos = {
 drenaje: {c: 1, l: seq('obras/drenaje-2010-', 1, 11)},
 primavera: {c: 7, l: [18, 17, 16, 14, 19, 20, 13, 15].map(n => 'asfalto-' + n)},
 velasquez: {c: 20, l: seq('obras/velasquez-2012-', 1, 27)},
 magfor: {c: 3, l: seq('obras/magfor-2014-', 1, 6)},
 caminos: {c: 18, l: seq('obras/jinotega-2009-', 1, 22)},
 conchita: {c: 5, l: seq('obras/conchita-', 1, 13)},
 miraflores: {c: 3, l: seq('obras/miraflores-', 1, 7)},
 fomav: {c: 12, l: seq('obras/fomav-2013-', 1, 17)},
 puerto: {c: 9, l: [...seq('obras/puerto-2013-', 1, 15), ...seq('obras/puerto-2013-v', 1, 3)]},
 jinotega: {c: 15, l: seq('edificios-', 1, 16)},
 pallais: {c: 26, l: seq('obras/pallais-', 1, 35)},
 puma: {c: 2, l: seq('obras/puma-', 1, 5)},
 velero: {c: 8, l: [1, 2, 4, 6, 7, 11, 12, 13, 14, 15, 17, 19, 20, 21, 22, 23].map(n => 'obras/velero-' + n)},
 hidrotecnias: {c: 7, l: seq('obras/hidrotecnias-', 1, 9)},
 crucero: {c: 3, l: seq('obras/crucero-', 1, 7)},
 pantasma: {c: 9, l: seq('obras/pantasma-', 1, 16)},
 sanandres: {c: 3, l: seq('obras/sanandres-', 1, 6)},
 petronic: {c: 2, l: [1, 2, 3, ...seq('', 5, 19)].map(n => 'obras/petronic-' + n)},
 coyotepe: {c: 4, l: [...seq('obras/coyotepe-', 1, 20), ...seq('obras/coyotepe-v', 1, 2)]},
 matagalpa: {c: 60, l: [...seq('obras/matagalpa-', 1, 67), 'obras/matagalpa-v1']},
 unopetrol: {c: 3, l: seq('obras/unopetrol-', 1, 4)},
 notredame: {c: 1, l: ['obras/notredame-1','obras/notredame-2','asfalto-8','obras/notredame-3','obras/notredame-4','obras/notredame-5','obras/notredame-6','obras/notredame-7']},
 montecielo: {c: 3, l: ['obras/montecielo-1','obras/montecielo-2','asfalto-11','obras/montecielo-3','obras/montecielo-5','obras/montecielo-6','obras/montecielo-7','obras/montecielo-8','obras/montecielo-9','obras/montecielo-10','obras/montecielo-11','obras/montecielo-12']},
 jaguar: {c: 25, l: ['obras/jaguar-1','obras/jaguar-2','obras/jaguar-3','tierra-8','obras/jaguar-4','obras/jaguar-5','tierra-7','obras/jaguar-6','obras/jaguar-7','concreto-6','obras/jaguar-8','concreto-7','obras/jaguar-9','obras/jaguar-10','tierra-9','deporte-9','obras/jaguar-11','deporte-6','deporte-4','deporte-8','obras/jaguar-12','deporte-1','deporte-3','deporte-7','deporte-5','deporte-2']},
 uamcalle: {c: 5, l: ['obras/uamcalle-1','obras/uamcalle-2','obras/uamcalle-3','obras/uamcalle-4','asfalto-12','obras/uamcalle-5','obras/uamcalle-6','obras/uamcalle-7']},
 tule: {c: 4, l: ['obras/tule-1','obras/tule-2','obras/tule-3','obras/tule-4','obras/tule-5','obras/tule-6','asfalto-2','asfalto-3','obras/tule-7','asfalto-6','obras/tule-8','obras/tule-9','obras/tule-10','obras/tule-11','obras/tule-12','obras/tule-13','obras/tule-15','obras/tule-16','obras/tule-17','obras/tule-18','asfalto-10']},
 chinandega: {c: 8, l: ['obras/chinandega-1','obras/chinandega-2','obras/chinandega-3','obras/chinandega-4','obras/chinandega-5','obras/chinandega-6','obras/chinandega-7','obras/chinandega-8','obras/chinandega-9','obras/chinandega-10','obras/chinandega-11','obras/chinandega-12','obras/chinandega-13','obras/chinandega-14','obras/chinandega-15','obras/chinandega-16','obras/chinandega-17','obras/chinandega-18','obras/chinandega-19','obras/chinandega-20','obras/chinandega-21','obras/chinandega-22','obras/chinandega-23']},
 kaitai: {c: 2, l: ['asfalto-1','obras/kaitai-1','obras/kaitai-2','obras/kaitai-3','obras/kaitai-4','obras/kaitai-5','obras/kaitai-6','obras/kaitai-7','obras/kaitai-8','obras/kaitai-9','obras/kaitai-10','obras/kaitai-11']},
 esteli: {c: 5, l: ['obras/esteli-1','asfalto-7','obras/esteli-2','obras/esteli-3','obras/esteli-4','obras/esteli-5','obras/esteli-6','obras/esteli-7','obras/esteli-8','obras/esteli-9']},
 tonalli: {c: 10, l: ['obras/tonalli-1','plazas-3','plazas-7','tierra-4','plazas-4','tierra-6','obras/tonalli-3','tierra-3','plazas-2','tierra-2','plazas-1','tierra-5','plazas-5','tierra-1','plazas-6','concreto-4','concreto-5','concreto-2','concreto-1','concreto-3']},
 pueblo: {c: 4, l: ['obras/pueblo-1','obras/pueblo-2','obras/pueblo-3','asfalto-4','asfalto-5','obras/pueblo-4','obras/pueblo-5','obras/pueblo-6','obras/pueblo-7','obras/pueblo-8','asfalto-9','obras/pueblo-9','obras/pueblo-10','obras/pueblo-11','obras/pueblo-12','obras/pueblo-13','obras/pueblo-14','obras/pueblo-15','obras/pueblo-16','obras/pueblo-17','obras/pueblo-18','obras/pueblo-19','obras/pueblo-20','obras/pueblo-21']},}

const tipos = {
 asfalto: ['Carpeta asfáltica', 'Asphalt paving', '#ffc326'],
 tratamiento: ['Tratamiento superficial', 'Surface treatment', '#ffc326'],
 edificacion: ['Edificación', 'Building', '#e9e6dd'],
 drenaje: ['Drenaje y redes', 'Drainage and sewers', '#6fb3d2'],
 tierra: ['Movimiento de tierra', 'Earthworks', '#d39a5c'],
 deporte: ['Obra deportiva', 'Sports facility', '#7cc47f'],
 parque: ['Parque', 'Park', '#7cc47f'],
 mantenimiento: ['Mantenimiento vial', 'Road maintenance', '#ff8a3d'],
 seguridad: ['Seguridad vial', 'Road safety', '#ffc326'],
 puente: ['Puente y drenaje mayor', 'Bridge and major drainage', '#6fb3d2']
}

// [fotos, año, año mostrado, nombre es, nombre en, lugar, cliente es, cliente en, medida, tipo]
// Sin año en el perfil: año 0, van al final y no muestran año.
const obras = [
 ['caminos', 2009, '2009', 'Reparación de caminos rurales terciarios', 'Repair of rural tertiary roads', 'Jinotega', '', '', '', 'mantenimiento'],
 ['conchita', 2009, '2009', 'Construcción del parque Conchita Palacios', 'Conchita Palacios Park construction', 'Managua', '', '', '', 'parque'],
 ['drenaje', 2010, '2010', 'Drenaje del Bo. Roberto Calderón', 'Drainage, Roberto Calderón neighborhood', 'Managua', '', '', '', 'drenaje'],
 ['primavera', 2012, '2012', 'Calles asfaltadas del barrio La Primavera', 'Asphalt streets in La Primavera', 'Managua', '', '', '', 'asfalto'],
 ['velasquez', 2012, '2012', 'Parque Luis Alfonso Velásquez, primera etapa', 'Luis Alfonso Velásquez Park, phase one', 'Managua', 'Alcaldía de Managua', 'Managua City Hall', '', 'parque'],
 ['puerto', 2013, '2013', 'Pavimentación de calles y parqueo del Puerto Salvador Allende, primera etapa', 'Street and parking lot paving at Puerto Salvador Allende, phase one', 'Managua', '', '', '', 'asfalto'],
 ['fomav', 2013, '2013', 'Revestimiento y mantenimiento de carreteras', 'Road gravel surfacing and maintenance', '', 'FOMAV', 'FOMAV', '', 'mantenimiento'],
 ['magfor', 2014, '2014', 'Laboratorio del MAGFOR', 'MAGFOR laboratory', '', 'MAGFOR', 'MAGFOR', '', 'edificacion'],
 ['jinotega', 2015, '2014–2015', 'Complejo Judicial de Jinotega', 'Jinotega Judicial Complex', 'Jinotega', 'Corte Suprema de Justicia', 'Supreme Court of Justice', '', 'edificacion'],
 ['pallais', 2017, '2017', 'Redes sanitarias y colectora principal, barrio Azarías H. Pallais', 'Sewer network and main collector, Azarías H. Pallais neighborhood', 'León', 'Alcaldía de León e INVUR', 'León City Hall and INVUR', '', 'drenaje'],
 ['puma', 2018, '2018', 'Calles de acceso a la refinería y oficinas centrales de Puma Energy', 'Access roads to the Puma Energy refinery and head office', 'Managua', 'Puma Energy', 'Puma Energy', '21 100 m²', 'asfalto'],
 ['velero', 2018, '2018', 'Obras viales del desarrollo turístico El Velero', 'Roadworks at the El Velero tourism development', 'Nagarote, León', 'OBRINSA', 'OBRINSA', '8 818 m²', 'asfalto'],
 ['hidrotecnias', 2018, '2018', 'Cuatro hidrotecnias (mega reservorios de agua)', 'Four large water reservoirs', 'Villa Nueva y Somotillo', '', '', '', 'tierra'],
 ['petronic', 2019, '2019', 'Remodelación de la oficina central de PETRONIC', 'PETRONIC head office remodeling', 'Managua', 'PETRONIC', 'PETRONIC', '', 'edificacion'],
 ['coyotepe', 2019, '2019', 'Carpeta asfáltica, estación de servicio Puma El Coyotepe', 'Asphalt paving, Puma El Coyotepe service station', 'Masaya', 'Puma Energy', 'Puma Energy', '', 'asfalto'],
 ['sanandres', 2019, '2019', 'Doble tratamiento superficial, residencial Altos de San Andrés', 'Double surface treatment, Altos de San Andrés', 'Xiloá, Managua', '', '', '', 'tratamiento'],
 ['crucero', 2019, '2019', 'Rehabilitación y recarpeteo de calles de El Crucero', 'Street rehabilitation and resurfacing, El Crucero', 'El Crucero, Managua', 'Alcaldía de El Crucero', 'El Crucero City Hall', '', 'asfalto'],
 ['pantasma', 2019, '2019', 'Mezcla asfáltica, proyecto Pantasma–Wiwilí', 'Asphalt paving, Pantasma–Wiwilí project', 'Jinotega', '', '', '', 'asfalto'],
 ['unopetrol', 2020, '2020', 'Carpeta asfáltica, estación de servicio Unopetrol Norte', 'Asphalt paving, Unopetrol Norte service station', 'Managua', 'Unopetrol', 'Unopetrol', '', 'asfalto'],
 ['miraflores', 2022, '2022', 'Obras de adaptación al cambio climático en la red vial nacional, lote 4', 'Climate adaptation works on the national road network, lot 4', 'Puente Miraflores, Mateare', 'PRODECON', 'PRODECON', '', 'puente'],
 ['matagalpa', 2023, '2023', 'Seguridad vial en la NIC-3: Quebrada Honda y acceso a la base Waswalí', 'Road safety on NIC-3: Quebrada Honda and Waswalí base access', 'Matagalpa', 'PRODECON', 'PRODECON', '', 'seguridad'],
 ['notredame', 2025, '2025', 'Parqueo del Notre Dame International School', 'Notre Dame International School parking lot', 'Managua', 'Grupo 4 Effe', 'Grupo 4 Effe', '3 183 m²', 'asfalto'],
 ['montecielo', 2025, '2025', 'Tratamiento simple, residencial Monte Cielo', 'Single surface treatment, Monte Cielo', 'Km 14 carretera a Masaya', 'La Gaviota S.A.', 'La Gaviota S.A.', '', 'tratamiento'],
 ['jaguar', 2025, '2025', 'Jaguar Stadium, Universidad UAM', 'Jaguar Stadium, UAM university', 'Managua', 'UAM', 'UAM', '', 'deporte'],
 ['tule', 2026, '2026', 'Mezcla asfáltica modificada, tramo El Tule–San Carlos', 'Polymer-modified asphalt, El Tule–San Carlos road', 'Río San Juan', 'COSEPSA', 'COSEPSA', '', 'asfalto'],
 ['uamcalle', 0, '', 'Estabilización de base y asfalto, calle interna de la UAM', 'Base stabilization and asphalt, UAM internal road', 'Managua', 'UAM', 'UAM', '', 'asfalto'],
 ['chinandega', 0, '', 'Mezcla asfáltica en caliente en la ciudad de Chinandega', 'Hot-mix asphalt in the city of Chinandega', 'Chinandega', '', '', '', 'asfalto'],
 ['kaitai', 0, '', 'Mezcla asfáltica en caliente en Kaitai Nicaragua', 'Hot-mix asphalt at Kaitai Nicaragua', '', 'Kaitai Nicaragua S.A.', 'Kaitai Nicaragua S.A.', '', 'asfalto'],
 ['esteli', 0, '', 'Mezcla asfáltica en caliente en la ciudad de Estelí', 'Hot-mix asphalt in the city of Estelí', 'Estelí', '', '', '', 'asfalto'],
 ['tonalli', 0, '', 'Movimiento de tierra, Plaza Tonalli', 'Earthmoving, Plaza Tonalli', 'Km 8 carretera a Masaya', '', '', '', 'tierra'],
 ['pueblo', 0, '', 'Mezcla asfáltica en caliente, Calles para el Pueblo', 'Hot-mix asphalt, Calles para el Pueblo program', 'Managua', '', '', '', 'asfalto']
]
const N = obras.length
const COPIES = 3
const START = 0
const yearOf = o => o[2]
const smooth = x => x * x * (3 - 2 * x)
const clamp = (x, a, b) => Math.min(b, Math.max(a, x))

function build() {
 const section = document.createElement('section')
 section.id = 'archivo'
 section.className = 'arch'
 section.setAttribute('aria-labelledby', 'h-arch')
 section.innerHTML = `<div class="archWrap">
  <header class="archHead"><p class="archLabel"></p><h2 id="h-arch"></h2><p class="archSub"></p></header>
 </div>
 <div class="archShelf" role="group">
  <div class="archFloor" aria-hidden="true"></div>
  <div class="archStage"></div>
  <span class="archRing" aria-hidden="true"></span>
  <i class="archProbe" aria-hidden="true"></i>
 </div>
 <div class="archCap" aria-live="polite">
  <button type="button" class="archArrow archPrev"><svg viewBox="0 0 24 12" aria-hidden="true"><path d="M6 1L1 6l5 5M1 6h23"/></svg></button>
  <div class="archMask archTitle"></div>
  <button type="button" class="archArrow archNext"><svg viewBox="0 0 24 12" aria-hidden="true"><path d="M18 1l5 5-5 5M23 6H0"/></svg></button>
  <div class="archMask archMeta"></div>
  <div class="archMask archCount"></div>
 </div>
 <dialog class="archSheet">
  <div class="archBg" aria-hidden="true"></div>
  <div class="archSheetIn">
   <button type="button" class="archClose"></button>
   <div class="archInfo">
    <div class="archLine"><p class="archTag"></p></div>
    <div class="archLine"><h3></h3></div>
    <div class="archLine"><p class="archFacts"></p></div>
    <p class="archStamp" aria-hidden="true"></p>
   </div>
   <figure class="archPhoto">
    <div class="archFrame">
     <img class="archImg" alt="" decoding="async">
     <video class="archVid" controls playsinline preload="none" hidden></video>
     <button type="button" class="archArrow archPPrev"><svg viewBox="0 0 24 12" aria-hidden="true"><path d="M6 1L1 6l5 5M1 6h23"/></svg></button>
     <button type="button" class="archArrow archPNext"><svg viewBox="0 0 24 12" aria-hidden="true"><path d="M18 1l5 5-5 5M23 6H0"/></svg></button>
    </div>
    <figcaption><span class="archPCount"></span></figcaption>
    <div class="archStrip"></div>
   </figure>
  </div>
 </dialog>`

 const shelf = section.querySelector('.archShelf')
 const stage = section.querySelector('.archStage')
 const ring = section.querySelector('.archRing')
 const sheet = section.querySelector('.archSheet')
 const img = sheet.querySelector('.archImg')
 const vid = sheet.querySelector('.archVid')
 const frameEl = sheet.querySelector('.archFrame')
 const strip = sheet.querySelector('.archStrip')

 // Carpetas: N obras repetidas COPIES veces para que el estante dé la vuelta sin saltos
 const tapes = []
 for (let c = 0; c < COPIES; c++) obras.forEach((o, i) => {
  const el = document.createElement('div')
  el.className = 'archTape'
  const tipo = tipos[o[9]]
  el.style.setProperty('--band', tipo[2])
  el.innerHTML = `<div class="archSp"><i class="archHole"></i><b class="archYr"></b><span class="archName"></span><em>SICSA · ${pad(i + 1)}</em></div><div class="archCv"><span class="archCvTag">${pad(i + 1)} / ${N}</span></div>`
  el.addEventListener('click', () => clickTape(c * N + i))
  stage.appendChild(el)
  tapes.push({el, sp: el.firstChild, cv: el.lastChild, i, v: c * N + i, lift: 0, loaded: false})
 })

 let H = 0, ws = 0, d = 0, gap = 0, U = 0, XS = [], W = 0
 const P = 1400
 function measure() {
  W = shelf.clientWidth
  H = shelf.querySelector('.archProbe').offsetHeight || 300
  ws = H * 0.17
  d = H * 1.333
  gap = H * 0.035
  U = H * (innerWidth < 768 ? 1.05 : 1.3)
  XS = []
  let acc = 0
  for (let u = 0; u <= 3 * U + 4; u += 2) { XS.push(acc); acc += 2 / (1 + Math.pow(u / U, 1.6)) }
  tapes.forEach(tp => {
   tp.el.style.setProperty('--ws', ws + 'px')
   tp.el.style.setProperty('--d', d + 'px')
  })
 }
 const scl = u => 1 / (1 + Math.pow(Math.abs(u) / U, 1.6))
 const xsc = u => Math.sign(u) * (XS[Math.min(XS.length - 1, Math.round(Math.abs(u) / 2))] || 0)
 const B = r => Math.abs(r) < 1 ? (r + Math.sin(Math.PI * r) / Math.PI) / 2 : Math.sign(r) * 0.5
 const F = r => r * (ws + gap) + (d - ws + 1.4 * gap) * B(r)
 const TOTAL = N * COPIES
 const rel = (v, s) => { let r = ((v - s) % TOTAL + TOTAL) % TOTAL; return r >= TOTAL / 2 ? r - TOTAL : r }

 let s = N + START, T = N + START, active = -1
 let tiltX = 0, tiltY = 0, mx = -1, my = -1, hover = null
 let drag = null, dragged = false
 let last = performance.now(), running = false, visible = false

 function caption(dir) {
  const o = obras[active]
  const parts = [
   [section.querySelector('.archTitle'), t(o[3], o[4])],
   [section.querySelector('.archMeta'), [yearOf(o), t(tipos[o[9]][0], tipos[o[9]][1]), o[5], t(o[6], o[7]), o[8]].filter(Boolean).join('  ·  ')],
   [section.querySelector('.archCount'), pad(active + 1) + ' / ' + N + '  ·  ' + countLabel(fotos[o[0]].l)]
  ]
  parts.forEach(([mask, text]) => {
   const span = document.createElement('span')
   span.textContent = text
   const old = [...mask.children]
   mask.appendChild(span)
   if (!dir || reduced()) { old.forEach(x => x.remove()); return }
   const opt = {duration: 650, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both'}
   span.animate([{transform: `translateY(${dir * 105}%)`}, {transform: 'translateY(0)'}], opt)
   old.forEach(x => {
    const from = getComputedStyle(x).transform
    x.animate([{transform: from === 'none' ? 'translateY(0)' : from}, {transform: `translateY(${-dir * 105}%)`}], opt).finished.then(() => x.remove(), () => {})
   })
  })
  shelf.setAttribute('aria-label', t('Estante de obras. Carpeta abierta: ', 'Project shelf. Open folder: ') + t(o[3], o[4]))
 }

 // Portada: primero la miniatura (rápida); la carpeta del frente y sus vecinas pasan a la foto grande, que se ve nítida en pantallas de alta densidad
 function loadCover(tp, hd) {
  const f = fotos[obras[tp.i][0]], src = f.l[f.c]
  if (!tp.loaded) { tp.loaded = true; tp.cv.style.backgroundImage = `url("./assets/t/${src}.webp")` }
  if (!hd || tp.hd) return
  tp.hd = true
  const big = new Image()
  big.onload = () => { tp.cv.style.backgroundImage = `url("./assets/${src}.webp")` }
  big.src = `./assets/${src}.webp`
 }

 function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000)
  last = now
  const red = reduced()
  const k = drag ? 18 : 5.2
  s = red ? T : s + (T - s) * (1 - Math.exp(-k * dt))
  if (Math.abs(T - s) < 0.0005) s = T
  if (s > N * 2.5 || s < N * 0.5) { const sh = s > N * 2.5 ? -N : N; s += sh; T += sh; if (drag) drag.T0 += sh }
  const a = ((Math.round(s) % N) + N) % N
  if (a !== active) { const dir = active < 0 ? 0 : Math.sign(T - s) || 1; active = a; caption(dir) }

  const settled = Math.abs(T - s) < 0.3
  const cy = shelf.clientHeight / 2
  const onCover = mx >= 0 && settled && !sheet.open && Math.abs(mx - W / 2) < 0.55 * d && Math.abs(my - cy) < 0.55 * H
  const gy = onCover ? (mx - W / 2) / (0.55 * d) * 8 : mx >= 0 ? (mx - W / 2) / W * 4 : 0
  const gx = onCover ? -(my - cy) / (H / 2) * 5 : 0
  const e7 = red ? 1 : 1 - Math.exp(-7 * dt)
  tiltY += (gy - tiltY) * e7
  tiltX += (gx - tiltX) * e7
  shelf.classList.toggle('isOpenable', onCover)

  for (const tp of tapes) {
   const r = rel(tp.v, s)
   const o = smooth(Math.max(0, 1 - Math.abs(r)))
   const u = F(r)
   if (Math.abs(u) > U * 1.95) { if (!tp.hidden) { tp.el.style.visibility = 'hidden'; tp.hidden = true } continue }
   if (tp.hidden) { tp.el.style.visibility = ''; tp.hidden = false }
   if (Math.abs(r) < 4) loadCover(tp, Math.abs(r) < 1.5)
   const want = hover === tp && Math.abs(r) > 0.5 ? 1 : 0
   tp.lift += (want - tp.lift) * (red ? 1 : 1 - Math.exp(-12 * dt))
   const sc = scl(u), kk = 1 / sc
   const z = P * (1 - kk) + o * H * 0.1
   const x = xsc(u) * kk
   const y = (H * 0.5 * (1 - sc) * 0.42 + o * H * 0.012 - tp.lift * H * 0.05) * kk
   const ry = Math.sign(u) * Math.min(1, Math.abs(u) / U) * 26 * (1 - o) - 90 * o + tiltY * o
   tp.el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,${z.toFixed(2)}px) rotateX(${(tiltX * o).toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`
   tp.el.style.zIndex = Math.round(3000 + z)
   tp.sp.style.setProperty('--shade', Math.min(0.6, o * 0.55 + (1 - sc) * 0.32).toFixed(3))
   tp.cv.style.setProperty('--shade', ((1 - o) * 0.82).toFixed(3))
   tp.el.classList.toggle('isActive', Math.abs(r) < 0.5)
  }
  const ringK = sheet.open ? 0 : smooth(Math.max(0, 1 - Math.abs(T - s) * 3))
  ring.style.transform = `translate(-50%,-50%) scale(${ringK.toFixed(3)})`
  ring.style.left = (W / 2 - d / 2 + 18) + 'px'
  ring.style.top = (cy + H * 0.36) + 'px'

  const moving = Math.abs(T - s) > 0.0005 || Math.abs(gy - tiltY) > 0.01 || Math.abs(gx - tiltX) > 0.01 || tapes.some(tp => tp.lift > 0.002 && tp !== hover) || (hover && hover.lift < 0.998 && Math.abs(rel(hover.v, s)) > 0.5)
  if (visible && (moving || drag)) requestAnimationFrame(frame)
  else running = false
 }
 function kick() {
  if (running || !visible) return
  running = true
  last = performance.now()
  requestAnimationFrame(frame)
 }

 function go(n) { T = Math.round(T) + n; kick() }
 function clickTape(v) {
  if (dragged) return
  const r = rel(v, T)
  if (Math.abs(r) < 0.5) openSheet()
  else { T = Math.round(T + r); kick() }
 }

 section.querySelector('.archPrev').addEventListener('click', () => go(-1))
 section.querySelector('.archNext').addEventListener('click', () => go(1))
 shelf.tabIndex = 0
 shelf.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
  else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openSheet() }
 })

 shelf.addEventListener('pointerdown', e => {
  if (e.button !== 0) return
  drag = {x: e.clientX, T0: T, id: e.pointerId, moved: false}
  dragged = false
 })
 addEventListener('pointermove', e => {
  const rect = shelf.getBoundingClientRect()
  if (e.pointerType === 'mouse') {
   mx = e.clientX - rect.left
   my = e.clientY - rect.top
   if (my < 0 || my > rect.height) mx = my = -1
   const el = e.target.closest?.('.archTape')
   hover = el ? tapes.find(tp => tp.el === el) : null
  }
  if (!drag || e.pointerId !== drag.id) { if (e.pointerType === 'mouse') kick(); return }
  const dx = e.clientX - drag.x
  if (!drag.moved && Math.abs(dx) > 5) { drag.moved = true; dragged = true; shelf.setPointerCapture?.(e.pointerId); shelf.classList.add('isDragging') }
  if (drag.moved) T = drag.T0 - dx / (ws + gap)
  kick()
 })
 const end = e => {
  if (!drag || (e && e.pointerId !== drag.id)) return
  if (drag.moved) T = Math.round(T)
  drag = null
  shelf.classList.remove('isDragging')
  setTimeout(() => { dragged = false }, 0)
  kick()
 }
 addEventListener('pointerup', end)
 addEventListener('pointercancel', end)
 shelf.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { mx = my = -1; hover = null; kick() } })

 // Hoja de detalle
 // El visor es una <img> normal: nada de máscaras ni filtros SVG, que en el celular tardan en pintarse y dejaban cuadros vacíos
 let photo = 0, sheetAnim = null, wipe = null, wipeId = 0
 const thumbOf = n => './assets/t/' + fotos[obras[active][0]].l[n] + '.webp'
 function stopVideo() {
  if (vid.hidden) return
  vid.pause()
  vid.removeAttribute('src')
  vid.load()
  vid.hidden = true
 }
 let photoRequest = 0
 function showPhoto(i, dir) {
  const o = obras[active], list = fotos[o[0]].l
  const prev = photo
  photo = (i + list.length) % list.length
  const request = ++photoRequest, big = './assets/' + list[photo] + '.webp'
  if (dir && prev !== photo && !reduced() && img.complete && img.naturalWidth) {
   // la foto anterior queda debajo y la nueva entra encima con un fundido corto.
   // Solo mueve opacidad y posición: el celular no redibuja nada durante el cambio.
   wipe?.finish()
   frameEl.querySelectorAll('.archImgOld').forEach(x => x.remove())
   const token = ++wipeId
   const old = img.cloneNode()
   old.className = 'archImg archImgOld'
   old.removeAttribute('alt')
   frameEl.insertBefore(old, img)
   img.style.opacity = '0'
   img.src = thumbOf(photo)
   const done = () => { old.remove(); img.style.opacity = '' }
   const go = () => {
    if (token !== wipeId || !old.isConnected) { done(); return }
    img.style.opacity = ''
    wipe = img.animate([{opacity: 0, transform: `translateX(${dir * 24}px)`}, {opacity: 1, transform: 'none'}], {duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)'})
    wipe.finished.then(done, done)
   }
   img.decode().then(go, go)
  } else {
   img.src = thumbOf(photo)
  }
  // La portada puede estar en caché antes de showModal(). Solo importa
  // que siga siendo la última solicitud, incluso al cambiar de obra.
  img.style.objectFit = 'contain'
  const pre = new Image()
  pre.src = big
  pre.decode().then(() => {
   if (request !== photoRequest) return
   // Evitar estirar las fotos pequeñas extraídas del perfil en escritorio.
   if (Math.max(pre.naturalWidth, pre.naturalHeight) < 800) img.style.objectFit = 'scale-down'
   img.src = big
  }, () => {})
  ;[1, -1, 2].forEach(d => { new Image().src = './assets/' + list[(photo + d + list.length) % list.length] + '.webp' })
  const video = isVideo(list[photo])
  if (video) {
   vid.poster = big
   vid.src = './assets/' + list[photo] + '.mp4'
   vid.hidden = false
  } else stopVideo()
  img.alt = video ? '' : t(o[3], o[4]) + ' — ' + t('foto ', 'photo ') + (photo + 1) + t(' de ', ' of ') + list.length
  vid.setAttribute('aria-label', t(o[3], o[4]) + ' — video')
  sheet.querySelector('.archPCount').textContent = pad(photo + 1) + ' / ' + pad(list.length)
  ;[...strip.children].forEach((b, n) => b.setAttribute('aria-current', n === photo ? 'true' : 'false'))
  const cur = strip.children[photo]
  if (cur) strip.scrollTo({left: cur.offsetLeft - strip.clientWidth / 2 + cur.clientWidth / 2, behavior: reduced() ? 'auto' : 'smooth'})
 }
 function fillSheet() {
  const o = obras[active]
  const list = fotos[o[0]].l
  sheet.setAttribute('aria-label', t(o[3], o[4]))
  sheet.querySelector('.archTag').textContent = t('Carpeta ', 'Folder ') + pad(active + 1) + ' / ' + N + '  ·  ' + t(tipos[o[9]][0], tipos[o[9]][1])
  sheet.querySelector('h3').textContent = t(o[3], o[4])
  sheet.querySelector('.archFacts').textContent = [yearOf(o), o[5], t(o[6], o[7]), o[8]].filter(Boolean).join('  ·  ')
  sheet.querySelector('.archStamp').textContent = [t('Entregada', 'Delivered'), yearOf(o)].filter(Boolean).join('  ·  ')
  strip.replaceChildren(...list.map((src, n) => {
   const b = document.createElement('button')
   b.type = 'button'
   b.setAttribute('aria-label', isVideo(src) ? 'Video' : t('Foto ', 'Photo ') + (n + 1))
   if (isVideo(src)) b.className = 'isVideo'
   const img = document.createElement('img')
   img.src = './assets/t/' + src + '.webp'
   img.alt = ''
   img.decoding = 'async'
   b.appendChild(img)
   b.addEventListener('click', () => showPhoto(n, Math.sign(n - photo)))
   return b
  }))
 }
 // La hoja crece desde la portada del estante y la foto misma viaja de la portada al visor (y de vuelta al cerrar).
 // No hay copias ni elementos que se oculten: la hoja empieza transparente, así debajo siempre se ve la portada real.
 const EASE_OPEN = 'cubic-bezier(.22,1,.36,1)', EASE_CLOSE = 'cubic-bezier(.55,0,.25,1)'
 function activeCover() {
  const tp = tapes.find(x => x.el.classList.contains('isActive'))
  return tp ? tp.cv.getBoundingClientRect() : null
 }
 // Solo transform y opacity: el celular las anima sin redibujar, así no parpadea.
 function fitCover(c) {
  const f = img.getBoundingClientRect()
  const iw = img.naturalWidth || 4, ih = img.naturalHeight || 3
  const k = Math.min(f.width / iw, f.height / ih, img.style.objectFit === 'scale-down' ? 1 : Infinity), w = iw * k, h = ih * k
  const k2 = Math.min(c.width / w, c.height / h)
  const cx = c.left + c.width / 2, cy = c.top + c.height / 2
  const lx = f.width / 2, ly = f.height / 2
  return `translate(${cx - f.left - lx * k2}px, ${cy - f.top - ly * k2}px) scale(${k2})`
 }
 const chrome = () => sheet.querySelectorAll('.archClose, .archInfo, .archPhoto figcaption, .archStrip')
 async function openSheet() {
  if (sheet.open) return
  T = Math.round(T)
  s = T
  kick()
  fillSheet()
  const from = reduced() ? null : activeCover()
  photo = fotos[obras[active][0]].c
  showPhoto(photo, 0)
  if (from) {
   try { await img.decode() } catch {}
   if (sheet.open) return
   sheet.classList.add('isFlying')
  }
  sheet.scrollTop = 0
  sheet.showModal()
  sheetAnim?.cancel()
  sheet.querySelector('.archClose').focus({preventScroll: true})
  if (!from) return
  const D = 760
  const bg = sheet.querySelector('.archBg')
  sheetAnim = bg.animate([{opacity: 0}, {opacity: 1}], {duration: D * .55, easing: 'linear', fill: 'backwards'})
  img.animate([{transform: fitCover(from), opacity: 0}, {opacity: 1, offset: .18}, {transform: 'none', opacity: 1}], {duration: D, easing: EASE_OPEN, fill: 'backwards'})
  chrome().forEach(el => { if (el !== strip) el.animate([{opacity: 0}, {opacity: 1}], {duration: 300, delay: D * .5, easing: 'ease-out', fill: 'backwards'}) })
  sheet.querySelectorAll('.archLine > *').forEach((el, i) => el.animate([{transform: 'translateY(110%)'}, {transform: 'translateY(0)'}], {duration: 650, delay: 380 + i * 70, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards'}))
  // el sello cae sobre la ficha cuando ya están los datos, como un timbre de papel
  sheet.querySelector('.archStamp').animate([{transform: 'rotate(-14deg) scale(1.9)', opacity: 0}, {transform: 'rotate(-5deg) scale(.94)', opacity: 1, offset: .72}, {transform: 'rotate(-6deg) scale(1)', opacity: 1}], {duration: 340, delay: 820, easing: 'cubic-bezier(.3,0,.2,1)', fill: 'backwards'})
  strip.animate([{transform: 'translateY(16px)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 500, delay: 520, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards'})
  img.getAnimations()[0].finished.then(() => sheet.classList.remove('isFlying'), () => {})
 }
 function closeSheet() {
  if (!sheet.open || sheet.classList.contains('isClosing')) return
  sheet.classList.add('isClosing')
  vid.pause()
  sheet.getAnimations({subtree: true}).forEach(x => x.cancel())
  wipe = null
  frameEl.querySelectorAll('.archImgOld').forEach(x => x.remove())
  const to = activeCover()
  const finish = () => {
   sheet.close()
   stopVideo()
   sheet.getAnimations({subtree: true}).forEach(x => x.cancel())
   sheet.classList.remove('isClosing', 'isFlying')
   shelf.focus({preventScroll: true})
   kick()
  }
  if (reduced() || !to) { finish(); return }
  const D = 560
  sheet.classList.add('isFlying')
  chrome().forEach(el => el.animate([{opacity: 1}, {opacity: 0}], {duration: 160, easing: 'ease-out', fill: 'forwards'}))
  sheet.querySelector('.archBg').animate([{opacity: 1}, {opacity: 0, offset: .5}, {opacity: 0}], {duration: D, easing: 'linear', fill: 'forwards'})
  img.animate([{transform: 'none', opacity: 1}, {opacity: 1, offset: .62}, {transform: fitCover(to), opacity: 0}], {duration: D, easing: EASE_CLOSE, fill: 'forwards'}).finished.then(finish, finish)
 }
 sheet.addEventListener('cancel', e => { e.preventDefault(); closeSheet() })
 sheet.querySelector('.archClose').addEventListener('click', closeSheet)
 sheet.querySelector('.archPPrev').addEventListener('click', () => showPhoto(photo - 1, -1))
 sheet.querySelector('.archPNext').addEventListener('click', () => showPhoto(photo + 1, 1))
 sheet.addEventListener('keydown', e => {
  if (e.target.closest('.archStrip')) return
  if (e.key === 'ArrowRight') { e.preventDefault(); showPhoto(photo + 1, 1) }
  if (e.key === 'ArrowLeft') { e.preventDefault(); showPhoto(photo - 1, -1) }
 })
 let swipe = null
 frameEl.addEventListener('pointerdown', e => { swipe = e.isPrimary && !e.target.closest('button, video') ? e.clientX : null })
 frameEl.addEventListener('pointerup', e => {
  if (swipe === null) return
  const dx = e.clientX - swipe
  swipe = null
  if (Math.abs(dx) > 50) showPhoto(photo + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1)
 })

 function text() {
  section.querySelector('.archLabel').textContent = t('Archivo de obras', 'Project archive')
  section.querySelector('h2').textContent = t('Cada obra, en su carpeta.', 'Every project, in its own folder.')
  section.querySelector('.archSub').textContent = t(
   N + ' carpetas con el registro fotográfico del perfil de SICSA. Arrastra el estante o usa las flechas, y abre la carpeta del frente para ver sus fotos.',
   N + ' folders with the photo records from SICSA’s company profile. Drag the shelf or use the arrows, then open the front folder to see its photos.')
  section.querySelector('.archPrev').setAttribute('aria-label', t('Carpeta anterior', 'Previous folder'))
  section.querySelector('.archNext').setAttribute('aria-label', t('Carpeta siguiente', 'Next folder'))
  sheet.querySelector('.archPPrev').setAttribute('aria-label', t('Foto anterior', 'Previous photo'))
  sheet.querySelector('.archPNext').setAttribute('aria-label', t('Foto siguiente', 'Next photo'))
  sheet.querySelector('.archClose').textContent = t('Cerrar', 'Close')
  tapes.forEach(tp => {
   const o = obras[tp.i]
   tp.sp.querySelector('.archYr').textContent = yearOf(o)
   tp.sp.querySelector('.archName').textContent = t(o[3], o[4])
   tp.el.setAttribute('aria-hidden', 'true')
  })
  if (active >= 0) caption(0)
  if (sheet.open) { fillSheet(); showPhoto(photo, false) }
 }

 const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick() })
 io.observe(shelf)
 addEventListener('resize', () => { measure(); kick() })
 measure()
 active = ((Math.round(s) % N) + N) % N
 caption(0)
 text()
 new MutationObserver(text).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']})
 section.measure = () => { measure(); kick() }
 return section
}

let section = null
function mount() {
 // Va después de «Empresa» y justo antes de la línea de tiempo: el archivo y la trayectoria se leen juntos
 const anchor = document.getElementById('empresa')
 if (!anchor) return
 if (!section) section = build()
 if (anchor.nextElementSibling !== section) { anchor.after(section); section.measure() }
}
new MutationObserver(mount).observe(document.documentElement, {childList: true, subtree: true})
mount()
})()
