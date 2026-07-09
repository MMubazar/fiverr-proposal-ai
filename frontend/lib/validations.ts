import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(60),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters").max(128),
});

export const generateSchema = z.object({
  jobTitle: z.string().min(3, "Add a job title").max(160),
  jobDescription: z
    .string()
    .min(20, "Add a bit more detail (at least 20 characters)")
    .max(8000),
  skills: z.array(z.string()).optional(),
  platform: z.string().optional(),
  tone: z.string().optional(),
});

export const profileSchema = z.object({
  name: z.string().min(2).max(60),
  headline: z.string().max(120).optional(),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
export type GenerateValues = z.infer<typeof generateSchema>;
export type ProfileValues = z.infer<typeof profileSchema>;
