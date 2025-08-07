import { useQuery } from '@tanstack/react-query';
import { useAxios } from './axios.hook';

export const useGetUserList = () => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ['user-list'],
    queryFn: async () => {
      const res = await axiosPrivate.get(`/all-user-count`);
      return res.data;
    },
  });

  const data = result?.data?.data || {};

  return { ...result, data };
};
