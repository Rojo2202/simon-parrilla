import { useState } from 'react'
import menu from '../data/menu.json'
import Titulo from './Titulo'
import Plato from './Plato'

// Pasa a minúsculas y saca los acentos, para que "vacio" encuentre "Vacío"
function simplificar(texto) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

function Menu({ pedido, cambiarCantidad }) {
  const [busqueda, setBusqueda] = useState('')
  const buscado = simplificar(busqueda.trim())

  const categorias = menu
    .map((categoria) => ({
      ...categoria,
      platos: categoria.platos.filter(
        (plato) =>
          plato.disponible &&
          simplificar(`${plato.nombre} ${plato.descripcion} ${categoria.nombre}`).includes(buscado),
      ),
    }))
    .filter((categoria) => categoria.platos.length > 0)

  return (
    <section className="menu" id="menu">
      <div className="menu__inicio">
        <Titulo lineas={['Nuestro', 'menú']} />
        <input
          type="search"
          value={busqueda}
          onChange={(evento) => setBusqueda(evento.target.value)}
          placeholder="Buscar un plato"
          aria-label="Buscar un plato"
        />
      </div>

      <nav className="categorias" aria-label="Categorías del menú">
        {categorias.map((categoria) => (
          <a key={categoria.id} href={`#${categoria.id}`}>{categoria.nombre}</a>
        ))}
      </nav>

      {categorias.length === 0 && (
        <p className="menu__vacio">No encontramos “{busqueda}”. Probá con otra palabra.</p>
      )}

      {categorias.map((categoria) => (
        <section key={categoria.id} id={categoria.id} className="categoria">
          <h3>{categoria.nombre}</h3>
          {categoria.nota && <p className="categoria__nota">{categoria.nota}</p>}
          <div className="categoria__platos">
            {categoria.platos.map((plato) => (
              <Plato
                key={plato.id}
                plato={plato}
                cantidad={pedido[plato.id] || 0}
                cambiarCantidad={cambiarCantidad}
              />
            ))}
          </div>
        </section>
      ))}
    </section>
  )
}

export default Menu
