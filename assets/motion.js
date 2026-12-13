/* Decisión del cliente: la página muestra sus animaciones aunque el sistema tenga activado "reducir movimiento". */
(function(){var mm=window.matchMedia&&window.matchMedia.bind(window);if(!mm)return;window.matchMedia=function(q){
if(/prefers-reduced-motion/.test(q)){var on=/no-preference/.test(q);return{matches:on,media:q,onchange:null,addListener:function(){},removeListener:function(){},addEventListener:function(){},removeEventListener:function(){},dispatchEvent:function(){return false}}}
return mm(q)}})();
