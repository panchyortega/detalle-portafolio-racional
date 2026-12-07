import { apiErrorCode, apiErrorOperation, apiErrorStatus, isApiError } from "@racional/api/errors";
import {
  API_ERROR_CODE,
  API_ERROR_COPY,
  HTTP_STATUS,
  RESTRICTED_ERROR_COPY,
  RESTRICTED_OPERATION_COPY,
} from "@/modules/errors/constants/api-error-copy";

export const API_ERROR_KIND = {
  NETWORK: "network",
  VALIDATION: "validation",
  RESTRICTED: "restricted",
  SERVER: "server",
} as const;

export type ApiErrorKind = (typeof API_ERROR_KIND)[keyof typeof API_ERROR_KIND];

export function apiErrorKind(error: Error): ApiErrorKind {
  const status = apiErrorStatus(error);
  const code = apiErrorCode(error);
  switch (true) {
    case !isApiError(error) || status === undefined:
      return API_ERROR_KIND.NETWORK;
    case code !== undefined && RESTRICTED_ERROR_COPY.has(code):
      return API_ERROR_KIND.RESTRICTED;
    case status === HTTP_STATUS.BAD_REQUEST:
      return API_ERROR_KIND.VALIDATION;
    default:
      return API_ERROR_KIND.SERVER;
  }
}

function restrictedErrorMessage(error: Error): string {
  const code = apiErrorCode(error) ?? "";
  const operation = apiErrorOperation(error);
  const byOperation =
    code === API_ERROR_CODE.USER_OPERATION_RESTRICTED && operation
      ? RESTRICTED_OPERATION_COPY.get(operation)
      : undefined;
  return byOperation ?? RESTRICTED_ERROR_COPY.get(code) ?? API_ERROR_COPY.restricted;
}

export function apiErrorMessage(
  error: Error,
  byCode: ReadonlyMap<string, string>,
  fallback: string,
): string {
  const code = apiErrorCode(error);
  const mapped = code === undefined ? undefined : byCode.get(code);
  if (mapped) return mapped;
  switch (apiErrorKind(error)) {
    case API_ERROR_KIND.NETWORK:
      return API_ERROR_COPY.network;
    case API_ERROR_KIND.RESTRICTED:
      return restrictedErrorMessage(error);
    case API_ERROR_KIND.VALIDATION:
      return API_ERROR_COPY.validation;
    default:
      return fallback;
  }
}
