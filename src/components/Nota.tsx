import React from 'react'

interface Props {
  total: number
  notaMinima: number
  aprobado: boolean
}

const Nota: React.FC<Props> = ({ total, notaMinima, aprobado }) => {
  return (
    <div className="mt-4 p-4 border rounded">
      <p className="font-bold">Puntuación Total Obtenida</p>
      <p>{total} / 100</p>
      <p>{aprobado ? '¡Felicidades! Has aprobado 🎉' : '¡Necesitas más esfuerzo! 😔'}</p>
      <p>La nota mínima es de {notaMinima} puntos.</p>
      <p>La nota de aprobación es de 60 puntos.</p>
    </div>
  )
}

export default Nota