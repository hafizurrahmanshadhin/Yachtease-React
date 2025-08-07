import { useQuery } from "@tanstack/react-query";
import { useAxios } from "./axios.hook";

export const useGetTestimonials = () => {
  const { axiosPrivate } = useAxios();

  return useQuery({
    queryKey: ["testimonial-list"],
    queryFn: async () => {
      const res = await axiosPrivate.get(
        "https://admin.yachtease.co/api/v1/testimonials/all-testimonials"
      );
      // console.log({ res });
      return res.data.data; // assuming `data` holds the array of testimonials
      
    },
    
  });
};
