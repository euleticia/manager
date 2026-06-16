import { SxProps, Theme } from '@mui/material'

export const appLayoutStyles: Record<string, SxProps<Theme>> = {
  root: {
    minHeight: '100vh',
    bgcolor: '#ffffff',
    display: 'flex',
    flexDirection: 'column',
  },
  main: {
    flex: 1,
    px: { xs: 2, md: 4 },
    py: { xs: 2, md: 3 },
    bgcolor: '#ffffff',
  },
}
