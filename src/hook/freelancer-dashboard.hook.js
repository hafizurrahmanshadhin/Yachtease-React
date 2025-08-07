import { useQuery } from '@tanstack/react-query';
import { useAxios } from './axios.hook';

export const useGetFreelancerRecentJobs = () => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ['freelancer-recent-jobs'],
    queryFn: async () => {
      const res = await axiosPrivate.get('/freelancer/total-application');
      return res.data;
    },
  });

  const data = result?.data?.data || 0;

  return { ...result, data };
};
