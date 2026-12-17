/* Visor de la galería: al mostrar una foto grande, descarga de antemano la anterior y las dos siguientes. */
;(() => {
const total = {asfalto: 20, concreto: 7, tierra: 9, plazas: 7, deporte: 9, edificios: 16}
const done = new Set()
function fetchPhoto(cat, n) {
 const k = cat + '-' + n
 if (done.has(k)) return
 done.add(k)
 const img = new Image()
 img.decoding = 'async'
 img.src = './assets/' + k + '.webp'
}
function check(img) {
 const m = /\/assets\/(asfalto|concreto|tierra|plazas|deporte|edificios)-(\d+)\.webp$/.exec(img.getAttribute('src') || '')
 if (!m || !img.closest('dialog')) return
 const n = total[m[1]], i = +m[2]
 ;[1, -1, 2].forEach(d => fetchPhoto(m[1], ((i - 1 + d + n) % n) + 1))
}
new MutationObserver(list => {
 for (const r of list) {
  if (r.type === 'attributes') check(r.target)
  else r.addedNodes.forEach(node => {
   if (node.nodeType !== 1) return
   if (node.tagName === 'IMG') check(node)
   else node.querySelectorAll?.('dialog img').forEach(check)
  })
 }
}).observe(document.documentElement, {subtree: true, childList: true, attributes: true, attributeFilter: ['src']})
})()
