import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";
import { ROLES } from "../components/constant";
import errorResponse from "../lib/errorResponse";
import { useAuth } from "./auth.hook";
import { useAxios } from "./axios.hook";

const ApplyJobSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone_number: z.string().min(1, "Phone number is required"),
  email: z.string().min(1, "Email is required").email("Invalid email format"),
  cv: z
    .any()
    .refine((file) => file instanceof File, "CV file is required")
    .refine(
      (file) =>
        !file ||
        [
          "application/pdf",
          "application/msword",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ].includes(file?.type),
      "Only PDF, DOC, and DOCX files are allowed"
    ),
  message: z.string().min(1, "Message is required"),
});

export const useGetMyJobs = (jobType, params) => {
  const { axiosPrivate } = useAxios();
  const { user } = useAuth();
  // Get user role for dynamic endpoint
  const userRole = user?.role_id && ROLES[user?.role_id];

  const result = useQuery({
    queryKey: ["my-job", userRole, jobType, params],
    queryFn: async () => {
      const res = await axiosPrivate.get(`/${userRole}/${jobType}-job`, {
        params,
      });
      return res.data;
    },
    enabled: !!userRole,
  });
  console.log(
    "result.data?.data",
    jobType,
    result.data?.data?.map((item) => item?.slug)
  );

  const data = useMemo(() => {
    let data =
      result.data?.data?.map((item) =>
        item?.application_slug
          ? { ...item, slug: item?.application_slug }
          : item
      ) || [];
    const seen = new Set();
    data = data?.filter((item) => {
      if (seen.has(item.slug)) {
        return false;
      }
      seen.add(item.slug);
      return true;
    });
    return data;
  }, [result.data?.data]);

  return { ...result, data };
};

export const useGetSingleJob = (slug, jobStatus) => {
  const { axiosPrivate } = useAxios();
  const { user } = useAuth();
  const userRole = user?.role_id && ROLES[user?.role_id];

  const result = useQuery({
    queryKey: ["single-job", userRole, slug, jobStatus],
    queryFn: async () => {
      const res = await axiosPrivate.get(
        `/${userRole}/${jobStatus}-job/${slug}`
      );
      return res.data;
    },
    enabled: !!slug && !!jobStatus && !!userRole,
  });

  const data = result.data?.data || {};

  return { ...result, data };
};

export const useApplyJob = (jobSlug) => {
  const { axiosPrivate } = useAxios();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  // Get user role for dynamic endpoint
  const userRole = user?.role_id && ROLES[user?.role_id];

  const form = useForm({
    defaultValues: {
      name: "",
      phone_number: "",
      email: "",
      cv: null,
      message: "",
    },
    resolver: zodResolver(ApplyJobSchema),
  });

  // Populate form with user data when user is available
  useEffect(() => {
    if (user) {
      const fullName = `${user.first_name || ""} ${
        user.last_name || ""
      }`.trim();
      form.reset({
        name: fullName || "",
        phone_number: user.phone_number || "",
        email: user.email || "",
        cv: null,
        message: "",
      });
    }
  }, [user, form]);

  const result = useMutation({
    mutationFn: async (data) => {
      const res = await axiosPrivate.post(
        `/${userRole}/apply-job/${jobSlug}`,
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return res.data;
    },
    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        queryClient.invalidateQueries({
          queryKey: ["single-job", userRole, jobSlug, "suggest"],
        });
        queryClient.invalidateQueries({
          queryKey: ["single-job", userRole, jobSlug, "applied"],
        });
        queryClient.invalidateQueries({
          queryKey: ["my-job", userRole, "suggest"],
        });
        queryClient.invalidateQueries({
          queryKey: ["my-job", userRole, "applied"],
        });
        toast.success(data?.message || "Application submitted successfully");
        setOpen(false);
        form.reset();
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

  const handleCloseModal = () => {
    setOpen(false);
    form.reset();
  };

  return {
    ...result,
    form,
    open,
    setOpen,
    handleCloseModal,
  };
};
