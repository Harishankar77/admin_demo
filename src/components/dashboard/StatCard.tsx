import React from 'react';
import { Card, CardContent, Box, Typography, Chip } from '@mui/material';
import { TrendingUp, TrendingDown } from '@mui/icons-material';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: number;
  color?: 'primary' | 'success' | 'warning' | 'error' | 'info';
}

const colorMap = {
  primary: {
    bg: 'rgba(29, 185, 166, 0.15)',
    color: '#1db9a6',
  },
  success: {
    bg: 'rgba(34, 197, 94, 0.15)',
    color: '#22c55e',
  },
  warning: {
    bg: 'rgba(245, 158, 11, 0.15)',
    color: '#f59e0b',
  },
  error: {
    bg: 'rgba(239, 68, 68, 0.15)',
    color: '#ef4444',
  },
  info: {
    bg: 'rgba(14, 165, 233, 0.15)',
    color: '#0ea5e9',
  },
};

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  trend,
  color = 'primary',
}) => {
  const colors = colorMap[color];

  return (
    <Card
      sx={{
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        '&:hover': {
          transform: 'translateY(-4px)',
          transition: 'transform 0.2s ease-in-out',
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              {title}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
              {value}
            </Typography>
            {subtitle && (
              <Typography variant="caption" color="text.secondary">
                {subtitle}
              </Typography>
            )}
            {trend !== undefined && (
              <Chip
                size="small"
                icon={trend >= 0 ? <TrendingUp /> : <TrendingDown />}
                label={`${trend >= 0 ? '+' : ''}${trend}%`}
                sx={{
                  mt: 1,
                  height: 24,
                  fontSize: 12,
                  backgroundColor: trend >= 0 ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                  color: trend >= 0 ? '#22c55e' : '#ef4444',
                  '& .MuiChip-icon': {
                    color: 'inherit',
                    fontSize: 16,
                  },
                }}
              />
            )}
          </Box>
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: 3,
              backgroundColor: colors.bg,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: colors.color,
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 4,
          background: `linear-gradient(90deg, ${colors.color} 0%, transparent 100%)`,
        }}
      />
    </Card>
  );
};

export default StatCard;
