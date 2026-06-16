import { SxProps, Theme } from '@mui/material'

export const tokenMobileManagerStyles = {
  page: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2.5,
    bgcolor: '#ffffff',
    minHeight: '100%',
  },
  pageHeaderRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 2,
  },
  pageTitle: {
    fontSize: 14,
    fontWeight: 500,
    color: '#111111',
    lineHeight: 1.4,
  },
  settingsAction: {
    p: 0,
    minWidth: 0,
    textTransform: 'none',
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.06em',
    textDecoration: 'underline',
    color: '#111111',
    gap: 0.5,
    flexDirection: 'row',
    '& .MuiButton-startIcon': {
      margin: 0,
      marginRight: 0.5,
    },
    '&:hover': {
      bgcolor: 'transparent',
      textDecoration: 'underline',
    },
  },
  settingsIcon: {
    fontSize: 18,
    color: '#111111',
  },
  filtersSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: 1.5,
  },
  filtersGrid: {
    display: 'grid',
    gridTemplateColumns: {
      xs: '1fr',
      sm: 'repeat(2, minmax(0, 1fr))',
      md: 'repeat(3, minmax(0, 1fr))',
      lg: 'repeat(5, minmax(0, 1fr))',
    },
    gap: 1.5,
    width: '100%',
  },
  field: {
    '& .MuiOutlinedInput-root': {
      height: 40,
      fontSize: 13,
      borderRadius: 1,
      bgcolor: '#ffffff',
      '& fieldset': {
        borderColor: '#dcdcdc',
      },
      '&:hover fieldset': {
        borderColor: '#cfcfcf',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#b5b5b5',
        borderWidth: 1,
      },
    },
    '& .MuiOutlinedInput-input::placeholder': {
      fontSize: 13,
      color: '#8a8a8a',
      opacity: 1,
    },
    '& .MuiSelect-select': {
      fontSize: 13,
      color: '#111111',
    },
    '& .MuiSelect-select:empty, & .MuiSelect-select[data-value=""]': {
      color: '#8a8a8a',
    },
  },
  filtersActions: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 1.25,
    width: '100%',
  },
  customizeFiltersRow: {
    display: 'flex',
    alignItems: 'center',
  },
  customizeFilters: {
    p: 0,
    minWidth: 0,
    textTransform: 'none',
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.04em',
    textDecoration: 'underline',
    color: '#111111',
    gap: 0.5,
    '&:hover': {
      bgcolor: 'transparent',
      textDecoration: 'underline',
    },
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: 1,
    width: '100%',
  },
  btnPrimary: {
    bgcolor: '#111111',
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.06em',
    height: 32,
    minWidth: 96,
    px: 2.5,
    borderRadius: 1,
    boxShadow: 'none',
    '&:hover': { bgcolor: '#333333', boxShadow: 'none' },
  },
  btnSecondary: {
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.06em',
    height: 32,
    minWidth: 120,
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
