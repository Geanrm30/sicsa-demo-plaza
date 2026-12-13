/* Tira de obras: se arrastra con inercia. No avanza sola. */
(function () {
  var fotos = [
    ["asfalto-1", "Pavimento asfáltico"], ["concreto-1", "Obra de concreto"], ["deporte-1", "Obra deportiva"],
    ["asfalto-4", "Pavimento asfáltico"], ["plazas-1", "Plaza comercial"], ["concreto-3", "Obra de concreto"],
    ["deporte-8", "Obra deportiva"], ["asfalto-7", "Pavimento asfáltico"], ["plazas-4", "Plaza comercial"],
    ["deporte-2", "Obra deportiva"], ["concreto-5", "Obra de concreto"], ["asfalto-10", "Pavimento asfáltico"]
  ];

  function crear() {
    var tira = document.createElement("div");
    tira.className = "tira";
    tira.tabIndex = 0;
    tira.setAttribute("role", "region");
    tira.setAttribute("aria-label", "Fotos de obras de SICSA");
    fotos.forEach(function (f) {
      var img = document.createElement("img");
      img.src = "./assets/" + f[0] + ".webp";
      img.alt = f[1];
      img.loading = "lazy";
      img.decoding = "async";
      img.draggable = false;
      img.addEventListener("error", function () { img.remove(); });
      tira.appendChild(img);
    });

    var activo = false, x0 = 0, s0 = 0, ux = 0, ut = 0, v = 0, raf = 0;
    function parar() { cancelAnimationFrame(raf); raf = 0; }
    function inercia() {
      var antes = tira.scrollLeft;
      tira.scrollLeft -= v;
      v *= 0.95;
      if (Math.abs(v) > 0.5 && tira.scrollLeft !== antes) raf = requestAnimationFrame(inercia);
      else raf = 0;
    }
    /* En pantallas táctiles el navegador ya desliza con inercia; esto es solo para ratón. */
    tira.addEventListener("pointerdown", function (e) {
      parar();
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      activo = true; v = 0; x0 = ux = e.clientX; s0 = tira.scrollLeft; ut = e.timeStamp;
      tira.setPointerCapture(e.pointerId);
      tira.classList.add("arrastrando");
    });
    tira.addEventListener("pointermove", function (e) {
      if (!activo) return;
      var dt = e.timeStamp - ut;
      if (dt > 0) v = (e.clientX - ux) / dt * 16;
      ux = e.clientX; ut = e.timeStamp;
      tira.scrollLeft = s0 - (e.clientX - x0);
    });
    function soltar(e) {
      if (!activo) return;
      activo = false;
      tira.classList.remove("arrastrando");
      if (e.timeStamp - ut < 80 && Math.abs(v) > 0.5) raf = requestAnimationFrame(inercia);
    }
    tira.addEventListener("pointerup", soltar);
    tira.addEventListener("pointercancel", soltar);
    tira.addEventListener("wheel", parar, { passive: true });
    return tira;
  }

  var tira = null;
  function montar() {
    var seccion = document.getElementById("obras");
    if (!seccion) return;
    if (!tira) tira = crear();
    if (tira.nextSibling !== seccion) seccion.parentNode.insertBefore(tira, seccion);
  }
  new MutationObserver(montar).observe(document.documentElement, { childList: true, subtree: true });
  montar();
})();
