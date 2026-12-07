export const AMOUNT_SIZE_CLASS = {
  medium: "text-xl leading-7",
  large: "text-2xl leading-8",
  xlarge: "text-heading-large tracking-tight",
} as const;

export type AmountSize = keyof typeof AMOUNT_SIZE_CLASS;
