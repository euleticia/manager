import MenuIcon from '@mui/icons-material/Menu'
import SecurityIcon from '@mui/icons-material/Security'
import { Box, IconButton, Typography } from '@mui/material'
import { appHeaderStyles as styles } from './AppHeader.styles'

type AppHeaderProps = {
  onMenuClick: () => void
}

export function AppHeader({ onMenuClick }: AppHeaderProps) {
  return (
    <Box component="header" sx={styles.root}>
      <Box sx={styles.left}>
        <IconButton
          type="button"
          onClick={onMenuClick}
          aria-label="Abrir menu"
          sx={styles.menuButton}
        >
          <MenuIcon />
        </IconButton>

        <Typography sx={styles.title}>Portal de Segurança</Typography>
      </Box>

      <Box sx={styles.right}>
        <SecurityIcon sx={styles.shieldIcon} />
      </Box>
    </Box>
  )
}
