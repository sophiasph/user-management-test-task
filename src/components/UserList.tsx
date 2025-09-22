import React, { useEffect, useState } from 'react';
import axios from 'axios';
import type { User, UserFormValues } from '../types/user';
import { UserModal } from './UserModal';
import {
  Button,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
  Typography,
  Box,
} from '@mui/material';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

export const UserList: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios.get<User[]>(API_URL);

        setUsers(data);
        setLoading(false);
      } catch {
        setError(true);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleOpenCreate = () => {
    setModalMode('create');
    setSelectedUser(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (user: User) => {
    setModalMode('edit');
    setSelectedUser(user);
    setModalOpen(true);
  };

  const handleClose = () => setModalOpen(false);

  const handleSubmit = async (values: UserFormValues, id?: number) => {
    try {
      if (modalMode === 'create') {
        const { data: newUser } = await axios.post<User>(API_URL, values);

        setUsers((prev) => [...prev, newUser]);
      } else if (modalMode === 'edit' && id) {
        const { data: updatedUser } = await axios.put<User>(
          `${API_URL}/${id}`,
          values
        );

        setUsers((prev) =>
          prev.map((u) => (u.id === id ? updatedUser : u))
        );
      }

      handleClose();
    } catch {
      alert('Something went wrong!');
    }
  };

  if (loading) {
    return <CircularProgress />;
  }
  if (error) {
    return <Typography color='error'>Failed to load users</Typography>;
  }

  return (
    <Box p={3}>
      <Button variant='contained' onClick={handleOpenCreate} sx={{ mb: 2 }}>
        Create User
      </Button>

      <List>
        {users.map((user) => (
          <ListItem
            key={user.id}
            secondaryAction={
              <Button onClick={() => handleOpenEdit(user)}>Edit</Button>
            }
          >
            <ListItemText primary={user.name} secondary={user.email} />
          </ListItem>
        ))}
      </List>

      <UserModal
        open={modalOpen}
        mode={modalMode}
        initialData={selectedUser}
        onClose={handleClose}
        onSubmit={handleSubmit}
      />
    </Box>
  );
};
