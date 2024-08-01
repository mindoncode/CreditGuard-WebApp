import { createAsyncThunk } from '@reduxjs/toolkit';

import { Any } from '../../types';
import http from '../../utils/http';
import { User } from './types';

export const createUserThunk = createAsyncThunk(
  'user/create',
  async (
    data: Omit<User, 'id' | 'createdAt' | 'updatedAt'>,
    { rejectWithValue },
  ) => {
    try {
      const response = await http.post('/me', data);
      return response.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'BAD_REQUEST':
          return rejectWithValue({
            message: "Oops, couldn't create your profile 😥",
          });
        case 'CONFLICT':
          return rejectWithValue({
            message: `${error.error.description} 👀`,
          });
        default:
          return rejectWithValue({ message: '❌ Create Profile!' });
      }
    }
  },
);
export const getUserThunk = createAsyncThunk(
  'user/get',
  async (_, { rejectWithValue }) => {
    try {
      const response = await http.get('/me');
      return response.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'NOT_FOUND':
          return rejectWithValue({ message: "Oops, couldn't find you 🙅" });
        default:
          return rejectWithValue({ message: '❌ Get Profile!' });
      }
    }
  },
);
export const updateUserThunk = createAsyncThunk(
  'user/update',
  async (
    data: Omit<User, 'createdAt' | 'updatedAt'>,
    { getState, rejectWithValue },
  ) => {
    try {
      const currentState: Any = getState();
      const payload = { ...currentState.user.data, ...data };
      const keysToRemove = [
        'bitdefenderStatus',
        'bitdefenderSubscriptionStatus',
        'identityIqStatus',
        'identityIqSubscriptionStatus',
        'updatedAt',
        'createdAt',
      ];
      keysToRemove.forEach((key) => {
        delete payload[key];
      });
      const response = await http.put('/me', payload);
      return response.data;
    } catch (error: any) {
      console.log(error);
      switch (error.error.code) {
        case 'BAD_REQUEST':
          return rejectWithValue({
            message: "Oops, couldn't update your profile 😥",
          });
        default:
          return rejectWithValue({ message: '❌ Update Profile!' });
      }
    }
  },
);
