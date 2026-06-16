import type { TokenResultRow } from '../components/TokenResultsTable/TokenResultsTable'

export const tokenResultsMock: TokenResultRow[] = [
  {
    id: '01569',
    cpf: '123.456.789-00',
    lastChange: '19/03/26 - 10:15:46',
    businessUnit: 'CRF',
    status: 'Ativo',
  },
  {
    id: '00367',
    cpf: '123.456.789-00',
    lastChange: '00/00/00 - 00:00:00',
    businessUnit: 'SAMS',
    status: 'Ativo',
  },
  {
    id: 'xxxxxx',
    cpf: '123.456.789-00',
    lastChange: '00/00/00 - 00:00:00',
    businessUnit: 'CRF',
    status: 'Revogado',
  },
  {
    id: 'xxxxxx2',
    cpf: '123.456.789-00',
    lastChange: '00/00/00 - 00:00:00',
    businessUnit: 'ATC',
    status: 'Bloqueado',
  },
  {
    id: 'xxxxxxx',
    cpf: '123.456.789-00',
    lastChange: '00/00/00 - 00:00:00',
    businessUnit: 'CRF',
    status: 'Revogado',
  },
]
