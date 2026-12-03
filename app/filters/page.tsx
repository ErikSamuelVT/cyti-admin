'use client';
import { Grid } from '@mui/material';
import { useState } from 'react';

import FilterForm from '../ui/forms/filterForm';
import FilterTable from '../ui/table/filterTable';

export default function FilterPage() {
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');

  return (
    <Grid container>
      <Grid size={{ xs: 12, md: 4 }} className="p-4">
        <FilterForm
          startDate={startDate}
          endDate={endDate}
          setStartDate={setStartDate}
          setEndDate={setEndDate}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 8 }} className="p-4">
        <FilterTable />
      </Grid>
    </Grid>
  );
}
