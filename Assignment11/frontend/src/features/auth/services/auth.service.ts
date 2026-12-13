import type {
  BackendValidationItem,
  RegisterErrorResponse,
  RegisterFieldErrors,
  RegisterPayload,
  RegisterSuccessResponse,
} from "../types/auth.types";

const ALLOWED_FIELDS = new Set([
  "name",
  "email",
  "password",
  "confirmPassword",
]);

export class AuthServiceError extends Error {
  readonly status: number;
  readonly fieldErrors: RegisterFieldErrors;

  constructor(
    message: string,
    status: number,
    fieldErrors: RegisterFieldErrors = {}
  ) {
    super(message);
    this.name = "AuthServiceError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

function mapValidationErrors(
  items?: BackendValidationItem[]
): RegisterFieldErrors {
  if (!Array.isArray(items)) return {};

  return items.reduce<RegisterFieldErrors>((acc, item) => {
    const field = item.path ?? item.param;
    if (field && ALLOWED_FIELDS.has(field) && !acc[field as keyof RegisterFieldErrors]) {
      acc[field as keyof RegisterFieldErrors] = item.msg;
    }
    return acc;
  }, {});
}

/**
 * Submits user registration through the Next.js BFF route handler.
 */
export async function registerUser(
  payload: RegisterPayload
): Promise<RegisterSuccessResponse> {
  const response = await fetch("/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => ({}))) as
    | RegisterSuccessResponse
    | RegisterErrorResponse;

  if (!response.ok) {
    const errorBody = data as RegisterErrorResponse;
    const fieldErrors = mapValidationErrors(errorBody.errors);
    const message =
      response.status === 409
        ? "An account with this email already exists. Try signing in instead."
        : errorBody.message || "Unable to create your account right now.";

    throw new AuthServiceError(message, response.status, fieldErrors);
  }

  return data as RegisterSuccessResponse;
}
