'use client';
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableFooter,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
} from '@mui/material';
import { Fragment, useState } from 'react';

import { useFilterStore } from '@/app/store/filterStore';

export default function FilterTable() {
  const { filter } = useFilterStore();
  const rowsPerPage = 5;
  const [page, setPage] = useState(0);
  const headers = ['Fecha', 'Operador', 'Unidad', 'Destino'];

  const handleChangePage = (event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => {
    setPage(newPage);
  };

  const paginatedRows = filter.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <>
      {filter.length === 0 && (
        <Box className="flex justify-center items-center rounded-lg shadow-lg min-h-[300]">
          <Typography variant="body1" className="mt-10 text-gray-500">
            No hay registros disponibles
          </Typography>
        </Box>
      )}

      <TableContainer
        component={Paper}
        className={`${filter.length === 0 && 'hidden'} mt-5`}
        sx={{ minHeight: 370, display: 'flex', flexDirection: 'column' }}
      >
        <Table aria-label="simple table" sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          {filter.length > 0 && (
            <TableHead sx={{ display: 'table', width: '100%', tableLayout: 'fixed' }}>
              <TableRow sx={{ display: 'table-row' }}>
                {headers.map((header) => (
                  <TableCell key={header} align="center" className="text-2xl">
                    {header}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
          )}
          <TableBody
            sx={{
              display: 'flex',
              flexDirection: 'column',
              flex: 1,
              '& .MuiTableRow-root': { display: 'flex', width: '100%' },
              '& .MuiTableCell-root': {
                display: 'flex',
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
              },
            }}
          >
            {paginatedRows.map((item) => {
              return (
                <TableRow key={item.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                  <TableCell align="center">{item.date}</TableCell>
                  <TableCell align="center">{item.operator}</TableCell>
                  <TableCell align="center">{item.unit}</TableCell>
                  <TableCell align="center">{item.destiny}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
          <TableFooter sx={{ display: 'table', width: '100%', tableLayout: 'fixed' }}>
            <TableRow sx={{ display: 'table-row' }}>
              <TablePagination
                rowsPerPageOptions={[]}
                count={filter.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
              />
            </TableRow>
          </TableFooter>
        </Table>
      </TableContainer>
    </>
  );
}
