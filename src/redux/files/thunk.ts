import { createAsyncThunk } from '@reduxjs/toolkit';

import http from '../../utils/http';
import { File } from './types';

export const createFileThunk = createAsyncThunk(
  '/me/files/create',
  async (
    data: Omit<File, 'id' | 'createdAt' | 'updatedAt'>,
    { rejectWithValue },
  ) => {
    try {
      const response = await http.post('/me/files', data);
      return response.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'BAD_REQUEST':
          return rejectWithValue({
            message: 'Oops, Error while uploading file',
          });
        default:
          return rejectWithValue({
            message: '❌ Error while uploading file!',
          });
      }
    }
  },
);

export const getFilesThunk = createAsyncThunk(
  '/me/files/get',
  async (_, { rejectWithValue }) => {
    try {
      const response = await http.get('/me/files');
      return response.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'BAD_REQUEST':
          return rejectWithValue({
            message: 'Oops, Error while getting file list',
          });
        default:
          return rejectWithValue({
            message: '❌ Error while getting files list!',
          });
      }
    }
  },
);

export const deleteFileThunk = createAsyncThunk(
  '/me/files/delete',
  async (data: { fileId: number }, { rejectWithValue }) => {
    try {
      const response = await http.delete(`/me/files/${data.fileId}`);
      return response.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'BAD_REQUEST':
          return rejectWithValue({
            message: 'Oops, Error while deleting file',
          });
        default:
          return rejectWithValue({
            message: '❌ Error while deleting files!',
          });
      }
    }
  },
);

export const createFileUploadUrlThunk = createAsyncThunk(
  '/me/files/url/create',
  async (data: { key: string; type: string }, { rejectWithValue }) => {
    try {
      const response = await http.post('/me/files/presigned-put-url', {
        key: data.key,
        contentType: data.type,
      });
      return response.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'BAD_REQUEST':
          return rejectWithValue({
            message: 'Oops, Error while uploading file',
          });
        default:
          return rejectWithValue({
            message: '❌ Error while uploading file!',
          });
      }
    }
  },
);

export const getFileUrlThunk = createAsyncThunk(
  '/me/files/url/get',
  async (data: { key: string; type: string }, { rejectWithValue }) => {
    try {
      const response = await http.post('/me/files/presigned-get-url', {
        key: data.key,
      });
      return response.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'BAD_REQUEST':
          return rejectWithValue({
            message: 'Oops, Error while getting file url',
          });
        default:
          return rejectWithValue({
            message: '❌ Error while uploading file url!',
          });
      }
    }
  },
);
