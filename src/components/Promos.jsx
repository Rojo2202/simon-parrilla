import local from '../data/local.json'

function Promos() {
  return (
    <section className="promos" aria-labelledby="titulo-promos">
      <h2 id="titulo-promos">En efectivo pagás menos</h2>
      <div className="promo">
        <strong>{local.descuentoEfectivoSalon}%<small>off</small></strong>
        <div>
          <p>En el salón</p>
          <a href={`tel:${local.telefonoLink}`}>Reservar mesa</a>
        </div>
      </div>
      <div className="promo">
        <strong>{local.descuentoEfectivoPedidos}%<small>off</small></strong>
        <div>
          <p>Delivery y take away</p>
          <a href="#menu">Hacer un pedido</a>
        </div>
      </div>
    </section>
  )
}

export default Promos
