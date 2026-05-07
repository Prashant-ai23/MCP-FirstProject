import { Box, Container, Stack, Typography, Link } from '@mui/material';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#1e293b',
        color: '#e2e8f0',
        py: 4,
        mt: 'auto',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <Container maxWidth="lg">
        <Stack spacing={3}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            spacing={3}
            useFlexGap
          >
            {/* Company Info */}
            <Stack spacing={1}>
              <Typography variant="h6" sx={{ fontWeight: 700, color: 'white' }}>
                📊 MyApp
              </Typography>
              <Typography variant="body2" sx={{ color: '#cbd5e1', maxWidth: 300 }}>
                A modern application for managing users, sales orders, and brands with an intuitive interface.
              </Typography>
            </Stack>

            {/* Quick Links */}
            <Stack spacing={1}>
              <Typography variant="h6" sx={{ fontWeight: 700, color: 'white', fontSize: '0.95rem' }}>
                Quick Links
              </Typography>
              <Stack spacing={0.5}>
                <Link
                  href="/dashboard"
                  sx={{
                    color: '#cbd5e1',
                    textDecoration: 'none',
                    fontSize: '0.875rem',
                    '&:hover': {
                      color: 'white',
                      textDecoration: 'underline',
                    },
                  }}
                >
                  Dashboard
                </Link>
                <Link
                  href="/user"
                  sx={{
                    color: '#cbd5e1',
                    textDecoration: 'none',
                    fontSize: '0.875rem',
                    '&:hover': {
                      color: 'white',
                      textDecoration: 'underline',
                    },
                  }}
                >
                  Users
                </Link>
                <Link
                  href="/sales-order"
                  sx={{
                    color: '#cbd5e1',
                    textDecoration: 'none',
                    fontSize: '0.875rem',
                    '&:hover': {
                      color: 'white',
                      textDecoration: 'underline',
                    },
                  }}
                >
                  Sales Orders
                </Link>
              </Stack>
            </Stack>

            {/* Support */}
            <Stack spacing={1}>
              <Typography variant="h6" sx={{ fontWeight: 700, color: 'white', fontSize: '0.95rem' }}>
                Support
              </Typography>
              <Stack spacing={0.5}>
                <Typography variant="body2" sx={{ color: '#cbd5e1' }}>
                  📧 support@myapp.com
                </Typography>
                <Typography variant="body2" sx={{ color: '#cbd5e1' }}>
                  📱 +1 (555) 123-4567
                </Typography>
              </Stack>
            </Stack>
          </Stack>

          {/* Divider */}
          <Box sx={{ height: 1, backgroundColor: 'rgba(255, 255, 255, 0.1)' }} />

          {/* Bottom Info */}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems="center"
            spacing={2}
          >
            <Typography variant="body2" sx={{ color: '#94a3b8' }}>
              © {currentYear} MyApp. All rights reserved.
            </Typography>

            <Stack direction="row" spacing={2.5} useFlexGap>
              <Link
                href="#"
                sx={{
                  color: '#94a3b8',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  '&:hover': {
                    color: '#cbd5e1',
                  },
                }}
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                sx={{
                  color: '#94a3b8',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  '&:hover': {
                    color: '#cbd5e1',
                  },
                }}
              >
                Terms of Service
              </Link>
              <Link
                href="#"
                sx={{
                  color: '#94a3b8',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  '&:hover': {
                    color: '#cbd5e1',
                  },
                }}
              >
                Contact Us
              </Link>
            </Stack>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
