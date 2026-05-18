import { Link } from 'react-router-dom';
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardActionArea,
  Chip,
} from '@mui/material';
import {
  InventoryOutlined,
  ChecklistOutlined,
  ArrowForwardOutlined,
} from '@mui/icons-material';
import PageLayout from '../components/layout/PageLayout';

const navCards = [
  {
    label: 'Products',
    description: 'Browse and search the product catalog with filtering and pagination.',
    path: '/products',
    icon: InventoryOutlined,
    iconColor: '#4f46e5',
    iconBg: 'rgba(79,70,229,0.1)',
    badge: 'DataGrid',
    badgeColor: 'primary',
  },
  {
    label: 'Todos',
    description: 'Manage your tasks with full CRUD — create, edit, and delete todos.',
    path: '/todos',
    icon: ChecklistOutlined,
    iconColor: '#10b981',
    iconBg: 'rgba(16,185,129,0.1)',
    badge: 'CRUD',
    badgeColor: 'success',
  },
];

const Dashboard = () => {
  return (
    <PageLayout>
      {/* Header */}
      <Box sx={{ mb: 5 }}>
        <Typography
          variant="h4"
          fontWeight={700}
          sx={{ letterSpacing: '-0.025em', color: 'text.primary' }}
        >
          Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mt: 0.75 }}>
          Welcome back. Select a section below to get started.
        </Typography>
      </Box>

      {/* Navigation cards */}
      <Typography
        variant="overline"
        sx={{
          color: 'text.secondary',
          fontWeight: 600,
          letterSpacing: '0.1em',
          mb: 2,
          display: 'block',
        }}
      >
        Sections
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
          gap: 2.5,
        }}
      >
        {navCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card
              key={card.path}
              elevation={0}
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: '14px',
                transition: 'all 220ms ease',
                '&:hover': {
                  borderColor: card.iconColor,
                  boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              <CardActionArea
                component={Link}
                to={card.path}
                sx={{ borderRadius: '14px', p: 0 }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                      mb: 2,
                    }}
                  >
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: '12px',
                        backgroundColor: card.iconBg,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon sx={{ color: card.iconColor, fontSize: 22 }} />
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Chip
                        label={card.badge}
                        size="small"
                        color={card.badgeColor}
                        sx={{ height: 20, fontSize: '0.6875rem', fontWeight: 600, opacity: 0.85 }}
                      />
                      <ArrowForwardOutlined sx={{ fontSize: 16, color: 'text.secondary' }} />
                    </Box>
                  </Box>

                  <Typography
                    variant="subtitle1"
                    fontWeight={700}
                    sx={{ color: 'text.primary', mb: 0.5, letterSpacing: '-0.01em' }}
                  >
                    {card.label}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                    {card.description}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          );
        })}
      </Box>
    </PageLayout>
  );
};

export default Dashboard;
