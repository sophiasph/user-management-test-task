import React, { useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import type { User, UserFormValues } from '../types/user';

interface UserModalProps {
  open: boolean;
  mode: 'create' | 'edit';
  initialData?: User | null;
  onClose: () => void;
  onSubmit: (values: UserFormValues, id?: number) => void;
}

export const UserModal: React.FC<UserModalProps> = ({
  open,
  mode,
  initialData,
  onClose,
  onSubmit,
}) => {
  const { register, handleSubmit, reset } = useForm<UserFormValues>();

  useEffect(() => {
    if (initialData) {
      reset({ name: initialData.name, email: initialData.email });
    } else {
      reset({ name: '', email: '' });
    }
  }, [initialData, reset]);

  const submitHandler = (data: UserFormValues) => {
    if (mode === 'edit' && initialData) {
      onSubmit(data, initialData.id);
    } else {
      onSubmit(data);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth='sm'>
      <DialogTitle>
        {mode === 'create' ? 'Create User' : 'Edit User'}
      </DialogTitle>

      <DialogContent>
        <form id='user-form' onSubmit={handleSubmit(submitHandler)}>
          <TextField
            label='Name'
            fullWidth
            margin='dense'
            {...register('name', { required: 'Name is required' })}
          />
          <TextField
            label='Email'
            type='email'
            fullWidth
            margin='dense'
            {...register('email', { required: 'Email is required' })}
          />
        </form>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button type='submit' form='user-form' variant='contained'>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};
