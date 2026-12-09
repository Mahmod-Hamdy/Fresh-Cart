import * as z from "zod";

export const profileInformationSchema = z.object({
    name: z
        .string()
        .trim()
        .min(3, "Name must be at least 3 characters")
        .max(50, "Name must be at most 50 characters"),
    email: z
        .string()
        .trim()
        .min(1, "Email is required")
        .email("Enter a valid email address"),
    phone: z
        .string()
        .trim()
        .min(1, "Phone number is required")
        .regex(/^01[0125]\d{8}$/, "Enter a valid Egyptian mobile number")
});
export type profileInformationValues = z.infer<typeof profileInformationSchema>
