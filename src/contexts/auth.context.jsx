import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Outlet, useLocation, useNavigate } from 'react-router';
import { useAxios } from '../hook/axios.hook';
import useLocalStorage from '../hook/local-storage.hook';
import {
  ForgetPasswordOTPSchema,
  ForgetPasswordSchema,
  LoginFormSchema,
  ResetPasswordSchema,
  SignupFormSchema,
  VerifyEmailSchema,
} from '../schema/auth.schema';

/**
 * Time in seconds before OTP expires
 */
const OTP_EXP_TIME = 60;

/**
 * Context for managing authentication state and operations
 */
export const AuthContext = createContext();

/**
 * Provider component that wraps the app and provides authentication context
 * Manages user authentication state, form handling, and API interactions
 */
export default function AuthProvider() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { axiosPublic, axiosPrivate } = useAxios();

  // Authentication state management using local storage and state
  const [token, setToken] = useLocalStorage('token', null);
  const [isVerified, setIsVerified] = useLocalStorage('isVerified', false);
  const [currentStep, setCurrentStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otpExpTime, setOtpExpTime] = useState(OTP_EXP_TIME);
  const [isTimer, setIsTimer] = useState(false);

  // User is considered logged in only if they have a token AND are verified
  const isLoggedIn = !!token && isVerified;

  /**
   * Form handling for user signup with validation
   * Includes fields for different user roles (yacht, business, freelancer)
   */
  const SignupForm = useForm({
    defaultValues: {
      role_id: 0, // 0 indicates no role selected yet
      email: '',
      password: '',
      password_confirmation: '',
      first_name: '',
      last_name: '',
      // Yacht specific fields
      yacht_name: '',
      yacht_type: '',
      // Supplier specific fields
      business_name: '',
      business_category: '',
      // Freelancer specific fields
      freelancer_name: '',
      freelancer_category: '',
      // Crew specific fields
      nationality: '',
      department: '',
    },
    resolver: zodResolver(SignupFormSchema),
  });

  /**
   * Form handling for user login with validation
   */
  const LoginForm = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    resolver: zodResolver(LoginFormSchema),
  });

  /**
   * Form handling for email verification with validation
   */
  const VerifyEmailForm = useForm({
    resolver: zodResolver(VerifyEmailSchema),
  });

  /**
   * Form handling for forget password with validation
   */
  const ForgetPasswordForm = useForm({
    defaultValues: {
      email: '',
    },
    resolver: zodResolver(ForgetPasswordSchema),
  });

  /**
   * Form handling for forget password OTP verification with validation
   */
  const ForgetPasswordOTPForm = useForm({
    resolver: zodResolver(ForgetPasswordOTPSchema),
  });

  /**
   * Form handling for reset password with validation
   */
  const ResetPasswordForm = useForm({
    defaultValues: {
      password: '',
      password_confirmation: '',
    },
    resolver: zodResolver(ResetPasswordSchema),
  });

  /**
   * Reset forms and step when route changes to prevent stale data
   */
  useEffect(() => {
    SignupForm.reset();
    LoginForm.reset();
    ForgetPasswordForm.reset();
    ForgetPasswordOTPForm.reset();
    ResetPasswordForm.reset();
    setCurrentStep(1);
  }, [pathname]);

  /**
   * Timer countdown for OTP expiration
   * Decrements otpExpTime every second until it reaches 0
   */
  useEffect(() => {
    let intervalId = null;

    if (isTimer) {
      intervalId = setInterval(() => {
        if (otpExpTime > 0) {
          setOtpExpTime(otpExpTime - 1);
        }
      }, 1000);
    } else {
      clearInterval(intervalId);
    }

    return () => clearInterval(intervalId);
  }, [otpExpTime, isTimer]);

  /**
   * Mutation for handling user signup
   * On success: Sets token, email and moves to step 5 of signup process
   */
  const { mutate: signup, isPending: isSignupLoading } = useMutation({
    mutationFn: async (data) => {
      const res = await axiosPublic.post('/auth/register', data);
      return res.data;
    },
    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        setToken(data?.data?.token);
        setEmail(data?.data?.user?.email);
        setCurrentStep(5); // Move to verification step
      }
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message);
    },
  });

  /**
   * Mutation for verifying user email with OTP
   * On success: Sets verified status and redirects to success page
   */
  const { mutate: verifyEmail, isPending: isVerifyEmailLoading } = useMutation({
    mutationFn: async (data) => {
      const res = await axiosPrivate.post('/auth/otp-match', {
        otp: data.otp,
        operation: 'email',
        email,
      });
      return res.data;
    },

    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        setIsVerified(true);
        await queryClient.invalidateQueries(['user']); // Refresh user data
        toast.success('Email verified successfully.');
        navigate('/auth/success', { state: { from: 'verify' } });
      }
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message);
    },
  });

  /**
   * Mutation for sending OTP to user email
   * Accepts optional email parameter or uses email from state
   */
  const { mutate: sendOTP, isPending: isSendOTPLoading } = useMutation({
    mutationFn: async (data) => {
      const res = await axiosPrivate.post('/auth/otp-send', {
        operation: 'email',
        email: data?.email || email, // Use provided email or fallback to state
      });
      return res.data;
    },
    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        toast.success('OTP sent successfully.');
        setOtpExpTime(OTP_EXP_TIME); // Reset OTP timer
        VerifyEmailForm.reset();
      }
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message);
    },
  });

  /**
   * Mutation for handling user login
   * Handles both verified and unverified user flows
   */
  const { mutate: signin, isPending: isSigninLoading } = useMutation({
    mutationFn: async (credentials) => {
      const res = await axiosPublic.post('/auth/login', credentials);
      return res.data;
    },
    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        const token = data?.data?.token;
        const isVerified = data?.data?.verify;
        const email = data?.data?.user?.email;

        setToken(token);
        setIsVerified(isVerified);
        setEmail(email);

        // Different flows for verified vs unverified users
        if (isVerified) {
          await queryClient.invalidateQueries(['user']);
          LoginForm.reset();
          toast.success('Login successful.');
          navigate('/auth/choose-plan');
        } else {
          // For unverified users, send OTP and redirect to verification
          sendOTP({ email: data?.data?.user?.email });
          navigate('/auth/verify');
        }
      }
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message);
    },
  });

  /**
   * Mutation for sending forget password OTP
   * On success: Sets email and redirects to OTP verification
   */
  const {
    mutate: sendForgetPasswordOTP,
    isPending: isSendForgetPasswordOTPLoading,
  } = useMutation({
    mutationFn: async (data) => {
      const res = await axiosPublic.post('/auth/forget-password/otp-send', {
        email: data.email,
        operation: 'password',
      });
      return res.data;
    },
    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        setEmail(data?.email || ForgetPasswordForm.getValues('email'));
        toast.success('OTP sent successfully.');
        setOtpExpTime(OTP_EXP_TIME); // Reset OTP timer
        navigate('/auth/forget-password/verify');
      }
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message);
    },
  });

  /**
   * Mutation for verifying forget password OTP
   * On success: Redirects to reset password page
   */
  const {
    mutate: verifyForgetPasswordOTP,
    isPending: isVerifyForgetPasswordOTPLoading,
  } = useMutation({
    mutationFn: async (data) => {
      const res = await axiosPublic.post('/auth/forget-password/otp-match', {
        email: email,
        otp: data.otp,
        operation: 'password',
      });
      return res.data;
    },
    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        toast.success('OTP verified successfully.');
        navigate('/auth/forget-password/reset');
      }
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message);
    },
  });

  /**
   * Mutation for resetting password
   * On success: Redirects to login page
   */
  const { mutate: resetPassword, isPending: isResetPasswordLoading } =
    useMutation({
      mutationFn: async (data) => {
        const res = await axiosPublic.post(
          '/auth/forget-password/reset-password',
          {
            email: email,
            password: data.password,
            password_confirmation: data.password_confirmation,
          }
        );
        return res.data;
      },
      onSuccess: async (data) => {
        if (data?.success || data?.status) {
          toast.success('Password reset successfully.');
          navigate('/auth/login');
        }
      },
      onError: (error) => {
        toast.error(error?.response?.data?.message);
      },
    });

  /**
   * Mutation for changing password
   */

  const { mutate: changePassword } = useMutation({
    mutationFn: async (data) => {
      const res = await axiosPrivate.post('/auth/change-password', data);
      return res.data;
    },

    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        toast.success('Password Changed successfully.');
      }
    },

    onError: (error) => {
      toast.error(error?.response?.data?.message);
    },
  });

  /**
   * Mutation for changing email
   */

  const { mutate: changeEmail } = useMutation({
    mutationFn: async (data) => {
      const res = await axiosPrivate.post('/auth/change-email', data);
      return res.data;
    },

    onSuccess: async (data) => {
      if (data?.success || data?.status) {
        toast.success('Email Changed successfully.');
      }
    },

    onError: (error) => {
      toast.error(error?.response?.data?.message);
    },
  });

  /**
   * Query for fetching current user data
   * Used to keep user information up-to-date throughout the app
   */
  const { data: userResponse, isLoading: isUserLoading } = useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      const res = await axiosPrivate.get('/auth/get-user');
      return res.data;
    },
    retry: false, // Don't retry failed requests
    enabled: !!token,
  });

  const user = userResponse?.data;

  // if (user) {
  //   const activePlan = user?.subscrioptions?.find(
  //     (subscription) => subscription.status === "active"
  //   );

  //   user.isSubscribed = true;
  // }

  /**
   * Handles user logout by clearing auth state and redirecting
   * Cleans up all authentication related state and cached data
   */
  const logout = () => {
    setToken(null);
    setIsVerified(false);
    queryClient.setQueryData(['user'], null); // Clear cached user data
    navigate('/auth/login', { replace: true });
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        setToken,
        user,
        isUserLoading,
        signin,
        isSigninLoading,
        signup,
        isSignupLoading,
        logout,
        verifyEmail,
        isVerifyEmailLoading,
        currentStep,
        setCurrentStep,
        email,
        setEmail,
        SignupForm,
        LoginForm,
        isLoggedIn,
        sendOTP,
        isSendOTPLoading,
        otpExpTime,
        setOtpExpTime,
        VerifyEmailForm,
        // Forget password related
        ForgetPasswordForm,
        ForgetPasswordOTPForm,
        ResetPasswordForm,
        changePassword,
        changeEmail,
        sendForgetPasswordOTP,
        isSendForgetPasswordOTPLoading,
        verifyForgetPasswordOTP,
        isVerifyForgetPasswordOTPLoading,
        resetPassword,
        isResetPasswordLoading,
        setIsTimer,
      }}
    >
      <Outlet />
    </AuthContext.Provider>
  );
}
