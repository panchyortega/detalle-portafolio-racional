export const PAGE_WIDTH_CLASS = {
  container: "@container/page",
  width: "mx-auto w-full max-w-237 @min-[68rem]/page:max-w-272 @min-[76rem]/page:max-w-332",
  widthWide:
    "mx-auto w-full max-w-237 @min-[68rem]/page:max-w-272 @min-[76rem]/page:max-w-332 @min-[108rem]/page:max-w-384",
  columns:
    "grid-cols-1 gap-x-6 gap-y-10 lg:grid-cols-[minmax(0,1fr)_20rem] @min-[68rem]/page:grid-cols-[minmax(0,1fr)_22rem] @min-[68rem]/page:gap-x-8 @min-[76rem]/page:grid-cols-[minmax(0,1fr)_24rem] @min-[76rem]/page:gap-x-10",
} as const;
