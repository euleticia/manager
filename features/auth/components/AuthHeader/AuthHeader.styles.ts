import { SxProps, Theme } from '@mui/material'

export const authHeaderStyles: Record<string, SxProps<Theme>> = {
  root: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1,
    py: 2,
    borderBottom: '1px solid',
    borderColor: 'divider',
  },
  icon: {
    fontSize: 18,
    color: 'text.primary',
  },
  title: {
    fontSize: 14,
    fontWeight: 600,
    letterSpacing: '0.01em',
    color: 'text.primary',
    fontFamily: "'Raleway', 'Montserrat', 'Roboto', 'Helvetica Neue', Arial, sans-serif",
  },
}
