import type { ComponentProps, ReactNode } from "react";
import { RacionalLogo } from "../racional-logo/racional-logo";
import { wizardContentVariants } from "./wizard.variants";

type DivProps = Omit<ComponentProps<"div">, "className">;
type HeaderProps = Omit<ComponentProps<"header">, "className">;
type AsideProps = Omit<ComponentProps<"aside">, "className">;
type MainProps = Omit<ComponentProps<"main">, "className">;

function WizardRoot(props: DivProps) {
  return (
    <div
      className="fixed inset-0 flex flex-col overflow-hidden bg-background-primary"
      {...props}
    />
  );
}

function Header({ children, ...props }: HeaderProps) {
  return (
    <header
      className="flex w-full shrink-0 items-center justify-between border-b border-border-primary px-4 py-3 lg:px-6"
      {...props}
    >
      <span className="inline-flex h-5 items-center text-content-primary">
        <RacionalLogo />
      </span>
      <div className="flex items-center gap-2">{children}</div>
    </header>
  );
}

function Body(props: DivProps) {
  return (
    <div
      className="flex min-h-0 flex-1 flex-col lg:flex-row"
      {...props}
    />
  );
}

function Progress(props: DivProps) {
  return (
    <div
      className="shrink-0 px-4 pt-6 lg:hidden [&>*]:mx-auto [&>*]:max-w-[520px]"
      {...props}
    />
  );
}

function Sidebar(props: AsideProps) {
  return (
    <aside
      className="hidden shrink-0 lg:flex lg:w-64 lg:flex-col lg:pt-18 lg:pl-9"
      {...props}
    />
  );
}

function Content(props: MainProps) {
  return (
    <main
      data-scroll-restoration-id="wizard-content"
      className={wizardContentVariants()}
      {...props}
    />
  );
}

export interface WizardActionsProps {
  children: ReactNode;
}

function Actions({ children }: WizardActionsProps) {
  return (
    <div className="flex w-full items-center justify-between gap-4 max-lg:[&_button]:min-h-10">
      {children}
    </div>
  );
}

function Footer({ children }: WizardActionsProps) {
  return (
    <footer className="shrink-0 border-t border-border-primary px-8 py-4">
      <div className="mx-auto flex w-full max-w-[520px] items-center gap-2">{children}</div>
    </footer>
  );
}

export const Wizard = Object.assign(WizardRoot, {
  Header,
  Body,
  Progress,
  Sidebar,
  Content,
  Actions,
  Footer,
});
