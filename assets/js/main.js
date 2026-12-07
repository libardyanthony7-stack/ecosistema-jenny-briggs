/* =====================================================================
   Jenny Briggs · Lógica compartida del ecosistema
   Requiere assets/js/config.js cargado antes.

   Qué hace (todo se activa con atributos en el HTML, sin tocar JS):
   - Meta Pixel desde config (PageView, ViewContent, clics con data-track)
   - UTM: guarda el origen del visitante y lo pasa a Hotmart y al webhook
   - data-cfg / data-href / data-wa / data-mailto / data-if: rellena datos desde config
   - Formularios data-lead: validación, respaldo local, webhook y evento Lead
   - Cuenta regresiva, archivo .ics, video VSL, barra fija y animaciones
   - Modo prueba: agrega ?debug=1 a la URL para ver eventos y pendientes
   ===================================================================== */
(function () {
  'use strict';

  var C = window.JB_CONFIG || {};
  var JB = window.JB = window.JB || {};
  var DEBUG = /[?&]debug=1/.test(location.search) || safeGet('jb_debug') === '1';
  var STD_EVENTS = ['PageView', 'ViewContent', 'Lead', 'Contact', 'InitiateCheckout', 'Purchase',
    'Schedule', 'CompleteRegistration', 'AddToCart', 'Subscribe', 'SubmitApplication', 'Search'];
  var UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid', 'src', 'sck'];
  var pendientes = [];

  /* ---------- utilidades ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function parseJSON(s, d) { try { return s ? JSON.parse(s) : d; } catch (e) { return d; } }
  function log() { if (DEBUG && window.console) console.log.apply(console, ['[JB]'].concat([].slice.call(arguments))); }

  /** Lee un valor de config: JB.get('guia.precio') */
  function get(path) {
    return String(path).split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, C);
  }
  function isPending(v) { return v === undefined || v === null || v === '' || (typeof v === 'string' && /^\[.*\]$/.test(v.trim())); }

  function pendingEl(label) {
    var s = document.createElement('span');
    s.className = 'pending';
    s.textContent = '[' + (label || 'Pendiente') + ']';
    return s;
  }
  function notePending(path, where) { pendientes.push({ dato: path, donde: where || '' }); }

  /* ---------- formatos ---------- */
  var TZ = 'America/Guayaquil';
  function fmtPrice(n) {
    var num = Number(n);
    if (isNaN(num)) return String(n);
    return '$' + (num % 1 === 0 ? num.toString() : num.toFixed(2));
  }
  function fmtDate(iso, style) {
    var d = /^\d{4}-\d{2}-\d{2}$/.test(iso) ? new Date(iso + "T12:00:00") : new Date(iso);
    if (isNaN(d)) return String(iso);
    var opts = { timeZone: TZ };
    if (style === 'date' || style === 'datetime') { opts.weekday = 'long'; opts.day = 'numeric'; opts.month = 'long'; }
    if (style === 'short') { opts.day = 'numeric'; opts.month = 'long'; }
    if (style === 'time' || style === 'datetime') { opts.hour = 'numeric'; opts.minute = '2-digit'; }
    var out = d.toLocaleString('es-EC', opts);
    if (style === 'time' || style === 'datetime') out += ' (hora de Ecuador)';
    return out;
  }
  function format(v, f) {
    switch (f) {
      case 'price': return fmtPrice(v);
      case 'date': case 'datetime': case 'time': case 'short': return fmtDate(v, f);
      case 'handle': return '@' + String(v).replace(/^@/, '');
      default: return String(v);
    }
  }
  JB.get = get; JB.fmtPrice = fmtPrice; JB.fmtDate = fmtDate; JB.isPending = isPending;

  /* =====================================================================
     1. UTM y origen del visitante
     ===================================================================== */
  var ATTR_KEY = 'jb_origen';
  function readQuery() {
    var out = {}, p = new URLSearchParams(location.search);
    UTM_KEYS.forEach(function (k) { if (p.get(k)) out[k] = p.get(k); });
    return out;
  }
  (function captureUtm() {
    var now = readQuery();
    var saved = parseJSON(safeGet(ATTR_KEY), {});
    if (Object.keys(now).length) {
      now.ts = new Date().toISOString();
      now.pagina = location.pathname;
      if (!saved.primero) saved.primero = now;
      saved.ultimo = now;
      safeSet(ATTR_KEY, JSON.stringify(saved));
    }
  })();
  /** Origen actual: lo de la URL manda; si no hay, el último guardado (máx. 30 días). */
  function utm() {
    var now = readQuery();
    if (Object.keys(now).length) return now;
    var saved = parseJSON(safeGet(ATTR_KEY), {});
    var last = saved.ultimo || {};
    if (last.ts && Date.now() - new Date(last.ts).getTime() > 30 * 864e5) return {};
    var out = {};
    UTM_KEYS.forEach(function (k) { if (last[k]) out[k] = last[k]; });
    return out;
  }
  function firstTouch() { return (parseJSON(safeGet(ATTR_KEY), {}).primero) || {}; }
  /** Agrega las UTM a un link externo (Hotmart, agenda), sin pisar las que ya tenga. */
  function withUtm(url) {
    if (isPending(url)) return url;
    try {
      var u = new URL(url, location.href);
      var p = utm();
      Object.keys(p).forEach(function (k) { if (!u.searchParams.has(k)) u.searchParams.set(k, p[k]); });
      return u.toString();
    } catch (e) { return url; }
  }
  JB.utm = utm; JB.withUtm = withUtm; JB.firstTouch = firstTouch;

  /* =====================================================================
     2. Meta Pixel
     ===================================================================== */
  var pixelId = get('pixel.id');
  if (!isPending(pixelId) && !window.fbq) {
    /* Código base oficial de Meta */
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', String(pixelId));
  }
  var debugLog = [];
  /** JB.track('Lead', {content_name:'Clase gratis'}) */
  function track(name, params) {
    params = params || {};
    if (params.value != null && !params.currency) params.currency = get('pixel.moneda') || 'USD';
    var std = STD_EVENTS.indexOf(name) > -1;
    if (window.fbq) window.fbq(std ? 'track' : 'trackCustom', name, params);
    debugLog.push({ evento: name, datos: params, hora: new Date().toLocaleTimeString() });
    log('evento', name, params);
    renderDebug();
  }
  JB.track = track;
  track('PageView');

  /* ViewContent: <body data-view-content='{"content_name":"...","value":15}' data-vc-when="load|engaged"> */
  (function viewContent() {
    var b = document.body;
    var raw = b && b.getAttribute('data-view-content');
    if (!raw) return;
    var params = parseJSON(raw, {});
    resolveParams(params);
    var when = b.getAttribute('data-vc-when') || 'load';
    if (when === 'load') { track('ViewContent', params); return; }
    var done = false;
    function fire() { if (done) return; done = true; track('ViewContent', params); window.removeEventListener('scroll', onScroll); }
    function onScroll() {
      var h = document.documentElement;
      if ((h.scrollTop + window.innerHeight) / h.scrollHeight >= 0.5) fire();
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    setTimeout(fire, 15000);
  })();

  /* Params con "cfg:ruta" se leen desde config: {"value":"cfg:guia.precio"} */
  function resolveParams(p) {
    Object.keys(p).forEach(function (k) {
      if (typeof p[k] === 'string' && p[k].indexOf('cfg:') === 0) {
        var v = get(p[k].slice(4));
        if (isPending(v)) delete p[k]; else p[k] = v;
      }
    });
    return p;
  }

  /* Clics con data-track="InitiateCheckout" data-track-params='{"content_name":"..."}' */
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-track]');
    if (!el) return;
    track(el.getAttribute('data-track'), resolveParams(parseJSON(el.getAttribute('data-track-params'), {})));
  });

  /* =====================================================================
     3. Datos desde config en el HTML
     ===================================================================== */
  function bindConfig(root) {
    /* Texto: <span data-cfg="guia.precio" data-format="price" data-pending="Precio"></span> */
    $$('[data-cfg]', root).forEach(function (el) {
      var path = el.getAttribute('data-cfg'), v = get(path);
      el.textContent = '';
      if (isPending(v)) {
        el.appendChild(pendingEl(el.getAttribute('data-pending') || 'Pendiente: ' + path));
        notePending(path, el.getAttribute('data-pending') || '');
      } else {
        el.textContent = (el.getAttribute('data-prefix') || '') + format(v, el.getAttribute('data-format')) + (el.getAttribute('data-suffix') || '');
      }
    });

    /* Mostrar solo si hay dato: data-if="guia.precioAntes". Solo si falta: data-unless */
    $$('[data-if]', root).forEach(function (el) { if (isPending(get(el.getAttribute('data-if')))) el.classList.add('is-hidden'); });
    $$('[data-unless]', root).forEach(function (el) { if (!isPending(get(el.getAttribute('data-unless')))) el.classList.add('is-hidden'); });

    /* Links: <a data-href="guia.checkout" data-utm data-fallback-wa="guia"> */
    $$('[data-href]', root).forEach(function (el) {
      var path = el.getAttribute('data-href'), url = get(path);
      if (isPending(url)) {
        var fb = el.getAttribute('data-fallback-wa');
        if (fb != null) { el.setAttribute('data-wa', fb); el.removeAttribute('data-track'); el.removeAttribute('data-track-params'); return; }
        el.setAttribute('href', '#');
        el.setAttribute('aria-disabled', 'true');
        el.title = 'Falta el link en config.js: ' + path;
        notePending(path, 'link');
        return;
      }
      el.setAttribute('href', el.hasAttribute('data-utm') ? withUtm(url) : url);
      if (/^https?:/.test(url) && url.indexOf(location.host) < 0) { el.target = '_blank'; el.rel = 'noopener'; }
    });

    /* Medios externos: <img data-media="/images/x.jpg"> o <video data-media="/v.mp4" data-poster="/p.jpg">
       La base sale de spa.medios (o de data-media-base). Sin base, se quita y queda el placeholder. */
    $$('[data-media]', root).forEach(function (el) {
      var base = get(el.getAttribute('data-media-base') || 'spa.medios');
      if (isPending(base)) { el.parentNode && el.parentNode.removeChild(el); return; }
      base = String(base).replace(/\/$/, '');
      el.setAttribute('src', base + el.getAttribute('data-media'));
      if (el.hasAttribute('data-poster')) el.setAttribute('poster', base + el.getAttribute('data-poster'));
    });

    /* Correo: <a data-mailto="marca.email"> (se oculta si falta) */
    $$('[data-mailto]', root).forEach(function (el) {
      var mail = get(el.getAttribute('data-mailto'));
      if (isPending(mail)) { el.classList.add('is-hidden'); notePending(el.getAttribute('data-mailto'), 'correo'); return; }
      el.setAttribute('href', 'mailto:' + mail);
      if (!el.textContent.trim()) el.textContent = mail;
    });

    /* WhatsApp: <a data-wa="spa"> o data-wa="pro" data-wa-extra="Kit de protocolos" */
    $$('[data-wa]', root).forEach(function (el) {
      var key = el.getAttribute('data-wa') || 'general';
      el.setAttribute('href', waLink(key, el.getAttribute('data-wa-extra')));
      el.target = '_blank'; el.rel = 'noopener';
      if (!el.hasAttribute('data-track')) {
        el.setAttribute('data-track', 'Contact');
        el.setAttribute('data-track-params', JSON.stringify({ content_name: 'WhatsApp ' + key }));
      }
    });

    /* Video: <div class="vsl" data-embed="curso.vsl"> */
    $$('[data-embed]', root).forEach(function (el) {
      var url = get(el.getAttribute('data-embed'));
      if (isPending(url)) { notePending(el.getAttribute('data-embed'), 'video'); return; }
      el.innerHTML = '';
      var f = document.createElement('iframe');
      f.src = url; f.title = el.getAttribute('data-title') || 'Video';
      f.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
      f.allowFullscreen = true; f.loading = 'lazy';
      el.appendChild(f);
    });

    $$('[data-year]', root).forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  function waLink(key, extra) {
    var num = String(get('whatsapp.numero') || '').replace(/\D/g, '');
    var msg = get('whatsapp.mensajes.' + key);
    if (isPending(msg)) msg = key;
    if (extra) msg += extra;
    return 'https://wa.me/' + num + (msg ? '?text=' + encodeURIComponent(msg) : '');
  }
  JB.waLink = waLink;

  /* =====================================================================
     4. Captura de leads
     <form data-lead="clase" data-success="#ok" data-hide="#registro">
       campos con name="nombre", name="whatsapp" (data-cc="593"), etc.
     Envía al webhook de config.leads.webhook, guarda respaldo local,
     dispara Lead y el evento DOM "jb:lead" para lógica propia de la página.
     ===================================================================== */
  var LEADS_KEY = 'jb_leads';
  function normalizePhone(raw, cc) {
    var d = String(raw || '').replace(/\D/g, '');
    cc = String(cc || '593');
    if (d.indexOf(cc) === 0 && d.length > 10) return '+' + d;
    return '+' + cc + d.replace(/^0+/, '');
  }
  function storeLocal(lead) {
    if (get('leads.respaldoLocal') === false) return;
    var arr = parseJSON(safeGet(LEADS_KEY), []);
    arr.push(lead);
    if (arr.length > 50) arr = arr.slice(-50);
    safeSet(LEADS_KEY, JSON.stringify(arr));
  }
  function markSent(id) {
    var arr = parseJSON(safeGet(LEADS_KEY), []);
    arr.forEach(function (l) { if (l.id === id) l.enviado = true; });
    safeSet(LEADS_KEY, JSON.stringify(arr));
  }
  function postWebhook(lead) {
    var url = get('leads.webhook');
    if (isPending(url) || !window.fetch) return Promise.resolve(false);
    /* text/plain evita el bloqueo CORS de Apps Script */
    return fetch(url, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(lead), keepalive: true })
      .then(function () { markSent(lead.id); return true; })
      .catch(function () { return false; });
  }
  /** JB.sendLead({tipo:'clase', nombre:'...', whatsapp:'...'}) → Promise */
  function sendLead(data) {
    var u = utm(), f = firstTouch();
    var lead = Object.assign({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      fecha: new Date().toISOString(),
      pagina: location.pathname,
      url: location.href.split('#')[0],
      referencia: document.referrer || '',
      utm_source: u.utm_source || '', utm_medium: u.utm_medium || '', utm_campaign: u.utm_campaign || '',
      utm_content: u.utm_content || '', utm_term: u.utm_term || '', fbclid: u.fbclid || '',
      primer_origen: [f.utm_source, f.utm_campaign].filter(Boolean).join(' / '),
      enviado: false
    }, data);
    storeLocal(lead);
    return postWebhook(lead).then(function (ok) { log('lead', ok ? 'enviado' : 'solo respaldo local', lead); return lead; });
  }
  JB.sendLead = sendLead;

  /* Reintenta leads que no llegaron al webhook (por ejemplo, sin internet) */
  function retryPending() {
    if (isPending(get('leads.webhook'))) return;
    parseJSON(safeGet(LEADS_KEY), []).filter(function (l) { return !l.enviado; }).forEach(postWebhook);
  }

  function bindForms(root) {
    $$('form[data-lead]', root).forEach(function (form) {
      form.setAttribute('novalidate', '');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var err = $('.form-err', form);
        var data = { tipo: form.getAttribute('data-lead') };
        var problem = '';
        $$('input,select,textarea', form).forEach(function (el) {
          if (!el.name || el.type === 'submit') return;
          var v = el.type === 'checkbox' ? (el.checked ? 'sí' : 'no') : String(el.value || '').trim();
          if (el.required && (el.type === 'checkbox' ? !el.checked : !v) && !problem) problem = el.getAttribute('data-msg') || 'Completa todos los campos.';
          if (el.type === 'tel' && v) {
            var digits = v.replace(/\D/g, '').replace(/^0+/, '');
            if (digits.length < 8 && !problem) problem = 'Revisa tu número de WhatsApp.';
            v = normalizePhone(v, el.getAttribute('data-cc'));
          }
          if (el.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) && !problem) problem = 'Revisa tu correo.';
          data[el.name] = v;
        });
        if (problem) { if (err) err.textContent = problem; return; }
        /* Trampa antispam: un campo oculto name="_hp" que solo llenan los robots */
        if (data._hp) { form.classList.add('is-hidden'); return; }
        delete data._hp;
        if (err) err.textContent = '';
        var btn = $('[type=submit]', form);
        if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); }

        var evParams = resolveParams(parseJSON(form.getAttribute('data-track-params'), { content_name: data.tipo }));
        track(form.getAttribute('data-event') || 'Lead', evParams);

        sendLead(data).then(function (lead) {
          if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); }
          form.dispatchEvent(new CustomEvent('jb:lead', { bubbles: true, detail: lead }));
          var first = String(data.nombre || '').split(' ')[0];
          $$('[data-lead-name]').forEach(function (n) { n.textContent = first; });
          var hide = form.getAttribute('data-hide'), ok = form.getAttribute('data-success'), go = form.getAttribute('data-redirect');
          if (go) { location.href = go; return; }
          if (hide) $$(hide).forEach(function (h) { h.classList.add('is-hidden'); });
          else form.classList.add('is-hidden');
          if (ok) { var s = $(ok); if (s) { s.classList.remove('is-hidden'); s.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }
        });
      });
    });
  }

  /* =====================================================================
     5. Cuenta regresiva
     <div data-countdown="clase.fecha">
       <div class="cd"><div><b data-cd="d">00</b><small>días</small></div>…</div>
       <p class="cd-ended">Texto cuando termina</p>
     </div>
     ===================================================================== */
  function bindCountdowns(root) {
    $$('[data-countdown]', root).forEach(function (box) {
      var path = box.getAttribute('data-countdown'), iso = get(path);
      if (isPending(iso) || isNaN(new Date(iso))) { box.classList.add('is-hidden'); notePending(path, 'cuenta regresiva'); return; }
      var end = new Date(iso).getTime();
      function tick() {
        var t = Math.max(0, end - Date.now());
        var v = { d: Math.floor(t / 864e5), h: Math.floor(t / 36e5) % 24, m: Math.floor(t / 6e4) % 60, s: Math.floor(t / 1e3) % 60 };
        $$('[data-cd]', box).forEach(function (el) { el.textContent = String(v[el.getAttribute('data-cd')]).padStart(2, '0'); });
        if (t === 0) { box.classList.add('ended'); clearInterval(timer); }
      }
      var timer = setInterval(tick, 1000); tick();
    });
  }

  /* =====================================================================
     6. Archivo de calendario (.ics)
     <button data-ics="clase">Agregar a mi calendario</button>
     Usa clase.titulo, clase.fecha, clase.duracionMin y clase.zoom
     ===================================================================== */
  function icsDate(d) { return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }
  function icsEscape(s) { return String(s || '').replace(/\\/g, '\\\\').replace(/[,;]/g, '\\$&').replace(/\n/g, '\\n'); }
  function downloadIcs(o) {
    var start = new Date(o.start), end = new Date(start.getTime() + (o.durationMin || 60) * 6e4);
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Jenny Briggs//Ecosistema//ES', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VEVENT', 'UID:' + (o.uid || start.getTime()) + '@ctrajennybriggs.com', 'DTSTAMP:' + icsDate(new Date()),
      'DTSTART:' + icsDate(start), 'DTEND:' + icsDate(end), 'SUMMARY:' + icsEscape(o.title),
      'DESCRIPTION:' + icsEscape(o.description), 'LOCATION:' + icsEscape(o.location || 'Zoom'),
      o.url ? 'URL:' + o.url : '',
      'BEGIN:VALARM', 'TRIGGER:-PT1H', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEscape(o.title + ' empieza en 1 hora'), 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'].filter(Boolean).join('\r\n');
    var blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = (o.filename || 'evento') + '.ics';
    document.body.appendChild(a); a.click(); a.remove();
  }
  JB.downloadIcs = downloadIcs;
  function bindIcs(root) {
    $$('[data-ics]', root).forEach(function (btn) {
      var key = btn.getAttribute('data-ics'), ev = get(key) || {};
      if (isPending(ev.fecha)) { btn.setAttribute('aria-disabled', 'true'); return; }
      btn.addEventListener('click', function () {
        var zoom = isPending(ev.zoom) ? 'El enlace llega por WhatsApp.' : 'Enlace de Zoom: ' + ev.zoom;
        downloadIcs({ start: ev.fecha, durationMin: ev.duracionMin, title: (ev.titulo || 'Clase gratuita') + ' · Jenny Briggs',
          description: zoom, location: 'Zoom', url: isPending(ev.zoom) ? '' : ev.zoom, uid: key + '-' + new Date(ev.fecha).getTime(),
          filename: key + '-jenny-briggs' });
      });
    });
  }

  /* =====================================================================
     7. Barra fija inferior, animaciones y debug
     ===================================================================== */
  function bindSticky() {
    var bar = $('.sticky-cta');
    if (!bar) return;
    document.body.classList.add('has-sticky');
    var after = bar.getAttribute('data-after');
    var hideAt = bar.getAttribute('data-hide-at'); /* ej. "#oferta": se oculta cuando la oferta está a la vista */
    var hideEl = hideAt && $(hideAt), hidden = false;
    if (hideEl && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { hidden = es[0].isIntersecting; update(); }, { threshold: 0.2 }).observe(hideEl);
    }
    function update() {
      var limit = after && $(after) ? $(after).getBoundingClientRect().bottom + window.scrollY : 480;
      bar.classList.toggle('show', window.scrollY > limit - 60 && !hidden);
    }
    window.addEventListener('scroll', update, { passive: true }); update();
  }

  function bindReveal() {
    var els = $$('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  var panel;
  function renderDebug() {
    if (!DEBUG || !document.body) return;
    if (!panel) {
      panel = document.createElement('aside');
      panel.setAttribute('aria-label', 'Modo prueba');
      panel.style.cssText = 'position:fixed;left:8px;top:8px;z-index:9999;max-width:320px;max-height:45vh;overflow:auto;background:rgba(43,35,33,.94);color:#fff;font:12px/1.4 monospace;padding:10px 12px;border-radius:10px';
      document.body.appendChild(panel);
    }
    var o = utm();
    panel.innerHTML = '<b>Modo prueba</b><br>Pixel: ' + (isPending(pixelId) ? 'sin ID' : pixelId + (window.fbq ? ' ✓' : '')) +
      '<br>Webhook: ' + (isPending(get('leads.webhook')) ? 'pendiente' : 'configurado') +
      '<br>UTM: ' + (Object.keys(o).length ? Object.keys(o).map(function (k) { return k + '=' + o[k]; }).join(', ') : 'ninguna') +
      '<br>Pendientes en esta página: ' + pendientes.length +
      '<hr style="border-color:#555">' + debugLog.slice(-8).map(function (e) { return e.hora + ' · ' + e.evento + ' ' + JSON.stringify(e.datos); }).join('<br>');
  }
  JB.pendientes = function () { if (window.console && console.table) console.table(pendientes); return pendientes.slice(); };

  /* ---------- arranque ---------- */
  function init() {
    bindConfig(document);
    bindForms(document);
    bindCountdowns(document);
    bindIcs(document);
    bindSticky();
    bindReveal();
    retryPending();
    renderDebug();
    if (DEBUG && pendientes.length) JB.pendientes();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
