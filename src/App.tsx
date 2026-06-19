import { useState } from 'react'
import { Box, Button, Stack } from '@mui/material'
import { LoginPage, TokenMobileManagerPage } from '../index'

type DemoView = 'login' | 'manager'

export function App() {
  const [view, setView] = useState<DemoView>('login')

  return (
    <Box>
      <Stack
        direction="row"
        spacing={1}
        sx={{
          position: 'fixed',
          top: 12,
          right: 12,
          zIndex: 2000,
          bgcolor: '#ffffff',
          borderRadius: 1,
          boxShadow: 2,
          p: 0.5,
        }}
      >
        <Button
          size="small"
          variant={view === 'login' ? 'contained' : 'text'}
          onClick={() => setView('login')}
        >
          Login
        </Button>
        <Button
          size="small"
          variant={view === 'manager' ? 'contained' : 'text'}
          onClick={() => setView('manager')}
        >
          Token Mobile
        </Button>
      </Stack>

      {view === 'login' ? <LoginPage /> : <TokenMobileManagerPage />}
    </Box>
  )
}
