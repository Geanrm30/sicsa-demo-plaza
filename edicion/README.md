# SICSA

El sitio se sirve desde la raíz del repositorio. Para probarlo localmente, ejecutá `python -m http.server 8080` en la raíz y abrí http://localhost:8080.

## Edición

- Editá la portada, los pasos, los tipos de cliente y el cotizador en `src/obra.jsx`.
- `src/base.js` contiene la aplicación base compilada con sus dependencias. Conservá el marcador de integración de los componentes. El código fuente original de Vite no forma parte de este repositorio.
- Para recompilar, usá Node 22 o posterior y ejecutá `npm ci` y `npm run build` dentro de `edicion`. El único archivo generado es `../assets/obra.js`.
- Editá directamente `index.html`, los estilos en `assets/obra.css` (incluye los de la tira, la trayectoria y el archivo), el recorrido en `assets/recorrido.js` y la tira de fotografías en `assets/tira.js`. Estos archivos no se sobrescriben al compilar.
- Las fotografías de obras se cargan por categoría y número. El perfil de la empresa es un solo PDF, assets/Perfil-SICSA-completo.pdf: el botón de ver y el de descargar lo usan.

- El sistema visual (colores, tipografía, botones, movimiento) está en `DESIGN.md`. Revisalo antes de agregar o cambiar una sección.

Antes de publicar, revisá la entrada de SICSA, los dos idiomas, el recorrido de maquinaria, las galerías y la selección del cotizador en pantalla ancha y móvil.
