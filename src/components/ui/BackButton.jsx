import { Button } from '@mui/material';
import { ArrowBackIosNewOutlined } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const BackButton = ({ to = '/dashboard', label = 'Back to Dashboard' }) => {
  const navigate = useNavigate();

  return (
    <Button
      onClick={() => navigate(to)}
      startIcon={<ArrowBackIosNewOutlined sx={{ fontSize: '13px !important' }} />}
      size="small"
      sx={{
        color: 'text.secondary',
        backgroundColor: 'transparent',
        border: '1.5px solid',
        borderColor: 'divider',
        borderRadius: '8px',
        px: 2,
        py: 0.75,
        fontSize: '0.8125rem',
        fontWeight: 500,
        mb: 3,
        '&:hover': {
          backgroundColor: 'rgba(0,0,0,0.04)',
          borderColor: 'text.secondary',
          transform: 'none',
          '& .MuiButton-startIcon': {
            transform: 'translateX(-2px)',
          },
        },
        '& .MuiButton-startIcon': {
          transition: 'transform 200ms ease',
        },
      }}
    >
      {label}
    </Button>
  );
};

export default BackButton;
