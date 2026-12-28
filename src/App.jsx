import { useEffect, useState } from 'react'
import menu from './data/menu.json'
import Encabezado from './components/Encabezado'
import Portada from './components/Portada'
import Promos from './components/Promos'
import Menu from './components/Menu'
import Info from './components/Info'
import Carrito from './components/Carrito'
import { calcularTotales, pesos } from './pedido'

// Todos los platos que se pueden pedir, en una sola lista
const platosParaPedir = menu
  .flatMap((categoria) =>
    categoria.platos.map((plato) => ({ ...plato, categoria: categoria.nombre })),
  )
  .filter((plato) => plato.disponible && !plato.soloSalon)

function leerPedidoGuardado() {
  try {
    return JSON.parse(localStorage.getItem('pedido-simon')) || {}
  } catch {
    return {}
  }
}

function App() {
  // El pedido guarda cuántos hay de cada plato: { 'parrilla-asado': 2 }
  const [pedido, setPedido] = useState(leerPedidoGuardado)
  const [carritoAbierto, setCarritoAbierto] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem('pedido-simon', JSON.stringify(pedido))
    } catch {
      // Si el navegador no deja guardar, el pedido funciona igual
    }
  }, [pedido])

  function cambiarCantidad(id, cantidad) {
    setPedido((anterior) => ({ ...anterior, [id]: Math.max(0, cantidad) }))
  }

  const items = platosParaPedir
    .filter((plato) => pedido[plato.id] > 0)
    .map((plato) => ({ plato, cantidad: pedido[plato.id] }))
  const unidades = items.reduce((suma, item) => suma + item.cantidad, 0)

  return (
    <>
      <Encabezado />
      <main>
        <Portada />
        <Promos />
        <Menu pedido={pedido} cambiarCantidad={cambiarCantidad} />
        <Info />
      </main>

      {unidades > 0 && (
        <button className="barra-pedido" onClick={() => setCarritoAbierto(true)}>
          <span className="barra-pedido__unidades">{unidades}</span>
          <span>Ver mi pedido</span>
          <strong>{pesos(calcularTotales(items).subtotal)}</strong>
        </button>
      )}

      <Carrito
        abierto={carritoAbierto}
        cerrar={() => setCarritoAbierto(false)}
        items={items}
        cambiarCantidad={cambiarCantidad}
        vaciar={() => setPedido({})}
      />
    </>
  )
}

export default App
