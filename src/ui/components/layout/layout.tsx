import type { ComponentProps } from "react";
import { Sidebar } from "../sidebar/sidebar";

type DivProps = Omit<ComponentProps<"div">, "className">;
type AsideProps = Omit<ComponentProps<"aside">, "className">;
type HeaderProps = Omit<ComponentProps<"header">, "className">;
type MainProps = Omit<ComponentProps<"main">, "className">;

function LayoutRoot(props: DivProps) {
  return (
    <div
      className="fixed inset-0 flex flex-col overflow-hidden bg-background-primary"
      {...props}
    />
  );
}

function Body(props: DivProps) {
  return <div className="flex min-h-0 min-w-0 flex-1" {...props} />;
}

function Main(props: DivProps) {
  return <div className="flex min-h-0 min-w-0 flex-1 flex-col" {...props} />;
}

function Header(props: HeaderProps) {
  return (
    <header
      className="flex w-full shrink-0 items-center justify-between gap-3 border-b border-border-primary px-4 py-3 lg:px-6"
      {...props}
    />
  );
}

function Content(props: MainProps) {
  return (
    <main
      data-scroll-restoration-id="layout-content"
      className="min-h-0 flex-1 overflow-y-auto px-4 pb-8 [scrollbar-gutter:stable] lg:px-8 lg:pb-10"
      {...props}
    />
  );
}

function Aside(props: AsideProps) {
  return (
    <aside
      className="flex w-96 shrink-0 flex-col gap-10 overflow-y-auto border-l border-border-primary px-6 py-8"
      {...props}
    />
  );
}

export const Layout = Object.assign(LayoutRoot, {
  Header,
  Body,
  Sidebar,
  Main,
  Content,
  Aside,
});
