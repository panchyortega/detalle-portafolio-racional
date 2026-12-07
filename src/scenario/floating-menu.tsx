// Menú hamburguesa flotante y arrastrable con todos los controles del escenario.
// Es una herramienta del prototipo (no existe en racional web), por eso tiene estilo propio.
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { clearDismissedBanners } from "@/scenario/dismissed";
import {
  ALERT_TONE,
  DEFAULT_SCENARIO,
  MARKET,
  PORTFOLIO_KIND,
  STAGE,
  VIEW,
  setScenario,
  useScenario,
  type ScenarioState,
} from "@/scenario/store";

const POSITION_KEY = "detalle-portafolio.menu-position";
const BUTTON_SIZE = 48;
const MARGIN = 16;

interface Position {
  x: number;
  y: number;
}

function readPosition(): Position {
  try {
    const stored = window.localStorage.getItem(POSITION_KEY);
    if (stored) return JSON.parse(stored) as Position;
  } catch {
    // Sin storage disponible: usa la posición por defecto.
  }
  return { x: window.innerWidth - BUTTON_SIZE - MARGIN * 2, y: window.innerHeight - BUTTON_SIZE - MARGIN * 2 };
}

function clamp(position: Position): Position {
  return {
    x: Math.min(Math.max(MARGIN, position.x), window.innerWidth - BUTTON_SIZE - MARGIN),
    y: Math.min(Math.max(MARGIN, position.y), window.innerHeight - BUTTON_SIZE - MARGIN),
  };
}

const PORTFOLIO_OPTIONS = [
  { value: PORTFOLIO_KIND.RECOMMENDED, label: "Recomendado" },
  { value: PORTFOLIO_KIND.PERSONALIZED, label: "Personalizado (BCI)" },
];

const STAGE_OPTIONS = [
  { value: STAGE.NEW, label: "Recién creado" },
  { value: STAGE.FIRST_DEPOSIT, label: "1er depósito en progreso" },
  { value: STAGE.ACTIVE, label: "Varios depósitos" },
];

const MARKET_OPTIONS = [
  { value: MARKET.OPEN, label: "Abierto" },
  { value: MARKET.CLOSED, label: "Cerrado" },
];

const VIEW_OPTIONS = [
  { value: VIEW.CHART, label: "Evolución" },
  { value: VIEW.COMPOSITION, label: "Estrategia" },
];

type BooleanKey = "goal" | "campaign" | "alert" | "proCta" | "proCheckbox" | "hidden" | "dark";

type ToggleDef = { key: BooleanKey; label: string; hint: string };

// Nombres reales del código: BANNER_TYPE del BFF.
const BANNER_TOGGLES: ToggleDef[] = [
  { key: "alert", label: "alert", hint: "Arriba del hero (propuesta)" },
  { key: "campaign", label: "campaign", hint: "Copy de Firestore → placeholder" },
  { key: "proCta", label: "pro_cta", hint: "Banner Pro 0,35% (real en portfolio)" },
  { key: "proCheckbox", label: "pro_checkbox", hint: "Copy real de withdrawal_usd" },
];

const TOGGLES: ToggleDef[] = [
  { key: "goal", label: "Meta creada", hint: "goalAmount en el portafolio" },
  { key: "hidden", label: "Modo oculto", hint: "Montos con ••••" },
  { key: "dark", label: "Tema oscuro", hint: "Clase .dark de racional web" },
];

const ALERT_TONE_OPTIONS = [
  { value: ALERT_TONE.INFO, label: "info" },
  { value: ALERT_TONE.SUCCESS, label: "success" },
  { value: ALERT_TONE.WARNING, label: "warning" },
  { value: ALERT_TONE.ERROR, label: "error" },
];

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
  disabled = false,
  hint,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  disabled?: boolean;
  hint?: string;
}) {
  return (
    <fieldset disabled={disabled} className={`flex flex-col gap-1.5 ${disabled ? "opacity-40" : ""}`}>
      <legend className="mb-1.5 text-[11px] font-medium tracking-wide text-zinc-500 uppercase">{label}</legend>
      <div className="flex flex-col gap-1">
        {options.map((option) => (
          <label
            key={option.value}
            className={`flex items-center ${disabled ? "cursor-not-allowed" : "cursor-pointer"} gap-2 rounded-lg px-2.5 py-1.5 text-[13px] transition-colors ${
              value === option.value
                ? "bg-zinc-900 text-white"
                : `text-zinc-700 ${disabled ? "" : "hover:bg-zinc-100"}`
            }`}
          >
            <input
              type="radio"
              className="sr-only"
              checked={value === option.value}
              onChange={() => onChange(option.value)}
            />
            {option.label}
          </label>
        ))}
      </div>
      {hint ? <p className="px-2.5 text-[11px] text-zinc-500">{hint}</p> : null}
    </fieldset>
  );
}

