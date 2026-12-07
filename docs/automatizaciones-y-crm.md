# Sistema operativo de seguimiento: automatizaciones y CRM
**Jenny Briggs, cosmiatra, @ctra_jennybriggs**

Negocios que cubre: (1) ebook "Guía para un buen postoperatorio" para cosmiatras (Hotmart), (2) servicios para profesionales, (3) asesorías personalizadas (pacientes y profesionales), (4) curso grabado de postoperatorio (Hotmart), (5) capacitaciones gratuitas por Zoom, y el spa y los drenajes que se venden por WhatsApp.

> Páginas del sitio (ctrajennybriggs.com): `/` inicio, `/guia/` ebook, `/guia/gracias/` gracias de Hotmart, `/clase-gratis/`, `/curso/`, `/asesoria/` (`/asesoria/#profesional` abre la pestaña profesional), `/profesionales/`, `/privacidad/`. Los datos editables están en `assets/js/config.js`.
>
> Nota: todas las metas, precios, fechas y enlaces marcados como `[ ]` son placeholders. Cámbialos por los datos reales antes de usarlos.

---

## A) Estructura del CRM

### A.1 Columnas de la base de leads (Google Sheets / CRM)
| # | Columna | Tipo / valores |
|---|---|---|
| 1 | Fecha | dd/mm/aaaa (fecha en que entró el lead) |
| 2 | Nombre | texto |
| 3 | WhatsApp | +593 9XXXXXXXX (formato internacional) |
| 4 | Ciudad | texto (ciudad del spa / otra ciudad / otro país) |
| 5 | Ruta | Paciente / Profesional |
| 6 | Origen / anuncio | IG orgánico, palabra clave, Meta Ads (nombre del anuncio), referido, Hotmart, Zoom, WhatsApp directo |
| 7 | Producto de interés | Ebook / Curso / Clase gratis / Asesoría paciente / Asesoría profesional / Servicios profesionales / Spa / Drenajes |
| 8 | Etapa | según el pipeline de su ruta (sección B) |
| 9 | Temperatura | Frío / Tibio / Caliente |
| 10 | Compras | lista con fecha (ej. "Ebook 12/12; Drenaje x5 20/12") |
| 11 | Próximo paso | acción + fecha (ej. "Msg 3 secuencia ebook, 15/12") |
| 12 | Responsable | Jenny / asistente / agencia |

Columnas opcionales: Fecha de cirugía (pacientes), Tipo de cirugía, Notas, Valor total comprado.

**Criterio de temperatura**
- **Frío:** solo dejó sus datos o escribió una palabra clave y no respondió.
- **Tibio:** respondió, asistió a la clase o compró el ebook, pero todavía no pregunta precios ni agenda.
- **Caliente:** preguntó precio o fechas, inició el checkout, pidió el link de pago o tiene cirugía próxima.

### A.2 Etiquetas (WhatsApp Business / CRM / ManyChat)
- **Ruta:** `ruta-paciente`, `ruta-profesional`
- **Origen:** `kw-guia`, `kw-clase`, `kw-curso`, `kw-asesoria`, `kw-spa`, `meta-ads`, `organico`, `referido`
- **Interés:** `int-ebook`, `int-curso`, `int-clase`, `int-asesoria`, `int-servicios-pro`, `int-spa`, `int-drenaje`
- **Estado/compra:** `compro-ebook`, `compro-curso`, `compro-asesoria`, `cliente-spa`, `cliente-drenaje`
- **Clase:** `registrado-clase`, `asistio-clase`, `no-asistio-clase`
- **Secuencia:** `seq-ebook`, `seq-clase`, `seq-repeticion`, `seq-asesoria`, `seq-resena`
- **Temperatura:** `frio`, `tibio`, `caliente`
- **Control:** `no-contactar`, `reseña-dejada`, `refirio`, `cirugia-proxima`

---

## B) Etapas del pipeline por ruta

### Ruta paciente
1. Nuevo lead (palabra clave, anuncio o WhatsApp)
2. Contactado
3. Interesada en la valoración, el spa o la asesoría
4. Valoración agendada
5. Paquete de drenajes o spa vendido
6. En tratamiento
7. Tratamiento terminado → reseña + referido
8. Recompra o mantenimiento
- Salida: Perdido (motivo: precio / tiempo / ciudad / no responde)

### Ruta profesional
1. Nuevo lead
2. Registrado en la clase gratis (Zoom) o compró el ebook (producto de entrada, $15)
3. Asistió / No asistió
4. Oferta del curso enviada (carrito abierto)
5. Checkout iniciado
6. Compró el curso
7. Alumna activa → oferta de asesoría o servicios profesionales
8. Asesoría o servicio vendido
- Salida: Perdido / Nutrir (vuelve a la siguiente clase gratis)

