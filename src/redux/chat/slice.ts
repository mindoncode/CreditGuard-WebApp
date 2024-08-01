import { createSlice } from '@reduxjs/toolkit';
import { Slice } from '@reduxjs/toolkit/src/createSlice';

import { getChatThunk } from './thunk';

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
  name: 'chat',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getChatThunk.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getChatThunk.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(getChatThunk.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default slice.reducer;
