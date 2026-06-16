import { SxProps, Theme } from '@mui/material'

export const tokenHistoryPageStyles = {
  page: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2.5,
    bgcolor: '#ffffff',
    minHeight: '100%',
  },
  pageTitle: {
    fontSize: 14,
    fontWeight: 500,
    color: '#111111',
    lineHeight: 1.4,
  },
  backLink: {
    alignSelf: 'flex-start',
    p: 0,
    minWidth: 0,
    textTransform: 'none',
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.04em',
    textDecoration: 'underline',
    color: '#111111',
    gap: 0.25,
    '& .MuiButton-startIcon': {
      margin: 0,
      marginRight: 0.25,
    },
    '&:hover': {
      bgcolor: 'transparent',
      textDecoration: 'underline',
    },
  },
  backIcon: {
    fontSize: 16,
  },
} satisfies Record<string, SxProps<Theme>>
