import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, deleteTodo, updateTodo } from '../features/todos/todoSlice';

import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  IconButton,
  Tooltip,
  Chip,
  Fade,
  InputAdornment,
} from '@mui/material';
import {
  AddOutlined,
  EditOutlined,
  DeleteOutlineOutlined,
  ChecklistOutlined,
  SaveOutlined,
  CloseOutlined,
  FormatListBulletedOutlined,
} from '@mui/icons-material';
import PageLayout from '../components/layout/PageLayout';
import BackButton from '../components/ui/BackButton';
import PageHeader from '../components/ui/PageHeader';

const Todos = () => {
  const dispatch = useDispatch();
  const { todos } = useSelector((state) => state.todos);

  const [text, setText] = useState('');
  const [editId, setEditId] = useState(null);

  const handleSubmit = () => {
    if (!text.trim()) return;
    if (editId !== null) {
      dispatch(updateTodo({ id: editId, text: text.trim() }));
      setEditId(null);
    } else {
      dispatch(addTodo(text.trim()));
    }
    setText('');
  };

  const handleEdit = (todo) => {
    setText(todo.text);
    setEditId(todo.id);
  };

  const handleCancelEdit = () => {
    setText('');
    setEditId(null);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit();
    if (e.key === 'Escape') handleCancelEdit();
  };

  const isEditing = editId !== null;

  return (
    <PageLayout maxWidth="720px">
      <BackButton />

      <PageHeader
        title="Todo Manager"
        subtitle="Add, edit, and remove your tasks"
        action={
          todos.length > 0 && (
            <Chip
              icon={<ChecklistOutlined sx={{ fontSize: '14px !important' }} />}
              label={`${todos.length} task${todos.length !== 1 ? 's' : ''}`}
              size="small"
              sx={{
                backgroundColor: 'rgba(79,70,229,0.08)',
                color: 'primary.main',
                fontWeight: 600,
                border: '1px solid rgba(79,70,229,0.2)',
                height: 28,
              }}
            />
          )
        }
      />

      {/* Input section */}
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          mb: 3,
          border: '1.5px solid',
          borderColor: isEditing ? 'primary.main' : 'divider',
          borderRadius: '14px',
          backgroundColor: isEditing ? 'rgba(79,70,229,0.02)' : 'background.paper',
          transition: 'all 200ms ease',
        }}
      >
        {isEditing && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
            <EditOutlined sx={{ fontSize: 14, color: 'primary.main' }} />
            <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 600 }}>
              Editing task
            </Typography>
          </Box>
        )}

        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
          <TextField
            fullWidth
            placeholder={isEditing ? 'Update your task…' : 'Add a new task…'}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  {isEditing ? (
                    <EditOutlined sx={{ color: 'primary.main', fontSize: 18 }} />
                  ) : (
                    <AddOutlined sx={{ color: 'text.secondary', fontSize: 18 }} />
                  )}
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '8px',
                backgroundColor: '#fff',
                '& fieldset': {
                  borderColor: isEditing ? 'rgba(79,70,229,0.4)' : 'divider',
                },
              },
            }}
          />

          {isEditing && (
            <Tooltip title="Cancel (Esc)">
              <IconButton
                onClick={handleCancelEdit}
                size="small"
                sx={{
                  color: 'text.secondary',
                  border: '1.5px solid',
                  borderColor: 'divider',
                  borderRadius: '8px',
                  p: '7px',
                  flexShrink: 0,
                  '&:hover': { borderColor: 'text.secondary', backgroundColor: 'rgba(0,0,0,0.04)' },
                }}
              >
                <CloseOutlined fontSize="small" />
              </IconButton>
            </Tooltip>
          )}

          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={!text.trim()}
            startIcon={isEditing ? <SaveOutlined /> : <AddOutlined />}
            sx={{
              flexShrink: 0,
              px: 2.5,
              py: 1,
              borderRadius: '8px',
              fontWeight: 600,
              background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
              boxShadow: '0 2px 8px rgba(79,70,229,0.3)',
              '&:hover': {
                background: 'linear-gradient(135deg, #4338ca, #6d28d9)',
                boxShadow: '0 4px 12px rgba(79,70,229,0.4)',
                transform: 'translateY(-1px)',
              },
              '&:active': { transform: 'translateY(0)' },
              '&.Mui-disabled': {
                background: '#e5e7eb',
                color: '#9ca3af',
                boxShadow: 'none',
              },
            }}
          >
            {isEditing ? 'Save' : 'Add'}
          </Button>
        </Box>

        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block', ml: 0.5 }}>
          Press Enter to {isEditing ? 'save' : 'add'}{isEditing ? ', Esc to cancel' : ''}
        </Typography>
      </Paper>

      {/* Empty state */}
      {todos.length === 0 && (
        <Fade in>
          <Box
            sx={{
              textAlign: 'center',
              py: 8,
              px: 3,
              border: '2px dashed',
              borderColor: 'divider',
              borderRadius: '14px',
              backgroundColor: 'background.paper',
            }}
          >
            <FormatListBulletedOutlined
              sx={{ fontSize: 48, color: 'text.muted', opacity: 0.3, mb: 1.5 }}
            />
            <Typography variant="subtitle1" fontWeight={600} color="text.primary">
              No tasks yet
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              Add your first task using the field above.
            </Typography>
          </Box>
        </Fade>
      )}

      {/* Todo list */}
      {todos.length > 0 && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {todos.map((todo, index) => {
            const isBeingEdited = editId === todo.id;
            return (
              <Fade in key={todo.id} timeout={200} style={{ transitionDelay: `${index * 30}ms` }}>
                <Paper
                  elevation={0}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 2,
                    px: 2.5,
                    py: 1.75,
                    border: '1.5px solid',
                    borderColor: isBeingEdited ? 'primary.light' : 'divider',
                    borderRadius: '12px',
                    backgroundColor: isBeingEdited ? 'rgba(79,70,229,0.03)' : 'background.paper',
                    transition: 'all 180ms ease',
                    '&:hover': {
                      borderColor: isBeingEdited ? 'primary.light' : 'rgba(79,70,229,0.25)',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                    },
                  }}
                >
                  {/* Index + text */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, minWidth: 0 }}>
                    <Box
                      sx={{
                        width: 26,
                        height: 26,
                        borderRadius: '7px',
                        backgroundColor: isBeingEdited
                          ? 'rgba(79,70,229,0.12)'
                          : 'rgba(0,0,0,0.04)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          fontWeight: 700,
                          color: isBeingEdited ? 'primary.main' : 'text.secondary',
                          lineHeight: 1,
                        }}
                      >
                        {index + 1}
                      </Typography>
                    </Box>

                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 500,
                        color: 'text.primary',
                        lineHeight: 1.5,
                        wordBreak: 'break-word',
                      }}
                    >
                      {todo.text}
                    </Typography>

                    {isBeingEdited && (
                      <Chip
                        label="editing"
                        size="small"
                        sx={{
                          height: 18,
                          fontSize: '0.6rem',
                          fontWeight: 700,
                          backgroundColor: 'rgba(79,70,229,0.1)',
                          color: 'primary.main',
                          flexShrink: 0,
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                        }}
                      />
                    )}
                  </Box>

                  {/* Actions */}
                  <Box sx={{ display: 'flex', gap: 0.75, flexShrink: 0 }}>
                    <Tooltip title="Edit">
                      <IconButton
                        onClick={() => handleEdit(todo)}
                        size="small"
                        sx={{
                          color: isBeingEdited ? 'primary.main' : 'text.secondary',
                          borderRadius: '8px',
                          p: '6px',
                          border: '1px solid transparent',
                          '&:hover': {
                            color: 'primary.main',
                            backgroundColor: 'rgba(79,70,229,0.08)',
                            border: '1px solid rgba(79,70,229,0.2)',
                          },
                        }}
                      >
                        <EditOutlined sx={{ fontSize: 16 }} />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Delete">
                      <IconButton
                        onClick={() => dispatch(deleteTodo(todo.id))}
                        size="small"
                        sx={{
                          color: 'text.secondary',
                          borderRadius: '8px',
                          p: '6px',
                          border: '1px solid transparent',
                          '&:hover': {
                            color: 'error.main',
                            backgroundColor: 'rgba(239,68,68,0.08)',
                            border: '1px solid rgba(239,68,68,0.2)',
                          },
                        }}
                      >
                        <DeleteOutlineOutlined sx={{ fontSize: 16 }} />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Paper>
              </Fade>
            );
          })}
        </Box>
      )}
    </PageLayout>
  );
};

export default Todos;
