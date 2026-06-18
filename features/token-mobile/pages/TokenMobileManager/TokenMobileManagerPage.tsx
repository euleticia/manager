import { useState } from 'react'
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined'
import FilterListIcon from '@mui/icons-material/FilterList'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined'
import {
  Box,
  Button,
  InputAdornment,
  MenuItem,
  TextField,
  Typography,
} from '@mui/material'
import { AppLayout } from '../../../../shared/components/layout/AppLayout'
import { ConfirmSettingsModal } from '../../../../shared/components/modal/ConfirmSettingsModal'
import { SettingsModal } from '../../../../shared/components/modal/SettingsModal'
import { TokenActionModal } from '../../components/TokenActionModal/TokenActionModal'
import { TokenResultsTable, type TokenResultRow } from '../../components/TokenResultsTable/TokenResultsTable'
import { TokenHistoryPage } from '../TokenHistory/TokenHistoryPage'
import {
  TOKEN_MOBILE_SETTINGS_MODAL_TITLE,
  getTokenMobileSettingsEditLinks,
  tokenMobileConfirmConfigs,
  tokenMobileSettingsFields,
  type TokenMobileConfigId,
} from '../../config/tokenMobileSettings.config'
import { tokenResultsMock } from '../../config/tokenResults.mock'
import { tokenMobileManagerStyles as styles } from './TokenMobileManagerPage.styles'

const statusOptions = ['Ativo', 'Inativo', 'Pendente']
const businessUnitOptions = ['Unidade A', 'Unidade B', 'Unidade C']

type TokenActionType = 'block' | 'unblock'

type TokenActionState = {
  type: TokenActionType
  row: TokenResultRow
}

const tokenActionReasons = [
  { value: 'security-suspect', label: 'Suspeita de segurança' },
  { value: 'user-request', label: 'Solicitação do usuário' },
  { value: 'operational-adjustment', label: 'Ajuste operacional' },
  { value: 'other', label: 'Outros' },
]

const tokenActionContent = {
  block: {
    title: 'Bloquear token',
    getSubtitle: (tokenId: string) => `Você deseja bloquear o token Id ${tokenId} ?`,
  },
  unblock: {
    title: 'Desbloquear token',
    getSubtitle: (tokenId: string) => `Você deseja desbloquear o token Id ${tokenId} ?`,
  },
} satisfies Record<TokenActionType, {
  title: string
  getSubtitle: (tokenId: string) => string
}>

