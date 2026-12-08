/* =====================================================================
   CONFIGURACIÓN DEL ECOSISTEMA JENNY BRIGGS
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que hay que editar para cambiar datos:
   WhatsApp, links de Hotmart, agenda, Zoom, grupo, fechas, precios,
   Pixel y webhook. Las páginas leen todo desde aquí.

   Reglas:
   - Un valor vacío ('') o null se muestra en la página como
     [Pendiente] para que se vea qué falta. Nunca inventes datos.
   - Fechas en formato ISO con zona horaria de Ecuador:
     '2026-12-20T19:00:00-05:00'
   - Precios en números, sin el símbolo: 15, 97, 250.
   ===================================================================== */
window.JB_CONFIG = {

  /* --- Marca ---------------------------------------------------------- */
  marca: {
    nombre: 'Jenny Briggs',
    titulo: 'Cosmiatra',
    especialidad: 'Cosmiatra especialista en postoperatorio estético y drenajes linfáticos',
    dominio: 'https://ctrajennybriggs.com',
    instagram: 'ctra_jennybriggs',          // sin @
    tiktok: '',                             // [Pendiente] usuario sin @
    email: 'spajennybriggs@gmail.com',      // correo de contacto (privacidad)
    aniosExperiencia: 7,                    // confirmado por el dueño (2026-12-08). Vacío = no se muestra la cifra
    asistentesCurso: null,                  // [Pendiente] número real de asistentes del último curso presencial. Vacío = no se muestra
    testimoniosListos: null,                // [Pendiente] true cuando haya testimonios reales cargados en la home
    direccionSpa: ''                        // [Pendiente] solo se muestra en el bloque del spa, si lo autorizas
  },

  /* --- WhatsApp ------------------------------------------------------- */
  whatsapp: {
    numero: '593964026582',                 // formato internacional, sin + ni espacios
    mensajes: {                             // texto prellenado de cada botón
      general:   'Hola Jenny, quiero más información',
      spa:       'Hola Jenny, quiero agendar en el spa',
      paquete:   'Hola Jenny, quiero el paquete postoperatorio ',
      fajas:     'Hola Jenny, quiero pedir la faja ',
      tratamiento:'Hola Jenny, quiero información sobre el tratamiento: ',
      drenajes:  'Hola Jenny, quiero agendar drenajes linfáticos',
      valoracion:'Hola Jenny, compré la guía de postoperatorio y quiero una valoración',
      guia:      'Hola Jenny, tengo dudas sobre la guía de postoperatorio',
      curso:     'Hola Jenny, tengo dudas sobre el curso de postoperatorio',
      asesoria:  'Hola Jenny, quiero una asesoría personalizada',
      pro:       'Hola Jenny, quiero información sobre: '
    }
  },

  /* --- Meta Pixel ----------------------------------------------------- */
  pixel: {
    id: '996198486716359',                  // vacío = el Pixel no se carga
    moneda: 'USD'
  },

  /* --- Captura de leads (etapa 4) ------------------------------------- */
  leads: {
    webhook: 'https://script.google.com/macros/s/AKfycbwJFuemNROWNLfXpQ7wfeIXl79oYUWn3AqURDu-zteduRUJcUUn6RDtUMBeNsI/exec', // Web App de Google Apps Script (ver docs/leads-google-sheets.md)
    respaldoLocal: true                     // guarda copia en el navegador si el webhook falla
  },

  /* --- Spa y drenajes (página /spa/) ---------------------------------
     Datos copiados de la landing de citas (citas.ctrajennybriggs.com).
     Si cambian allá, cámbialos aquí también.                           */
  spa: {
    landing: 'https://citas.ctrajennybriggs.com/',   // landing para agendar en el spa (botones "Agendar")
    pago: 'https://citas.ctrajennybriggs.com/#pago', // datos de transferencia en la landing de citas
    whatsapp: '593983985696',                // WhatsApp del spa (distinto al de Jenny)
    whatsappVisible: '+593 98 398 5696',
    mapa: 'https://maps.google.com/?q=-2.119222,-79.905139',
    // Medios de la web anterior (solo los usa /profesionales/ si queda algún data-media)
    medios: 'https://jennybriggs.netlify.app',
    valoracion: { precio: 30, promo: 15 },   // promo: null = se quita la promoción y se muestra $30
    reserva: 10,                             // separación descontable del total
    descuentoPrimeraVisita: 15,              // % en faciales y regenerativos
    anios: 7, pacientes: '+500', camillas: 3,
    horario: [
      ['Lunes a viernes', '7:30 – 17:00'],
      ['Sábados', '8:00 – 14:00'],
      ['Domingos', 'Cerrado']
    ],
    paquetes: [
      { nivel: 'Básico', nombre: 'Recovery Basic', precio: 250, items: ['10 sesiones de drenaje linfático manual postoperatorio','5 sesiones de ultrasonido terapéutico','Tratamiento de desinflamación','Sesiones de presoterapia','Colocación de faja','Masajes y ejercicios fisioterapéuticos','Mascarilla hidratante facial','Plan de alimentación','Seguimiento personalizado','Puedes ducharte durante la atención'] },
      { nivel: 'Completo', nombre: 'Recovery Gold', precio: 500, destacado: true, items: ['20 sesiones de drenaje linfático manual postoperatorio','10 sesiones de ultrasonido terapéutico','Terapia de fisioterapia y estiramiento','Manejo preventivo de fibrosis','Sesiones de presoterapia','Colocación de faja','Mascarilla hidratante facial','Atención prioritaria y seguimiento de dieta postoperatoria','Puedes ducharte durante la atención'] },
      { nivel: 'Máximo', nombre: 'Recovery Premium', precio: 700, items: ['30 sesiones de drenaje linfático manual postoperatorio','20 sesiones de ultrasonido terapéutico','Terapia de fisioterapia y estiramiento','Manejo preventivo de fibrosis','Sesiones de presoterapia','Colocación de faja','Mascarilla hidratante facial','Atención prioritaria y seguimiento de dieta postoperatoria','Puedes ducharte durante la atención'] }
    ],
    // cat: facial | regen | masaje (faciales y regenerativos llevan el % de primera visita)
    servicios: [
      { cat: 'facial', img: 'servicio-1',  nombre: 'Facial clásico profundo', precio: 45, txt: 'Limpieza profunda con extracción de impurezas. Ideal para poros obstruidos y piel opaca.' },
      { cat: 'facial', img: 'servicio-2',  nombre: 'Facial hidratante', precio: 60, txt: 'Devuelve el agua y la luminosidad a la piel seca, deshidratada o cansada.' },
      { cat: 'facial', img: 'servicio-3',  nombre: 'Facial anti edad o lifting', precio: 40, txt: 'Masaje tensor y activos que ayudan a suavizar líneas de expresión y a dar firmeza.' },
      { cat: 'facial', img: 'servicio-4',  nombre: 'Facial purificante', precio: 50, txt: 'Para piel grasa o con tendencia al acné: limpia, controla el brillo y calma.' },
      { cat: 'facial', img: 'servicio-5',  nombre: 'Microdermoabrasión / dermaplaning + hidratación', precio: 25, txt: 'Exfoliación que retira células muertas y vello fino. Piel suave y lista para el maquillaje.' },
      { cat: 'regen',  img: 'servicio-6',  nombre: 'PDRN de salmón + aparatología', precio: 120, txt: 'Tratamiento regenerativo que estimula la reparación de la piel, combinado con aparatología.' },
      { cat: 'regen',  img: 'servicio-7',  nombre: 'Exosomas', precio: 90, txt: 'Bioestimulación avanzada para una piel más uniforme, luminosa y renovada.' },
      { cat: 'regen',  img: 'servicio-8',  nombre: 'PDRN + exosomas · 2 sesiones', precio: 170, txt: 'El combo regenerativo completo en 2 sesiones, para potenciar y mantener resultados.' },
      { cat: 'masaje', img: 'servicio-9',  nombre: 'Masaje descontracturante + quiropraxia', precio: 75, txt: 'Libera nudos y tensión de espalda y cuello. Ideal si pasas muchas horas sentada.' },
      { cat: 'masaje', img: 'servicio-10', nombre: 'Masaje relajante + mascarilla hidratante', precio: 45, txt: 'Relaja el cuerpo mientras una mascarilla hidrata tu rostro. Dos en uno.' },
      { cat: 'masaje', img: 'servicio-11', nombre: 'Masaje básico + aromaterapia', precio: 45, txt: 'Masaje suave con aceites esenciales para bajar el estrés y descansar de verdad.' }
    ]
  },

  /* --- 1. Ebook: Guía para un buen postoperatorio --------------------- */
  guia: {
    nombre: 'Guía para un buen postoperatorio',
    precio: 15,
    precioAntes: null,                      // [Pendiente] precio tachado, solo si es real
    checkout: 'https://pay.hotmart.com/Y108409511M'
    // /guia/gracias/ ofrece el curso (ruta profesional)
  },

  /* --- 4. Curso grabado de postoperatorio ----------------------------- */
  curso: {
    nombre: 'Curso de Postoperatorio',
    clases: 5,
    precio: null,                           // [Pendiente] precio de la oferta
    precioNormal: null,                     // [Pendiente] precio después de la fecha límite
    checkout: '',                           // [Pendiente] link de Hotmart
    fechaLimite: '',                        // [Pendiente] fin del precio especial
    vsl: '',                                // [Pendiente] link de inserción (YouTube/Vimeo embed)
    vslVertical: false,                     // true si el video es 9:16
    acceso: '',                             // [Pendiente] ej. 'de por vida' o '12 meses'
    certificado: null,                      // [Pendiente] true / false
    garantiaDias: 7                         // garantía estándar de Hotmart
  },

  /* --- 5. Capacitación gratuita por Zoom ------------------------------ */
  clase: {
    titulo: '',                             // [Pendiente] tema de la próxima clase
    fecha: '',                              // [Pendiente] inicio, ej. '2027-01-14T19:00:00-05:00'
    duracionMin: 90,
    zoom: '',                               // [Pendiente]
    grupoWhatsapp: '',                      // [Pendiente] link chat.whatsapp.com
    repeticion: ''                          // [Pendiente] link de la repetición
  },

  /* --- 3. Asesorías personalizadas ------------------------------------ */
  asesoria: {
    agenda: '',                             // [Pendiente] Calendly / Google Calendar
    cobroPrevio: null,                      // [Pendiente] true si se paga antes de agendar
    paciente:    { precio: null, pago: '' },// [Pendiente]
    profesional: { precio: null, pago: '' } // [Pendiente]
  },

  /* Reglas de calificación del formulario de asesoría (profesionales).
     Si la respuesta está en la lista "noCalifica", se ofrece el curso
     en lugar de la mentoría. Edita los textos para que coincidan con
     las opciones del formulario. */
  calificacion: {
    noCalifica: {
      situacion: ['Aún estoy estudiando'],
      ingreso:   ['Menos de $800'],
      inversion: ['Aún no puedo invertir'],
      experiencia: ['Menos de 1 año']
    }
  },

  /* --- 2. Servicios para profesionales -------------------------------- */
  pro: {
    kit:            { nombre: 'Kit de protocolos',          precio: null, link: '' },
    fichas:         { nombre: 'Fichas editables',           precio: null, link: '' },
    mentoriaGrupal: { nombre: 'Mentoría grupal',            precio: null, link: '' },
    certificacion:  { nombre: 'Certificación presencial',   precio: null, link: '', fecha: '', cupos: null, lugar: '' },
    bootcamp:       { nombre: 'Bootcamp',                   precio: null, link: '', fecha: '' },
    mentoria1a1:    { nombre: 'Mentoría 1 a 1',             precio: null, link: '' }
    // link vacío = el botón abre WhatsApp con el mensaje "pro" + el nombre
  },

  /* --- Legal ---------------------------------------------------------- */
  legal: {
    responsable: 'Jenny Briggs',            // responsable del tratamiento de datos
    actualizado: '2026-12-07'
  }
};
