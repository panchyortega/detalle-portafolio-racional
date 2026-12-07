import type { ComponentProps } from "react";

export function HelpCircleIcon({ strokeWidth = 1.75, ...props }: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M9.09 9.02829C9.3251 8.35786 9.78915 7.79254 10.4 7.43244C11.0108 7.07234 11.7289 6.94071 12.4272 7.06086C13.1255 7.181 13.7588 7.54518 14.2151 8.08888C14.6713 8.63259 14.9211 9.32073 14.92 10.0314C14.92 12.0377 11.92 13.0408 11.92 13.0408M12 17.0534H12.01M22 12.0377C22 17.5779 17.5228 22.069 12 22.069C6.47715 22.069 2 17.5779 2 12.0377C2 6.49754 6.47715 2.00635 12 2.00635C17.5228 2.00635 22 6.49754 22 12.0377Z" />
    </svg>
  );
}
