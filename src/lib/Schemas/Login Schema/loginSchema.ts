import * as z from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
  keepSignedIn: z.boolean().optional()
});

export type LoginValues = z.infer<typeof loginSchema>;