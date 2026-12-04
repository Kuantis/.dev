# Rediseño profesional de kuantisdev.com

Rama de trabajo: `rediseno-profesional` (no se hace commit directo a `main`).

## 1. Objetivo del cambio

Ordenar y profesionalizar el sitio de Kuantis (software con IA generativa para empresas en Colombia) sin perder su identidad: portada oscura, tipografía Bodoni en cursiva para los acentos y tono cercano.

## 2. Análisis realizado

### Estado inicial (commit `29e1a91`, "Estado inicial del sitio antes del rediseño")

| Archivo | Contenido |
|---|---|
| `index.html` | Una sola página (342 líneas): portada, "Cómo pensamos", proceso, portafolio en mosaico con historias apiladas, contacto y pie. |
| `styles.css` | 785 líneas. Variables básicas en `:root`, layouts de pantalla completa y animaciones. |
| `script.js` | 378 líneas. GSAP + ScrollTrigger + Lenis: animación de palabras, mosaico con zoom, historias apiladas, cursor personalizado, botones magnéticos, formulario y copiar correo. |
| `field.js` | 363 líneas. Canvas WebGL de partículas que cambia de forma según el scroll. |
| `assets/` | Fuentes (Instrument Sans, Bodoni Moda cursiva), bibliotecas en `vendor/` (GSAP, ScrollTrigger, Lenis) e imágenes WebP de los proyectos. |

### Problemas encontrados

1. **No había repositorio git** ni rama. Se inicializó el repo y se creó la rama `rediseno-profesional` con el estado inicial como primer commit.
2. **No existe archivo `CNAME`** en la carpeta. No se creó ni se modificó nada relacionado con el dominio.
3. **Las URL canónicas, Open Graph y JSON-LD apuntan a `kuantis.github.io/.dev/`**, no a `kuantisdev.com`. Pendiente de confirmar.
4. **El correo `kuantis.dev@gmail.com` aparece en 4 lugares** (acción del formulario, botón copiar, pie y JSON-LD). Se reemplaza por un marcador pendiente.
5. **"Invítanos un café" (buymeacoffee)** aparece en el pie. Se elimina.
6. **Los títulos se cortan al hacer scroll**: `script.js` separa cada titular en palabras con `overflow: hidden` y las sube desde abajo. Se elimina esa animación.
7. **Las partículas están en todo el sitio**: `field.js` sigue dibujando cuando no se ve la portada. Se restringe a la portada.
8. **Las secciones de portafolio ocupan `290vh` con sticky y zoom**, lo que genera mucho espacio vacío y es pesado en celular.
9. **Contraste**: el texto de color `#C4C8D6` y `#9EA2B2` sobre fondos con partículas queda por debajo de 4.5:1 en algunos puntos.
10. **Sin `alt` útil** en imágenes de proyectos (`alt=""`) y sin `lang`/metas de SEO completas revisadas.

## 3. Plan de implementación

| Commit | Bloque | Archivos |
|---|---|---|
| 1 | Análisis y plan (este documento) | `docs/CAMBIOS-REDISENO.md` |
| 2 | Sistema de diseño: variables, secciones claras y oscuras, tarjetas, responsive, `prefers-reduced-motion` | `styles.css` |
| 3 | Estructura y contenido: nueva navegación, secciones nuevas, portafolio por grupos, FAQ, correo pendiente, sin café, SEO | `index.html` |
| 4 | Comportamiento: se eliminan GSAP/Lenis/cursor/magnetismo; se mantienen menú, formulario, copiar y partículas solo en la portada | `script.js` |
| 5 | Documentación final con casos de prueba y log | `docs/CAMBIOS-REDISENO.md` |

### Decisiones tomadas por mi cuenta (se pueden revertir)

- **Se dejan de cargar GSAP, ScrollTrigger y Lenis.** Las animaciones de scroll son lo que generaba los problemas 6 y 8. Los archivos en `assets/vendor/` se quedan en el repositorio sin usar; se pueden borrar después.
- **Se elimina el cursor personalizado y los botones magnéticos** por ser decorativos y reducir la accesibilidad.
- **El ancla `#servicios`** es la sección con los 5 tipos de proceso. Así el menú "Servicios" tiene destino.
- **Las secciones se alternan oscura/clara** con variables CSS (`.sec-dark` / `.sec-light`), para que los componentes se reutilicen.
- **Las partículas se detienen fuera de la portada** con `state.visible` de `field.js`, sin modificar ese archivo.
- **Los IDs de proyecto (`#cefiro`, `#sst`, `#mipelu`, `#deskflow`, `#unwindy`, `#estandartes`, `#asotransito`, `#fixit`) se conservan** para no romper enlaces.
- **Los enlaces externos (`kuantis.github.io/...`) no cambian.**

