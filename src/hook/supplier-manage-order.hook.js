import { useQuery } from "@tanstack/react-query";
import { useAxios } from "./axios.hook";

export const useGetAllOrders = () => {
  const { axiosPrivate } = useAxios();

  const results = useQuery({
    queryKey: ["get-orders"],
    queryFn: async () => {
      const res = await axiosPrivate.get("/supplier/all-supplier-order");
      return res.data;
    },
  });

  return { ...results };
};
