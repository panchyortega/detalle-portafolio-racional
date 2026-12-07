import { useEffect } from "react";
import { Icon, IconButton, Layout, RacionalLogo, Sidebar, SidebarProvider, Text } from "@racional/ui";
import { PortfolioDetailView } from "@/modules/portfolios/detail/portfolio-detail-view";
import {
  HIDE_BALANCE_LABEL,
  SHOW_BALANCE_LABEL,
} from "@/modules/balance-visibility/constants/balance-visibility.constants";
import {
  toggleBalanceHidden,
  useBalanceHidden,
} from "@/modules/balance-visibility/store/balance-visibility.store";
import { FloatingMenu } from "@/scenario/floating-menu";
import { portfolioDetailFor } from "@/scenario/data";
import { useScenario } from "@/scenario/store";

// Ítems de navegación de racional web: modules/navigation/constants/nav-items.ts
const NAV_ITEMS = [
  { icon: "home", label: "Inicio" },
  { icon: "trendingUp", label: "Stocks" },
  { icon: "banking", label: "Billetera" },
  { icon: "compass", label: "Descubrir" },
  { icon: "transactions", label: "Movimientos" },
  { icon: "heart", label: "Favoritos" },
  { icon: "reads", label: "Reads" },
] as const;

// Versión simplificada de modules/navigation/components/app-header.tsx:
// la búsqueda, cotización y menú de usuario se representan con placeholders.
// Ocultar saldo como control global del header (en racional web vive en cada pantalla).
function HeaderBalanceToggle() {
  const hidden = useBalanceHidden();
  return (
    <IconButton
      variant="soft"
      size="small"
      icon={hidden ? "eye" : "eyeOff"}
      iconSize="sm"
      aria-label={hidden ? SHOW_BALANCE_LABEL : HIDE_BALANCE_LABEL}
      onClick={toggleBalanceHidden}
    />
  );
}

function AppHeader() {
  return (
    <>
      <div className="flex min-w-0 flex-1 items-center">
        <div className="flex shrink-0 items-center gap-2 lg:w-[14.5rem]">
          <div className="-ml-1 mr-1 flex">
            <Sidebar.Trigger />
          </div>
          <span className="inline-flex h-4 items-center text-content-primary lg:h-5">
            <RacionalLogo />
          </span>
        </div>
        <div className="h-9 w-full max-w-md rounded-full bg-background-secondary max-lg:hidden" aria-hidden />
      </div>
      <div className="flex items-center gap-2 lg:gap-4">
        <HeaderBalanceToggle />
        <span className="flex max-lg:hidden">
          <IconButton variant="soft" size="small" icon="gift" iconSize="sm" aria-label="Invita y gana" />
        </span>
        <IconButton variant="soft" size="small" icon="plus" iconSize="sm" aria-label="Crear movimiento" />
        <span className="size-9 rounded-full bg-background-secondary" aria-hidden />
      </div>
    </>
  );
}

function AppSidebar() {
  return (
    <nav className="shrink-0 pb-6">
      <Sidebar.Menu>
        {NAV_ITEMS.map((item) => (
          <Sidebar.MenuItem key={item.label}>
            <Sidebar.MenuButton tooltip={item.label} render={<a href="#" onClick={(event) => event.preventDefault()} />}>
              <Icon name={item.icon} size="sm" />
              <span>
                <Text as="span" size="small" weight="medium" variant="inherit">
                  {item.label}
                </Text>
              </span>
            </Sidebar.MenuButton>
          </Sidebar.MenuItem>
        ))}
      </Sidebar.Menu>
    </nav>
  );
}

export function App() {
  const state = useScenario((s) => s);
  const portfolioId = portfolioDetailFor(state).id;

  useEffect(() => {
    document.documentElement.classList.toggle("dark", state.dark);
  }, [state.dark]);

  return (
    <SidebarProvider defaultOpen={false}>
      <Layout>
        <Layout.Header>
          <AppHeader />
        </Layout.Header>
        <Layout.Body>
          <Layout.Sidebar>
            <AppSidebar />
          </Layout.Sidebar>
          <PortfolioDetailView key={`${state.portfolio}-${state.stage}`} portfolioId={portfolioId} />
        </Layout.Body>
      </Layout>
      <FloatingMenu />
    </SidebarProvider>
  );
}