### Lo que no se hará sin confirmación

- Crear o modificar `CNAME`.
- Cambiar canónicas y URLs de `kuantis.github.io/.dev/` a `kuantisdev.com`.
- Escribir precios, tiempos, tecnologías, entregables adicionales o cobertura geográfica.

## 4. Archivos afectados

- `index.html`, `styles.css`, `script.js`
- `docs/CAMBIOS-REDISENO.md` (nuevo)
- Sin cambios: `field.js` (solo se usa `state.visible`), `assets/`, `logo.png`, `bmc-brand-logo.svg`, `skills-lock.json`

## 5. Cambios realizados (por sección)

| Sección | Cambio |
|---|---|
| Cabecera | Menú: Enfoque, Servicios, Proceso, Trabajos, Preguntas, Contacto + botón "Hablemos". Menú hamburguesa bajo 1040 px. Se oculta al bajar. |
| Portada | Eslogan completo en H1 (tamaño reducido, de 9rem a 4.75rem). Botones "Hablemos de tu proceso" y "Ver trabajos". Partículas solo aquí. |
| ¿Te sirve Kuantis? (nueva, clara) | 5 tarjetas numeradas con las frases indicadas y "Si te reconoces en dos o más, hablemos." |
| Cómo pensamos (oscura) | Las 3 tarjetas de principios, sin animación de palabras. |
| Servicios (nueva, clara) | Los 5 tipos de proceso como lista. Mismo texto que antes. |
| Proceso (oscura) | 4 pasos en tarjetas numeradas "1 de 4" a "4 de 4". |
| Trabajos (clara) | Dos grupos: "Sistemas para empresas" (Céfiro Soft, SG-SST, FixIt, ASOTRÁNSITO AMB con etiqueta "Propuesta") y "Productos propios" (mipelu, DeskFlow, Unwindy, Estandartes). Cada tarjeta: problema, solución y resultado; etiqueta "Sistema privado" o botón "Ver sitio". Se quitaron el mosaico con zoom y las historias apiladas. |
| Lo que te llevas (nueva, oscura) | 4 entregables reales con íconos y 1 pendiente marcado `[COMPLETAR]`. |
| Tecnología (nueva, clara) | Pendiente: `[COMPLETAR: lista de tecnologías]`. |
| Preguntas frecuentes (nueva, oscura) | Acordeón con `<details>`. Respondida solo la de cambio de proveedor; las demás quedan `[COMPLETAR]`. |
| Contacto (clara) | Mismo formulario y texto "Respondemos en menos de dos días hábiles…". Correo reemplazado por `COMPLETAR@kuantisdev.com`. |
| Pie | Logo, eslogan corto, enlaces del menú, correo pendiente, Instagram, GitHub y © 2026 Kuantis. Sin "Invítanos un café". |
| SEO | `lang="es"`, un solo `h1`, `alt` descriptivo en imágenes de proyectos, `loading="lazy"`. Metas originales conservadas. |

Archivos: `styles.css` reescrito con variables `:root` y clases `.sec-dark` / `.sec-light` (variables redefinidas en `.sec-light`). `script.js` simplificado. `index.html` reescrito. `field.js` sin cambios: se usa `state.visible` para dejar de dibujar fuera de la portada.

## 6. Riesgos identificados y cómo se mitigaron

| Riesgo | Mitigación |
|---|---|
| Enlaces externos rotos al reestructurar | Se conservaron las URLs exactas (`kuantis.github.io/...`) y los IDs de proyecto. Verificado: ninguna ancla interna queda rota. |
| Pérdida de identidad visual | Se conservaron fondo oscuro, cian de acento, tipografía Bodoni cursiva en acentos y las imágenes de proyectos. |
| Correo nuevo sin confirmar | Marcador `COMPLETAR@kuantisdev.com` en 6 lugares (formulario, copiar, pie, JSON-LD). Hay que reemplazarlo antes de publicar. |
| Canónicas apuntan a `github.io` | No se cambiaron. Pendiente de decisión. |
| Textos `[COMPLETAR]` visibles en producción | Son intencionales según el brief. No publicar hasta completarlos. |
| No hay `CNAME` en la carpeta | No se creó ni se modificó nada de dominio. Verificar que el `CNAME` del repositorio remoto siga igual antes de publicar. |
| Pérdida de animaciones | Se eliminaron por petición del brief (cortaban los títulos y pesaban en móvil). |
| Dependencias en `assets/vendor/` sin uso | Dejan de cargarse. Los archivos siguen en el repositorio; se pueden borrar en un commit aparte. |

