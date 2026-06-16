import { useState, type ReactNode } from 'react'
import { Box } from '@mui/material'
import { AppHeader } from '../header/AppHeader'
import { AppSidebar } from '../sidebar/AppSidebar'
import { appLayoutStyles as styles } from './AppLayout.styles'

type AppLayoutProps = {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <Box sx={styles.root}>
      <AppHeader onMenuClick={() => setSidebarOpen(true)} />
      <AppSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <Box component="main" sx={styles.main}>
        {children}
      </Box>
    </Box>
  )
}
