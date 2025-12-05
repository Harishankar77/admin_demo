import React from 'react';
import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import { BarChart } from '@mui/x-charts/BarChart';
import { revenueData } from '@/data/mockData';

const RevenueChart: React.FC = () => {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Revenue Overview
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Last 6 months performance
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Chip label="Revenue" size="small" sx={{ backgroundColor: 'rgba(29, 185, 166, 0.15)', color: '#1db9a6' }} />
            <Chip label="Cases" size="small" sx={{ backgroundColor: 'rgba(14, 165, 233, 0.15)', color: '#0ea5e9' }} />
          </Box>
        </Box>
        <BarChart
          height={280}
          series={[
            {
              data: revenueData.map((d) => d.revenue / 1000),
              label: 'Revenue (₹K)',
              color: '#1db9a6',
            },
            {
              data: revenueData.map((d) => d.cases * 100),
              label: 'Cases (×100)',
              color: '#0ea5e9',
            },
          ]}
          xAxis={[
            {
              data: revenueData.map((d) => d.month),
              scaleType: 'band',
            },
          ]}
          sx={{
            '& .MuiChartsAxis-tickLabel': {
              fill: '#94a3b8',
            },
            '& .MuiChartsAxis-line': {
              stroke: '#334155',
            },
            '& .MuiChartsLegend-label': {
              fill: '#94a3b8',
            },
          }}
        />
      </CardContent>
    </Card>
  );
};

export default RevenueChart;
