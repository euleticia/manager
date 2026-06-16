import {
  Box,
  Button,
  Dialog,
  TextField,
  Typography,
} from '@mui/material'
import { confirmSettingsModalStyles as styles } from './ConfirmSettingsModal.styles'

export type ConfirmSettingsModalField = {
  label: string
  value?: string
  placeholder?: string
}

export type ConfirmSettingsModalProps = {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  attentionLabel?: string
  description: string
  field: ConfirmSettingsModalField
  confirmQuestion: string
  confirmLabel?: string
  cancelLabel?: string
  onFieldChange?: (value: string) => void
}

export function ConfirmSettingsModal({
  open,
  onClose,
  onConfirm,
  title,
  attentionLabel = 'ATENÇÃO:',
  description,
  field,
  confirmQuestion,
  confirmLabel = 'CONFIRMAR',
  cancelLabel = 'CANCELAR',
  onFieldChange,
}: ConfirmSettingsModalProps) {
  function handleDialogClose(
    _event: object,
    _reason: 'backdropClick' | 'escapeKeyDown',
  ) {
    onClose()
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

      <Typography sx={styles.attentionLabel}>{attentionLabel}</Typography>
      <Typography sx={styles.description}>{description}</Typography>

      <TextField
        label={field.label}
        value={field.value ?? ''}
        placeholder={field.placeholder ?? 'Value'}
        size="small"
        fullWidth
        variant="outlined"
        sx={styles.field}
        onChange={e => onFieldChange?.(e.target.value)}
        slotProps={{
          inputLabel: { shrink: true },
        }}
      />

      <Typography sx={styles.confirmQuestion}>{confirmQuestion}</Typography>

      <Box sx={styles.actions}>
        <Button
          type="button"
          variant="contained"
          onClick={onConfirm}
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
