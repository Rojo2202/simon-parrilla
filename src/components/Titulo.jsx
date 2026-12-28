// Título con las franjas grises que usa Simón en Instagram. Cada línea lleva su franja.
function Titulo({ lineas, como: Etiqueta = 'h2' }) {
  return (
    <Etiqueta className="titulo">
      {lineas.map((linea) => (
        <span key={linea} className="titulo__franja">{linea} </span>
      ))}
    </Etiqueta>
  )
}

export default Titulo
