import React from 'react';
import { Card, CardContent, Typography, Box, LinearProgress } from '@mui/material';
import { serviceBreakdown } from '@/data/mockData';

const ServiceBreakdown: React.FC = () => {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
          Service Breakdown
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Distribution by service type
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          {serviceBreakdown.map((service) => (
            <Box key={service.label}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  {service.label}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {service.value}%
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={service.value}
                sx={{
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  '& .MuiLinearProgress-bar': {
                    borderRadius: 4,
                    backgroundColor: service.color,
                  },
                }}
              />
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            mt: 3,
            p: 2,
            borderRadius: 2,
            backgroundColor: 'rgba(29, 185, 166, 0.1)',
            border: '1px solid rgba(29, 185, 166, 0.2)',
          }}
        >
          <Typography variant="body2" color="primary.main" sx={{ fontWeight: 500 }}>
            💡 Battery services are trending
          </Typography>
          <Typography variant="caption" color="text.secondary">
            35% increase compared to last month
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ServiceBreakdown;
