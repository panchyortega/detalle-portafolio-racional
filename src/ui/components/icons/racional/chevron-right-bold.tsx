import type { ComponentProps } from "react";

export function ChevronRightBoldIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 8 14" fill="none" stroke="currentColor"
      strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg"
      {...props}
      strokeWidth={2}
    >
      <path d="M1 13L7 7L1 1" />
    </svg>
  );
}
