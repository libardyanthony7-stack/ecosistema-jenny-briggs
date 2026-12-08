/* =====================================================================
   /spa/ · Paquetes, servicios, horario y WhatsApp del spa desde config.spa
   Se carga ANTES de main.js (ambos con defer) para que main.js procese
   los data-href / data-utm / data-track del HTML que se genera aquí.
   ===================================================================== */
(function () {
  'use strict';
  var C = (window.JB_CONFIG || {}).spa;
  if (!C) return;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(n) { var v = Math.round(n * 100) / 100; return '$' + (v % 1 ? v.toFixed(2) : v); }
  function wa(msg) { return 'https://wa.me/' + String(C.whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent(msg); }
  function track(name) { return ' data-track="Contact" data-track-params=\'' + esc(JSON.stringify({ content_name: name })) + '\''; }

  var promo = C.valoracion && C.valoracion.promo;
  var valTxt = promo ? '<s>' + money(C.valoracion.precio) + '</s> ' + money(promo) : money(C.valoracion.precio);
  var valMsg = promo ? 'Hola, vengo de la web y quiero mi VALORACIÓN A ' + money(promo) + '.' : 'Hola, vengo de la web y quiero agendar mi valoración postoperatoria.';

  /* Textos sueltos: <span data-spa="valoracion"> */
  var txt = {
    valoracion: valTxt,
    valoracionPromo: promo ? money(promo) : money(C.valoracion.precio),
    valoracionNormal: money(C.valoracion.precio),
    reserva: money(C.reserva),
    descuento: C.descuentoPrimeraVisita + '%',
    anios: C.anios, pacientes: C.pacientes, camillas: C.camillas,
    whatsapp: esc(C.whatsappVisible)
  };
  $$('[data-spa]').forEach(function (el) { var k = el.getAttribute('data-spa'); if (txt[k] != null) el.innerHTML = txt[k]; });
  $$('[data-spa-if="promo"]').forEach(function (el) { if (!promo) el.remove(); });
  $$('[data-spa-if="sinpromo"]').forEach(function (el) { if (promo) el.remove(); });

  /* WhatsApp del spa: <a data-spa-wa="mensaje"> o data-spa-wa="valoracion" */
  $$('[data-spa-wa]').forEach(function (el) {
    var m = el.getAttribute('data-spa-wa');
    el.href = wa(m === 'valoracion' ? valMsg : m);
    el.target = '_blank'; el.rel = 'noopener';
    if (!el.hasAttribute('data-track')) {
      el.setAttribute('data-track', 'Contact');
      el.setAttribute('data-track-params', JSON.stringify({ content_name: 'WhatsApp spa' }));
    }
  });
  $$('[data-spa-href]').forEach(function (el) { el.href = C[el.getAttribute('data-spa-href')]; el.target = '_blank'; el.rel = 'noopener'; });

  /* Paquetes postoperatorios */
  var pq = $('#spa-paquetes');
  if (pq) pq.innerHTML = (C.paquetes || []).map(function (p) {
    return '<article class="card plan reveal' + (p.destacado ? ' featured' : '') + '">' +
      (p.destacado ? '<span class="tag">Más elegido</span>' : '<span class="nivel">' + esc(p.nivel) + '</span>') +
      '<h3>' + esc(p.nombre) + '</h3>' +
      '<div class="price-tag">' + money(p.precio) + '</div>' +
      '<ul class="check grow">' + p.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>' +
      '<a class="btn btn-block ' + (p.destacado ? 'btn-gold' : '') + '" href="' + wa('Hola, vengo de la web. Me operé y me interesa el paquete ' + p.nombre + ' (' + money(p.precio) + '). ¿Me dan más información?') + '" target="_blank" rel="noopener"' + track('Paquete ' + p.nombre) + '>Quiero este paquete</a>' +
      '<a class="btn btn-block btn-line" data-href="spa.landing" data-utm data-track="Contact" data-track-params=\'' + esc(JSON.stringify({ content_name: 'Spa - landing de citas' })) + '\'>Agendar valoración</a>' +
      '</article>';
  }).join('');

  /* Servicios con pestañas */
  var lista = $('#spa-servicios');
  function pintar(cat) {
    if (!lista) return;
    lista.innerHTML = (C.servicios || []).filter(function (s) { return cat === 'todos' || s.cat === cat; }).map(function (s) {
      var desc = s.cat !== 'masaje' && C.descuentoPrimeraVisita
        ? '<span class="desc">Primera visita: ' + money(s.precio * (1 - C.descuentoPrimeraVisita / 100)) + ' con ' + C.descuentoPrimeraVisita + '% de descuento</span>' : '';
      return '<article class="card serv">' +
        '<figure class="media"><img src="/assets/img/spa/' + esc(s.img) + '.jpg" alt="' + esc(s.nombre) + '" width="880" height="660" loading="lazy"></figure>' +
        '<div class="top"><h3>' + esc(s.nombre) + '</h3><span class="precio">' + money(s.precio) + '</span></div>' +
        '<p class="grow">' + esc(s.txt) + '</p>' + desc +
        '<div class="acciones">' +
          '<a class="btn" href="' + wa('Hola, vengo de la web y quiero agendar: ' + s.nombre + '. ¿Cómo hago el pago?') + '" target="_blank" rel="noopener"' + track('Servicio ' + s.nombre) + '>Agendar</a>' +
          '<a class="btn btn-line" href="' + wa('Hola, vengo de la web y me interesa: ' + s.nombre + ' (' + money(s.precio) + ')') + '" target="_blank" rel="noopener"' + track('Consulta ' + s.nombre) + '>Consultar</a>' +
        '</div></article>';
    }).join('');
  }
  pintar('todos');
  $$('.spa-tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.spa-tabs button').forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
      b.classList.add('on'); b.setAttribute('aria-pressed', 'true');
      pintar(b.getAttribute('data-cat'));
    });
  });

  /* Horario */
  var hor = $('#spa-horario');
  if (hor) hor.innerHTML = (C.horario || []).map(function (h) { return '<div><b>' + esc(h[0]) + '</b><span>' + esc(h[1]) + '</span></div>'; }).join('') +
    '<div><b>WhatsApp</b><span>' + esc(C.whatsappVisible) + '</span></div>';
})();
