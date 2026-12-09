import * as z from "zod";

export const addressSchema = z.object({
  name: z
    .string()
    .trim()
    .nonempty("Address name is required")
    .min(4, "Name Of Location must be at least 4 characters")
    .max(15, "Name Of Location must be at most 15 characters"),
  details: z
    .string()
    .trim()
    .nonempty("Full address is required")
    .min(4, "Details Of Location must be at least 4 characters")
    .max(25, "Details Of Location must be at most 25 characters"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required")
    .regex(/^01[0125]\d{8}$/, "Enter a valid Egyptian mobile number"),
  city: z
    .string()
    .trim()
    .nonempty("City is required")
    .min(4, "Name Of City must be at least 4 characters")
    .max(20, "Name Of City must be at least 20 characters"),
});
export type AddressValue=z.infer<typeof addressSchema>;
