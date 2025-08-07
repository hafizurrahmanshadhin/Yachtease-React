import { z } from 'zod';

const ExperienceSchema = z.object({
  position: z.any().nullable().optional(),
  company: z.any().nullable().optional(),
  from: z.any().nullable().optional(),
  to: z.any().nullable().optional(),
  about: z.any().nullable().optional(),
});

export const UpdateCrewProfileSchema = z.object({
  avatar: z.any().nullable().optional(),
  first_name: z.any().nullable().optional(),
  last_name: z.any().nullable().optional(),
  position: z.any().nullable().optional(),
  location: z.any().nullable().optional(),
  email: z.any().nullable().optional(),
  phone_number: z.any().nullable().optional(),
  bio: z.any().nullable().optional(),
  experiences: z.array(ExperienceSchema).nullable().optional(),
  skills: z.any().nullable().optional(),
  certifications: z.any().nullable().optional(),
  languages: z.any().nullable().optional(),
  cv_url: z.any().nullable().optional(),
  facebook: z.any().nullable().optional(),
  instagram: z.any().nullable().optional(),
  youtube: z.any().nullable().optional(),
  linkedin: z.any().nullable().optional(),
});
