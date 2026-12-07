import type { ComponentProps } from "react";

export function OrderLimitIcon({ strokeWidth = 1.75, ...props }: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 25 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M16.2037 14.4937H21.7593M21.7593 14.4937V8.79747M21.7593 14.4937L13.8889 6.42405L9.25926 11.1709L3.24074 5M2.5 20H22.5" />
    </svg>
  );
}