export function TokenMobileManagerPage() {
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [confirmConfigId, setConfirmConfigId] = useState<TokenMobileConfigId | null>(null)
  const [searchPerformed, setSearchPerformed] = useState(false)
  const [historyTokenId, setHistoryTokenId] = useState<string | null>(null)
  const [tokenAction, setTokenAction] = useState<TokenActionState | null>(null)
  const [tokenActionReason, setTokenActionReason] = useState('')
  const [tokenActionComment, setTokenActionComment] = useState('')

  function handleSearch() {
    // TODO: substituir o mock pela chamada à API com os filtros
    setSearchPerformed(true)
  }

  function handleClearFilters() {
    setSearchPerformed(false)
    setHistoryTokenId(null)
  }

  function handleOpenHistory(row: TokenResultRow) {
    setHistoryTokenId(row.id)
  }

  function handleOpenTokenAction(type: TokenActionType, row: TokenResultRow) {
    setTokenAction({ type, row })
    setTokenActionReason('')
    setTokenActionComment('')
  }

  function handleCloseTokenAction() {
    setTokenAction(null)
    setTokenActionReason('')
    setTokenActionComment('')
  }

  function handleConfirmTokenAction() {
    if (!tokenActionReason) {
      return
    }

    // TODO: integrar com API de bloqueio/desbloqueio usando tokenAction e justificativa
    handleCloseTokenAction()
  }

  function handleBackFromHistory() {
    setHistoryTokenId(null)
  }

  if (historyTokenId) {
    return (
      <TokenHistoryPage
        tokenId={historyTokenId}
        onBack={handleBackFromHistory}
      />
    )
  }

  const activeConfirmConfig = confirmConfigId
    ? tokenMobileConfirmConfigs[confirmConfigId]
    : null
  const activeTokenActionContent = tokenAction
    ? tokenActionContent[tokenAction.type]
    : null

  function handleOpenConfirm(configId: TokenMobileConfigId) {
    setConfirmConfigId(configId)
  }

  function handleCloseConfirm() {
    setConfirmConfigId(null)
  }

  function handleConfirmConfig() {
    // TODO: integrar com API de persistência
    handleCloseConfirm()
  }

  return (
    <AppLayout>
      <Box sx={styles.page}>
        <Box sx={styles.pageHeaderRow}>
          <Typography sx={styles.pageTitle}>Gerenciador Token Mobile</Typography>

          <Button
            type="button"
            startIcon={<SettingsOutlinedIcon sx={styles.settingsIcon} />}
            sx={styles.settingsAction}
            onClick={() => setSettingsOpen(true)}
          >
            CONFIGURAÇÕES
          </Button>
        </Box>

        <Box sx={styles.filtersSection}>
          <Box sx={styles.filtersGrid}>
            <TextField
              placeholder="Busca por CPF"
              size="small"
              fullWidth
              sx={styles.field}
            />

            <TextField
              select
              size="small"
              fullWidth
              defaultValue=""
              sx={styles.field}
              slotProps={{
                select: {
                  IconComponent: KeyboardArrowDownIcon,
                  displayEmpty: true,
                  renderValue: (selected: unknown) =>
                    selected
                      ? String(selected)
                      : (
                        <Box component="span" sx={{ color: '#8a8a8a', fontSize: 13 }}>
                          Busca por Status
                        </Box>
                      ),
                },
              }}
            >
              <MenuItem value="" disabled sx={{ display: 'none' }}>
                Busca por Status
              </MenuItem>
              {statusOptions.map(option => (
                <MenuItem key={option} value={option}>{option}</MenuItem>
              ))}
            </TextField>

            <TextField
              select
              size="small"
              fullWidth
              defaultValue=""
              sx={styles.field}
              slotProps={{
                select: {
                  IconComponent: KeyboardArrowDownIcon,
                  displayEmpty: true,
                  renderValue: (selected: unknown) =>
                    selected
                      ? String(selected)
                      : (
                        <Box component="span" sx={{ color: '#8a8a8a', fontSize: 13 }}>
                          Busca por Unid. Negócio
                        </Box>
                      ),
                },
              }}
            >
              <MenuItem value="" disabled sx={{ display: 'none' }}>
                Busca por Unid. Negócio
              </MenuItem>
              {businessUnitOptions.map(option => (
                <MenuItem key={option} value={option}>{option}</MenuItem>
              ))}
            </TextField>

            <TextField
              placeholder="Data de Criação: De"
              size="small"
              fullWidth
              sx={styles.field}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <CalendarTodayOutlinedIcon sx={{ fontSize: 16, color: '#666666' }} />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <TextField
              placeholder="Data de Criação: Até"
              size="small"
              fullWidth
              sx={styles.field}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <CalendarTodayOutlinedIcon sx={{ fontSize: 16, color: '#666666' }} />
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Box>

          <Box sx={styles.filtersActions}>
            <Box sx={styles.customizeFiltersRow}>
              <Button
                type="button"
                startIcon={<FilterListIcon sx={{ fontSize: 16 }} />}
                sx={styles.customizeFilters}
              >
                PERSONALIZAR FILTROS
              </Button>
            </Box>

            <Box sx={styles.actions}>
              <Button variant="contained" sx={styles.btnPrimary} onClick={handleSearch}>
                BUSCAR
              </Button>
              <Button variant="outlined" sx={styles.btnSecondary} onClick={handleClearFilters}>
                LIMPAR FILTROS
              </Button>
            </Box>
          </Box>
        </Box>

        {searchPerformed && (
          <TokenResultsTable
            rows={tokenResultsMock}
            onHistory={handleOpenHistory}
            onBlock={row => handleOpenTokenAction('block', row)}
            onUnblock={row => handleOpenTokenAction('unblock', row)}
          />
        )}
      </Box>

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        title={TOKEN_MOBILE_SETTINGS_MODAL_TITLE}
        fields={tokenMobileSettingsFields}
        editLinks={getTokenMobileSettingsEditLinks(handleOpenConfirm)}
      />

      {activeConfirmConfig && (
        <ConfirmSettingsModal
          open={Boolean(confirmConfigId)}
          onClose={handleCloseConfirm}
          onConfirm={handleConfirmConfig}
          title={TOKEN_MOBILE_SETTINGS_MODAL_TITLE}
          description={activeConfirmConfig.description}
          field={activeConfirmConfig.field}
          confirmQuestion={activeConfirmConfig.confirmQuestion}
        />
      )}

      {tokenAction && activeTokenActionContent && (
        <TokenActionModal
          open={Boolean(tokenAction)}
          title={activeTokenActionContent.title}
          subtitle={activeTokenActionContent.getSubtitle(tokenAction.row.id)}
          reasons={tokenActionReasons}
          selectedReason={tokenActionReason}
          comment={tokenActionComment}
          onClose={handleCloseTokenAction}
          onConfirm={handleConfirmTokenAction}
          onReasonChange={setTokenActionReason}
          onCommentChange={setTokenActionComment}
        />
      )}
    </AppLayout>
  )
}
