/* Trayectoria: obras entregadas por año, tomadas de las actas de recepción del perfil de SICSA. */
;(() => {
const en = () => document.documentElement.lang === 'en'
const t = (es, eng) => en() ? eng : es

const range = (prefix, from, to, thumbs) => {
 const list = []
 for (let i = from; i <= to; i++) list.push(prefix + i)
 return {list, thumbs}
}
const pick = (prefix, order, thumbs) => ({list: order.map(n => prefix + n), thumbs})

// Fotos: ruta grande ./assets/<x>.webp y miniatura ./assets/t/<x>.webp
const fotos = {
 drenaje: range('obras/drenaje-2010-', 1, 11),
 primavera: pick('asfalto-', [18, 17, 16, 14, 19, 20, 13, 15]),
 magfor: range('obras/magfor-2014-', 1, 6),
 jinotega: range('edificios-', 1, 16)
}

// [año, nombre es, nombre en, lugar, cliente es, cliente en, medida, fotos, año mostrado]
const obras = [
 [2010, 'Drenaje, Bo. Roberto Calderón', 'Drainage, Roberto Calderón neighborhood', 'Managua', '', '', '', 'drenaje'],
 [2012, 'Calles asfaltadas del barrio La Primavera', 'Asphalt streets in La Primavera', 'Managua', '', '', '', 'primavera'],
 [2014, 'Laboratorio del MAGFOR', 'MAGFOR laboratory', '', 'MAGFOR', 'MAGFOR', '', 'magfor'],
 [2014, 'Calles adoquinadas y cunetas, Bo. Laureano Mairena y Villa San Jacinto', 'Paver streets and gutters, Laureano Mairena and Villa San Jacinto', 'Managua, D-VI', 'Alcaldía de Managua', 'Managua City Hall', '15 610 m²'],
 [2014, 'Adoquinado del Bo. Julio Buitrago', 'Paver streets, Julio Buitrago neighborhood', 'Managua, D-II', 'Alcaldía de Managua', 'Managua City Hall', '4 622 m²'],
 [2014, 'Pavimento de concreto hidráulico, comarca Jocote Dulce', 'Concrete pavement, Jocote Dulce', 'Managua, D-I', 'Alcaldía de Managua', 'Managua City Hall', '1 900 m²'],
 [2014, 'Parque infantil de la colonia Miguel Gutiérrez, II etapa', 'Children’s park, Miguel Gutiérrez, phase II', 'Managua, D-VI', 'Alcaldía de Managua', 'Managua City Hall', ''],
 [2014, 'Centro Escolar Normal Gregorio Aguilar', 'Gregorio Aguilar teachers’ school', 'Juigalpa, Chontales', 'MINED', 'Ministry of Education', ''],
 [2015, 'Complejo Judicial de Jinotega', 'Jinotega Judicial Complex', 'Jinotega', 'Corte Suprema de Justicia', 'Supreme Court of Justice', '', 'jinotega', '2014–2015'],
 [2015, 'Pavimento de concreto hidráulico, tramo Villa Libertad a pista Sabana Grande, II etapa', 'Concrete pavement, Villa Libertad to Sabana Grande road, phase II', 'Managua, D-VII', 'Alcaldía de Managua', 'Managua City Hall', '4 993 m²'],
 [2015, 'Calles adoquinadas y saneamiento, Lomas de Guadalupe y Laureles Norte', 'Paver streets and sanitation, Lomas de Guadalupe and Laureles Norte', 'Managua, D-VI', 'Alcaldía de Managua', 'Managua City Hall', '16 818 m²'],
 [2015, 'Calles de concreto premezclado, Anexo Jardines de Veracruz', 'Ready-mix concrete streets, Anexo Jardines de Veracruz', 'Managua', 'Alcaldía de Managua', 'Managua City Hall', ''],
 [2015, 'Drenaje pluvial del barrio Domitila Lugo', 'Storm drainage, Domitila Lugo neighborhood', 'Managua, D-IV', 'Alcaldía de Managua', 'Managua City Hall', ''],
 [2016, 'Obras horizontales en los barrios Enrique Bermúdez y Golfo Pérsico', 'Roadworks in Enrique Bermúdez and Golfo Pérsico', 'Managua, D-I', 'Alcaldía de Managua e INVUR', 'Managua City Hall and INVUR', ''],
 [2016, 'Mejoramiento integral del barrio Paz y Reconciliación: redes, agua potable, planta de tratamiento y calles', 'Paz y Reconciliación neighborhood upgrade: sewers, water, treatment plant and streets', 'Matagalpa', 'Alcaldía de Matagalpa', 'Matagalpa City Hall', ''],
 [2016, 'Carpeta asfáltica y drenaje pluvial, Reparto Schick y Veracruz', 'Asphalt paving and storm drainage, Reparto Schick and Veracruz', 'Managua', 'Alcaldía de Managua', 'Managua City Hall', '27 680 m²'],
 [2016, 'Adoquinado y cunetas del barrio El Rosario', 'Paver streets and gutters, El Rosario', 'Estelí', 'Alcaldía de Estelí', 'Estelí City Hall', ''],
 [2016, 'Adoquinado y vado de concreto, Bo. Rubén Darío', 'Paver street and concrete ford, Rubén Darío neighborhood', 'Jinotepe', 'Alcaldía de Jinotepe', 'Jinotepe City Hall', ''],
 [2016, 'Nave industrial', 'Industrial warehouse', 'Comunidad San Ramón', 'Distribuidora TEES', 'Distribuidora TEES', '635 m²'],
 [2016, 'Recarpeteo de calles del barrio Las Torres', 'Street resurfacing, Las Torres', 'Managua, D-IV', 'Alcaldía de Managua', 'Managua City Hall', ''],
 [2016, 'Revestimiento asfáltico en San Isidro de la Cruz Verde', 'Asphalt surfacing, San Isidro de la Cruz Verde', 'Managua, D-I', 'Alcaldía de Managua', 'Managua City Hall', ''],
 [2016, 'Alcantarillado sanitario del barrio Venezuela', 'Sanitary sewer, Venezuela neighborhood', 'Managua, D-IV', 'Alcaldía de Managua', 'Managua City Hall', ''],
 [2016, 'Rehabilitación de bodegas y archivo central', 'Warehouse and central archive rehabilitation', 'Managua', 'Contraloría General de la República', 'Comptroller General’s Office', ''],
 [2016, 'Centro Educativo Técnico ITTECHNET, I etapa', 'ITTECHNET technical school, phase I', '', 'ITTECHNET', 'ITTECHNET', ''],
 [2017, 'Mejoramiento de los barrios Azarías H. Pallais, Rubén Darío y Alfonso Cortez', 'Upgrade of Azarías H. Pallais, Rubén Darío and Alfonso Cortez neighborhoods', 'León', 'Alcaldía de León e INVUR', 'León City Hall and INVUR', ''],
 [2017, 'Adoquinado de calles del Bo. Julio Buitrago', 'Paver streets, Julio Buitrago neighborhood', 'Sébaco, Matagalpa', 'Alcaldía de Sébaco', 'Sébaco City Hall', ''],
 [2017, 'Rehabilitación del Instituto Escolar San Martín', 'San Martín school rehabilitation', 'Ocotal', 'Alcaldía de Ocotal', 'Ocotal City Hall', ''],
 [2018, 'Calles de acceso, cunetas y señalización de las oficinas centrales', 'Access roads, gutters and signage at the head office', 'Managua', 'Puma Energy', 'Puma Energy', '21 100 m²'],
 [2018, 'Asfalto en la rotonda y el parqueo del hotel, El Velero', 'Asphalt at the roundabout and hotel parking, El Velero', 'Nagarote, León', 'OBRINSA', 'OBRINSA', '8 818 m²'],
 [2018, 'Cuatro hidrotecnias (mega reservorios de agua)', 'Four large water reservoirs', 'Villa Nueva y Somotillo', '', '', ''],
 [2018, 'Ventilación de clínicas en los centros de salud Adán Barillas y San Francisco de Cuapa', 'Clinic ventilation at Adán Barillas and San Francisco de Cuapa health centers', 'Chontales', 'MINSA', 'Ministry of Health', ''],
 [2019, 'Rehabilitación y recarpeteo de calles', 'Street rehabilitation and resurfacing', 'El Crucero', 'Alcaldía de El Crucero', 'El Crucero City Hall', ''],
 [2019, 'Mezcla asfáltica, proyecto Pantasma–Wiwilí', 'Asphalt paving, Pantasma–Wiwilí project', 'Jinotega', '', '', ''],
 [2019, 'Doble tratamiento superficial, residencial Altos de San Andrés', 'Double surface treatment, Altos de San Andrés', 'Xiloá, Managua', '', '', ''],
 [2019, 'Remodelación de la oficina central y de la estación MATECSA', 'Head office and MATECSA station remodeling', 'Managua', 'PETRONIC', 'PETRONIC', ''],
 [2019, 'Carpeta asfáltica, bacheo y techo en estaciones de servicio', 'Asphalt, patching and canopy roof at service stations', 'El Coyotepe, Masaya y Salvadorita', 'Puma Energy', 'Puma Energy', ''],
 [2019, 'Plazoleta meteorológica', 'Weather station plaza', 'Río Grande, RACCS', 'INETER', 'INETER', ''],
 [2020, 'Carpeta asfáltica, estación de servicio Unopetrol Norte', 'Asphalt paving, Unopetrol Norte station', 'Managua', 'Unopetrol', 'Unopetrol', ''],
 [2021, 'Mantenimiento de los tramos El Viejo–El Congo y El Congo–Cosigüina', 'Maintenance of El Viejo–El Congo and El Congo–Cosigüina roads', 'Chinandega', 'FOMAV', 'FOMAV', '54,75 km'],
 [2021, 'Asfalto en calles, parqueos y báscula del edificio administrativo de EPN', 'Asphalt for streets, parking and weighbridge at the EPN office', 'Puerto Sandino', 'INNICSA', 'INNICSA', '', '', '2020–2021'],
 [2022, 'Obras de adaptación al cambio climático en la red vial nacional, lote 4', 'Climate adaptation works on the national road network, lot 4', 'Mateare', 'PRODECON', 'PRODECON', ''],
 [2023, 'Seguridad vial en la NIC-3: Quebrada Honda y acceso a la base Waswalí', 'Road safety on NIC-3: Quebrada Honda and Waswalí base access', 'Matagalpa', 'PRODECON', 'PRODECON', ''],
 [2023, 'Bacheo de calles de la urbanización San Miguel', 'Street patching, San Miguel development', 'Ciudad Sandino', 'Desarrollo Urbanístico San Miguel', 'Desarrollo Urbanístico San Miguel', ''],
 [2025, 'Recarpeteo y señalización del Notre Dame International School', 'Resurfacing and signage, Notre Dame International School', 'Managua', 'Grupo 4 Effe', 'Grupo 4 Effe', '3 183 m²'],
 [2025, 'Restauración de la carpeta asfáltica, residencial Monte Cielo', 'Asphalt restoration, Monte Cielo', 'Nindirí, Masaya', 'La Gaviota S.A.', 'La Gaviota S.A.', ''],
 [2025, 'Movimiento de tierra y ampliación de graderías del campo de béisbol', 'Earthworks and grandstand expansion at the baseball field', 'Managua', 'UAM', 'UAM', ''],
 [2025, 'Tercera entrada con carpeta asfáltica', 'Third entrance with asphalt paving', 'Managua', 'UAM', 'UAM', ''],
 [2026, 'Calle de acceso al Jaguar Park', 'Jaguar Park access road', 'Managua', 'UAM', 'UAM', ''],
 [2026, 'Drenaje pluvial del campus, I etapa, y costado norte del Jaguar Central', 'Campus storm drainage, phase I, and north side of Jaguar Central', 'Managua', 'UAM', 'UAM', ''],
 [2026, 'Mezcla asfáltica modificada con polímeros, tramo El Tule–San Carlos', 'Polymer-modified asphalt, El Tule–San Carlos road', 'Río San Juan', 'COSEPSA', 'COSEPSA', '']
]

const years = [...new Set(obras.map(o => o[0]))]

// Obra destacada de cada año para el pie de la esfera, y el material que la esfera muestra ese año
const destacadas = {
 2010: ['tierra', 'Bo. Roberto Calderón', 'Roberto Calderón neighborhood', 'Drenaje', 'Drainage'],
 2012: ['asfalto', 'Barrio La Primavera', 'La Primavera neighborhood', 'Calles asfaltadas', 'Paved streets'],
 2014: ['adoquin', 'Laboratorio del MAGFOR', 'MAGFOR laboratory', 'Adoquín, concreto y edificación', 'Pavers, concrete and building'],
 2015: ['concreto', 'Complejo Judicial de Jinotega', 'Jinotega Judicial Complex', 'Corte Suprema de Justicia, 2014–2015', 'Supreme Court of Justice, 2014–2015'],
 2016: ['asfalto', 'Reparto Schick y Veracruz', 'Reparto Schick and Veracruz', '27 680 m² de carpeta asfáltica', '27,680 m² of asphalt surface'],
 2017: ['adoquin', 'Barrios de León', 'León neighborhoods', 'Azarías H. Pallais, Rubén Darío y Alfonso Cortez', 'Azarías H. Pallais, Rubén Darío and Alfonso Cortez'],
 2018: ['asfalto', 'Oficinas centrales de Puma Energy', 'Puma Energy head office', '21 100 m² de calles de acceso', '21,100 m² of access roads'],
 2019: ['asfalto', 'Pantasma–Wiwilí', 'Pantasma–Wiwilí', 'Mezcla asfáltica en Jinotega', 'Asphalt mix in Jinotega'],
 2020: ['asfalto', 'Unopetrol Norte', 'Unopetrol Norte', 'Carpeta asfáltica', 'Asphalt surface'],
 2021: ['tratamiento', 'El Viejo–El Congo–Cosigüina', 'El Viejo–El Congo–Cosigüina', '54,75 km de mantenimiento vial', '54.75 km of road maintenance'],
 2022: ['tierra', 'Red vial nacional, lote 4', 'National road network, lot 4', 'Adaptación al cambio climático en Mateare', 'Climate adaptation in Mateare'],
 2023: ['tratamiento', 'NIC-3, Quebrada Honda', 'NIC-3, Quebrada Honda', 'Seguridad vial y acceso a Waswalí', 'Road safety and access to Waswalí'],
 2025: ['concreto', 'Campo de béisbol de la UAM', 'UAM baseball field', 'Movimiento de tierra y graderías', 'Earthwork and stands'],
 2026: ['asfalto', 'El Tule–San Carlos', 'El Tule–San Carlos', 'Asfalto modificado con polímeros', 'Polymer-modified asphalt']
}
const pad = n => String(n).padStart(2, '0')
const reduced = () => matchMedia(window.sicsaMotion?.reduce || '(prefers-reduced-motion: reduce)').matches

// Esfera de material: cada año se ve como el material de su obra destacada. La esfera nunca cambia de tamaño;
// al mover la línea de tiempo gira, se estira y aterriza en la superficie del año elegido.
const materiales = {
 tierra:      {c0: [.045, .02, .008], c1: [.34, .16, .06], c2: [.95, .55, .26], glow: [1.2, .75, .2], gI: .2, freq: 2.8, warp: 1.9, cells: .1, boil: .55, grid: 0, gx: 20, gy: 14, gw: .06, stag: 0},
 asfalto:     {c0: [.012, .012, .013], c1: [.045, .044, .042], c2: [.2, .19, .17], glow: [1.3, .9, .15], gI: .26, freq: 30, warp: .25, cells: 0, boil: .25, grid: 0, gx: 20, gy: 14, gw: .06, stag: 0},
 adoquin:     {c0: [.22, .2, .18], c1: [.33, .3, .26], c2: [.43, .39, .34], glow: [1.2, .85, .18], gI: .22, freq: 9, warp: .3, cells: 0, boil: .15, grid: 1, gx: 22, gy: 15, gw: .07, stag: 1},
 concreto:    {c0: [.2, .2, .195], c1: [.38, .38, .37], c2: [.5, .5, .48], glow: [1.2, .9, .25], gI: .2, freq: 5, warp: .35, cells: 0, boil: .12, grid: .8, gx: 9, gy: 6, gw: .025, stag: 0},
 tratamiento: {c0: [.025, .024, .022], c1: [.14, .13, .11], c2: [.5, .44, .34], glow: [1.2, .85, .18], gI: .24, freq: 22, warp: .4, cells: .2, boil: .3, grid: 0, gx: 20, gy: 14, gw: .06, stag: 0}
}
const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'
const FS = `precision highp float;
uniform vec2 res;
uniform float sc, rad, cy, fade, evo, rot, blur, freq, warp, cells, gI, flick, grid, gx, gy, gw, stag;
uniform vec3 c0, c1, c2, glow, bg;
float h(vec3 p){ p = fract(p*.3183099 + .1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f);
 return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x), mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x), f.y),
            mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x), mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x), f.y), f.z); }
float fbm(vec3 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*n3(p); p=p*2.03+vec3(1.7,9.2,3.1); a*=.5; } return s; }
void main(){
 vec2 uv = (gl_FragCoord.xy - .5*res)/res.y, p = (uv - vec2(0., cy))/sc;
 float d = length(p), e = max(d-rad, 0.);
 vec3 col = vec3(0.);
 vec2 dir = p/max(d,1e-4);
 float rays = .72 + .56*fbm(vec3(dir*2.4, evo*.5));
 float hal = exp(-e/(rad*.11))*smoothstep(rad*.6, rad*.12, e);
 col += glow*gI*.7*hal*rays*flick;
 float py = (p.y + rad + .065)/.0135, px = p.x/(rad*1.02);
 float pool = max(0., 1.-px*px) * exp(-py*py);
 col += glow*min(gI,1.)*.1*pool*pool;
 if(d < rad + .02){
  float k = min(d/rad, 1.);
  vec3 nrm = vec3(p/rad, sqrt(max(1.-k*k, 0.)));
  float cr = cos(rot), sr = sin(rot);
  vec3 n = vec3(nrm.x*cr + nrm.z*sr, nrm.y, -nrm.x*sr + nrm.z*cr);
  float sq = 1./(1.+blur*3.2);
  vec3 q = vec3(n.x*sq, n.y, n.z*sq);
  float w1 = fbm(q*freq + vec3(0.,0.,evo*.28)), w2 = fbm(q*freq*.9 + 7. - vec3(evo*.22,0.,0.));
  float v = fbm(q*freq*1.7 + warp*2.2*vec3(w1, w2, w1-w2));
  float vein = 1.-abs(2.*fbm(q*freq*1.5 + warp*1.3*vec3(w2, w1, 0.))-1.);
  vein = pow(vein, 9.);
  float s = smoothstep(.24,.76,v);
  s = mix(s, clamp(vein*1.25 + s*.14,0.,1.), cells);
  vec3 c = mix(c0, c1, smoothstep(.0,.55,s));
  c = mix(c, c2, smoothstep(.5,1.,s));
  if(grid > .001){
   // juntas: hileras trabadas de adoquín o losas de concreto sobre la esfera
   float lat = asin(clamp(q.y,-1.,1.))/3.1416*gy, row = floor(lat);
   float lon = atan(q.x, q.z)/6.2832*gx + stag*.5*mod(row,2.);
   vec2 g = .5 - abs(fract(vec2(lon, lat)) - .5);
   float tone = .82 + .36*h(vec3(floor(lon), row, 3.));
   float joint = 1. - smoothstep(gw*.5, gw, min(g.x*gy/gx*1.4, g.y));
   c = mix(c, c*mix(1., tone, grid), grid);
   c = mix(c, c0*.45, joint*grid);
  }
  float mu = nrm.z;
  c *= mix(.34, 1., pow(mu,.5));
  c += glow*pow(1.-mu,2.6)*.42*min(gI,1.);
  col = mix(col, c, smoothstep(1., .985, k));
 }
 col = 1. - exp(-col*1.15);
 gl_FragColor = vec4(bg + (1.-bg)*pow(col, vec3(.4545))*fade, 1.);
}`

function sphere(stage, onYear) {
 const LAST = years.length - 1, PER = 4, N = LAST * PER + 1
 const look = years.map(y => materiales[(destacadas[y] || ['concreto'])[0]])
 const canvas = stage.querySelector('.trayGl')
 const track = stage.querySelector('.trayTrack')
 const ticksEl = stage.querySelector('.trayTicks')
 const lines = stage.querySelector('.trayLines')
 const ends = stage.querySelectorAll('.trayEnds span')
 ends[0].textContent = years[0]
 ends[1].textContent = years[LAST]
 const ticks = []
 for (let j = 0; j < N; j++) ticks.push(ticksEl.appendChild(document.createElement('i')))
 const tickH = new Array(N).fill(.2)

 let x = 1, idx = LAST, omega = 0, rot = 0, evo = 0, hover = -1, dragX = null, cap = false
 const cur = JSON.parse(JSON.stringify(look[LAST]))
 const clamp = v => Math.min(1, Math.max(0, v))
 const moveTo = nx => {
  nx = clamp(nx)
  omega += (nx - x) * 150
  x = nx
  wake()
 }

 // Pie de foto: la línea vieja se desenfoca mientras entra la nueva
 let line = null
 function caption(i, animate) {
  const y = years[i], d = destacadas[y], n = obras.filter(o => o[0] === y).length
  if (Math.round(x * LAST) !== i) { x = i / LAST; wake() }
  idx = i
  const el = document.createElement('div')
  el.className = 'trayLine'
  el.innerHTML = '<strong></strong><p><b></b><span></span></p>'
  el.querySelector('strong').textContent = d && /2014–2015/.test(d[3]) ? '2014–2015' : y
  el.querySelector('b').textContent = d ? t(d[1], d[2]) : ''
  el.querySelector('span').textContent = (d ? t(d[3], d[4]) + '  ·  ' : '') + (n === 1 ? t('1 obra', '1 project') : t(n + ' obras', n + ' projects'))
  const old = line
  line = el
  if (animate && !reduced()) {
   el.classList.add('off')
   lines.appendChild(el)
   void el.offsetWidth
   el.classList.remove('off')
   if (old) { old.classList.add('off'); setTimeout(() => old.remove(), 240) }
  } else {
   lines.replaceChildren(el)
  }
  ends[0].classList.toggle('on', i === 0)
  ends[1].classList.toggle('on', i === LAST)
 }

 // Entrada: arrastrar o tocar la línea, arrastrar sobre la esfera, deslizar horizontal con el trackpad, flechas.
 // La rueda vertical no se captura, para no secuestrar el scroll de la página.
 const px = e => { const r = track.getBoundingClientRect(); return (e.clientX - r.left) / r.width }
 const onTrack = e => track.contains(e.target)
 stage.addEventListener('wheel', e => {
  if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
  e.preventDefault()
  moveTo(x + e.deltaX * (e.deltaMode === 1 ? .012 : .00075))
 }, {passive: false})
 stage.addEventListener('pointerdown', e => {
  if (!e.isPrimary) return
  dragX = e.clientX
  if (onTrack(e)) { moveTo(px(e)); track.setPointerCapture(e.pointerId); cap = true }
 })
 stage.addEventListener('pointermove', e => {
  if (onTrack(e) || cap) hover = clamp(px(e))
  else if (dragX === null) hover = -1
  if (dragX === null) { wake(); return }
  if (cap) moveTo(px(e))
  else moveTo(x + (e.clientX - dragX) / Math.min(innerWidth, 900))
  dragX = e.clientX
 })
 const up = () => { dragX = null; cap = false }
 stage.addEventListener('pointerup', up)
 stage.addEventListener('pointercancel', up)
 stage.addEventListener('pointerleave', () => { hover = -1; if (!cap) dragX = null; wake() })
 track.addEventListener('keydown', e => {
  const k = {ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, Home: -Infinity, End: Infinity}[e.key]
  if (k === undefined) return
  e.preventDefault()
  const i = Math.round(x * LAST)
  moveTo(k === -Infinity ? 0 : k === Infinity ? 1 : Math.min(LAST, Math.max(0, i + k)) / LAST)
 })

 // WebGL. Si no hay, queda el pie de foto y la línea de tiempo, sin esfera.
 const gl = canvas.getContext('webgl', {antialias: false, alpha: false, preserveDrawingBuffer: false})
 let U = null
 if (gl) {
  const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o }
  const prog = gl.createProgram()
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS))
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS))
  gl.linkProgram(prog)
  if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
   gl.useProgram(prog)
   gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
   gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
   const loc = gl.getAttribLocation(prog, 'a')
   gl.enableVertexAttribArray(loc)
   gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
   U = {}
   ;['res', 'sc', 'rad', 'cy', 'fade', 'evo', 'rot', 'blur', 'freq', 'warp', 'cells', 'gI', 'flick', 'grid', 'gx', 'gy', 'gw', 'stag', 'c0', 'c1', 'c2', 'glow', 'bg'].forEach(n => U[n] = gl.getUniformLocation(prog, n))
   gl.uniform3f(U.bg, 22 / 255, 23 / 255, 26 / 255)
   gl.uniform1f(U.rad, .17)
   gl.uniform1f(U.cy, .16)
  }
 }
 if (!U) stage.classList.add('sinGl')
 const size = () => {
  if (!U) return
  const w = canvas.clientWidth, h = canvas.clientHeight, dpr = Math.min(devicePixelRatio || 1, 1.5)
  canvas.width = Math.round(w * dpr)
  canvas.height = Math.round(h * dpr)
  gl.viewport(0, 0, canvas.width, canvas.height)
  gl.uniform2f(U.res, canvas.width, canvas.height)
  gl.uniform1f(U.sc, Math.min(1, w / h * 1.5))
  wake()
 }
 new ResizeObserver(size).observe(canvas)

 // Solo anima mientras la sección está en pantalla
 let visible = false, raf = 0, last = 0, t0 = 0, first = true
 new IntersectionObserver(([en]) => {
  visible = en.isIntersecting
  if (visible && first && !reduced()) { omega = 14; first = false }
  if (visible) wake()
 }).observe(stage)
 function wake() { if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame) } }

 function frame(now) {
  raf = 0
  if (!t0) t0 = now
  const dt = Math.min(.05, (now - last) / 1000)
  last = now
  const f = r => 1 - Math.exp(-dt * r)
  const still = reduced()
  const i = Math.round(x * LAST)
  if (i !== idx) {
   omega += omega >= 0 ? 7 : -7
   idx = i
   onYear(i)
  }
  const goal = look[idx], k = still ? 1 : f(13)
  ;['freq', 'warp', 'cells', 'gI', 'boil', 'grid', 'gx', 'gy', 'gw', 'stag'].forEach(n => cur[n] += (goal[n] - cur[n]) * k)
  ;['c0', 'c1', 'c2', 'glow'].forEach(n => { for (let j = 0; j < 3; j++) cur[n][j] += (goal[n][j] - cur[n][j]) * k })
  omega *= Math.exp(-dt * 3.6)
  if (still) omega = 0
  rot += (still ? 0 : .22 + omega) * dt
  evo += still ? 0 : dt * cur.boil * (1 + Math.abs(omega) * .1)
  if (U) {
   const time = (now - t0) / 1000
   gl.uniform1f(U.freq, cur.freq); gl.uniform1f(U.warp, cur.warp); gl.uniform1f(U.cells, cur.cells); gl.uniform1f(U.gI, cur.gI)
   gl.uniform1f(U.grid, cur.grid); gl.uniform1f(U.gx, cur.gx); gl.uniform1f(U.gy, cur.gy); gl.uniform1f(U.gw, cur.gw); gl.uniform1f(U.stag, cur.stag)
   gl.uniform3fv(U.c0, cur.c0); gl.uniform3fv(U.c1, cur.c1); gl.uniform3fv(U.c2, cur.c2); gl.uniform3fv(U.glow, cur.glow)
   gl.uniform1f(U.evo, evo); gl.uniform1f(U.rot, rot)
   gl.uniform1f(U.blur, still ? 0 : Math.min(1.4, Math.abs(omega) * .1))
   gl.uniform1f(U.flick, still ? 1 : 1 + .1 * Math.sin(time * 2.1) + .06 * Math.sin(time * 5.3))
   gl.uniform1f(U.fade, still ? 1 : Math.min(1, time / .5))
   gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
  const active = x * (N - 1), bellAt = (hover >= 0 ? hover : x) * (N - 1)
  let moving = false
  ticks.forEach((el, j) => {
   const q = j - bellAt, bell = Math.exp(-q * q / 5.5), on = Math.exp(-((j - active) ** 2) / .22)
   const g = Math.max((j % PER ? .17 : .28) + bell * .55, on)
   const nh = still ? g : tickH[j] + (g - tickH[j]) * f(22)
   if (Math.abs(nh - tickH[j]) > .002) moving = true
   tickH[j] = nh
   el.style.transform = 'scaleY(' + nh.toFixed(3) + ')'
   el.style.opacity = (.3 + bell * .35 + on * .6).toFixed(3)
   el.classList.toggle('on', on > .5)
  })
  // Con movimiento reducido la esfera queda quieta: solo se vuelve a dibujar cuando algo cambia
  if (visible && (!still || moving)) raf = requestAnimationFrame(frame)
 }

 return {caption}
}

