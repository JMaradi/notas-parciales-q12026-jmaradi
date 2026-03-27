import React, { useState } from 'react'
import Input from './components/Input'
import Nota from './components/Nota'

const App = () => {
  const [primerParcial, setPrimerParcial] = useState(0)
  const [segundoParcial, setSegundoParcial] = useState(0)
  const [tercerParcial, setTercerParcial] = useState(0)

  const total = primerParcial + segundoParcial + tercerParcial
  const notaMinima = 60
  const aprobado = total >= notaMinima

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Calculadora de Notas Parciales</h1>

      <Input
        label="Primer Parcial"
        value={primerParcial}
        onChange={setPrimerParcial}
        max={30}
      />
      <Input
        label="Segundo Parcial"
        value={segundoParcial}
        onChange={setSegundoParcial}
        max={30}
      />
      <Input
        label="Tercer Parcial"
        value={tercerParcial}
        onChange={setTercerParcial}
        max={40}
      />

      <Nota total={total} notaMinima={notaMinima} aprobado={aprobado} />
    </div>
  )
}

export default App