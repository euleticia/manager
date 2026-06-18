import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import {
  Box,
  Button,
  Dialog,
  MenuItem,
  TextField,
  Typography,
} from '@mui/material'
import { tokenActionModalStyles as styles } from './TokenActionModal.styles'

export type TokenActionModalReason = {
  value: string
  label: string
}

export type TokenActionModalProps = {
  open: boolean
  title: string
  subtitle: string
  reasons: TokenActionModalReason[]
  selectedReason: string
  comment: string
  onClose: () => void
  onConfirm: () => void
  onReasonChange: (value: string) => void
  onCommentChange: (value: string) => void
  reasonLabel?: string
  reasonErrorText?: string
  commentPlaceholder?: string
  confirmLabel?: string
  cancelLabel?: string
}

export function TokenActionModal({
  open,
  title,
  subtitle,
  reasons,
  selectedReason,
  comment,
  onClose,
  onConfirm,
  onReasonChange,
  onCommentChange,
  reasonLabel = 'Selecione a justificativa',
  reasonErrorText = 'Justificativa é obrigatória',
  commentPlaceholder = 'Adicione um comentário (opcional)',
  confirmLabel = 'CONFIRMAR',
  cancelLabel = 'CANCELAR',
}: TokenActionModalProps) {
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
      <Typography sx={styles.subtitle}>{subtitle}</Typography>

      <TextField
        select
        required
        label={reasonLabel}
        value={selectedReason}
        size="small"
        fullWidth
        variant="outlined"
        error={!selectedReason}
        helperText={!selectedReason ? reasonErrorText : ' '}
        sx={styles.field}
        onChange={e => onReasonChange(e.target.value)}
        slotProps={{
          inputLabel: { shrink: true },
          select: {
            IconComponent: KeyboardArrowDownIcon,
            displayEmpty: true,
            renderValue: (selected: unknown) =>
              selected
                ? reasons.find(reason => reason.value === selected)?.label ?? String(selected)
                : (
                  <Box component="span" sx={styles.selectPlaceholder}>
                    {reasonLabel}
                  </Box>
                ),
          },
        }}
      >
        <MenuItem value="" disabled sx={{ display: 'none' }}>
          {reasonLabel}
        </MenuItem>
        {reasons.map(reason => (
          <MenuItem key={reason.value} value={reason.value}>
            {reason.label}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        value={comment}
        placeholder={commentPlaceholder}
        size="small"
        fullWidth
        multiline
        minRows={3}
        variant="outlined"
        sx={styles.commentField}
        onChange={e => onCommentChange(e.target.value)}
      />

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
