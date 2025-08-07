import { z } from 'zod';

export const ReviewSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(100, 'Title must be less than 100 characters'),
  review: z
    .string()
    .min(10, 'Review must be at least 10 characters')
    .max(1000, 'Review must be less than 1000 characters'),
  rating: z
    .number()
    .min(1, 'Rating is required')
    .max(5, 'Rating must be between 1 and 5'),
  isPublic: z.boolean().default(true),
  user_role: z.number().optional(),
});

export const UpdateReviewSchema = ReviewSchema.partial().extend({
  id: z.number(),
});
