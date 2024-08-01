import { createAsyncThunk } from '@reduxjs/toolkit';

import { AnyObject } from '../../types';
import http from '../../utils/http';
import { Report } from './types';

export const createReportThunk = createAsyncThunk(
  'report/create',
  async (_, { rejectWithValue }) => {
    try {
      const response = await http.post('/me/import-credit-report');
      return response.data;
    } catch (error: any) {
      switch (error.error.code) {
        case 'BAD_REQUEST':
          return rejectWithValue({
            message: 'Oops, Error while generating report',
          });
        default:
          return rejectWithValue({
            message: '❌ Error while generating report!',
          });
      }
    }
  },
);

export const getReportThunk = createAsyncThunk(
  'report/get',
  async (_, { rejectWithValue }) => {
    try {
      const response = await http.get('/me/report', {
        customErrorMessage: 'Please wait for a moment',
      });
      const id = response?.data.id;
      const fetchApi = [
        { endPoint: `/me/report/${id}/summary`, key: 'summary' },
        { endPoint: `/me/report/${id}/scores`, key: 'scores' },
        { endPoint: `/me/report/${id}/accounts`, key: 'accounts' },
        { endPoint: `/me/report/${id}/creditors`, key: 'creditors' },
        { endPoint: `/me/report/${id}/statements`, key: 'statements' },
        { endPoint: `/me/report/${id}/inquiries`, key: 'inquiries' },
        {
          endPoint: `/me/report/${id}/personal-information`,
          key: 'personalInformation',
        },
      ];
      const report: Report = (
        await Promise.all(fetchApi.map((data) => http.get(data.endPoint)))
      ).reduce((_data: AnyObject, item, index) => {
        // eslint-disable-next-line no-param-reassign
        _data[fetchApi[index].key] = item.data;
        return _data;
      }, {});

      report.data = response.data;

      return report;
    } catch (error: any) {
      switch (error.error.code) {
        case 'NOT_FOUND':
          return rejectWithValue({ message: "Oops, couldn't find Report 🙅" });
        default:
          return rejectWithValue({ message: '❌ Get Report!' });
      }
    }
  },
);

export const listReportsThunk = createAsyncThunk(
  'report/list',
  async (_, { rejectWithValue }) => {
    try {
      const response = await http.get('/me/reports?order=DESC');
      return response.data.reports.map((data: AnyObject) => ({ data }));
    } catch (error: any) {
      switch (error.error.code) {
        case 'NOT_FOUND':
          return rejectWithValue({ message: "Oops, couldn't Report list🙅" });
        default:
          return rejectWithValue({ message: '❌ List Report!' });
      }
    }
  },
);

export const getReportByIdThunk = createAsyncThunk(
  'report/id',
  async ({ reportId }: { reportId: number }, { rejectWithValue }) => {
    try {
      const id = reportId;

      const fetchApi = [
        { endPoint: `/me/report/${id}/summary`, key: 'summary' },
        { endPoint: `/me/report/${id}/scores`, key: 'scores' },
        { endPoint: `/me/report/${id}/accounts`, key: 'accounts' },
        { endPoint: `/me/report/${id}/creditors`, key: 'creditors' },
        { endPoint: `/me/report/${id}/statements`, key: 'statements' },
        { endPoint: `/me/report/${id}/inquiries`, key: 'inquiries' },
        {
          endPoint: `/me/report/${id}/personal-information`,
          key: 'personalInformation',
        },
      ];
      const report: Report = (
        await Promise.all(fetchApi.map((data) => http.get(data.endPoint)))
      ).reduce((_data: AnyObject, item, index) => {
        // eslint-disable-next-line no-param-reassign
        _data[fetchApi[index].key] = item.data;
        return _data;
      }, {});

      report.reportId = reportId;

      return report;
    } catch (error: any) {
      switch (error.error.code) {
        case 'NOT_FOUND':
          return rejectWithValue({ message: "Oops, couldn't find Report 🙅" });
        default:
          return rejectWithValue({ message: '❌ Get Report!' });
      }
    }
  },
);
