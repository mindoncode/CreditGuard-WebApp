import { createAsyncThunk } from '@reduxjs/toolkit';

import http from '../../utils/http';
import { Address } from './types';

export const createAddressThunk = createAsyncThunk(
  'address/create',
  async (
    data: Omit<Address, 'id' | 'createdAt' | 'updatedAt'>,
    { rejectWithValue },
  ) => {
    try {
      const response = await http.post('/me/addresses', data);
      return response.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'BAD_REQUEST':
          return rejectWithValue({
            message: "Oops, couldn't create your address 😥",
          });
        default:
          return rejectWithValue({ message: '❌ Create Address!' });
      }
    }
  },
);
export const getAddressThunk = createAsyncThunk(
  'address/get',
  async (_, { rejectWithValue }) => {
    try {
      const response = await http.get('/me/addresses');
      return response.data?.length ? response.data[0] : response.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'NOT_FOUND':
          return rejectWithValue({
            message: "Oops, couldn't find your address 🙅",
          });
        default:
          return rejectWithValue({ message: '❌ Get Address!' });
      }
    }
  },
);
export const updateAddressThunk = createAsyncThunk(
  'address/update',
  async (
    data: { address: Address; addressId: number },
    { rejectWithValue },
  ) => {
    try {
      const { addressId, address } = data;
      const response = await http.put(`/me/addresses/${addressId}`, address);
      return response.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'BAD_REQUEST':
          return rejectWithValue({
            message: "Oops, couldn't update your address 😥",
          });
        default:
          return rejectWithValue({ message: '❌ Update Address!' });
      }
    }
  },
);
