import { z } from 'zod';

export const SignupFormSchema = z
  .object({
    role_id: z.number().min(1, 'Please select your role'),
    email: z
      .string()
      .min(1, 'Email is required')
      .email('Invalid email address'),
    password: z
      .string()
      .min(1, 'Password is required')
      .min(8, 'Password must be at least 8 characters long'),
    password_confirmation: z
      .string()
      .min(1, 'Password confirmation is required'),
    first_name: z.string().min(1, 'First name is required'),
    last_name: z.string().min(1, 'Last name is required'),
    yacht_name: z.string().nullable().optional(),
    yacht_type: z.string().nullable().optional(),
    business_name: z.string().nullable().optional(),
    business_category: z.string().nullable().optional(),
    freelancer_name: z.string().nullable().optional(),
    freelancer_category: z.string().nullable().optional(),
    nationality: z.string().nullable().optional(),
    department: z.string().nullable().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.password_confirmation) {
      ctx.addIssue({
        path: ['password_confirmation'],
        code: z.ZodIssueCode.custom,
        message: 'Passwords do not match',
      });
    }
  });

export const LoginFormSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid Email'),
  password: z.string().min(1, 'Password is required'),
});

export const VerifyEmailSchema = z.object({
  otp: z.string().min(1, 'OTP is required'),
});

export const ForgetPasswordSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
});

export const ForgetPasswordOTPSchema = z.object({
  otp: z.string().min(1, 'OTP is required'),
});

export const ResetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(1, 'Password is required')
      .min(8, 'Password must be at least 8 characters long'),
    password_confirmation: z
      .string()
      .min(1, 'Password confirmation is required'),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.password_confirmation) {
      ctx.addIssue({
        path: ['password_confirmation'],
        code: z.ZodIssueCode.custom,
        message: 'Passwords do not match',
      });
    }
  });
