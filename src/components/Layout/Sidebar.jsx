import { Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography } from '@mui/material';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded';
import ShoppingCartRoundedIcon from '@mui/icons-material/ShoppingCartRounded';
import BrandingWatermarkRoundedIcon from '@mui/icons-material/BrandingWatermarkRounded';
import { useNavigate, useLocation } from 'react-router-dom';

const menuItems = [
  { label: 'Dashboard', icon: DashboardRoundedIcon, path: '/dashboard' },
  { label: 'User', icon: PeopleRoundedIcon, path: '/user' },
  { label: 'Sales Order', icon: ShoppingCartRoundedIcon, path: '/sales-order' },
  { label: 'Brand', icon: BrandingWatermarkRoundedIcon, path: '/brand' },
];

export function Sidebar({ open, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigate = (path) => {
    navigate(path);
    onClose();
  };

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      sx={{
        '& .MuiDrawer-paper': {
          width: { xs: '100%', sm: 280 },
          backgroundColor: '#f8fafc',
          borderRight: '1px solid rgba(0, 0, 0, 0.08)',
          pt: 0,
        },
      }}
    >
      {/* Drawer Header */}
      <Box
        sx={{
          p: 2,
          background: 'linear-gradient(135deg, #0066cc 0%, #004499 100%)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          cursor: 'pointer',
          '&:hover': {
            opacity: 0.9,
          },
        }}
        onClick={() => handleNavigate('/dashboard')}
      >
        <Box sx={{ fontSize: '1.5rem' }}>📊</Box>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Navigation
        </Typography>
      </Box>

      {/* Menu Items */}
      <List sx={{ p: 0 }}>
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <ListItem
              key={index}
              disablePadding
              sx={{
                mb: 0.5,
                mx: 1,
                borderRadius: 1,
                backgroundColor: isActive ? 'primary.light' : 'transparent',
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  backgroundColor: isActive ? 'primary.light' : 'rgba(0, 102, 204, 0.04)',
                },
              }}
            >
              <ListItemButton
                onClick={() => handleNavigate(item.path)}
                sx={{
                  borderRadius: 1,
                  color: isActive ? 'primary.main' : 'text.primary',
                  fontWeight: isActive ? 700 : 500,
                  px: 2,
                  py: 1.5,
                  '&:hover': {
                    backgroundColor: 'transparent',
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 40,
                    color: isActive ? 'primary.main' : 'text.secondary',
                  }}
                >
                  <Icon />
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  sx={{
                    '& .MuiListItemText-primary': {
                      fontWeight: isActive ? 700 : 500,
                      fontSize: '0.95rem',
                    },
                  }}
                />
                {isActive && (
                  <Box
                    sx={{
                      width: 4,
                      height: 24,
                      backgroundColor: 'primary.main',
                      borderRadius: 2,
                      ml: 1,
                    }}
                  />
                )}
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Drawer>
  );
}
