/* =====================================================================
   Jenny Briggs · Webhook de leads → Google Sheets
   ---------------------------------------------------------------------
   Recibe los formularios del sitio (POST con JSON) y los guarda en la
   pestaña "Leads" con las columnas del CRM (docs/automatizaciones-y-crm.md)
   más el origen (UTM). Cada envío también queda en "Registro" tal cual.

   Despliegue: ver docs/leads-google-sheets.md
   La URL de la Web App va en assets/js/config.js → leads.webhook
   ===================================================================== */

/** Ajustes ---------------------------------------------------------- */
var AJUSTES = {
  hojaLeads: 'Leads',
  hojaRegistro: 'Registro',
  zonaHoraria: 'America/Guayaquil',
  // Responsable por defecto (columna 12 del CRM)
  responsable: 'Jenny'
};

/** Columnas: las 12 del CRM primero, luego datos técnicos. */
var COLUMNAS = [
  'Fecha', 'Nombre', 'WhatsApp', 'Ciudad', 'Ruta', 'Origen / anuncio',
  'Producto de interés', 'Etapa', 'Temperatura', 'Compras', 'Próximo paso', 'Responsable',
  'Formulario', 'Correo', 'Detalle del formulario',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid',
  'Primer origen', 'Página', 'URL', 'Referencia', 'ID'
];

/** Qué significa cada formulario (data-lead="...") para el CRM. */
var FORMULARIOS = {
  'recursos-home':      { producto: 'Recursos gratis',          etapa: 'Nuevo lead' },
  'clase':              { producto: 'Clase gratis',             etapa: 'Registrado en la clase gratis', ruta: 'Profesional' },
  'asesoria-paciente':  { producto: 'Asesoría paciente',        etapa: 'Solicitud', ruta: 'Paciente' },
  'asesoria-profesional': { producto: 'Asesoría profesional',   etapa: 'Solicitud', ruta: 'Profesional' },
  'guia':               { producto: 'Ebook',                    etapa: 'Nuevo lead', ruta: 'Profesional' },
  'curso':              { producto: 'Curso',                    etapa: 'Nuevo lead', ruta: 'Profesional' },
  'pro':                { producto: 'Servicios profesionales',  etapa: 'Nuevo lead', ruta: 'Profesional' },
  'prueba':             { producto: 'Prueba del sistema',       etapa: 'Prueba' }
};

/* Campos que ya tienen su propia columna (el resto va a "Detalle") */
var CAMPOS_CONOCIDOS = ['id', 'fecha', 'tipo', 'nombre', 'whatsapp', 'ciudad', 'ruta', 'email', 'correo',
  'pagina', 'url', 'referencia', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term',
  'fbclid', 'primer_origen', 'enviado', '_hp', 'temperatura', 'producto'];

