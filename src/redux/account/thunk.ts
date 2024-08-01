import { createAsyncThunk } from '@reduxjs/toolkit';

import http from '../../utils/http';

const getAccountThunk = createAsyncThunk(
  'account/get',
  async (_, { rejectWithValue }) => {
    try {
      const response = await http.get('/me/report');
      const id = response?.data.id;
      console.log({ response, id });
      const account = await http.get(`/me/report/${id}/accounts`);
      return account.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'BAD_REQUEST':
          return rejectWithValue({
            message: 'Oops, Error while getting account list',
          });
        default:
          return rejectWithValue({
            message: '❌ Error while getting account list!',
          });
      }
    }
  },
);

export default getAccountThunk;
