import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  AvatarGroup,
  Chip,
  LinearProgress,
} from '@mui/material';
import { providers } from '@/data/mockData';

const ProviderStatus: React.FC = () => {
  const available = providers.filter((p) => p.status === 'available');
  const busy = providers.filter((p) => p.status === 'busy');
  const offline = providers.filter((p) => p.status === 'offline');

  const total = providers.length;
  const availablePercent = (available.length / total) * 100;
  const busyPercent = (busy.length / total) * 100;

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
          Provider Status
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Real-time availability
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
          <Box
            sx={{
              flex: 1,
              p: 2,
              borderRadius: 2,
              backgroundColor: 'rgba(34, 197, 94, 0.1)',
              border: '1px solid rgba(34, 197, 94, 0.2)',
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#22c55e' }}>
              {available.length}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Available
            </Typography>
          </Box>
          <Box
            sx={{
              flex: 1,
              p: 2,
              borderRadius: 2,
              backgroundColor: 'rgba(245, 158, 11, 0.1)',
              border: '1px solid rgba(245, 158, 11, 0.2)',
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#f59e0b' }}>
              {busy.length}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Busy
            </Typography>
          </Box>
          <Box
            sx={{
              flex: 1,
              p: 2,
              borderRadius: 2,
              backgroundColor: 'rgba(100, 116, 139, 0.1)',
              border: '1px solid rgba(100, 116, 139, 0.2)',
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#64748b' }}>
              {offline.length}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Offline
            </Typography>
          </Box>
        </Box>

        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', mb: 1 }}>
            <Box sx={{ flex: availablePercent, height: 8, backgroundColor: '#22c55e', borderRadius: '4px 0 0 4px' }} />
            <Box sx={{ flex: busyPercent, height: 8, backgroundColor: '#f59e0b' }} />
            <Box sx={{ flex: 100 - availablePercent - busyPercent, height: 8, backgroundColor: '#64748b', borderRadius: '0 4px 4px 0' }} />
          </Box>
        </Box>

        <Box sx={{ mb: 3 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
            Available Providers
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <AvatarGroup max={5}>
              {available.map((provider) => (
                <Avatar
                  key={provider.id}
                  sx={{
                    width: 36,
                    height: 36,
                    backgroundColor: 'primary.main',
                    color: 'primary.contrastText',
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  {provider.name.split(' ').map((n) => n[0]).join('')}
                </Avatar>
              ))}
            </AvatarGroup>
            {available.length > 5 && (
              <Typography variant="caption" color="text.secondary">
                +{available.length - 5} more
              </Typography>
            )}
          </Box>
        </Box>

        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip label="Technicians: 4" size="small" sx={{ backgroundColor: 'rgba(29, 185, 166, 0.15)' }} />
          <Chip label="Tow Drivers: 2" size="small" sx={{ backgroundColor: 'rgba(14, 165, 233, 0.15)' }} />
          <Chip label="Washers: 1" size="small" sx={{ backgroundColor: 'rgba(139, 92, 246, 0.15)' }} />
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProviderStatus;
