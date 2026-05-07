import {
  Container,
  Stack,
  Typography,
  Card,
  CardContent,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Box,
} from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';

const orders = [
  {
    id: 'ORD-001',
    customer: 'Acme Corp',
    amount: '$5,420',
    status: 'Completed',
    date: '2024-03-15',
  },
  {
    id: 'ORD-002',
    customer: 'Tech Solutions',
    amount: '$3,850',
    status: 'Pending',
    date: '2024-03-18',
  },
  {
    id: 'ORD-003',
    customer: 'Global Industries',
    amount: '$8,720',
    status: 'Processing',
    date: '2024-03-19',
  },
  {
    id: 'ORD-004',
    customer: 'Innovation Labs',
    amount: '$2,340',
    status: 'Completed',
    date: '2024-03-20',
  },
  {
    id: 'ORD-005',
    customer: 'Future Enterprises',
    amount: '$6,580',
    status: 'Completed',
    date: '2024-03-21',
  },
];

function getStatusColor(status) {
  switch (status) {
    case 'Completed':
      return 'success';
    case 'Pending':
      return 'warning';
    case 'Processing':
      return 'info';
    case 'Cancelled':
      return 'error';
    default:
      return 'default';
  }
}

export function SalesOrder() {
  return (
    <Container maxWidth="lg">
      <Stack spacing={3}>
        {/* Header */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems="flex-start"
          spacing={2}
        >
          <Stack spacing={1}>
            <Typography variant="h3" sx={{ fontWeight: 700 }}>
              Sales Orders
            </Typography>
            <Typography color="textSecondary">
              View and manage all sales orders in the system.
            </Typography>
          </Stack>

          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            sx={{ whiteSpace: 'nowrap' }}
          >
            Create Order
          </Button>
        </Stack>

        {/* Stats Cards */}
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} useFlexGap>
          <Card sx={{ flex: 1 }}>
            <CardContent>
              <Typography color="textSecondary" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                Total Orders
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, mt: 1 }}>
                1,234
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ flex: 1 }}>
            <CardContent>
              <Typography color="textSecondary" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                Total Revenue
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, mt: 1, color: 'success.main' }}>
                $45.2K
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ flex: 1 }}>
            <CardContent>
              <Typography color="textSecondary" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                Pending Orders
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, mt: 1, color: 'warning.main' }}>
                45
              </Typography>
            </CardContent>
          </Card>
        </Stack>

        {/* Orders Table */}
        <Card>
          <CardContent sx={{ p: 0 }}>
            <TableContainer component={Paper} sx={{ boxShadow: 'none' }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#f8fafc' }}>
                    <TableCell sx={{ fontWeight: 700, color: '#1e293b' }}>Order ID</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#1e293b' }}>Customer</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#1e293b' }}>Amount</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#1e293b' }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#1e293b' }}>Date</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#1e293b' }} align="right">
                      Actions
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {orders.map((order) => (
                    <TableRow
                      key={order.id}
                      sx={{
                        '&:hover': {
                          backgroundColor: '#f8fafc',
                        },
                        borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
                      }}
                    >
                      <TableCell sx={{ fontWeight: 700, color: 'primary.main' }}>{order.id}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{order.customer}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{order.amount}</TableCell>
                      <TableCell>
                        <Chip
                          label={order.status}
                          color={getStatusColor(order.status)}
                          variant="filled"
                          size="small"
                          sx={{ fontWeight: 600 }}
                        />
                      </TableCell>
                      <TableCell>{order.date}</TableCell>
                      <TableCell align="right">
                        <Stack direction="row" spacing={1} justifyContent="flex-end">
                          <Button
                            size="small"
                            variant="text"
                            startIcon={<VisibilityRoundedIcon sx={{ fontSize: '1rem' }} />}
                            sx={{ minWidth: 'auto', p: 0.5 }}
                          >
                            View
                          </Button>
                          <Button
                            size="small"
                            variant="text"
                            startIcon={<EditRoundedIcon sx={{ fontSize: '1rem' }} />}
                            sx={{ minWidth: 'auto', p: 0.5 }}
                          >
                            Edit
                          </Button>
                          <Button
                            size="small"
                            variant="text"
                            color="error"
                            startIcon={<DeleteRoundedIcon sx={{ fontSize: '1rem' }} />}
                            sx={{ minWidth: 'auto', p: 0.5 }}
                          >
                            Delete
                          </Button>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Stack>
    </Container>
  );
}
