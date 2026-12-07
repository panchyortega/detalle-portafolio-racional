import { ApiError } from "../../lib/http/errors";

export const MARKET_API_ERROR_CODE = "MARKET_API_ERROR";

export class MarketApiError extends ApiError {
  readonly path: string;

  constructor(message: string, options: { status?: number; path?: string } = {}) {
    super(message, { status: options.status, code: MARKET_API_ERROR_CODE });
    this.name = "MarketApiError";
    this.path = options.path ?? "";
  }
}
