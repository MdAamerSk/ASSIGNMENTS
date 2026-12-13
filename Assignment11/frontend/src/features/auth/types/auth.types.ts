export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface RegisterFormValues extends RegisterPayload {
  acceptTerms: boolean;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface RegisterSuccessResponse {
  message: string;
  data: {
    user: AuthUser;
  };
}

export interface BackendValidationItem {
  msg: string;
  path?: string;
  param?: string;
}

export interface RegisterErrorResponse {
  message: string;
  errors?: BackendValidationItem[];
  error?: string;
}

export type RegisterFieldErrors = Partial<
  Record<keyof RegisterFormValues, string>
>;

export interface PasswordCheck {
  id: "length" | "uppercase" | "lowercase" | "number" | "special";
  label: string;
  met: boolean;
}

export interface RegisterServerContext {
  appName: string;
  hasRefreshCookie: boolean;
  renderedAt: string;
}
