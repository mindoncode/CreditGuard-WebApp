import { createSlice } from '@reduxjs/toolkit';
import { Slice } from '@reduxjs/toolkit/src/createSlice';

import { getDisputeLettersThunk } from './thunk';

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
  name: 'dispute-letter',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getDisputeLettersThunk.pending, (state) => {
        state.status = 'loading';
        state.data = null;
      })
      .addCase(getDisputeLettersThunk.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(getDisputeLettersThunk.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { logoutAction } = slice.actions;

export default slice.reducer;
