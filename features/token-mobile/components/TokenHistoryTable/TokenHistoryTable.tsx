import { useState } from 'react'
import {
  Box,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tooltip,
  Typography,
} from '@mui/material'
import {
  getHistoryStatusChipSx,
  type HistoryStatus,
  tokenHistoryTableStyles as styles,
} from './TokenHistoryTable.styles'

export type TokenHistoryRow = {
  id: string
  status: HistoryStatus
  changedAt: string
  user: string
  justification: string
  comment: string
}

export type TokenHistoryTableProps = {
  rows: TokenHistoryRow[]
}

const COMMENT_TRUNCATE_LENGTH = 48

function truncateComment(text: string) {
  if (text.length <= COMMENT_TRUNCATE_LENGTH) return text
  return `${text.slice(0, COMMENT_TRUNCATE_LENGTH)}...`
}

export function TokenHistoryTable({ rows }: TokenHistoryTableProps) {
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const paginatedRows = rows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  )

  return (
    <Box sx={styles.section}>
      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={styles.headCell}>Histórico Status</TableCell>
              <TableCell sx={styles.headCell}>Criação/Alteração</TableCell>
              <TableCell sx={styles.headCell}>Usuário</TableCell>
              <TableCell sx={styles.headCell}>Justificativa</TableCell>
              <TableCell sx={styles.headCell}>Comentário</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedRows.map(row => (
              <TableRow key={row.id}>
                <TableCell sx={styles.bodyCell}>
                  <Chip
                    label={row.status}
                    size="small"
                    sx={getHistoryStatusChipSx(row.status)}
                  />
                </TableCell>
                <TableCell sx={styles.bodyCell}>{row.changedAt}</TableCell>
                <TableCell sx={styles.bodyCell}>{row.user}</TableCell>
                <TableCell sx={styles.bodyCell}>{row.justification}</TableCell>
                <TableCell sx={styles.bodyCell}>
                  {row.comment ? (
                    <Tooltip title={row.comment} arrow placement="top">
                      <Typography component="span" sx={styles.commentText}>
                        {truncateComment(row.comment)}
                      </Typography>
                    </Tooltip>
                  ) : null}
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
