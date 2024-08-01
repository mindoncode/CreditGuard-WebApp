import { createSlice } from '@reduxjs/toolkit';
import { Slice } from '@reduxjs/toolkit/src/createSlice';

import { enrollUserThunk, verifySecurityQuestionsThunk } from './thunk';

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
  name: 'identity-iq',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(enrollUserThunk.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(enrollUserThunk.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(enrollUserThunk.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(verifySecurityQuestionsThunk.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(verifySecurityQuestionsThunk.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default slice.reducer;
