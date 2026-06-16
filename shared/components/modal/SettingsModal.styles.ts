import { SxProps, Theme } from '@mui/material'

export const settingsModalStyles = {
  backdrop: {
    bgcolor: 'rgba(0, 0, 0, 0.35)',
  },
  paper: {
    width: '100%',
    maxWidth: 560,
    borderRadius: '16px',
    p: 3,
    boxSizing: 'border-box',
    outline: 'none',
  },
  title: {
    fontSize: 14,
    fontWeight: 500,
    color: '#111111',
    mb: 2.5,
    lineHeight: 1.4,
  },
  fieldsGrid: {
    display: 'grid',
    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
    gap: 2,
    mb: 2,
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
    '& .MuiInputLabel-root': {
      fontSize: 12,
      color: '#8a8a8a',
      bgcolor: '#ffffff',
      px: 0.5,
    },
    '& .MuiInputLabel-root.Mui-focused': {
      color: '#8a8a8a',
    },
    '& .MuiOutlinedInput-input': {
      fontSize: 13,
      color: '#111111',
    },
  },
  editLinks: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 1,
    mb: 3,
  },
  editLink: {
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
  footer: {
    display: 'flex',
    justifyContent: 'flex-start',
  },
  closeButton: {
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.06em',
    height: 32,
    minWidth: 96,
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
