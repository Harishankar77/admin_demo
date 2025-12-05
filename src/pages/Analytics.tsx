import React from 'react';
import { Box, Typography, Card, CardContent, Select, MenuItem, FormControl } from '@mui/material';
import { LineChart } from '@mui/x-charts/LineChart';
import { PieChart } from '@mui/x-charts/PieChart';
import { BarChart } from '@mui/x-charts/BarChart';
import { revenueData, serviceBreakdown } from '@/data/mockData';

const Analytics: React.FC = () => {
  const metrics = [
    { label: 'Average Order Value', value: '₹1,245', change: '+8%', color: '#1db9a6' },
    { label: 'Customer Retention', value: '78%', change: '+5%', color: '#22c55e' },
    { label: 'Provider Utilization', value: '68%', change: '+12%', color: '#0ea5e9' },
    { label: 'First-time Resolution', value: '92%', change: '+3%', color: '#8b5cf6' },
    { label: 'Customer Satisfaction', value: '4.7/5', change: '+0.2', color: '#f59e0b' },
    { label: 'Cancellation Rate', value: '3.2%', change: '-1.5%', color: '#ef4444' },
  ];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box><Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>Analytics & Reports</Typography><Typography variant="body1" color="text.secondary">Detailed insights into your business performance</Typography></Box>
        <FormControl size="small" sx={{ minWidth: 150 }}><Select defaultValue="30days"><MenuItem value="7days">Last 7 Days</MenuItem><MenuItem value="30days">Last 30 Days</MenuItem><MenuItem value="90days">Last 90 Days</MenuItem><MenuItem value="year">This Year</MenuItem></Select></FormControl>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, gap: 3, mb: 3 }}>
        <Card><CardContent><Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>Revenue Trend</Typography><LineChart height={300} series={[{ data: revenueData.map((d) => d.revenue), label: 'Revenue (₹)', color: '#1db9a6', area: true }]} xAxis={[{ data: revenueData.map((d) => d.month), scaleType: 'point' }]} /></CardContent></Card>
        <Card><CardContent><Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>Service Distribution</Typography><PieChart height={250} series={[{ data: serviceBreakdown.map((item, index) => ({ id: index, value: item.value, label: item.label, color: item.color })), innerRadius: 60, paddingAngle: 2, cornerRadius: 4 }]} /></CardContent></Card>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 3 }}>
        <Card><CardContent><Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>Cases by Day of Week</Typography><BarChart height={250} series={[{ data: [45, 52, 48, 61, 55, 72, 68], color: '#0ea5e9' }]} xAxis={[{ data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], scaleType: 'band' }]} /></CardContent></Card>
        <Card><CardContent><Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>Response Time Distribution</Typography><BarChart height={250} series={[{ data: [15, 35, 28, 12, 10], label: 'Cases', color: '#1db9a6' }]} xAxis={[{ data: ['0-15 min', '15-30 min', '30-45 min', '45-60 min', '60+ min'], scaleType: 'band' }]} /></CardContent></Card>
      </Box>

      <Card><CardContent><Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>Key Performance Metrics</Typography><Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(3, 1fr)', lg: 'repeat(6, 1fr)' }, gap: 2 }}>{metrics.map((metric) => (<Box key={metric.label} sx={{ p: 2, borderRadius: 2, backgroundColor: 'rgba(255, 255, 255, 0.04)', textAlign: 'center' }}><Typography variant="h5" sx={{ fontWeight: 700, color: metric.color }}>{metric.value}</Typography><Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>{metric.label}</Typography><Typography variant="caption" sx={{ color: metric.change.startsWith('+') ? '#22c55e' : '#ef4444' }}>{metric.change}</Typography></Box>))}</Box></CardContent></Card>
    </Box>
  );
};

export default Analytics;
