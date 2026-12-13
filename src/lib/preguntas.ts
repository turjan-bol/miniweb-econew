// Preguntas frecuentes. Texto exacto de contenido/06-preguntas.md.
// Las respuestas son HTML solo para enlazar las secciones que ya nombran.
export type Tema = 'carrera' | 'futuro' | 'ingreso' | 'u';

export interface Pregunta { id: string; tema: Tema; q: string; a: string; }

const L = (href: string, t: string) => `<a class="prose-link" href="${href}">${t}</a>`;
/** Enlace externo (mapas, videos): se abre en otra pestaña. */
const X = (href: string, t: string) => `<a class="prose-link" href="${href}" target="_blank" rel="noopener">${t}</a>`;

export const TEMAS: { id: Tema; label: string }[] = [
  { id: 'carrera', label: 'La carrera' },
  { id: 'futuro', label: 'Tu futuro' },
  { id: 'ingreso', label: 'El ingreso' },
  { id: 'u', label: 'La U' },
];

export const PREGUNTAS: Pregunta[] = [
  // La carrera
    { id: 'duracion', tema: 'carrera', q: '¿Cuánto dura la carrera?', a: 'Nueve semestres, es decir cuatro años y medio: ocho semestres de materias y un noveno para tu modalidad de graduación. En el camino obtenés dos títulos técnicos, al vencer 4to y 6to semestre. <strong>Y si adelantás materias, podés terminar la carrera hasta en 7 semestres: ser profesional en menos de 4 años.</strong>' },
  { id: 'dificil', tema: 'carrera', q: '¿Es difícil estudiar Economía?', a: 'Tiene su exigencia, sobre todo en matemática y estadística durante los primeros semestres. Pero no necesitás ser un genio de los números: necesitás constancia. El CUP te nivela antes de empezar, y lo que hoy te cuesta es justamente lo que vas a ir entrenando materia a materia. Quienes ya se titularon lo lograron con esfuerzo, no con un talento especial.' },
  { id: 'matematica', tema: 'carrera', q: '¿Hay mucha matemática?', a: 'La necesaria para que aprendas a leer datos y tomar decisiones eficaces. Se aprende paso a paso, y antes de empezar tenés acceso a programas de nivelación para llegar preparado a los nuevos retos de la carrera.' },
  { id: 'materias', tema: 'carrera', q: '¿Qué materias voy a llevar?', a: `45 materias en total: economía, matemática y estadística, pero también administración, contabilidad, finanzas, proyectos y derecho empresarial. Podés ver la malla completa en ${L('/la-carrera#malla', 'La carrera')}.` },
  { id: 'ekos', tema: 'carrera', q: '¿Qué es Ekos?', a: 'Es la empresa junior de la carrera. Desde 6to semestre podés sumarte y hacer consultoría económica real para empresas de Santa Cruz, con asesoramiento de docentes.' },
    { id: 'afuera', tema: 'carrera', q: '¿Puedo estudiar en otro país?', a: 'Sí. Como la carrera tiene acreditación internacional en el MERCOSUR, cuando terminás tus materias de 4to semestre podés postular al programa MARCA: un intercambio internacional de un semestre en universidades de los países del MERCOSUR, con una convocatoria por año.' },
    { id: 'acreditada', tema: 'carrera', q: '¿La carrera está acreditada?', a: 'Sí, dos veces. Tiene la acreditación nacional ante el CEUB (Comité Ejecutivo de la Universidad Boliviana) y la acreditación internacional ARCU-SUR del MERCOSUR. Es la única carrera de la FCEE con acreditación internacional.' },
    { id: 'titulo', tema: 'carrera', q: '¿Cómo me titulo?', a: 'Hay seis formas: tesis de grado, trabajo dirigido, titulación vía posgrado y tres modalidades de titulación directa por rendimiento. Además necesitás tus prácticas preprofesionales y manejo de software aplicado a la Economía.' },
  // Tu futuro
  { id: 'donde-trabaja', tema: 'futuro', q: '¿Dónde trabaja un economista?', a: `En múltiples sectores. Entre los principales están el corporativo, el emprendimiento, el agropecuario, el marketing, el comercio internacional, el financiero y el público. En todos hay decisiones que tomar con datos, y ahí entrás vos.` },
    { id: 'trabajo', tema: 'futuro', q: '¿Voy a conseguir trabajo?', a: `En Economía formamos profesionales de alto valor desde 1970, y nuestros economistas brillan en cargos destacados de empresas públicas y privadas, y como grandes emprendedores en los rubros más diversos. Además, la carrera te da experiencia antes de egresar: pasantías desde 4to semestre, Ekos desde 6to y un título técnico a los dos años. Conoce algunas ${L('/campo-laboral#historias', 'historias de nuestros profesionales')}.` },
  { id: 'negocio', tema: 'futuro', q: '¿Puedo tener mi propio negocio?', a: `Sí, y es uno de los sectores donde más sirve la Economía: te enseña a saber si una idea es rentable antes de arriesgar. Mira la ${L('/campo-laboral#historias', 'historia de Diego Martínez')}, que transformó la cafetería familiar en Mia Café.` },
    { id: 'trabajar-estudiar', tema: 'futuro', q: '¿Puedo trabajar mientras estudio?', a: 'Sí. Podés elegir tus materias en el horario que te acomode: en la mañana, en la tarde o en la noche. Muchos de quienes ya se titularon trabajaron durante la carrera, y los títulos técnicos de 4to y 6to semestre te ayudan a conseguir ese primer trabajo.' },
    { id: 'arrepienten', tema: 'futuro', q: '¿Se arrepienten quienes eligieron Economía?', a: `En el último estudio de la carrera a sus titulados, la gran mayoría dijo que su elección fue acertada o muy acertada. Y basta ver hasta dónde llegaron: Diego Martínez fundó Mia Café, Delma Peña levantó su emprendimiento pecuario y forma economistas, y Jorge Akamine llegó a dirigir el Instituto Nacional de Estadística. ${L('/campo-laboral#historias', 'Mira sus historias')}: Economía es tu mejor opción.` },
  // El ingreso
    { id: 'como-entro', tema: 'ingreso', q: '¿Cómo entro a Economía?', a: `Por tres vías. En el CUP (Curso Preuniversitario) repasás Matemáticas, Lenguaje, Psicología e Historia durante 4 a 6 semanas, y sobre esas materias das dos exámenes. En la PSA (Prueba de Suficiencia Académica) das un solo examen sobre las mismas cuatro materias. Y si estás entre los 10 mejores promedios de tu colegio, tenés ingreso directo. Te lo explicamos en ${L('/ingreso', 'Cómo entrar')}.` },
  { id: 'cup-2027', tema: 'ingreso', q: '¿Cuándo es el CUP 2027?', a: `Las inscripciones al CUP 1-2027 están abiertas hasta el 8 de enero de 2027. Son 5 pasos: preinscripción en línea, formulario de datos, pago de la matrícula, cita y entrega de documentos en el Pabellón 145. Te los explicamos en ${L('/ingreso#inscripcion', 'Cómo entrar')}. La fecha de inicio de clases la anuncia Admisión FCEE en el grupo de Admisión.` },
  { id: 'opciones', tema: 'ingreso', q: '¿Qué pongo en primera y segunda opción?', a: 'Tu primera opción es la carrera que más querés. La segunda es tu respaldo: si tu nota no alcanza el cupo de la primera, entrás a la segunda si para esa sí te alcanza. Marcar Economía, como primera o como segunda, es asegurarte un lugar en una carrera acreditada en el MERCOSUR.' },
    { id: 'documentos', tema: 'ingreso', q: '¿Qué documentos necesito?', a: `Para el CUP 1-2027, la guía de la FCEE pide la libreta de notas del último curso, el título de bachiller, el carnet de identidad, el formulario de preinscripción y el recibo del pago de matrícula, en original y dos copias, dentro de un fólder amarillo. Tenés la lista para marcar en ${L('/ingreso#documentos', 'Cómo entrar')}. Si vas por otra vía, confirma los requisitos con Admisión FCEE.` },
  { id: 'top-10', tema: 'ingreso', q: 'Estoy entre los 10 mejores de mi colegio. ¿Qué hago?', a: 'Podés entrar sin examen a la carrera que elijas. Escríbele a Admisión FCEE para saber cómo hacer el trámite.' },
  { id: 'con-quien', tema: 'ingreso', q: '¿Con quién hablo si tengo una duda del trámite?', a: 'Con Admisión FCEE, por WhatsApp al 73378271 o en el grupo de Admisión. Si tu duda es sobre la carrera, escríbenos al 75411570.' },
  // La U
    { id: 'donde-queda', tema: 'u', q: '¿Dónde queda la carrera?', a: `En la Ciudad Universitaria de la UAGRM, en Santa Cruz de la Sierra. La carrera tiene su propio módulo, el 256, dentro de la Facultad de Ciencias Económicas y Empresariales. ${X('https://www.google.com/maps/place/M%C3%B3dulo+256+Econom%C3%ADa/@-17.776366,-63.1963132,838m/data=!3m2!1e3!4b1!4m6!3m5!1s0x93f1e71caae3d6fd:0xa0a95ef979779843!8m2!3d-17.776366!4d-63.1963132!16s%2Fg%2F11fflxmbbv', 'Ver la ubicación en Google Maps')}.` },
    { id: 'fcee', tema: 'u', q: '¿Qué es la FCEE?', a: 'La Facultad de Ciencias Económicas y Empresariales, una de las facultades más grandes e importantes de la UAGRM, y la casa de Economía desde 1970. Aquí vas a vivir una de las mejores experiencias universitarias: instalaciones y equipamiento de primera, atención y personal a tu servicio, y las mejores condiciones para tu formación profesional.' },
  { id: 'vida-u', tema: 'u', q: '¿Cómo es la vida en la U comparada con el colegio?', a: 'Más libertad y más responsabilidad. Cada semestre te inscribís a tus materias, cada una tiene su docente y nadie te persigue para que estudies. Las primeras semanas son de adaptación, y está bien preguntar todo.' },
];

