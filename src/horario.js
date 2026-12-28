import local from './data/local.json'

const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
const { diasCerrados, turnos, fechasCerradas, fechasAbiertas } = local.horarios

// Fecha y hora en Buenos Aires, sin importar dónde esté el celular
function ahoraEnBuenosAires() {
  const texto = new Date().toLocaleString('sv-SE', { timeZone: 'America/Argentina/Buenos_Aires' })
  const [fecha, hora] = texto.split(' ')
  return { fecha, hora: hora.slice(0, 5) }
}

function sumarDias(fecha, dias) {
  const dia = new Date(`${fecha}T12:00:00Z`)
  dia.setUTCDate(dia.getUTCDate() + dias)
  return dia.toISOString().slice(0, 10)
}

function nombreDelDia(fecha) {
  return DIAS[new Date(`${fecha}T12:00:00Z`).getUTCDay()]
}

function abreEseDia(fecha) {
  if (fechasCerradas.includes(fecha)) return false
  if (fechasAbiertas.includes(fecha)) return true
  return !diasCerrados.includes(nombreDelDia(fecha))
}

// Devuelve por ejemplo { abierto: true, texto: 'Abierto hasta las 15:30' }
export function estadoDelLocal({ fecha, hora } = ahoraEnBuenosAires()) {
  if (abreEseDia(fecha)) {
    const turnoActual = turnos.find((t) => hora >= t.abre && hora < t.cierra)
    if (turnoActual) return { abierto: true, texto: `Abierto hasta las ${turnoActual.cierra}` }

    const proximo = turnos.find((t) => hora < t.abre)
    if (proximo) return { abierto: false, texto: `Cerrado. Abre hoy a las ${proximo.abre}` }
  }

  for (let i = 1; i <= 7; i++) {
    const otroDia = sumarDias(fecha, i)
    if (abreEseDia(otroDia)) {
      const cuando = i === 1 ? 'mañana' : `el ${nombreDelDia(otroDia)}`
      return { abierto: false, texto: `Cerrado. Abre ${cuando} a las ${turnos[0].abre}` }
    }
  }
  return { abierto: false, texto: 'Cerrado' }
}
