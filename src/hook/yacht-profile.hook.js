import errorResponse from '@/lib/errorResponse';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import {
  UpdateYachtInformationSchema,
  UpdateYachtProfileSchema,
} from '../schema/yacht-profile';
import { useAuth } from './auth.hook';
import { useAxios } from './axios.hook';

export const useUpdateYachtProfile = () => {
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
      bio: null,
      facebook: null,
      instagram: null,
      youtube: null,
      linkedin: null,
      experiences: null,
      certifications: null,
      skills: [],
      languages: [],
      latitude: null,
      longitude: null,
    },
    resolver: zodResolver(UpdateYachtProfileSchema),
  });

  useEffect(() => {
    if (user) {
      form.reset({
        ...user,
        skills: user?.skills ? user?.skills?.map((skill) => skill.name) : null,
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

export const useUpdateYachtInformation = () => {
  const { user } = useAuth();
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState('');

  const form = useForm({
    defaultValues: {
      yacht_name: '',
      yacht_type: '',
      yacht_length: '',
      yacht_year_build: '',
      yacht_location: '',
    },
    resolver: zodResolver(UpdateYachtInformationSchema),
  });

  useEffect(() => {
    if (user) {
      form.reset({
        ...user,
        yacht_length: user?.profile?.yacht_length,
        yacht_year_build: user?.profile?.yacht_year_build,
        yacht_location: user?.profile?.yacht_location,
        yacht_images:
          user?.profile?.images?.[user?.profile?.images?.length - 1]?.url,
      });
    }
    setPreview(user?.profile?.images?.[user?.profile?.images?.length - 1]?.url);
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
        toast.success(
          data?.message || 'Yacht Information Updated successfully'
        );
        setOpen(false);
      }
    },
    onError: (error) => {
      toast.error(error.response.data.message);
    },
  });

  return { ...result, form, open, setOpen, preview, setPreview };
};

export const useChangePaymentMethod = () => {
  const { axiosPrivate } = useAxios();

  const results = useMutation({
    mutationFn: async (customerId) => {
      const res = await axiosPrivate.get('/payment/billing-portal-url', {
        customer: customerId,
      });
      return res.data;
    },
    onSuccess: (data) => {
      if (data?.url) {
        window.location.href = data.url;
      } else {
        toast.error('Billing portal URL not found.');
      }
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message);
    },
  });

  return { ...results };
};
