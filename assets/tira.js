/* Tira de obras: se arrastra con inercia. Avance continuo con pausa al interactuar. */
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
    fotos.concat(fotos).forEach(function (f,i) {

      var img = document.createElement("img");
      img.src = "./assets/t/" + f[0] + ".webp";
      img.alt = f[1];
      if(i>=fotos.length) img.alt="";
      img.loading="lazy";
      img.width=[1600,1696,1600,1500,1600,1696,1696,1500,1600,1440,1280,1500][i%fotos.length]; img.height=[1200,956,1066,1125,1200,956,956,843,1200,960,720,1125][i%fotos.length];
      img.decoding = "async";
      img.draggable = false;
      img.addEventListener("error", function () { img.remove(); });
      tira.appendChild(img);
    });

    const enLabels = {asfalto:'Asphalt paving',concreto:'Concrete work',deporte:'Sports facility',plazas:'Shopping center'};
    function translate(){
      const english=document.documentElement.lang==='en';
      tira.setAttribute('aria-label',english?'SICSA project photos':'Fotos de obras de SICSA');
      fotos.forEach(([id,label],i)=>{if(tira.children[i])tira.children[i].alt=english?enLabels[id.split('-')[0]]:label});
    }
    translate();
    new MutationObserver(translate).observe(document.documentElement,{attributeFilter:['lang']});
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
    let resume=0,visible=false,down=false,last=0,frame=0,position=0
    function pause(){resume=performance.now()+1900}
    tira.addEventListener("pointerdown",()=>{down=true;pause()})
    for(const name of ["pointerup","pointercancel","lostpointercapture"]) window.addEventListener(name,()=>{if(down){down=false;pause()}})
    tira.addEventListener("wheel",pause,{passive:true})
    tira.addEventListener("keydown",pause)
    function advance(now){
      if(!visible)return
      let dt=Math.min(55,now-last);last=now
      const middle=tira.children[Math.floor(tira.children.length/2)]
      let width=middle?middle.offsetLeft-tira.children[0].offsetLeft:0
      if(!matchMedia("(prefers-reduced-motion:reduce)").matches&&width>0&&!activo&&!raf&&!down&&!tira.matches(":focus-within,:hover")&&now>=resume){
        if(Math.abs(tira.scrollLeft-position)>1)position=tira.scrollLeft
        position=(position+dt*.043)%width
        tira.scrollLeft=position
      }else position=tira.scrollLeft
      frame=requestAnimationFrame(advance)
    }
    new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;cancelAnimationFrame(frame)
      if(visible)frame=requestAnimationFrame(advance)
    }).observe(tira)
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
