# Elegir carrera  ·  ruta `/elegir`

Para quien todavía no sabe qué estudiar. Primero ayuda a decidir, sin vender; después ofrece el test.

---

## Encabezado

**Titular:** ¿Todavía no sabés qué estudiar?

**Bajada:** Es normal. Elegir carrera a los 17 o 18 años es una de las decisiones más grandes que vas a tomar, y nadie te enseñó cómo. Acá van cinco preguntas que ayudan, y un test para ver si Economía encaja con tu forma de pensar.

**Botón:** Ir directo al test → `#test`

---

## Guía · Cinco preguntas para elegir carrera

1. **¿Qué hacés aunque nadie te lo pida?**
   Lo que hacés por gusto dice más que tus notas. Si te pasás horas comparando precios, armando planes o discutiendo noticias, ahí hay una pista.

2. **¿Cómo te imaginás un martes cualquiera dentro de 10 años?**
   No el día de la graduación: un martes. ¿En una oficina, en el campo, con clientes, frente a una computadora, viajando? Piensa en el día a día, no en el título.

3. **¿Qué materias disfrutabas, aunque te costaran?**
   Que algo te cueste no significa que no sea para vos. Lo que importa es si te daba curiosidad entenderlo.

4. **¿Querés un camino fijo o muchas puertas?**
   Algunas carreras llevan a un solo tipo de trabajo. Otras te dejan elegir sector cuando ya sabés más. Las dos opciones son válidas; conviene saber cuál preferís.

5. **¿Hablaste con alguien que ya trabaja de eso?**
   Diez minutos con alguien que ya recorrió el camino valen más que cualquier folleto. Si querés preguntarle algo a alguien de Economía, escríbenos.

**Cierre de la guía:** Si después de esto Economía te genera curiosidad, haz el test. Si no, también está bien: lo importante es que elijas con información.

---

## Test · ¿Es Economía para vos?  (ancla `#test`)

**Introducción:** 8 preguntas, menos de 2 minutos. El test no decide por vos: te muestra en qué sector encajaría tu forma de pensar.

**Botón de inicio:** Empezar

**Mecánica:**
- Una pregunta por pantalla, barra de progreso arriba ("3 de 8").
- Tocar una opción avanza solo; se puede volver atrás.
- Cada opción suma un punto a un perfil. Gana el perfil con más puntos; si hay empate, gana el que aparece primero en el orden fijo de sectores.
- Preguntas, opciones, perfiles y resultados están en `data/test.json`.
- Al terminar se registra el evento `test_completado` con el perfil.

**Pantalla de resultado:**
- Antetítulo: Tu perfil
- Titular: nombre del perfil (de `data/test.json`)
- Texto del perfil
- "Lo que decidirías": frase del perfil
- Video del sector, si existe
- Línea común a todos los resultados: **Hay economistas en los siete sectores, y en la carrera pasás por todos antes de elegir el tuyo.**
- Botones:
  - Compartir mi resultado (genera imagen vertical 1080 x 1920 para historias, con el nombre del perfil y "Haz el test en [dominio]")
  - Cómo entrar → `/ingreso`
  - Escríbenos → WhatsApp con mensaje "Hola, hice el test y me salió [perfil]. Quiero saber más."
- Enlace pequeño: Repetir el test
