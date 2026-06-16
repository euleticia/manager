import type { ConfirmSettingsModalProps } from '../../../shared/components/modal/ConfirmSettingsModal'
import type { SettingsModalEditLink, SettingsModalField } from '../../../shared/components/modal/SettingsModal'

export const tokenMobileSettingsFields: SettingsModalField[] = [
  { id: 'refresh-time', label: 'Tempo para Refresh', placeholder: 'Value' },
  { id: 'token-size', label: 'Tamanho do Token (dígitos)', placeholder: 'Value' },
  { id: 'config-1', label: 'Configuração 1', placeholder: 'Value' },
  { id: 'config-2', label: 'Configuração 2', placeholder: 'Value' },
]

export const TOKEN_MOBILE_SETTINGS_MODAL_TITLE = 'Configurações Token Mobile'

export type TokenMobileConfigId = 'config-1' | 'config-2'

type ConfirmConfigContent = Pick<
  ConfirmSettingsModalProps,
  'description' | 'field' | 'confirmQuestion'
>

export const tokenMobileConfirmConfigs: Record<TokenMobileConfigId, ConfirmConfigContent> = {
  'config-1': {
    description:
      'A [Configuração 1] é responsável por modificar o xxxxxx xxxxxx e causa alterações em xxxxxx xxxxxx xxxxxx xxxxxxxxxxxxxxx',
    field: {
      label: 'Configuração 1',
      placeholder: 'Value',
    },
    confirmQuestion: 'Deseja alterar [configuração 1]?',
  },
  'config-2': {
    description:
      'A [Configuração 2] é responsável por modificar o xxxxxx xxxxxx e causa alterações em xxxxxx xxxxxx xxxxxx xxxxxxxxxxxxxxx',
    field: {
      label: 'Configuração 2',
      placeholder: 'Value',
    },
    confirmQuestion: 'Deseja alterar [configuração 2]?',
  },
}

export function getTokenMobileSettingsEditLinks(
  onEdit: (configId: TokenMobileConfigId) => void,
): SettingsModalEditLink[] {
  return [
    {
      id: 'edit-config-1',
      label: 'EDITAR CONFIGURAÇÃO 1',
      onClick: () => onEdit('config-1'),
    },
    {
      id: 'edit-config-2',
      label: 'EDITAR CONFIGURAÇÃO 2',
      onClick: () => onEdit('config-2'),
    },
  ]
}
