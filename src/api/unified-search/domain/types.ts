import type { z } from "zod";
import type {
  assetIdsInputSchema,
  searchBenefitSchema,
  unifiedSearchParamsSchema,
  unifiedStockResultSchema,
} from "./schemas";

export type UnifiedSearchParams = z.input<typeof unifiedSearchParamsSchema>;

export type UnifiedStockResult = z.infer<typeof unifiedStockResultSchema>;

export type SearchBenefit = z.infer<typeof searchBenefitSchema>;

export type AssetIdsInput = z.infer<typeof assetIdsInputSchema>;

export interface SearchAsset {
  id: string;
  name: string;
  type: string;
  market: string;
  iconUrl: string;
  isNew: boolean;
  benefits: SearchBenefit[];
}
