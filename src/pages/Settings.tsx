import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Divider,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
} from "@mui/material";
import { Save, Edit, Delete, Add } from "@mui/icons-material";
import { servicePricing } from "@/data/mockData";

const TabPanel = ({
  children,
  value,
  index,
}: {
  children?: React.ReactNode;
  index: number;
  value: number;
}) => (
  <Box hidden={value !== index} sx={{ pt: 3 }}>
    {value === index && children}
  </Box>
);

const Settings: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5 }}>
          Settings
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Configure your platform settings
        </Typography>
      </Box>
      <Card>
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ borderBottom: 1, borderColor: "divider", px: 2 }}>
            <Tabs value={tabValue} onChange={(_, v) => setTabValue(v)}>
              <Tab label="General" />
              <Tab label="Pricing" />
              <Tab label="Notifications" />
              <Tab label="API" />
            </Tabs>
          </Box>
          <Box sx={{ p: 3 }}>
            <TabPanel value={tabValue} index={0}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Business Information
              </Typography>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                  gap: 3,
                }}
              >
                <TextField
                  fullWidth
                  label="Business Name"
                  placeholder="Your Business Name Here."
                />
                <TextField
                  fullWidth
                  label="Contact Email"
                  placeholder="contact@tec.in"
                />
                <TextField
                  fullWidth
                  label="Phone Number"
                  placeholder="Your Contact Number"
                />
                <TextField
                  fullWidth
                  label="GST Number"
                  placeholder="22AAACP1234A1ZV"
                />
              </Box>
              <TextField
                fullWidth
                label="Address"
                multiline
                rows={2}
                placeholder="Raigarh, CG 492001"
                sx={{ mt: 3 }}
              />
              <Divider sx={{ my: 4 }} />
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Operational Settings
              </Typography>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                  gap: 3,
                }}
              >
                <TextField
                  fullWidth
                  label="Base Service Radius (km)"
                  type="number"
                  placeholder="15"
                />
                <TextField
                  fullWidth
                  label="GST Rate (%)"
                  type="number"
                  placeholder="18"
                />
              </Box>
              <Box sx={{ mt: 2 }}>
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Enable automatic provider assignment"
                />
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Send customer SMS notifications"
                />
              </Box>
              <Box sx={{ mt: 4 }}>
                <Button
                  variant="contained"
                  startIcon={<Save />}
                  sx={{
                    background:
                      "linear-gradient(135deg, #1db9a6 0%, #0ea5e9 100%)",
                  }}
                >
                  Save Changes
                </Button>
              </Box>
            </TabPanel>
            <TabPanel value={tabValue} index={1}>
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}
              >
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Service Pricing
                </Typography>
                <Button variant="outlined" startIcon={<Add />}>
                  Add Service
                </Button>
              </Box>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Code</TableCell>
                      <TableCell>Name</TableCell>
                      <TableCell>Category</TableCell>
                      <TableCell>Base (₹)</TableCell>
                      <TableCell>Per Km (₹)</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {servicePricing.map((s) => (
                      <TableRow key={s.code}>
                        <TableCell>
                          <Typography
                            sx={{ fontFamily: "monospace", fontWeight: 500 }}
                          >
                            {s.code}
                          </Typography>
                        </TableCell>
                        <TableCell>{s.name}</TableCell>
                        <TableCell>
                          <Chip
                            label={s.category}
                            size="small"
                            color={
                              s.category === "ROS"
                                ? "primary"
                                : s.category === "TOW"
                                ? "warning"
                                : "info"
                            }
                          />
                        </TableCell>
                        <TableCell>₹{s.basePrice}</TableCell>
                        <TableCell>₹{s.perKm}</TableCell>
                        <TableCell align="right">
                          <IconButton size="small">
                            <Edit sx={{ fontSize: 18 }} />
                          </IconButton>
                          <IconButton size="small" color="error">
                            <Delete sx={{ fontSize: 18 }} />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </TabPanel>
            <TabPanel value={tabValue} index={2}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Notifications
              </Typography>
              <Box>
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="New case notifications"
                />
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Case completion alerts"
                />
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Provider status changes"
                />
                <FormControlLabel
                  control={<Switch />}
                  label="Daily summary emails"
                />
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Payment alerts"
                />
              </Box>
            </TabPanel>
            <TabPanel value={tabValue} index={3}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                API Configuration
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <TextField
                  fullWidth
                  label="WhatsApp Business API Key"
                  type="password"
                  defaultValue="************************"
                />
                <TextField
                  fullWidth
                  label="Google Maps API Key"
                  type="password"
                  defaultValue="************************"
                />
                <TextField
                  fullWidth
                  label="Razorpay API Key"
                  type="password"
                  defaultValue="************************"
                />
              </Box>
              <Box sx={{ mt: 4 }}>
                <Button
                  variant="contained"
                  startIcon={<Save />}
                  sx={{
                    background:
                      "linear-gradient(135deg, #1db9a6 0%, #0ea5e9 100%)",
                  }}
                >
                  Save
                </Button>
              </Box>
            </TabPanel>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Settings;
