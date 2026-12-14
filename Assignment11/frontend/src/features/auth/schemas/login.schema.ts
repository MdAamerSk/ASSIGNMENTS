import { z } from "zod";

/**
 * Matches backend/src/validators/auth.validator.js loginValidator rules.
 */
export const loginApiSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email"),
  password: z
    .string()
    .refine((val) => val.trim().length > 0, "Password is required"),
});

export const loginFormSchema = loginApiSchema.extend({
  rememberEmail: z.boolean(),
});
