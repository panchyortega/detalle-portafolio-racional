import type { ComponentProps } from "react";

export function BankingIcon({ strokeWidth = 1.75, ...props }: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect x="2" y="4.384" width="20" height="15.231" rx="2.357" />
      <path d="M2 10.721C2 9.419 3.055 8.364 4.357 8.364H19.643C20.945 8.364 22 9.419 22 10.721" />
      <path d="M2 12.343H9.129C9.9 12.343 10.071 14.271 12 14.271C13.929 14.271 14.1 12.343 14.871 12.343H22" />
    </svg>
  );
}
