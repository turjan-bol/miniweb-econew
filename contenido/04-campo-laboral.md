# Campo laboral  ·  ruta `/campo-laboral`

La respuesta a "¿y de qué voy a trabajar?". Va firmada con "Con Economía Vos Podés".

---

## Encabezado

**Titular:** Con Economía Vos Podés.

**Bajada:** Siete sectores donde se toman decisiones todos los días. En todos hace falta alguien que lea los datos y diga qué conviene.

**Video principal:** video institucional de la serie (`XTQKOhmNpzk`), vertical, con carga diferida.

---

## Los siete sectores

**Componente:** fila de filtros con los 7 sectores (orden fijo) y una ficha por sector. Datos en `data/sectores.json`.

Cada ficha muestra:
- Nombre del sector
- **Ahí decidís:** frase `decides`
- **Dónde:** frase `donde`
- Video vertical de la serie, si existe. Si no existe: "Este video llega pronto."
- Botón: Me interesa este sector → WhatsApp con "Hola, me interesa el sector [sector]. ¿Qué tendría que estudiar?"

**Texto bajo las fichas:** No tenés que elegir sector hoy. La carrera te forma para todos, y la decisión la tomás cuando ya conocés cada uno desde adentro.

---

## Historias reales  (ancla `#historias`)

**Titular:** Formando profesionales desde 1970.

**Bajada:** Empresas, emprendimientos propios, el campo y el Estado. Estas son algunas historias de quienes eligieron Economía y lo que construyeron con esa decisión.

**Tarjetas:** datos en `data/egresados.json`.

---

## Lo que más valoran los empleadores

**Titular:** La experiencia empieza en la carrera.

**Texto:** Quienes ya se titularon coinciden en algo: lo que más pesa al buscar trabajo es la experiencia. Por eso la carrera te da tres formas de tenerla antes de egresar: pasantías desde 4to semestre, la consultoría real de Ekos desde 6to y un título de Técnico Medio a los dos años de carrera.

---

## Cierre

**Titular:** ¿Ya sabés qué sector te llama?

**Botones:**
- Haz el test → `/elegir#test`
- Cómo entrar → `/ingreso`
