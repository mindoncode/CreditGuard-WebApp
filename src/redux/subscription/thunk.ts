import { createAsyncThunk } from '@reduxjs/toolkit';

import http from '../../utils/http';
import { getStripePlan, PlanState } from '../../utils/stripe';

// eslint-disable-next-line import/prefer-default-export
export const getSubscriptionThunk = createAsyncThunk(
  'subscription/get',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await http.get('/me/subscriptions');
      const stripePlan = getStripePlan(data.priceId);
      return {
        ...data,
        planName: stripePlan?.plan,
        planType: stripePlan?.type,
        planState:
          data.status === 'trialing' ? PlanState.TRIAL : PlanState.PAID,
      };
    } catch (error: any) {
      switch (error.error.code) {
        case 'NOT_FOUND':
          return rejectWithValue({
            message: "Oops, couldn't find your subscription 🙅",
          });
        default:
          return rejectWithValue({ nessage: '❌ Get Subscription!' });
      }
    }
  },
);
