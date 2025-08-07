import { loadStripe } from "@stripe/stripe-js";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import toast from "react-hot-toast";
import { useAxios } from "./axios.hook";

// Initialize Stripe (you'll need to replace with your actual publishable key)
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

export const useGetSubscriptionPlans = () => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["subscription-plans"],
    queryFn: async () => {
      const res = await axiosPrivate.get("/payment/subscription");
      return res.data;
    },
  });

  const data = result?.data?.data || [];

  return { ...result, data };
};

export const useCreateSubscription = () => {
  const { axiosPrivate } = useAxios();

  const result = useMutation({
    mutationFn: async (paymentId) => {
      const res = await axiosPrivate.post(
        `/payment/create-subscription/${paymentId}`,
        {
          success_url: `${window.location.origin}/payment-success`,
          cancel_url: `${window.location.origin}`,
        }
      );
      return res.data;
    },
    onSuccess: (data) => {
      if (data?.payment_url) {
        window.location.href = data.payment_url;
      }
    },
  });

  return { ...result };
};

export const useUpdateSubscription = () => {
  const { axiosPrivate } = useAxios();

  const result = useMutation({
    mutationFn: async (payload) => {
      const res = await axiosPrivate.put(`/payment/create-subscription`, {
        ...payload,
        success_url: `${window.location.origin}/payment-success`,
        cancel_url: `${window.location.origin}`,
      });
      return res.data;
    },
    onSuccess: (data) => {
      if (data?.payment_url) {
        window.location.href = data.payment_url;
      }
    },
  });

  return { ...result };
};

export const useGetMySubscriptions = () => {
  const { axiosPrivate } = useAxios();

  const result = useQuery({
    queryKey: ["my-subscriptions"],
    queryFn: async () => {
      const res = await axiosPrivate.get("/payment/my-subscriptions");
      return res.data;
    },
  });


  const data = result?.data?.data || [];

  return { ...result, data };
};

export const useGetMyAllSubscriptions = ({ search }) => {
  const { axiosPrivate } = useAxios();

  const results = useQuery({
    queryKey: ["my-all-subscriptions", search],
    queryFn: async () => {
      const res = await axiosPrivate.get("payment/my-subscriptions-history", {
        params: { search },
      });
      return res.data.data;
    },
  });

  return { ...results };
};

export const useCancelSubscription = () => {
  const { axiosPrivate } = useAxios();
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (id) => {
      const res = await axiosPrivate.delete(
        `/payment/cancel-subscription/${id}`
      );
      return res.data;
    },
    onSuccess: (data) => {
      setOpen(false);
      queryClient.invalidateQueries({ queryKey: ["my-subscriptions"] });
      queryClient.invalidateQueries({ queryKey: ["user"] });
      toast.success(data?.message || "Subscription cancelled successfully.");
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to cancel subscription. Please try again."
      );
    },
  });

  return {
    open,
    setOpen,
    ...mutation,
  };
};

export const useCreateProductPayment = () => {
  const { axiosPrivate } = useAxios();
  const [open, setOpen] = useState(false);
  const [clientSecret, setClientSecret] = useState(null);

  const result = useMutation({
    mutationFn: async (payload) => {
      const res = await axiosPrivate.post(`/product-payment/create-payment`, {
        ...payload,
        success_url: `${window.location.origin}/dashboard/yacht/purchase-success`,
        cancel_url: `${window.location.origin}`,
      });
      return res.data;
    },
    onSuccess: async (data) => {
      if (data?.client_secret) {
        setOpen(true);
        setClientSecret(data?.client_secret);
        // try {
        //   // Load Stripe
        //   const stripe = await stripePromise;
        //   console.log({ stripe });
        //   if (!stripe) {
        //     toast.error("Failed to load Stripe. Please try again.");
        //     return;
        //   }
        //   // Confirm the payment with Stripe
        //   const { error, paymentIntent } = await stripe.confirmPayment({
        //     clientSecret: data.client_secret,
        //     confirmParams: {
        //       return_url: `${window.location.origin}/dashboard/yacht/purchase-success`,
        //     },
        //   });
        //   if (error) {
        //     toast.error(error.message || "Payment failed. Please try again.");
        //   } else if (paymentIntent && paymentIntent.status === "succeeded") {
        //     toast.success("Payment completed successfully!");
        //   }
        // } catch (error) {
        //   console.error("Stripe payment error:", error);
        //   toast.error("Payment processing failed. Please try again.");
        // }
      } else {
        toast.error("Invalid payment response from server.");
      }
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          "Failed to create payment. Please try again."
      );
    },
  });

  return { ...result, open, setOpen, clientSecret, setClientSecret };
};

// Alternative hook for using Stripe Elements (more customizable)
export const useStripePayment = () => {
  const { axiosPrivate } = useAxios();
  const [stripe, setStripe] = useState(null);
  const [elements, setElements] = useState(null);
  const [clientSecret, setClientSecret] = useState(null);

  const initializeStripe = async () => {
    try {
      const stripeInstance = await stripePromise;
      if (stripeInstance) {
        setStripe(stripeInstance);
        return stripeInstance;
      }
    } catch (error) {
      console.error("Failed to load Stripe:", error);
      toast.error("Failed to load payment system.");
    }
    return null;
  };

  const createPaymentIntent = async (payload) => {
    try {
      const res = await axiosPrivate.post(`/product-payment/create-payment`, {
        ...payload,
        success_url: `${window.location.origin}/dashboard/yacht/purchase-success`,
        cancel_url: `${window.location.origin}`,
      });

      const { client_secret } = res.data;
      if (client_secret) {
        setClientSecret(client_secret);

        // Initialize Stripe first
        const stripeInstance = await initializeStripe();
        if (stripeInstance) {
          // Create Elements with the client secret
          const elementsInstance = stripeInstance.elements({
            clientSecret,
            appearance: {
              theme: "night",
              variables: {
                colorPrimary: "#F9FD9E",
                colorBackground: "#0F2836",
                colorText: "#FFFFFF",
              },
            },
          });
          setElements(elementsInstance);
        }
        return client_secret;
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Failed to create payment. Please try again."
      );
      throw error;
    }
  };

  const confirmPayment = async () => {
    if (!stripe || !elements || !clientSecret) {
      toast.error("Payment system not ready.");
      return { error: "Payment system not ready" };
    }

    try {
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/dashboard/yacht/purchase-success`,
        },
      });

      if (error) {
        toast.error(error.message || "Payment failed. Please try again.");
        return { error };
      } else if (paymentIntent && paymentIntent.status === "succeeded") {
        toast.success("Payment completed successfully!");
        return { success: true, paymentIntent };
      }
    } catch (error) {
      console.error("Payment confirmation error:", error);
      toast.error("Payment processing failed. Please try again.");
      return { error };
    }
  };

  return {
    stripe,
    elements,
    clientSecret,
    createPaymentIntent,
    confirmPayment,
    initializeStripe,
  };
};
