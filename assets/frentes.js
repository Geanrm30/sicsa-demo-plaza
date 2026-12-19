/* Obras que hablan por nosotros: escena con scroll. La pavimentadora entra desde la derecha tendiendo asfalto,
   se detiene sobre la franja y por detrás pasan las letras gigantes mientras la tira de los seis frentes de obra
   entra por la derecha. Idea tomada del prompt libre "Haulpoint" de motionsites.ai, rehecha con recursos propios. */
;(() => {
const en = () => document.documentElement.lang === 'en'
const t = (es, eng) => en() ? eng : es
const clamp = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n))
const reduced = () => matchMedia(window.sicsaMotion?.reduce || '(prefers-reduced-motion: reduce)').matches

const svg = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`
// [clave, título es, título en, texto es, texto en, icono]. El índice coincide con el servicio del cotizador.
const frentes = [
 ['asfalto', 'Carreteras asfálticas', 'Asphalt roads', 'Pavimentación, rehabilitación y recarpeteo de vías; mezcla asfáltica en caliente y tratamientos superficiales.', 'Paving, rehabilitation and resurfacing of roads; hot-mix asphalt and surface treatments.', '<path d="M5 21 10 3M19 21 14 3M12 5v2M12 10v2M12 15v3"/>'],
 ['concreto', 'Obras de concreto', 'Concrete works', 'Pavimentos de concreto hidráulico, calles, accesos, cunetas y andenes.', 'Hydraulic concrete pavements, streets, access roads, gutters and walkways.', '<circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><path d="M2 18V10h5l2-3M9 18h7M20 18h2v-5"/><path d="M10 7.5 21 9.5l-1.2 5.3L9 13z"/>'],
 ['tierra', 'Movimiento de tierra', 'Earthmoving', 'Preparación del terreno y alquiler de equipos para obras horizontales.', 'Site preparation and equipment rental for horizontal works.', '<path d="M2 20h20M4 20l5-8 3 4 3-7 5 11"/>'],
 ['plazas', 'Plazas comerciales', 'Shopping plazas', 'Obras civiles, preparación del terreno y desarrollo de espacios comerciales.', 'Civil works, site preparation and development of commercial spaces.', '<path d="M3 10h18M4.5 10v10h15V10M3 10l2-5h14l2 5M9.5 20v-5h5v5"/>'],
 ['deporte', 'Obras deportivas', 'Sports facilities', 'Espacios recreativos e infraestructura deportiva.', 'Recreational spaces and sports infrastructure.', '<path d="M12 3.5 20.5 12 12 20.5 3.5 12z"/><circle cx="12" cy="12" r="1.6"/>'],
 ['edificios', 'Edificaciones', 'Buildings', 'Complejo judicial construido por SICSA, desde la cimentación hasta las oficinas terminadas.', 'Judicial complex built by SICSA, from the foundations to the finished offices.', '<path d="M5 21V4h10v17M15 9h4v12M3 21h18M8 7.5h1M11 7.5h1M8 11h1M11 11h1M8 14.5h1M11 14.5h1"/>']
]

function build() {
 const root = document.createElement('div')
 root.className = 'fr'
 root.innerHTML = `<div class="frTrack"><div class="frScene">
  <span class="frWord" aria-hidden="true"></span>
  <img class="frRig" src="./assets/pavimentadora.webp" alt="" width="1280" height="853" decoding="async" draggable="false">
  <span class="frSpeed" aria-hidden="true"><b>00</b> KM/H</span>
  <div class="frBand">
   <i class="frFresh" aria-hidden="true"></i>
   <div class="frStrip">
    <div class="frLead"><h3 class="frHead"></h3><div class="frCopy"><p></p><p></p></div></div>
   </div>
   <a class="frPill" href="#proyectos"></a>
  </div>
 </div></div>`

 const $ = s => root.querySelector(s)
 const track = $('.frTrack'), scene = $('.frScene'), word = $('.frWord'), rig = $('.frRig')
 const strip = $('.frStrip'), fresh = $('.frFresh'), speedEl = $('.frSpeed b')

 function text() {
  word.textContent = t('Lo que construimos', 'What we build')
  $('.frHead').innerHTML = t('<span>Seis frentes</span><span>de obra.</span><span class="y">Un solo equipo.</span>', '<span>Six kinds</span><span>of work.</span><span class="y">One crew.</span>')
  const [p1, p2] = root.querySelectorAll('.frCopy p')
  p1.textContent = t('Desde 1990 SICSA construye carreteras, calles, plazas, campos deportivos y edificios en Nicaragua.', 'Since 1990 SICSA has built roads, streets, plazas, sports fields and buildings in Nicaragua.')
  p2.textContent = t('Un solo contacto desde la cotización hasta la entrega de la obra.', 'One point of contact from the quote to the handover.')
  $('.frPill').textContent = t('Ver los seis frentes ↓', 'See all six ↓')
  measure()
 }


 let vw = 0, vh = 0, A = 0.9, B = 1, stripW = 0, wordW = 0, rigW = 0, rigRest = 0, edge = 0, still = false
 function measure() {
  still = reduced()
  root.classList.toggle('frStatic', still)
  if (still) { track.style.height = ''; return }
  vw = scene.clientWidth || innerWidth
  vh = innerHeight
  const phone = vw < 768 || vw <= vh
  root.classList.toggle('frPhone', phone)
  const u = phone ? Math.min(vw / 430, 1.4) : Math.min(vw / 1440, vh / 960)
  // en el celular la escena mide lo visible con las barras del navegador (svh) y deja libre
  // la franja de abajo para la barra flotante del sitio
  const sh = scene.clientHeight || vh
  edge = Math.round(sh * (phone ? 0.38 : 0.6))
  rigW = phone ? vw * 0.78 : Math.min(vw * 0.4, 600 * u)
  rigRest = phone ? vw * 0.07 : vw * 0.08
  root.style.setProperty('--u', u + 'px')
  root.style.setProperty('--edge', edge + 'px')
  root.style.setProperty('--rigW', rigW + 'px')
  // la orilla inferior de las orugas queda sobre la franja
  rig.style.top = (edge - rigW * 853 / 1280 * 0.985) + 'px'
  stripW = strip.scrollWidth
  wordW = word.scrollWidth
  // la tira solo lleva el título: entra desde la derecha y se queda quieta antes de soltar la escena
  B = 1.15
  track.style.height = (1 + A + B) * vh + 'px'
  frame(true)
 }

 let rq = 0, lastY = scrollY, lastT = performance.now(), sp = 0, prevX = null
 function frame(force) {
  if (still) return
  const top = track.getBoundingClientRect().top, p = -top
  const q = clamp(p / (A * vh))
  rq = force ? q : rq + (q - rq) * 0.2
  const e = 1 - (1 - rq) ** 3
  const start = vw + 24, x = start + (rigRest - start) * e
  const moving = prevX === null ? 0 : Math.min(1, Math.abs(x - prevX))
  prevX = x
  // vibración del motor solo mientras avanza
  const shake = moving ? Math.sin(performance.now() / 22) * 0.7 * moving : 0
  rig.style.transform = `translate3d(${x.toFixed(1)}px,${shake.toFixed(2)}px,0)`
  // la regla trasera queda a la derecha de la máquina: lo que ya pasó es asfalto recién tendido
  fresh.style.left = Math.min(vw, x + rigW * 0.94).toFixed(1) + 'px'
  root.classList.toggle('isSet', q >= 0.94)

  const r = clamp((p - A * vh) / (B * vh))
  const k = 1 - (1 - clamp(r / 0.65)) ** 3
  strip.style.transform = `translate3d(${(vw * (1 - k)).toFixed(1)}px,0,0)`
  word.style.transform = `translate3d(${(vw - r * (wordW + vw)).toFixed(1)}px,-100%,0)`

  const now = performance.now(), dt = Math.max(1, now - lastT)
  const raw = Math.abs(scrollY - lastY) / dt * 1000 / 32
  lastY = scrollY; lastT = now
  sp += (raw - sp) * 0.15
  speedEl.textContent = String(Math.min(99, Math.round(sp))).padStart(2, '0')
 }

 let raf = 0, live = false
 function loop() { frame(false); raf = live ? requestAnimationFrame(loop) : 0 }
 new IntersectionObserver(([entry]) => {
  live = entry.isIntersecting
  if (live && !raf) raf = requestAnimationFrame(loop)
 }, {rootMargin: '20% 0px'}).observe(track)

 // Con teclado, la tarjeta enfocada se trae a la vista moviendo el scroll, no la tira
 strip.addEventListener('focusin', e => {
  if (still) return
  const r = 0.7
  const docTop = track.getBoundingClientRect().top + scrollY
  scrollTo({top: docTop + A * vh + r * B * vh, behavior: 'auto'})
 })

 addEventListener('resize', measure)
 matchMedia(window.sicsaMotion?.reduce || '(prefers-reduced-motion: reduce)').addEventListener?.('change', measure)
 new MutationObserver(text).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']})
 if (document.fonts) document.fonts.ready.then(measure)
 rig.addEventListener('load', measure)
 root.text = text
 return root
}

// Fotos de cada frente (las mismas de la carpeta de proyectos). El índice coincide con frentes.
const fotos = [[9, 3, 7, 12], [1, 3, 5, 7], [1, 3, 5, 6], [1, 3, 5, 7], [1, 4, 6, 9], [16, 7, 15, 3]]
const otros = [
 ['Diseño y presupuestos', 'Design and budgets', 'Planos arquitectónicos y constructivos. Costos y presupuestos con evaluación técnica y económica de la obra.', 'Architectural and construction drawings. Costs and budgets with a technical and economic evaluation of the work.'],
 ['Supervisión de obras', 'Site supervision', 'Acompañamiento técnico durante toda la ejecución.', 'Technical support throughout the whole execution.'],
 ['Estructuras e instalaciones', 'Structures and installations', 'Estructuras metálicas, instalaciones eléctricas, fontanería, redes de voz y datos e impermeabilización.', 'Steel structures, electrical installations, plumbing, voice and data networks and waterproofing.']
]
const corto = [['carretera', 'a road'], ['obra de concreto', 'concrete work'], ['movimiento de tierra', 'earthmoving'], ['plaza comercial', 'a shopping plaza'], ['obra deportiva', 'a sports facility'], ['edificación', 'a building']]

function explorer() {
 const box = document.createElement('div')
 box.id = 'proyectos'
 box.className = 'fx'
 box.innerHTML = `<div class="fxCols">
  <div class="fxNav" role="tablist"><span class="fxGroup"></span>${frentes.map((f, i) => (i === 3 ? '<span class="fxGroup"></span>' : '') + `<button type="button" role="tab" class="fxTab" id="fx-tab-${i}" aria-controls="fx-panel"><b>0${i + 1}</b><span></span><i aria-hidden="true">→</i></button>`).join('')}</div>
  <div class="fxPanel" id="fx-panel" role="tabpanel">
   <figure class="fxPhoto"><img class="fxBack" alt="" aria-hidden="true" decoding="async" width="1280" height="853"><img class="fxFront" alt="" decoding="async" width="1280" height="853"><figcaption class="fxCount"></figcaption></figure>
   <div class="fxThumbs">${[0, 1, 2, 3].map(() => '<button type="button"><img alt="" loading="lazy" decoding="async" width="320" height="240"></button>').join('')}</div>
   <div class="fxBody"><div><small class="fxEyebrow"></small><h3 class="fxName"></h3><p class="fxText"></p></div>
    <div class="fxActs"><a class="fxQuote" href="#cotizar"></a><a class="fxMore" href="#archivo"></a></div></div>
  </div>
 </div>
 <div class="fxOthers"><small class="fxEyebrow"></small><ul>${otros.map(() => '<li><h4></h4><p></p></li>').join('')}</ul></div>`
 const $ = s => box.querySelector(s), tabs = [...box.querySelectorAll('.fxTab')], thumbs = [...box.querySelectorAll('.fxThumbs button')]
 let f = 0, p = 0
 const src = (i, n, dir) => './assets/' + dir + frentes[i][0] + '-' + fotos[i][n] + '.webp'
 function show() {
  const name = t(frentes[f][1], frentes[f][2])
  tabs.forEach((b, i) => {
   b.setAttribute('aria-selected', i === f)
   b.tabIndex = i === f ? 0 : -1
   b.querySelector('span').textContent = t(frentes[i][1], frentes[i][2])
  })
  $('.fxPanel').setAttribute('aria-labelledby', 'fx-tab-' + f)
  const big = $('.fxFront'), next = src(f, p, '')
  big.alt = name + t(', obra de SICSA, foto ', ', SICSA project, photo ') + (p + 1)
  if (big.getAttribute('src') !== next) sweep(big, next)
  $('.fxCount').textContent = '0' + (f + 1) + ' / 06  ·  ' + t('FOTO ', 'PHOTO ') + (p + 1) + t(' DE 4', ' OF 4')
  thumbs.forEach((b, i) => {
   b.querySelector('img').src = src(f, i, 't/')
   b.setAttribute('aria-pressed', i === p)
   b.setAttribute('aria-label', t('Ver foto ', 'Show photo ') + (i + 1) + t(' de ', ' of ') + name)
  })
  $('.fxName').textContent = name
  $('.fxText').textContent = t(frentes[f][3], frentes[f][4])
  $('.fxQuote').textContent = t('Cotizar ', 'Quote ') + t(...corto[f]) + ' →'
 }
 let wipe = null, turn = 0
 function sweep(front, next) {
  const back = $('.fxBack'), mine = ++turn
  wipe?.cancel()
  const old = front.getAttribute('src')
  if (!old || reduced()) { front.src = next; return }
  back.src = old
  front.src = next
  // se espera a que la foto esté lista para que el barrido no descubra un hueco
  front.decode().catch(() => {}).then(() => {
   if (mine !== turn) return
   wipe = front.animate([{clipPath: 'inset(0 100% 0 0)'}, {clipPath: 'inset(0 0 0 0)'}], {duration: 650, easing: 'cubic-bezier(.65,0,.25,1)'})
  })
 }
 function text() {
  const groups = box.querySelectorAll('.fxGroup')
  groups[0].textContent = t('OBRAS HORIZONTALES', 'HORIZONTAL WORKS')
  groups[1].textContent = t('OBRAS VERTICALES', 'VERTICAL WORKS')
  $('.fxNav').setAttribute('aria-label', t('Frentes de obra', 'Types of work'))
  box.querySelectorAll('.fxEyebrow')[0].textContent = t('QUÉ HACEMOS', 'WHAT WE DO')
  box.querySelectorAll('.fxEyebrow')[1].textContent = t('OTROS SERVICIOS', 'MORE SERVICES')
  $('.fxMore').textContent = t('Ver en el archivo de obras', 'See it in the project archive')
  box.querySelectorAll('.fxOthers li').forEach((li, i) => {
   li.querySelector('h4').textContent = t(otros[i][0], otros[i][1])
   li.querySelector('p').textContent = t(otros[i][2], otros[i][3])
  })
  show()
 }
 function pick(i, focus) {
  f = (i + 6) % 6; p = 0; show()
  if (focus) tabs[f].focus()
  // en el celular la pestaña elegida se desplaza a la vista sin mover la página
  const nav = $('.fxNav'), b = tabs[f]
  if (nav.scrollWidth > nav.clientWidth) nav.scrollTo({left: b.offsetLeft - 20, behavior: reduced() ? 'auto' : 'smooth'})
 }
 tabs.forEach((b, i) => {
  b.addEventListener('click', () => pick(i))
  b.addEventListener('keydown', e => {
   const d = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key]
   if (d) { e.preventDefault(); pick(f + d, true) }
  })
 })
 thumbs.forEach((b, i) => b.addEventListener('click', () => { p = i; show() }))
 // «Cotizar» marca el mismo servicio en el formulario antes de bajar hasta él
 $('.fxQuote').addEventListener('click', () => {
  const b = document.querySelectorAll('.picks button')[f]
  if (b?.getAttribute('aria-pressed') === 'false') b.click()
 })
 new MutationObserver(text).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']})
 box.text = text
 return box
}

// Los títulos de sección entran letra por letra la primera vez que aparecen. Solo se envuelven los textos
// mientras dura la animación; al terminar se devuelven los nodos originales, que son los que React actualiza.
const seen = new WeakSet()
function letters(h) {
 if (reduced() || h.closest('#maquinaria,dialog')) return
 const label = h.textContent.replace(/\s+/g, ' ').trim()
 if (!label) return
 const swaps = [], walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT)
 let n = 0
 for (let node; (node = walker.nextNode());) if (node.data.trim()) swaps.push(node)
 const made = swaps.map(node => {
  const frag = document.createElement('span')
  frag.className = 'ltrs'
  frag.setAttribute('aria-hidden', 'true')
  node.data.split(/(\s+)/).forEach(part => {
   if (!part) return
   if (/^\s+$/.test(part)) { frag.append(part); return }
   const word = document.createElement('span')
   word.className = 'ltrW'
   for (const ch of part) {
    const c = document.createElement('span')
    c.className = 'ltr'
    c.textContent = ch
    c.style.setProperty('--i', n++)
    word.append(c)
   }
   frag.append(word)
  })
  node.replaceWith(frag)
  return [frag, node]
 })
 h.setAttribute('aria-label', label)
 h.classList.add('ltrWait')
 let done = false
 const restore = () => {
  if (done) return
  done = true
  made.forEach(([frag, node]) => frag.isConnected && frag.replaceWith(node))
  h.classList.remove('ltrWait', 'ltrGo')
  h.removeAttribute('aria-label')
 }
 h.ltrPlay = () => {
  h.classList.add('ltrGo')
  setTimeout(restore, 700 + n * 24)
 }
 h.ltrRestore = restore
}
const far = new IntersectionObserver(es => es.forEach(e => {
 if (!e.isIntersecting) return
 far.unobserve(e.target)
 letters(e.target)
 near.observe(e.target)
}), {rootMargin: '0px 0px 60% 0px'})
const near = new IntersectionObserver(es => es.forEach(e => {
 if (!e.isIntersecting) return
 near.unobserve(e.target)
 e.target.ltrPlay?.()
}), {rootMargin: '0px 0px -12% 0px'})
// si cambia el idioma a media animación, se devuelve el texto antes de que React lo actualice
new MutationObserver(() => document.querySelectorAll('.ltrWait').forEach(h => h.ltrRestore?.())).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']})
function titles() {
 document.querySelectorAll('main h2').forEach(h => {
  if (seen.has(h)) return
  seen.add(h)
  far.observe(h)
 })
}

let root = null, box = null
function mount() {
 titles()
 const wrap = document.querySelector('#obras > .wrap')
 if (!wrap) return
 if (!root) root = build()
 if (!box) box = explorer()
 if (wrap.nextElementSibling !== root) { wrap.after(root); root.text() }
 if (root.nextElementSibling !== box) { root.after(box); box.text() }
}
new MutationObserver(mount).observe(document.documentElement, {childList: true, subtree: true})
mount()
})()
