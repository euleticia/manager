import { SxProps, Theme } from '@mui/material'

export const appSidebarStyles = {
  drawerPaper: {
    width: 300,
    boxSizing: 'border-box',
    border: 'none',
    boxShadow: '2px 0 12px rgba(16, 24, 40, 0.08)',
  },
  root: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    bgcolor: '#ffffff',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    px: 2,
    py: 1.5,
    borderBottom: '1px solid #ececec',
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: 600,
    color: '#111111',
  },
  closeButton: {
    color: '#111111',
  },
  menuList: {
    flex: 1,
    overflowY: 'auto',
    py: 1,
  },
  sectionButton: {
    px: 2,
    py: 1,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: 600,
    color: '#111111',
  },
  chevron: {
    fontSize: 18,
    color: '#666666',
  },
  subItemButton: {
    pl: 4,
    py: 0.75,
    mx: 1,
    borderRadius: 1,
  },
  subItemButtonActive: {
    bgcolor: '#f0f0f0',
  },
  subItemLabel: {
    fontSize: 13,
    fontWeight: 400,
    color: '#333333',
  },
  userCard: {
    m: 2,
    p: 1.5,
    display: 'flex',
    alignItems: 'center',
    gap: 1,
    border: '1px solid #ececec',
    borderRadius: 1.5,
    bgcolor: '#fafafa',
  },
  userIcon: {
    fontSize: 34,
    color: '#666666',
  },
  userInfo: {
    flex: 1,
    minWidth: 0,
  },
  userTitle: {
    fontSize: 12,
    fontWeight: 600,
    color: '#111111',
    lineHeight: 1.2,
  },
  userEmail: {
    fontSize: 11,
    color: '#666666',
    lineHeight: 1.2,
    wordBreak: 'break-all',
  },
  logout: {
    display: 'flex',
    alignItems: 'center',
    gap: 0.25,
  },
  logoutButton: {
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    p: 0,
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.04em',
    textDecoration: 'underline',
    color: '#111111',
  },
  logoutChevron: {
    fontSize: 16,
    color: '#111111',
  },
} satisfies Record<string, SxProps<Theme>>

export function getSubItemButtonSx(isActive: boolean): SxProps<Theme> {
  if (!isActive) return appSidebarStyles.subItemButton

  return [
    appSidebarStyles.subItemButton,
    appSidebarStyles.subItemButtonActive,
  ] as SxProps<Theme>
}
