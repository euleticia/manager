import { SxProps, Theme } from '@mui/material'

export const loginFormStyles: Record<string, SxProps<Theme>> = {
  card: {
    width: 504,
    height: 386,
    maxWidth: '100%',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    p: '24px 16px 16px',
    border: '1px solid #e9e9e9',
    borderRadius: '10px',
    bgcolor: '#ffffff',
    boxShadow: '0 1px 2px rgba(16, 24, 40, 0.06)',
  },
  title: {
    fontSize: 14,
    fontWeight: 500,
    textAlign: 'center',
    color: '#2b2b2b',
    mb: 2,
    lineHeight: '20px',
    letterSpacing: '-0.01em',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 1,
    '& .MuiTextField-root .MuiOutlinedInput-root': {
      height: 40,
      borderRadius: 1,
      fontSize: 14,
      backgroundColor: '#ffffff',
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
    '& .MuiTextField-root .MuiInputLabel-root': {
      fontSize: 12,
      color: '#8a8a8a',
    },
    '& .MuiTextField-root .MuiInputBase-input': {
      py: 1,
      px: 1.5,
      fontSize: 13,
    },
  },
  btnPrimary: {
    mt: 1.5,
    bgcolor: '#111111',
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.08em',
    height: 32,
    borderRadius: 1,
    boxShadow: 'none',
    '&:hover': { bgcolor: '#333333', boxShadow: 'none' },
    '&.Mui-disabled': { bgcolor: '#111111', opacity: 0.6, color: '#ffffff' },
  },
  btnSecondary: {
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.08em',
    height: 32,
    borderRadius: 1,
    color: '#111111',
    borderColor: '#dcdcdc',
    '&:hover': {
      bgcolor: '#f5f5f5',
      borderColor: '#cfcfcf',
    },
  },
}
