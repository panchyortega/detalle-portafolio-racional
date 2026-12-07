// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AxiosError<T = any> = { response?: { status?: number; data?: T }; message: string; code?: string };
import { z } from "zod";

const extraAmountSchema = z
  .union([z.number(), z.string().regex(/^\d+(\.\d+)?$/).transform(Number)])
  .optional()
  .catch(undefined);

const extraDataSchema = z.object({
  email: z.string().optional(),
  operation: z.string().optional(),
  window: z.string().optional().catch(undefined),
  limit: extraAmountSchema,
  remaining: extraAmountSchema,
});

export interface ApiErrorExtraData {
  email?: string;
  operation?: string;
  window?: string;
  limit?: number;
  remaining?: number;
}

export interface SerializedApiError {
  message: string;
  status?: number;
  code?: string;
  operation?: string;
  extraData?: ApiErrorExtraData;
}

export class ApiError extends Error {
  readonly status?: number;
  readonly code?: string;
  readonly operation?: string;
  readonly extraData?: ApiErrorExtraData;

  constructor(
    message: string,
    options?: {
      status?: number;
      code?: string;
      operation?: string;
      extraData?: ApiErrorExtraData;
      cause?: unknown;
    },
  ) {
    super(message, { cause: options?.cause });
    this.name = "ApiError";
    this.status = options?.status;
    this.code = options?.code;
    this.operation = options?.operation;
    this.extraData = options?.extraData;
  }

  static fromAxios(
    error: AxiosError<{
      message?: string | string[];
      code?: string;
      details?: { errorCode?: string; code?: string; extraData?: unknown };
      extraData?: unknown;
    }>,
  ): ApiError {
    const data = error.response?.data;
    const message = data?.message;
    const extraData = extraDataFrom(data?.extraData ?? data?.details?.extraData);
    return new ApiError(
      Array.isArray(message) ? message.join(". ") : (message ?? error.message),
      {
        status: error.response?.status,
        code: data?.code ?? data?.details?.errorCode ?? data?.details?.code,
        operation: extraData?.operation,
        extraData,
        cause: error,
      },
    );
  }
}

function extraDataFrom(raw: unknown): ApiErrorExtraData | undefined {
  const parsed = extraDataSchema.safeParse(raw);
  return parsed.success ? parsed.data : undefined;
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

export function apiErrorCode(error: unknown): string | undefined {
  return isApiError(error) ? error.code : undefined;
}

export function apiErrorStatus(error: unknown): number | undefined {
  return isApiError(error) ? error.status : undefined;
}

export function apiErrorEmail(error: unknown): string | undefined {
  return isApiError(error) ? error.extraData?.email : undefined;
}

export function apiErrorOperation(error: unknown): string | undefined {
  return isApiError(error) ? error.operation : undefined;
}

export function apiErrorExtraData(error: unknown): ApiErrorExtraData | undefined {
  return isApiError(error) ? error.extraData : undefined;
}

export function serializeApiError(error: ApiError): SerializedApiError {
  return {
    message: error.message,
    status: error.status,
    code: error.code,
    operation: error.operation,
    extraData: error.extraData,
  };
}

export function deserializeApiError(value: SerializedApiError): ApiError {
  return new ApiError(value.message, {
    status: value.status,
    code: value.code,
    operation: value.operation,
    extraData: value.extraData,
  });
}
