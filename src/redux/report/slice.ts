import { createSlice } from '@reduxjs/toolkit';
import { Slice } from '@reduxjs/toolkit/src/createSlice';

import { getReportByIdThunk, getReportThunk, listReportsThunk } from './thunk';

const initialState: {
  data: null | object;
  list: null | object[];
  status: string;
  error: string | undefined;
} = {
  data: null,
  list: [],
  status: 'idle',
  error: undefined,
};

export const slice: Slice = createSlice({
  name: 'report',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getReportThunk.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getReportThunk.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(getReportThunk.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(listReportsThunk.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(listReportsThunk.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload;
      })
      .addCase(listReportsThunk.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(getReportByIdThunk.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getReportByIdThunk.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = <any[]>state.list?.map((listItem: any) => ({
          ...listItem,
          ...(listItem.data.id === action.payload.reportId
            ? action.payload
            : {}),
        }));
      })
      .addCase(getReportByIdThunk.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { logoutAction } = slice.actions;

export default slice.reducer;
