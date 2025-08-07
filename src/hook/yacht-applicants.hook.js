import { useMutation, useQuery } from "@tanstack/react-query";
import { ROLES } from "../components/constant";
import { useAxios } from "./axios.hook";
import toast from "react-hot-toast";

export const useGetYachtJobApplications = (params) => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["yacht-job-applications", params],
    queryFn: async () => {
      const res = await axiosPrivate.get("/yacht/application", { params });
      console.log(res);
      return res.data;
    },
  });

  const data = result?.data?.data || [];
  const current_page = result?.data?.data?.current_page;
  const totalItems = result?.data?.data?.total;
  const per_page = result?.data?.data?.per_page;

  return { ...result, data, current_page, totalItems, per_page };
};

export const useGetYachtSingleJobApplication = (slug) => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["yacht-job-application", slug],
    queryFn: async () => {
      const res = await axiosPrivate.get(`/yacht/application-user/${slug}`);
      return res.data;
    },
  });

  const data = result?.data?.data || {};

  // console.log(data);

  // const applicant = {
  //   name:
  //     data?.name ||
  //     `${data?.user?.first_name || ""} ${data?.user?.last_name || ""}`.trim() ||
  //     "N/A",
  //   avatar:
  //     data?.user?.avatar ||
  //     "https://robynatfloat.softvencefsd.xyz/assets/dev/image/avatar.jpg",
  //   role: ROLES[data?.user?.role_id] || "Unknown Role",
  //   location: data?.user?.location || "Not specified",
  //   about: data?.user?.bio || "No bio available.",
  //   experience: data?.experience || [
  //     {
  //       title: "Luxury Yacht Captain",
  //       company: "Bahamas, Mediterranean, Caribbean",
  //       date: "[20 Sep 2021 - 20 Sep 2024]",
  //       description: [
  //         "Operated luxury yachts in local and international waters",
  //         "Managed crew and resource needs, ensuring smooth operations",
  //       ],
  //     },
  //   ],
  //   languages: data?.languages || ["English"],
  //   skills: data?.skills || ["Navigation", "Leadership", "Safety Protocols"],
  //   certifications: data?.certifications || [
  //     "STCW Certification",
  //     "Master Captain's License",
  //     "First Aid & CPR Certified",
  //   ],
  //   cv: data?.cv || "",
  //   contactInfo: {
  //     phone: data?.phone_number || "Not provided",
  //     email: data?.email || "Not provided",
  //     website: data?.user?.website || "Not provided",
  //   },
  //   socialLinks: data?.socialLinks || {
  //     linkedin: "#",
  //     twitter: "#",
  //     instagram: "#",
  //     facebook: "#",
  //   },
  //   reviews: data?.reviews || [
  //     {
  //       id: 1,
  //       name: "Leslie Alexander",
  //       role: "Yacht Supplier",
  //       rating: 5,
  //       date: "Feb 10, 2024",
  //       comment:
  //         "Cameron’s attention to safety and team coordination is outstanding.",
  //       avatar:
  //         "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=3&w=256&h=256&q=80",
  //     },
  //   ],
  // };

  return { ...result, data };
};

export const useDeclineYachtJobApplication = () => {
  const { axiosPrivate } = useAxios();

  const { mutate, isPending } = useMutation({
    mutationKey: ["decline-application"],
    mutationFn: async (data) => {
      const res = await axiosPrivate.delete(`/yacht/application/${data}`);
    },

    onSuccess: (data) => {
      toast.success("Application Declined");
    },

    onError: (err) => {
      console.log(err);
      toast.error(err?.response?.data?.message || "Something went wrong");
    },
  });

  return { mutate, isPending };
};

export const useMakeFavoriteApplication = () => {
  const { axiosPrivate } = useAxios();

  const { mutate } = useMutation({
    mutationKey: ["favorite-application"],
    mutationFn: async (id) => {
      const res = await axiosPrivate.post("/yacht/favorite-application", {
        job_application_id: id,
      });

      console.log(res);

      return res.data;
    },
  });

  return { mutate };
};
