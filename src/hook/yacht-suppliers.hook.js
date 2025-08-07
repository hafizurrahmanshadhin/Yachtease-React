import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "./auth.hook";
import { useAxios } from "./axios.hook";
import useCurrentLocation from "./useCurrentLocation";

// Yacht Suppliers
export const useGetYachtSuppliers = (options) => {
  const { axiosPrivate } = useAxios();
  const { user } = useAuth();
  const { location: currentLocation } = useCurrentLocation();
  const [center, setCenter] = useState(null);
  const [coordinates, setCoordinates] = useState({
    lat: null,
    lng: null,
  });

  const { type, ...otherOptions } = options;

  const params = {
    ...otherOptions,
    latitude: center?.lat,
    longitude: center?.lng,
  };

  const result = useQuery({
    queryKey: ["yacht-suppliers", type, params],
    queryFn: async () => {
      const res = await axiosPrivate.get(`/yacht/${type}`, { params });
      return res.data;
    },
    enabled: !!type,
  });

  const data = result?.data?.data?.data || [];
  const current_page = result?.data?.data?.current_page;
  const totalItems = result?.data?.data?.total;
  const per_page = result?.data?.data?.per_page;

  const locations = useMemo(() => {
    return data
      ?.filter((item) => {
        const lat = item?.profile?.latitude;
        const lng = item?.profile?.longitude;
        return (
          !!lat && !!lng && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180
        );
      })
      ?.map((item) => ({
        key: item?.handle,
        handle: item?.handle,
        name: item?.business_name,
        path: `/dashboard/yacht/suppliers/supplier-details/${item?.id}`,
        location: {
          lat: item?.profile?.latitude,
          lng: item?.profile?.longitude,
        },
      }));
  }, [data]);

  const centerFromLocations = useMemo(() => {
    if (locations && locations.length > 0) {
      console.log("locations", locations);
      // Calculate the average latitude and longitude of all locations
      const avgLat =
        locations.reduce((sum, loc) => sum + (loc.location?.lat || 0), 0) /
        locations.length;
      const avgLng =
        locations.reduce((sum, loc) => sum + (loc.location?.lng || 0), 0) /
        locations.length;
      return { lat: avgLat, lng: avgLng };
    }
  }, [locations]);

  useEffect(() => {
    if (coordinates.lat && coordinates.lng) {
      console.log("coordinates from input", coordinates);
      setCenter(coordinates);
    } else if (currentLocation) {
      console.log("coordinates from current location", currentLocation);
      setCenter(currentLocation);
    } else if (user?.profile?.latitude && user?.profile?.longitude) {
      console.log(
        "coordinates from user",
        user?.profile?.latitude,
        user?.profile?.longitude
      );
      setCenter({
        lat: user?.profile?.latitude,
        lng: user?.profile?.longitude,
      });
    } else if (centerFromLocations) {
      console.log("coordinates from centerFromLocations", centerFromLocations);
      setCenter(centerFromLocations);
    }
  }, [
    currentLocation,
    user?.profile?.latitude,
    user?.profile?.longitude,
    centerFromLocations,
    coordinates,
  ]);

  return {
    ...result,
    data,
    current_page,
    totalItems,
    per_page,
    centerFromLocations,
    locations,
    center,
    coordinates,
    setCenter,
    setCoordinates,
  };
};

