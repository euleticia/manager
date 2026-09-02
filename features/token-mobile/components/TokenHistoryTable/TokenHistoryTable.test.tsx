import { render, screen } from '@testing-library/react'
import { TokenHistoryTable, type TokenHistoryRow } from './TokenHistoryTable'

const mockRows: TokenHistoryRow[] = [
  {
    id: '1',
    status: 'Ativo',
    changedAt: '19/03/26 - 10:15:46',
    user: 'admin',
    justification: 'Ativação',
    comment: 'Comentário curto',
  },
  {
    id: '2',
    status: 'Bloqueado',
    changedAt: '20/03/26 - 11:00:00',
    user: 'operador',
    justification: 'Bloqueio',
    comment: 'Este é um comentário muito longo que deve ser truncado na tabela para caber em uma linha',
  },
]

describe('TokenHistoryTable', () => {
  it('renderiza colunas da tabela', () => {
    render(<TokenHistoryTable rows={mockRows} />)

    expect(screen.getByText('Histórico Status')).toBeInTheDocument()
    expect(screen.getByText('Criação/Alteração')).toBeInTheDocument()
    expect(screen.getByText('Usuário')).toBeInTheDocument()
    expect(screen.getByText('Justificativa')).toBeInTheDocument()
    expect(screen.getByText('Comentário')).toBeInTheDocument()
  })

  it('renderiza linhas com dados', () => {
    render(<TokenHistoryTable rows={mockRows} />)

    expect(screen.getByText('admin')).toBeInTheDocument()
    expect(screen.getByText('Ativação')).toBeInTheDocument()
    expect(screen.getByText('Comentário curto')).toBeInTheDocument()
  })

  it('trunca comentários longos', () => {
    render(<TokenHistoryTable rows={mockRows} />)

    expect(screen.getByText(/Este é um comentário muito longo/)).toBeInTheDocument()
    expect(screen.getByText(/\.\.\./)).toBeInTheDocument()
  })

  it('renderiza paginação', () => {
    render(<TokenHistoryTable rows={mockRows} />)

    expect(screen.getByText('Linhas por página:')).toBeInTheDocument()
  })
})
