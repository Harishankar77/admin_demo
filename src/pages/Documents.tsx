import React, { useState } from 'react';
import { Box, Typography, Card, CardContent, Tabs, Tab, Avatar, Chip, IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button } from '@mui/material';
import { Visibility, CheckCircle, Cancel, Upload, Download } from '@mui/icons-material';
import { providers } from '@/data/mockData';

const Documents: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const providerDocs = providers.map((p) => ({ ...p, documents: [{ type: 'Aadhar', status: p.documents.aadhar }, { type: 'License', status: p.documents.license }, { type: 'PAN', status: p.documents.pan }] }));

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}><Box><Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>Document Management</Typography><Typography variant="body1" color="text.secondary">Verify and manage provider documents</Typography></Box><Button variant="contained" startIcon={<Upload />} sx={{ background: 'linear-gradient(135deg, #1db9a6 0%, #0ea5e9 100%)' }}>Upload Document</Button></Box>
      <Card sx={{ mb: 3 }}><CardContent sx={{ p: 0 }}><Box sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}><Tabs value={tabValue} onChange={(_, v) => setTabValue(v)}><Tab label="Provider Documents" /><Tab label="Pending Verification" /><Tab label="Expired Documents" /></Tabs></Box></CardContent></Card>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 3, mb: 4 }}>
        <Card><CardContent sx={{ p: 3, textAlign: 'center' }}><Typography variant="h3" sx={{ fontWeight: 700, color: 'success.main' }}>{providers.filter((p) => p.verified).length}</Typography><Typography variant="body2" color="text.secondary">Fully Verified</Typography></CardContent></Card>
        <Card><CardContent sx={{ p: 3, textAlign: 'center' }}><Typography variant="h3" sx={{ fontWeight: 700, color: 'warning.main' }}>{providers.filter((p) => !p.verified).length}</Typography><Typography variant="body2" color="text.secondary">Pending</Typography></CardContent></Card>
        <Card><CardContent sx={{ p: 3, textAlign: 'center' }}><Typography variant="h3" sx={{ fontWeight: 700, color: 'error.main' }}>2</Typography><Typography variant="body2" color="text.secondary">Expired</Typography></CardContent></Card>
        <Card><CardContent sx={{ p: 3, textAlign: 'center' }}><Typography variant="h3" sx={{ fontWeight: 700, color: 'primary.main' }}>{providers.length * 3}</Typography><Typography variant="body2" color="text.secondary">Total</Typography></CardContent></Card>
      </Box>
      <Card><CardContent sx={{ p: 0 }}><TableContainer><Table><TableHead><TableRow><TableCell>Provider</TableCell><TableCell>Aadhar</TableCell><TableCell>License</TableCell><TableCell>PAN</TableCell><TableCell>Status</TableCell><TableCell align="right">Actions</TableCell></TableRow></TableHead><TableBody>{providerDocs.map((provider) => (<TableRow key={provider.id} sx={{ '&:hover': { backgroundColor: 'action.hover' } }}><TableCell><Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}><Avatar sx={{ width: 36, height: 36, backgroundColor: 'primary.main', fontSize: 12 }}>{provider.name.split(' ').map((n) => n[0]).join('')}</Avatar><Box><Typography variant="body2" sx={{ fontWeight: 500 }}>{provider.name}</Typography><Typography variant="caption" color="text.secondary">{provider.providerId}</Typography></Box></Box></TableCell>{provider.documents.map((doc) => <TableCell key={doc.type}><Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>{doc.status ? <CheckCircle sx={{ color: 'success.main', fontSize: 18 }} /> : <Cancel sx={{ color: 'error.main', fontSize: 18 }} />}</Box></TableCell>)}<TableCell><Chip label={provider.verified ? 'Verified' : 'Incomplete'} size="small" sx={{ backgroundColor: provider.verified ? 'rgba(34, 197, 94, 0.15)' : 'rgba(245, 158, 11, 0.15)', color: provider.verified ? '#22c55e' : '#f59e0b' }} /></TableCell><TableCell align="right"><IconButton size="small"><Visibility sx={{ fontSize: 18 }} /></IconButton><IconButton size="small"><Download sx={{ fontSize: 18 }} /></IconButton></TableCell></TableRow>))}</TableBody></Table></TableContainer></CardContent></Card>
    </Box>
  );
};

export default Documents;
