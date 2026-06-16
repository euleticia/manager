export type SidebarSubItem = {
  id: string
  label: string
}

export type SidebarMenuItem = {
  id: string
  label: string
  children?: SidebarSubItem[]
}

export const sidebarMenuItems: SidebarMenuItem[] = [
  {
    id: 'token-mobile',
    label: 'Token Mobile',
    children: [{ id: 'gerenciador', label: 'Gerenciador' }],
  },
  {
    id: 'ferramenta-02',
    label: 'Ferramenta 02',
    children: [],
  },
  {
    id: 'ferramenta-03',
    label: 'Ferramenta 03',
    children: [
      { id: 'opcao-a', label: 'opção A' },
      { id: 'opcao-b', label: 'opção B' },
      { id: 'opcao-c', label: 'opção C' },
    ],
  },
]
