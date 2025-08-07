import { useQuery } from '@tanstack/react-query';
import { useAxios } from './axios.hook';

export const useGetSupplierDashboard = () => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ['dashboard/supplier'],
    queryFn: async () => {
      const res = await axiosPrivate.get('/supplier/dashboard');
      return res.data;
    },
  });

  const data = result?.data?.data || {};

  return { ...result, data };
};

export const useGetSupplierDashboardOrders = () => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ['dashboard/supplier-orders'],
    queryFn: async () => {
      const res = await axiosPrivate.get('/supplier/dashboard/yacht/orders');
      return res.data;
    },
  });

  const data = result?.data?.data || [];

  return { ...result, data };
};

export const useGetSupplierTotalCount = () => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ['supplier/total-count'],
    queryFn: async () => {
      const res = await axiosPrivate.get('/supplier/total-count-list');
      return res.data;
    },
  });

  const data = result?.data?.data || {
    total_order: 0,
    total_product: 0,
    total_application: 0,
    total_revenue: 0,
  };

  return { ...result, data };
};

export const useGetSupplierRecentOrders = () => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ['supplier/recent-orders'],
    queryFn: async () => {
      const res = await axiosPrivate.get('/supplier/total-order');
      return res.data;
    },
  });

  const data = result?.data?.data?.allOrder || [];

  return { ...result, data };
};
