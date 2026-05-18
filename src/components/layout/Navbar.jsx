import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Tooltip,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  LogoutOutlined,
  DashboardOutlined,
} from '@mui/icons-material';
import { useDispatch } from 'react-redux';
import { logout } from '../../features/auth/authSlice';
import { useNavigate, Link, useLocation } from 'react-router-dom';

const navLinks = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Products', path: '/products' },
  { label: 'Todos', path: '/todos' },
];

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        top: 0,
        zIndex: 100,
        borderBottom: '1px solid',
        borderColor: 'divider',
        backdropFilter: 'blur(8px)',
        backgroundColor: 'rgba(255,255,255,0.92)',
      }}
    >
      <Toolbar sx={{ minHeight: 64, px: { xs: 2, sm: 3 } }}>
        {/* Brand */}
        <Box
          component={Link}
          to="/dashboard"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            textDecoration: 'none',
            mr: 4,
          }}
        >
          <Box
            sx={{
              width: 30,
              height: 30,
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <DashboardOutlined sx={{ color: '#fff', fontSize: 16 }} />
          </Box>
          {!isMobile && (
            <Typography
              variant="subtitle1"
              fontWeight={700}
              sx={{ color: 'text.primary', letterSpacing: '-0.01em' }}
            >
              Vishal
            </Typography>
          )}
        </Box>

        {/* Nav links */}
        {!isMobile && (
          <Box sx={{ display: 'flex', gap: 0.5, flex: 1 }}>
            {navLinks.map((link) => {
              const active = location.pathname === link.path;
              return (
                <Button
                  key={link.path}
                  component={Link}
                  to={link.path}
                  size="small"
                  sx={{
                    px: 1.75,
                    py: 0.75,
                    borderRadius: '8px',
                    fontSize: '0.875rem',
                    fontWeight: active ? 600 : 500,
                    color: active ? 'primary.main' : 'text.secondary',
                    backgroundColor: active ? 'rgba(79,70,229,0.08)' : 'transparent',
                    '&:hover': {
                      backgroundColor: active
                        ? 'rgba(79,70,229,0.12)'
                        : 'rgba(0,0,0,0.04)',
                      transform: 'none',
                    },
                  }}
                >
                  {link.label}
                </Button>
              );
            })}
          </Box>
        )}

        <Box sx={{ ml: 'auto' }}>
          {isMobile ? (
            <Tooltip title="Logout">
              <IconButton
                onClick={handleLogout}
                size="small"
                sx={{
                  color: 'error.main',
                  border: '1.5px solid',
                  borderColor: 'error.light',
                  borderRadius: '8px',
                  p: '6px',
                  '&:hover': { backgroundColor: 'rgba(239,68,68,0.06)' },
                }}
              >
                <LogoutOutlined fontSize="small" />
              </IconButton>
            </Tooltip>
          ) : (
            <Button
              onClick={handleLogout}
              size="small"
              startIcon={<LogoutOutlined />}
              sx={{
                color: 'error.main',
                borderColor: 'error.light',
                border: '1.5px solid',
                borderRadius: '8px',
                px: 2,
                py: 0.75,
                fontSize: '0.8125rem',
                fontWeight: 500,
                '&:hover': {
                  backgroundColor: 'rgba(239,68,68,0.06)',
                  borderColor: 'error.main',
                  transform: 'none',
                },
              }}
            >
              Logout
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
