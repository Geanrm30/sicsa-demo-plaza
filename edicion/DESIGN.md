# DESIGN.md · SICSA Ingenieros Constructores

Sistema visual del sitio, sacado de lo que ya está publicado (`assets/style-By2--dFt.css`, `assets/obra.css` y los scripts de escenas). Sirve para que cualquier cambio nuevo hable el mismo idioma. Si este archivo y la página publicada no coinciden, manda la página y se corrige este archivo.

Formato tomado de los DESIGN.md de getdesign.md. De la referencia de Lamborghini se tomó la disciplina (un solo acento, profundidad por capas de superficie, la oscuridad como espacio en blanco), no su estética: SICSA no usa mayúsculas en los títulos ni esquinas rectas.

## 1. Tema y atmósfera

Noche de obra. Fondo casi negro, el amarillo de la maquinaria como único color, y fotos reales de obras y equipos como lo que da vida a la página. La maquinaria recortada (volquete, pavimentadora, motoniveladora) aparece encima del contenido como si cruzara la página. Las escenas con scroll cuentan una obra: la pavimentadora tiende asfalto, el mapa marca dónde se trabaja, la carretera de la portada vuelve al final.

**Rasgos clave**
- Fondo `#16171a`, nunca negro puro ni gris medio.
- Un solo acento amarillo, para acciones y para marcar lo importante.
- Títulos grandes en minúscula normal, con punto final.
- Etiquetas pequeñas en mono y mayúsculas, con espaciado amplio.
- Fotos de obra reales. Nada generado haciéndose pasar por una obra.

## 2. Color

| Rol | Valor | Uso |
|---|---|---|
| Fondo | `#16171a` (`--color-bg`) | Página |
| Panel | `#1d1e22` (`--color-panel`), `#1b1c1f` | Bandas alternas (obras, empresa, preguntas), tarjetas |
| Tinta | `#f4f3ef` (`--color-ink`) | Texto principal |
| Texto apagado | `#a4a6ad` (`--color-mute`) | Párrafos secundarios, metadatos |
| Línea | `#ffffff24` (`--color-line`) | Bordes de 1px, divisores |
| Acento | `#ffc326` | Botón principal, palabra destacada del título, puntos de etiqueta, barra de progreso |
| Acento claro | `#ffda74` | Hover del botón principal |
| WhatsApp | `#25d366` | Solo dentro del cotizador si hace falta; no como botón flotante |

**Pendiente de unificar:** el token `--color-accent` vale `#f5c400`, pero los scripts de escenas usan `#ffc326` (más de 30 veces). Hay que dejar uno solo. Propuesta: `#ffc326`, que es el que más se ve.

**Reglas**
- El amarillo no se usa como fondo de secciones enteras salvo la cuña de la portada.
- La jerarquía sale de la opacidad del blanco (100, 80, 60, 40) antes que de colores nuevos.
- Profundidad por capas: `#16171a` → `#1b1c1f` → `#1d1e22`. Sin sombras grandes sobre fondo oscuro.

## 3. Tipografía

- **Sans:** Hanken Grotesk Variable (servida localmente), para todo el texto.
- **Mono:** IBM Plex Mono 400/500, solo para etiquetas, numeración (`01`, `02`), datos y la franja de cifras.
- Nada de una tercera familia.

| Rol | Tamaño | Peso | Interlineado | Tracking |
|---|---|---|---|---|
| Título de portada | `clamp(56px, 8vw, 128px)` aprox. | 600–700 | 0.9–0.95 | −0.05em |
| Título de sección (H2) | `clamp(38px, 6.4vw, 112px)` | 600 | 0.92 | −0.04 a −0.065em |
| Subtítulo / H3 | 22–28px | 500 | 1.2 | −0.03em |
| Cuerpo | 16–18px | 400 | 1.5 | 0 |
| Etiqueta mono | 11–15px, mayúsculas | 500 | 1.2 | +0.16 a +0.19em |

**Reglas**
- Títulos en frase normal, terminan en punto: "Del plano a la obra."
- Énfasis con color (palabra en amarillo, como "juntos."), nunca con negrita extra ni cursiva.
- Cada H2 dice algo propio; no empezar varios títulos con la misma palabra.

## 4. Componentes

**Botón principal:** fondo `#ffc326`, texto `#151619`, radio 8–9px, padding 16×24px, peso 650, flecha a la derecha. Hover a `#ffda74`. Un solo botón principal por bloque.

**Acción secundaria:** texto blanco con línea inferior de 1px `#ffffff55`; en hover, texto y línea en amarillo. O botón con borde de 1px `--color-line`.

**Barra flotante inferior:** logo, sección actual en mono, WhatsApp y menú. Es la única acción persistente de la página; no se suma otro botón flotante.

**Etiqueta de sección:** punto amarillo de 7px o tres barras inclinadas + texto mono en mayúsculas.

**Listas numeradas:** número mono (`01`) en gris, texto a la derecha, divisor de 1px.

**Tarjetas:** fondo panel, borde de 1px `--color-line`, radio 10px. Sin sombra.

**Maquinaria recortada:** PNG/WebP sin fondo con sombra suave propia; cruza entre secciones (`.crossing`).

## 5. Layout

- Ancho de contenido con `.wrap`; márgenes laterales 20–24px en móvil y 48–64px en escritorio.
- Secciones con `padding-block: var(--space)`; bandas alternas entre fondo y panel.
- Una idea por pantalla. Si dos bloques cuentan lo mismo (por ejemplo, los seis frentes en Frentes y en Proyectos), se fusionan.
- Escenas con scroll fijadas (`position: sticky`, alturas de 150–200svh) para: maquinaria, frentes de obra, cobertura y cierre.

## 6. Movimiento

- Curvas del sitio: `--ease-out-soft: cubic-bezier(.2,.7,.1,1)` para entradas; `--ease-in-out: cubic-bezier(.4,0,.2,1)` para cambios de estado.
- Entradas: opacidad 0→1 y 20px hacia arriba, una vez, al entrar en pantalla.
- La intro de portada dura ~1.8s y se salta durante 24h después de verla (`localStorage` `sicsa-intro`).
- `prefers-reduced-motion` se ignora en Windows a propósito (`assets/preferencias.js`, decisión del dueño del sitio); en los demás sistemas, el modo reducido deja cada escena en su estado final.

## 7. Sí y no

**Sí**
- Fotos de obras reales y datos sacados de las actas (años, nombres, cifras).
- Un solo amarillo y un solo botón principal por bloque.
- Español de Nicaragua cercano (tú), frases cortas y concretas.

**No**
- Imágenes generadas con IA presentadas como obras.
- Tríadas genéricas ("calidad, seguridad y compromiso"), frases hechas.
- Degradados morados, brillos, glassmorphism, sombras pesadas.
- Botones flotantes duplicados o varios CTA compitiendo en la misma pantalla.

## 8. Responsive

- Móvil: el título baja a ~12vw, los botones se apilan, la franja de cifras muestra dos datos.
- Las escenas fijadas siguen funcionando en móvil; las tarjetas de frentes pasan a carrusel horizontal.
- Áreas táctiles de 44px como mínimo.