## 7. Casos de prueba

| ID | Caso | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| CP-01 | Eslogan de portada legible sin scroll | Abrir `index.html` en escritorio | H1 completo visible en el primer pantallazo | **Pasó** (Chrome, escritorio) |
| CP-02 | Enlaces del menú llevan a su sección | Clic en cada enlace | Llega a `#enfoque`, `#servicios`, `#proceso`, `#trabajo`, `#preguntas`, `#contacto` | **Pendiente**: verificado en código (todos los anclajes existen), no con clic |
| CP-03 | "Ver sitio" abre la página correcta | Clic en cada "Ver sitio" | Se abre la URL original en pestaña nueva | **Pendiente** |
| CP-04 | Correo nuevo en todo el sitio; Gmail eliminado | Buscar `gmail` en el código | 0 coincidencias | **Pasó** (0 coincidencias) |
| CP-05 | "Invítanos un café" eliminado | Buscar `buymeacoffee` y "café" | 0 coincidencias | **Pasó** (0 coincidencias) |
| CP-06 | Menú hamburguesa en celular | Ancho 390 px, abrir y cerrar | Abre y cierra; al elegir un enlace se cierra | **Pendiente**: no probado en ancho de celular |
| CP-07 | Sin animaciones con "reducir movimiento" | Activar preferencia del sistema | Sin transiciones ni animaciones | **Pendiente**: regla CSS presente, no probada |
| CP-08 | Navegadores | Chrome, Firefox, Edge; celular y escritorio | Sin errores ni diseño roto | **Parcial**: solo Chrome, escritorio |
| CP-09 | CNAME y dominio | Revisar `CNAME` | Sin cambios | **Pasó** en esta carpeta (no existe; no se creó). **Pendiente**: revisar el repositorio remoto y el dominio después de publicar |
| CP-10 | Sin errores en consola | Abrir la página y leer la consola | Sin errores | **Pasó** (sin mensajes de error al cargar) |
| CP-11 | HTML válido y anclas | Revisión estática | Etiquetas cerradas, anclas válidas | **Pasó** |

## 8. Resultado esperado

Sitio estático de una página, ordenado por secciones alternadas oscuras y claras, sin animaciones de scroll, con contenido nuevo de diagnóstico, entregables, FAQ y portafolio por grupos. Listo para revisión una vez completados los `[COMPLETAR]` y verificados los casos pendientes.

## 9. Log / historial de cambios

| Fecha | Commit | Descripción |
|---|---|---|
| 2026-12-03 | `29e1a91` | Estado inicial del sitio antes del rediseño (inicialización del repositorio) |
| 2026-12-03 | `96e492e` | Análisis y plan del rediseño |
| 2026-12-03 | `f6774fb` | Sistema de diseño: variables, secciones claras/oscuras, tarjetas, responsive y movimiento reducido |
| 2026-12-03 | `d84ff65` | Estructura y contenido: nueva navegación, secciones nuevas, portafolio por grupos, FAQ, correo pendiente |
| 2026-12-03 | `f678801` | Comportamiento: se quitan GSAP, Lenis y cursor; menú, formulario, copiar, fade-in corto |
| 2026-12-03 | (este commit) | Documentación final con casos de prueba |

## 10. Pendientes marcados como [COMPLETAR] o TODO

- ~~Correo real~~: resuelto. Se usa `kuantis.dev@gmail.com` en JSON-LD y en el pie. El formulario de contacto se quitó después (commit `49147b1`).
- Entregable adicional: `[COMPLETAR: otros entregables reales, p. ej. hosting, soporte, pruebas]`.
- Sección Tecnología: `[COMPLETAR: lista de tecnologías que usamos]`.
- FAQ: costo, tiempo del proyecto, cómo se usa la IA y quién revisa, cobertura fuera de Santander.
- Canónicas y Open Graph: confirmar si deben apuntar a `kuantisdev.com`.
- Revisar `CNAME` en el repositorio remoto (no existe en esta carpeta).
- Decidir si se borran `assets/vendor/` (ya no se usan).
- Pruebas pendientes: CP-02, CP-03, CP-06, CP-07, CP-08 y CP-09 (ver sección 7).
