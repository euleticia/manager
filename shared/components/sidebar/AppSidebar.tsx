import { useState } from 'react'
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import CloseIcon from '@mui/icons-material/Close'
import ExpandLessIcon from '@mui/icons-material/ExpandLess'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import {
  Box,
  Collapse,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Typography,
} from '@mui/material'
import { appSidebarStyles as styles, getSubItemButtonSx } from './AppSidebar.styles'
import { sidebarMenuItems } from './sidebar.config'

type AppSidebarProps = {
  open: boolean
  onClose: () => void
}

export function AppSidebar({ open, onClose }: AppSidebarProps) {
  const [expandedIds, setExpandedIds] = useState<string[]>([
    'token-mobile',
    'ferramenta-03',
  ])
  const [activeItemId, setActiveItemId] = useState('opcao-b')

  function toggleSection(id: string) {
    setExpandedIds(prev =>
      prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id],
    )
  }

  function isExpanded(id: string) {
    return expandedIds.includes(id)
  }

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      slotProps={{ paper: { sx: styles.drawerPaper } }}
    >
      <Box sx={styles.root}>
        <Box sx={styles.header}>
          <Typography sx={styles.menuTitle}>Menu</Typography>
          <IconButton
            type="button"
            onClick={onClose}
            aria-label="Fechar menu"
            sx={styles.closeButton}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        <List sx={styles.menuList} disablePadding>
          {sidebarMenuItems.map(item => {
            const hasChildren = Boolean(item.children?.length)
            const expanded = isExpanded(item.id)

            return (
              <Box key={item.id}>
                <ListItemButton
                  sx={styles.sectionButton}
                  onClick={() => hasChildren && toggleSection(item.id)}
                >
                  <ListItemText
                    primary={item.label}
                    slotProps={{ primary: { sx: styles.sectionLabel } }}
                  />
                  {hasChildren && (expanded
                    ? <ExpandLessIcon sx={styles.chevron} />
                    : <ExpandMoreIcon sx={styles.chevron} />
                  )}
                </ListItemButton>

                {hasChildren && (
                  <Collapse in={expanded} timeout="auto" unmountOnExit>
                    <List disablePadding>
                      {item.children!.map(child => (
                        <ListItemButton
                          key={child.id}
                          sx={getSubItemButtonSx(activeItemId === child.id)}
                          onClick={() => setActiveItemId(child.id)}
                        >
                          <ListItemText
                            primary={child.label}
                            slotProps={{ primary: { sx: styles.subItemLabel } }}
                          />
                        </ListItemButton>
                      ))}
                    </List>
                  </Collapse>
                )}
              </Box>
            )
          })}
        </List>

        <Box sx={styles.userCard}>
          <AccountCircleOutlinedIcon sx={styles.userIcon} />
          <Box sx={styles.userInfo}>
            <Typography sx={styles.userTitle}>Usuário logado</Typography>
            <Typography sx={styles.userEmail}>nome@email.com</Typography>
          </Box>
          <Box sx={styles.logout}>
            <Typography component="button" type="button" sx={styles.logoutButton}>
              SAIR
            </Typography>
            <ChevronRightIcon sx={styles.logoutChevron} />
          </Box>
        </Box>
      </Box>
    </Drawer>
  )
}
