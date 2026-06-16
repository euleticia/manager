import { SxProps, Theme } from '@mui/material'

export const tokenHistoryTableStyles = {
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    width: '100%',
  },
  headCell: {
    fontSize: 12,
    fontWeight: 600,
    color: '#111111',
    borderBottom: '1px solid #e0e0e0',
    py: 1.25,
    whiteSpace: 'nowrap',
  },
  bodyCell: {
    fontSize: 12,
    color: '#333333',
    borderBottom: '1px solid #efefef',
    py: 1.25,
    verticalAlign: 'top',
  },
  statusChip: {
    height: 22,
    fontSize: 11,
    fontWeight: 600,
    borderRadius: '6px',
    px: 0.5,
  },
  statusAtivo: {
    bgcolor: '#d8f3dc',
    color: '#2e7d32',
  },
  statusBloqueado: {
    bgcolor: '#fdeec0',
    color: '#9a7b00',
  },
  statusInativo: {
    bgcolor: '#e8e8e8',
    color: '#666666',
  },
  commentText: {
    fontSize: 12,
    color: '#333333',
    maxWidth: 280,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    display: 'block',
    cursor: 'default',
  },
  pagination: {
    '& .MuiTablePagination-toolbar': {
      minHeight: 40,
      px: 0,
    },
    '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
      fontSize: 12,
      color: '#666666',
    },
    '& .MuiTablePagination-select': {
      fontSize: 12,
    },
  },
} satisfies Record<string, SxProps<Theme>>

const historyStatusChipColorSx = {
  Ativo: tokenHistoryTableStyles.statusAtivo,
  Bloqueado: tokenHistoryTableStyles.statusBloqueado,
  Inativo: tokenHistoryTableStyles.statusInativo,
}

export type HistoryStatus = keyof typeof historyStatusChipColorSx

export function getHistoryStatusChipSx(status: HistoryStatus): SxProps<Theme> {
  return [
    tokenHistoryTableStyles.statusChip,
    historyStatusChipColorSx[status],
  ] as SxProps<Theme>
}
