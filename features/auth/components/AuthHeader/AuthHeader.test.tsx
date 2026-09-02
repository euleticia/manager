import { render, screen } from '@testing-library/react'
import { AuthHeader } from './AuthHeader'

describe('AuthHeader', () => {
  it('renderiza o título do portal', () => {
    render(<AuthHeader />)

    expect(screen.getByText('Portal de Segurança')).toBeInTheDocument()
  })

  it('renderiza como elemento header', () => {
    render(<AuthHeader />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
  })
})
