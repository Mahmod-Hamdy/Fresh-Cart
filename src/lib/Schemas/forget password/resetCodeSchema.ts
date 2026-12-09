import * as z from "zod"

export const resetCodeSchema=z.object({
    resetCode:z.string()
    .nonempty("Reset code is required")
    .trim()
    .min(1, "Reset code is required")
    .regex(/^\d{5,6}$/, "Reset code must be 5 or 6 digits")
})
export type ResetCodeValue = z.infer<typeof resetCodeSchema>