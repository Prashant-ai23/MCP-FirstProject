import {
  Container,
  Stack,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  Chip,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded';

const brands = [
  {
    id: 1,
    name: 'TechCorp',
    category: 'Electronics',
    products: 245,
    status: 'Active',
    established: '2015',
  },
  {
    id: 2,
    name: 'StyleHub',
    category: 'Fashion',
    products: 128,
    status: 'Active',
    established: '2018',
  },
  {
    id: 3,
    name: 'FreshFarm',
    category: 'Agriculture',
    products: 87,
    status: 'Active',
    established: '2016',
  },
  {
    id: 4,
    name: 'WellCare',
    category: 'Healthcare',
    products: 156,
    status: 'Inactive',
    established: '2014',
  },
  {
    id: 5,
    name: 'EcoGreen',
    category: 'Sustainability',
    products: 92,
    status: 'Active',
    established: '2020',
  },
];

function BrandCard({ brand, onEdit, onDelete }) {
  return (
    <Card
      sx={{
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 24px rgba(0, 0, 0, 0.12)',
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Stack spacing={2}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
            }}
          >
            <Stack spacing={1}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                {brand.name}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                Est. {brand.established}
              </Typography>
            </Stack>

            <Chip
              label={brand.status}
              color={brand.status === 'Active' ? 'success' : 'default'}
              size="small"
              variant="filled"
              sx={{ fontWeight: 600 }}
            />
          </Box>

          <Box
            sx={{
              display: 'flex',
              gap: 1,
              flexWrap: 'wrap',
            }}
          >
            <Chip label={brand.category} variant="outlined" size="small" />
            <Chip label={`${brand.products} products`} variant="outlined" size="small" />
          </Box>

          <Stack direction="row" spacing={1} useFlexGap sx={{ mt: 2 }}>
            <Button
              size="small"
              variant="outlined"
              startIcon={<EditRoundedIcon sx={{ fontSize: '1rem' }} />}
              onClick={onEdit}
              sx={{ flex: 1 }}
            >
              Edit
            </Button>
            <Button
              size="small"
              variant="outlined"
              color="error"
              startIcon={<DeleteRoundedIcon sx={{ fontSize: '1rem' }} />}
              onClick={onDelete}
              sx={{ flex: 1 }}
            >
              Delete
            </Button>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}

export function Brand() {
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
              Brands
            </Typography>
            <Typography color="textSecondary">
              Manage and browse all brands in the catalog.
            </Typography>
          </Stack>

          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            sx={{ whiteSpace: 'nowrap' }}
          >
            Add Brand
          </Button>
        </Stack>

        {/* Stats */}
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} useFlexGap>
          <Card sx={{ flex: 1 }}>
            <CardContent>
              <Typography color="textSecondary" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                Total Brands
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, mt: 1 }}>
                89
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ flex: 1 }}>
            <CardContent>
              <Typography color="textSecondary" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                Active Brands
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, mt: 1, color: 'success.main' }}>
                76
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ flex: 1 }}>
            <CardContent>
              <Typography color="textSecondary" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
                Total Products
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, mt: 1, color: 'primary.main' }}>
                708
              </Typography>
            </CardContent>
          </Card>
        </Stack>

        {/* Brand Grid View */}
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            Featured Brands
          </Typography>

          <Grid container spacing={2.5}>
            {brands.map((brand) => (
              <Grid item xs={12} sm={6} md={4} key={brand.id}>
                <BrandCard
                  brand={brand}
                  onEdit={() => console.log('Edit:', brand.name)}
                  onDelete={() => console.log('Delete:', brand.name)}
                />
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Detailed Table View */}
        <Card>
          <CardContent sx={{ p: 0 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, p: 3, pb: 0 }}>
              All Brands
            </Typography>

            <TableContainer component={Paper} sx={{ boxShadow: 'none' }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: '#f8fafc' }}>
                    <TableCell sx={{ fontWeight: 700, color: '#1e293b' }}>Brand Name</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#1e293b' }}>Category</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#1e293b' }}>Products</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#1e293b' }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#1e293b' }} align="right">
                      Actions
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {brands.map((brand) => (
                    <TableRow
                      key={brand.id}
                      sx={{
                        '&:hover': {
                          backgroundColor: '#f8fafc',
                        },
                        borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
                      }}
                    >
                      <TableCell sx={{ fontWeight: 700 }}>{brand.name}</TableCell>
                      <TableCell>{brand.category}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{brand.products}</TableCell>
                      <TableCell>
                        <Chip
                          label={brand.status}
                          color={brand.status === 'Active' ? 'success' : 'default'}
                          variant="filled"
                          size="small"
                          sx={{ fontWeight: 600 }}
                        />
                      </TableCell>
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
