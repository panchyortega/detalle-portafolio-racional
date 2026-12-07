import type { ComponentProps } from "react";

export function OrderStopIcon({ strokeWidth = 1.75, ...props }: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 25 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M16.7308 7H22.5V13M22.5 8L14.3269 16.5L9.51923 11.5L3.26923 18M2.5 7H12.8846" />
    </svg>
  );
}
