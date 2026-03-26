import axios from 'axios';

export const getApiErrorMessage = (error: unknown, fallbackMessage: string) => {
  if (axios.isAxiosError(error) && typeof error.response?.data?.message === 'string') {
    return error.response.data.message;
  }

  return fallbackMessage;
};

export const isApiStatus = (error: unknown, statusCode: number) => {
  return axios.isAxiosError(error) && error.response?.status === statusCode;
};
