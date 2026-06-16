import { SxProps, Theme } from '@mui/material'

export const appHeaderStyles: Record<string, SxProps<Theme>> = {
  root: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    px: 2,
    py: 1.25,
    bgcolor: '#ffffff',
    borderBottom: '1px solid #e8e8e8',
  },
  left: {
    display: 'flex',
    alignItems: 'center',
    gap: 0.5,
  },
  menuButton: {
    color: '#111111',
  },
  title: {
    fontSize: 14,
    fontWeight: 600,
    color: '#111111',
    fontFamily: "'Raleway', 'Montserrat', 'Roboto', 'Helvetica Neue', Arial, sans-serif",
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: 0.75,
  },
  shieldIcon: {
    fontSize: 18,
    color: '#111111',
  },
  settingsIcon: {
    fontSize: 18,
    color: '#111111',
  },
  settingsLabel: {
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.06em',
    color: '#111111',
  },
}
