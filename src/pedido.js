import local from './data/local.json'

export function pesos(numero) {
  return '$' + numero.toLocaleString('es-AR')
}

// items: [{ plato, cantidad }]
export function calcularTotal(items) {
  return items.reduce((suma, item) => suma + item.plato.precio * item.cantidad, 0)
}

export function linkDeWhatsapp(items, datos) {
  const esDelivery = datos.entrega === 'delivery'

  const lineas = [
    '¡Hola Simón! Quiero hacer un pedido:',
    '',
    ...items.map(
      ({ plato, cantidad }) =>
        `${cantidad} x ${plato.nombre} (${plato.categoria}): ${pesos(plato.precio * cantidad)}`,
    ),
    '',
    `*Total: ${pesos(calcularTotal(items))}*${esDelivery ? ' + envío' : ''}`,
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
