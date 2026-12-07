export const THEME = {
  LIGHT: "light",
  DARK: "dark",
} as const;

export type Theme = (typeof THEME)[keyof typeof THEME];

export const THEME_PREFERENCE = {
  LIGHT: THEME.LIGHT,
  DARK: THEME.DARK,
  SYSTEM: "system",
} as const;

export type ThemePreference = (typeof THEME_PREFERENCE)[keyof typeof THEME_PREFERENCE];

export const THEME_STORAGE_KEY = "racional.theme";

export const DARK_MODE_CLASS = "dark";

export const DARK_SCHEME_QUERY = "(prefers-color-scheme: dark)";

export const SSR_FALLBACK_THEME: Theme = THEME.DARK;
