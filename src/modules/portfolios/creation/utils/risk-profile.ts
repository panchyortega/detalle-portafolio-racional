import type { HorizonBucket } from "@racional/api/portfolios";
import {
  RISK_BUCKET,
  RISK_BUCKET_LABEL,
  RISK_BUCKET_THRESHOLDS,
  RISK_DESCRIPTION,
  RISK_LEVEL_TITLES,
  type RiskBucket,
} from "@/modules/portfolios/creation/constants/creation";

export function riskBucketFor(riskLevel: number): RiskBucket {
  if (riskLevel <= RISK_BUCKET_THRESHOLDS.LOW_MAX) return RISK_BUCKET.LOW;
  if (riskLevel <= RISK_BUCKET_THRESHOLDS.MEDIUM_MAX) return RISK_BUCKET.MEDIUM;
  return RISK_BUCKET.HIGH;
}

const RISK_PROFILE_LABEL: Record<RiskBucket, string> = {
  [RISK_BUCKET.LOW]: "Tranquilo",
  [RISK_BUCKET.MEDIUM]: "Moderado",
  [RISK_BUCKET.HIGH]: "Audaz",
};

export function riskProfileLabel(riskLevel: number): string {
  return RISK_PROFILE_LABEL[riskBucketFor(riskLevel)];
}

export function riskBucketLabel(riskLevel: number): string {
  return RISK_BUCKET_LABEL[riskBucketFor(riskLevel)];
}

export function riskLevelTitle(riskLevel: number): string {
  return RISK_LEVEL_TITLES[riskLevel - 1] ?? riskBucketLabel(riskLevel);
}

export function riskDescription(riskLevel: number, horizonBucket: HorizonBucket): string {
  return RISK_DESCRIPTION[riskBucketFor(riskLevel)][horizonBucket];
}
