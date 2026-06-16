import {
  Box,
  Button,
  Dialog,
  TextField,
  Typography,
} from '@mui/material'
import { settingsModalStyles as styles } from './SettingsModal.styles'

export type SettingsModalField = {
  id: string
  label: string
  value?: string
  placeholder?: string
}

export type SettingsModalEditLink = {
  id: string
  label: string
  onClick?: () => void
}

export type SettingsModalProps = {
  open: boolean
  onClose: () => void
  title: string
  fields: SettingsModalField[]
  editLinks?: SettingsModalEditLink[]
  closeLabel?: string
  onFieldChange?: (fieldId: string, value: string) => void
}

export function SettingsModal({
  open,
  onClose,
  title,
  fields,
  editLinks = [],
  closeLabel = 'FECHAR',
  onFieldChange,
}: SettingsModalProps) {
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

      <Box sx={styles.fieldsGrid}>
        {fields.map(field => (
          <TextField
            key={field.id}
            id={field.id}
            label={field.label}
            value={field.value ?? ''}
            placeholder={field.placeholder ?? 'Value'}
            size="small"
            fullWidth
            variant="outlined"
            sx={styles.field}
            onChange={e => onFieldChange?.(field.id, e.target.value)}
            slotProps={{
              inputLabel: { shrink: true },
            }}
          />
        ))}
      </Box>

      {editLinks.length > 0 && (
        <Box sx={styles.editLinks}>
          {editLinks.map(link => (
            <Button
              key={link.id}
              type="button"
              onClick={link.onClick}
              sx={styles.editLink}
            >
              {link.label}
            </Button>
          ))}
        </Box>
      )}

      <Box sx={styles.footer}>
        <Button
          type="button"
          variant="outlined"
          onClick={onClose}
          sx={styles.closeButton}
        >
          {closeLabel}
        </Button>
      </Box>
    </Dialog>
  )
}
