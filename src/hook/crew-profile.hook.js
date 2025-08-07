import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import errorResponse from '../lib/errorResponse';
import {
  UpdateYachtInformationSchema,
  UpdateYachtProfileSchema,
} from '../schema/yacht-profile';
import { useAuth } from './auth.hook';
import { useAxios } from './axios.hook';

export const useUpdateCrewProfile = () => {
  const { user } = useAuth();
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);

  const form = useForm({
    defaultValues: {
      first_name: '',
      last_name: '',
      email: '',
      location: '',
      phone_number: '',
      designation: '',
      avatar: '',
      bio: '',
      facebook: null,
      instagram: null,
      youtube: null,
      linkedin: null,
      experiences: [
        {
          company: '',
          position: '',
          from: '',
          to: '',
        },
      ],
      certifications: [''],
      skills: [''],
      languages: null,
      cv_url: null,
      web: '',
      latitude: null,
      longitude: null,
    },
    resolver: zodResolver(UpdateYachtProfileSchema),
  });

  const experienceField = useFieldArray({
    control: form.control,
    name: 'experiences',
  });

  useEffect(() => {
    if (user) {
      const experiences =
        user?.experience?.map?.((item) => ({
          company: item.company,
          position: item.position,
          from: item.from,
          to: item.to,
          about: item.about,
          id: item.id,
        })) ?? [];

      form.reset({
        ...user,
        bio: user?.profile?.bio,
        designation: user?.profile?.designation,
        web: user?.profile?.web,
        linkedin: user?.profile?.linkedin,
        youtube: user?.profile?.youtube,
        instagram: user?.profile?.instagram,
        facebook: user?.profile?.facebook,
        experiences,
        skills: user?.skills
          ? user?.skills?.map((skill) => ({
              label: skill.name,
              value: skill.name,
            }))
          : null,
        certifications: user?.certificates
          ? user?.certificates?.map((skill) => ({
              label: skill.name,
              value: skill.name,
            }))
          : null,
        languages:
          user?.languages?.length > 0
            ? user?.languages?.map((lang) => lang?.id)
            : [],
      });
      experienceField.replace(experiences);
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

  return {
    ...result,
    form,
    open,
    setOpen,
    experienceField,
  };
};

export const useUpdateYachtInformation = () => {
  const { user } = useAuth();
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);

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
      });
    }
  }, [user]);

  const result = useMutation({
    mutationFn: async (data) => {
      const res = await axiosPrivate.post(`/auth/profile-update`, data, {
        // headers: {
        //   'Content-Type': 'multipart/form-data',
        // },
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

  return { ...result, form, open, setOpen };
};
