import React from 'react';
import { Box, Typography } from '@mui/material';
import { Assignment, PlayArrow, CurrencyRupee, AccessTime } from '@mui/icons-material';
import StatCard from '@/components/dashboard/StatCard';
import ActiveCasesList from '@/components/dashboard/ActiveCasesList';
import RevenueChart from '@/components/dashboard/RevenueChart';
import ServiceBreakdown from '@/components/dashboard/ServiceBreakdown';
import ProviderStatus from '@/components/dashboard/ProviderStatus';
import { dashboardStats, cases } from '@/data/mockData';

const Dashboard: React.FC = () => {
  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>Dashboard</Typography>
        <Typography variant="body1" color="text.secondary">Welcome back! Here's what's happening with your business today.</Typography>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }, gap: 3, mb: 3 }}>
        <StatCard title="Total Cases" value={dashboardStats.totalCases.toLocaleString()} subtitle="All time" icon={<Assignment sx={{ fontSize: 28 }} />} trend={12} color="primary" />
        <StatCard title="Active Cases" value={dashboardStats.activeCases} subtitle="In progress now" icon={<PlayArrow sx={{ fontSize: 28 }} />} color="warning" />
        <StatCard title="Today's Revenue" value={`₹${(dashboardStats.todayRevenue / 1000).toFixed(1)}K`} subtitle={`${dashboardStats.completedToday} completed`} icon={<CurrencyRupee sx={{ fontSize: 28 }} />} trend={8} color="success" />
        <StatCard title="Avg Response Time" value={`${dashboardStats.avgResponseTime} min`} subtitle={`${dashboardStats.successRate}% success rate`} icon={<AccessTime sx={{ fontSize: 28 }} />} trend={-5} color="info" />
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, gap: 3 }}>
        <RevenueChart />
        <ServiceBreakdown />
        <ActiveCasesList cases={cases} />
        <ProviderStatus />
      </Box>
    </Box>
  );
};

export default Dashboard;