### Ruta asesoría (pacientes y profesionales)
1. Solicitud (palabra clave ASESORIA o formulario)
2. Calificada (se confirma ruta y necesidad)
3. Link de agenda enviado
4. Agendó
5. Asesoría realizada
6. Pagada / Upsell (curso, paquete de spa)
- Salida: No agendó → secuencia C.4

---

## C) Secuencias de WhatsApp (listas para copiar)
Reemplaza `{nombre}` y los `[links]`. Envía un mensaje a la vez; si la persona responde, la secuencia se pausa y la conversación sigue a mano.

### C.1 Comprador del ebook (cosmiatra) → clase gratis y curso: 4 mensajes en 7 días
**Día 0 (después de la compra)**
> Hola {nombre} 💕 soy Jenny. ¡Gracias por llevarte la *Guía para un buen postoperatorio*! Tu acceso te llega por correo desde Hotmart. Cuéntame, ¿hace cuánto atiendes pacientes operadas?

**Día 2**
> {nombre}, ¿pudiste revisar la guía? 🌿 Te recomiendo empezar por las fichas: imprímelas y úsalas desde tu próxima paciente. Si te queda alguna duda, escríbeme por aquí.

**Día 4: clase gratis**
> Te invito a mi próxima capacitación gratuita en vivo por Zoom ✨ Vemos el postoperatorio en la práctica y resuelvo tus preguntas. Reserva tu cupo aquí 👉 [ctrajennybriggs.com/clase-gratis/]

**Día 7 (curso)**
> {nombre}, la guía es solo el comienzo 💼 En mi curso grabado te enseño el protocolo completo, paso a paso. Mira el temario aquí 👉 [ctrajennybriggs.com/curso/]. Si quieres, respóndeme "SÍ" y te paso los detalles.

### C.2 Asistió a la clase gratis → curso: 5 a 7 días, con cierre de carrito
**Día 0 (al terminar la clase)**
> ¡Gracias por estar en la clase, {nombre}! 💛 Como te prometí, aquí está el acceso al curso con el precio especial para asistentes: [link]. Está disponible hasta el [fecha/hora].

**Día 1**
> {nombre}, ¿qué fue lo que más te sirvió de la clase? 🤍 En el curso vemos ese tema a fondo, con protocolos y casos reales. Si tienes una pregunta antes de inscribirte, aquí estoy.

**Día 3 (testimonio / objeción)**
> Muchas alumnas me dicen "no sé si tengo tiempo" 😅 El curso es grabado: lo ves a tu ritmo y el acceso es [tiempo de acceso]. Mira lo que dice una alumna: [testimonio real]. 👉 [link]

**Día 5 (último día: aviso)**
> ⏰ {nombre}, mañana se cierra el precio especial de la clase. Después el curso vuelve a [precio normal]. Si lo quieres, este es el momento: [link]

**Día 6 (cierre de carrito, mañana)**
> Hoy es el último día 💫 El precio especial se cierra a las [hora]. Inscríbete aquí: [link]

**Día 6 (cierre de carrito, 2-3 horas antes)**
> Quedan pocas horas, {nombre} 🙏 Si te quedaste con alguna duda, respóndeme ahora y te ayudo antes del cierre. [link]

**Día 7 (después del cierre, opcional)**
> El precio especial ya cerró 💛 Gracias por tu interés. Te aviso cuando haya una nueva clase gratis o una nueva apertura.

### C.3 Se registró pero no asistió → repetición
**Día 0 (2 h después de la clase)**
> {nombre}, ¡te extrañamos en la clase! 🥲 No te preocupes: aquí tienes la repetición, disponible hasta el [fecha]: [link repetición]

**Día 1**
> ¿Pudiste ver la repetición? 🎥 En el minuto [X] explico [tema clave]. Al final está el bono para quienes se registraron: [link curso]

**Día 2 (la repetición está por expirar)**
> Hoy es el último día para ver la repetición, {nombre} ⏳ Después la quito. [link]. Si te gustó, el precio especial del curso sigue hasta el [fecha].

→ Si la ve y hace clic en el curso, pasa a la secuencia C.2 desde el día 3. Si no, etiqueta `nutrir` y se invita a la próxima clase.

