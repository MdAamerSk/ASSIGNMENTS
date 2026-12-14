import type {
  AuthErrorResponse,
  BackendValidationItem,
  LoginFieldErrors,
  LoginPayload,
  LoginSuccessResponse,
  RegisterFieldErrors,
  RegisterPayload,
  RegisterSuccessResponse,
} from "../types/auth.types";

const REGISTER_ALLOWED_FIELDS = new Set<string>([
  "name",
  "email",
  "password",
  "confirmPassword",
]);

const LOGIN_ALLOWED_FIELDS = new Set<string>(["email", "password"]);

export class AuthServiceError<
  TFieldErrors extends Record<string, string | undefined> = RegisterFieldErrors,
> extends Error {
  readonly status: number;
  readonly fieldErrors: TFieldErrors;

  constructor(
    message: string,
    status: number,
    fieldErrors: TFieldErrors = {} as TFieldErrors
  ) {
    super(message);
    this.name = "AuthServiceError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

function mapValidationErrors<TFieldErrors extends Record<string, string | undefined>>(
  items: BackendValidationItem[] | undefined,
  allowedFields: Set<string>
): TFieldErrors {
  if (!Array.isArray(items)) return {} as TFieldErrors;

  return items.reduce<TFieldErrors>((acc, item) => {
    const field = item.path ?? item.param;
    if (field && allowedFields.has(field) && !acc[field]) {
      (acc as Record<string, string | undefined>)[field] = item.msg;
    }
    return acc;
  }, {} as TFieldErrors);
}

async function postAuth<
  TPayload,
  TSuccess,
  TFieldErrors extends Record<string, string | undefined>,
>(
  endpoint: string,
  payload: TPayload,
  allowedFields: Set<string>,
  resolveErrorMessage: (status: number, body: AuthErrorResponse) => string
): Promise<TSuccess> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => ({}))) as
    | TSuccess
    | AuthErrorResponse;

  if (!response.ok) {
    const errorBody = data as AuthErrorResponse;
    const fieldErrors = mapValidationErrors<TFieldErrors>(
      errorBody.errors,
      allowedFields
    );
    const message = resolveErrorMessage(response.status, errorBody);

    throw new AuthServiceError<TFieldErrors>(
      message,
      response.status,
      fieldErrors
    );
  }

  return data as TSuccess;
}

/**
 * Submits user registration through the Next.js BFF route handler.
 */
export async function registerUser(
  payload: RegisterPayload
): Promise<RegisterSuccessResponse> {
  return postAuth<RegisterPayload, RegisterSuccessResponse, RegisterFieldErrors>(
    "/api/auth/register",
    payload,
    REGISTER_ALLOWED_FIELDS,
    (status, body) =>
      status === 409
        ? "An account with this email already exists. Try signing in instead."
        : body.message || "Unable to create your account right now."
  );
}

/**
 * Submits user sign-in credentials through the Next.js BFF route handler.
 */
export async function loginUser(
  payload: LoginPayload
): Promise<LoginSuccessResponse> {
  return postAuth<LoginPayload, LoginSuccessResponse, LoginFieldErrors>(
    "/api/auth/login",
    payload,
    LOGIN_ALLOWED_FIELDS,
    (status, body) =>
      status === 401
        ? "Invalid email or password. Please check your credentials and try again."
        : body.message || "Unable to sign in right now."
  );
}
