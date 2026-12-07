export const BANNERS_QUERY_KEY = ["banners"] as const;

export const BANNER_TYPE = {
  CAMPAIGN: "campaign",
  ALERT: "alert",
  PRO_CTA: "pro_cta",
  PRO_CHECKBOX: "pro_checkbox",
} as const;

export const BANNER_PLACEMENT = {
  HOME: "home",
  MARKET: "market",
  MOVEMENT_SELL: "movement_sell",
  MOVEMENT_INFO: "movement_info",
  BUYING_POWER: "buying_power",
  MY_SUBSCRIPTION: "my_subscription",
  PROFILE: "profile",
  WITHDRAWAL_USD: "withdrawal_usd",
  HOME_PROMO: "home_promo",
  ACCOUNT: "account",
  PORTFOLIO: "portfolio",
} as const;

export type BannerPlacement = (typeof BANNER_PLACEMENT)[keyof typeof BANNER_PLACEMENT];

export const BANNER_ACTION_KIND = {
  ROUTE: "route",
  EXTERNAL: "external",
  NONE: "none",
} as const;

export const BANNER_ID = {
  SUBSCRIPTION_PREFIX: "subscription",
  SUBSCRIPTION_CANCELED: "subscription-canceled",
  ACTIVATE_SUBSCRIPTION_PREFIX: "activate-subscription",
  DAYS_WITHOUT_DEPOSITS: "days-without-deposits",
  STOCKS_BOOST: "stocks-boost",
  INVESTMENT_RESTART: "investment-restart",
} as const;

export const SERVER_DISMISSABLE_BANNER_IDS: readonly string[] = [
  BANNER_ID.DAYS_WITHOUT_DEPOSITS,
  BANNER_ID.STOCKS_BOOST,
  BANNER_ID.INVESTMENT_RESTART,
];

