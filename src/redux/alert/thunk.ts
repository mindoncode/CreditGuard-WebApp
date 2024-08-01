import { createAsyncThunk } from '@reduxjs/toolkit';

import http from '../../utils/http';

export const getAlertsThunk = createAsyncThunk(
  'alert/get',
  async (_, { rejectWithValue }) => {
    try {
      const response = await http.get('/me/alerts');
      return response.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'NOT_FOUND':
          return rejectWithValue({
            message: "Oops, couldn't find alerts 🙅",
          });
        default:
          return rejectWithValue({ message: '❌ Get alerts!' });
      }
    }
  },
);

export const createAlertThunk = createAsyncThunk('alert/get', async () => {
  return [];
});