### C.4 Pidió asesoría y no agendó
**Día 0 (24 h después)**
> Hola {nombre} 😊 Vi que te interesa una asesoría personalizada. Aquí puedes elegir tu horario: [ctrajennybriggs.com/asesoria/]. ¿Es para tu postoperatorio o para tu consultorio?

**Día 2**
> {nombre}, ¿qué te frena para agendar? 🤍 Si es el horario, dime qué día te queda mejor y lo vemos juntas.

**Día 5**
> Esta semana me quedan [X] espacios de asesoría ✨ Si quieres uno, respóndeme "AGENDAR" y te lo reservo.

**Día 10 (despedida)**
> No quiero llenarte de mensajes 🙏 Te dejo el link por si más adelante lo necesitas: [ctrajennybriggs.com/asesoria/]. Un abrazo, Jenny.

### C.5 Paciente del spa / drenajes → reseña + referido
**Día 1 después de terminar el tratamiento (o de la sesión)**
> {nombre}, ¡gracias por confiar en mí para tu recuperación! 💕 ¿Cómo te sientes hoy?

**Día 2 (reseña)**
> Me ayudarías muchísimo si me dejas tu opinión aquí 🙏 [link reseña Google] Te toma un minuto y ayuda a otras chicas a encontrar un buen cuidado postoperatorio.

**Día 4 (referido)**
> Si tienes una amiga que se va a operar, regálale esto 🎁 Si viene de tu parte, recibe [beneficio] y tú también [beneficio]. Solo dile que me escriba diciendo "vengo de {nombre}".

**Día 30 (mantenimiento)**
> Hola {nombre} 🌿 ¿Cómo sigues? Para mantener los resultados te recomiendo [sesión de mantenimiento / tratamiento facial]. ¿Te agendo?

---

## D) Automatizaciones de Instagram por palabra clave (ManyChat o similar)
Disparadores: comentario en un post o reel con la palabra + DM con la palabra + respuesta a historias. Las palabras no deben distinguir mayúsculas y conviene incluir variantes (GUÍA/GUIA).

| Palabra clave | Respuesta pública al comentario | DM automático | Link | Etiquetas |
|---|---|---|---|---|
| GUIA | "¡Te lo envié por DM! 💌" | "¡Hola! 💕 Aquí está la *Guía para un buen postoperatorio*, el método para atender a tus pacientes operadas con criterio 👉 [link]" | /guia/ | `kw-guia`, `ruta-profesional`, `int-ebook` |
| CLASE | "¡Revisa tu DM! ✨" | "¡Qué bueno que te sumas! 🙌 Regístrate a la clase gratis por Zoom aquí 👉 [link]. Te llega el recordatorio por WhatsApp." | /clase-gratis/ | `kw-clase`, `ruta-profesional`, `int-clase` |
| CURSO | "¡Te escribí por DM! 💼" | "Aquí tienes todo sobre el curso de postoperatorio: temario, bonos y acceso 👉 [link]" | /curso/ | `kw-curso`, `int-curso` |
| ASESORIA | "¡Te envié la info por DM! 🤍" | "¿Tu asesoría es para tu recuperación o para tu consultorio? 👇 [botón Paciente] [botón Profesional]" → luego "Agenda aquí 👉 [link]" | /asesoria/ | `kw-asesoria`, `int-asesoria`, + ruta según botón |
| SPA | "¡Revisa tu DM! 🌿" | "¡Hola! Para agendar tu drenaje o tratamiento en el spa, escríbeme por WhatsApp aquí 👉 [wa.me/593964026582?text=Hola%20Jenny,%20vengo%20de%20Instagram%20(SPA)]" | spa (WhatsApp) | `kw-spa`, `ruta-paciente`, `int-spa` |

Reglas:
- Pide el WhatsApp dentro del DM ("¿Me dejas tu WhatsApp para enviarte recordatorios?") y súbelo al CRM con la fecha y el origen.
- Si a las 24 h no hubo clic, manda un recordatorio con el mismo link.
- Cada link lleva UTM: `?utm_source=instagram&utm_medium=dm&utm_campaign=kw-{palabra}`.

---

## E) Meta Pixel: eventos por página y audiencias

### E.1 Eventos
| Página | PageView | ViewContent | Lead | InitiateCheckout | Purchase | Schedule |
|---|---|---|---|---|---|---|
| /guia/ | Al cargar | Al cargar (value 15 USD) | — | Clic en "Comprar" (hacia Hotmart) | Hotmart (integración de pixel / página de gracias) | — |
| /clase-gratis/ | Al cargar | Reproducción del video | Envío del formulario de registro | — | — | — |
| /curso/ | Al cargar | 50% de scroll / video | — | Clic en "Inscribirme" | Hotmart (pixel en el checkout) | — |
| /asesoria/ | Al cargar | Ver la sección de precios | Formulario de calificación | Clic en el pago (si se cobra por adelantado) | Pago confirmado | Cita agendada (Calendly / página de gracias) |
| spa (botón de WhatsApp) | Al cargar | — | Clic en el botón de WhatsApp (`Contact` o `Lead`) | — | — | Cita confirmada (evento offline / CAPI) |

