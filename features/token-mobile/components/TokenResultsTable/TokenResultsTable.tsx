import { useState } from 'react'
import BlockOutlinedIcon from '@mui/icons-material/BlockOutlined'
import CheckIcon from '@mui/icons-material/Check'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import {
  Box,
  Button,
  Chip,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
} from '@mui/material'
import { getStatusChipSx, tokenResultsTableStyles as styles } from './TokenResultsTable.styles'

export type TokenStatus = 'Ativo' | 'Revogado' | 'Bloqueado'

export type TokenResultRow = {
  id: string
  cpf: string
  lastChange: string
  businessUnit: string
  status: TokenStatus
}

export type TokenResultsTableProps = {
  rows: TokenResultRow[]
  onHistory?: (row: TokenResultRow) => void
  onBlock?: (row: TokenResultRow) => void
  onUnblock?: (row: TokenResultRow) => void
  onDelete?: (row: TokenResultRow) => void
}

export function TokenResultsTable({
  rows,
  onHistory,
  onBlock,
  onUnblock,
  onDelete,
}: TokenResultsTableProps) {
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const paginatedRows = rows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  )

  return (
    <Box sx={styles.section}>
      <Typography sx={styles.sectionTitle}>Resultados da Busca</Typography>

      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={styles.headCell}>Id</TableCell>
              <TableCell sx={styles.headCell}>CPF</TableCell>
              <TableCell sx={styles.headCell}>Última Alteração</TableCell>
              <TableCell sx={styles.headCell}>Unidade de Negócio</TableCell>
              <TableCell sx={styles.headCell}>Status</TableCell>
              <TableCell sx={styles.headCell}>Ações</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedRows.map(row => (
              <TableRow key={row.id}>
                <TableCell sx={styles.bodyCell}>{row.id}</TableCell>
                <TableCell sx={styles.bodyCell}>{row.cpf}</TableCell>
                <TableCell sx={styles.bodyCell}>{row.lastChange}</TableCell>
                <TableCell sx={styles.bodyCell}>{row.businessUnit}</TableCell>
                <TableCell sx={styles.bodyCell}>
                  <Chip
                    label={row.status}
                    size="small"
                    sx={getStatusChipSx(row.status)}
                  />
                </TableCell>
                <TableCell sx={styles.bodyCell}>
                  <Box sx={styles.actionsCell}>
                    <Button
                      type="button"
                      sx={styles.historyLink}
                      onClick={() => onHistory?.(row)}
                    >
                      HISTÓRICO
                    </Button>

                    {row.status === 'Ativo' && (
                      <IconButton
                        type="button"
                        aria-label="Bloquear token"
                        sx={styles.actionIconButton}
                        onClick={() => onBlock?.(row)}
                      >
                        <BlockOutlinedIcon sx={styles.actionIcon} />
                      </IconButton>
                    )}

                    {row.status === 'Bloqueado' && (
                      <IconButton
                        type="button"
                        aria-label="Desbloquear token"
                        sx={styles.actionIconButton}
                        onClick={() => onUnblock?.(row)}
                      >
                        <CheckIcon sx={styles.actionIcon} />
                      </IconButton>
                    )}

                    {row.status !== 'Revogado' && (
                      <IconButton
                        type="button"
                        aria-label="Revogar token"
                        sx={styles.actionIconButton}
                        onClick={() => onDelete?.(row)}
                      >
                        <DeleteOutlineIcon sx={styles.actionIcon} />
                      </IconButton>
                    )}
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={rows.length}
        page={page}
        onPageChange={(_event, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={event => {
          setRowsPerPage(parseInt(event.target.value, 10))
          setPage(0)
        }}
        rowsPerPageOptions={[5, 10, 25]}
        labelRowsPerPage="Linhas por página:"
        labelDisplayedRows={({ from, to, count }) => `${from}-${to} de ${count}`}
        sx={styles.pagination}
      />
    </Box>
  )
}
