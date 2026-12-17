/* Tira de obras: se arrastra con inercia. Avance continuo con ratón y pantalla táctil. */
(function () {
  // [foto, ancho, alto, obra es, obra en, año]
  var fotos = [
    ["obras/tule-5", 1100, 825, "Tramo El Tule–San Carlos", "El Tule–San Carlos road", "2026"],
    ["obras/velasquez-2012-21", 1280, 853, "Parque Luis Alfonso Velásquez", "Luis Alfonso Velásquez Park", "2012"],
    ["deporte-2", 1440, 960, "Jaguar Stadium, UAM", "Jaguar Stadium, UAM", "2025"],
    ["obras/puma-3", 811, 470, "Puma Energy, oficinas centrales", "Puma Energy head office", "2018"],
    ["obras/pueblo-5", 1100, 825, "Calles para el Pueblo, Managua", "Calles para el Pueblo, Managua", ""],
    ["edificios-16", 1280, 960, "Complejo Judicial de Jinotega", "Jinotega Judicial Complex", "2014–2015"],
    ["obras/kaitai-3", 1100, 825, "Kaitai Nicaragua", "Kaitai Nicaragua", ""],
    ["obras/hidrotecnias-8", 783, 591, "Hidrotecnias, Villa Nueva y Somotillo", "Water reservoirs, Villa Nueva and Somotillo", "2018"]
  ];

  function crear() {
    var tira = document.createElement("div");
    tira.className = "tira";
    tira.tabIndex = 0;
    tira.setAttribute("role", "region");
    tira.setAttribute("aria-label", "Fotos de obras de SICSA");
    const pista = document.createElement('div');
    pista.className = 'tiraPista';
    tira.appendChild(pista);
    const curvas = [
      'M0 0H1440V50C1440 50 1200 100 720 100C240 100 0 50 0 50V0Z',
      'M0 100H1440V50C1440 50 1200 0 720 0C240 0 0 50 0 50V100Z'
    ];
    curvas.forEach(d => {
      const ns = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(ns, 'svg');
      const path = document.createElementNS(ns, 'path');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('viewBox', '0 0 1440 100');
      svg.setAttribute('preserveAspectRatio', 'none');
      path.setAttribute('d', d);
      svg.appendChild(path);
      tira.appendChild(svg);
    });
    fotos.concat(fotos).forEach(function (f, i) {
      var fig = document.createElement("figure");
      var img = document.createElement("img");
      img.src = "./assets/t/" + f[0] + ".webp";
      img.srcset = "./assets/t/" + f[0] + ".webp 640w, ./assets/" + f[0] + ".webp " + f[1] + "w";
      img.sizes = "(min-width: 640px) 440px, 300px";
      img.width = f[1];
      img.height = f[2];
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      img.draggable = false;
      var cap = document.createElement("figcaption");
      fig.appendChild(img);
      fig.appendChild(cap);
      if (i >= fotos.length) fig.setAttribute("aria-hidden", "true");
      pista.appendChild(fig);
    });

    function translate() {
      const english = document.documentElement.lang === 'en';
      tira.setAttribute('aria-label', english ? 'SICSA project photos' : 'Fotos de obras de SICSA');
      [...pista.children].forEach((fig, i) => {
        const f = fotos[i % fotos.length];
        const name = english ? f[4] : f[3];
        fig.querySelector('figcaption').textContent = f[5] ? f[5] + ' · ' + name : name;
        if (i < fotos.length) fig.querySelector('img').alt = name;
      });
    }
    translate();
    new MutationObserver(translate).observe(document.documentElement, {attributeFilter: ['lang']});

    const reduced = matchMedia(window.sicsaMotion.reduce);
    let offset = 0, velocity = 0, half = 0, frame = 0;
    let drag = null, visible = false, resume = 0;

    function draw() {
      if (!half) return;
      offset %= half;
      if (offset > 0) offset -= half;
      pista.style.transform = 'translate3d(' + offset + 'px,0,0)';
    }
    function advance(now) {
      if (!drag && !reduced.matches && now >= resume) {
        if (Math.abs(velocity) > 0.1) {
          offset += velocity;
          velocity *= 0.95;
        } else {
          velocity = 0;
          offset -= 0.8;
        }
        draw();
      }
      frame = requestAnimationFrame(advance);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !reduced.matches) frame = requestAnimationFrame(advance);
    }
    new ResizeObserver(() => {
      // El espacio final equivale al hueco entre las dos copias.
      const width = pista.scrollWidth / 2;
      if (half) offset *= width / half;
      half = width;
      draw();
    }).observe(pista);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }).observe(tira);
    reduced.addEventListener('change', sync);

    tira.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0) return;
      drag = {id:e.pointerId, start:e.clientX, origin:offset, x:e.clientX, time:e.timeStamp};
      velocity = resume = 0;
      tira.setPointerCapture(e.pointerId);
      tira.classList.add('arrastrando');
    });
    tira.addEventListener('pointermove', e => {
      if (drag?.id !== e.pointerId) return;
      const dt = e.timeStamp - drag.time;
      if (dt > 0) velocity = (e.clientX - drag.x) / dt * 16;
      drag.x = e.clientX;
      drag.time = e.timeStamp;
      offset = drag.origin + e.clientX - drag.start;
      draw();
    });
    function release(e) {
      if (drag?.id !== e.pointerId) return;
      if (e.timeStamp - drag.time > 100 || reduced.matches) velocity = 0;
      drag = null;
      tira.classList.remove('arrastrando');
    }
    for (const event of ['pointerup','pointercancel','lostpointercapture']) {
      tira.addEventListener(event, release);
    }
    tira.addEventListener('keydown', e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      velocity = 0;
      resume = performance.now() + 1900;
      offset += (e.key === 'ArrowLeft' ? 1 : -1) * half / fotos.length;
      draw();
    });
    return tira;
  }

  var tira = null;
  function montar() {
    var seccion = document.getElementById("obras");
    if (!seccion) return;
    var perfil = document.querySelector("#perfil[data-label]");
    if (perfil) perfil.removeAttribute("data-label");
    if (!tira) tira = crear();
    if (tira.nextSibling !== seccion) seccion.parentNode.insertBefore(tira, seccion);
  }
  new MutationObserver(montar).observe(document.documentElement, { childList: true, subtree: true });
  montar();
})();
