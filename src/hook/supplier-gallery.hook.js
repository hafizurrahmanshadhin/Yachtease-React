import errorResponse from '@/lib/errorResponse';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useAxios } from './axios.hook';

export const useGetGallery = () => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ['gallery'],
    queryFn: async () => {
      const res = await axiosPrivate.get(`/supplier/gallery`);
      return res.data;
    },
  });

  const data = result?.data?.data || [
    {
      user_id: 11,
      gallery_image:
        'https://robynatfloat.softvencefsd.xyz/storage/gallery_images/KuhDTzhCXQ7nQcxKCHGBM400zcnrsUM1AZbdGG3j.png',
      id: 1,
    },
    {
      user_id: 11,
      gallery_image:
        'https://robynatfloat.softvencefsd.xyz/storage/gallery_images/KuhDTzhCXQ7nQcxKCHGBM400zcnrsUM1AZbdGG3j.png',
      id: 2,
    },
    {
      user_id: 11,
      gallery_image:
        'https://robynatfloat.softvencefsd.xyz/storage/gallery_images/2jGGyUxNfiuxgrRowgYSNHEKqskTMKWq0hPAPPxi.png',
      id: 3,
    },
  ];
  return { ...result, data };
};

export const useAddGallery = () => {
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);

  const form = useForm({
    defaultValues: {
      gallery_image: '',
    },
  });

  const result = useMutation({
    mutationFn: async (data) => {
      const res = await axiosPrivate.post(`/supplier/gallery-store`, data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return res.data;
    },
    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        await queryClient.invalidateQueries({ queryKey: ['gallery'] });
        toast.success(data?.message || 'Gallery image added successfully');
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

export const useEditGallery = () => {
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);

  const form = useForm({
    defaultValues: {
      gallery_image: '',
    },
  });

  const result = useMutation({
    mutationFn: async (data) => {
      const res = await axiosPrivate.post(
        `/supplier/gallery-update/${data.id}`,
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
        await queryClient.invalidateQueries({ queryKey: ['gallery'] });
        toast.success(data?.message || 'Gallery image updated successfully');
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

export const useDeleteGallery = () => {
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);

  const result = useMutation({
    mutationFn: async (id) => {
      const res = await axiosPrivate.delete(`/supplier/gallery-destroy/${id}`);
      return res.data;
    },
    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        await queryClient.invalidateQueries({ queryKey: ['gallery'] });
        toast.success(data?.message || 'Gallery image deleted successfully');
        setOpen(false);
      }
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message);
    },
  });

  return { ...result, open, setOpen };
};
