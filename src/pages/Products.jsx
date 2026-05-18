import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../features/products/productSlice';
import { DataGrid } from '@mui/x-data-grid';
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  Chip,
  Paper,
  Skeleton,
} from '@mui/material';
import { SearchOutlined } from '@mui/icons-material';
import PageLayout from '../components/layout/PageLayout';
import BackButton from '../components/ui/BackButton';
import PageHeader from '../components/ui/PageHeader';

const columns = [
  {
    field: 'id',
    headerName: 'ID',
    width: 70,
    renderCell: (params) => (
      <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
        #{params.value}
      </Typography>
    ),
  },
  {
    field: 'title',
    headerName: 'Product Name',
    flex: 1,
    minWidth: 200,
    renderCell: (params) => (
      <Typography
        variant="body2"
        sx={{ fontWeight: 500, color: 'text.primary' }}
      >
        {params.value}
      </Typography>
    ),
  },
  {
    field: 'price',
    headerName: 'Price',
    width: 110,
    renderCell: (params) => (
      <Typography variant="body2" sx={{ fontWeight: 600, color: 'success.dark' }}>
        ${params.value?.toFixed(2)}
      </Typography>
    ),
  },
  {
    field: 'brand',
    headerName: 'Brand',
    width: 150,
    renderCell: (params) => (
      <Chip
        label={params.value || '—'}
        size="small"
        sx={{
          backgroundColor: 'rgba(79,70,229,0.07)',
          color: 'primary.dark',
          fontWeight: 500,
          fontSize: '0.75rem',
          height: 22,
          border: '1px solid rgba(79,70,229,0.15)',
        }}
      />
    ),
  },
  {
    field: 'category',
    headerName: 'Category',
    width: 160,
    renderCell: (params) => (
      <Chip
        label={params.value || '—'}
        size="small"
        sx={{
          backgroundColor: 'rgba(16,185,129,0.07)',
          color: 'success.dark',
          fontWeight: 500,
          fontSize: '0.75rem',
          height: 22,
          border: '1px solid rgba(16,185,129,0.15)',
          textTransform: 'capitalize',
        }}
      />
    ),
  },
];

const Products = () => {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);
  const [search, setSearch] = useState('');

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const filtered = products.filter(
    (p) =>
      p.title?.toLowerCase().includes(search.toLowerCase()) ||
      p.brand?.toLowerCase().includes(search.toLowerCase()) ||
      p.category?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageLayout>
      <BackButton />

      <PageHeader
        title="Products"
        subtitle={`${filtered.length} of ${products.length} products`}
      />

      {/* Search bar */}
      <Box sx={{ mb: 3 }}>
        <TextField
          fullWidth
          placeholder="Search by name, brand, or category…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchOutlined sx={{ color: 'text.secondary', fontSize: 20 }} />
              </InputAdornment>
            ),
          }}
          sx={{ maxWidth: 420 }}
        />
      </Box>

      {/* Empty state */}
      {!loading && filtered.length === 0 && products.length > 0 && (
        <Box
          sx={{
            textAlign: 'center',
            py: 8,
            color: 'text.secondary',
          }}
        >
          <SearchOutlined sx={{ fontSize: 48, opacity: 0.3, mb: 1 }} />
          <Typography variant="body1" fontWeight={500}>
            No results for &ldquo;{search}&rdquo;
          </Typography>
          <Typography variant="body2" sx={{ mt: 0.5 }}>
            Try a different keyword.
          </Typography>
        </Box>
      )}

      {/* Loading skeletons */}
      {loading && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} variant="rectangular" height={52} sx={{ borderRadius: '8px' }} />
          ))}
        </Box>
      )}

      {/* DataGrid */}
      {!loading && (
        <Paper
          elevation={0}
          sx={{
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: '14px',
            overflow: 'hidden',
            '& .MuiDataGrid-root': {
              border: 'none',
              fontFamily: 'inherit',
            },
            '& .MuiDataGrid-columnHeaders': {
              backgroundColor: '#f8f9fc',
              borderBottom: '1px solid',
              borderColor: 'divider',
              minHeight: '48px !important',
              maxHeight: '48px !important',
            },
            '& .MuiDataGrid-columnHeaderTitle': {
              fontWeight: 600,
              fontSize: '0.8rem',
              color: 'text.secondary',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            },
            '& .MuiDataGrid-row': {
              transition: 'background-color 150ms ease',
              '&:hover': {
                backgroundColor: 'rgba(79,70,229,0.03)',
              },
            },
            '& .MuiDataGrid-cell': {
              borderBottom: '1px solid',
              borderColor: 'divider',
              display: 'flex',
              alignItems: 'center',
            },
            '& .MuiDataGrid-footerContainer': {
              borderTop: '1px solid',
              borderColor: 'divider',
              backgroundColor: '#f8f9fc',
            },
            '& .MuiDataGrid-selectedRowCount': {
              display: 'none',
            },
          }}
        >
          <DataGrid
            rows={filtered}
            columns={columns}
            pageSizeOptions={[10, 25, 50]}
            initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
            disableRowSelectionOnClick
            autoHeight
          />
        </Paper>
      )}
    </PageLayout>
  );
};

export default Products;
