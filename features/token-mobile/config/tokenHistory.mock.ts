import type { TokenHistoryRow } from '../components/TokenHistoryTable/TokenHistoryTable'

export const tokenHistoryMockById: Record<string, TokenHistoryRow[]> = {
  '01569': [
    {
      id: '1',
      status: 'Ativo',
      changedAt: '19/03/26 - 10:15:46',
      user: '[responsável alteração]',
      justification: '[justificativa selecionada]',
      comment: 'Texto comentário truncado 1 linha - ver completo na tooltip - definir limite caracteres campo comentário',
    },
    {
      id: '2',
      status: 'Bloqueado',
      changedAt: '00/00/00 - 00:00:00',
      user: '',
      justification: 'Ativação',
      comment: '',
    },
    {
      id: '3',
      status: 'Inativo',
      changedAt: '00/00/00 - 00:00:00',
      user: '',
      justification: 'Provisionamento',
      comment: '',
    },
    {
      id: '4',
      status: 'Ativo',
      changedAt: '00/00/00 - 00:00:00',
      user: '',
      justification: 'Ativação',
      comment: '',
    },
    {
      id: '5',
      status: 'Ativo',
      changedAt: '00/00/00 - 00:00:00',
      user: '',
      justification: 'Provisionamento',
      comment: '',
    },
  ],
}

export function getTokenHistoryMock(tokenId: string): TokenHistoryRow[] {
  return tokenHistoryMockById[tokenId] ?? []
}
