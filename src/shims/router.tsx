// Reemplazo mínimo de @tanstack/react-router: el prototipo no navega a otras pantallas.
import type { AnchorHTMLAttributes, ReactNode } from "react";

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  to?: string;
  params?: Record<string, string>;
  search?: unknown;
  children?: ReactNode;
};

export function Link({ to: _to, params: _params, search: _search, onClick, ...rest }: LinkProps) {
  return (
    <a
      href="#"
      {...rest}
      onClick={(event) => {
        event.preventDefault();
        onClick?.(event);
      }}
    />
  );
}

export function useNavigate() {
  return (_options?: unknown) => Promise.resolve();
}

export function useHydrated(): boolean {
  return true;
}
