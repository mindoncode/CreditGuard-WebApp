import { createAsyncThunk } from '@reduxjs/toolkit';

import http from '../../utils/http';

export const getCreditScoresThunk = createAsyncThunk(
  'credit-score/get',
  async (_, { rejectWithValue }) => {
    try {
      const response = await http.get('/me/scores');
      return response.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'NOT_FOUND':
          return rejectWithValue({
            message: "Oops, couldn't find credit scores 🙅",
          });
        default:
          return rejectWithValue({ message: '❌ Get credit scores!' });
      }
    }
  },
);

export const createCreditScoresThunk = createAsyncThunk(
  'credit-score/get',
  async () => {
    return [];
  },
);
