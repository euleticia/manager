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
import { CustomizeFiltersModal } from '../../components/CustomizeFiltersModal/CustomizeFiltersModal'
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
const tokenMobileFilterOptions = [
  { id: 'cpf', label: 'CPF' },
  { id: 'status', label: 'Status' },
  { id: 'businessUnit', label: 'Unid. Negócio' },
  { id: 'createdFrom', label: 'Data de Criação: De' },
  { id: 'createdTo', label: 'Data de Criação: Até' },
  { id: 'justification', label: 'Justificativa' },
  { id: 'tokenId', label: 'Id token' },
  { id: 'masked', label: 'xxxxxxxxxx' },
] as const
type TokenMobileFilterId = (typeof tokenMobileFilterOptions)[number]['id']
const defaultTokenMobileFilterIds: TokenMobileFilterId[] = [
  'cpf',
  'status',
  'businessUnit',
  'createdFrom',
  'createdTo',
]

export function TokenMobileManagerPage() {
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [customizeFiltersOpen, setCustomizeFiltersOpen] = useState(false)
  const [activeFilterIds, setActiveFilterIds] = useState<TokenMobileFilterId[]>(
    defaultTokenMobileFilterIds,
  )
  const [confirmConfigId, setConfirmConfigId] = useState<TokenMobileConfigId | null>(null)
  const [searchPerformed, setSearchPerformed] = useState(false)
  const [historyTokenId, setHistoryTokenId] = useState<string | null>(null)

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

  function handleBackFromHistory() {
    setHistoryTokenId(null)
  }

  function isFilterActive(filterId: TokenMobileFilterId) {
    return activeFilterIds.includes(filterId)
  }

  function handleConfirmCustomizeFilters(selectedFilterIds: string[]) {
    setActiveFilterIds(selectedFilterIds as TokenMobileFilterId[])
    setCustomizeFiltersOpen(false)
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
            {isFilterActive('cpf') && (
              <TextField
                placeholder="Busca por CPF"
                size="small"
                fullWidth
                sx={styles.field}
              />
            )}

            {isFilterActive('status') && (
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
            )}

            {isFilterActive('businessUnit') && (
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
            )}

            {isFilterActive('createdFrom') && (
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
            )}

            {isFilterActive('createdTo') && (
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
            )}

            {isFilterActive('justification') && (
              <TextField
                placeholder="Busca por Justificativa"
                size="small"
                fullWidth
                sx={styles.field}
              />
            )}

            {isFilterActive('tokenId') && (
              <TextField
                placeholder="Busca por Id token"
                size="small"
                fullWidth
                sx={styles.field}
              />
            )}

            {isFilterActive('masked') && (
              <TextField
                placeholder="xxxxxxxxxx"
                size="small"
                fullWidth
                sx={styles.field}
              />
            )}
          </Box>

          <Box sx={styles.filtersActions}>
            <Box sx={styles.customizeFiltersRow}>
              <Button
                type="button"
                startIcon={<FilterListIcon sx={{ fontSize: 16 }} />}
                sx={styles.customizeFilters}
                onClick={() => setCustomizeFiltersOpen(true)}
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
          />
        )}
      </Box>

      <CustomizeFiltersModal
        open={customizeFiltersOpen}
        options={tokenMobileFilterOptions}
        selectedFilterIds={activeFilterIds}
        onClose={() => setCustomizeFiltersOpen(false)}
        onConfirm={handleConfirmCustomizeFilters}
      />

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
    </AppLayout>
  )
}
