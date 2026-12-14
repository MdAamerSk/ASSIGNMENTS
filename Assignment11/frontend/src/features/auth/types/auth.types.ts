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

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginFormValues extends LoginPayload {
  rememberEmail: boolean;
}

export interface LoginSuccessResponse {
  message: string;
  data: {
    user: AuthUser;
    accessToken: string;
  };
}

export interface AuthErrorResponse {
  message: string;
  errors?: BackendValidationItem[];
  error?: string;
}

export type RegisterErrorResponse = AuthErrorResponse;

export type RegisterFieldErrors = Partial<
  Record<keyof RegisterFormValues, string>
>;

export type LoginFieldErrors = Partial<Record<keyof LoginFormValues, string>>;

export interface PasswordCheck {
  id: "length" | "uppercase" | "lowercase" | "number" | "special";
  label: string;
  met: boolean;
}

export interface AuthServerContext {
  appName: string;
  hasRefreshCookie: boolean;
  renderedAt: string;
}

export type RegisterServerContext = AuthServerContext;
export type LoginServerContext = AuthServerContext;
