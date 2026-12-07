import type { z } from "zod";
import type {
  corporateActionSchema,
  cursorMovementsResponseSchema,
  movementActionSchema,
  movementCashReinvestmentNoticeSchema,
  movementEstimatedAssetSchema,
  movementFailureSchema,
  movementPortfolioDataSchema,
  movementRetryOrderSchema,
  movementSchema,
  movementSectionSchema,
  movementStepSchema,
  passiveMovementDetailSchema,
  pendingMovementsResponseSchema,
  portfolioDistributionItemSchema,
  recentMovementsResponseSchema,
  stockMovementDetailSchema,
} from "./schemas";
import type { MovementType } from "../movements-constants";

export type Movement = z.infer<typeof movementSchema>;

export type RecentMovementsResponse = z.infer<
  typeof recentMovementsResponseSchema
>;

export type PendingMovementsResponse = z.infer<
  typeof pendingMovementsResponseSchema
>;

export type CursorMovementsResponse = z.infer<
  typeof cursorMovementsResponseSchema
>;

export type MovementDetailStep = z.infer<typeof movementStepSchema>;

export type MovementDetailSection = z.infer<typeof movementSectionSchema>;

export type MovementDetailAction = z.infer<typeof movementActionSchema>;

export type StockMovementDetail = z.infer<typeof stockMovementDetailSchema>;

export interface OptimisticMovementDetail extends StockMovementDetail {
  type: MovementType;
}

export type MovementFailure = z.infer<typeof movementFailureSchema>;

export type MovementRetryOrder = z.infer<typeof movementRetryOrderSchema>;

export type MovementPortfolioData = z.infer<typeof movementPortfolioDataSchema>;

export type MovementEstimatedAsset = z.infer<typeof movementEstimatedAssetSchema>;

export type MovementCashReinvestmentNotice = z.infer<
  typeof movementCashReinvestmentNoticeSchema
>;

export type PortfolioDistributionItem = z.infer<
  typeof portfolioDistributionItemSchema
>;

export type PassiveMovementDetail = z.infer<
  typeof passiveMovementDetailSchema
>;

export interface OrderMovementDetail {
  kind: "order";
  order: StockMovementDetail;
}

export interface PassiveMovementDetailResult {
  kind: "passive";
  passive: PassiveMovementDetail;
}

export type MovementDetail = OrderMovementDetail | PassiveMovementDetailResult;

type CorporateAction = z.infer<typeof corporateActionSchema>;

export interface CorporateActionMovementDetail extends CorporateAction {
  label: string;
}

export type MovementDisplayStatus = "complete" | "pending";

export interface RecentMovement {
  id: string;
  label: string;
  date: string;
  createdAt: string;
  amount: number;
  currency: Movement["currency"];
  type: MovementType;
  status: MovementDisplayStatus;
  distribution: "pending" | "none";
  isPrize: boolean;
  fromRecurring: boolean;
  khipuTransferId?: string;
}
