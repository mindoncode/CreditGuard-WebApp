import { createAsyncThunk } from '@reduxjs/toolkit';

import http from '../../utils/http';

export const createDisputeLetterThunk = createAsyncThunk(
  'dispute-letter/generate',
  async (
    data: { disputeRoundId: string; payload: any },
    { rejectWithValue },
  ) => {
    try {
      const response = await http.post(
        `/dispute-letter/${data.disputeRoundId}/generate`,
        data.payload || {},
      );
      return response.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'NOT_FOUND':
          return rejectWithValue({
            message: "Oops, couldn't create dispute letter 🙅",
          });
        case 'BAD_REQUEST':
          return rejectWithValue({
            message:
              error.error.description ??
              "Oops, couldn't create dispute letter 🙅",
          });
        default:
          return rejectWithValue({ message: '❌ Create dispute letter!' });
      }
    }
  },
);

export const sendDisputeLetterThunk = createAsyncThunk(
  'dispute-rounds',
  async (
    data: { disputeRoundId: string; payload: any },
    { rejectWithValue },
  ) => {
    try {
      const response = await http.post(
        `/dispute-rounds/${data.disputeRoundId}`,
        data.payload || {},
      );
      return response.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'NOT_FOUND':
          return rejectWithValue({
            message: "Oops, couldn't send dispute letter 🙅",
          });
        default:
          return rejectWithValue({ message: '❌ Send dispute letter!' });
      }
    }
  },
);

export const getDisputeLettersThunk = createAsyncThunk(
  'dispute-letter/list',
  async (data: { disputeRoundId: string }, { rejectWithValue }) => {
    try {
      const response = await http.get(`/dispute-letter/${data.disputeRoundId}`);
      return response.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'NOT_FOUND':
          return rejectWithValue({
            message: "Oops, couldn't find dispute letter 🙅",
          });
        default:
          return rejectWithValue({ message: '❌ Get dispute letter!' });
      }
    }
  },
);
