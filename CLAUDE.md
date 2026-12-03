# CLAUDE.md · Minisitio Bachilleres, Carrera de Economía UAGRM

Lee primero `PRODUCT.md` (para quién y reglas de contenido) y `DESIGN.md` (marca y criterio visual). Los textos finales están en `contenido/` y los datos en `data/`: se usan tal cual, sin reescribirlos ni inventar.

## Meta de esta sesión

Construir y publicar en Vercel el sitio completo en un día. Prioridad si el tiempo aprieta: Inicio → Cómo entrar → Elegir carrera (test) → La carrera (malla) → Campo laboral → Preguntas → Familias.

## Stack

- Astro (salida estática) + Tailwind CSS.
- Islas interactivas solo donde hace falta: test, malla, carrusel de sectores, acordeón y buscador de preguntas, lista de documentos. Preact o JavaScript sin framework.
- Animaciones: CSS y, si hace falta, Motion (motion.dev). Respetar `prefers-reduced-motion`.
- Fuente: Outfit vía `@fontsource/outfit`.
- Analítica: Vercel Web Analytics con eventos personalizados.
- Despliegue: Vercel.

## Rutas

| Ruta | Archivo de contenido |
| --- | --- |
| `/` | `contenido/01-inicio.md` |
| `/elegir` | `contenido/02-elegir.md` + `data/test.json` |
| `/la-carrera` | `contenido/03-la-carrera.md` + `data/malla.json` |
| `/campo-laboral` | `contenido/04-campo-laboral.md` + `data/sectores.json` + `data/egresados.json` |
| `/ingreso` | `contenido/05-ingreso.md` |
| `/preguntas` | `contenido/06-preguntas.md` |
| `/preguntas/familias` | `contenido/07-familias.md` |
| `404` | `contenido/00-global.md` |

Elementos comunes (encabezado, franja de aviso, WhatsApp flotante, pie, metadatos): `contenido/00-global.md`.

Comportamientos pedidos expresamente:
- El WhatsApp flotante es solo el ícono, sin texto visible.
- El carrusel de sectores es infinito: vuelve al primero sin cortes, en ambos sentidos.

## Datos

- `data/contacto.json`: única fuente de números, enlaces, fecha del webinar y del CUP. La franja de aviso cambia sola según `webinar.fin_aviso`. Si `cup.fecha` es `null`, mostrar "fecha por confirmar".
- `data/egresados.json`: historias autorizadas (`publicar: true`). Si alguna vez pasa a `false`, ocultar todos los bloques de historias y el enlace "Más historias".
- `data/sectores.json` y `data/test.json`: respetar el orden de los arrays.
- Videos con `null`: tarjeta con el texto "Este video llega pronto."

## WhatsApp

Enlaces `https://wa.me/<número>?text=<mensaje codificado>`. Mensajes precargados por página en `contenido/00-global.md`. Cada clic dispara un evento `whatsapp_click` con la página de origen y el destino (carrera, admision o grupo).

## Eventos de analítica

`whatsapp_click`, `grupo_click`, `test_iniciado`, `test_completado` (con perfil), `test_compartido`, `video_play` (con sector), `malla_semestre_abierto`.

## Calidad antes de publicar

- Revisar en 360, 390 y 430 px de ancho, y en escritorio.
- Lighthouse móvil: rendimiento 90 o más, accesibilidad 95 o más.
- Buscar en todo el proyecto el carácter de guion largo (raya) y reemplazarlo: no puede aparecer ninguno.
- En las páginas generadas no deben aparecer "arancel", "precio de la carrera" ni cantidades de estudiantes o docentes.
- Probar todos los enlaces de WhatsApp en un celular.
- Imagen Open Graph y favicon presentes.

## Impeccable

Si está instalado, usar `/impeccable` con este PRODUCT.md y DESIGN.md como contexto. La marca y la paleta están fijadas: no reemplazarlas por otra dirección visual.
