import local from '../data/local.json'
import Titulo from './Titulo'

function Info() {
  return (
    <footer className="info" id="info">
      <Titulo lineas={['Te esperamos', 'en Devoto']} />
      <div className="info__datos">
        <div>
          <h3>Dirección</h3>
          <p>{local.direccion}</p>
          <a href={local.mapa} target="_blank" rel="noreferrer">Cómo llegar</a>
        </div>
        <div>
          <h3>Horarios</h3>
          <p>{local.horarios.texto}</p>
          {local.horarios.turnos.map((turno) => (
            <p key={turno.abre}>{turno.abre} a {turno.cierra}</p>
          ))}
        </div>
        <div>
          <h3>Reservas</h3>
          <p>Solo por teléfono</p>
          <a href={`tel:${local.telefonoLink}`}>{local.telefono}</a>
        </div>
        <div>
          <h3>Contacto</h3>
          <a href={`https://wa.me/${local.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>
          <a href={local.instagram} target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </div>
      <p className="info__legal">Beber con moderación. Prohibida su venta a menores de 18 años.</p>
    </footer>
  )
}

export default Info
