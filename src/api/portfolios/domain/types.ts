import type { DataResponse } from "../../lib/http/data-response";
import type { z } from "zod";
import type {
  assetPortfoliosSchema,
  depositPreviewInputSchema,
  depositPreviewSchema,
  createPersonalizedPortfolioInputSchema,
  createPersonalizedPortfolioResultSchema,
  createRecommendedPortfolioInputSchema,
  createRecommendedPortfolioResultSchema,
  portfolioChartSchema,
  portfolioDetailSchema,
  portfolioPreviewParamsSchema,
  portfolioTipSchema,
  portfolioTipsSchema,
  updatePortfolioInputSchema,
  strategyPreviewParamsSchema,
  portfolioSummarySchema,
  portfoliosListSchema,
  recommendedAssetSchema,
  recommendedPreviewParamsSchema,
  strategyPreviewSchema,
} from "./schemas";

export type PortfolioSummary = z.infer<typeof portfolioSummarySchema>;

export type PortfoliosList = z.infer<typeof portfoliosListSchema>;

export type PortfolioChart = z.infer<typeof portfolioChartSchema>;

export type PortfolioChartPoint = PortfolioChart["data"][number];

export type PortfoliosListResponse = DataResponse<PortfoliosList>;

export type PortfolioChartResponse = DataResponse<PortfolioChart>;

export type RecommendedPreviewParams = z.infer<typeof recommendedPreviewParamsSchema>;

export type RecommendedAsset = z.infer<typeof recommendedAssetSchema>;

export type StrategyPreview = z.infer<typeof strategyPreviewSchema>;

export type CreateRecommendedPortfolioInput = z.infer<
  typeof createRecommendedPortfolioInputSchema
>;

export type CreateRecommendedPortfolioResult = z.infer<
  typeof createRecommendedPortfolioResultSchema
>;

export type PortfolioDetail = z.infer<typeof portfolioDetailSchema>;

export type PortfolioPosition = PortfolioDetail["composition"][number];

export type PortfolioTip = z.infer<typeof portfolioTipSchema>;

export type PortfolioTips = z.infer<typeof portfolioTipsSchema>;

export type UpdatePortfolioInput = z.infer<typeof updatePortfolioInputSchema>;

export type StrategyPreviewParams = z.infer<typeof strategyPreviewParamsSchema>;

export type PortfolioPreviewParams = z.infer<typeof portfolioPreviewParamsSchema>;

export type StrategicAsset = NonNullable<
  NonNullable<PortfolioDetail["strategicPortfolioComposition"]>["portfolio"]
>[number];

export type StrategyPreviewResponse = DataResponse<StrategyPreview>;

export type CreatePersonalizedPortfolioInput = z.infer<typeof createPersonalizedPortfolioInputSchema>;

export type CreatePersonalizedPortfolioResult = z.infer<typeof createPersonalizedPortfolioResultSchema>;

export type CreatePersonalizedPortfolioResponse = DataResponse<CreatePersonalizedPortfolioResult>;

export type AssetPortfolios = z.infer<typeof assetPortfoliosSchema>;

export type AssetPortfoliosResponse = DataResponse<AssetPortfolios>;

export type CreateRecommendedPortfolioResponse = DataResponse<CreateRecommendedPortfolioResult>;

export type PortfolioDetailResponse = DataResponse<PortfolioDetail>;

export type DepositPreviewInput = z.infer<typeof depositPreviewInputSchema>;

export type DepositPreview = z.infer<typeof depositPreviewSchema>;

export type DepositPreviewResponse = DataResponse<DepositPreview>;
