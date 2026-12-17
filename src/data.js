// Contenido del agente financiero y de compras. `validar` = dato pendiente de confirmar con Tpaga.
// Basado en la app de prueba (16/12/2026). Las cifras son ejemplos; no se nombran tiendas, bancos ni aseguradoras.
export const DEMOS = [
  { chip: 'Haz el mercado', pide: 'Quiero leche en polvo, una gaseosa y huevos',
    r: 'Agregué 3 productos a tu carrito. Van $42.450 y la gaseosa está en promoción. Tú revisas y pagas en la tienda.', tag: 'Carrito listo' },
  { chip: 'Quiero invertir', pide: 'Quiero invertir 2 millones de pesos',
    r: 'Depende de cuánto riesgo quieras asumir. Te muestro CDT y fondos para comparar. No es una asesoría ni invertí nada.', tag: 'Opciones según el riesgo' },
  { chip: 'Seguro del carro', pide: 'Compara seguros todo riesgo para mi carro',
    r: 'Comparé lo que cubre cada aseguradora. Para averiguar el precio necesito tus datos. ¿Me autorizas?', tag: 'Coberturas comparadas' },
  { chip: 'SOAT de la moto', pide: '¿Cuánto vale el SOAT de mi moto?',
    r: 'Depende del cilindraje y del modelo. Dime esos dos datos y te ayudo a averiguarlo.', tag: 'SOAT' },
]
export const CASOS = [
  { id: 'mercado', nav: 'Haz el mercado', color: '#FF7A66', t: 'El mercado, en un mensaje',
    d: 'Escríbele lo que falta en la casa. Busca los productos, te muestra el precio y te deja el carrito armado.',
    lio: [
      { k: 'nota', t: 'leche, huevos, gaseosa…', x: 4, y: 8, r: -7 }, { k: 'burbuja', t: '¿Qué era lo que faltaba?', x: 38, y: 24, r: 4 },
      { k: 'papel', h: 'Promoción', t: 'Antes $4.200, ahora $3.360', x: 6, y: 44, r: -4 }, { k: 'burbuja', t: 'Otra vez se nos olvidó la leche', x: 34, y: 72, r: 3 } ],
    res: { h: 'Tu carrito: 3 productos', l: ['Leche en polvo, 1.000 g · $21.600', 'Gaseosa, 600 ml · $3.360 en promoción', 'Huevos, 30 unidades · $17.490', 'Total · $42.450'], pie: 'Precios de ejemplo. Eliges la entrega y pagas tú, en la tienda.' } },
  { id: 'invertir', nav: 'Quiero invertir', color: '#FFB938', t: 'Tu plata, con opciones claras',
    d: 'Dile cuánto quieres invertir. Te organiza las opciones por riesgo, con la fuente a la vista.',
    lio: [
      { k: 'burbuja', t: 'Tengo 2 millones quietos', x: 4, y: 6, r: -4 }, { k: 'nota', t: '¿CDT o fondo?', x: 56, y: 12, r: 8 },
      { k: 'burbuja', t: 'Un primo me dijo que cripto', x: 20, y: 42, r: 3 }, { k: 'nota', t: '¿y si la pierdo?', x: 52, y: 66, r: -6 } ],
    res: { h: 'Opciones según el riesgo', l: ['Riesgo bajo · CDT y renta fija', 'Riesgo medio · Fondos moderados', 'Riesgo mayor · Fondos de acciones'], pie: 'Es información para comparar, no una asesoría. La rentabilidad pasada no garantiza la futura.' } },
  { id: 'cdt', nav: '¿Qué CDT paga más?', color: '#C6EC5B', t: 'Las tasas, lado a lado',
    d: 'Pregúntale qué CDT paga más a un año. Te ahorras abrir diez páginas para comparar lo mismo.',
    lio: [
      { k: 'papel', h: 'Entidad 1', t: 'Tasa E. A. a 360 días', x: 2, y: 4, r: -6 }, { k: 'papel', h: 'Entidad 2', t: 'Tasa nominal, mes vencido', x: 44, y: 10, r: 5 },
      { k: 'papel', h: 'Entidad 3', t: 'Monto mínimo: consultar', x: 12, y: 42, r: 3 }, { k: 'nota', t: '¿cuál es mejor??', x: 52, y: 66, r: -8 } ],
    res: { h: 'CDT a un año', l: ['Ordenados por tasa', 'La misma medida para todos: E. A.', 'Con la fecha de cada tasa'], pie: 'Fuente: tasas reportadas a la Superintendencia Financiera.' } },
  { id: 'credito', nav: 'Comparar créditos', color: '#5CCBF0', t: 'Un crédito que sí entiendes',
    d: 'Dile cuánto necesitas y a cuántos meses. Te pone las opciones una al lado de la otra, antes de firmar.',
    lio: [
      { k: 'burbuja', t: 'Necesito 8 millones', x: 4, y: 6, r: -3 }, { k: 'papel', h: 'Crédito aprobado', t: 'Cuotas desde…*', x: 42, y: 20, r: 6 },
      { k: 'burbuja', t: '¿Pero cuánto termino pagando?', x: 6, y: 50, r: -3 }, { k: 'nota', t: '¿36 meses es mucho?', x: 52, y: 68, r: 7 } ],
    res: { h: '8 millones a 36 meses', l: ['Cuánto pagas cada mes', 'Qué tasa te cobran', 'Cuánto pagas al final'], pie: 'Las condiciones finales las define cada entidad.' } },
  { id: 'seguro', nav: 'Seguro del carro', color: '#FFD9CF', t: 'Qué cubre y qué no',
    d: 'Compara los seguros todo riesgo por lo que de verdad cubren. Si quieres el precio, te pide permiso primero.',
    lio: [
      { k: 'papel', h: 'Condiciones generales', t: 'El amparo de vehículo de reemplazo operará según la carátula…', x: 4, y: 4, r: -5 },
      { k: 'papel', h: 'Exclusiones', t: 'No se cubren gastos de transporte salvo…', x: 38, y: 38, r: 5 }, { k: 'nota', t: '¿¿qué??', x: 12, y: 72, r: -9 } ],
    res: { h: 'Coberturas comparadas', l: ['Qué incluye cada aseguradora', 'Qué le falta a cada una', 'Dónde cotizar en línea'], pie: 'Fuente: condiciones públicas de cada aseguradora.' } },
  { id: 'soat', nav: 'SOAT de la moto', color: '#B9C6FF', t: 'El SOAT, sin dar vueltas',
    d: 'Pregúntale cuánto vale el de tu moto antes de que se te venza. Sin filas y sin adivinar.',
    lio: [
      { k: 'nota', t: 'SOAT!! este mes', x: 4, y: 6, r: -8 }, { k: 'burbuja', t: '¿Cuánto está valiendo?', x: 42, y: 14, r: 4 },
      { k: 'burbuja', t: 'Depende de la moto', x: 10, y: 42, r: -2 }, { k: 'nota', t: '¿dónde dice el cilindraje?', x: 46, y: 62, r: 6 } ],
    res: { h: 'Lo que necesita saber', l: ['Cilindraje de la moto', 'Modelo', 'Con eso, te ayuda a averiguar cuánto vale'], pie: 'Los datos están en tu tarjeta de propiedad.' } },
]
export const DIA = [
  { h: '6:40', ap: 'a. m.', t: 'Se acabó la leche', d: 'Se la pides con el desayuno y queda en el carrito.', i: 'carrito' },
  { h: '8:15', ap: 'a. m.', t: 'El SOAT de la moto', d: 'Le preguntas cuánto vale antes de salir.', i: 'moto' },
  { h: '12:30', ap: 'p. m.', t: '¿Qué CDT paga más?', d: 'Comparas tasas mientras almuerzas, con la fuente a la vista.', i: 'tasa' },
  { h: '4:05', ap: 'p. m.', t: 'El seguro del carro', d: 'Miras qué cubre cada aseguradora sin llamar a nadie.', i: 'carro' },
  { h: '7:20', ap: 'p. m.', t: 'Faltaban los huevos', d: 'Los agregas, revisas el total y pagas en la tienda.', i: 'huevos' },
  { h: '9:45', ap: 'p. m.', t: 'Mañana lo decides', d: 'Ya comparaste. Tu plata sigue donde la dejaste.', i: 'luna' },
]
export const PERMISOS = [
  { id: 'seguro', n: 'Cotizar un seguro', d: 'Los datos que pide la aseguradora', ve: ['Placa: ABC123', 'Documento: CC 1.234.567'] },
  { id: 'credito', n: 'Comparar créditos', d: 'Cuánto necesitas y a qué plazo', ve: ['Monto: $8.000.000', 'Plazo: 36 meses'] },
  { id: 'mercado', n: 'Armar el mercado', d: 'Los productos que le pides', ve: ['Leche, gaseosa y huevos'] },
]
export const IDEAS = {
  'Mercado': ['Agrega leche, pan y huevos', '¿Qué hay en promoción hoy?', 'Arma el mercado con 100 mil pesos', '¿Cuánto va el carrito?', 'Vacía el carrito y empecemos de nuevo'],
  'Invertir': ['Quiero invertir 2 millones', '¿Qué CDT paga más a un año?', 'Muéstrame fondos de bajo riesgo', '¿En qué se diferencian un CDT y un fondo?', '¿Cuál es el monto mínimo?'],
  'Créditos': ['Compara créditos de 8 millones a 36 meses', '¿Cuánto pago en total?', '¿Qué cambia si lo pago en 24 meses?', 'Explícame qué es la tasa E. A.', '¿Qué reviso antes de firmar?'],
  'Seguros': ['Compara seguros todo riesgo para mi carro', '¿Cuál cubre vehículo de reemplazo?', '¿Qué es el deducible?', 'Averíguame el precio para mi carro', '¿Qué no cubre este seguro?'],
  'Carro y moto': ['¿Cuánto vale el SOAT de mi moto?', '¿Qué cubre el SOAT?', '¿El SOAT y el todo riesgo son lo mismo?', '¿Qué datos necesito para cotizar?', '¿Dónde veo el cilindraje?'],
  'Entender la plata': ['Explícame qué es un CDT', '¿Qué significa riesgo medio?', '¿De dónde salen estas tasas?', '¿Qué es un fondo de inversión?', 'Dímelo sin palabras raras'],
}
export const FAQ = [
  { q: '¿Qué es Más fácil, imposible?', a: 'Es un agente financiero y de compras con inteligencia artificial, de Tpaga. Le escribes lo que necesitas y te ayuda a comparar inversiones, CDT, créditos, seguros y SOAT, o te arma el carrito del mercado.' },
  { q: '¿Compra o invierte por mí?', a: 'No. Compara y organiza; la decisión es tuya. En el mercado te deja el carrito listo para que elijas la entrega y pagues en la tienda. En inversiones te muestra opciones, pero no mueve tu plata.' },
  { q: '¿Me dice en qué invertir?', a: 'Te muestra opciones según el riesgo que quieras asumir, para que puedas comparar. Es información, no una asesoría financiera personalizada, y la rentabilidad pasada no garantiza la futura.' },
  { q: '¿De dónde salen los datos?', a: 'Cada comparación muestra su fuente. Por ejemplo, las tasas y rentabilidades reportadas a la Superintendencia Financiera, las condiciones públicas de cada aseguradora o los precios de la tienda en línea, con su fecha u hora.' },
  { q: '¿El precio del mercado es el final?', a: 'Es el precio de la tienda en línea al momento de consultarlo. El valor final es el que te muestre la tienda cuando confirmes, y puede cambiar si ya tenías otros productos en el carrito.' },
  { q: '¿Para qué me pide mis datos?', a: 'Para cotizar algunos productos, como el seguro del carro. Antes de pedirlos te dice cuáles necesita y con quién los comparte, y tú decides si autorizas.' },
  { q: '¿Le puedo mandar notas de voz?', a: 'Todavía no. Por ahora le escribes; las notas de voz llegan pronto.' },
  { q: '¿En qué tiendas hace mercado?', a: 'Lista de tiendas por confirmar con Tpaga.', validar: 1 },
  { q: '¿Cuánto cuesta?', a: 'Precio por confirmar con Tpaga.', validar: 1 },
  { q: '¿Desde cuándo está disponible?', a: 'Fecha de lanzamiento por confirmar con Tpaga.', validar: 1 },
]
// Enlaces pendientes: cambiar aquí y se actualiza toda la página.
export const ENLACES = { whatsapp: '#empezar', web: '#empezar', app: '#empezar' }
