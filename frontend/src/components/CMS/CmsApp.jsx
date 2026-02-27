// 1. FIXED CmsApp.jsx – Render <CmsRoutes /> as children
import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline, CircularProgress, Box } from '@mui/material';
import { useSelector } from 'react-redux';
// ✅ Local CMS imports
import CmsLayout from './components/layout/CmsLayout';
import CmsRoutes from './routes';
import { cmsTheme } from './theme/cmsTheme';
import './styles/cms-tailwind.css';

const CmsApp = () => {
  const { loading } = useSelector(s => s.auth);

  if (loading) {
    return (
      <ThemeProvider theme={cmsTheme}>
        <CssBaseline />
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
          <CircularProgress size={56} />
        </Box>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={cmsTheme}>
      <CssBaseline />
      <CmsLayout>
        <CmsRoutes />  {/* ← Renders dynamic routes INSIDE layout */}
      </CmsLayout>
    </ThemeProvider>
  );
};

export default CmsApp;