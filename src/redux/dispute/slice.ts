import { createSlice } from '@reduxjs/toolkit';
import { Slice } from '@reduxjs/toolkit/src/createSlice';

import { getDisputesThunk } from './thunk';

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
  name: 'dispute',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getDisputesThunk.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getDisputesThunk.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(getDisputesThunk.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { logoutAction } = slice.actions;

export default slice.reducer;
