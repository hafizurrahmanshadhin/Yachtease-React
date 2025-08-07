import { z } from 'zod';

export const UpdateYachtProfileSchema = z.object({
  first_name: z.any().nullable().optional(),
  last_name: z.any().nullable().optional(),
  location: z.any().nullable().optional(),
  phone_number: z.any().nullable().optional(),
  avatar: z.any().nullable().optional(),
  bio: z.any().nullable().optional(),
  facebook: z.any().nullable().optional(),
  instagram: z.any().nullable().optional(),
  youtube: z.any().nullable().optional(),
  linkedin: z.any().nullable().optional(),
  experiences: z.any().nullable().optional(),
  certifications: z.any().nullable().optional(),
  skills: z.any().nullable().optional(),
  languages: z.any().nullable().optional(),
  designation: z.any().nullable().optional(),
  cv_url: z.any().nullable().optional(),
  web: z.any().nullable().optional(),
  business_name: z.any().nullable().optional(),
  price_per_hour: z.any().nullable().optional(),
  latitude: z.any().nullable().optional(),
  longitude: z.any().nullable().optional(),
});

export const UpdateYachtInformationSchema = z.object({
  yacht_name: z.any().nullable().optional(),
  yacht_type: z.any().nullable().optional(),
  yacht_length: z.any().nullable().optional(),
  yacht_year_build: z.any().nullable().optional(),
  yacht_location: z.any().nullable().optional(),
  yacht_images: z.any().nullable().optional(),
});
