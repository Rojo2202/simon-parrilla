import local from './data/local.json'

export function pesos(numero) {
  return '$' + numero.toLocaleString('es-AR')
}

// items: [{ plato, cantidad }]
// El descuento es solo para take away pagando en efectivo. En delivery no hay.
export function calcularTotales(items, { entrega, pago } = {}) {
  const subtotal = items.reduce((suma, item) => suma + item.plato.precio * item.cantidad, 0)
  const tieneDescuento = entrega === 'retiro' && pago === 'efectivo'
  const descuento = tieneDescuento
    ? Math.round((subtotal * local.descuentoEfectivoTakeAway) / 100)
    : 0
  return { subtotal, descuento, total: subtotal - descuento }
}

export function linkDeWhatsapp(items, datos) {
  const { subtotal, descuento, total } = calcularTotales(items, datos)
  const esDelivery = datos.entrega === 'delivery'

  const lineas = [
    '¡Hola Simón! Quiero hacer un pedido:',
    '',
    ...items.map(
      ({ plato, cantidad }) =>
        `${cantidad} x ${plato.nombre} (${plato.categoria}): ${pesos(plato.precio * cantidad)}`,
    ),
    '',
    descuento > 0 && `Subtotal: ${pesos(subtotal)}`,
    descuento > 0 && `Descuento en efectivo: -${pesos(descuento)}`,
    `*Total: ${pesos(total)}*${esDelivery ? ' + envío' : ''}`,
    '',
    `Nombre: ${datos.nombre}`,
    esDelivery ? `Delivery a: ${datos.direccion}` : 'Retiro en el local',
    `Pago: ${datos.pago === 'efectivo' ? 'efectivo' : 'otro medio, a coordinar'}`,
    datos.notas !== '' && `Aclaraciones: ${datos.notas}`,
  ]

  // Saca las líneas que no corresponden (las que quedaron en false)
  const mensaje = lineas.filter((linea) => linea !== false).join('\n')
  return `https://wa.me/${local.whatsapp}?text=${encodeURIComponent(mensaje)}`
}
