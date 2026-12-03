# Minisitio Bachilleres · Carrera de Economía UAGRM

Sitio de captación para el CUP 1-2027. Astro (salida estática) + Tailwind CSS 4, sin framework de islas: cada interacción es un `<script>` liviano dentro de su componente.

## Comandos

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # genera dist/
npm run check:copy   # revisa dist/ contra las reglas de PRODUCT.md (raya, "arancel", etc.)
node scripts/og-image.cjs   # regenera public/og.png y favicons (requiere Playwright y un build previo)
```

## Dónde se cambia cada cosa

| Qué | Dónde |
| --- | --- |
| Números de WhatsApp, grupo, redes, fecha del webinar y del CUP | `data/contacto.json` |
| Sectores y videos de la serie | `data/sectores.json` |
| Preguntas, perfiles y resultados del test | `data/test.json` |
| Malla curricular | `data/malla.json` |
| Historias de egresados (y `publicar: false` para ocultarlas) | `data/egresados.json` |
| Preguntas frecuentes y glosario | `src/lib/preguntas.ts` |
| Mostrar la sección de becas | `MOSTRAR_BECAS` en `src/lib/preguntas.ts` |
| Mensajes precargados de WhatsApp por página | `MENSAJES` en `src/lib/site.ts` |
| Logo definitivo | `src/components/Logo.astro` (`USE_FILE = true`) + archivos en `public/brand/` |
| Colores, tipografía, botones | `src/styles/global.css` |

La franja de aviso cambia sola de "Webinar" a "CUP 1-2027: fecha por confirmar" cuando pasa `webinar.fin_aviso` (se evalúa en el navegador, no hace falta volver a publicar).

## Estructura

```
contenido/        textos fuente aprobados (referencia, no se compilan)
data/             datos del sitio (JSON)
public/img/       modelos recortadas y fotos de ambiente
src/components/   piezas compartidas: Header, Footer, carrusel, test, malla, video, etc.
src/pages/        una página por ruta
src/scripts/      analítica (track.ts) e imagen para compartir el resultado del test
```

## Analítica

Vercel Web Analytics (hay que activarla en el panel del proyecto). Eventos: `whatsapp_click` (origen y destino: carrera o admision), `grupo_click`, `test_iniciado`, `test_completado` (perfil), `test_compartido`, `video_play` (sector), `malla_semestre_abierto`.
