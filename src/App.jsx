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
      main: '#b14d18',
      light: '#f4d3b4',
      dark: '#7e3310',
    },
    secondary: {
      main: '#2d5960',
    },
    background: {
      default: '#f7efe3',
      paper: 'rgba(255, 252, 247, 0.92)',
    },
    success: {
      main: '#2e7d57',
    },
  },
  shape: {
    borderRadius: 24,
  },
  typography: {
    fontFamily: ['Trebuchet MS', 'Segoe UI Variable Text', 'sans-serif'].join(','),
    h1: {
      fontFamily: ['Georgia', 'Times New Roman', 'serif'].join(','),
      fontWeight: 700,
      letterSpacing: '-0.04em',
      lineHeight: 0.98,
    },
    h4: {
      fontFamily: ['Georgia', 'Times New Roman', 'serif'].join(','),
      fontWeight: 700,
      letterSpacing: '-0.03em',
    },
    button: {
      textTransform: 'none',
      fontWeight: 700,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          background:
            'radial-gradient(circle at top left, rgba(255, 242, 205, 0.96), transparent 32%), linear-gradient(180deg, #fffaf4 0%, #f3e1c8 100%)',
          minHeight: '100vh',
          '&::before': {
            content: '""',
            position: 'fixed',
            inset: 0,
            pointerEvents: 'none',
            background:
              'radial-gradient(circle at 18% 20%, rgba(255, 214, 163, 0.34), transparent 20%), radial-gradient(circle at 85% 8%, rgba(177, 77, 24, 0.16), transparent 16%), radial-gradient(circle at 72% 78%, rgba(255, 235, 202, 0.42), transparent 20%)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backdropFilter: 'blur(14px)',
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 16,
          minHeight: 48,
          paddingInline: 18,
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        fullWidth: true,
        variant: 'outlined',
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          minHeight: 56,
          backgroundColor: '#f1e4d3',
          borderRadius: 18,
          padding: 4,
        },
        indicator: {
          height: '100%',
          borderRadius: 14,
          backgroundColor: '#fffaf4',
          zIndex: 0,
        },
        flexContainer: {
          gap: 6,
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          zIndex: 1,
          minHeight: 48,
          borderRadius: 14,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 999,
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
  color: '#332113',
  background:
    'radial-gradient(circle at top left, rgba(255, 242, 205, 0.98), transparent 42%), linear-gradient(160deg, #fff1cf 0%, #efcfac 100%)',
  border: '1px solid rgba(97, 58, 16, 0.08)',
  boxShadow: '0 24px 72px rgba(91, 53, 13, 0.14)',
};

const formCardSx = {
  backgroundColor: 'background.paper',
  border: '1px solid rgba(95, 58, 18, 0.1)',
  boxShadow: '0 24px 72px rgba(66, 44, 15, 0.12)',
};

function FeatureChips() {
  return (
    <Stack direction="row" spacing={1.25} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {['MongoDB users', 'Username login', 'Mobile OTP login'].map((label) => (
        <Chip
          key={label}
          label={label}
          sx={{
            bgcolor: 'rgba(255,255,255,0.72)',
            color: '#4c321c',
            fontWeight: 600,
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

    navigate('/success');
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

    navigate('/success');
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
  return (
    <Box component="main" sx={shellSx}>
      <Container maxWidth="sm">
        <Card sx={formCardSx}>
          <CardContent sx={{ p: { xs: 3, md: 5 } }}>
            <Stack spacing={3} alignItems="flex-start">
              <Chip icon={<CheckCircleRoundedIcon />} label="Success" color="success" />
              <Typography variant="h4">Login Successfully</Typography>
              <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
                The demo authentication flow completed and redirected to the success page exactly as described in the markdown specification.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} useFlexGap>
                <Button component={RouterLink} to="/login" variant="contained">
                  Login Again
                </Button>
                <Button component={RouterLink} to="/register" variant="outlined">
                  Register Another User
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
        <Route path="/success" element={<SuccessPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;

