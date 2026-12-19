// Política local de SICSA. Las demás consultas del navegador no se modifican.
;(() => {
  console.log('%cSICSA Ingenieros Constructores \u2014 sitio hecho por Geanfranco Rodriguez', 'font: 600 13px monospace; color: #c9a227')
  // Pages cannot serve custom frame-ancestors headers. Keep embedded controls inert.
  if (window.self === window.top) {
    const root = document.getElementById('root')
    root.hidden = false
    root.inert = false
  }
  // Se respeta la preferencia de reducir movimiento en todos los sistemas, Windows incluido.
  const reduce = '(prefers-reduced-motion: reduce)'
  const animate = '(prefers-reduced-motion: no-preference)'
  window.sicsaMotion = Object.freeze({reduce, animate})
  const preference = matchMedia(reduce)
  const sync = () => {
    document.documentElement.dataset.motion = preference.matches ? 'reduced' : 'full'
  }
  sync()
  preference.addEventListener?.('change', sync)
})()
