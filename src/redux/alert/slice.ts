import { createSlice } from '@reduxjs/toolkit';
import { Slice } from '@reduxjs/toolkit/src/createSlice';

import { getAlertsThunk } from './thunk';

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
  name: 'alert',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAlertsThunk.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getAlertsThunk.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(getAlertsThunk.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { logoutAction } = slice.actions;

export default slice.reducer;
