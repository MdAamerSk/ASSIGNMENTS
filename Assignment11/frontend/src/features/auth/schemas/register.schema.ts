import { z } from "zod";
import type { PasswordCheck } from "../types/auth.types";

/**
 * Matches backend/src/validators/auth.validator.js special character rule.
 */
export const PASSWORD_SPECIAL_CHAR_REGEX = /[@$!%*?&#]/;

export const registerApiSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Name is required")
      .min(2, "Name must be between 2 and 50 characters")
      .max(50, "Name must be between 2 and 50 characters"),
    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .email("Enter a valid email"),
    password: z
      .string()
      .min(1, "Password is required")
      .min(8, "Password must be at least 8 characters long")
      .regex(/\d/, "Password must contain at least one number")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(
        PASSWORD_SPECIAL_CHAR_REGEX,
        "Password must contain at least one special character (@$!%*?&#)"
      ),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const registerFormSchema = registerApiSchema.and(
  z.object({
    acceptTerms: z.literal(true, {
      errorMap: () => ({
        message: "Please accept the Terms of Service and Privacy Policy",
      }),
    }),
  })
);

/**
 * Evaluates password rules against the backend validator requirements.
 */
export function getPasswordChecks(password: string): PasswordCheck[] {
  return [
    {
      id: "length",
      label: "At least 8 characters",
      met: password.length >= 8,
    },
    {
      id: "uppercase",
      label: "One uppercase letter (A-Z)",
      met: /[A-Z]/.test(password),
    },
    {
      id: "lowercase",
      label: "One lowercase letter (a-z)",
      met: /[a-z]/.test(password),
    },
    {
      id: "number",
      label: "One number (0-9)",
      met: /\d/.test(password),
    },
    {
      id: "special",
      label: "One special character (@$!%*?&#)",
      met: PASSWORD_SPECIAL_CHAR_REGEX.test(password),
    },
  ];
}

export interface PasswordStrengthSummary {
  metCount: number;
  totalCount: number;
  label: "Empty" | "Weak" | "Fair" | "Good" | "Strong";
  barColorClass: string;
  textColorClass: string;
}

/**
 * Computes visual strength summary from password rule checks.
 */
export function getPasswordStrength(password: string): PasswordStrengthSummary {
  const checks = getPasswordChecks(password);
  const metCount = checks.filter((c) => c.met).length;
  const totalCount = checks.length;

  if (!password) {
    return {
      metCount: 0,
      totalCount,
      label: "Empty",
      barColorClass: "bg-slate-200",
      textColorClass: "text-slate-400",
    };
  }

  if (metCount <= 2) {
    return {
      metCount,
      totalCount,
      label: "Weak",
      barColorClass: "bg-rose-500",
      textColorClass: "text-rose-600",
    };
  }

  if (metCount <= 3) {
    return {
      metCount,
      totalCount,
      label: "Fair",
      barColorClass: "bg-amber-500",
      textColorClass: "text-amber-600",
    };
  }

  if (metCount === 4) {
    return {
      metCount,
      totalCount,
      label: "Good",
      barColorClass: "bg-sky-500",
      textColorClass: "text-sky-600",
    };
  }

  return {
    metCount,
    totalCount,
    label: "Strong",
    barColorClass: "bg-emerald-500",
    textColorClass: "text-emerald-600",
  };
}
