import { useQuery } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { useAuth } from './auth.hook';
import { useAxios } from './axios.hook';
import useCurrentLocation from './useCurrentLocation';

// Yacht Freelancers
export const useGetYachtFreelancers = (options) => {
  const { axiosPrivate } = useAxios();
  const { user } = useAuth();
  const { location: currentLocation } = useCurrentLocation();
  const [center, setCenter] = useState(null);
  const [coordinates, setCoordinates] = useState({
    lat: null,
    lng: null,
  });

  const params = {
    ...options,
    latitude: center?.lat,
    longitude: center?.lng,
  };

  const result = useQuery({
    queryKey: ['yacht-freelancers', params],
    queryFn: async () => {
      const res = await axiosPrivate.get('/yacht/freelancer', { params });
      return res.data;
    },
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
        path: `/dashboard/yacht/freelancers/freelancer-details/${item?.id}`,
        location: {
          lat: item?.profile?.latitude,
          lng: item?.profile?.longitude,
        },
      }));
  }, [data]);

  const centerFromLocations = useMemo(() => {
    if (locations && locations.length > 0) {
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
      console.log('coordinates from input', coordinates);
      setCenter(coordinates);
    } else if (currentLocation) {
      console.log('coordinates from current location', currentLocation);
      setCenter(currentLocation);
    } else if (user?.profile?.latitude && user?.profile?.longitude) {
      console.log(
        'coordinates from user',
        user?.profile?.latitude,
        user?.profile?.longitude
      );
      setCenter({
        lat: user?.profile?.latitude,
        lng: user?.profile?.longitude,
      });
    } else if (centerFromLocations) {
      console.log('coordinates from centerFromLocations', centerFromLocations);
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

// Yacht Single Freelancer
export const useGetYachtSingleFreelancer = (id) => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ['yacht-freelancer', id],
    queryFn: async () => {
      const res = await axiosPrivate.get(`/yacht/freelancer/${id}`);
      return res.data;
    },
  });

  const data = result?.data?.data || {};

  return { ...result, data };
};
