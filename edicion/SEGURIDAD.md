# Seguridad de SICSA

Ejecutar desde edicion con Node.js 22 o posterior.

    npm ci --ignore-scripts
    npm audit
    npm run build
    node integridad.mjs
    npx playwright install chromium
    node pruebas.cjs

La compilación actualiza las firmas SHA-384 de los scripts y las hojas de estilo en index.html. Para cambios en archivos independientes también sirve `node integridad.mjs --write`. Publicar el HTML y los recursos juntos. Las pruebas locales interceptan los enlaces a WhatsApp y bloquean la red externa.

El archivo src/base.js contiene copias de React y React DOM 19.3.1 y GSAP 3.15.1. Revisar sus avisos por separado al actualizar el paquete. npm audit cubre el archivo de bloqueo de edicion, no el código integrado en base.js.

GitHub Pages no interpreta _headers. La aplicación mantiene su raíz oculta e inactiva en marcos. Para bloquear la carga antes de ejecutar JavaScript, servir el sitio desde un alojamiento o proxy que aplique la cabecera HTTP Content-Security-Policy con frame-ancestors 'none' y X-Frame-Options DENY.

En GitHub, proteger main contra eliminación y reescritura, exigir cambios mediante PR y activar el control seguridad como obligatorio una vez que se haya ejecutado. Activar las alertas de Dependabot por separado. El fichero de actualizaciones no habilita las alertas ni protege ramas. Pages publica desde main, por lo que los controles de push no bloquean por sí solos la publicación.
