// -------------------------------------------------------------------------
// 6. Collections Queue Component (src/components/CollectionsQueue.tsx)
// -------------------------------------------------------------------------
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Box, Paper, Typography, CircularProgress, Alert, List, ListItem, ListItemText } from '@mui/material';
import apiClient from '../services/apiClient';
import CallLogger from './CallLogger';

interface Invoice {
    id: number;
    account_number: string;
    customer_name: string;
    amount: number;
    due_date: string;
    status: string;
}

export const CollectionsQueue: React.FC = () => {
    const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

    const { data, isLoading, error } = useQuery<Invoice[]>({
        queryKey: ['invoices'],
        queryFn: async () => {
            const response = await apiClient.get('/invoices/');
            return response.data;
        }
    });

    if (isLoading) return <CircularProgress />;
    if (error) return <Alert severity="error">Error loading invoices</Alert>;

    return (
        <Box sx={{ p: 2 }}>
            <Typography variant="h5" gutterBottom>
                Collections Queue
            </Typography>
            <Paper sx={{ p: 2, mb: 2 }}>
                <List>
                    {data?.map((invoice) => (
                        <ListItem key={invoice.id} button onClick={() => setSelectedInvoice(invoice)}>
                            <ListItemText
                                primary={`${invoice.customer_name} • $${invoice.amount} • ${invoice.status}`}
                                secondary={`Acct: ${invoice.account_number} • Due: ${invoice.due_date}`}
                            />
                        </ListItem>
                    ))}
                </List>
            </Paper>
            {selectedInvoice && (
                <Paper sx={{ p: 2 }}>
                    <Typography variant="h6" gutterBottom>
                        Call Logger - {selectedInvoice.customer_name}
                    </Typography>
                    <CallLogger invoiceId={selectedInvoice.id} />
                </Paper>
            )}
        </Box>
    );
};

