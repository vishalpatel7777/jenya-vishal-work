import { Box } from '@mui/material';
import Navbar from './Navbar';

const PageLayout = ({ children, maxWidth = '1200px' }) => {
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f7f8fc', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <Box
        component="main"
        sx={{
          flex: 1,
          width: '100%',
          maxWidth,
          mx: 'auto',
          px: { xs: 2, sm: 3, md: 4 },
          py: { xs: 3, sm: 4, md: 5 },
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default PageLayout;
