/* Tira de obras: se arrastra con inercia. Avance continuo con ratón y pantalla táctil. */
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
    fotos.concat(fotos).forEach(function (f,i) {

      var img = document.createElement("img");
      img.src = "./assets/t/" + f[0] + ".webp";
      img.alt = f[1];
      if(i>=fotos.length) img.alt="";
      img.loading="lazy";
      img.width=[1600,1696,1600,1500,1600,1696,1696,1500,1600,1440,1280,1500][i%fotos.length]; img.height=[1200,956,1066,1125,1200,956,956,843,1200,960,720,1125][i%fotos.length];
      img.decoding = "async";
      img.draggable = false;
      img.addEventListener("error", () => {
        img.src = "./assets/" + f[0] + ".webp";
      }, {once:true});
      pista.appendChild(img);
    });

    const enLabels = {asfalto:'Asphalt paving',concreto:'Concrete work',deporte:'Sports facility',plazas:'Shopping center'};
    function translate(){
      const english=document.documentElement.lang==='en';
      tira.setAttribute('aria-label',english?'SICSA project photos':'Fotos de obras de SICSA');
      fotos.forEach(([id,label],i)=>{if(pista.children[i])pista.children[i].alt=english?enLabels[id.split('-')[0]]:label});
    }
    translate();
    new MutationObserver(translate).observe(document.documentElement,{attributeFilter:['lang']});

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
