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

interface Invoice {
    id: number;
    invoiceNumber: string;
    customerName: string;
    amount: number;
    dueDate: string;
    status: 'Paid' | 'Overdue' | 'Pending';
    createdAt: string;
}

// Sample data
const invoices: Invoice[] = [
    { id: 1, invoiceNumber: 'INV-001', customerName: 'ABC Corp', amount: 50000, dueDate: '2024-05-01', status: 'Pending', createdAt: '2024-04-01' },
    { id: 2, invoiceNumber: 'INV-002', customerName: 'XYZ Ltd', amount: 75000, dueDate: '2024-04-15', status: 'Overdue', createdAt: '2024-03-15' },
    { id: 3, invoiceNumber: 'INV-003', customerName: 'PQR Industries', amount: 30000, dueDate: '2024-04-30', status: 'Paid', createdAt: '2024-03-30' },
];

const Invoices: React.FC = () => {
    const navigate = useNavigate();
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [searchTerm, setSearchTerm] = useState('');

    const handleCreateInvoice = () => {
        navigate('/invoices/create');
    };

    const handleExport = () => {
        console.log('Exporting invoices...');
    };

    const filteredInvoices = invoices.filter((invoice) =>
        Object.values(invoice).some((value) =>
            value.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    const handleChangePage = (_: unknown, newPage: number) => setPage(newPage);
    const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const pagedRows = filteredInvoices.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    return (
        <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
                <Grid item xs={12}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                        <Typography variant="h4">Invoices</Typography>
                        <Box>
                            <Button variant="contained" startIcon={<AddIcon />} onClick={handleCreateInvoice} sx={{ mr: 2 }}>
                                Create Invoice
                            </Button>
                            <Tooltip title="Export Invoices">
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
                                label="Search Invoices"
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
                                        <TableCell>Invoice #</TableCell>
                                        <TableCell>Customer</TableCell>
                                        <TableCell>Amount</TableCell>
                                        <TableCell>Due Date</TableCell>
                                        <TableCell>Status</TableCell>
                                        <TableCell>Created At</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {pagedRows.map((row) => (
                                        <TableRow key={row.id} hover>
                                            <TableCell>{row.invoiceNumber}</TableCell>
                                            <TableCell>{row.customerName}</TableCell>
                                            <TableCell>
                                                {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(row.amount)}
                                            </TableCell>
                                            <TableCell>{row.dueDate}</TableCell>
                                            <TableCell>{row.status}</TableCell>
                                            <TableCell>{row.createdAt}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                        <TablePagination
                            component="div"
                            count={filteredInvoices.length}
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

export default Invoices; 