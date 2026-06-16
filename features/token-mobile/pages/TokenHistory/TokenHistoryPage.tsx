import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import { Box, Button, Typography } from '@mui/material'
import { AppLayout } from '../../../../shared/components/layout/AppLayout'
import { TokenHistoryTable } from '../../components/TokenHistoryTable/TokenHistoryTable'
import { getTokenHistoryMock } from '../../config/tokenHistory.mock'
import { tokenHistoryPageStyles as styles } from './TokenHistoryPage.styles'

export type TokenHistoryPageProps = {
  tokenId: string
  onBack: () => void
}

export function TokenHistoryPage({ tokenId, onBack }: TokenHistoryPageProps) {
  const historyRows = getTokenHistoryMock(tokenId)

  return (
    <AppLayout>
      <Box sx={styles.page}>
        <Typography sx={styles.pageTitle}>
          Histórico token Id {tokenId}
        </Typography>

        <Button
          type="button"
          startIcon={<ChevronLeftIcon sx={styles.backIcon} />}
          onClick={onBack}
          sx={styles.backLink}
        >
          VOLTAR PARA RESULTADOS DA BUSCA
        </Button>

        <TokenHistoryTable rows={historyRows} />
      </Box>
    </AppLayout>
  )
}
