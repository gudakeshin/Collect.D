// -------------------------------------------------------------------------
// 3. Main Application Setup (src/App.tsx)
// -------------------------------------------------------------------------
import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box, LinearProgress } from '@mui/material';
import theme from './theme';
import { AuthProvider, useAuth } from './hooks/useAuth';

const Layout = lazy(() => import('./components/Layout'));
const Login = lazy(() => import('./pages/Login'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Customers = lazy(() => import('./pages/Customers'));
const Invoices = lazy(() => import('./pages/Invoices'));
const Payments = lazy(() => import('./pages/Payments'));
const Reports = lazy(() => import('./pages/Reports'));
const Settings = lazy(() => import('./pages/Settings'));

const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { isAuthenticated } = useAuth();
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }
    return <>{children}</>;
};

const App: React.FC = () => {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <AuthProvider>
                <Suspense
                    fallback={
                        <Box sx={{ p: 3 }}>
                            <LinearProgress />
                        </Box>
                    }
                >
                    <Routes>
                        <Route path="/login" element={<Login />} />

                        <Route element={<PrivateRoute><Layout /></PrivateRoute>}>
                            <Route path="/" element={<Navigate to="/dashboard" replace />} />
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/dashboard/customers" element={<Customers />} />
                            <Route path="/dashboard/invoices" element={<Invoices />} />
                            <Route path="/dashboard/payments" element={<Payments />} />
                            <Route path="/dashboard/reports" element={<Reports />} />
                            <Route path="/dashboard/settings" element={<Settings />} />
                        </Route>

                        <Route path="*" element={<Navigate to="/dashboard" replace />} />
                    </Routes>
                </Suspense>
            </AuthProvider>
        </ThemeProvider>
    );
};

export default App;