/** Recibe el lead. */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var data = leerCuerpo_(e);
    if (data._hp) return respuesta_({ ok: true, ignorado: 'spam' });   // trampa antispam

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    registrar_(ss, data);
    var hoja = hojaLeads_(ss);

    if (data.id && yaExiste_(hoja, String(data.id))) return respuesta_({ ok: true, duplicado: true });

    hoja.appendRow(fila_(data));
    return respuesta_({ ok: true });
  } catch (err) {
    return respuesta_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/** Abrir la URL en el navegador muestra si el webhook está vivo. */
function doGet() {
  return respuesta_({ ok: true, servicio: 'Leads Jenny Briggs', hora: new Date().toISOString() });
}

/* ---------- internos ---------- */
function leerCuerpo_(e) {
  var raw = (e && e.postData && e.postData.contents) || '';
  if (raw) {
    try { return JSON.parse(raw); } catch (x) { /* puede venir como formulario */ }
  }
  return (e && e.parameter) || {};
}

function hojaLeads_(ss) {
  var hoja = ss.getSheetByName(AJUSTES.hojaLeads) || ss.insertSheet(AJUSTES.hojaLeads);
  if (hoja.getLastRow() === 0) {
    hoja.appendRow(COLUMNAS);
    hoja.setFrozenRows(1);
    hoja.getRange(1, 1, 1, COLUMNAS.length).setFontWeight('bold').setBackground('#F7F1EC');
    // Listas desplegables del CRM
    validacion_(hoja, 'Ruta', ['Paciente', 'Profesional']);
    validacion_(hoja, 'Temperatura', ['Frío', 'Tibio', 'Caliente']);
  }
  return hoja;
}

function validacion_(hoja, columna, valores) {
  var c = COLUMNAS.indexOf(columna) + 1;
  var regla = SpreadsheetApp.newDataValidation().requireValueInList(valores, true).setAllowInvalid(true).build();
  hoja.getRange(2, c, 5000, 1).setDataValidation(regla);
}

function yaExiste_(hoja, id) {
  var c = COLUMNAS.indexOf('ID') + 1, n = hoja.getLastRow();
  if (n < 2) return false;
  var desde = Math.max(2, n - 500);   // revisa los últimos 500
  var ids = hoja.getRange(desde, c, n - desde + 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === id) return true;
  return false;
}

function fila_(d) {
  var f = FORMULARIOS[d.tipo] || {};
  var fecha = d.fecha ? new Date(d.fecha) : new Date();
  if (isNaN(fecha)) fecha = new Date();

  var detalle = {};
  Object.keys(d).forEach(function (k) { if (CAMPOS_CONOCIDOS.indexOf(k) < 0 && d[k] !== '' && d[k] != null) detalle[k] = d[k]; });

  var origen = [d.utm_source, d.utm_campaign, d.utm_content].filter(Boolean).join(' / ') || (d.referencia ? 'Referido: ' + d.referencia : 'Directo');

  var valores = {
    'Fecha': Utilities.formatDate(fecha, AJUSTES.zonaHoraria, 'dd/MM/yyyy HH:mm'),
    'Nombre': d.nombre || '',
    // El apóstrofo evita que Sheets convierta el número en fórmula
    'WhatsApp': d.whatsapp ? "'" + d.whatsapp : '',
    'Ciudad': d.ciudad || '',
    'Ruta': d.ruta || f.ruta || '',
    'Origen / anuncio': origen,
    'Producto de interés': d.producto || f.producto || d.tipo || '',
    'Etapa': f.etapa || 'Nuevo lead',
    'Temperatura': d.temperatura || 'Frío',
    'Compras': '',
    'Próximo paso': '',
    'Responsable': AJUSTES.responsable,
    'Formulario': d.tipo || '',
    'Correo': d.email || d.correo || '',
    'Detalle del formulario': Object.keys(detalle).length ? JSON.stringify(detalle) : '',
    'utm_source': d.utm_source || '', 'utm_medium': d.utm_medium || '', 'utm_campaign': d.utm_campaign || '',
    'utm_content': d.utm_content || '', 'utm_term': d.utm_term || '', 'fbclid': d.fbclid || '',
    'Primer origen': d.primer_origen || '',
    'Página': d.pagina || '', 'URL': d.url || '', 'Referencia': d.referencia || '',
    'ID': d.id || ''
  };
  return COLUMNAS.map(function (c) { return valores[c] == null ? '' : valores[c]; });
}

function registrar_(ss, data) {
  var hoja = ss.getSheetByName(AJUSTES.hojaRegistro) || ss.insertSheet(AJUSTES.hojaRegistro);
  if (hoja.getLastRow() === 0) hoja.appendRow(['Recibido', 'JSON']);
  hoja.appendRow([new Date(), JSON.stringify(data)]);
}

function respuesta_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Prueba manual desde el editor: Ejecutar → probar */
function probar() {
  var e = { postData: { contents: JSON.stringify({
    id: 'prueba-' + Date.now(), tipo: 'prueba', nombre: 'Prueba del sistema', whatsapp: '+593000000000',
    ruta: 'Paciente', utm_source: 'prueba', utm_campaign: 'editor', pagina: '/base/'
  }) } };
  Logger.log(doPost(e).getContent());
}
