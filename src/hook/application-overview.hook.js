import { useQuery } from '@tanstack/react-query';
import { ROLES } from '../components/constant';
import { useAuth } from './auth.hook';
import { useAxios } from './axios.hook';

export const useApplicationOverview = () => {
  const { axiosPrivate } = useAxios();
  const { user } = useAuth();
  const userRole = user?.role_id && ROLES[user?.role_id];

  const result = useQuery({
    queryKey: ['application-overview', userRole],
    queryFn: async () => {
      const response = await axiosPrivate.get(`/${userRole}/total-application`);
      return response.data;
    },
    enabled: !!userRole,
  });

  return {
    ...result,
    data: result.data?.data,
  };
};