export const useMakeYachtSupplierFavorite = () => {
  const { axiosPrivate } = useAxios();
  const queryClient = useQueryClient();

  const result = useMutation({
    mutationFn: async (supplier) => {
      console.log("supplier id: ",supplier)
      const res = await axiosPrivate.post(`/yacht/isFavorite-supplier`, {
        supplier_id: supplier.id,
      });
      console.log(res)
      return { ...res.data, supplier };
    },
    onMutate: async (supplier) => {
      // Cancel any outgoing refetches (so they don't overwrite our optimistic update)
      // Get all queries whose first key is 'yacht-suppliers'
      const queries = queryClient
        .getQueryCache()
        .findAll({ queryKey: ["yacht-suppliers"], exact: false });
      // Find the first matching query and get its data
      const previousData =
        queries.length > 0 ? queries[0].state.data : undefined;

      queries.forEach((query) => {
        // Use the actual query key from the query object
        const queryKey = query.queryKey;
        queryClient.setQueryData(queryKey, (prevData) => {
          console.log("setQueryData", prevData);
          // Handle undefined or unexpected data shape
          if (!prevData) return prevData;
          // If paginated (object with .data array)

          return {
            ...prevData,
            data: {
              ...prevData.data,
              data: prevData.data.data.map((item) =>
                item.id === supplier.id
                  ? {
                      ...item,
                      is_favorite: !item.is_favorite, // Toggle favorite optimistically
                    }
                  : item
              ),
            },
          };
        });
      });

      // Return context for rollback
      return { previousData };
    },
    onError: (error, _supplier, context) => {
      // Rollback all affected queries
      if (context?.previousData) {
        queryClient.setQueryData(["yacht-suppliers"], context.previousData);
      }
      toast.error(
        error?.response?.data?.message || "Failed to update favorite"
      );
    },
    onSuccess: async (data) => {
      toast.success(data?.message || "Favorite updated successfully");
    },
    onSettled: () => {
      // Refetch all yacht-suppliers queries to ensure data is in sync
      queryClient.invalidateQueries({
        queryKey: ["yacht-suppliers"],
        exact: false,
      });
    },
  });

  const data = result?.data?.data || {};

  return { ...result, data };
};

// Yacht Single Supplier
export const useGetYachtSingleSupplier = (id) => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["yacht-supplier", id],
    queryFn: async () => {
      const res = await axiosPrivate.get(`/yacht/single-supplier/${id}`);
      return res.data;
    },
  });

  const data = result?.data?.data || {};

  return { ...result, data };
};

// Yacht Supplier Products
export const useGetYachtSupplierProducts = () => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["yacht-supplier-products"],
    queryFn: async () => {
      const res = await axiosPrivate.get(`/yacht/supplier/products`);
      return res.data;
    },
  });

  const data = result?.data?.data?.data || [];
  const current_page = result?.data?.data?.current_page;
  const totalItems = result?.data?.data?.total;
  const per_page = result?.data?.data?.per_page;

  return { ...result, data, current_page, totalItems, per_page };
};

// Yacht Single Supplier Product
export const useGetYachtSingleSupplierProduct = (slug) => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["yacht-supplier-product", slug],
    queryFn: async () => {
      const res = await axiosPrivate.get(`/yacht/supplier/products/${slug}`);
      return res.data;
    },
  });

  const data = result?.data?.data || {};

  return { ...result, data };
};

// Yacht Product Order
export const useCreateYachtProductOrder = () => {
  const { axiosPrivate } = useAxios();

  const result = useMutation({
    mutationFn: async (data) => {
      const res = await axiosPrivate.post(`/yacht/order`, data);
      return res.data;
    },
    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        toast.success(data?.message || "Product order created successfully");
      }
    },
    onError: (error) => {
      toast.error(error.response.data.message);
    },
  });

  const data = result?.data?.data || {};

  return { ...result, data };
};

// Yacht Orders
export const useGetYachtOrders = ({ search = "", page = 1 }) => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["yacht-orders", search, page],
    queryFn: async () => {
      const res = await axiosPrivate.get(`/yacht/order`, {
        params: { search, page },
      });
      return res.data;
    },
    keepPreviousData: true, // helps with pagination smoothness
  });

  return result;
};

// Yacht Order Details
export const useGetYachtOrderDetails = (id) => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["yacht-order-details", id],
    queryFn: async () => {
      const res = await axiosPrivate.get(`/yacht/order/${id}`);
      return res.data;
    },
  });

  const data = result?.data?.data || {};

  return { ...result, data };
};
