import type { ComponentProps } from "react";

export function OrderLimitSellIcon({ strokeWidth = 1.75, ...props }: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 25 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M16.2037 9.5063H21.7593M21.7593 9.5063V15.2025M21.7593 9.5063L13.8889 17.576L9.25926 12.8291L3.24074 19M2.5 4H22.5" />
    </svg>
  );
}
