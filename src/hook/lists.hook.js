import { useQuery } from "@tanstack/react-query";
import { useAxios } from "./axios.hook";
import { useEffect } from "react";

export const useGetYachtSizeList = () => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["yacht-size-list"],
    queryFn: async () => {
      const res = await axiosPrivate.get("/yacht/size");
      return res.data;
    },
  });

  const data = result?.data?.data
    ? result?.data?.data?.map((item) => ({
        id: item.id,
        value: item.id,
        label: item.yacht_size,
      }))
    : [];

  return { ...result, data };
};

export const useGetJobCategoryList = () => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["job-category-list"],
    queryFn: async () => {
      const res = await axiosPrivate.get("/jobCategory");
      return res.data;
    },
  });

  const data = result?.data?.data
    ? result?.data?.data?.map((item) => ({
        id: item.id,
        value: item.slug,
        label: item.name,
      }))
    : [];

  return { ...result, data };
};

export const useGetSingleJobCategory = (id) => {
  const { axiosPrivate } = useAxios();

  const results = useQuery({
    queryKey: ["single-job-category"],
    queryFn: async () => {
      const res = await axiosPrivate.get(`/jobCategory/${id}`);
      return res?.data?.data;
    },
  });

  return { ...results };
};

export const useGetLanguageList = () => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["language-list"],
    queryFn: async () => {
      const res = await axiosPrivate.get("/language/all-language");
      return res.data;
    },
  });

  const data = result?.data?.data
    ? result?.data?.data?.map((item) => ({
        id: item.id,
        value: item.id,
        label: item.name,
        slug: item.slug,
      }))
    : [];

  return { ...result, data };
};

export const useGetSkillList = () => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["skill-list"],
    queryFn: async () => {
      const res = await axiosPrivate.get("/skill");
      return res.data;
    },
  });

  const data = result?.data?.data
    ? result?.data?.data?.map((item) => ({
        id: item.id,
        value: item.id,
        label: item.name,
      }))
    : [];
  return { ...result, data };
};

export const useGetSupplierCategory = () => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["supplier-category-list"],
    queryFn: async () => {
      const res = await axiosPrivate.get("/yacht/supplier-category");
      return res.data;
    },
  });

  const data = result?.data?.data
    ? result?.data?.data?.map((item) => ({
        id: item.id,
        value: item.id,
        label: item.business_category,
      }))
    : [];

  return { ...result, data };
};

// export const useGetNationalityList = () => {
//   const { axiosPrivate } = useAxios();

//   const results = useQuery({
//     queryKey: ["crew-nationality"],
//     queryFn: async () => {
//       const res = await axiosPrivate.get("/yacht/crew-nationality");
//       return res.data.data;
//     },
//   });

//   const data = results?.data?.data
//     ? results?.data?.data.map((item) => {
//         return {
//           id: item.id,
//           value: item.id,
//           label: item.nationality,
//         };
//       })
//     : [];

//   console.log(data);
//   console.log(results);

//   return { ...results };
// };

export const useGetNationalityList = () => {
  const { axiosPrivate } = useAxios();

  const results = useQuery({
    queryKey: ["crew-nationality"],
    queryFn: async () => {
      const res = await axiosPrivate.get("/yacht/crew-nationality");
      return res.data;
    },
  });

  const data = results?.data?.data
    ? results?.data?.data.map((item) => {
        return {
          id: item.id,
          value: item.id,
          label: item.nationality,
        };
      })
    : [];

  return { ...results, data };
};

export const useGetCrewDepartmentList = () => {
  const { axiosPrivate } = useAxios();

  const results = useQuery({
    queryKey: ["crow-department"],
    queryFn: async () => {
      const res = await axiosPrivate.get("/yacht/crew-department");
      return res.data;
    },
  });

  const data = results?.data?.data
    ? results?.data?.data.map((item) => {
        return {
          id: item.id,
          value: item.id,
          label: item.department_name,
        };
      })
    : [];

  return { ...results, data };
};

export const useGetFreelancerCategory = () => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["freelancer-category-list"],
    queryFn: async () => {
      const res = await axiosPrivate.get("/yacht/freelancer-category");
      return res.data;
    },
  });

  const data = result?.data?.data
    ? result?.data?.data?.map((item) => ({
        id: item.id,
        value: item.id,
        label: item.freelancer_category,
      }))
    : [];

  return { ...result, data };
};

export const useGetSkillsList = () => {
  const { axiosPrivate } = useAxios();

  const results = useQuery({
    queryKey: ["skills-list"],
    queryFn: async () => {
      const res = await axiosPrivate.get("/skill");
      return res.data;
    },
  });

  const data = results?.data?.data
    ? results?.data?.data.map((item) => {
        return {
          id: item.id,
          value: item.id,
          label: item.name,
        };
      })
    : [];

  return { ...results, data };
};

export const useGetLocationList = () => {
  const { axiosPrivate } = useAxios();

  const results = useQuery({
    queryKey: ["location-list"],
    queryFn: async () => {
      const res = await axiosPrivate.get("/location");
      return res.data;
    },
  });

  return { ...results };
};
