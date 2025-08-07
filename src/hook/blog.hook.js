import { useQuery } from "@tanstack/react-query";
import { useAxios } from "./axios.hook";

export const useGetBlogList = (params) => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["blog-list", params],
    queryFn: async () => {
      const res = await axiosPrivate.get(`https://admin.yachtease.co/api/v1/blog/all-blog`, {
        params,
      });
      return res.data;
    },
  });

  // console.log("useGetBlogList result", result);
  const data = result?.data?.data?.data || [];
  const current_page = result?.data?.data?.current_page;
  const totalItems = result?.data?.data?.total;
  const per_page = result?.data?.data?.per_page;
  // console.log("useGetBlogList data", data);
  // console.log("useGetBlogList current_page", current_page); 
  return { ...result, data, current_page, totalItems, per_page };

};

export const useGetSingleBlog = (params) => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["single-blog", params],
    queryFn: async () => {
      const res = await axiosPrivate.get(`/blog/single-blog/${params}`);
      return res.data;
    },
  });

  return { ...result };
};