/** Las 5 del acordeón de Inicio, en el orden de contenido/01-inicio.md */
export const RAPIDAS = ['duracion', 'matematica', 'donde-trabaja', 'dificil', 'cup-2027'].map(
  (id) => PREGUNTAS.find((p) => p.id === id)!,
);

export const GLOSARIO: [string, string][] = [
  ['Semestre', 'Medio año de clases. La carrera tiene nueve.'],
  ['Materia', 'Cada asignatura que cursás. En Economía son 45.'],
  ['Prerrequisito', 'Materia que tenés que aprobar antes de poder llevar otra.'],
  ['Malla curricular', 'El mapa de todas las materias de la carrera, ordenadas por semestre.'],
  ['CUP', 'Curso Preuniversitario: de 4 a 6 semanas de nivelación en Matemáticas, Lenguaje, Psicología e Historia, con dos exámenes.'],
  ['PSA', 'Prueba de Suficiencia Académica: un examen sobre Matemáticas, Lenguaje, Psicología e Historia.'],
  ['FCEE', 'Facultad de Ciencias Económicas y Empresariales, donde está Economía.'],
  ['Módulo', 'Cada edificio de la Ciudad Universitaria. El de Economía es el 256.'],
  ['Técnico Medio', 'Técnico Medio en Estadística Descriptiva: título que obtenés al vencer 4to semestre.'],
  ['Técnico Superior', 'Técnico Superior en Estadística Económica: título que obtenés al vencer 6to semestre.'],
  ['Pasantía', 'Práctica preprofesional en una institución, desde 4to semestre.'],
  ['Ekos', 'La empresa junior de la carrera, desde 6to semestre.'],
  ['ARCU-SUR', 'Acreditación internacional de calidad del MERCOSUR.'],
  ['MARCA', 'Programa de intercambio internacional del MERCOSUR, de un semestre, desde 4to semestre aprobado.'],
  ['Modalidad de graduación', 'La forma que elegís para obtener tu licenciatura.'],
];

/** Sección "Becas y apoyo": oculta hasta confirmar (ver PENDIENTES.md). */
export const MOSTRAR_BECAS = false;
