import { createSlice } from '@reduxjs/toolkit';
import { Slice } from '@reduxjs/toolkit/src/createSlice';

import { getSubscriptionThunk } from './thunk';

const initialState: {
  data: null | object;
  status: string;
  error: string | undefined;
} = {
  data: null,
  status: 'idle',
  error: undefined,
};

export const slice: Slice = createSlice({
  name: 'subscription',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getSubscriptionThunk.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getSubscriptionThunk.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(getSubscriptionThunk.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default slice.reducer;
