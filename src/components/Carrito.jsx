import { useEffect, useRef, useState } from 'react'
import { calcularTotales, linkDeWhatsapp, pesos } from '../pedido'
import { estadoDelLocal } from '../horario'
import local from '../data/local.json'
import Cantidad from './Cantidad'

function Carrito({ abierto, cerrar, items, cambiarCantidad, vaciar }) {
  const ventana = useRef(null)
  const [datos, setDatos] = useState({
    entrega: 'delivery',
    pago: 'efectivo',
    nombre: '',
    direccion: '',
    notas: '',
  })

  useEffect(() => {
    if (abierto) ventana.current.showModal()
    else ventana.current.close()
  }, [abierto])

  function cambiarDato(evento) {
    setDatos({ ...datos, [evento.target.name]: evento.target.value })
  }

  function enviar(evento) {
    evento.preventDefault()
    window.open(linkDeWhatsapp(items, datos), '_blank', 'noopener')
  }

  const { subtotal, descuento, total } = calcularTotales(items, datos)
  const esDelivery = datos.entrega === 'delivery'
  const estado = estadoDelLocal()

  return (
    <dialog className="carrito" ref={ventana} onClose={cerrar} aria-labelledby="titulo-carrito">
      <div className="carrito__cabecera">
        <h2 id="titulo-carrito">Tu pedido</h2>
        <button type="button" className="enlace" onClick={cerrar}>Cerrar</button>
      </div>

      {items.length === 0 ? (
        <p>Todavía no agregaste nada. Cerrá esta ventana y elegí un plato del menú.</p>
      ) : (
        <form onSubmit={enviar}>
          <ul className="carrito__items">
            {items.map(({ plato, cantidad }) => (
              <li key={plato.id}>
                <span>
                  {plato.nombre}
                  <small>{plato.categoria}</small>
                </span>
                <Cantidad plato={plato} cantidad={cantidad} cambiarCantidad={cambiarCantidad} />
                <strong>{pesos(plato.precio * cantidad)}</strong>
              </li>
            ))}
          </ul>
          <button type="button" className="enlace" onClick={vaciar}>Vaciar pedido</button>

          <fieldset>
            <legend>Entrega</legend>
            <label><input type="radio" name="entrega" value="delivery" checked={esDelivery} onChange={cambiarDato} /> Delivery</label>
            <label><input type="radio" name="entrega" value="retiro" checked={!esDelivery} onChange={cambiarDato} /> Retiro en el local</label>
          </fieldset>

          <fieldset>
            <legend>Pago</legend>
            <label><input type="radio" name="pago" value="efectivo" checked={datos.pago === 'efectivo'} onChange={cambiarDato} /> Efectivo{!esDelivery && ` (${local.descuentoEfectivoTakeAway}% off)`}</label>
            <label><input type="radio" name="pago" value="otro" checked={datos.pago === 'otro'} onChange={cambiarDato} /> Otro medio</label>
          </fieldset>

          <label className="campo">
            Tu nombre
            <input name="nombre" value={datos.nombre} onChange={cambiarDato} autoComplete="name" required />
          </label>
          {esDelivery && (
            <label className="campo">
              Dirección, piso y departamento
              <input name="direccion" value={datos.direccion} onChange={cambiarDato} autoComplete="street-address" required />
            </label>
          )}
          <label className="campo">
            Aclaraciones (opcional)
            <textarea name="notas" value={datos.notas} onChange={cambiarDato} rows="2" placeholder="Punto de la carne, salsa, gustos de helado" />
          </label>

          <dl className="carrito__totales">
            {descuento > 0 && (
              <>
                <div><dt>Subtotal</dt><dd>{pesos(subtotal)}</dd></div>
                <div><dt>Descuento en efectivo</dt><dd>-{pesos(descuento)}</dd></div>
              </>
            )}
            <div className="carrito__total"><dt>Total</dt><dd>{pesos(total)}</dd></div>
          </dl>
          {esDelivery && <p className="carrito__aviso">El costo de envío te lo confirman por WhatsApp.</p>}
          {!estado.abierto && <p className="carrito__aviso">{estado.texto}. Podés mandar el pedido igual y te responden al abrir.</p>}

          <button className="boton boton--ancho" type="submit">Enviar por WhatsApp</button>
        </form>
      )}
    </dialog>
  )
}

export default Carrito
