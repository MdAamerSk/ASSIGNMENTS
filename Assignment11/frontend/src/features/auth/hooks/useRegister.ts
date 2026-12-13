"use client";

import { useCallback, useMemo, useState } from "react";
import {
  getPasswordChecks,
  getPasswordStrength,
  registerFormSchema,
} from "../schemas/register.schema";
import { AuthServiceError, registerUser } from "../services/auth.service";
import type {
  AuthUser,
  RegisterFieldErrors,
  RegisterFormValues,
} from "../types/auth.types";

const INITIAL_VALUES: RegisterFormValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  acceptTerms: false,
};

function validateFormValues(values: RegisterFormValues): RegisterFieldErrors {
  const parsed = registerFormSchema.safeParse(values);
  if (parsed.success) return {};

  const errors: RegisterFieldErrors = {};
  for (const issue of parsed.error.issues) {
    const field = issue.path[0] as keyof RegisterFormValues | undefined;
    if (field && !errors[field]) {
      errors[field] = issue.message;
    }
  }
  return errors;
}

/**
 * Manages client-side state, live validation, and API submission for registration.
 */
export function useRegister() {
  const [values, setValues] = useState<RegisterFormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<RegisterFieldErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof RegisterFormValues, boolean>>
  >({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [registeredUser, setRegisteredUser] = useState<AuthUser | null>(null);

  const passwordChecks = useMemo(
    () => getPasswordChecks(values.password),
    [values.password]
  );

  const passwordStrength = useMemo(
    () => getPasswordStrength(values.password),
    [values.password]
  );

  const passwordsMatch =
    values.confirmPassword.length > 0 &&
    values.password === values.confirmPassword;

  const setFieldValue = useCallback(
    <K extends keyof RegisterFormValues>(
      field: K,
      nextValue: RegisterFormValues[K]
    ) => {
      setValues((prev) => {
        const updated = { ...prev, [field]: nextValue };

        if (touched[field] || (field === "password" && touched.confirmPassword)) {
          const allErrors = validateFormValues(updated);
          setFieldErrors((prevErrors) => ({
            ...prevErrors,
            [field]: allErrors[field],
            ...(field === "password" && touched.confirmPassword
              ? { confirmPassword: allErrors.confirmPassword }
              : {}),
          }));
        }

        return updated;
      });
      setServerError(null);
    },
    [touched]
  );

  const handleBlur = useCallback(
    (field: keyof RegisterFormValues) => {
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
        name: true,
        email: true,
        password: true,
        confirmPassword: true,
        acceptTerms: true,
      });

      const validationErrors = validateFormValues(values);
      if (Object.keys(validationErrors).length > 0) {
        setFieldErrors(validationErrors);
        return;
      }

      setFieldErrors({});
      setIsSubmitting(true);

      try {
        const response = await registerUser({
          name: values.name.trim(),
          email: values.email.trim(),
          password: values.password,
          confirmPassword: values.confirmPassword,
        });
        setRegisteredUser(response.data.user);
      } catch (error) {
        if (error instanceof AuthServiceError) {
          setServerError(error.message);
          if (Object.keys(error.fieldErrors).length > 0) {
            setFieldErrors(error.fieldErrors);
          }
        } else {
          setServerError(
            "Network error while creating your account. Please try again."
          );
        }
      } finally {
        setIsSubmitting(false);
      }
    },
    [values]
  );

  const resetForm = useCallback(() => {
    setValues(INITIAL_VALUES);
    setFieldErrors({});
    setTouched({});
    setServerError(null);
    setRegisteredUser(null);
  }, []);

  return {
    values,
    fieldErrors,
    showPassword,
    showConfirmPassword,
    isSubmitting,
    serverError,
    registeredUser,
    passwordChecks,
    passwordStrength,
    passwordsMatch,
    setFieldValue,
    handleBlur,
    handleSubmit,
    togglePassword: () => setShowPassword((prev) => !prev),
    toggleConfirmPassword: () => setShowConfirmPassword((prev) => !prev),
    resetForm,
  };
}
