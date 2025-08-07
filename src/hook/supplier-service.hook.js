import errorResponse from '@/lib/errorResponse';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useAxios } from './axios.hook';

export const useGetServices = () => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ['services'],
    queryFn: async () => {
      const res = await axiosPrivate.get(`/supplier/service-index`);
      return res.data;
    },
  });

  const data = result?.data?.data || [];
  return { ...result, data };
};

export const useAddService = () => {
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);

  const form = useForm({
    defaultValues: {
      service_images: '',
      service_name: '',
      description: '',
    },
  });

  const result = useMutation({
    mutationFn: async (data) => {
      const res = await axiosPrivate.post(`/supplier/service-store`, data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return res.data;
    },
    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        await queryClient.invalidateQueries({ queryKey: ['services'] });
        toast.success(data?.message || 'Services added successfully');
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

export const useEditService = () => {
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);

  const form = useForm({
    defaultValues: {
      service_images: '',
      service_name: '',
      description: '',
    },
  });

  const result = useMutation({
    mutationFn: async (data) => {
      const res = await axiosPrivate.post(
        `/supplier/service-update/${data.slug}`,
        data.payload,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      return res.data;
    },
    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        await queryClient.invalidateQueries({ queryKey: ['services'] });
        toast.success(data?.message || 'Services updated successfully');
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

export const useDeleteService = () => {
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);

  const result = useMutation({
    mutationFn: async (slug) => {
      const res = await axiosPrivate.delete(
        `/supplier/service-destroy/${slug}`
      );
      return res.data;
    },
    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        await queryClient.invalidateQueries({ queryKey: ['services'] });
        toast.success(data?.message || 'Services deleted successfully');
        setOpen(false);
      }
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message);
    },
  });

  return { ...result, open, setOpen };
};
