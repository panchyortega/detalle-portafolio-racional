import type { ComponentProps } from "react";

export function FileDocumentIcon({ strokeWidth = 1.75, ...props }: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M14 11.0346H8M10 15.0471H8M16 7.02202H8M20 6.8214V17.254C20 18.9394 20 19.7821 19.673 20.4259C19.3854 20.9921 18.9265 21.4525 18.362 21.741C17.7202 22.069 16.8802 22.069 15.2 22.069H8.8C7.11984 22.069 6.27976 22.069 5.63803 21.741C5.07354 21.4525 4.6146 20.9921 4.32698 20.4259C4 19.7821 4 18.9394 4 17.254V6.8214C4 5.13597 4 4.29326 4.32698 3.64951C4.6146 3.08326 5.07354 2.62287 5.63803 2.33435C6.27976 2.00635 7.11984 2.00635 8.8 2.00635H15.2C16.8802 2.00635 17.7202 2.00635 18.362 2.33435C18.9265 2.62287 19.3854 3.08326 19.673 3.64951C20 4.29326 20 5.13597 20 6.8214Z" />
    </svg>
  );
}
