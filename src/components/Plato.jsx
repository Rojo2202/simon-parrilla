import { pesos } from '../pedido'
import Cantidad from './Cantidad'

function Plato({ plato, cantidad, cambiarCantidad }) {
  return (
    <article className="plato">
      {plato.foto && (
        <img src={`./fotos/${plato.foto}`} alt="" width="480" height="480" loading="lazy" />
      )}
      <div className="plato__datos">
        <h4>{plato.nombre}</h4>
        {plato.descripcion && <p>{plato.descripcion}</p>}
        {plato.recomendado && <p className="plato__recomendado">Recomendado de la casa</p>}
        <div className="plato__compra">
          <strong>{pesos(plato.precio)}</strong>
          {plato.soloSalon && <span className="plato__salon">Solo en el salón</span>}
          {!plato.soloSalon && cantidad === 0 && (
            <button
              className="agregar"
              onClick={() => cambiarCantidad(plato.id, 1)}
              aria-label={`Agregar ${plato.nombre}`}
            >
              Agregar
            </button>
          )}
          {!plato.soloSalon && cantidad > 0 && (
            <Cantidad plato={plato} cantidad={cantidad} cambiarCantidad={cambiarCantidad} />
          )}
        </div>
      </div>
    </article>
  )
}

export default Plato
