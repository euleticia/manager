import SecurityIcon from '@mui/icons-material/Security'
import { Box, Typography } from '@mui/material'
import { authHeaderStyles as styles } from './AuthHeader.styles'

export function AuthHeader() {
  return (
    <Box component="header" sx={styles.root}>
      <SecurityIcon sx={styles.icon} />
      <Typography sx={styles.title}>Portal de Segurança</Typography>
    </Box>
  )
}
