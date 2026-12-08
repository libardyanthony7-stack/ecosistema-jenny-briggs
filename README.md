# Ecosistema de ventas · Jenny Briggs

Sitio estático (HTML + CSS + JS, sin build) para ctrajennybriggs.com.

## Dónde se edita cada cosa
- **Datos** (WhatsApp, links de Hotmart, agenda, Zoom, grupo, fechas, precios, Pixel, webhook): `assets/js/config.js`. Es el único archivo que hay que tocar para cambiar datos.
- **Estilos compartidos**: `assets/css/styles.css`
- **Lógica compartida** (Pixel, UTM, formularios, cuenta regresiva, .ics): `assets/js/main.js`
- **Automatizaciones y CRM**: `docs/automatizaciones-y-crm.md`
- **Webhook de Google Sheets**: `apps-script/Code.gs` (etapa 4)

## Rutas
| URL | Página |
|---|---|
| `/` | Home: Soy paciente / Soy profesional |
| `/guia/` | Ebook Guía para un buen postoperatorio |
| `/guia/gracias/` | Gracias + oferta del curso (ruta profesional) |
| `/clase-gratis/` | Capacitación gratuita por Zoom |
| `/curso/` | Curso grabado de postoperatorio |
| `/asesoria/` | Asesorías personalizadas |
| `/profesionales/` | Servicios para profesionales |
| `/privacidad/` | Política de privacidad |
| `/spa/` | Spa: paquetes postoperatorios, servicios con precios, reserva y horario (datos en `config.spa`, copiados de citas.ctrajennybriggs.com; render en `assets/js/spa.js`) |

## Cómo usar los atributos (sin tocar JS)
- `data-cfg="guia.precio" data-format="price"`: escribe un dato de config.
- `data-href="guia.checkout" data-utm`: pone el link y le agrega las UTM del visitante.
- `data-wa="spa"`: botón de WhatsApp con el mensaje prellenado `whatsapp.mensajes.spa`.
- `data-track="InitiateCheckout" data-track-params='{"value":"cfg:guia.precio"}'`: evento del Pixel al hacer clic.
- `<body data-view-content='{...}' data-vc-when="engaged">`: ViewContent al cargar o al 50 % de scroll / 15 s.
- `<form data-lead="clase">`: captura con validación, respaldo local, webhook y evento Lead.
- `data-countdown="clase.fecha"` y `data-ics="clase"`: cuenta regresiva y archivo de calendario.
- `data-if="ruta"` / `data-unless="ruta"`: muestra un bloque solo si el dato existe / falta.

Un dato vacío en config se ve en la página como **[Pendiente]** en amarillo, para no publicarlo por error.
Para probar, agrega `?debug=1` a cualquier URL: aparece un panel con los eventos del Pixel, las UTM y los pendientes.

## Reglas de contenido
- Sin ciudad ("Guayaquil") ni fotos de Jenny en las secciones de autora.
- Nada inventado: cifras, testimonios, bonos y credenciales van como `[placeholder]` hasta confirmarse.
- Ningún texto va encima de fotos o del producto.

## SEO y archivos del sitio (etapa 9)
- `robots.txt` bloquea `/guia/gracias/`; `sitemap.xml` lista las páginas públicas (actualiza `lastmod` al cambiar textos).
- Imagen para compartir: `assets/img/og-jennybriggs.jpg` (1200×630). La guía usa su portada.
- Icono: `favicon.svg`.
- `data-mailto="marca.email"` crea un enlace de correo (se oculta si falta el dato).

## Hosting (desde el 7 dic 2026)
- La web se sirve con **GitHub Pages** desde la rama `main` (archivo `CNAME` = ctrajennybriggs.com). Cada push publica en ~1 minuto.
- El DNS sigue en Netlify DNS: A @ → 185.199.108.153 / .109 / .110 / .111 y CNAME www → libardyanthony7-stack.github.io.
- `netlify.toml` ya no se usa (GitHub Pages no lee cabeceras ni redirecciones); se deja por si se vuelve a Netlify.
- Las fotos y videos de /spa/ ya están en el repo (`assets/img/spa/`, `assets/video/spa/`). Ninguna página usa ya `spa.medios` (jennybriggs.netlify.app).
