import { useQuery } from "@tanstack/react-query";
import { useAxios } from "./axios.hook";

export const useGetYachtActiveJobs = () => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["yacht-active-jobs"],
    queryFn: async () => {
      const res = await axiosPrivate.get("/yacht/active-job");
      return res.data;
    },
  });

  const data = result?.data?.data || 0;

  return { ...result, data };
};

export const useGetYachtPendingJobs = () => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["yacht-pending-jobs"],
    queryFn: async () => {
      const res = await axiosPrivate.get("/yacht/pending-application");
      return res.data;
    },
  });

  const data = result?.data?.data || 0;

  return { ...result, data };
};

export const useGetYachtJobApplications = () => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["yacht-job-applications"],
    queryFn: async () => {
      const res = await axiosPrivate.get("/yacht/job-application");
      return res.data;
    },
  });

  const data = result?.data?.data?.flatMap((job) => job.job_applications) || [];

  return { ...result, data };
};
