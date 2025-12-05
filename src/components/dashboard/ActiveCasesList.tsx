import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Avatar,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider,
} from '@mui/material';
import {
  MoreVert,
  DirectionsCar,
  TwoWheeler,
  LocalShipping,
  LocationOn,
} from '@mui/icons-material';
import { Case } from '@/types';

interface ActiveCasesListProps {
  cases: Case[];
}

const statusColors: Record<string, { bg: string; color: string }> = {
  pending: { bg: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b' },
  assigned: { bg: 'rgba(14, 165, 233, 0.15)', color: '#0ea5e9' },
  in_progress: { bg: 'rgba(29, 185, 166, 0.15)', color: '#1db9a6' },
  completed: { bg: 'rgba(34, 197, 94, 0.15)', color: '#22c55e' },
  cancelled: { bg: 'rgba(239, 68, 68, 0.15)', color: '#ef4444' },
};

const vehicleIcons: Record<string, React.ReactNode> = {
  car: <DirectionsCar />,
  suv: <DirectionsCar />,
  bike: <TwoWheeler />,
  truck: <LocalShipping />,
};

const ActiveCasesList: React.FC<ActiveCasesListProps> = ({ cases }) => {
  const activeCases = cases.filter(
    (c) => c.status === 'pending' || c.status === 'assigned' || c.status === 'in_progress'
  );

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: 0 }}>
        <Box sx={{ p: 2.5, pb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Active Cases
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {activeCases.length} cases in progress
            </Typography>
          </Box>
          <Chip
            label="View All"
            size="small"
            clickable
            sx={{
              backgroundColor: 'rgba(29, 185, 166, 0.15)',
              color: 'primary.main',
              '&:hover': { backgroundColor: 'rgba(29, 185, 166, 0.25)' },
            }}
          />
        </Box>
        <Divider />
        <List sx={{ py: 0 }}>
          {activeCases.slice(0, 5).map((caseItem, index) => {
            const status = statusColors[caseItem.status];
            return (
              <React.Fragment key={caseItem.id}>
                <ListItem
                  sx={{
                    py: 2,
                    px: 2.5,
                    '&:hover': { backgroundColor: 'action.hover' },
                  }}
                  secondaryAction={
                    <IconButton edge="end" size="small">
                      <MoreVert />
                    </IconButton>
                  }
                >
                  <ListItemAvatar>
                    <Avatar
                      sx={{
                        backgroundColor: 'rgba(29, 185, 166, 0.15)',
                        color: 'primary.main',
                      }}
                    >
                      {vehicleIcons[caseItem.vehicleType] || <DirectionsCar />}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {caseItem.serviceType}
                        </Typography>
                        <Chip
                          label={caseItem.status.replace('_', ' ')}
                          size="small"
                          sx={{
                            height: 20,
                            fontSize: 10,
                            textTransform: 'capitalize',
                            backgroundColor: status.bg,
                            color: status.color,
                          }}
                        />
                      </Box>
                    }
                    secondary={
                      <Box>
                        <Typography variant="body2" color="text.secondary" sx={{ fontSize: 13 }}>
                          {caseItem.customerName} • {caseItem.vehicleNumber}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
                          <LocationOn sx={{ fontSize: 14, color: 'text.disabled' }} />
                          <Typography variant="caption" color="text.disabled">
                            {caseItem.location}
                          </Typography>
                        </Box>
                      </Box>
                    }
                  />
                  <Typography
                    variant="subtitle2"
                    sx={{ fontWeight: 600, color: 'primary.main', mr: 4 }}
                  >
                    ₹{caseItem.amount}
                  </Typography>
                </ListItem>
                {index < activeCases.slice(0, 5).length - 1 && <Divider />}
              </React.Fragment>
            );
          })}
        </List>
      </CardContent>
    </Card>
  );
};

export default ActiveCasesList;
