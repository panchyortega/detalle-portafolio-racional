// Copiado de racional/web apps/frontend/src/modules/assets/constants/asset-detail.ts (layout del detalle de una stock).
// Prototipo: el detalle de Portafolio usa este mismo layout para quedar con los mismos anchos que stocks.
export const ASSET_LAYOUT_CLASS = {
  root: "@container/asset min-h-0 flex-1 overflow-y-auto",
  columns:
    "mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 pt-4 pb-10 md:px-8 md:pt-6 @4xl/asset:max-w-253 @4xl/asset:flex-row @4xl/asset:gap-6 @6xl/asset:max-w-6xl @6xl/asset:gap-8 @7xl/asset:max-w-352 @7xl/asset:gap-10 @7xl/asset:px-10",
  main: "@container min-w-0 flex-1",
  aside:
    "@container hidden @4xl/asset:block @4xl/asset:w-80 @4xl/asset:shrink-0 @6xl/asset:w-88 @7xl/asset:w-96",
  narrowOnly: "@4xl/asset:hidden",
} as const;
