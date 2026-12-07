import type { z } from "zod";
import type {
  alertBannerSchema,
  bannerSchema,
  bannersResponseSchema,
  campaignBannerSchema,
  proCheckboxBannerSchema,
  proCtaBannerSchema,
} from "./schemas";

export type Banner = z.infer<typeof bannerSchema>;
export type CampaignBanner = z.infer<typeof campaignBannerSchema>;
export type AlertBanner = z.infer<typeof alertBannerSchema>;
export type ProCtaBanner = z.infer<typeof proCtaBannerSchema>;
export type ProCheckboxBanner = z.infer<typeof proCheckboxBannerSchema>;
export type BannersResponse = z.infer<typeof bannersResponseSchema>;
