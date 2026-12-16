# PENDIENTES.md

Nada de esta lista bloquea la publicación: cada punto tiene un comportamiento por defecto.

| Pendiente | Por defecto mientras tanto | Cómo se activa |
| --- | --- | --- |
| Inicio de clases del CUP 1-2027 | Inscripciones del CUP 1-2027 publicadas (hasta el 8 de enero, 5 pasos); la franja y el aviso de /ingreso pasan solos a "inscripciones cerradas" después de `cup.inscripcion_fin` | Agregar la fecha de clases cuando Admisión FCEE la anuncie |
| Fotos o videos de egresados | Tarjetas solo con texto e iniciales | Completar `foto` o `video` en `data/egresados.json` y mostrarlos en `src/components/Historias.astro` (todavía no los lee) |
| Videos de los sectores financiero y público | "Este video llega pronto." | Completar el ID de YouTube en `data/sectores.json` y `data/test.json` |
| Becas y apoyo estudiantil (datos por confirmar) | Sección oculta | Confirmar con la carrera y mostrar la sección en `/preguntas` |
| Fotos de Rafaela y Carla Belén (pesan más de 10 MB en Drive) | No se usan | Agregarlas en `public/img/modelos/` |
| Logo vectorial (SVG) | Sello en PNG/WebP en `public/brand/`, con el nombre en texto al lado | Reemplazar los archivos `sello-economia-*.webp` si llega el logo renovado (v3.4) |
| Dominio definitivo | admisiones-economia.vercel.app | Configurar dominio en Vercel y actualizar `site` en `astro.config.mjs` (lo usan la URL canónica y la imagen OG) |
| Vercel Web Analytics | El código ya envía los eventos | Activar Analytics en el panel del proyecto en Vercel |

## Textos de interfaz agregados en el borrador (aprobados el 3/12)

No están en `contenido/`; son microcopia necesaria para que las interacciones funcionen:

- Mensaje de WhatsApp de cada pregunta frecuente: "Hola, leí la pregunta \"[pregunta]\" en la página y tengo una consulta."
- Buscador sin resultados: "No encontramos esa duda."
- Lista de documentos: contador "N de 6 listos" / "¡Todo listo!"
- Malla: "Toca una materia para ver qué tenés que aprobar antes.", "Para llevar X necesitás aprobar: ...", leyenda "Semestre con hito".
- Animación de opciones: etiquetas "Primera opción", "Segunda opción", "cupo", "tu nota".
- Texto al compartir el resultado: "Me salió [perfil]. Haz el test en [dominio]".
- Botón "Ver todas las preguntas" en Inicio y tarjeta "Para madres, padres y tutores" en Preguntas.

## Ajustes del 3/12 (segunda ronda)

Los textos cambiados a pedido (portada, sectores, preguntas, elegir, la carrera, cómo entrar) están en el código y en `data/`. Los archivos de `contenido/*.md` conservan la versión anterior como referencia y no se actualizaron.
