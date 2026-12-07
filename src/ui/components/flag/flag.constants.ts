export const FLAG_COUNTRY = {
  CHILE: "chile",
  USA: "usa",
} as const;

export type FlagCountry = (typeof FLAG_COUNTRY)[keyof typeof FLAG_COUNTRY];
