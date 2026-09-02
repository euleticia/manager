import { useState } from 'react'
import VisibilityIcon from '@mui/icons-material/Visibility'
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff'
import {
  Box,
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from '@mui/material'
import { loginFormStyles as styles } from './LoginForm.styles'

type LoginFormProps = {
  onLoginSuccess?: () => void
}

export function LoginForm({ onLoginSuccess }: LoginFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      onLoginSuccess?.()
    }, 1500)
  }

  function handleSSO() {
    onLoginSuccess?.()
  }

  return (
    <Box sx={styles.card}>
      <Typography sx={styles.title}>
        Informe seus dados para entrar
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        sx={styles.form}
      >
        <TextField
          id="email"
          type="email"
          label="E-mail"
          value={email}
          onChange={e => setEmail(e.target.value)}
          autoComplete="email"
          required
          fullWidth
          size="small"
          variant="outlined"
        />

        <TextField
          id="password"
          type={showPassword ? 'text' : 'password'}
          label="Senha"
          value={password}
          onChange={e => setPassword(e.target.value)}
          autoComplete="current-password"
          required
          fullWidth
          size="small"
          variant="outlined"
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    type="button"
                    onClick={() => setShowPassword(v => !v)}
                    aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                    edge="end"
                    size="small"
                  >
                    {showPassword
                      ? <VisibilityOffIcon sx={{ fontSize: 18 }} />
                      : <VisibilityIcon sx={{ fontSize: 18 }} />
                    }
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        <Button
          type="submit"
          variant="contained"
          fullWidth
          disabled={isLoading}
          sx={styles.btnPrimary}
        >
          {isLoading
            ? <CircularProgress size={18} sx={{ color: '#ffffff' }} />
            : 'ENTRAR'
          }
        </Button>

        <Button
          type="button"
          variant="outlined"
          fullWidth
          onClick={handleSSO}
          sx={styles.btnSecondary}
        >
          ENTRAR COM SSO
        </Button>
      </Box>
    </Box>
  )
}
