import { SxProps, Theme } from '@mui/material'

export const loginPageStyles: Record<string, SxProps<Theme>> = {
  root: {
    position: 'fixed',
    inset: 0,
    minHeight: '100vh',
    width: '100vw',
    bgcolor: '#f0f0f0',
    display: 'flex',
    flexDirection: 'column',
  },
  main: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    px: 3,
    py: 4,
  },
}
