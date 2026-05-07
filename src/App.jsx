import { useState } from 'react';
import {
  Link as RouterLink,
  Navigate,
  Route,
  Routes,
  useNavigate,
} from 'react-router-dom';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import PhoneIphoneRoundedIcon from '@mui/icons-material/PhoneIphoneRounded';
import PasswordRoundedIcon from '@mui/icons-material/PasswordRounded';
import SmsRoundedIcon from '@mui/icons-material/SmsRounded';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  CssBaseline,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import { ThemeProvider, createTheme, responsiveFontSizes } from '@mui/material/styles';
import {
  loginWithMobile,
  loginWithUsername,
  registerUser,
  verifyOtp,
} from './utils/auth';
import { MainLayout } from './components/Layout/MainLayout';
import { Dashboard } from './pages/Dashboard';
import { User } from './pages/User';
import { SalesOrder } from './pages/SalesOrder';
import { Brand } from './pages/Brand';

function TabPanel({ children, value, index }) {
  return (
    <Box
      role="tabpanel"
      hidden={value !== index}
      id={`auth-tabpanel-${index}`}
      aria-labelledby={`auth-tab-${index}`}
      sx={{ pt: 3 }}
    >
      {value === index ? children : null}
    </Box>
  );
}

function tabProps(index) {
  return {
    id: `auth-tab-${index}`,
    'aria-controls': `auth-tabpanel-${index}`,
  };
}

let theme = createTheme({
  palette: {
    primary: {
      main: '#0066cc', // Professional blue
      light: '#e6f0ff',
      dark: '#004499',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#6366f1', // Elegant indigo accent
      light: '#eef2ff',
      dark: '#4f46e5',
      contrastText: '#ffffff',
    },
    background: {
      default: '#f8fafc',
      paper: '#ffffff',
    },
    success: {
      main: '#10b981',
      light: '#d1fae5',
      dark: '#047857',
    },
    error: {
      main: '#ef4444',
      light: '#fee2e2',
      dark: '#dc2626',
    },
    warning: {
      main: '#f59e0b',
      light: '#fef3c7',
      dark: '#d97706',
    },
    info: {
      main: '#3b82f6',
      light: '#dbeafe',
      dark: '#1d4ed8',
    },
    divider: 'rgba(0, 0, 0, 0.08)',
    text: {
      primary: '#1e293b',
      secondary: '#64748b',
      disabled: 'rgba(30, 41, 59, 0.38)',
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'sans-serif',
    ].join(','),
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
      letterSpacing: '-0.02em',
      lineHeight: 1.2,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 700,
      letterSpacing: '-0.01em',
      lineHeight: 1.3,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 700,
      letterSpacing: '-0.01em',
      lineHeight: 1.3,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
      letterSpacing: '0em',
      lineHeight: 1.4,
    },
    body1: {
      fontSize: '1rem',
      fontWeight: 400,
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '0.875rem',
      fontWeight: 400,
      lineHeight: 1.57,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      fontSize: '1rem',
    },
    overline: {
      textTransform: 'uppercase',
      fontWeight: 700,
      fontSize: '0.75rem',
      letterSpacing: '0.12em',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollBehavior: 'smooth',
        },
        body: {
          background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
          minHeight: '100vh',
          color: '#1e293b',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid rgba(0, 0, 0, 0.06)',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
          },
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 8,
          minHeight: 44,
          paddingInline: 20,
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-1px)',
          },
          '&:active': {
            transform: 'translateY(0)',
          },
        },
        contained: {
          boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
          '&:hover': {
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          },
          '&:disabled': {
            backgroundColor: '#e2e8f0',
            color: 'rgba(30, 41, 59, 0.38)',
          },
        },
        outlined: {
          borderColor: 'rgba(0, 0, 0, 0.12)',
          '&:hover': {
            borderColor: 'currentColor',
            backgroundColor: 'rgba(0, 102, 204, 0.04)',
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        fullWidth: true,
        variant: 'outlined',
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            '& fieldset': {
              borderColor: 'rgba(0, 0, 0, 0.12)',
              transition: 'border-color 0.2s',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(0, 0, 0, 0.25)',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#0066cc',
              borderWidth: 2,
            },
          },
          '& .MuiOutlinedInput-input': {
            fontSize: '1rem',
            '&::placeholder': {
              color: 'rgba(100, 116, 139, 0.6)',
              opacity: 1,
            },
          },
          '& .MuiInputBase-input:autofill': {
            WebkitBoxShadow: '0 0 0 1000px #ffffff inset',
            WebkitTextFillColor: '#1e293b',
          },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          minHeight: 52,
          borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
        },
        indicator: {
          height: 3,
          borderRadius: '3px 3px 0 0',
          backgroundColor: '#0066cc',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          minHeight: 52,
          textTransform: 'none',
          fontSize: '1rem',
          fontWeight: 600,
          color: '#64748b',
          transition: 'color 0.2s',
          '&:hover': {
            color: '#0066cc',
            backgroundColor: 'rgba(0, 102, 204, 0.04)',
          },
          '&.Mui-selected': {
            color: '#0066cc',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 600,
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-2px)',
          },
        },
        filled: {
          backgroundColor: '#e6f0ff',
          color: '#004499',
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontSize: '0.95rem',
          fontWeight: 500,
          border: 'none',
        },
        standardSuccess: {
          backgroundColor: '#d1fae5',
          color: '#065f46',
        },
        standardError: {
          backgroundColor: '#fee2e2',
          color: '#7f1d1d',
        },
        standardWarning: {
          backgroundColor: '#fef3c7',
          color: '#78350f',
        },
        standardInfo: {
          backgroundColor: '#dbeafe',
          color: '#1e40af',
        },
        filled: {
          borderRadius: 8,
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: '#0066cc',
          fontWeight: 600,
          transition: 'color 0.2s',
          '&:hover': {
            color: '#004499',
            textDecoration: 'underline',
          },
        },
      },
    },
  },
});

