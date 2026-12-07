import type { ComponentProps } from "react";

export function OrderActivationIcon({ strokeWidth = 1.75, ...props }: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 25 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M16.7308 17H22.5V11.375M22.1154 17L14.2692 9.35L9.65385 13.85L3.65385 8M2.5 17H12.8846" />
    </svg>
  );
}
