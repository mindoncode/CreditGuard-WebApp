import { createAsyncThunk } from '@reduxjs/toolkit';

import { Any } from '../../types';
import http from '../../utils/http';
import { Protection } from './types';

export const createProtectionThunk = createAsyncThunk(
  'protection/create',
  async (data: Protection, { getState, rejectWithValue }) => {
    try {
      const currentState: Any = getState();
      const response = await http.post('/me/protection-level', {
        ...{
          goals: [],
          familyMembers: 'no-additional-members',
          identityMonitoring: [],
          fraudProtection: [],
          malwareAndVpn: [],
          actionPlan: [],
          emails: [],
          phoneNumbers: [],
          medicalIds: [],
          bankAccounts: [],
          drivingLicences: [],
          passports: [],
          family: [],
        },
        ...currentState.protection.data,
        ...data,
      });
      return response.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'BAD_REQUEST':
          return rejectWithValue({
            message: "Oops, couldn't create your protection level 😥",
          });
        default:
          return rejectWithValue({ message: '❌ Create Protection Level!' });
      }
    }
  },
);
export const getProtectionThunk = createAsyncThunk(
  'protection/get',
  async (_, { rejectWithValue }) => {
    try {
      const response = await http.get('/me/protection-level');
      return response.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'NOT_FOUND':
          return rejectWithValue({
            message: "Oops, couldn't find protection level 🙅",
          });
        default:
          return rejectWithValue({ message: '❌ Get Protection Level!' });
      }
    }
  },
);
