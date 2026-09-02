import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TokenResultsTable, type TokenResultRow } from './TokenResultsTable'

const mockRows: TokenResultRow[] = [
  {
    id: '001',
    cpf: '111.111.111-11',
    lastChange: '01/01/26 - 10:00:00',
    businessUnit: 'CRF',
    status: 'Ativo',
  },
  {
    id: '002',
    cpf: '222.222.222-22',
    lastChange: '02/01/26 - 11:00:00',
    businessUnit: 'SAMS',
    status: 'Bloqueado',
  },
  {
    id: '003',
    cpf: '333.333.333-33',
    lastChange: '03/01/26 - 12:00:00',
    businessUnit: 'ATC',
    status: 'Revogado',
  },
]

describe('TokenResultsTable', () => {
  it('renderiza título e colunas da tabela', () => {
    render(<TokenResultsTable rows={mockRows} />)

    expect(screen.getByText('Resultados da Busca')).toBeInTheDocument()
    expect(screen.getByText('Id')).toBeInTheDocument()
    expect(screen.getByText('CPF')).toBeInTheDocument()
    expect(screen.getByText('Status')).toBeInTheDocument()
  })

  it('renderiza linhas com dados', () => {
    render(<TokenResultsTable rows={mockRows} />)

    expect(screen.getByText('001')).toBeInTheDocument()
    expect(screen.getByText('111.111.111-11')).toBeInTheDocument()
    expect(screen.getByText('Ativo')).toBeInTheDocument()
  })

  it('chama onHistory ao clicar em HISTÓRICO', async () => {
    const onHistory = jest.fn()
    const user = userEvent.setup()
    render(<TokenResultsTable rows={mockRows} onHistory={onHistory} />)

    const historyButtons = screen.getAllByRole('button', { name: 'HISTÓRICO' })
    await user.click(historyButtons[0])

    expect(onHistory).toHaveBeenCalledWith(mockRows[0])
  })

  it('exibe ações conforme status do token', () => {
    render(<TokenResultsTable rows={mockRows} />)

    expect(screen.getByRole('button', { name: 'Bloquear token' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Desbloquear token' })).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: 'Revogar token' })).toHaveLength(2)
  })

  it('chama callbacks de ação', async () => {
    const onBlock = jest.fn()
    const onUnblock = jest.fn()
    const onDelete = jest.fn()
    const user = userEvent.setup()
    render(
      <TokenResultsTable
        rows={mockRows}
        onBlock={onBlock}
        onUnblock={onUnblock}
        onDelete={onDelete}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Bloquear token' }))
    await user.click(screen.getByRole('button', { name: 'Desbloquear token' }))
    await user.click(screen.getAllByRole('button', { name: 'Revogar token' })[0])

    expect(onBlock).toHaveBeenCalledWith(mockRows[0])
    expect(onUnblock).toHaveBeenCalledWith(mockRows[1])
    expect(onDelete).toHaveBeenCalledWith(mockRows[0])
  })

  it('renderiza paginação', () => {
    render(<TokenResultsTable rows={mockRows} />)

    expect(screen.getByText('Linhas por página:')).toBeInTheDocument()
  })
})
