import React from 'react';
import { Container, Typography, Box, Paper, Grid, Button } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import Navbar from './Navbar';

const Home = () => {
    return (
        <>
        <Navbar/>
            <Container maxWidth="lg">
                <Box mt={8}>
                    <Paper elevation={4} sx={{ p: 4, borderRadius: 4 }}>
                        <Box display="flex" alignItems="center" justifyContent="center" mb={2}>
                            <SchoolIcon color="primary" sx={{ fontSize: 40, mr: 2 }} />
                            <Typography variant="h4" fontWeight="bold">
                                Student ERP System
                            </Typography>
                        </Box>
                        <Typography variant="h6" align="center" sx={{ mb: 3, opacity: 0.8 }}>
                            Welcome to your Student ERP dashboard. Manage your academics, attendance, and more!
                        </Typography>
                        <Grid container spacing={3} justifyContent="center">
                            <Grid item xs={12} sm={6}>
                                <Paper sx={{ p: 2, textAlign: 'center' }}>
                                    <Typography variant="subtitle1" fontWeight="bold">Admission</Typography>
                                    <Typography variant="body2" sx={{ mb: 2 }}>View grades, assignments, and schedules.</Typography>
                                    <Button variant="contained" color="primary">Go to Admission</Button>
                                </Paper>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <Paper sx={{ p: 2, textAlign: 'center' }}>
                                    <Typography variant="subtitle1" fontWeight="bold">Attendance</Typography>
                                    <Typography variant="body2" sx={{ mb: 2 }}>Track your attendance records.</Typography>
                                    <Button variant="contained" color="secondary">View Attendance</Button>
                                </Paper>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <Paper sx={{ p: 2, textAlign: 'center' }}>
                                    <Typography variant="subtitle1" fontWeight="bold">Profile</Typography>
                                    <Typography variant="body2" sx={{ mb: 2 }}>Update your personal information.</Typography>
                                    <Button variant="outlined" color="primary">Edit Profile</Button>
                                </Paper>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                                <Paper sx={{ p: 2, textAlign: 'center' }}>
                                    <Typography variant="subtitle1" fontWeight="bold">Notifications</Typography>
                                    <Typography variant="body2" sx={{ mb: 2 }}>Check important updates and alerts.</Typography>
                                    <Button variant="outlined" color="secondary">View Notifications</Button>
                                </Paper>
                            </Grid>
                        </Grid>
                    </Paper>
                </Box>
            </Container>
        </>
    );
};

export default Home;