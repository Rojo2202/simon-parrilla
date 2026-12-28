import local from '../data/local.json'

function Encabezado() {
  return (
    <header className="encabezado">
      <nav aria-label="Principal">
        <a href="#menu">Menú</a>
        <a href="#info">Dónde estamos</a>
        <a className="encabezado__reservar" href={`tel:${local.telefonoLink}`}>Reservar</a>
      </nav>
    </header>
  )
}

export default Encabezado
