import { SxProps, Theme } from '@mui/material'

export const confirmSettingsModalStyles = {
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
    mb: 2,
    lineHeight: 1.4,
  },
  attentionLabel: {
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: '0.04em',
    color: '#111111',
    mb: 1,
  },
  description: {
    fontSize: 12,
    fontWeight: 400,
    color: '#333333',
    lineHeight: 1.5,
    mb: 2,
  },
  field: {
    mb: 2,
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
  confirmQuestion: {
    fontSize: 12,
    fontWeight: 400,
    color: '#333333',
    mb: 2.5,
    lineHeight: 1.4,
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
