import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAxios } from './axios.hook';

export const useGetUserReviews = () => {
  const { axiosPrivate } = useAxios();

  return useQuery({
    queryKey: ['user-reviews'],
    queryFn: async () => {
      const res = await axiosPrivate.get('/reviews/user');
      return res.data;
    },
  });
};

export const useGetPublicReviews = () => {
  const { axiosPublic } = useAxios();

  return useQuery({
    queryKey: ['public-reviews'],
    queryFn: async () => {
      const res = await axiosPublic.get('/reviews/public');
      return res.data;
    },
  });
};

export const useSubmitReview = () => {
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (reviewData) => {
      const res = await axiosPrivate.post('/reviews', reviewData);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['user-reviews']);
      queryClient.invalidateQueries(['public-reviews']);
    },
  });
};

export const useUpdateReview = () => {
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ reviewId, reviewData }) => {
      const res = await axiosPrivate.put(`/reviews/${reviewId}`, reviewData);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['user-reviews']);
      queryClient.invalidateQueries(['public-reviews']);
    },
  });
};

export const useDeleteReview = () => {
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (reviewId) => {
      const res = await axiosPrivate.delete(`/reviews/${reviewId}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['user-reviews']);
      queryClient.invalidateQueries(['public-reviews']);
    },
  });
};
