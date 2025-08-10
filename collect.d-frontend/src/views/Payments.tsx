import React, { useState } from 'react';
import {
    Box,
    Paper,
    Typography,
    Grid,
    TextField,
    Button,
    IconButton,
    Tooltip,
    Chip,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TablePagination,
} from '@mui/material';
import {
    Add as AddIcon,
    FilterList as FilterIcon,
    Download as DownloadIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

interface Payment {
    id: number;
    paymentNumber: string;
    invoiceNumber: string;
    customerName: string;
    amount: number;
    paymentDate: string;
    paymentMethod: 'Bank Transfer' | 'Cash' | 'Cheque' | 'Credit Card';
    status: 'Completed' | 'Pending' | 'Failed';
}

// Sample data
const payments: Payment[] = [
    { id: 1, paymentNumber: 'PAY-001', invoiceNumber: 'INV-001', customerName: 'ABC Corp', amount: 50000, paymentDate: '2024-04-15', paymentMethod: 'Bank Transfer', status: 'Completed' },
    { id: 2, paymentNumber: 'PAY-002', invoiceNumber: 'INV-002', customerName: 'XYZ Ltd', amount: 75000, paymentDate: '2024-04-16', paymentMethod: 'Cheque', status: 'Pending' },
    { id: 3, paymentNumber: 'PAY-003', invoiceNumber: 'INV-003', customerName: 'PQR Industries', amount: 30000, paymentDate: '2024-04-17', paymentMethod: 'Credit Card', status: 'Failed' },
];

const Payments: React.FC = () => {
    const navigate = useNavigate();
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [searchTerm, setSearchTerm] = useState('');

    const handleRecordPayment = () => {
        navigate('/payments/record');
    };

    const handleExport = () => {
        console.log('Exporting payments...');
    };

    const filteredPayments = payments.filter((payment) =>
        Object.values(payment).some((value) =>
            value.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    const handleChangePage = (_: unknown, newPage: number) => setPage(newPage);
    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const pagedRows = filteredPayments.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    return (
        <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
                <Grid item xs={12}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                        <Typography variant="h4">Payments</Typography>
                        <Box>
                            <Button variant="contained" startIcon={<AddIcon />} onClick={handleRecordPayment} sx={{ mr: 2 }}>
                                Record Payment
                            </Button>
                            <Tooltip title="Export Payments">
                                <IconButton onClick={handleExport}>
                                    <DownloadIcon />
                                </IconButton>
                            </Tooltip>
                        </Box>
                    </Box>
                </Grid>

                <Grid item xs={12}>
                    <Paper sx={{ p: 2 }}>
                        <Box sx={{ mb: 2 }}>
                            <TextField
                                label="Search Payments"
                                variant="outlined"
                                fullWidth
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                InputProps={{ startAdornment: <FilterIcon sx={{ mr: 1 }} /> }}
                            />
                        </Box>
                        <TableContainer>
                            <Table size="small">
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Payment #</TableCell>
                                        <TableCell>Invoice #</TableCell>
                                        <TableCell>Customer</TableCell>
                                        <TableCell>Amount</TableCell>
                                        <TableCell>Payment Date</TableCell>
                                        <TableCell>Payment Method</TableCell>
                                        <TableCell>Status</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {pagedRows.map((row) => (
                                        <TableRow key={row.id} hover>
                                            <TableCell>{row.paymentNumber}</TableCell>
                                            <TableCell>{row.invoiceNumber}</TableCell>
                                            <TableCell>{row.customerName}</TableCell>
                                            <TableCell>
                                                {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(row.amount)}
                                            </TableCell>
                                            <TableCell>{row.paymentDate}</TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={row.paymentMethod}
                                                    size="small"
                                                    color={
                                                        row.paymentMethod === 'Bank Transfer'
                                                            ? 'primary'
                                                            : row.paymentMethod === 'Cash'
                                                            ? 'success'
                                                            : row.paymentMethod === 'Cheque'
                                                            ? 'warning'
                                                            : 'info'
                                                    }
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={row.status}
                                                    size="small"
                                                    color={
                                                        row.status === 'Completed'
                                                            ? 'success'
                                                            : row.status === 'Pending'
                                                            ? 'warning'
                                                            : 'error'
                                                    }
                                                />
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                        <TablePagination
                            component="div"
                            count={filteredPayments.length}
                            page={page}
                            onPageChange={handleChangePage}
                            rowsPerPage={rowsPerPage}
                            onRowsPerPageChange={handleChangeRowsPerPage}
                            rowsPerPageOptions={[10, 25, 50]}
                        />
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default Payments; 