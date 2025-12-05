import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  InputAdornment,
  Button,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Avatar,
  Tooltip,
} from '@mui/material';
import {
  Search,
  FilterList,
  Add,
  MoreVert,
  Visibility,
  Edit,
  Delete,
  DirectionsCar,
  TwoWheeler,
  LocalShipping,
} from '@mui/icons-material';
import { cases } from '@/data/mockData';

const statusColors: Record<string, { bg: string; color: string }> = {
  pending: { bg: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b' },
  assigned: { bg: 'rgba(14, 165, 233, 0.15)', color: '#0ea5e9' },
  in_progress: { bg: 'rgba(29, 185, 166, 0.15)', color: '#1db9a6' },
  completed: { bg: 'rgba(34, 197, 94, 0.15)', color: '#22c55e' },
  cancelled: { bg: 'rgba(239, 68, 68, 0.15)', color: '#ef4444' },
};

const vehicleIcons: Record<string, React.ReactNode> = {
  car: <DirectionsCar sx={{ fontSize: 20 }} />,
  suv: <DirectionsCar sx={{ fontSize: 20 }} />,
  bike: <TwoWheeler sx={{ fontSize: 20 }} />,
  truck: <LocalShipping sx={{ fontSize: 20 }} />,
};

const Cases: React.FC = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedCase, setSelectedCase] = useState<string | null>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, caseId: string) => {
    setAnchorEl(event.currentTarget);
    setSelectedCase(caseId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedCase(null);
  };

  const filteredCases = cases.filter(
    (c) =>
      c.caseId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.vehicleNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
            Case Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage and track all service requests
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          sx={{
            background: 'linear-gradient(135deg, #1db9a6 0%, #0ea5e9 100%)',
          }}
        >
          New Case
        </Button>
      </Box>

      <Card>
        <CardContent sx={{ p: 2.5 }}>
          {/* Filters */}
          <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
            <TextField
              placeholder="Search by Case ID, Customer, Vehicle..."
              size="small"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              sx={{ flex: 1, maxWidth: 400 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ color: 'text.secondary' }} />
                  </InputAdornment>
                ),
              }}
            />
            <Button variant="outlined" startIcon={<FilterList />}>
              Filters
            </Button>
          </Box>

          {/* Status Chips */}
          <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
            <Chip label="All (6)" clickable sx={{ backgroundColor: 'primary.main', color: 'primary.contrastText' }} />
            <Chip label="Pending (1)" clickable />
            <Chip label="Assigned (1)" clickable />
            <Chip label="In Progress (2)" clickable />
            <Chip label="Completed (2)" clickable />
          </Box>

          {/* Table */}
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Case ID</TableCell>
                  <TableCell>Customer</TableCell>
                  <TableCell>Service</TableCell>
                  <TableCell>Vehicle</TableCell>
                  <TableCell>Provider</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Amount</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredCases
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((caseItem) => {
                    const status = statusColors[caseItem.status];
                    return (
                      <TableRow
                        key={caseItem.id}
                        sx={{ '&:hover': { backgroundColor: 'action.hover' } }}
                      >
                        <TableCell>
                          <Typography variant="body2" sx={{ fontWeight: 600, fontFamily: 'monospace' }}>
                            {caseItem.caseId.slice(-12)}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Avatar sx={{ width: 32, height: 32, backgroundColor: 'secondary.main', fontSize: 12 }}>
                              {caseItem.customerName.split(' ').map((n) => n[0]).join('')}
                            </Avatar>
                            <Box>
                              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                {caseItem.customerName}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {caseItem.customerPhone}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={caseItem.serviceCode}
                            size="small"
                            sx={{ fontFamily: 'monospace', fontSize: 11 }}
                          />
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box
                              sx={{
                                width: 28,
                                height: 28,
                                borderRadius: 1,
                                backgroundColor: 'rgba(29, 185, 166, 0.15)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'primary.main',
                              }}
                            >
                              {vehicleIcons[caseItem.vehicleType]}
                            </Box>
                            <Typography variant="body2">{caseItem.vehicleNumber}</Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          {caseItem.providerName ? (
                            <Typography variant="body2">{caseItem.providerName}</Typography>
                          ) : (
                            <Typography variant="body2" color="text.secondary">
                              Not assigned
                            </Typography>
                          )}
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={caseItem.status.replace('_', ' ')}
                            size="small"
                            sx={{
                              textTransform: 'capitalize',
                              backgroundColor: status.bg,
                              color: status.color,
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            ₹{caseItem.amount}
                          </Typography>
                        </TableCell>
                        <TableCell align="right">
                          <Tooltip title="View">
                            <IconButton size="small">
                              <Visibility sx={{ fontSize: 18 }} />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Edit">
                            <IconButton size="small">
                              <Edit sx={{ fontSize: 18 }} />
                            </IconButton>
                          </Tooltip>
                          <IconButton size="small" onClick={(e) => handleMenuOpen(e, caseItem.id)}>
                            <MoreVert sx={{ fontSize: 18 }} />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    );
                  })}
              </TableBody>
            </Table>
          </TableContainer>

          <TablePagination
            component="div"
            count={filteredCases.length}
            page={page}
            onPageChange={(_, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
          />
        </CardContent>
      </Card>

      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
        <MenuItem onClick={handleMenuClose}>Assign Provider</MenuItem>
        <MenuItem onClick={handleMenuClose}>Cancel Case</MenuItem>
        <MenuItem onClick={handleMenuClose}>Issue Refund</MenuItem>
        <MenuItem onClick={handleMenuClose} sx={{ color: 'error.main' }}>
          <Delete sx={{ mr: 1, fontSize: 18 }} /> Delete
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default Cases;
