import { z } from 'zod';

export const CreateYachtJobSchema = z.object({
  job_title: z.any().nullable().optional(),
  job_category_id: z.any().nullable().optional(),
  location: z.any().nullable().optional(),
  employment_type: z.any().nullable().optional(),
  application_deadline: z.any().nullable().optional(),
  number_of_openings: z.any().nullable().optional(),
  start_date: z.any().nullable().optional(),
  end_date: z.any().nullable().optional(),
  rate_amount_from: z.any().nullable().optional(),
  rate_amount_to: z.any().nullable().optional(),
  job_description: z.any().nullable().optional(),
  skills: z.any().nullable().optional(),
});

export const UpdateYachtJobSchema = z.object({
  job_title: z.any().nullable().optional(),
  job_category: z.any().nullable().optional(),
  location: z.any().nullable().optional(),
  employment_type: z.any().nullable().optional(),
  application_deadline: z.any().nullable().optional(),
  number_of_openings: z.any().nullable().optional(),
  start_date: z.any().nullable().optional(),
  end_date: z.any().nullable().optional(),
  rate_amount_from: z.any().nullable().optional(),
  rate_amount_to: z.any().nullable().optional(),
  job_description: z.any().nullable().optional(),
  skills: z.any().nullable().optional(),
});
