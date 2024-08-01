import { createAsyncThunk } from '@reduxjs/toolkit';

import http from '../../utils/http';

export const createDisputeThunk = createAsyncThunk(
  'dispute/create',
  async (data, { rejectWithValue }) => {
    try {
      const response = await http.post('/me/disputes', data);
      return response.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'BAD_REQUEST':
          return rejectWithValue({
            message: 'Oops, Error while generating dispute',
          });
        default:
          return rejectWithValue({
            message: '❌ Error while generating dispute!',
          });
      }
    }
  },
);

export const getDisputesThunk = createAsyncThunk(
  'dispute/get',
  async (_, { rejectWithValue }) => {
    try {
      const response = await http.get('/me/disputes');
      return response.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'BAD_REQUEST':
          return rejectWithValue({
            message: 'Oops, Error while getting dispute list',
          });
        default:
          return rejectWithValue({
            message: '❌ Error while getting dispute list!',
          });
      }
    }
  },
);
