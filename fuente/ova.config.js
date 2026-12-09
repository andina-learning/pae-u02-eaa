/* =========================================================
   CURSO · 
   ---------------------------------------------------------
   Cliente:   Universidad Andina Virtual · Escuela de Posgrado
   Insumo:    ../insumos/ (DI, figuras, medios, preguntas; ver insumos/LEEME.md)
   Preset visual: andina  (ver instituciones/andina/INSTITUCION.md)
   Versión template: hibrida

   Maqueta vacía (KIT-002): las pantallas de fuente/contenido/ traen la
   estructura y lo fijo de Andina, y todo texto del curso es un hueco
   data-ova-hueco que se llena con el texto literal del DI. La foto de
   portada es la oficial de Andina; el diseñador la cambia por la del curso.
   ========================================================= */

module.exports = {

  brand: {
    // Logo negativo (blanco + «Virtual» celeste): el que va sobre el sidebar abismo.
    // En el tema «clara» la skin lo cambia por la versión azul.
    name: '',
    sub:  '',
    logo:       'assets/img/logos/andina-logo-blanco.png',
    logoMobile: 'assets/img/logos/andina-aguila-blanco.png',
  },

  course: {
    code:             '',
    name:             'Estilos de aprendizaje y atención a la diversidad',
    subtitle:         'Psicología del Aprendizaje y Enfoques de Enseñanza',
    duration:         '',
    iso:              '',
    licencia:         '',
    preset:           'andina',
    pdf:              '',
    portadaFullBleed: true,
  },

  /* TEXTOS DE LA INTERFAZ · lo que el motor pinta fuera del contenido del curso. Andina pidió que el
     menú lateral diga «Temas completados: 3 de 8» en vez de «Progreso 3/8» (revisión del mockup,
     2026-10-28; KIT-009). `{n}` es la pantalla actual del menú y `{total}`, cuántas tiene. */
  textos: {
    progreso: { etiqueta: 'Temas completados:', cifra: '{n} de {total}' },
    // Tratamiento (tú o usted) de los textos que escribe el motor, como los de Relacionar (KIT-016).
    // Es la voz de instituciones/andina/catalogo.json; tests/voz-curso.test.js avisa si se separan.
    voz: 'usted',
  },

  /* MENÚ · la estructura RED (la misma de Scala Learning):
       - `tipo: 'especial'`  → secciones estructurales que tiene toda unidad
                               (inicio, contenido, introducción, conclusión,
                               evaluación, glosario, referencias, créditos). Icono, no número.
       - `tipo: 'tema'`      → contenido temático, numerado 1, 2, 3…
     Las `secciones` con `ancla` aparecen en el menú como sub-ítems y bajan a la
     `.ua-seccion` con ese `id` (único en todo el curso). */
  menu: [
    { id: 'portada',      titulo: 'Inicio',                  tipo: 'especial', icon: 'mdi:home-outline' },
    { id: 'temario',      titulo: 'Contenido de la unidad',  tipo: 'especial', icon: 'mdi:map-outline' },

    { id: 'introduccion', titulo: 'Introducción',            tipo: 'especial', icon: 'mdi:information-variant',
      secciones: [ { titulo: '¿Qué va a lograr en esta unidad?', ancla: 'que-va-a-lograr' } ] },

    /* Los temas, sus títulos y las secciones de cada pantalla salen del DI (/ova-auditar-insumos
       y /ova-maquetar): «Tema 1» y «Tema 2» solo marcan el lugar. */
    /* Subtemas literales de la tabla de «Contenido de la unidad», sin el numeral 1.1, 2.1… ni el punto final
       que traen 1.1, 1.2, 1.3 y 3.1 (como gov-u01-dcc, 2026-11-22; arquitecto, 2026-12-07). El 1.2 va con el
       título del cuerpo («cognitiva y la neuroeducación»); la tabla dice «cognitiva/neuroeducación» (ERRORES-ORIGEN F3).
       DESVIACIÓN DEL DI: corregido sin esperar el Word; decisión del arquitecto 2026-12-08 */
    { id: 'tema1',        titulo: 'Preferencias de aprendizaje y debate científico', tipo: 'tema',
      secciones: [
        { titulo: 'Modelos de estilos y preferencias de aprendizaje: enfoques de Honey-Alonso (CHAEA) y Fleming (VARK)', ancla: 'tema1-1' },
        { titulo: 'El debate contemporáneo: críticas de la psicología cognitiva y la neuroeducación frente al valor de los modelos como herramientas de metacognición y autorreflexión', ancla: 'tema1-2' },
        { titulo: 'Diagnóstico e instrumentos: aplicación ética y reflexiva de cuestionarios de diagnóstico en educación superior', ancla: 'tema1-3' },
      ] },
    { id: 'tema2',        titulo: 'Atención a la diversidad en la educación superior', tipo: 'tema',
      secciones: [
        { titulo: 'Diversidad cognitiva y sociocultural del estudiante universitario', ancla: 'tema2-1' },
        { titulo: 'Estrategias de enseñanza diferenciada', ancla: 'tema2-2' },
      ] },
    { id: 'tema3',        titulo: 'Neuroeducación y diseño universal de aprendizaje', tipo: 'tema',
      secciones: [
        { titulo: 'Fundamentos neurocientíficos sobre el aprendizaje en adultos', ancla: 'tema3-1' },
        { titulo: 'Diseño universal de aprendizaje (DUA) en el aula universitaria', ancla: 'tema3-2' },
      ] },

    /* Conclusión y Glosario: ocultos por defecto (decisión del 2026-10-10, la de la Unidad 3 de
       Scala). Sus pantallas siguen en contenido/; para mostrarlas, quita el // de su línea.
       En Andina la conclusión se llama «Síntesis de cierre» (pedido de Andina, 2026-10-28). */
    // { id: 'conclusion',   titulo: 'Síntesis de cierre',      tipo: 'especial', icon: 'mdi:flag-outline' },
    // { id: 'evaluacion',   titulo: 'Actividad formativa', tipo: 'especial', icon: 'mdi:clipboard-check-outline' },
    // { id: 'glosario',     titulo: 'Glosario',                tipo: 'especial', icon: 'mdi:book-open-variant-outline' },
    { id: 'referencias',  titulo: 'Referencias',             tipo: 'especial', icon: 'mdi:bookmark-outline' },
    /* Créditos: pantalla propia después de Referencias (KIT-018), con los cargos y las personas de la
       sección «Créditos» del Word. */
    { id: 'creditos',     titulo: 'Créditos',                tipo: 'especial', icon: 'mdi:account-group-outline' },
  ],

  /* REFERENCIAS · APA literal del DI §Referencias. Estilo de la línea: autor y año sin
     negrilla, título de la obra en cursiva, URL en texto sin hipervínculo. */
  referencias: [],

  creditos: {
    institucion: 'Universidad Andina Virtual · Escuela de Posgrado',
  },
};
