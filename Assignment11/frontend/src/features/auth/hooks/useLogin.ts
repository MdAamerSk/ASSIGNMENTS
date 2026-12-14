"use client";

import { useCallback, useEffect, useState } from "react";
import { loginFormSchema } from "../schemas/login.schema";
import { AuthServiceError, loginUser } from "../services/auth.service";
import type {
  AuthUser,
  LoginFieldErrors,
  LoginFormValues,
} from "../types/auth.types";

const REMEMBERED_EMAIL_KEY = "authflow_remembered_email";

const INITIAL_VALUES: LoginFormValues = {
  email: "",
  password: "",
  rememberEmail: false,
};

export interface LoginSession {
  user: AuthUser;
  accessToken: string;
}

function validateFormValues(values: LoginFormValues): LoginFieldErrors {
  const parsed = loginFormSchema.safeParse(values);
  if (parsed.success) return {};

  const errors: LoginFieldErrors = {};
  for (const issue of parsed.error.issues) {
    const field = issue.path[0] as keyof LoginFormValues | undefined;
    if (field && !errors[field]) {
      errors[field] = issue.message;
    }
  }
  return errors;
}

/**
 * Manages client-side state, validation, remembered email, and API submission for sign-in.
 */
export function useLogin() {
  const [values, setValues] = useState<LoginFormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<LoginFieldErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof LoginFormValues, boolean>>
  >({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [session, setSession] = useState<LoginSession | null>(null);

  useEffect(() => {
    try {
      const savedEmail = window.localStorage.getItem(REMEMBERED_EMAIL_KEY);
      if (savedEmail) {
        setValues((prev) => ({
          ...prev,
          email: savedEmail,
          rememberEmail: true,
        }));
      }
    } catch {
      // Ignore storage access errors in restricted browsing contexts.
    }
  }, []);

  const setFieldValue = useCallback(
    <K extends keyof LoginFormValues>(
      field: K,
      nextValue: LoginFormValues[K]
    ) => {
      setValues((prev) => {
        const updated = { ...prev, [field]: nextValue };

        if (touched[field]) {
          const allErrors = validateFormValues(updated);
          setFieldErrors((prevErrors) => ({
            ...prevErrors,
            [field]: allErrors[field],
          }));
        }

        return updated;
      });
      setServerError(null);
    },
    [touched]
  );

  const handleBlur = useCallback(
    (field: keyof LoginFormValues) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      const allErrors = validateFormValues(values);
      setFieldErrors((prev) => ({ ...prev, [field]: allErrors[field] }));
    },
    [values]
  );

  const handleSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setServerError(null);

      setTouched({
        email: true,
        password: true,
      });

      const validationErrors = validateFormValues(values);
      if (Object.keys(validationErrors).length > 0) {
        setFieldErrors(validationErrors);
        return;
      }

      setFieldErrors({});
      setIsSubmitting(true);

      const trimmedEmail = values.email.trim();

      try {
        const response = await loginUser({
          email: trimmedEmail,
          password: values.password,
        });

        try {
          if (values.rememberEmail) {
            window.localStorage.setItem(REMEMBERED_EMAIL_KEY, trimmedEmail);
          } else {
            window.localStorage.removeItem(REMEMBERED_EMAIL_KEY);
          }
        } catch {
          // Ignore storage access errors.
        }

        setSession(response.data);
      } catch (error) {
        if (error instanceof AuthServiceError) {
          setServerError(error.message);
          if (Object.keys(error.fieldErrors).length > 0) {
            setFieldErrors(error.fieldErrors as LoginFieldErrors);
          }
        } else {
          setServerError(
            "Network error while signing in. Please try again."
          );
        }
      } finally {
        setIsSubmitting(false);
      }
    },
    [values]
  );

  const resetForm = useCallback(() => {
    setValues((prev) => ({
      email: prev.rememberEmail ? prev.email : "",
      password: "",
      rememberEmail: prev.rememberEmail,
    }));
    setFieldErrors({});
    setTouched({});
    setServerError(null);
    setSession(null);
    setShowPassword(false);
  }, []);

  return {
    values,
    fieldErrors,
    showPassword,
    isSubmitting,
    serverError,
    session,
    setFieldValue,
    handleBlur,
    handleSubmit,
    togglePassword: () => setShowPassword((prev) => !prev),
    resetForm,
  };
}
