import React, { useState } from 'react';
import { 
  TextField, Button, Typography, Link, Box, Card, CardContent, 
  Radio, RadioGroup, FormControlLabel, FormControl, 
  Stepper, Step, StepLabel, Checkbox
} from '@mui/material';
import { motion } from 'framer-motion';
import loginimage from "../../assets/img/homepage.png";

const Login = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [userType, setUserType] = useState('');
  const [formData, setFormData] = useState({
    employeeId: '',
    department: '',
    email: '',
    phone: '',
    password: '',
    rememberMe: false
  });

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleUserTypeChange = (event) => {
    setUserType(event.target.value);
  };

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Add your form submission logic here
    console.log('Form submitted:', formData);
  };

  const steps = ['Select Account Type', 'Login'];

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
      {/* Left side - Heading and Description */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        style={{
          flex: '1',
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
          <Typography 
            variant="h3" 
            component="h1" 
            gutterBottom 
            sx={{ fontWeight: 'bold', fontSize: { xs: '2rem', md: '3rem' } }}
          >
            Welcome Back!
          </Typography>
          <Typography 
            variant="h6" 
            sx={{ mt: 2, fontSize: { xs: '1rem', md: '1.25rem' } }}
          >
            {activeStep === 0 ? (
              "Select your account type to continue"
            ) : (
              userType === 'employee' ? 
              "Employee Portal - Access your work dashboard" : 
              "Customer Portal - Manage your account"
            )}
          </Typography>
        </Box>
      </motion.div>

      {/* Right side - Login Card */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        style={{
          flex: '1',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '2rem',
        }}
      >
        <Card
          sx={{
            width: '100%',
            maxWidth: 500,
            p: { xs: 3, md: 4 },
            boxShadow: 8,
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderRadius: 4,
          }}
        >
          <CardContent>
            <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>

            {activeStep === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Typography variant="h5" component="h2" gutterBottom align="center">
                  Select Your Account Type
                </Typography>
                
                <FormControl component="fieldset" sx={{ mt: 3, width: '100%' }}>
                  <RadioGroup
                    aria-label="account-type"
                    name="account-type"
                    value={userType}
                    onChange={handleUserTypeChange}
                    sx={{ gap: 2 }}
                  >
                    <Card 
                      variant="outlined" 
                      sx={{ 
                        p: 2, 
                        borderColor: userType === 'employee' ? 'primary.main' : 'divider',
                        backgroundColor: userType === 'employee' ? 'rgba(25, 118, 210, 0.08)' : 'background.paper'
                      }}
                    >
                      <FormControlLabel 
                        value="employee" 
                        control={<Radio color="primary" />} 
                        label={
                          <Box sx={{ ml: 1 }}>
                            <Typography variant="subtitle1">Employee</Typography>
                            <Typography variant="body2" color="textSecondary">
                              Company staff and administrators
                            </Typography>
                          </Box>
                        } 
                        sx={{ width: '100%', m: 0 }}
                      />
                    </Card>
                    
                    <Card 
                      variant="outlined" 
                      sx={{ 
                        p: 2, 
                        borderColor: userType === 'customer' ? 'primary.main' : 'divider',
                        backgroundColor: userType === 'customer' ? 'rgba(25, 118, 210, 0.08)' : 'background.paper'
                      }}
                    >
                      <FormControlLabel 
                        value="customer" 
                        control={<Radio color="primary" />} 
                        label={
                          <Box sx={{ ml: 1 }}>
                            <Typography variant="subtitle1">Customer</Typography>
                            <Typography variant="body2" color="textSecondary">
                              Clients and service users
                            </Typography>
                          </Box>
                        } 
                        sx={{ width: '100%', m: 0 }}
                      />
                    </Card>
                  </RadioGroup>
                </FormControl>
                
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
                  <Button
                    variant="contained"
                    onClick={handleNext}
                    disabled={!userType}
                    sx={{ width: '100%' }}
                  >
                    Continue
                  </Button>
                </Box>
              </motion.div>
            ) : (

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Typography variant="h5" component="h2" gutterBottom align="center">
                  {userType === 'employee' ? 'Employee Login' : 'Customer Login'}
                </Typography>
                
                <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
                  {userType === 'employee' ? (
                    <>
                      <TextField
                        margin="normal"
                        required
                        fullWidth
                        id="employee-id"
                        label="Employee ID"
                        name="employeeId"
                        autoComplete="employee-id"
                        autoFocus
                        value={formData.employeeId}
                        onChange={handleInputChange}
                        helperText="Enter your unique employee ID (e.g., EMP-1234)"
                      />
                      <TextField
                        margin="normal"
                        required
                        fullWidth
                        name="department"
                        label="Department"
                        type="text"
                        id="department"
                        value={formData.department}
                        onChange={handleInputChange}
                        helperText="Enter your department name (e.g., IT, HR)"
                      />
                      <TextField
                        margin="normal"
                        required
                        fullWidth
                        name="password"
                        label="Password"
                        type="password"
                        id="password"
                        autoComplete="current-password"
                        value={formData.password}
                        onChange={handleInputChange}
                      />
                    </>
                  ) : (
                    <>
                      <TextField
                        margin="normal"
                        required
                        fullWidth
                        id="email"
                        label="Email Address"
                        name="email"
                        autoComplete="email"
                        autoFocus
                        value={formData.email}
                        onChange={handleInputChange}
                        helperText="Enter your registered email address"
                      />
                      <TextField
                        margin="normal"
                        required
                        fullWidth
                        name="phone"
                        label="Phone Number"
                        type="tel"
                        id="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        helperText="Enter your phone number (e.g., +1-123-456-7890)"
                      />
                      <TextField
                        margin="normal"
                        required
                        fullWidth
                        name="password"
                        label="Password"
                        type="password"
                        id="password"
                        autoComplete="current-password"
                        value={formData.password}
                        onChange={handleInputChange}
                      />
                      <FormControlLabel
                        control={
                          <Checkbox 
                            name="rememberMe" 
                            checked={formData.rememberMe} 
                            onChange={handleInputChange}
                            color="primary" 
                          />
                        }
                        label="Remember me"
                      />
                    </>
                  )}
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
                    <Button
                      variant="outlined"
                      onClick={handleBack}
                    >
                      Back
                    </Button>
                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                    >
                      Login
                    </Button>
                  </Box>

                  <Typography variant="body2" align="center" sx={{ mt: 2 }}>
                    {userType === 'employee' ? (
                      <>
                        Forgot your password?{' '}
                        <Link href="/employee/reset" underline="hover">
                          Reset here
                        </Link>
                      </>
                    ) : (
                      <>
                        Don't have an account?{' '}
                        <Link href="/signup" underline="hover">
                          Sign Up
წ
                        </Link>
                      </>
                    )}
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