# SICSA · Maquinaria y cotizador

El sitio está listo para servir desde la raíz con HTTP. Para editar, instala Node 22 o posterior, ejecuta `npm install` y `npm run build`. Para probarlo, ejecuta `python -m http.server 8080` y visita http://localhost:8080.

- src/obra.jsx contiene los nuevos componentes React en español e inglés. El formulario abre WhatsApp con un borrador y guarda solo la selección de servicios en sessionStorage.
- src/visor.js carga src/equipos.glb a demanda con Three.js, controles de giro y un rasterizador alternativo de CPU. El archivo GLB contiene modelos ilustrativos creados para las pruebas de SICSA.
- assets/obra.css contiene el diseño editable. Las ilustraciones WebP de portada se generaron a partir de las referencias de tierra-7, asfalto-9 y asfalto-3. Los modelos del visor son ilustrativos y el catálogo de fotos se mantiene separado.
- assets/index-DoaL1IYT.js es la compilación de GitHub que se formatea en memoria con esbuild. No se dispuso de los componentes Vite originales. build.mjs integra las ampliaciones sobre esta versión. No sustituyas el archivo original por otra versión sin revisar los puntos de integración.
- El visor también funciona desde el archivo local en navegadores modernos. El contacto por WhatsApp y Google Maps requieren internet. El perfil completo y el liviano se incluyen en el sitio descargable.
- Los textos nuevos sobre proceso y públicos son propuestas para validar con SICSA. La portada y la secuencia se mantienen animadas aunque el sistema solicite menos movimiento, por decisión de diseño.
En esta rama los archivos publicados están en la raíz. Para recompilar, ejecuta npm install y npm run build desde edicion. Para probar usa python -m http.server 8080 desde la raíz.

El recorrido activo está en assets/recorrido.js. Se monta después de Tonalli mediante assets/tira.js y sustituye visualmente la portada anterior. Edita sus siete registros para ajustar las imágenes y los textos. El selector muestra maquinaria sin logotipos. La finisher de ruedas se recreó a partir de la foto facilitada por SICSA. Los cuatro modelos complementarios se generan en edicion/src/equipos.js. Para reconstruir el visor ejecuta npm run build desde edicion. Las tres nuevas ilustraciones se basan en tierra-1, tierra-9 y asfalto-9. Las fotos documentales se conservan sin alteración.

La vista pública usa recortes fotográficos en perspectiva durante todo el recorrido. El visor 3D se conserva como prototipo inactivo. Los fondos decorativos fondo-noche, fondo-suelo y fondo-campo se restauraron con IA desde asfalto-1, tierra-1 y deporte-5 respectivamente. Pueden variar detalles. La galería mantiene los originales.
