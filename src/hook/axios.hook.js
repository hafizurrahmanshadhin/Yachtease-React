import { useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const baseURL = `${import.meta.env.VITE_BASE_URL}/api/v1`;

export const useAxios = () => {
  const queryClient = useQueryClient();

  const axiosPublic = axios.create({
    baseURL: baseURL,
  });

  const axiosPrivate = axios.create({
    baseURL,
  });

  const axiosSecure = axios.create({
    baseURL: `${import.meta.env.VITE_BASE_URL}/api`,
  });

  axiosPrivate.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  axiosPrivate.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error?.status === 401) {
        setToken(null);
        queryClient.setQueryData(['user'], null);
      } else {
        return Promise.reject(error);
      }
    }
  );

  axiosSecure.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  axiosSecure.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error?.status === 401) {
        setToken(null);
        queryClient.setQueryData(['user'], null);
      } else {
        return Promise.reject(error);
      }
    }
  );

  return { axiosPrivate, axiosPublic, axiosSecure };
};
