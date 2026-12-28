import { estadoDelLocal } from '../horario'
import Titulo from './Titulo'

function Portada() {
  const estado = estadoDelLocal()

  return (
    <section className="portada" id="inicio">
      <img
        className="portada__foto"
        src="./fotos/portada.webp"
        alt="Bife mariposa recién salido de la parrilla"
        width="1024"
        height="1536"
        fetchPriority="high"
      />
      <div className="portada__texto">
        <Titulo como="h1" lineas={['Simón', 'Parrilla']} />
        <p>Tu parrilla en Devoto. Armá tu pedido acá y mandalo por WhatsApp.</p>
        <a className="boton" href="#menu">Hacer un pedido</a>
        <p className={estado.abierto ? 'estado estado--abierto' : 'estado'}>{estado.texto}</p>
      </div>
    </section>
  )
}

export default Portada
