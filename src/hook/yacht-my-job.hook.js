import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import {
  CreateYachtJobSchema,
  UpdateYachtJobSchema,
} from "../schema/yatch-my-job";
import { useAxios } from "./axios.hook";
import { useGetJobCategoryList } from "./lists.hook";

export const useGetYachtMyPostedJobs = (status) => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["yacht-my-jobs", status],
    queryFn: async () => {
      const res = await axiosPrivate.get("/yacht/job", {
        params: { status },
      });
      return res.data;
    },
  });

  const data = result.data?.data || [];

  return { ...result, data };
};

export const useChangeYachtJobStatus = (slug) => {
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();

  const result = useMutation({
    mutationFn: async (status) => {
      const res = await axiosPrivate.post(`/yacht/job/${slug}/status`, {
        status,
      });
      return res.data;
    },
    onSuccess: async (data, status) => {
      if (data?.success || data?.status) {
        await queryClient.invalidateQueries({
          queryKey: ["yacht-my-jobs"],
        });

        if (status === "canceled") {
          toast.success("Job canceled!");
        } else if (status === "completed") {
          toast.success("Mark job as field!");
        }
      }
    },
    onError: (error) => {
      toast.error(error.response.data.message);
    },
    enabled: !!slug,
  });

  return { ...result };
};

export const useGetYachtSingleJob = (slug) => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["yacht-single-job", slug],
    queryFn: async () => {
      const res = await axiosPrivate.get(`/yacht/job/${slug}`);
      return res.data;
    },
    enabled: !!slug,
  });

  const data = result.data?.data || {};

  return { ...result, data };
};

export const useCreateYachtJob = () => {
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();
  const [showSuccess, setShowSuccess] = useState(false);
  const editorRef = useRef(null);

  const form = useForm({
    defaultValues: {
      job_title: "",
      job_category_id: "",
      location: "",
      employment_type: "rotational",
      application_deadline: "",
      number_of_openings: null,
      start_date: "",
      end_date: "",
      rate_amount_from: null,
      rate_amount_to: null,
      job_description: "",
      skills: [],
    },
    resolver: zodResolver(CreateYachtJobSchema),
  });

  const result = useMutation({
    mutationFn: async (data) => {
      const res = await axiosPrivate.post(`/yacht/job`, data);
      return res.data;
    },
    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        await queryClient.invalidateQueries({ queryKey: ["yacht-my-jobs"] });
        form.reset();
        setShowSuccess(true);
      }
    },
    onError: (error) => {
      toast.error(error.response.data.message);
    },
  });

  return { ...result, form, showSuccess, setShowSuccess, editorRef };
};

export const useUpdateYachtJob = (slug) => {
  const navigate = useNavigate();
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();
  const { data: singleJob } = useGetYachtSingleJob(slug);
  const { data: jobCategoryData } = useGetJobCategoryList();
  const editorRef = useRef(null);

  const form = useForm({
    resolver: zodResolver(UpdateYachtJobSchema),
    mode: "onChange",
  });

  // Transform and populate form data when data is available
  useEffect(() => {
    if (!singleJob || !jobCategoryData) return;

    // Find matching job category
    const currentJobCategory = jobCategoryData.find(
      (category) => category.id === singleJob.job_category_id
    );

    // Transform data for form
    const formData = {
      job_title: singleJob.job_title || "",
      job_category_id: currentJobCategory
        ? {
            value: currentJobCategory.id,
            label: currentJobCategory.label,
          }
        : null,
      location: singleJob.location || "",
      employment_type: singleJob.employment_type || "",
      application_deadline: singleJob.application_deadline
        ? format(new Date(singleJob.application_deadline), "yyyy-MM-dd")
        : "",
      number_of_openings: singleJob.number_of_openings || "",
      start_date: singleJob.start_date
        ? format(new Date(singleJob.start_date), "yyyy-MM-dd")
        : "",
      end_date: singleJob.end_date
        ? format(new Date(singleJob.end_date), "yyyy-MM-dd")
        : "",
      rate_amount_from: singleJob.rate_amount_from || "",
      rate_amount_to: singleJob.rate_amount_to || "",
      skills:
        singleJob.skills?.map((skill) => ({
          value: skill.name,
          label: skill.name,
        })) || [],
    };

    // Set form values
    Object.entries(formData).forEach(([key, value]) => {
      form.setValue(key, value);
    });

    // Set editor content
    if (editorRef.current && singleJob.job_description) {
      editorRef.current.innerHTML = singleJob.job_description;
    }
  }, [singleJob, jobCategoryData, form]);

  const mutation = useMutation({
    mutationFn: async (data) => {
      const payload = {
        job_title: data.job_title,
        job_category_id: data.job_category_id?.value || data.job_category_id,
        location: data.location,
        employment_type: data.employment_type,
        application_deadline: data.application_deadline,
        number_of_openings: Number(data.number_of_openings),
        start_date: data.start_date,
        end_date: data.end_date,
        rate_amount_from: Number(data.rate_amount_from),
        rate_amount_to: Number(data.rate_amount_to),
        job_description: editorRef.current?.innerHTML || "",
        skills: data.skills?.map((skill) => skill.value || skill) || [],
      };

      const response = await axiosPrivate.patch(`/yacht/job/${slug}`, payload);
      return response.data;
    },
    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        // Invalidate related queries
        await Promise.all([
          queryClient.invalidateQueries({ queryKey: ["yacht-my-jobs"] }),
          queryClient.invalidateQueries({
            queryKey: ["yacht-single-job", slug],
          }),
        ]);

        toast.success(data?.message || "Job updated successfully");
        navigate("/dashboard/yacht/my-job");
      }
    },
    onError: (error) => {
      const errorMessage = error.response?.data?.message || "An error occurred";
      toast.error(errorMessage);
    },
  });

  return {
    ...mutation,
    form,
    editorRef,
  };
};

export const useDeleteYachtJob = () => {
  const [open, setOpen] = useState(false);
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();

  const result = useMutation({
    mutationFn: async (slug) => {
      const res = await axiosPrivate.delete(`/yacht/job/${slug}`);
      return res.data;
    },
    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        await queryClient.invalidateQueries({ queryKey: ["yacht-my-jobs"] });
        toast.success(data?.message || "Job deleted successfully");
        setOpen(false);
      }
    },
    onError: (error) => {
      toast.error(error.response.data.message);
    },
  });

  return { ...result, open, setOpen };
};
