import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TokenHistoryPage } from './TokenHistoryPage'

describe('TokenHistoryPage', () => {
  it('renderiza título com id do token', () => {
    render(<TokenHistoryPage tokenId="01569" onBack={jest.fn()} />)

    expect(screen.getByText('Histórico token Id 01569')).toBeInTheDocument()
  })

  it('renderiza tabela de histórico', () => {
    render(<TokenHistoryPage tokenId="01569" onBack={jest.fn()} />)

    expect(screen.getByText('Histórico Status')).toBeInTheDocument()
    expect(screen.getAllByText('Ativação').length).toBeGreaterThan(0)
  })

  it('chama onBack ao clicar em voltar', async () => {
    const onBack = jest.fn()
    const user = userEvent.setup()
    render(<TokenHistoryPage tokenId="01569" onBack={onBack} />)

    await user.click(screen.getByRole('button', { name: 'VOLTAR PARA RESULTADOS DA BUSCA' }))

    expect(onBack).toHaveBeenCalledTimes(1)
  })
})
