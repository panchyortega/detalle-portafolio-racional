import { z } from "zod";
import { BANNER_ACTION_KIND, BANNER_PLACEMENT, BANNER_TYPE } from "../banners-constants";

const bannerActionSchema = z.object({
  kind: z.enum(BANNER_ACTION_KIND),
  value: z.string(),
});

const bannerBaseSchema = z.object({
  id: z.string(),
  placements: z.array(z.enum(BANNER_PLACEMENT)),
  action: bannerActionSchema,
});

export const campaignBannerSchema = bannerBaseSchema.extend({
  type: z.literal(BANNER_TYPE.CAMPAIGN),
  content: z.object({
    title: z.string(),
    message: z.string(),
    bgImage: z.string().nullable(),
    textColor: z.string().nullable(),
  }),
});

export const alertBannerSchema = bannerBaseSchema.extend({
  type: z.literal(BANNER_TYPE.ALERT),
  content: z.object({
    title: z.string(),
    message: z.string(),
    actionLabel: z.string(),
    variant: z.enum(["info", "success", "error", "warning"]).optional(),
    dismissible: z.boolean().optional(),
  }),
});

export const proCtaBannerSchema = bannerBaseSchema.extend({
  type: z.literal(BANNER_TYPE.PRO_CTA),
  content: z.object({
    title: z.string(),
    message: z.string(),
    actionLabel: z.string().nullable(),
    dismissible: z.boolean().optional(),
  }),
});

export const proCheckboxBannerSchema = bannerBaseSchema.extend({
  type: z.literal(BANNER_TYPE.PRO_CHECKBOX),
  content: z.object({
    title: z.string().optional(),
    message: z.string().optional(),
    label: z.string(),
  }),
});

export const bannerSchema = z.discriminatedUnion("type", [
  campaignBannerSchema,
  alertBannerSchema,
  proCtaBannerSchema,
  proCheckboxBannerSchema,
]);

export const bannersResponseSchema = z.object({
  data: z.array(z.unknown()),
  timestamp: z.string(),
});
