import contacto from '../../data/contacto.json';

export { contacto };

export const SITE = {
  title: 'Economía UAGRM · Tu mejor opción rumbo al CUP 2027',
  description:
    'Conoce la Carrera de Economía de la UAGRM: dónde trabaja un economista, qué vas a estudiar y cómo entrar por CUP, PSA o ingreso directo.',
};

/** Fecha en la que la franja deja de anunciar el webinar. Fuente: data/contacto.json */
export const FIN_AVISO_WEBINAR = contacto.webinar.fin_aviso;

/** Cierre de inscripciones del CUP: la franja y el aviso cambian solos después de esta fecha. Fuente: data/contacto.json */
export const FIN_INSCRIPCION_CUP = contacto.cup.inscripcion_fin;

export type Pagina = 'inicio' | 'elegir' | 'carrera' | 'campo' | 'ingreso' | 'preguntas' | 'familias' | '404';

export const MENSAJES: Record<Pagina, string> = {
  inicio: 'Hola, vi la página de Economía y quiero saber más.',
  elegir: 'Hola, hice el test de Economía y tengo una consulta.',
  carrera: 'Hola, tengo una consulta sobre la carrera de Economía.',
  campo: 'Hola, quiero saber más sobre dónde trabaja un economista.',
  ingreso: 'Hola, tengo una duda sobre cómo entrar a Economía por el CUP o la PSA.',
  preguntas: 'Hola, no encontré mi pregunta en la página.',
  familias:
    'Buenas tardes, soy madre/padre de un postulante y tengo una consulta sobre la Carrera de Economía.',
  '404': 'Hola, vi la página de Economía y quiero saber más.',
};

export function wa(numero: string, texto?: string) {
  return `https://wa.me/${numero}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;
}
export const waCarrera = (texto?: string) => wa(contacto.whatsapp_carrera, texto);
export const waAdmision = (texto?: string) => wa(contacto.whatsapp_admision, texto);

export const NAV = [
  { href: '/elegir', label: 'Elegir carrera', key: 'elegir' },
  { href: '/la-carrera', label: 'La carrera', key: 'carrera' },
  { href: '/campo-laboral', label: 'Campo laboral', key: 'campo' },
  { href: '/ingreso', label: 'Cómo entrar', key: 'ingreso' },
  { href: '/preguntas', label: 'Preguntas', key: 'preguntas' },
] as const;

/** Texto de la fecha del CUP: null mientras cup.fecha sea null (se muestra contacto.cup.texto_sin_fecha). */
export function cupFecha(): string | null {
  const f = contacto.cup.fecha as string | null;
  if (!f) return null;
  const d = new Date(f);
  if (Number.isNaN(d.getTime())) return f;
  return d.toLocaleDateString('es-BO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/La_Paz' });
}
