import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TokenMobileManagerPage } from './TokenMobileManagerPage'

describe('TokenMobileManagerPage', () => {
  it('renderiza título da página', () => {
    render(<TokenMobileManagerPage />)

    expect(screen.getByText('Gerenciador Token Mobile')).toBeInTheDocument()
  })

  it('renderiza filtros de busca', () => {
    render(<TokenMobileManagerPage />)

    expect(screen.getByPlaceholderText('Busca por CPF')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'BUSCAR' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'LIMPAR FILTROS' })).toBeInTheDocument()
  })

  it('exibe resultados após buscar', async () => {
    const user = userEvent.setup()
    render(<TokenMobileManagerPage />)

    expect(screen.queryByText('Resultados da Busca')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'BUSCAR' }))

    expect(screen.getByText('Resultados da Busca')).toBeInTheDocument()
    expect(screen.getByText('01569')).toBeInTheDocument()
  })

  it('limpa resultados ao clicar em LIMPAR FILTROS', async () => {
    const user = userEvent.setup()
    render(<TokenMobileManagerPage />)

    await user.click(screen.getByRole('button', { name: 'BUSCAR' }))
    expect(screen.getByText('Resultados da Busca')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'LIMPAR FILTROS' }))

    expect(screen.queryByText('Resultados da Busca')).not.toBeInTheDocument()
  })

  it('abre modal de configurações', async () => {
    const user = userEvent.setup()
    render(<TokenMobileManagerPage />)

    await user.click(screen.getByRole('button', { name: 'CONFIGURAÇÕES' }))

    expect(screen.getByText('Configurações Token Mobile')).toBeInTheDocument()
    expect(screen.getByLabelText('Tempo para Refresh')).toBeInTheDocument()
  })

  it('navega para histórico ao clicar em HISTÓRICO', async () => {
    const user = userEvent.setup()
    render(<TokenMobileManagerPage />)

    await user.click(screen.getByRole('button', { name: 'BUSCAR' }))
    await user.click(screen.getAllByRole('button', { name: 'HISTÓRICO' })[0])

    expect(screen.getByText('Histórico token Id 01569')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'VOLTAR PARA RESULTADOS DA BUSCA' })).toBeInTheDocument()
  })

  it('volta dos resultados do histórico para a busca', async () => {
    const user = userEvent.setup()
    render(<TokenMobileManagerPage />)

    await user.click(screen.getByRole('button', { name: 'BUSCAR' }))
    await user.click(screen.getAllByRole('button', { name: 'HISTÓRICO' })[0])
    await user.click(screen.getByRole('button', { name: 'VOLTAR PARA RESULTADOS DA BUSCA' }))

    expect(screen.getByText('Resultados da Busca')).toBeInTheDocument()
    expect(screen.queryByText('Histórico token Id 01569')).not.toBeInTheDocument()
  })
})
