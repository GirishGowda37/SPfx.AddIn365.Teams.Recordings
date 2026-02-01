export type ValidationProblem = Record<string, string[]>;

export class ApiError extends Error {
  status: number;
  errors?: ValidationProblem;

  constructor(status: number, message: string, errors?: ValidationProblem) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL?.toString().trim() ||
  "http://localhost:5135";

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {})
    }
  });

  if (!response.ok) {
    const contentType = response.headers.get("content-type");
    const payload = contentType?.includes("application/json")
      ? await response.json()
      : null;
    const message =
      payload?.title ||
      payload?.detail ||
      payload?.message ||
      response.statusText;
    throw new ApiError(response.status, message, payload?.errors);
  }

  if (response.status === 204) {
    return null as T;
  }

  return (await response.json()) as T;
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

export function getValidationErrors(
  error: unknown
): ValidationProblem | undefined {
  return error instanceof ApiError ? error.errors : undefined;
}
