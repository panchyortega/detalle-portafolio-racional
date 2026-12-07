import { z } from "zod";
import { ASSETS_BY_IDS_MAX_IDS } from "../unified-search-constants";
import { SEARCH_ASSET_TYPE, SEARCH_MARKET, SEARCH_PAGE_SIZE } from "../unified-search-constants";

export const unifiedSearchParamsSchema = z.object({
  q: z.string().optional(),
  type: z.enum(SEARCH_ASSET_TYPE).optional(),
  market: z.enum(SEARCH_MARKET).optional(),
  isNew: z.boolean().optional(),
  offset: z.number().int().min(0).default(0),
  limit: z.number().int().min(1).max(100).default(SEARCH_PAGE_SIZE),
});

export const searchBenefitSchema = z.object({
  id: z.string(),
  label: z.string(),
});

export const unifiedStockResultSchema = z.object({
  kind: z.literal("stock"),
  id: z.string(),
  symbol: z.string(),
  name: z.string(),
  logoUrl: z.string().nullable(),
  type: z.string().nullable(),
  market: z.string(),
  benefits: z.array(searchBenefitSchema),
  isNew: z.boolean(),
  addedAt: z.string().nullable(),
});

export const unifiedSearchResponseSchema = z.object({
  results: z.array(unifiedStockResultSchema),
  tookMs: z.number(),
});

export const searchAssetsResponseSchema = z.object({
  assets: z.array(unifiedStockResultSchema),
});

export const assetIdsInputSchema = z.object({
  ids: z.array(z.string().min(1)).max(ASSETS_BY_IDS_MAX_IDS),
});
