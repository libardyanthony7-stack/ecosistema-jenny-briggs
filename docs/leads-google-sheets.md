# Leads → Google Sheets

Todos los formularios del sitio (`<form data-lead="...">`) envían el lead a un webhook de Google Apps Script, que lo guarda en una hoja de Google Sheets.

## Qué se guarda
- Pestaña **Leads**: una fila por lead con las 12 columnas del CRM (Fecha, Nombre, WhatsApp, Ciudad, Ruta, Origen / anuncio, Producto de interés, Etapa, Temperatura, Compras, Próximo paso, Responsable), más el formulario, el detalle de respuestas, las UTM, el primer origen, la página y un ID.
- Pestaña **Registro**: cada envío tal como llegó (JSON), por si hay que revisar algo.
- Los leads repetidos (mismo ID) no se duplican. Un campo oculto antispam descarta robots.

## Si el webhook falla
`main.js` guarda una copia de cada lead en el navegador del visitante (`localStorage.jb_leads`, últimos 50) y reintenta enviar los pendientes la próxima vez que esa persona abra cualquier página del sitio.

## Hoja y script actuales
- Hoja: **Leads Ecosistema Jenny Briggs** (Google Drive de la cuenta libardyanthony7).
- Script: **Webhook leads Jenny Briggs** (Extensiones → Apps Script desde la hoja).
- La URL de la Web App está en `assets/js/config.js` → `leads.webhook`.

## Desplegar desde cero (si alguna vez hay que repetirlo)
1. Crea una hoja de cálculo nueva en Google Sheets.
2. Menú **Extensiones → Apps Script**.
3. Borra el código de ejemplo y pega el contenido de `apps-script/Code.gs`. Guarda (Ctrl+S).
4. **Implementar → Nueva implementación** → tipo **Aplicación web**.
   - Ejecutar como: **Yo**.
   - Quién tiene acceso: **Cualquier usuario** (necesario para que el sitio pueda enviar leads; nadie puede leer la hoja con esta URL).
5. **Implementar** → **Autorizar acceso** → elige tu cuenta → si aparece "Google no verificó esta app": **Configuración avanzada → Ir a … → Permitir**.
6. Copia la **URL de la aplicación web** (termina en `/exec`) y pégala en `config.js` → `leads.webhook`.
7. Prueba: abre esa URL en el navegador; debe responder `{"ok":true,...}`. Luego envía el formulario de `/base/` y revisa la pestaña Leads.

## Cambiar el código del script
Después de editar `Code.gs` en Apps Script: **Implementar → Gestionar implementaciones → lápiz → Versión: Nueva versión → Implementar**. Así la URL no cambia.

## Formularios conocidos (`data-lead`)
| data-lead | Producto de interés | Etapa inicial |
|---|---|---|
| recursos-home | Recursos gratis | Nuevo lead |
| clase | Clase gratis | Registrado en la clase gratis |
| asesoria-paciente | Asesoría paciente | Solicitud |
| asesoria-profesional | Asesoría profesional | Solicitud |
| guia / curso / pro | Ebook / Curso / Servicios profesionales | Nuevo lead |
| prueba | Prueba del sistema | Prueba |

Para agregar uno nuevo, añádelo en `FORMULARIOS` dentro de `Code.gs` (si no está, igual se guarda con el nombre del formulario).
