'use client';
import { Box, Button, SelectChangeEvent } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';
import dayjs from 'dayjs';
import { useState } from 'react';

import { operators } from '@/app/lib/constants';
import { filterByDateRange } from '@/app/lib/dateUtils';
import { useFilterStore } from '@/app/store/filterStore';
import { useLogStore } from '@/app/store/logStore';

import SelectElement from '../select/select';

type FilterFormProps = {
  startDate: string;
  endDate: string;
  setStartDate: (value: string) => void;
  setEndDate: (value: string) => void;
};

export default function FilterForm({
  startDate,
  endDate,
  setStartDate,
  setEndDate,
}: FilterFormProps) {
  const { records } = useLogStore();
  const { addFilter } = useFilterStore();
  const [operator, setOperator] = useState<string>('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (operator === '') {
      const filteredRecords = filterByDateRange(records, startDate, endDate);
      addFilter(filteredRecords);
    } else {
      const filteredRecords = filterByDateRange(records, startDate, endDate).filter(
        (record) => record.operator === operator,
      );
      addFilter(filteredRecords);
    }
  };

  const resetFilters = () => {
    setStartDate('');
    setEndDate('');
    setOperator('');
    addFilter([]);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Box display="flex" flexDirection="column" gap={2}>
        <DatePicker
          name="startDate"
          label="Fecha inicial"
          value={startDate ? dayjs(startDate, 'YYYY/MM/DD') : null}
          onChange={(value) => setStartDate(value?.format('YYYY/MM/DD') || '')}
        />
        <DatePicker
          name="endDate"
          label="Fecha final"
          value={endDate ? dayjs(endDate, 'YYYY/MM/DD') : null}
          onChange={(value) => setEndDate(value?.format('YYYY/MM/DD') || '')}
        />
        <SelectElement
          id="operator"
          name="operator"
          label="Operador"
          value={operator}
          onChange={(e) => setOperator(e.target.value)}
          elements={operators}
        />
        <Button variant="contained" type="submit">
          Filtrar
        </Button>
        <Button variant="outlined" size="small" color="primary" onClick={resetFilters}>
          Borrar filtros
        </Button>
      </Box>
    </form>
  );
}
