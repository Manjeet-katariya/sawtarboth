// src/components/login/Login.jsx
import React, { useState, useContext, useEffect, useRef } from 'react';
import {
  TextField,
  Button,
  Typography,
  Link,
  Box,
  Card,
  CardContent,
  Tabs,
  Tab,
  FormControlLabel,
  Checkbox,
  Radio,
  RadioGroup,
  Stepper,
  Step,
  StepLabel,
  Alert,
  CircularProgress,
  IconButton,
  InputAdornment,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../manageApi/context/AuthContext.jsx';
import loginimage from '../../assets/img/homepage.png';
import { toast } from 'react-toastify'; // Make sure you have react-toastify installed
import { ShoppingCartOutlined as ShoppingFilled, RocketOutlined as RocketFilled } from '@ant-design/icons'; // Example icons

const Login = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [activeStep, setActiveStep] = useState(0);
  const [userType, setUserType] = useState('');
  const [vendorType, setVendorType] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    dateOfBirth: '',
    mobileNumber: '',
    rememberMe: false,
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  const { login, isAuthenticated, user, token } = useContext(AuthContext);
  const navigate = useNavigate();

  // Prevent multiple redirects
  const hasRedirected = useRef(false);

  // Redirect after successful login
  useEffect(() => {
    if (isAuthenticated && user && token && !hasRedirected.current) {
      hasRedirected.current = true;

      const userName = user?.name || user?.firstName || "Partner";
      const roleCode = user?.role?.code?.toString() || user?.role || "2";

      const isVendor = ['5', '6'].includes(roleCode);
      const themeColor = isVendor ? "#03A4F4" : "#5C039B";
      const themeIcon = isVendor ? <ShoppingFilled /> : <RocketFilled />;

      toast.success(
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            background: 'rgba(255,255,255,0.2)',
            borderRadius: '50%',
            width: 40, height: 40,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            {React.cloneElement(themeIcon, { style: { color: '#fff', fontSize: 20 } })}
          </div>
          <div>
            <div style={{ fontWeight: 'bold', fontSize: '16px' }}>Welcome, {userName}</div>
            <div style={{ fontSize: '13px', opacity: 0.9 }}>Login Successful</div>
          </div>
        </div>,
        {
          position: "top-center",
          autoClose: 2000,
          style: {
            background: isVendor
              ? "linear-gradient(135deg, #03A4F4, #0077b6)"
              : "linear-gradient(135deg, #5C039B, #8E44AD)",
            color: "#fff",
            borderRadius: "16px",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.45)",
            border: "1px solid rgba(255,255,255,0.2)",
            padding: "16px"
          }
        }
      );

      setTimeout(() => {
        const rolePathMap = {
          "0": "/dashboard/superadmin",
          "1": "/dashboard/admin",
          "2": "/dashboard/customer",
          "5": "/dashboard/vendor-b2c",
          "6": "/dashboard/vendor-b2b",
          "7": "/dashboard/freelancer",
        };
        const path = rolePathMap[roleCode] || "/dashboard";
        navigate(path, { replace: true });
      }, 2000);
    }
  }, [isAuthenticated, user, token, navigate]);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
    setActiveStep(0);
    setUserType('');
    setVendorType('');
    setErrors({});
    setSuccessMessage('');
    setFormData({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      dateOfBirth: '',
      mobileNumber: '',
      rememberMe: false,
    });
    hasRedirected.current = false;
  };

  const handleNext = () => {
    if (!userType) {
      setErrors({ general: 'Please select an account type' });
      return;
    }
    if (userType === 'vendor' && !vendorType) {
      setErrors({ general: 'Please select a vendor type (B2B or B2C)' });
      return;
    }
    setActiveStep(1);
    setErrors({});
  };

  const handleBack = () => {
    setActiveStep(0);
    setErrors({});
    setSuccessMessage('');
  };

  const handleUserTypeChange = (e) => {
    setUserType(e.target.value);
    setVendorType('');
    setErrors({});
  };

  const handleVendorTypeChange = (e) => {
    setVendorType(e.target.value);
    setErrors({});
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    if (errors.general) {
      setErrors(prev => ({ ...prev, general: '' }));
    }
  };

  const handleTogglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!emailRegex.test(formData.email)) newErrors.email = 'Invalid email format';

    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';

    if (activeTab === 'register') {
      if (!formData.name.trim()) newErrors.name = 'Full name is required';
      if (!formData.confirmPassword) newErrors.confirmPassword = 'Confirm password is required';
      else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';

      if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
      else {
        const dob = new Date(formData.dateOfBirth);
        const today = new Date();
        const age = today.getFullYear() - dob.getFullYear();
        if (age < 18) newErrors.dateOfBirth = 'You must be at least 18 years old';
      }
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccessMessage('');
    setLoading(true);

    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      setLoading(false);
      return;
    }

    try {
      let endpoint;

      if (activeTab === 'login') {
        switch (userType) {
          case 'customer':
            endpoint = '/customer/login';
            break;
          case 'employee':
            endpoint = '/auth/employee/login';
            break;
          case 'vendor':
            endpoint = vendorType === 'b2b' ? '/vendor/b2b/login' : '/vendor/b2c/login';
            break;
          case 'business':
            endpoint = '/business/login';
            break;
          case 'freelancer':
            endpoint = '/freelancer/b2c/login/';
            break;
          default:
            throw new Error('Invalid account type selected');
        }

        const credentials = { email: formData.email.toLowerCase().trim(), password: formData.password };
        await login(endpoint, credentials);

      } else { // register
        if (userType !== 'customer') {
          setErrors({ general: 'Only customer registration is currently supported.' });
          setLoading(false);
          return;
        }

        // Note: Registration is not handled in AuthContext yet. You need a register function.
        // For now, we'll just show success (you should implement actual registration)
        setSuccessMessage('Registration successful! Please login.');
        setTimeout(() => {
          setActiveTab('login');
          setActiveStep(1);
        }, 1500);
      }
    } catch (err) {
      setErrors({ general: err.message || 'Authentication failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const steps = ['Select Account Type', activeTab === 'login' ? 'Login' : 'Register'];

  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        backgroundImage: `url(${loginimage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        flexDirection: { xs: 'column', md: 'row' },
      }}
    >
      {/* Left Side - Welcome Text */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '2rem',
          color: '#fff',
          textAlign: 'center',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(4px)',
        }}
      >
        <Box>
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', fontSize: { xs: '2rem', md: '3rem' } }}>
            {activeTab === 'login' ? 'Welcome Back!' : 'Join Us Today!'}
          </Typography>
          <Typography variant="h6" sx={{ mt: 2 }}>
            {activeStep === 0
              ? 'Select your account type to continue'
              : activeTab === 'login'
                ? `${userType.charAt(0).toUpperCase() + userType.slice(1)} Portal`
                : 'Create Your Customer Account'}
          </Typography>
        </Box>
      </motion.div>

      {/* Right Side - Form */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '2rem',
        }}
      >
        <Card sx={{ width: '100%', maxWidth: 500, p: { xs: 3, md: 4 }, boxShadow: 8, backgroundColor: 'rgba(255, 255, 255, 0.95)', borderRadius: 4 }}>
          <CardContent>
            <Tabs value={activeTab} onChange={handleTabChange} centered sx={{ mb: 3 }}>
              <Tab label="Login" value="login" />
              <Tab label="Register" value="register" />
            </Tabs>

            <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
              {steps.map((label) => (
                <Step key={label}><StepLabel>{label}</StepLabel></Step>
              ))}
            </Stepper>

            {errors.general && <Alert severity="error" sx={{ mb: 2 }}>{errors.general}</Alert>}
            {successMessage && <Alert severity="success" sx={{ mb: 2 }}>{successMessage}</Alert>}
            {loading && <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}><CircularProgress /></Box>}

            {/* Step 1: Select Account Type */}
            {activeStep === 0 ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Typography variant="h5" align="center" gutterBottom>Select Account Type</Typography>
                <RadioGroup value={userType} onChange={handleUserTypeChange} sx={{ mt: 3, gap: 2 }}>
                  {['employee', 'customer', 'vendor', 'business', 'freelancer'].map((type) => (
                    <Card
                      key={type}
                      variant="outlined"
                      sx={{
                        p: 2,
                        borderColor: userType === type ? 'primary.main' : 'divider',
                        backgroundColor: userType === type ? 'primary.50' : 'background.paper',
                      }}
                    >
                      <FormControlLabel
                        value={type}
                        control={<Radio />}
                        label={
                          <Box sx={{ ml: 1 }}>
                            <Typography variant="subtitle1">
                              {type.charAt(0).toUpperCase() + type.slice(1)}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {type === 'vendor' ? 'Choose B2B or B2C' : `${type} portal access`}
                            </Typography>
                          </Box>
                        }
                        sx={{ width: '100%', m: 0 }}
                      />
                      {type === 'vendor' && userType === 'vendor' && (
                        <Box sx={{ ml: 6, mt: 2 }}>
                          <Typography variant="subtitle2">Vendor Type:</Typography>
                          <RadioGroup value={vendorType} onChange={handleVendorTypeChange}>
                            <FormControlLabel value="b2b" control={<Radio size="small" />} label="B2B" />
                            <FormControlLabel value="b2c" control={<Radio size="small" />} label="B2C" />
                          </RadioGroup>
                        </Box>
                      )}
                    </Card>
                  ))}
                </RadioGroup>

                <Button
                  fullWidth
                  variant="contained"
                  onClick={handleNext}
                  disabled={!userType || (userType === 'vendor' && !vendorType)}
                  sx={{ mt: 4 }}
                >
                  Continue
                </Button>
              </motion.div>
            ) : (
              /* Step 2: Login/Register Form */
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Typography variant="h5" align="center" gutterBottom>
                  {activeTab === 'login'
                    ? `${userType.charAt(0).toUpperCase() + userType.slice(1)}${userType === 'vendor' ? ` (${vendorType?.toUpperCase()})` : ''} Login`
                    : 'Customer Registration'}
                </Typography>

                <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
                  {activeTab === 'register' && (
                    <>
                      <TextField
                        margin="normal"
                        required
                        fullWidth
                        name="name"
                        label="Full Name"
                        value={formData.name}
                        onChange={handleInputChange}
                        error={!!errors.name}
                        helperText={errors.name}
                      />
                      <TextField
                        margin="normal"
                        required
                        fullWidth
                        name="dateOfBirth"
                        label="Date of Birth"
                        type="date"
                        InputLabelProps={{ shrink: true }}
                        value={formData.dateOfBirth}
                        onChange={handleInputChange}
                        error={!!errors.dateOfBirth}
                        helperText={errors.dateOfBirth}
                      />
                      <TextField
                        margin="normal"
                        fullWidth
                        name="mobileNumber"
                        label="Mobile Number (Optional)"
                        type="tel"
                        value={formData.mobileNumber}
                        onChange={handleInputChange}
                      />
                    </>
                  )}

                  <TextField
                    margin="normal"
                    required
                    fullWidth
                    name="email"
                    label="Email Address"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    error={!!errors.email}
                    helperText={errors.email}
                  />

                  <TextField
                    margin="normal"
                    required
                    fullWidth
                    name="password"
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleInputChange}
                    error={!!errors.password}
                    helperText={errors.password}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={handleTogglePasswordVisibility} edge="end">
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />

                  {activeTab === 'register' && (
                    <TextField
                      margin="normal"
                      required
                      fullWidth
                      name="confirmPassword"
                      label="Confirm Password"
                      type={showPassword ? 'text' : 'password'}
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      error={!!errors.confirmPassword}
                      helperText={errors.confirmPassword}
                    />
                  )}

                  {activeTab === 'login' && (
                    <FormControlLabel
                      control={<Checkbox name="rememberMe" checked={formData.rememberMe} onChange={handleInputChange} />}
                      label="Remember me"
                    />
                  )}

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3, gap: 2 }}>
                    <Button variant="outlined" onClick={handleBack} fullWidth>
                      Back
                    </Button>
                    <Button type="submit" variant="contained" disabled={loading} fullWidth>
                      {activeTab === 'login' ? 'Login' : 'Register'}
                    </Button>
                  </Box>

                  <Typography variant="body2" align="center" sx={{ mt: 3 }}>
                    {activeTab === 'login' ? (
                      <>
                        Don't have an account?{' '}
                        <Link component="button" onClick={() => { setActiveTab('register'); setUserType('customer'); setActiveStep(1); }}>
                          Register as Customer
                        </Link>
                      </>
                    ) : (
                      <>
                        Already have an account?{' '}
                        <Link component="button" onClick={() => { setActiveTab('login'); setActiveStep(0); }}>
                          Login
                        </Link>
                      </>
                    )}
                  </Typography>

                  <Typography variant="body2" align="center" sx={{ mt: 2 }}>
                    <Link href="/sawtar/admin/login" underline="hover">
                      Admin / Superadmin Login →
                    </Link>
                  </Typography>
                </Box>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </Box>
  );
};

export default Login;