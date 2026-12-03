// Preguntas frecuentes. Texto exacto de contenido/06-preguntas.md.
// Las respuestas son HTML solo para enlazar las secciones que ya nombran.
export type Tema = 'carrera' | 'futuro' | 'ingreso' | 'u';

export interface Pregunta { id: string; tema: Tema; q: string; a: string; }

const L = (href: string, t: string) => `<a class="prose-link" href="${href}">${t}</a>`;

export const TEMAS: { id: Tema; label: string }[] = [
  { id: 'carrera', label: 'La carrera' },
  { id: 'futuro', label: 'Tu futuro' },
  { id: 'ingreso', label: 'El ingreso' },
  { id: 'u', label: 'La U' },
];

export const PREGUNTAS: Pregunta[] = [
  // La carrera
  { id: 'duracion', tema: 'carrera', q: '¿Cuánto dura la carrera?', a: 'Nueve semestres, es decir cuatro años y medio: ocho semestres de materias y un noveno para tu modalidad de graduación. En el camino obtenés dos títulos técnicos, al vencer 4to y 6to semestre.' },
  { id: 'dificil', tema: 'carrera', q: '¿Es difícil estudiar Economía?', a: 'Tiene su exigencia, sobre todo en matemática y estadística durante los primeros semestres. Pero no necesitás ser un genio de los números: necesitás constancia. El CUP te nivela antes de empezar, y lo que hoy te cuesta es justamente lo que vas a ir entrenando materia a materia. Quienes ya se titularon lo lograron con esfuerzo, no con un talento especial.' },
  { id: 'matematica', tema: 'carrera', q: '¿Hay mucha matemática?', a: 'La necesaria para que aprendas a leer datos y tomar decisiones eficaces. Se aprende paso a paso, y antes de empezar tenés acceso a programas de nivelación para llegar preparado a los nuevos retos de la carrera.' },
  { id: 'materias', tema: 'carrera', q: '¿Qué materias voy a llevar?', a: `45 materias en total: economía, matemática y estadística, pero también administración, contabilidad, finanzas, proyectos y derecho empresarial. Podés ver la malla completa en ${L('/la-carrera#malla', 'La carrera')}.` },
  { id: 'ekos', tema: 'carrera', q: '¿Qué es Ekos?', a: 'Es la empresa junior de la carrera. Desde 6to semestre podés sumarte y hacer consultoría económica real para empresas de Santa Cruz, con asesoramiento de docentes.' },
  { id: 'afuera', tema: 'carrera', q: '¿Puedo estudiar en otro país?', a: 'Sí. Como la carrera está acreditada en el MERCOSUR, podés postular al programa de movilidad MARCA. Podés postular a universidades de los países del MERCOSUR, con una convocatoria por año.' },
  { id: 'acreditada', tema: 'carrera', q: '¿La carrera está acreditada?', a: 'Sí. Tiene acreditación nacional y la acreditación regional ARCU-SUR del MERCOSUR. Es la única carrera de la FCEE con esta última.' },
  { id: 'titulo', tema: 'carrera', q: '¿Cómo me titulo?', a: 'Hay seis formas: tesis de grado, trabajo dirigido, titulación vía posgrado y tres modalidades de titulación directa por rendimiento. Además necesitás tus prácticas preprofesionales, un idioma extranjero y manejo de software estadístico.' },
  // Tu futuro
  { id: 'donde-trabaja', tema: 'futuro', q: '¿Dónde trabaja un economista?', a: `En múltiples sectores. Entre los principales están el corporativo, el emprendimiento, el agropecuario, el marketing, el comercio internacional, el financiero y el público. En todos hay decisiones que tomar con datos, y ahí entrás vos.` },
  { id: 'trabajo', tema: 'futuro', q: '¿Voy a conseguir trabajo?', a: 'Nadie puede prometerte un empleo, y desconfía de quien lo haga. Lo que sí sabemos es que lo que más pesa al buscar trabajo es la experiencia, y por eso la carrera te la da antes de egresar: pasantías desde 4to semestre, Ekos desde 6to y un título técnico a los dos años.' },
  { id: 'negocio', tema: 'futuro', q: '¿Puedo tener mi propio negocio?', a: `Sí, y es uno de los sectores donde más sirve la Economía: te enseña a saber si una idea es rentable antes de arriesgar. Mira la ${L('/campo-laboral#historias', 'historia de Diego Martínez')}, que transformó la cafetería familiar en Mia Café.` },
  { id: 'trabajar-estudiar', tema: 'futuro', q: '¿Puedo trabajar mientras estudio?', a: 'Muchos de quienes ya se titularon trabajaron durante la carrera. Los títulos técnicos de 4to y 6to semestre te ayudan a conseguir ese primer trabajo.' },
  { id: 'arrepienten', tema: 'futuro', q: '¿Se arrepienten quienes eligieron Economía?', a: 'En el último estudio de la carrera a sus titulados, la gran mayoría dijo que su elección fue acertada o muy acertada.' },
  // El ingreso
  { id: 'como-entro', tema: 'ingreso', q: '¿Cómo entro a Economía?', a: `Por tres vías: el CUP (curso preuniversitario), la PSA (prueba de suficiencia académica) o el ingreso directo si estás entre los 10 mejores promedios de tu colegio. Te lo explicamos en ${L('/ingreso', 'Cómo entrar')}.` },
  { id: 'cup-2027', tema: 'ingreso', q: '¿Cuándo es el CUP 2027?', a: 'Muy pronto se anuncia la fecha oficial del CUP 1-2027. Únete al grupo de Admisión FCEE para enterarte apenas se publique.' },
  { id: 'opciones', tema: 'ingreso', q: '¿Qué pongo en primera y segunda opción?', a: 'Tu primera opción es la carrera que más querés. La segunda es tu respaldo: si tu nota no alcanza el cupo de la primera, entrás a la segunda si para esa sí te alcanza. Marcar Economía, como primera o como segunda, es asegurarte un lugar en una carrera acreditada en el MERCOSUR.' },
  { id: 'documentos', tema: 'ingreso', q: '¿Qué documentos necesito?', a: `Título de bachiller, cédula de identidad, certificado de nacimiento, fotografías y lo que te indique Admisión, todo en un fólder amarillo con acople metálico rotulado con tus nombres. La lista completa está en ${L('/ingreso#documentos', 'Cómo entrar')}.` },
  { id: 'top-10', tema: 'ingreso', q: 'Estoy entre los 10 mejores de mi colegio. ¿Qué hago?', a: 'Podés entrar sin examen a la carrera que elijas. Escríbele a Admisión FCEE para saber cómo hacer el trámite.' },
  { id: 'con-quien', tema: 'ingreso', q: '¿Con quién hablo si tengo una duda del trámite?', a: 'Con Admisión FCEE, por WhatsApp al 73378271 o en el grupo de Admisión. Si tu duda es sobre la carrera, escríbenos al 75411570.' },
  // La U
  { id: 'donde-queda', tema: 'u', q: '¿Dónde queda la carrera?', a: 'En la Ciudad Universitaria de la UAGRM, en Santa Cruz de la Sierra. La carrera tiene su propio módulo, el 256, dentro de la Facultad de Ciencias Económicas y Empresariales.' },
  { id: 'uagrm', tema: 'u', q: '¿Qué es la UAGRM?', a: 'La Universidad Autónoma Gabriel René Moreno, la universidad pública de Santa Cruz. Economía forma parte de ella desde 1970.' },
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
  ['CUP', 'Curso Preuniversitario: clases de nivelación para entrar.'],
  ['PSA', 'Prueba de Suficiencia Académica: examen para entrar.'],
  ['FCEE', 'Facultad de Ciencias Económicas y Empresariales, donde está Economía.'],
  ['Módulo', 'Cada edificio de la Ciudad Universitaria. El de Economía es el 256.'],
  ['Técnico Medio', 'Técnico Medio en Estadística Descriptiva: título que obtenés al vencer 4to semestre.'],
  ['Técnico Superior', 'Técnico Superior en Estadística Económica: título que obtenés al vencer 6to semestre.'],
  ['Pasantía', 'Práctica preprofesional en una institución, desde 4to semestre.'],
  ['Ekos', 'La empresa junior de la carrera, desde 6to semestre.'],
  ['ARCU-SUR', 'Acreditación de calidad del MERCOSUR.'],
  ['MARCA', 'Programa de intercambio académico del MERCOSUR.'],
  ['Modalidad de graduación', 'La forma que elegís para obtener tu licenciatura.'],
];

/** Sección "Becas y apoyo": oculta hasta confirmar (ver PENDIENTES.md). */
export const MOSTRAR_BECAS = false;
