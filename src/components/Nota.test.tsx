import { render, screen } from '@testing-library/react'
import Nota from './Nota'

describe('Nota component', () => {
  it('renders contenido correctamente', () => {
    render(<Nota total={50} />)

    expect(screen.getByText(/Puntuación Total Obtenida/i)).toBeInTheDocument()
  })
})