import * as z from "zod"

export const resetPasswordSchema=z.object({
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/\d/, "Password must include a number")
      .regex(/[^A-Za-z0-9]/, "Password must include a symbol"),
    rePassword: z.string().min(1, "Please confirm your password"),
}).refine((data) => data.newPassword === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

  export type ResetPasswordValues=z.infer<typeof resetPasswordSchema>