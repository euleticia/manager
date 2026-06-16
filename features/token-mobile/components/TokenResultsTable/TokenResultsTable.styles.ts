import { SxProps, Theme } from '@mui/material'

export const tokenResultsTableStyles = {
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    width: '100%',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 500,
    color: '#111111',
    lineHeight: 1.4,
  },
  headCell: {
    fontSize: 12,
    fontWeight: 600,
    color: '#111111',
    borderBottom: '1px solid #e0e0e0',
    py: 1.25,
  },
  bodyCell: {
    fontSize: 12,
    color: '#333333',
    borderBottom: '1px solid #efefef',
    py: 1.25,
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
  statusRevogado: {
    bgcolor: '#f8d7d7',
    color: '#c62828',
  },
  statusBloqueado: {
    bgcolor: '#fdeec0',
    color: '#9a7b00',
  },
  actionsCell: {
    display: 'flex',
    alignItems: 'center',
    gap: 1,
  },
  historyLink: {
    p: 0,
    minWidth: 0,
    textTransform: 'none',
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.04em',
    textDecoration: 'underline',
    color: '#111111',
    '&:hover': {
      bgcolor: 'transparent',
      textDecoration: 'underline',
    },
  },
  actionIconButton: {
    p: 0.5,
    color: '#111111',
  },
  actionIcon: {
    fontSize: 18,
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

const statusChipColorSx = {
  Ativo: tokenResultsTableStyles.statusAtivo,
  Revogado: tokenResultsTableStyles.statusRevogado,
  Bloqueado: tokenResultsTableStyles.statusBloqueado,
}

export function getStatusChipSx(
  status: keyof typeof statusChipColorSx,
): SxProps<Theme> {
  return [
    tokenResultsTableStyles.statusChip,
    statusChipColorSx[status],
  ] as SxProps<Theme>
}
