const APP_TO_WEB_ROUTES = new Map([
  ["/(subscription)/plan-selection", "/subscription/plans"],
  ["/deposit-amount-selection", "/deposit"],
  ["/(tabs)/discover", "/discover"],
  ["/(discover)/reads", "/reads"],
  ["/(discover)/markets-today", "/discover"],
  ["/(discover)/time-machine", "/discover"],
  ["/(user-account)/tax-forms", "/account?section=documents&doc=tax-forms"],
  ["/(user-account)/referral-invite", "/account?section=referrals"],
  ["/(user-account)/stocks-account", "/wallet"],
  ["/(user-account)/preferences", "/account?section=preferences"],
  ["/wallet", "/wallet"],
]);

const APP_TO_WEB_PREFIXES = [
  ["/(discover)/read/", "/reads/"],
  ["/(discover)/", "/themes/"],
  ["/asset/", "/assets/"],
] as const;

export function toWebPath(appPath: string): string | null {
  const exact = APP_TO_WEB_ROUTES.get(appPath);
  if (exact) return exact;
  const prefix = APP_TO_WEB_PREFIXES.find(([app]) => appPath.startsWith(app));
  return prefix ? prefix[1] + appPath.slice(prefix[0].length) : null;
}