function Toggle({ label, hint, checked, onChange }: { label: string; hint: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 hover:bg-zinc-100">
      <span className="flex flex-col">
        <span className="text-[13px] text-zinc-800">{label}</span>
        <span className="text-[11px] text-zinc-500">{hint}</span>
      </span>
      <input type="checkbox" className="peer sr-only" checked={checked} onChange={onChange} />
      <span
        aria-hidden
        className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${checked ? "bg-zinc-900" : "bg-zinc-300"}`}
      >
        <span
          className={`absolute top-0.5 size-4 rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-4.5" : "translate-x-0.5"
          }`}
        />
      </span>
    </label>
  );
}

function Section({ children }: { children: ReactNode }) {
  return <div className="border-t border-zinc-200 pt-3">{children}</div>;
}

export function FloatingMenu() {
  const state = useScenario((s) => s);
  const personalizedNew = state.stage === STAGE.NEW && state.portfolio === PORTFOLIO_KIND.PERSONALIZED;
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<Position>(() => clamp(readPosition()));
  const drag = useRef<{ dx: number; dy: number; moved: boolean } | null>(null);

  useEffect(() => {
    const onResize = () => setPosition((current) => clamp(current));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const update = (patch: Partial<ScenarioState>) => setScenario((current) => ({ ...current, ...patch }));

  const onPointerDown = (event: ReactPointerEvent<HTMLButtonElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { dx: event.clientX - position.x, dy: event.clientY - position.y, moved: false };
  };
  const onPointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (!drag.current) return;
    const next = clamp({ x: event.clientX - drag.current.dx, y: event.clientY - drag.current.dy });
    if (Math.abs(next.x - position.x) + Math.abs(next.y - position.y) > 2) drag.current.moved = true;
    setPosition(next);
  };
  const onPointerUp = () => {
    const wasDrag = drag.current?.moved;
    drag.current = null;
    try {
      window.localStorage.setItem(POSITION_KEY, JSON.stringify(position));
    } catch {
      // Ignorar si no hay storage.
    }
    if (!wasDrag) setOpen((value) => !value);
  };

  const panelOnLeft = position.x > window.innerWidth / 2;
  const panelAbove = position.y > window.innerHeight / 2;

  return (
    <div className="fixed z-[1000] font-sans" style={{ left: position.x, top: position.y }}>
      <button
        type="button"
        aria-label={open ? "Cerrar controles" : "Abrir controles"}
        aria-expanded={open}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        className="flex size-12 cursor-grab touch-none items-center justify-center rounded-full bg-zinc-900 text-white shadow-lg ring-1 ring-white/20 select-none active:cursor-grabbing"
      >
        {open ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        )}
      </button>
      {open ? (
        <div
          className="absolute flex w-72 flex-col gap-3 overflow-y-auto rounded-2xl bg-white p-4 text-zinc-900 shadow-2xl ring-1 ring-zinc-200"
          style={{
            [panelOnLeft ? "right" : "left"]: 0,
            [panelAbove ? "bottom" : "top"]: BUTTON_SIZE + 8,
            maxHeight: panelAbove
              ? position.y - MARGIN
              : window.innerHeight - position.y - BUTTON_SIZE - 8 - MARGIN,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold">Escenario</span>
            <button
              type="button"
              className="text-[12px] text-zinc-500 underline-offset-2 hover:underline"
              onClick={() => {
                clearDismissedBanners();
                setScenario(() => DEFAULT_SCENARIO);
              }}
            >
              Restablecer
            </button>
          </div>
          <Segmented label="Portafolio" value={state.portfolio} options={PORTFOLIO_OPTIONS} onChange={(portfolio) => update({ portfolio })} />
          <Section>
            <Segmented label="Estado" value={state.stage} options={STAGE_OPTIONS} onChange={(stage) => update({ stage })} />
          </Section>
          <Section>
            <Segmented label="Mercado" value={state.market} options={MARKET_OPTIONS} onChange={(market) => update({ market })} />
          </Section>
          <Section>
            {/* Personalizado recién creado: la pantalla solo muestra Estrategia, así que Vista queda deshabilitada. */}
            <Segmented
              label="Vista"
              value={personalizedNew ? VIEW.COMPOSITION : state.view}
              options={VIEW_OPTIONS}
              onChange={(view) => update({ view })}
              disabled={personalizedNew}
              hint={personalizedNew ? "Recién creado personalizado: solo Estrategia" : undefined}
            />
          </Section>
          <Section>
            <p className="mb-1.5 text-[11px] font-medium tracking-wide text-zinc-500 uppercase">Banners</p>
            <div className="flex flex-col gap-0.5">
              {BANNER_TOGGLES.map((toggle) => (
                <div key={toggle.key} className="flex flex-col">
                  <Toggle
                    label={toggle.label}
                    hint={toggle.hint}
                    checked={state[toggle.key]}
                    onChange={() => {
                      clearDismissedBanners();
                      update({ [toggle.key]: !state[toggle.key] });
                    }}
                  />
                  {toggle.key === "alert" ? (
                    <div className="pb-2 pl-2.5">
                      <Segmented
                        label="Tono del alert"
                        value={state.alertTone}
                        options={ALERT_TONE_OPTIONS}
                        onChange={(alertTone) => {
                          clearDismissedBanners();
                          update({ alertTone });
                        }}
                        disabled={!state.alert}
                      />
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </Section>
          <Section>
            <div className="flex flex-col gap-0.5">
              {TOGGLES.map((toggle) => (
                <Toggle
                  key={toggle.key}
                  label={toggle.label}
                  hint={toggle.hint}
                  checked={state[toggle.key]}
                  onChange={() => update({ [toggle.key]: !state[toggle.key] })}
                />
              ))}
            </div>
          </Section>
          <p className="text-[11px] leading-snug text-zinc-500">
            La combinación queda en la URL: puedes copiarla y compartirla. Arrastra el botón para moverlo.
          </p>
        </div>
      ) : null}
    </div>
  );
}
