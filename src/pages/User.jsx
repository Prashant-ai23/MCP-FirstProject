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

const users = [
  { id: 1, username: 'john_doe', mobile: '9876543210', status: 'Active', joinDate: '2024-01-15' },
  { id: 2, username: 'jane_smith', mobile: '9876543211', status: 'Active', joinDate: '2024-02-20' },
  { id: 3, username: 'bob_wilson', mobile: '9876543212', status: 'Inactive', joinDate: '2023-12-10' },
  { id: 4, username: 'alice_brown', mobile: '9876543213', status: 'Active', joinDate: '2024-03-05' },
  { id: 5, username: 'charlie_davis', mobile: '9876543214', status: 'Active', joinDate: '2024-01-28' },
];

export function User() {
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
              Users
            </Typography>
            <Typography color="textSecondary">
              Manage and view all registered users in the system.
            </Typography>
          </Stack>

          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            sx={{ whiteSpace: 'nowrap' }}
          >
            Add User
          </Button>
        </Stack>

        {/* Stats Cards */}
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} useFlexGap>
          <Card sx={{ flex: 1 }}>
            <CardContent>
              <Typography color="textSecondary" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                Total Users
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, mt: 1 }}>
                2,345
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ flex: 1 }}>
            <CardContent>
              <Typography color="textSecondary" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                Active Users
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, mt: 1, color: 'success.main' }}>
                1,890
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ flex: 1 }}>
            <CardContent>
              <Typography color="textSecondary" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                New Users (30d)
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, mt: 1, color: 'primary.main' }}>
                234
              </Typography>
            </CardContent>
          </Card>
        </Stack>

        {/* Users Table */}
        <Card>
          <CardContent sx={{ p: 0 }}>
            <TableContainer component={Paper} sx={{ boxShadow: 'none' }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#f8fafc' }}>
                    <TableCell sx={{ fontWeight: 700, color: '#1e293b' }}>Username</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#1e293b' }}>Mobile</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#1e293b' }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#1e293b' }}>Join Date</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#1e293b' }} align="right">
                      Actions
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {users.map((user) => (
                    <TableRow
                      key={user.id}
                      sx={{
                        '&:hover': {
                          backgroundColor: '#f8fafc',
                        },
                        borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
                      }}
                    >
                      <TableCell sx={{ fontWeight: 600 }}>@{user.username}</TableCell>
                      <TableCell>{user.mobile}</TableCell>
                      <TableCell>
                        <Chip
                          label={user.status}
                          color={user.status === 'Active' ? 'success' : 'default'}
                          variant="filled"
                          size="small"
                          sx={{ fontWeight: 600 }}
                        />
                      </TableCell>
                      <TableCell>{user.joinDate}</TableCell>
                      <TableCell align="right">
                        <Stack direction="row" spacing={1} justifyContent="flex-end">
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
