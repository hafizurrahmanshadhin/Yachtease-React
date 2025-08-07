import errorResponse from '@/lib/errorResponse';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useAxios } from './axios.hook';

export const useGetProducts = (params) => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ['products', params],
    queryFn: async () => {
      const res = await axiosPrivate.get(`/supplier/all-supplier-product`, {
        params,
      });
      return res.data;
    },
  });

  const data = result?.data?.data?.products?.data || [];
  const current_page = result?.data?.data?.products?.current_page;
  const totalItems = result?.data?.data?.products?.total;
  const per_page = result?.data?.data?.products?.per_page;
  const counts = {
    product_count: result?.data?.data?.product_count,
    new_products: result?.data?.data?.new_products,
    total_revenue: result?.data?.data?.total_revenue,
  };

  return { ...result, data, current_page, totalItems, per_page, counts };
};

export const useAddProduct = () => {
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState('');

  const form = useForm({
    defaultValues: {
      product_name: '',
      about: 'Dummy',
      price: '',
      quantity: '',
      discount: '0',
      product_images: '',
    },
  });

  const result = useMutation({
    mutationFn: async (data) => {
      const res = await axiosPrivate.post(`/supplier/supplier-product`, data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return res.data;
    },
    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        await queryClient.invalidateQueries(['products']);
        toast.success(data?.message || 'Product added successfully');
        form.reset();
        setPreview('');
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

  return { ...result, form, open, setOpen, preview, setPreview };
};

export const useEditProduct = () => {
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState('');

  const form = useForm({
    defaultValues: {
      product_name: '',
      about: 'Dummy',
      price: '',
      quantity: '',
      discount: '0',
      product_images: '',
    },
  });

  const result = useMutation({
    mutationFn: async (data) => {
      const res = await axiosPrivate.post(
        `/supplier/supplier-product/${data.slug}`,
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
        await queryClient.invalidateQueries({ queryKey: ['products'] });
        toast.success(data?.message || 'Product updated successfully');
        form.reset();
        setPreview('');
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

  return { ...result, form, open, setOpen, preview, setPreview };
};

export const useDeleteProduct = () => {
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);

  const result = useMutation({
    mutationFn: async (slug) => {
      const res = await axiosPrivate.delete(
        `/supplier/supplier-product/${slug}`
      );
      return res.data;
    },
    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        await queryClient.invalidateQueries({ queryKey: ['products'] });
        toast.success(data?.message || 'Product deleted successfully');
        setOpen(false);
      }
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message);
    },
  });

  return { ...result, open, setOpen };
};
