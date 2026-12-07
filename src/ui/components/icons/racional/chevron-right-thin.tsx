import type { ComponentProps } from "react";

export function ChevronRightThinIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 8 12" fill="none" stroke="currentColor"
      strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg"
      {...props}
      strokeWidth={1.5}
    >
      <path d="M1.5 1L6.5 6L1.5 11" />
    </svg>
  );
}
