import { render, screen } from '@testing-library/react'
import Input from './Input'

describe('Input component', () => {
  it('renders input with value', () => {
    render(<Input label="Primer Parcial" value={5} onChange={() => {}} />)
    
    const input = screen.getByDisplayValue('5')
    expect(input).toBeInTheDocument()
  })
})