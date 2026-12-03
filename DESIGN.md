# DESIGN.md · Minisitio Bachilleres

## Marca (fijada, no reinterpretar)

Identidad renovada de la Carrera de Economía, versión de trabajo 3.2. El logo se coloca en `public/brand/` (lo aporta la carrera; ver PENDIENTES.md).

### Paleta

| Token | HEX | Uso |
| --- | --- | --- |
| `navy` | #193251 | Texto principal, fondos oscuros de marca, portada |
| `lime` | #98C72B | Acento de identidad: botones principales sobre fondo oscuro, subrayados, anillos, estados activos. **Nunca texto sobre blanco** (contraste 1,99:1) |
| `green` | #006B3F | Enlaces y acentos sobre fondo claro (contraste 6,61:1) |
| `gold` | #ECB70A | Detalle puntual: hitos de la malla, badges. Nunca texto sobre blanco |
| `ink` | #1D1D1B | Texto de cuerpo alternativo |
| `paper` | #F6F5F2 | Fondo claro cálido de secciones |
| `white` | #FFFFFF | Fondo base |

Botón principal: fondo `lime`, texto `navy`. Sobre fondo claro, botón principal en `navy` con texto blanco. WhatsApp flotante: verde de WhatsApp o `green`, con ícono reconocible.

### Tipografía

- **Outfit** (Google Fonts) para todo el sitio: titulares en 700 y 800, cuerpo en 400, interfaz en 500 y 600.
- LEMON MILK es exclusiva del logo; no se usa en textos del sitio.
- Cuerpo mínimo 16 px en móvil. Titulares grandes y con mucho peso: el sitio habla con voz joven y segura.

### Recurso gráfico: anillos

Anillos u órbitas recortados en las esquinas de las secciones, como eco del aro del sello. Sobre fondo oscuro, ningún anillo puede ser de color oscuro: solo blanco, `lime` y subtonos de estos. Sobre fondo claro, `lime` y `green` en opacidad baja.

### Fotografía

Modelos recortadas en `public/img/modelos/` (WebP transparente, 800 y 1600 px de alto). Se usan sobre fondos de marca, saliendo del marco o cortadas por el borde inferior. Usar `srcset` con ambas versiones y carga diferida salvo en la portada.

| Archivo | Pose | Uso sugerido |
| --- | --- | --- |
| paulina | sonríe, abraza un archivador FCEE | Portada |
| modelo-5296 | sonríe, archivador FCEE y bolígrafo señalando | Portada o Cómo entrar |
| brenda-pantoja | presenta con la mano extendida y señala | Bloque de sectores o resultado del test |
| mateo-pena | mochila, señala hacia arriba | Elegir carrera |
| varinia | mochila, mano en el mentón, pensativa | Encabezado de Elegir carrera ("¿Todavía no sabés qué estudiar?") |
| modelo-3919 | brazos cruzados, segura | La carrera o Preguntas |
| modelo-1517 | pelo rizado rojizo, archivador FCEE y mochila | Portada alternativa o Cómo entrar |
| modelo-1518 | blusa de encaje, mochila al hombro, sonríe | Cómo entrar ("Unite al grupo") |
| modelo-2287 | blusa azul, archivador FCEE y bolígrafo en alto | Bloque "Qué hace un economista" |
| modelo-2288 | abraza archivador rojo FCEE | Resultado del test o Campo laboral |
| grupal-estudio-trio | tres estudiantes, de frente | Cierre "¿Te quedó una duda?" (alto 1200 y 800 px, apaisada) |

Los números de los archivos de modelos indican el alto en píxeles.

### Fotos de ambiente (`public/img/ambiente/`, JPG convertido a WebP, el número indica el ancho)

| Archivo | Escena | Uso sugerido |
| --- | --- | --- |
| grupal-jardin-lectura | cuatro estudiantes en el césped leyendo material de la carrera | Encabezado de La carrera o fondo del bloque "Por qué acá" |
| grupal-campus-cinco | cinco estudiantes en la plazuela de la FCEE | La U y dudas, Para familias |
| hall-carrera-1513, 1515, 1516 | estudiante señalando en el hall de la carrera | Respuesta "¿Dónde queda la carrera?" |
| hall-carrera-1514-duo | dos estudiantes en el hall de la carrera | La U y dudas |

Las fotos del hall muestran el logo anterior de la carrera en la pared: son fotos del espacio real, no piezas de marca. Las de ambiente van recortadas con `object-fit: cover`, sin texto encima de los rostros.

## Sensación

Energía de campaña juvenil, no de portal universitario. Contraste fuerte entre bloques oscuros (`navy`) y claros (`paper`), titulares enormes, movimiento al hacer scroll, tarjetas táctiles. Que se sienta como una app, no como una página institucional.

## Interacción

- Diseño primero para celular (360 a 430 px de ancho); escritorio es la adaptación.
- Objetivos táctiles de al menos 44 x 44 px.
- Animaciones cortas (150 a 400 ms) y con propósito; respetar `prefers-reduced-motion`.
- El test, la malla y el carrusel de sectores son los tres momentos "wow": tienen que sentirse fluidos al toque.
- Contraste AA en todo el texto.

## Rendimiento

- Peso total de la portada por debajo de 1 MB en móvil.
- Videos de YouTube con fachada liviana (miniatura + botón de play) y carga al tocar.
- Fuentes con `font-display: swap` y solo los pesos usados.