theme = responsiveFontSizes(theme);

const shellSx = {
  position: 'relative',
  zIndex: 1,
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  py: { xs: 3, md: 5 },
};

const splitLayoutSx = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', md: '1.05fr 0.95fr' },
  gap: 3,
  alignItems: 'stretch',
};

const introCardSx = {
  minHeight: { xs: 'auto', md: 620 },
  color: '#1e293b',
  background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
  border: '1px solid rgba(0, 0, 0, 0.08)',
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
};

const formCardSx = {
  backgroundColor: '#ffffff',
  border: '1px solid rgba(0, 0, 0, 0.08)',
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
};

function FeatureChips() {
  return (
    <Stack direction="row" spacing={1.25} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {['MongoDB users', 'Username login', 'Mobile OTP login'].map((label) => (
        <Chip
          key={label}
          label={label}
          sx={{
            bgcolor: '#e6f0ff',
            color: '#004499',
            fontWeight: 600,
            fontSize: '0.875rem',
          }}
        />
      ))}
    </Stack>
  );
}

function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState(0);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [otpRequested, setOtpRequested] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [feedbackSeverity, setFeedbackSeverity] = useState('info');

  const handleCredentialLogin = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    const result = await loginWithUsername(username.trim(), password);
    if (!result.ok) {
      setFeedbackSeverity('error');
      setFeedback(result.message);
      setIsSubmitting(false);
      return;
    }

    navigate('/dashboard');
  };

  const handleOtpRequest = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    const result = await loginWithMobile(mobile.trim());
    if (!result.ok) {
      setFeedbackSeverity('error');
      setFeedback(result.message);
      setIsSubmitting(false);
      return;
    }

    setOtpRequested(true);
    setFeedbackSeverity('success');
    setFeedback('OTP generated. Use the code shown in the alert to continue.');
    setIsSubmitting(false);
    window.alert(`OTP: ${result.otp}`);
  };

  const handleOtpVerify = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    const result = await verifyOtp(mobile.trim(), otp.trim());
    if (!result.ok) {
      setFeedbackSeverity('error');
      setFeedback(result.message);
      setIsSubmitting(false);
      return;
    }

    navigate('/dashboard');
  };

  return (
    <Box component="main" sx={shellSx}>
      <Container maxWidth="lg">
        <Box sx={splitLayoutSx}>
          <Card sx={introCardSx}>
            <CardContent
              sx={{
                height: '100%',
                p: { xs: 3, md: 5 },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <Stack spacing={3.5}>
                <Typography
                  variant="overline"
                  sx={{ color: 'primary.main', letterSpacing: '0.24em', fontWeight: 700 }}
                >
                  Authentication Module
                </Typography>
                <Typography variant="h3">Login and registration from the markdown spec.</Typography>
                <Typography variant="body1" sx={{ maxWidth: 520, lineHeight: 1.8 }}>
                  This demo stores users in MongoDB through a small API, supports username and password login,
                  and simulates OTP login with a four-digit mobile code.
                </Typography>
              </Stack>

              <Stack spacing={3}>
                <FeatureChips />
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} useFlexGap>
                  <Alert severity="info" variant="outlined" sx={{ flex: 1, bgcolor: 'rgba(255,255,255,0.38)' }}>
                    Register with username, password, and mobile number in MongoDB.
                  </Alert>
                  <Alert severity="warning" variant="outlined" sx={{ flex: 1, bgcolor: 'rgba(255,255,255,0.38)' }}>
                    OTP is simulated with `alert()` for demo use only.
                  </Alert>
                </Stack>
              </Stack>
            </CardContent>
          </Card>

          <Card sx={formCardSx}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Stack spacing={3}>
                <Stack spacing={1}>
                  <Typography variant="overline" sx={{ color: 'primary.main', letterSpacing: '0.18em', fontWeight: 700 }}>
                    Login
                  </Typography>
                  <Typography variant="h4">Choose your sign-in method</Typography>
                  <Typography color="text.secondary">
                    Use username and password or switch to mobile OTP login.
                  </Typography>
                </Stack>

                <Box>
                  <Tabs
                    value={mode}
                    onChange={(_, nextValue) => {
                      setMode(nextValue);
                      setFeedback('');
                    }}
                    aria-label="Login methods"
                    variant="fullWidth"
                  >
                    <Tab icon={<LockRoundedIcon />} iconPosition="start" label="Username Login" {...tabProps(0)} />
                    <Tab icon={<SmsRoundedIcon />} iconPosition="start" label="Mobile OTP" {...tabProps(1)} />
                  </Tabs>

                  <TabPanel value={mode} index={0}>
                    <Box component="form" onSubmit={handleCredentialLogin}>
                      <Stack spacing={2}>
                        <TextField
                          id="login-username"
                          label="Username"
                          value={username}
                          onChange={(event) => setUsername(event.target.value)}
                          placeholder="testuser"
                          autoComplete="username"
                          slotProps={{
                            input: {
                              startAdornment: <PersonRoundedIcon sx={{ color: 'primary.main', mr: 1 }} />,
                            },
                          }}
                        />
                        <TextField
                          id="login-password"
                          label="Password"
                          type="password"
                          value={password}
                          onChange={(event) => setPassword(event.target.value)}
                          placeholder="123456"
                          autoComplete="current-password"
                          slotProps={{
                            input: {
                              startAdornment: <PasswordRoundedIcon sx={{ color: 'primary.main', mr: 1 }} />,
                            },
                          }}
                        />
                        <Button type="submit" variant="contained" size="large">
                          {isSubmitting ? 'Signing in...' : 'Login'}
                        </Button>
                      </Stack>
                    </Box>
                  </TabPanel>

                  <TabPanel value={mode} index={1}>
                    <Stack spacing={2}>
                      <Box component="form" onSubmit={handleOtpRequest}>
                        <Stack spacing={2}>
                          <TextField
                            id="login-mobile"
                            label="Mobile Number"
                            value={mobile}
                            onChange={(event) => setMobile(event.target.value)}
                            placeholder="9876543210"
                            slotProps={{
                              htmlInput: {
                                inputMode: 'numeric',
                                pattern: '[0-9]{10}',
                              },
                              input: {
                                startAdornment: <PhoneIphoneRoundedIcon sx={{ color: 'primary.main', mr: 1 }} />,
                              },
                            }}
                          />
                          <Button type="submit" variant="contained" size="large" disabled={isSubmitting}>
                            {isSubmitting ? 'Generating...' : 'Generate OTP'}
                          </Button>
                        </Stack>
                      </Box>

                      <Box component="form" onSubmit={handleOtpVerify}>
                        <Stack spacing={2}>
                          <TextField
                            id="login-otp"
                            label="Enter OTP"
                            value={otp}
                            onChange={(event) => setOtp(event.target.value)}
                            placeholder="4-digit code"
                            disabled={!otpRequested}
                            helperText={otpRequested ? 'Enter the four-digit code from the alert.' : 'Generate OTP first.'}
                            slotProps={{
                              htmlInput: {
                                inputMode: 'numeric',
                                pattern: '[0-9]{4}',
                              },
                              input: {
                                startAdornment: <SmsRoundedIcon sx={{ color: 'primary.main', mr: 1 }} />,
                              },
                            }}
                          />
                          <Button type="submit" variant="outlined" size="large" disabled={!otpRequested || isSubmitting}>
                            {isSubmitting ? 'Verifying...' : 'Verify OTP'}
                          </Button>
                        </Stack>
                      </Box>
                    </Stack>
                  </TabPanel>
                </Box>

                {feedback ? (
                  <Alert severity={feedbackSeverity} variant="filled">
                    {feedback}
                  </Alert>
                ) : null}

                <Typography color="text.secondary">
                  Need an account?{' '}
                  <Box
                    component={RouterLink}
                    to="/register"
                    sx={{ color: 'primary.main', fontWeight: 700, textDecoration: 'none' }}
                  >
                    Create one
                  </Box>
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Box>
      </Container>
    </Box>
  );
}

