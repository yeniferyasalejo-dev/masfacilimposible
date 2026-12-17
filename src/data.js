// Contenido. `validar` = dato pendiente de confirmar con Tpaga.
export const DEMOS = [
  { chip: 'Recuérdame la luz', pide: 'Recuérdame pagar la luz un día antes',
    r: 'Listo. El recibo vence el jueves 18, te escribo el miércoles a las 8 de la mañana.', tag: 'Recordatorio guardado' },
  { chip: 'Resume el grupo', pide: 'Resúmeme el grupo de la familia',
    r: 'De 128 mensajes, tres importan: el almuerzo es el domingo a la 1, tú llevas el postre y falta confirmar a tu tío.', tag: '128 mensajes en 3 líneas' },
  { chip: '¿Esto es real?', pide: 'Me llegó un link para pagar un comparendo, ¿es real?',
    r: 'No lo abras. La dirección no es de una entidad oficial y te mete afán con un descuento. Es una señal clara de estafa.', tag: 'Posible estafa' },
  { chip: 'Escríbelo por mí', pide: 'Escríbele al arrendador que se está entrando el agua',
    r: '«Buenas tardes. Desde el lunes se entra agua por la ventana de la sala. ¿Qué día puede venir alguien a revisarla?»', tag: 'Mensaje listo para enviar' },
]
export const CASOS = [
  { id: 'estafa', nav: '¿Esto es real?', color: '#FF7A66', t: 'Que no te tumben',
    d: 'Reenvíale el mensaje raro antes de abrirlo. Te dice si huele a estafa, por qué, y qué hacer ahora.',
    lio: [
      { k: 'sms', h: 'Número desconocido', t: 'Tiene un comparendo pendiente. Pague HOY con 50 % de descuento: pago-comparendos.ya-info.co', x: 4, y: 8, r: -5 },
      { k: 'sms', h: 'Número desconocido', t: 'ÚLTIMO AVISO. Su vehículo será inmovilizado.', x: 34, y: 42, r: 4 },
      { k: 'burbuja', t: '¿Será verdad? Yo no me acuerdo de nada', x: 10, y: 70, r: -2 } ],
    res: { h: 'Tiene pinta de estafa', l: ['La dirección no es de una entidad oficial', 'Te mete afán: «hoy», «último aviso»', 'Te pide pagar desde un enlace'], pie: 'Qué hacer: entra tú mismo a la página oficial y consulta con tu cédula.' } },
  { id: 'fechas', nav: 'Que no se me pase', color: '#FFB938', t: 'Las fechas, en orden',
    d: 'Tómale foto al recibo o cuéntale en un audio. Él se acuerda del día, tú te desocupas la cabeza.',
    lio: [
      { k: 'papel', h: 'Energía', t: 'Pague antes del 18 DIC', x: 2, y: 6, r: -8 }, { k: 'papel', h: 'Administración', t: 'Fecha límite: 20', x: 44, y: 2, r: 6 },
      { k: 'papel', h: 'Internet', t: 'Suspensión: 22 DIC', x: 22, y: 40, r: -3 }, { k: 'nota', t: 'matrícula del niño!!', x: 58, y: 56, r: 9 } ],
    res: { h: 'Tus próximas fechas', l: ['Jue 18 · Energía', 'Sáb 20 · Administración', 'Lun 22 · Internet', 'Vie 26 · Matrícula del colegio'], pie: 'Te escribo un día antes de cada una.' } },
  { id: 'grupo', nav: 'Ponme al día', color: '#C6EC5B', t: 'El grupo, en tres líneas',
    d: '128 mensajes, 14 stickers y un audio larguísimo. Te cuenta solo lo que te toca a ti.',
    lio: [
      { k: 'burbuja', t: 'Buenos díaaas familia', x: 2, y: 2, r: -3 }, { k: 'burbuja', t: 'Entonces, ¿el domingo o el sábado?', x: 38, y: 16, r: 3 },
      { k: 'audio', t: '7:12', x: 4, y: 34, r: -4 }, { k: 'burbuja', t: 'Yo digo que domingo a la 1', x: 42, y: 50, r: 5 },
      { k: 'burbuja', t: '¿Y quién lleva el postre?', x: 8, y: 62, r: 2 }, { k: 'burbuja', t: 'jajajaja', x: 60, y: 76, r: -7 } ],
    res: { h: 'Lo que importa del grupo', l: ['El almuerzo es el domingo a la 1 p. m.', 'Tú llevas el postre', 'Falta que tu tío confirme'], pie: '¿Quieres que le pregunte a tu tío?' } },
  { id: 'reclamo', nav: 'Escríbelo por mí', color: '#5CCBF0', t: 'Del desahogo al reclamo',
    d: 'Suelta la rabia en una nota de voz. Te devuelve un texto claro, firme y sin groserías.',
    lio: [
      { k: 'audio', t: '2:48', x: 4, y: 6, r: -4 }, { k: 'burbuja', t: 'Llevo TRES días sin internet y nadie contesta', x: 24, y: 28, r: 3 },
      { k: 'burbuja', t: 'Y encima me cobraron completo', x: 4, y: 52, r: -3 }, { k: 'nota', t: 'radicado??? buscar', x: 56, y: 66, r: 8 } ],
    res: { h: 'Reclamo listo para enviar', l: ['Estoy sin servicio desde el 13 de diciembre.', 'Solicito la reparación y el descuento de los días sin servicio.', 'Agradezco el número de radicado.'], pie: 'Lo lees, cambias lo que quieras y lo envías tú.' } },
  { id: 'explica', nav: 'Explícamelo fácil', color: '#FFD9CF', t: 'La letra menuda, en cristiano',
    d: 'Cartas, contratos, tareas, resultados. Mándale la foto y te lo explica como te lo explicaría un amigo.',
    lio: [
      { k: 'papel', h: 'Cláusula décima cuarta', t: 'El arrendatario se obliga a notificar la no prórroga con antelación no inferior a…', x: 4, y: 4, r: -5 },
      { k: 'papel', h: 'Parágrafo segundo', t: 'So pena de entenderse renovado por igual término…', x: 36, y: 38, r: 5 }, { k: 'nota', t: '¿¿qué??', x: 12, y: 72, r: -9 } ],
    res: { h: 'En palabras normales', l: ['Si te quieres ir, tienes que avisar por escrito.', 'El plazo para avisar está en la cláusula 14.', 'Si no avisas, el contrato se renueva solo.'], pie: 'Es una explicación, no una asesoría legal.' } },
  { id: 'plan', nav: 'Ármame el plan', color: '#B9C6FF', t: 'El paseo, ya armado',
    d: 'Dile cuántos van, cuánto hay y qué les gusta. Vuelve con un plan que sí se puede hacer.',
    lio: [
      { k: 'nota', t: '¿Villa de Leyva?', x: 4, y: 6, r: -8 }, { k: 'nota', t: 'con la abuela, nada de caminar', x: 48, y: 4, r: 6 },
      { k: 'burbuja', t: 'Que no salga muy caro porfa', x: 14, y: 38, r: -2 }, { k: 'nota', t: 'salir temprano x el trancón', x: 52, y: 52, r: 7 }, { k: 'burbuja', t: '¿Y si llueve?', x: 6, y: 70, r: 3 } ],
    res: { h: 'Un día, cuatro personas', l: ['6:30 · Salida, antes del trancón', '10:00 · Desayuno y plaza, todo plano', '1:00 · Almuerzo corto de camino', 'Si llueve · Plan bajo techo'], pie: 'Te lo paso para mandarlo al grupo.' } },
]
export const DIA = [
  { h: '6:40', ap: 'a. m.', t: 'Hoy llueve a las cinco', d: 'Llévate la sombrilla, que sales de la oficina justo a esa hora.', i: 'lluvia' },
  { h: '8:15', ap: 'a. m.', t: 'Movieron la cita de tu mamá', d: 'Ahora es el jueves a las 10. ¿La cambio en tu calendario?', i: 'cita' },
  { h: '12:30', ap: 'p. m.', t: 'Mañana vence la luz', d: 'Te lo digo hoy, con tiempo, para que no te toque correr.', i: 'luz' },
  { h: '4:05', ap: 'p. m.', t: 'Se te cruzan dos reuniones', d: 'La del colegio y la del trabajo, ambas a las 5. Te propongo un mensaje.', i: 'cruce' },
  { h: '7:20', ap: 'p. m.', t: 'El sábado cumple Caro', d: '¿Les escribo a todos para ponerse de acuerdo con el regalo?', i: 'regalo' },
  { h: '9:45', ap: 'p. m.', t: 'Mañana: tres cosas', d: 'Ninguna urgente. Ya quedó todo anotado. Descansa.', i: 'luna' },
]
export const PERMISOS = [
  { id: 'wa', n: 'Mensajes', d: 'Leer y resumir los chats que tú elijas', ve: ['El almuerzo es el domingo a la 1', 'Tú llevas el postre'] },
  { id: 'cal', n: 'Calendario', d: 'Ver tus citas y avisarte si se cruzan', ve: ['Jueves 10:00, cita de tu mamá', 'Viernes 5:00, reunión del colegio'] },
  { id: 'mail', n: 'Correo', d: 'Encontrar fechas y avisos importantes', ve: ['El recibo de la luz vence el 18'] },
]
export const IDEAS = {
  'Casa y familia': ['Arma el mercado de la semana para cuatro', 'Reparte los oficios de la casa sin pelea', 'Dame tres comidas con lo que hay en la nevera', 'Recuérdame las vacunas del perro', 'Escribe la excusa para el colegio'],
  'Plata y cuentas': ['Organiza mis gastos del mes', 'Avísame antes de cada vencimiento', 'Divide la cuenta del paseo entre seis', '¿Qué suscripciones puedo cancelar?', 'Ayúdame a pedir un descuento'],
  'Trabajo': ['Responde este correo sin sonar bravo', 'Prepárame para una entrevista', 'Pasa este audio a una lista de tareas', 'Mejora mi hoja de vida', 'Resume esta reunión en cinco puntos'],
  'Estudio': ['Explícame fracciones como si tuviera diez años', 'Hazme un quiz para el parcial', 'Arma un horario de estudio que sí cumpla', 'Corrige este ensayo y dime por qué', 'Dame ejemplos de la vida real'],
  'Vueltas y trámites': ['¿Qué papeles necesito para el pasaporte?', 'Escribe un derecho de petición', 'Explícame esta carta que me llegó', 'Hazme la lista de vueltas del sábado', 'Arma un reclamo con estos datos'],
  'Planes y viajes': ['Un plan de domingo sin gastar mucho', 'Haz la maleta para tres días de frío', 'Arma un paseo con la abuela', 'Ideas para un cumpleaños en la casa', 'Compara estas dos rutas'],
}
export const FAQ = [
  { q: '¿Qué es Más fácil, imposible?', a: 'Es un asistente personal de Tpaga para los enredos de todos los días. Le cuentas lo que necesitas, escrito o en una nota de voz, y te lo devuelve resuelto: un recordatorio, un resumen, un mensaje bien escrito o una explicación clara.' },
  { q: '¿Dónde lo puedo usar?', a: 'En tres partes: por WhatsApp, en la web y en la app. Escoges la que te quede más cómoda.' },
  { q: '¿Necesito saber de tecnología?', a: 'No. Si sabes mandar un mensaje, ya sabes usarlo. Le hablas como le hablarías a alguien de confianza, sin comandos ni palabras raras.' },
  { q: '¿Me puede decir si un mensaje es una estafa?', a: 'Te ayuda a revisarlo: mira el enlace, el tono y lo que te piden, y te explica qué señales encontró. La última palabra la tienes tú, y ante la duda lo mejor es consultar directamente con la entidad.' },
  { q: '¿Cuánto cuesta?', a: 'Precio por confirmar con Tpaga.', validar: 1 },
  { q: '¿Qué pasa con mis conversaciones?', a: 'Política de datos por confirmar con Tpaga: qué se guarda, por cuánto tiempo y cómo se borra.', validar: 1 },
  { q: '¿Desde cuándo está disponible?', a: 'Fecha de lanzamiento por confirmar con Tpaga.', validar: 1 },
]
// Enlaces pendientes: cambiar aquí y se actualiza toda la página.
export const ENLACES = { whatsapp: '#empezar', web: '#empezar', app: '#empezar' }
