import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useLocation, useSearchParams } from 'react-router';
import { useAuth } from './auth.hook';
import { useAxios } from './axios.hook';

export const useGetChatList = () => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ['chat-list'],
    queryFn: async () => {
      const res = await axiosPrivate.get(`/users-with-last-message`);
      return res.data;
    },
  });

  const data = result.data?.data || [];

  return { ...result, data };
};

export const useGetConversation = () => {
  const [searchParams] = useSearchParams();
  const user = searchParams.get('user');
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ['conversation', user],
    queryFn: async () => {
      const res = await axiosPrivate.get(`/messages/${user}`);
      return res.data;
    },
    enabled: !!user,
    refetchInterval: 500, // should remove this after realtime chat integration
  });

  const data = result.data?.data || [];
  const sortedData = data.sort(
    (a, b) => new Date(a.created_at) - new Date(b.created_at)
  );

  return { ...result, data: sortedData };
};

export const useSendMessage = () => {
  const form = useForm({ defaultValues: { message: '' } });
  const { axiosPrivate } = useAxios();
  const [searchParams] = useSearchParams();
  const user = searchParams.get('user');
  const queryClient = useQueryClient();
  const { user: sender } = useAuth();
  const location = useLocation();
  const targetUser = location?.state?.newUser;

  const result = useMutation({
    mutationFn: async (payload) => {
      const res = await axiosPrivate.post(`/send-messages/${user}`, payload);
      return res.data;
    },
    enabled: !!user,
    onMutate: async (payload) => {
      await queryClient.cancelQueries({ queryKey: ['conversation', user] });
      const oldData = queryClient.getQueryData(['conversation', user]);
      queryClient.setQueryData(['conversation', user], (old) => {
        const sender_id = sender?.id;
        console.log({ old });
        const receiver_id = old?.data?.[0]?.receiver_id
          ? old?.data?.[0]?.receiver_id == sender_id
            ? old?.data?.[0]?.sender_id
            : old?.data?.[0]?.receiver_id
          : targetUser?.id;

        return {
          ...old,
          data: [
            ...old?.data,
            {
              ...old?.data?.[0],
              id: old?.data?.[0]?.id + 1,
              sender_id,
              receiver_id,
              sender,
              text: payload.message,
              created_at: new Date().toISOString(),
            },
          ],
        };
      });

      form.reset();
      return { oldData };
    },
    onError: (error, _, context) => {
      queryClient.setQueryData(['conversation', user], context.oldData);
      toast.error(error.message);
    },
    onSettled: () => {
      queryClient.invalidateQueries(['conversation', user]);
      queryClient.invalidateQueries(['chat-list']);
    },
    // onSuccess: (response, message) => {
    //   if (response.success) {
    //     queryClient.invalidateQueries(['conversation', user]);
    //   }
    // },
  });

  return { ...result, form };
};
