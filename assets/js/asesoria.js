/* Asesorías: pestañas Paciente / Profesional + formulario de calificación.
   Usa window.JB (main.js). Reglas de calificación: config.calificacion.noCalifica */
(function () {
  'use strict';
  var JB = window.JB;
  var form = document.getElementById('quiz-form');
  if (!JB || !form) return;

  var Q = {
    paciente: [
      [{ k: 'cirugia', l: 'Tipo de cirugía', o: ['Lipoescultura / lipo 360', 'Abdominoplastia', 'Mamoplastia', 'Otra / combinada'] },
       { k: 'momento_cirugia', l: 'Fecha de tu cirugía', o: ['Ya me operé (menos de 1 mes)', 'Ya me operé (más de 1 mes)', 'En los próximos 2 meses', 'Aún no tengo fecha'] }],
      [{ k: 'objetivo', l: 'Tu objetivo principal', o: ['Recuperarme rápido y sin complicaciones', 'Mejores resultados de mi cirugía', 'Tratar fibrosis o secuelas', 'Solo estoy informándome'] }]
    ],
    profesional: [
      [{ k: 'experiencia', l: 'Años de experiencia', o: ['Menos de 1 año', '1 a 3 años', 'Más de 3 años'] },
       { k: 'situacion', l: 'Situación actual', o: ['Atiendo pocas pacientes postoperatorias', 'Tengo agenda pero cobro poco', 'Quiero empezar en postoperatorio', 'Aún estoy estudiando'] }],
      [{ k: 'ingreso', l: 'Ingreso mensual objetivo', o: ['Menos de $800', '$800 – $1.500', '$1.500 – $3.000', 'Más de $3.000'] },
       { k: 'inversion', l: 'Disposición a invertir en tu formación', o: ['Aún no puedo invertir', '$100 – $300', '$300 – $800', 'Más de $800'] }]
    ]
  };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var pages = $('#q-pages'), bar = $('#bar'), err = $('#q-err'), prev = $('#q-prev'), next = $('#q-next'),
      contact = $('#q-contact'), progress = $('#q-progress'), tabs = $$('[role=tab]');
  var st = { route: 'paciente', idx: 0, a: {} };

  function total() { return Q[st.route].length + 1; } /* páginas de preguntas + contacto */

  function renderPages() {
    pages.innerHTML = '';
    Q[st.route].forEach(function (qs, i) {
      var page = document.createElement('div');
      page.className = 'qstep'; page.setAttribute('data-i', i);
      qs.forEach(function (q) {
        var g = document.createElement('div'); g.className = 'qgroup'; g.setAttribute('role', 'group'); g.setAttribute('aria-labelledby', 'ql-' + q.k);
        var p = document.createElement('p'); p.className = 'q-label'; p.id = 'ql-' + q.k; p.textContent = q.l; g.appendChild(p);
        var box = document.createElement('div'); box.className = 'opts';
        q.o.forEach(function (v) {
          var b = document.createElement('button'); b.type = 'button'; b.className = 'opt'; b.textContent = v;
          b.setAttribute('aria-pressed', st.a[q.k] === v ? 'true' : 'false');
          b.addEventListener('click', function () {
            st.a[q.k] = v; err.textContent = '';
            $$('.opt', box).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
          });
          box.appendChild(b);
        });
        g.appendChild(box); page.appendChild(g);
      });
      pages.appendChild(page);
    });
  }

  function show(focus) {
    var n = total(), onContact = st.idx === n - 1;
    $$('.qstep', pages).forEach(function (p) { p.classList.toggle('is-hidden', Number(p.getAttribute('data-i')) !== st.idx); });
    contact.classList.toggle('is-hidden', !onContact);
    var pct = Math.round(st.idx / n * 100);
    bar.style.width = pct + '%';
    progress.setAttribute('aria-valuenow', pct);
    $('#q-count').textContent = 'Paso ' + (st.idx + 1) + ' de ' + n;
    prev.style.visibility = st.idx ? 'visible' : 'hidden';
    next.textContent = onContact ? 'Ver mi resultado' : 'Continuar';
    if (focus) { var h = onContact ? $('#q-contact-title') : $('.q-label', pages.children[st.idx]); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  }

  function reset() {
    st.idx = 0; st.a = {}; err.textContent = '';
    ['#res-ok', '#res-no'].forEach(function (s) { $(s).classList.add('is-hidden'); });
    form.classList.remove('is-hidden');
    $('#quiz-intro').classList.remove('is-hidden');
    renderPages(); show(false);
  }

  function setRoute(r, focusTab) {
    if (!Q[r]) return;
    st.route = r;
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-route') === r;
      t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1;
      $('#' + t.getAttribute('aria-controls')).classList.toggle('is-hidden', !on);
      if (on && focusTab) t.focus();
    });
    reset();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { if (t.getAttribute('data-route') !== st.route) setRoute(t.getAttribute('data-route')); });
    t.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var o = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      setRoute(o.getAttribute('data-route'), true);
    });
  });

  /* Un profesional no califica si alguna respuesta está en config.calificacion.noCalifica[campo] */
  function califica() {
    if (st.route === 'paciente') return true;
    var rules = JB.get('calificacion.noCalifica') || {};
    return !Object.keys(rules).some(function (k) {
      return Array.isArray(rules[k]) && rules[k].indexOf(st.a[k]) > -1;
    });
  }

  function validate() {
    if (st.idx < total() - 1) {
      var miss = Q[st.route][st.idx].some(function (q) { return !st.a[q.k]; });
      return miss ? 'Responde todas las preguntas para continuar.' : '';
    }
    var nombre = form.nombre.value.trim(), digits = form.whatsapp.value.replace(/\D/g, '').replace(/^0+/, '');
    if (nombre.length < 3) return 'Escribe tu nombre completo.';
    if (digits.length < 8) return 'Revisa tu número de WhatsApp.';
    if (!form.acepta.checked) return 'Acepta la política de privacidad para continuar.';
    return '';
  }

  function finish() {
    var ok = califica(), ruta = st.route, nombre = form.nombre.value.trim();
    var digits = form.whatsapp.value.replace(/\D/g, '');
    var wa = digits.indexOf('593') === 0 && digits.length > 10 ? '+' + digits : '+593' + digits.replace(/^0+/, '');
    var lead = { tipo: 'asesoria-' + ruta, ruta: ruta, nombre: nombre, whatsapp: wa };
    Object.keys(st.a).forEach(function (k) { lead[k] = st.a[k]; });
    lead.califica = ok ? 'sí' : 'no';
    lead.temperatura = ok ? 'Caliente' : 'Tibio';
    JB.track('Lead', { content_name: 'Asesoría ' + ruta, content_category: ruta, status: lead.califica });
    next.disabled = true; next.setAttribute('aria-busy', 'true');
    JB.sendLead(lead).then(function () {
      next.disabled = false; next.removeAttribute('aria-busy');
      form.classList.add('is-hidden'); $('#quiz-intro').classList.add('is-hidden');
      $$('[data-ases-name]').forEach(function (n) { n.textContent = nombre.split(' ')[0]; });
      var cobro = JB.get('asesoria.cobroPrevio') === true;
      $$('[data-price-for]').forEach(function (el) { el.classList.toggle('is-hidden', !(cobro && el.getAttribute('data-price-for') === ruta)); });
      var pay = $('#btn-pago'), pagoUrl = JB.get('asesoria.' + ruta + '.pago');
      if (pay) {
        var showPay = cobro && !JB.isPending(pagoUrl);
        pay.classList.toggle('is-hidden', !showPay);
        if (showPay) { pay.href = JB.withUtm(pagoUrl); pay.target = '_blank'; pay.rel = 'noopener'; }
      }
      var res = $(ok ? '#res-ok' : '#res-no');
      res.classList.remove('is-hidden');
      res.scrollIntoView({ behavior: 'smooth', block: 'start' });
      var h = $('h3', res); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var m = validate();
    if (m) { err.textContent = m; return; }
    err.textContent = '';
    if (st.idx < total() - 1) { st.idx++; show(true); return; }
    if (form._hp.value) { form.classList.add('is-hidden'); return; } /* trampa antispam */
    finish();
  });
  prev.addEventListener('click', function () { if (st.idx > 0) { st.idx--; err.textContent = ''; show(true); } });

  /* Evento Schedule solo si es una agenda real (si cae a WhatsApp, main.js ya registra Contact) */
  var ag = $('#btn-agenda');
  if (ag) ag.addEventListener('click', function () {
    if (!ag.hasAttribute('data-wa') && ag.getAttribute('href') !== '#') JB.track('Schedule', { content_name: 'Asesoría ' + st.route, content_category: st.route });
  });

  var hash = location.hash.replace('#', '');
  setRoute(Q[hash] ? hash : 'paciente');
  if (Q[hash]) { var r = document.getElementById('rutas'); if (r) setTimeout(function () { r.scrollIntoView(); }, 50); }
})();
