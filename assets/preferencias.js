// Política local de SICSA. Las demás consultas del navegador no se modifican.
;(() => {
  console.log('%cSICSA Ingenieros Constructores \u2014 sitio hecho por Geanfranco Rodriguez', 'font: 600 13px monospace; color: #c9a227')
  // Pages cannot serve custom frame-ancestors headers. Keep embedded controls inert.
  if (window.self === window.top) {
    const root = document.getElementById('root')
    root.hidden = false
    root.inert = false
  }
  const platform = navigator.userAgentData?.platform || navigator.platform || ''
  const windows = /^(Windows|Win32|Win64)$/i.test(platform) || /Windows NT/i.test(navigator.userAgent)
  const reduce = windows ? 'not all' : '(prefers-reduced-motion: reduce)'
  const animate = windows ? 'all' : '(prefers-reduced-motion: no-preference)'
  window.sicsaMotion = Object.freeze({reduce, animate})
  const preference = matchMedia(reduce)
  const sync = () => {
    document.documentElement.dataset.motion = preference.matches ? 'reduced' : 'full'
  }
  sync()
  preference.addEventListener?.('change', sync)
})()
