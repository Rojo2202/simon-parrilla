function Cantidad({ plato, cantidad, cambiarCantidad }) {
  return (
    <div className="cantidad">
      <button onClick={() => cambiarCantidad(plato.id, cantidad - 1)} type="button" aria-label={`Quitar ${plato.nombre}`}>−</button>
      <span aria-live="polite">{cantidad}</span>
      <button onClick={() => cambiarCantidad(plato.id, cantidad + 1)} type="button" aria-label={`Sumar ${plato.nombre}`}>+</button>
    </div>
  )
}

export default Cantidad
