import { Box } from '@mui/material'
import { AuthHeader } from '../../components/AuthHeader/AuthHeader'
import { LoginForm } from '../../components/LoginForm/LoginForm'
import { loginPageStyles as styles } from './LoginPage.styles'

export function LoginPage() {
  return (
    <Box sx={styles.root}>
      <AuthHeader />

      <Box component="main" sx={styles.main}>
        <LoginForm />
      </Box>
    </Box>
  )
}
