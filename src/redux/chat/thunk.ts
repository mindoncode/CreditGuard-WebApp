import { createAsyncThunk } from '@reduxjs/toolkit';

import { AI_HOST_API } from '../../config';
import http from '../../utils/http';

// eslint-disable-next-line import/prefer-default-export
export const getChatThunk = createAsyncThunk(
  'chat/get',
  async (_, { rejectWithValue }) => {
    try {
      const response = await http.get(`/getChats`, {
        baseURL: AI_HOST_API.BASE_URL,
      });
      return response.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'NOT_FOUND':
          return rejectWithValue({
            message: "Oops, couldn't find your chat 🙅",
          });
        default:
          return rejectWithValue({ nessage: '❌ Get chat!' });
      }
    }
  },
);
