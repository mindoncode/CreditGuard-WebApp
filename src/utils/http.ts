import { fetchAuthSession } from 'aws-amplify/auth';
import axios, { AxiosRequestConfig } from 'axios';

import { toast } from '../components/NotiStackProvider';
import { HOST_API } from '../config';

const httpConfig = {
  baseURL: HOST_API.BASE_URL,
};

const httpInstance = axios.create(httpConfig);

interface CustomAxiosRequestConfig extends AxiosRequestConfig {
  customErrorMessage?: string;
}

const setAuthorization = (idToken: string | null) => {
  if (idToken)
    httpInstance.defaults.headers.common.Authorization = `Bearer ${idToken}`;
  else delete httpInstance.defaults.headers.common.Authorization;
};

httpInstance.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    const customMessage = error.config?.customErrorMessage;
    if (error.code === 'ERR_NETWORK') {
      toast.error(customMessage || 'Network unavailable');
    }
    return Promise.reject(error.response.data);
  },
);

httpInstance.interceptors.request.use(
  async (config: CustomAxiosRequestConfig) => {
    const { tokens } = await fetchAuthSession({ forceRefresh: true });
    if (tokens?.idToken) {
      setAuthorization(tokens?.idToken?.toString());
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

const requestWithCustomMessage = (config: CustomAxiosRequestConfig) => {
  return httpInstance.request(config);
};

const http = {
  request: requestWithCustomMessage,
  get: (url: string, options?: CustomAxiosRequestConfig) =>
    httpInstance.get(url, options),
  post: (url: string, data?: any, options?: CustomAxiosRequestConfig) =>
    httpInstance.post(url, data, options),
  put: (url: string, data?: any, options?: CustomAxiosRequestConfig) =>
    httpInstance.put(url, data, options),
  delete: (url: string, options?: CustomAxiosRequestConfig) =>
    httpInstance.delete(url, options),
  setAuthorization,
  axios,
};

export default http;