Notas: configura el pixel dentro de Hotmart para Purchase e InitiateCheckout. Envía `content_name` (ebook, curso, asesoria-paciente, asesoria-pro, spa) y `value`/`currency` (USD) en los eventos de compra. Si es posible, activa la API de conversiones para que el seguimiento sea más preciso.

### E.2 Audiencias personalizadas para retargeting entre escalones
| Audiencia | Definición | Se le muestra |
|---|---|---|
| A1 Interacción en IG (90 d) | Interactuó con @ctra_jennybriggs | Ebook (GUIA) / clase gratis |
| A2 Vio la página de la guía y no compró (14 d) | ViewContent en la guía, excluyendo Purchase del ebook | Testimonios del ebook |
| A3 Checkout del ebook abandonado (7 d) | InitiateCheckout sin Purchase | Recordatorio / urgencia |
| A4 Compradores del ebook (180 d) | Purchase content_name=ebook | Clase gratis y curso |
| A5 Registrados en la clase (30 d) | Lead en clase-gratis | Recordatorios / repetición / curso |
| A6 Vio el curso y no compró (14 d) | ViewContent en el curso, excluyendo Purchase del curso | Objeciones, testimonios, cierre de carrito |
| A7 Checkout del curso abandonado (7 d) | InitiateCheckout del curso sin Purchase | Último llamado |
| A8 Alumnas del curso | Purchase content_name=curso | Asesoría profesional / servicios para profesionales |
| A9 Leads de asesoría sin agenda (30 d) | Lead en asesoría sin Schedule | Prueba social + link de agenda |
| A10 Clientes del spa (lista del CRM) | Lista subida (WhatsApp/teléfono) | Mantenimiento, referidos; exclusión en captación |
| Lookalikes | 1-3% de A4, A8 y A10 (Ecuador; ciudad del spa para el spa) | Captación en frío |

Exclusiones: excluye siempre a quienes ya compraron el producto que se anuncia.

---

## F) KPIs por embudo (metas placeholder)
Llena las metas con datos propios después de 2-4 semanas de medición. Ninguna cifra de esta tabla es un dato real.

| Embudo | KPI | Fórmula | Meta |
|---|---|---|---|
| Palabras clave en IG | Activaciones por semana | conteo por palabra | `[ ]` |
| | Clic en el DM | clics / DM enviados | `[ ]%` |
| Ebook | Costo por compra | gasto / Purchase | `[$ ]` |
| | Conversión de la página | Purchase / PageView | `[ ]%` |
| | Ebook → curso | compras siguientes / compradores del ebook | `[ ]%` |
| Clase gratis | Costo por registro | gasto / Lead | `[$ ]` |
| | Asistencia | asistentes / registrados | `[ ]%` |
| | Vieron la repetición | vieron / no asistieron | `[ ]%` |
| Curso | Conversión de asistentes | compras / asistentes | `[ ]%` |
| | Ventas por apertura | conteo | `[ ]` |
| | Abandono del checkout | 1 − Purchase/InitiateCheckout | `[ ]%` |
| Asesorías | Lead → agenda | Schedule / Lead | `[ ]%` |
| | Asistencia a la cita | realizadas / agendadas | `[ ]%` |
| | Cierre | pagadas / realizadas | `[ ]%` |
| Spa y drenajes | Mensajes de WhatsApp → valoración | valoraciones / conversaciones | `[ ]%` |
| | Valoración → paquete | paquetes / valoraciones | `[ ]%` |
| | Reseñas obtenidas | reseñas / tratamientos terminados | `[ ]%` |
| | Referidos | clientes referidos / mes | `[ ]` |
| Global | Tiempo de primera respuesta en WhatsApp | promedio | `[ ] min` |
| | ROAS por embudo | ingresos / gasto | `[ ]x` |
| | Valor por cliente | ingresos / clientes únicos | `[$ ]` |

**Rutina de revisión:** cada día, revisar la columna "Próximo paso" y contestar a los leads calientes. Cada semana, revisar los KPIs y mover etapas. Cada mes, actualizar las audiencias y las metas.
