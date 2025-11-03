import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Search } from './Search'

describe('Search Component', () => {
  it('renders search input', () => {
    render(<Search value="" onChange={() => {}} />)
    const input = screen.getByPlaceholderText(/buscar/i)
    expect(input).toBeInTheDocument()
  })

  it('displays the value prop', () => {
    render(<Search value="iPhone" onChange={() => {}} />)
    const input = screen.getByDisplayValue('iPhone')
    expect(input).toBeInTheDocument()
  })

  it('calls onChange when typing', () => {
    const handleChange = vi.fn()
    render(<Search value="" onChange={handleChange} />)
    
    const input = screen.getByPlaceholderText(/buscar/i)
    fireEvent.change(input, { target: { value: 'Samsung' } })
    
    expect(handleChange).toHaveBeenCalledWith('Samsung')
  })

  it('shows clear button when there is text', () => {
    render(<Search value="test" onChange={() => {}} />)
    const clearButton = screen.getByLabelText(/limpiar/i)
    expect(clearButton).toBeInTheDocument()
  })

  it('does not show clear button when empty', () => {
    render(<Search value="" onChange={() => {}} />)
    const clearButton = screen.queryByLabelText(/limpiar/i)
    expect(clearButton).not.toBeInTheDocument()
  })

  it('clears input when clear button is clicked', () => {
    const handleChange = vi.fn()
    render(<Search value="test" onChange={handleChange} />)
    
    const clearButton = screen.getByLabelText(/limpiar/i)
    fireEvent.click(clearButton)
    
    expect(handleChange).toHaveBeenCalledWith('')
  })
})