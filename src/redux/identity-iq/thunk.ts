import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

import { IDENTITY_IQ } from '../../config';
import { Any } from '../../types';
import http from '../../utils/http';
import { EnrollData } from './types';

const getHttpClient = async (token: string) => {
  const httpConfig = {
    baseURL: IDENTITY_IQ.API_BASE_URL,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  return axios.create(httpConfig);
};

const enroll = async (
  enrollData: EnrollData,
  partnerToken: string,
): Promise<string> => {
  const httpClient = await getHttpClient(partnerToken);
  const response = await httpClient.post(
    '/member-service/v1/enrollment/enroll',
    enrollData,
  );
  return response.data;
};

const getPartnerToken = async (): Promise<string> => {
  const response = await http.get('/identity-iq/partner-token');
  return response.data.accessToken;
};

const getPartnerMemberToken = async (memberEmail: string): Promise<string> => {
  const partnerToken = await getPartnerToken();
  const httpClient = await getHttpClient(partnerToken);
  const response = await httpClient.post(
    '/member-service/v1/enrollment/partner-member-token',
    {
      memberEmail,
    },
  );
  return response.data.accessToken;
};

export const enrollUserThunk = createAsyncThunk(
  'identity-iq/enrollUser',
  async (_, { getState, rejectWithValue }) => {
    try {
      const currentState: Any = getState();
      const user = currentState.user.data;
      const address = currentState.address.data;

      const partnerToken = await getPartnerToken();

      try {
        const birthDateInstance = new Date(user.birthDate);

        let birthDate = String(birthDateInstance.getDate()).padStart(2, '0');
        let birthMonth = String(birthDateInstance.getMonth() + 1).padStart(
          2,
          '0',
        );
        const birthYear = String(birthDateInstance.getFullYear());

        birthDate = birthDate.padStart(2, '0');
        birthMonth = birthMonth.padStart(2, '0');

        const enrollRes = await enroll(
          {
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            middleNameInitial: user.middleName,
            birthDate: `${birthMonth}/${birthDate}/${birthYear}`,
            ssn: user.ssn,
            offerCode: IDENTITY_IQ.OFFER_CODE,
            planCode: IDENTITY_IQ.PLAN_CODE,
            street: address.street,
            city: address.city,
            state: address.state,
            zip: address.zipCode,
          },
          partnerToken,
        );
        console.log('enrollRes: ', enrollRes);
      } catch (err: any) {
        console.log('enrollErr: ', err);
        // if (err?.response?.status === 422) {
        //   return rejectWithValue({
        //     message:
        //       err?.response?.data?.errors[0] || 'IdentityIQ enrollment failed',
        //   });
        // }
      }

      const partnerMemberToken = await getPartnerMemberToken(user.email);
      const httpClient = await getHttpClient(partnerMemberToken);

      const response = await httpClient.get(
        '/member-service/v1/enrollment/verification-questions',
      );
      if (response.data.isSuccess === false) {
        return rejectWithValue({
          message: 'IdentityIQ enrollment failed',
        });
      }
      return response.data;
    } catch (error: any) {
      console.log('get questions err: ', error);
      return rejectWithValue({
        message: "Oops, couldn't get verification questions",
      });
    }
  },
);

export const getSecurityQuestionsThunk = createAsyncThunk(
  'identity-iq/getSecurityQuestions',
  async (data: { answers: Array<string> }, { getState, rejectWithValue }) => {
    try {
      const currentState: Any = getState();
      const partnerMemberToken = await getPartnerMemberToken(
        currentState.user.data.email,
      );
      const httpClient = await getHttpClient(partnerMemberToken);

      const response = await httpClient.get(
        '/member-service/v1/enrollment/verification-questions',
      );
      if (response.data.isSuccess === false) {
        return rejectWithValue({
          message: 'IdentityIQ enrollment failed',
        });
      }
      return response.data;
    } catch (error: any) {
      return rejectWithValue({ message: "Oops, couldn't send answers!" });
    }
  },
);

export const verifySecurityQuestionsThunk = createAsyncThunk(
  'identity-iq/verifySecurityQuestions',
  async (data: { answers: Array<string> }, { getState, rejectWithValue }) => {
    try {
      const currentState: Any = getState();
      const partnerMemberToken = await getPartnerMemberToken(
        currentState.user.data.email,
      );
      const httpClient = await getHttpClient(partnerMemberToken);

      const VerifyAnsersResponse = await httpClient.post(
        '/member-service/v1/enrollment/verification-questions',
        data,
      );

      if (VerifyAnsersResponse.data.status === 'MoreQuestions') {
        const newQuestionsResponse = await httpClient.get(
          '/member-service/v1/enrollment/verification-questions',
        );
        if (newQuestionsResponse.data.isSuccess === false) {
          return rejectWithValue({
            message: 'IdentityIQ enrollment failed',
          });
        }
        return newQuestionsResponse.data;
      }
      if (VerifyAnsersResponse.data.status !== 'Correct') {
        return rejectWithValue({ message: VerifyAnsersResponse.data.message });
      }
      return { ...VerifyAnsersResponse.data, isSuccess: true };
    } catch (error: any) {
      return rejectWithValue({ message: "Oops, couldn't send answers!" });
    }
  },
);

export const cancelUserEnrollmentThunk = createAsyncThunk(
  'identity-iq/cancelMembership',
  async (_, { getState, rejectWithValue }) => {
    try {
      const currentState: Any = getState();
      const partnerMemberToken = await getPartnerMemberToken(
        currentState.user.data.email,
      );
      const httpClient = await getHttpClient(partnerMemberToken);

      const response = await httpClient.post(
        '/member-service/v1/enrollment/cancel-membership',
        {
          email: currentState.user.data.email,
          planCode: IDENTITY_IQ.PLAN_CODE,
        },
      );
      return response.data;
    } catch (error: any) {
      return rejectWithValue({ message: "Oops, couldn't send answers!" });
    }
  },
);
