import { Box, Card, CardContent, Container, Grid, Stack, Typography, Button } from '@mui/material';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded';
import ShoppingCartRoundedIcon from '@mui/icons-material/ShoppingCartRounded';
import BrandingWatermarkRoundedIcon from '@mui/icons-material/BrandingWatermarkRounded';
import { useNavigate } from 'react-router-dom';

function StatCard({ icon: Icon, label, value, color, onClick }) {
  return (
    <Card
      sx={{
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 24px rgba(0, 0, 0, 0.12)',
        },
      }}
      onClick={onClick}
    >
      <CardContent sx={{ p: 3 }}>
        <Stack spacing={2}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography color="textSecondary" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>
              {label}
            </Typography>
            <Box
              sx={{
                backgroundColor: color + '20',
                p: 1,
                borderRadius: 1.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon sx={{ color, fontSize: '1.5rem' }} />
            </Box>
          </Box>

          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            {value}
          </Typography>

          <Typography
            variant="caption"
            sx={{
              color: 'success.main',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
            }}
          >
            <TrendingUpRoundedIcon sx={{ fontSize: '0.875rem' }} />
            +12% from last month
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}

export function Dashboard() {
  const navigate = useNavigate();

  const stats = [
    {
      icon: PeopleRoundedIcon,
      label: 'Total Users',
      value: '2,345',
      color: '#3b82f6',
      onClick: () => navigate('/user'),
    },
    {
      icon: ShoppingCartRoundedIcon,
      label: 'Sales Orders',
      value: '1,234',
      color: '#10b981',
      onClick: () => navigate('/sales-order'),
    },
    {
      icon: BrandingWatermarkRoundedIcon,
      label: 'Active Brands',
      value: '89',
      color: '#f59e0b',
      onClick: () => navigate('/brand'),
    },
    {
      icon: TrendingUpRoundedIcon,
      label: 'Total Revenue',
      value: '$45.2K',
      color: '#8b5cf6',
      onClick: () => navigate('/sales-order'),
    },
  ];

  return (
    <Container maxWidth="lg">
      <Stack spacing={4}>
        {/* Header */}
        <Stack spacing={1}>
          <Typography variant="h3" sx={{ fontWeight: 700 }}>
            Dashboard
          </Typography>
          <Typography color="textSecondary">
            Welcome back! Here's a quick overview of your business metrics.
          </Typography>
        </Stack>

        {/* Stats Grid */}
        <Grid container spacing={2.5}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <StatCard {...stat} />
            </Grid>
          ))}
        </Grid>

        {/* Quick Actions */}
        <Card>
          <CardContent sx={{ p: 3 }}>
            <Stack spacing={2}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Quick Actions
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} useFlexGap>
                <Button
                  variant="contained"
                  onClick={() => navigate('/user')}
                  sx={{ flex: 1 }}
                >
                  Manage Users
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => navigate('/sales-order')}
                  sx={{ flex: 1 }}
                >
                  View Orders
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => navigate('/brand')}
                  sx={{ flex: 1 }}
                >
                  Browse Brands
                </Button>
              </Stack>
            </Stack>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Recent Activity
            </Typography>
            <Stack spacing={2}>
              {[
                { action: 'New user registered', time: '2 hours ago' },
                { action: 'Sales order #12345 completed', time: '4 hours ago' },
                { action: 'Brand "TechCorp" added', time: '1 day ago' },
              ].map((item, index) => (
                <Box
                  key={index}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    pb: 1.5,
                    borderBottom: index < 2 ? '1px solid rgba(0, 0, 0, 0.08)' : 'none',
                  }}
                >
                  <Typography variant="body2">{item.action}</Typography>
                  <Typography variant="caption" color="textSecondary">
                    {item.time}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </Container>
  );
}
