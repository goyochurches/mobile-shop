import { render, screen } from '@testing-library/react'
import { CartIcon } from '../CartIcon'

describe('CartIcon', () => {
  it('should render the cart icon with the correct count', () => {
    const count = 5
    render(<CartIcon count={count} />)

    expect(screen.getByText('🛒')).toBeInTheDocument()

    expect(screen.getByText(count.toString())).toBeInTheDocument()
  })

  it('should render with count 0 when no count is provided', () => {
    render(<CartIcon />)

    expect(screen.getByText('0')).toBeInTheDocument()
  })
})
