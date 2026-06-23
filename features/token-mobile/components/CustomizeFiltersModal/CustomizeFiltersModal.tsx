import { useEffect, useState } from 'react'
import {
  Box,
  Button,
  Checkbox,
  Dialog,
  FormControlLabel,
  Typography,
} from '@mui/material'
import { customizeFiltersModalStyles as styles } from './CustomizeFiltersModal.styles'

export type CustomizeFilterOption = {
  id: string
  label: string
}

export type CustomizeFiltersModalProps = {
  open: boolean
  options: readonly CustomizeFilterOption[]
  selectedFilterIds: string[]
  onClose: () => void
  onConfirm: (selectedFilterIds: string[]) => void
  title?: string
  description?: string
  confirmLabel?: string
  cancelLabel?: string
}

export function CustomizeFiltersModal({
  open,
  options,
  selectedFilterIds,
  onClose,
  onConfirm,
  title = 'Personalizar filtros',
  description = 'Selecione os filtros que deseja ativar:',
  confirmLabel = 'CONFIRMAR',
  cancelLabel = 'CANCELAR',
}: CustomizeFiltersModalProps) {
  const [draftSelectedIds, setDraftSelectedIds] = useState<string[]>(selectedFilterIds)

  useEffect(() => {
    if (open) {
      setDraftSelectedIds(selectedFilterIds)
    }
  }, [open, selectedFilterIds])

  function handleDialogClose(
    _event: object,
    _reason: 'backdropClick' | 'escapeKeyDown',
  ) {
    onClose()
  }

  function handleToggle(optionId: string) {
    setDraftSelectedIds(current =>
      current.includes(optionId)
        ? current.filter(id => id !== optionId)
        : [...current, optionId],
    )
  }

  function handleConfirm() {
    onConfirm(
      options
        .filter(option => draftSelectedIds.includes(option.id))
        .map(option => option.id),
    )
  }

  return (
    <Dialog
      open={open}
      onClose={handleDialogClose}
      slotProps={{
        backdrop: { sx: styles.backdrop },
        paper: { sx: styles.paper },
      }}
    >
      <Typography sx={styles.title}>{title}</Typography>

      <Typography sx={styles.description}>{description}</Typography>

      <Box sx={styles.optionsGrid}>
        {options.map(option => (
          <FormControlLabel
            key={option.id}
            sx={styles.option}
            control={(
              <Checkbox
                checked={draftSelectedIds.includes(option.id)}
                onChange={() => handleToggle(option.id)}
                size="small"
                sx={styles.checkbox}
              />
            )}
            label={option.label}
          />
        ))}
      </Box>

      <Box sx={styles.actions}>
        <Button
          type="button"
          variant="contained"
          onClick={handleConfirm}
          sx={styles.btnConfirm}
        >
          {confirmLabel}
        </Button>
        <Button
          type="button"
          variant="outlined"
          onClick={onClose}
          sx={styles.btnCancel}
        >
          {cancelLabel}
        </Button>
      </Box>
    </Dialog>
  )
}
