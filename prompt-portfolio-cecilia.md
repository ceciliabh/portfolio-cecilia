# Sección Proyectos con animación cinematográfica (estilo MotionSites)

Eres un desarrollador frontend experto en motion design. Implementa lo siguiente directamente en este repositorio. Lee primero `Projects.jsx`, `ProjectCard.jsx`, `projectsData.js`, `index.css` y `tailwind.config.js`. La calidad del movimiento es la prioridad: cada animación debe ser fluida, coreografiada y con propósito.

Repositorio: `portfolio-cecilia` (React 19, Vite 7, Tailwind 3.4, JavaScript, framer-motion).

## Objetivo
Cambiar la lista de tarjetas de `src/components/Projects/Projects.jsx` por un slider: la palabra gigante "PRO" / "YECTOS", con la captura del proyecto delante de "PRO" y detrás de "YECTOS".

No cambies el Landing, la barra de navegación, el fondo (`.site-bg`, `NeonAtmosphere`, `CircuitTimeline`) ni otras secciones. Trabaja en una rama nueva.

## Datos
- Usa `src/data/projectsData.js` tal como está: los 4 proyectos, con `projectName`, `projectDesc`, `tags`, `code`, `demo` e `image`. No inventes ni recortes textos.
- Muestra "Ver sitio" solo si hay `demo`, y "Código" solo si hay `code`.
- Salubot usa una ilustración SVG y no tiene enlaces: muéstrala completa (`object-contain`) con la etiqueta "proyecto académico".
- Añade un campo opcional `imageMobile`. Si existe, es una segunda capa pequeña detrás de la captura. Si no, muestra solo la grande. No generes capturas falsas.

## Estilo (el que ya tiene el sitio)
- Tokens de Tailwind: `ink`, `muted`, `accent`, `signal`, `line`.
- Fuentes: Bricolage Grotesque en títulos, Geist en texto, Geist Mono en etiquetas.
- Reutiliza `glass-panel`, `glass-chip` y `neon-cta`, y el marco de ventana con la URL de `ProjectCard.jsx`.
- Palabra gigante en League Gothic (`@fontsource/league-gothic`), mayúsculas, color `ink` o degradado de `accent` a `signal`.
- Fondo del slider transparente, con un brillo pastel que cambia por proyecto: rosa `#FACAD3`, lavanda `#D0C2EE`, azul `#C9E0EE`, durazno `#F6CFCF`. Sin fondos intensos ni texto blanco sobre pastel.

## Composición
- La escena ocupa casi toda la pantalla (`min-height: 100svh`), con la palabra enorme (cada mitad cerca del 40% del ancho) y mucho aire.
- Conserva `id="projects"`, el `h2` "Un universo de aplicaciones" y su párrafo.
- Escritorio: escena de proporción 16:9 dentro de `max-w-6xl`. "PRO" arriba a la izquierda (`z-1`), captura al centro (`z-2`, ancho 55%, rotación −5°), "YECTOS" abajo a la derecha (`z-3`). La palabra no debe tapar más de un 20% de la captura.
- Debajo: nombre, descripción, etiquetas y enlaces a la izquierda; contador "1 / 4", anterior, pausa y siguiente a la derecha.
- Móvil: todo apilado, sin desbordes desde 320px. La altura no debe saltar al cambiar de proyecto.

## Animación (Web Animations API)
- `decay(k,T)(t) = (e^(−kt) − e^(−kT)) / (1 − e^(−kT))`, keyframes cada 20ms.
- Al entrar la sección en pantalla (una vez): "PRO" llega desde la izquierda y "YECTOS" desde la derecha en 1s con `decay(5.5,1)`; la captura sube en 900ms.
- Al cambiar: la captura actual sale hacia arriba en 280ms (`p^1.5`) y la nueva sube en 750ms con `decay(7.5,.75)`, tras 120ms. Solo cambia levemente la inclinación. Recorta el movimiento dentro de la escena.
- El brillo y el texto cambian a los 470ms. En "anterior" se invierte la dirección.
- Cancela las animaciones al desmontar y si llega otro cambio.

## Capas de movimiento
- **Entrada coreografiada:** letras de la palabra con 40ms de diferencia, luego la captura y al final título, descripción (por líneas), etiquetas y botones, con 70ms entre cada uno. Todo termina antes de 1.8s.
- **Parallax con el cursor** (solo con puntero fino): "PRO" se mueve 8px, la captura 18px y "YECTOS" 28px, suavizado con `useSpring`. La captura inclina hasta 4° en 3D.
- **Scroll:** con `useScroll` y `useTransform`, las dos mitades se separan ligeramente y la captura sube 60px mientras la sección cruza la pantalla. No fijes ni secuestres el scroll.
- **Brillo vivo:** dos manchas pastel desenfocadas que derivan lentamente (12 a 18s) y cambian de color con cada proyecto.
- **Reflejo:** un destello diagonal cruza la ventana una vez cuando la nueva captura se asienta.
- **Botones:** efecto magnético de máximo 6px y flecha que se desplaza al pasar el cursor.
- **Progreso:** una barra fina muestra el tiempo del autoplay y se congela al pausar.

Usa framer-motion (ya instalado) para parallax, scroll y textos, y Web Animations API para la entrada y salida de capturas. No animes la misma propiedad de un elemento con ambas: usa contenedores anidados. Anima solo `transform` y `opacity`, apunta a 60fps y apaga los bucles fuera de pantalla. En táctil, sin parallax ni efecto magnético.

## Interacción y accesibilidad
- Autoplay cada 7s, solo con la sección visible. Se pausa con el botón, el cursor, el foco o la pestaña oculta.
- Swipe horizontal de más de 40px y flechas del teclado. La rueda sigue haciendo scroll normal.
- Con `prefers-reduced-motion`: sin parallax, bucles, animaciones ni autoplay.
- Los proyectos ocultos no deben recibir foco ni leerse.

## Verificación
Ejecuta `npm run build` y `npm run lint` (separa los errores que ya existían de los nuevos). Revisa a 320, 768, 1440 y 2560px. Resume lo que cambiaste.
