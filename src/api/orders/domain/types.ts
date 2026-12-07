import type { z } from "zod";
import type { CANCEL_ORDER_OUTCOME } from "../orders-constants";
import type {
  buyingPowerResponseSchema,
  buyingPowerSchema,
  buyOrderInputSchema,
  buyOrderResponseSchema,
  cancelOrderInputSchema,
  cancelOrderResponseSchema,
  cancelOrderStatusResponseSchema,
  sellOrderInputSchema,
  sellOrderResponseSchema,
  stockSellPreviewSchema,
} from "./schemas";

export type OrderType =
  | "MARKET"
  | "LIMIT"
  | "STOP"
  | "MARKET_IF_TOUCHED"
  | "RECURRING";

export type OrderPeriodicity = "daily" | "weekly" | "monthly";

export type BuyOrderInput = z.infer<typeof buyOrderInputSchema>;
export type SellOrderInput = z.infer<typeof sellOrderInputSchema>;

export type CancelOrderInput = z.infer<typeof cancelOrderInputSchema>;
export type CancellableMovementType = CancelOrderInput["movementType"];
export type CancelOrderResponse = z.infer<typeof cancelOrderResponseSchema>;
export type CancelOrderStatusResponse = z.infer<typeof cancelOrderStatusResponseSchema>;
export type CancelOrderStatus = CancelOrderStatusResponse["status"];
export type CancelOrderOutcomeKind = (typeof CANCEL_ORDER_OUTCOME)[keyof typeof CANCEL_ORDER_OUTCOME];
export interface CancelOrderOutcome {
  kind: CancelOrderOutcomeKind;
  message?: string;
}

export type BuyingPower = z.infer<typeof buyingPowerSchema>;
export type BuyingPowerResponse = z.infer<typeof buyingPowerResponseSchema>;
export type BuyOrderResponse = z.infer<typeof buyOrderResponseSchema>;
export type SellOrderResponse = z.infer<typeof sellOrderResponseSchema>;
export type StockSellPreview = z.infer<typeof stockSellPreviewSchema>;
