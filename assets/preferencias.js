// Política local de SICSA. Las demás consultas del navegador no se modifican.
;(() => {
  // Pages cannot serve custom frame-ancestors headers. Keep embedded controls inert.
  if (window.self === window.top) {
    const root = document.getElementById('root')
    root.hidden = false
    root.inert = false
  }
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

// Eventos anónimos en memoria. No se guardan ni se transmiten datos del visitante.
;(() => {
  if (self !== top || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return
  function report(event) {
    window.dispatchEvent(new CustomEvent('sicsa:metric', { detail: event }))
  }
  window.addEventListener('load', () => report('visita'), { once: true })
  document.addEventListener('click', e => {
    const link = e.composedPath().find(el => el instanceof HTMLAnchorElement)
    if (!link) return
    if (link.hash === '#cotizar') report('interes_cotizacion')
    else if (link.hostname === 'wa.me') report('clic_whatsapp')
    else if (link.protocol === 'tel:') report('clic_telefono')
  })
})()
