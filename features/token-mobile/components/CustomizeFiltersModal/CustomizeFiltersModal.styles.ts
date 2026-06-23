import { SxProps, Theme } from '@mui/material'

export const customizeFiltersModalStyles = {
  backdrop: {
    bgcolor: 'rgba(0, 0, 0, 0.28)',
  },
  paper: {
    width: '100%',
    maxWidth: 500,
    borderRadius: '12px',
    p: 3,
    boxSizing: 'border-box',
    outline: 'none',
  },
  title: {
    fontSize: 20,
    fontWeight: 400,
    color: '#111111',
    mb: 3.5,
    lineHeight: 1.2,
  },
  description: {
    fontSize: 12,
    fontWeight: 400,
    color: '#333333',
    mb: 1.75,
    lineHeight: 1.4,
  },
  optionsGrid: {
    display: 'grid',
    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
    gridTemplateRows: { xs: 'none', sm: 'repeat(4, auto)' },
    gridAutoFlow: { xs: 'row', sm: 'column' },
    columnGap: 5,
    rowGap: 0.25,
    mb: 3,
  },
  option: {
    m: 0,
    minHeight: 24,
    alignItems: 'center',
    '& .MuiFormControlLabel-label': {
      fontSize: 12,
      fontWeight: 400,
      color: '#111111',
      lineHeight: 1.2,
    },
  },
  checkbox: {
    p: 0.25,
    mr: 1,
    color: '#111111',
    '&.Mui-checked': {
      color: '#111111',
    },
    '& .MuiSvgIcon-root': {
      fontSize: 18,
    },
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: 1,
  },
  btnConfirm: {
    bgcolor: '#111111',
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.06em',
    height: 32,
    minWidth: 110,
    px: 2.5,
    borderRadius: 1,
    boxShadow: 'none',
    '&:hover': { bgcolor: '#333333', boxShadow: 'none' },
  },
  btnCancel: {
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.06em',
    height: 32,
    minWidth: 110,
    px: 2.5,
    borderRadius: 1,
    color: '#111111',
    borderColor: '#dcdcdc',
    '&:hover': {
      bgcolor: '#f5f5f5',
      borderColor: '#cfcfcf',
    },
  },
} satisfies Record<string, SxProps<Theme>>
