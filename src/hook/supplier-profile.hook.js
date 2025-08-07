import errorResponse from '@/lib/errorResponse';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { UpdateYachtProfileSchema } from '../schema/yacht-profile';
import { useAuth } from './auth.hook';
import { useAxios } from './axios.hook';

export const useUpdateSupplierProfile = () => {
  const { user } = useAuth();
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);

  const form = useForm({
    defaultValues: {
      first_name: '',
      last_name: '',
      location: '',
      phone_number: '',
      avatar: null,
      languages: [],
      latitude: null,
      longitude: null,
    },
    resolver: zodResolver(UpdateYachtProfileSchema),
  });

  useEffect(() => {
    if (user) {
      form.reset({
        first_name: user?.first_name,
        last_name: user?.last_name,
        phone_number: user?.phone_number,
        location: user?.location,
        avatar: user?.avatar,
        languages:
          user?.languages?.length > 0
            ? user?.languages?.map((lang) => lang?.id)
            : [],
      });
    }
  }, [user]);

  const result = useMutation({
    mutationFn: async (data) => {
      const res = await axiosPrivate.post(`/auth/profile-update`, data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return res.data;
    },
    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        await queryClient.invalidateQueries({ queryKey: ['user'] });
        toast.success(data?.message || 'Profile updated successfully');
        setOpen(false);
      }
    },
    onError: (error) => {
      const response = errorResponse(error, (fields) => {
        Object.entries(fields).forEach(([field, messages]) => {
          form.setError(field, {
            message: messages?.[0],
          });
        });
      });
      if (response) {
        toast.error(response);
      }
    },
  });

  return { ...result, form, open, setOpen };
};

export const useUpdateSupplierInformation = () => {
  const { user } = useAuth();
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);

  const form = useForm({
    defaultValues: {
      business_name: '',
      bio: '',
      price_per_hour: '',
    },
    resolver: zodResolver(UpdateYachtProfileSchema),
  });

  useEffect(() => {
    if (user) {
      form.reset({
        business_name: user?.business_name,
        bio: user?.profile?.bio,
        price_per_hour: user?.price_per_hour,
      });
    }
  }, [user]);

  const result = useMutation({
    mutationFn: async (data) => {
      const res = await axiosPrivate.post(`/auth/profile-update`, data);
      return res.data;
    },
    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        await queryClient.invalidateQueries({ queryKey: ['user'] });
        toast.success(
          data?.message || 'Business Information Updated successfully'
        );
        setOpen(false);
      }
    },
    onError: (error) => {
      const response = errorResponse(error, (fields) => {
        Object.entries(fields).forEach(([field, messages]) => {
          form.setError(field, {
            message: messages?.[0],
          });
        });
      });
      if (response) {
        toast.error(response);
      }
    },
  });

  return { ...result, form, open, setOpen };
};