function build() {
 const section = document.createElement('section')
 section.id = 'trayectoria'
 section.className = 'tray'
 section.setAttribute('aria-labelledby', 'h-tray')
 section.innerHTML = `<div class="trayWrap">
  <header class="trayHead"><p class="trayLabel"></p><h2 id="h-tray"></h2><p class="traySub"></p></header>
  <div class="trayStage">
   <canvas class="trayGl" aria-hidden="true"></canvas>
   <div class="trayUi">
    <div class="trayLines" aria-hidden="true"></div>
    <div class="trayTrack" role="slider" tabindex="0" aria-valuemin="0">
     <div class="trayTicks"></div>
     <div class="trayEnds" aria-hidden="true"><span></span><span></span></div>
    </div>
    <p class="trayHint"></p>
   </div>
  </div>
  <div class="trayPanel" role="region" aria-live="polite">
   <div class="trayYear"><strong></strong><span></span></div>
   <ol class="trayList"></ol>
  </div>
 </div>
 <dialog class="trayViewer">
  <figure><img alt=""><figcaption><span class="trayCap"></span><span class="trayCount"></span></figcaption></figure>
  <button type="button" class="trayPrev"></button><button type="button" class="trayNext"></button><button type="button" class="trayClose"></button>
 </dialog>`

 const stage = section.querySelector('.trayStage')
 const track = section.querySelector('.trayTrack')
 const panel = section.querySelector('.trayPanel')
 const list = section.querySelector('.trayList')
 const viewer = section.querySelector('.trayViewer')
 let current = years.length - 1
 let shown = null, shownIndex = 0
 const esfera = sphere(stage, i => select(i, true))

 function text() {
  section.querySelector('.trayLabel').textContent = t('Trayectoria', 'Track record')
  section.querySelector('h2').textContent = t('Obras entregadas, año por año.', 'Projects delivered, year by year.')
  section.querySelector('.traySub').textContent = t(
   'La lista sale de las actas de recepción final del perfil de la empresa y del archivo de fotos de SICSA. Elige un año.',
   'This list comes from the signed final acceptance records in the company profile and from SICSA’s photo archive. Pick a year.')
  track.setAttribute('aria-label', t('Año', 'Year'))
  section.querySelector('.trayHint').textContent = t('Arrastra la línea o usa las flechas', 'Drag the line or use the arrow keys')
  viewer.querySelector('.trayPrev').setAttribute('aria-label', t('Foto anterior', 'Previous photo'))
  viewer.querySelector('.trayNext').setAttribute('aria-label', t('Foto siguiente', 'Next photo'))
  viewer.querySelector('.trayClose').setAttribute('aria-label', t('Cerrar', 'Close'))
  viewer.querySelector('.trayPrev').textContent = '←'
  viewer.querySelector('.trayNext').textContent = '→'
  viewer.querySelector('.trayClose').textContent = '×'
  render(false)
  esfera.caption(current, false)
  if (viewer.open) paint()
 }

 function select(i, animate) {
  if (i === current && list.childElementCount) return
  current = i
  render(animate)
  esfera.caption(i, animate)
 }

 function render(animate) {
  const year = years[current]
  const items = obras.filter(o => o[0] === year)
  const d = destacadas[year]
  track.setAttribute('aria-valuemax', years.length - 1)
  track.setAttribute('aria-valuenow', current)
  track.setAttribute('aria-valuetext', year + (d ? ': ' + t(d[1], d[2]) : ''))
  panel.setAttribute('aria-label', t('Obras de ', 'Projects in ') + year)
  panel.querySelector('.trayYear strong').textContent = year
  panel.querySelector('.trayYear span').textContent = items.length === 1 ? t('1 obra', '1 project') : t(items.length + ' obras', items.length + ' projects')
  list.replaceChildren(...items.map((o, n) => row(o, n)))
  if (animate && !reduced()) {
   list.classList.remove('in')
   void list.offsetWidth
   list.classList.add('in')
  }
 }

 function row(o, n) {
  const [, es, eng, place, clientEs, clientEn, size, key, label] = o
  const li = document.createElement('li')
  li.style.setProperty('--i', n)
  const meta = [label, place, t(clientEs, clientEn), size].filter(Boolean)
  li.innerHTML = `<span class="trayN">${pad(n + 1)}</span><div><h3></h3><p class="trayMeta"></p></div>`
  li.querySelector('h3').textContent = t(es, eng)
  li.querySelector('.trayMeta').textContent = meta.join('  ·  ')
  if (key) {
   const set = fotos[key].list
   const strip = document.createElement('div')
   strip.className = 'trayThumbs'
   const visible = Math.min(set.length, 4)
   for (let i = 0; i < visible; i++) {
    const b = document.createElement('button')
    b.type = 'button'
    b.setAttribute('aria-label', t('Ver foto ', 'View photo ') + (i + 1) + t(' de ', ' of ') + set.length + ': ' + t(es, eng))
    const img = document.createElement('img')
    img.src = './assets/t/' + set[i] + '.webp'
    img.alt = ''
    img.loading = 'lazy'
    img.decoding = 'async'
    b.appendChild(img)
    if (i === visible - 1 && set.length > visible) {
     const more = document.createElement('span')
     more.textContent = '+' + (set.length - visible)
     b.appendChild(more)
    }
    b.addEventListener('click', () => open(o, i))
    strip.appendChild(b)
   }
   li.querySelector('div').appendChild(strip)
  }
  return li
 }

 function open(o, i) {
  shown = o
  shownIndex = i
  paint()
  if (!viewer.open) viewer.showModal()
 }
 function paint() {
  const set = fotos[shown[7]].list
  const img = viewer.querySelector('img')
  img.src = './assets/' + set[shownIndex] + '.webp'
  img.alt = t(shown[1], shown[2]) + ' — ' + t('foto ', 'photo ') + (shownIndex + 1)
  viewer.querySelector('.trayCap').textContent = t(shown[1], shown[2]) + (shown[8] || shown[0] ? '  ·  ' + (shown[8] || shown[0]) : '')
  viewer.querySelector('.trayCount').textContent = (shownIndex + 1) + ' / ' + set.length
  const nextSrc = './assets/' + set[(shownIndex + 1) % set.length] + '.webp'
  new Image().src = nextSrc
 }
 function step(d) {
  const n = fotos[shown[7]].list.length
  shownIndex = (shownIndex + d + n) % n
  paint()
 }
 viewer.querySelector('.trayPrev').addEventListener('click', () => step(-1))
 viewer.querySelector('.trayNext').addEventListener('click', () => step(1))
 viewer.querySelector('.trayClose').addEventListener('click', () => viewer.close())
 viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close() })
 viewer.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') step(1)
  if (e.key === 'ArrowLeft') step(-1)
 })
 let touch = null
 viewer.addEventListener('pointerdown', e => { touch = e.isPrimary ? e.clientX : null })
 viewer.addEventListener('pointerup', e => {
  if (touch === null) return
  const dx = e.clientX - touch
  touch = null
  if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
 })

 text()
 new MutationObserver(text).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']})
 return section
}

let section = null
function mount() {
 const anchor = document.getElementById('empresa')
 if (!anchor) return
 if (!section) section = build()
 if (anchor.nextElementSibling !== section) anchor.after(section)
}
new MutationObserver(mount).observe(document.documentElement, {childList: true, subtree: true})
mount()
})()
