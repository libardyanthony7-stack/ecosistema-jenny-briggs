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
    aniosExperiencia: null,                 // [Pendiente] número real, ej. 7. Vacío = no se muestra la cifra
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

  /* --- Spa y drenajes (página /spa/) --------------------------------- */
  spa: {
    landing: 'https://citas.ctrajennybriggs.com/',   // landing para agendar en el spa (botones del spa para pacientes)
    // Fotos y videos de la web anterior. Si subes los archivos a assets/img/spa/,
    // cambia esto por '' y ajusta las rutas en spa/index.html.
    medios: 'https://jennybriggs.netlify.app',
    paquetes: {
      basic:   { nombre: 'Recovery Basic', precio: 200 },
      gold:    { nombre: 'Recovery Gold',  precio: 400 },
      premium: { nombre: 'Gold Premium',   precio: 600 }
    },
    fajas: {
      sinMangas: { nombre: 'Faja sin mangas', precio: 120 },
      conMangas: { nombre: 'Faja con mangas', precio: 140 },
      tallas: 'XS · S · M · L · XL · XXL'
    }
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