function RegisterPage() {
  const navigate = useNavigate();
  const [formState, setFormState] = useState({
    username: '',
    password: '',
    mobile: '',
  });
  const [feedback, setFeedback] = useState('');
  const [feedbackSeverity, setFeedbackSeverity] = useState('error');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field) => (event) => {
    setFormState((current) => ({
      ...current,
      [field]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    const result = await registerUser({
      username: formState.username.trim(),
      password: formState.password,
      mobile: formState.mobile.trim(),
    });

    if (!result.ok) {
      setFeedbackSeverity('error');
      setFeedback(result.message);
      setIsSubmitting(false);
      return;
    }

    navigate('/login');
  };

  return (
    <Box component="main" sx={shellSx}>
      <Container maxWidth="sm">
        <Card sx={formCardSx}>
          <CardContent sx={{ p: { xs: 3, md: 4 } }}>
            <Stack spacing={3}>
              <Stack spacing={1}>
                <Typography variant="overline" sx={{ color: 'primary.main', letterSpacing: '0.18em', fontWeight: 700 }}>
                  Register
                </Typography>
                <Typography variant="h4">Create your local demo account</Typography>
                <Typography color="text.secondary">
                  Username, password, and mobile number are stored in MongoDB through the API so you can test both login methods against persistent data.
                </Typography>
              </Stack>

              <Box component="form" onSubmit={handleSubmit}>
                <Stack spacing={2}>
                  <TextField
                    id="register-username"
                    label="Username"
                    value={formState.username}
                    onChange={updateField('username')}
                    placeholder="Choose a username"
                    autoComplete="username"
                    slotProps={{
                      input: {
                        startAdornment: <PersonRoundedIcon sx={{ color: 'primary.main', mr: 1 }} />,
                      },
                    }}
                  />
                  <TextField
                    id="register-password"
                    label="Password"
                    type="password"
                    value={formState.password}
                    onChange={updateField('password')}
                    placeholder="Choose a password"
                    autoComplete="new-password"
                    slotProps={{
                      input: {
                        startAdornment: <LockRoundedIcon sx={{ color: 'primary.main', mr: 1 }} />,
                      },
                    }}
                  />
                  <TextField
                    id="register-mobile"
                    label="Mobile Number"
                    value={formState.mobile}
                    onChange={updateField('mobile')}
                    placeholder="10-digit mobile number"
                    slotProps={{
                      htmlInput: {
                        inputMode: 'numeric',
                        pattern: '[0-9]{10}',
                      },
                      input: {
                        startAdornment: <PhoneIphoneRoundedIcon sx={{ color: 'primary.main', mr: 1 }} />,
                      },
                    }}
                  />
                  <Button type="submit" variant="contained" size="large" disabled={isSubmitting}>
                    {isSubmitting ? 'Creating account...' : 'Register'}
                  </Button>
                </Stack>
              </Box>

              {feedback ? (
                <Alert severity={feedbackSeverity} variant="filled">
                  {feedback}
                </Alert>
              ) : null}

              <Typography color="text.secondary">
                Already registered?{' '}
                <Box
                  component={RouterLink}
                  to="/login"
                  sx={{ color: 'primary.main', fontWeight: 700, textDecoration: 'none' }}
                >
                  Go to login
                </Box>
              </Typography>
            </Stack>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}

function SuccessPage() {
  const navigate = useNavigate();

  return (
    <Box component="main" sx={shellSx}>
      <Container maxWidth="sm">
        <Card sx={formCardSx}>
          <CardContent sx={{ p: { xs: 3, md: 5 } }}>
            <Stack spacing={3} alignItems="flex-start">
              <Chip icon={<CheckCircleRoundedIcon />} label="Success" color="success" />
              <Typography variant="h4">Login Successfully</Typography>
              <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
                You have successfully logged in! Welcome to the application. You will be redirected to the dashboard.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} useFlexGap>
                <Button
                  variant="contained"
                  onClick={() => navigate('/dashboard')}
                >
                  Go to Dashboard
                </Button>
                <Button component={RouterLink} to="/login" variant="outlined">
                  Login Again
                </Button>
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* Protected Routes with MainLayout */}
        <Route
          path="/dashboard"
          element={
            <MainLayout userName={localStorage.getItem('username') || 'User'}>
              <Dashboard />
            </MainLayout>
          }
        />
        <Route
          path="/user"
          element={
            <MainLayout userName={localStorage.getItem('username') || 'User'}>
              <User />
            </MainLayout>
          }
        />
        <Route
          path="/sales-order"
          element={
            <MainLayout userName={localStorage.getItem('username') || 'User'}>
              <SalesOrder />
            </MainLayout>
          }
        />
        <Route
          path="/brand"
          element={
            <MainLayout userName={localStorage.getItem('username') || 'User'}>
              <Brand />
            </MainLayout>
          }
        />

        <Route path="/success" element={<SuccessPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;

