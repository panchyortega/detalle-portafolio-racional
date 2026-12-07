import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

type Align = "left" | "right" | "center";
type FixedWidth = "auto" | "icon" | "xs" | "sm" | "md" | "lg";
type ColumnWidth = FixedWidth | `${number}%` | `${number}px`;

const ALIGN_CLASS: Record<Align, string> = {
  left: "text-left",
  right: "text-right",
  center: "text-center",
};

const WIDTH_CLASS: Record<FixedWidth, string> = {
  auto: "",
  icon: "w-11",
  xs: "w-24",
  sm: "w-28",
  md: "w-36",
  lg: "w-44",
};

const isLength = (width: ColumnWidth): width is `${number}%` | `${number}px` =>
  width.endsWith("%") || width.endsWith("px");

export type TableColumnWidth = ColumnWidth;

type MobileVisibility = "visible" | "hidden";

const MOBILE_CLASS: Record<MobileVisibility, string> = {
  visible: "",
  hidden: "max-md:hidden",
};

export type TableMobileColumn = FixedWidth | "hidden";

const MOBILE_COLUMN_CLASS: Record<TableMobileColumn, string> = {
  auto: "max-md:w-auto",
  icon: "max-md:w-11",
  xs: "max-md:w-24",
  sm: "max-md:w-28",
  md: "max-md:w-36",
  lg: "max-md:w-44",
  hidden: "max-md:hidden",
};

type Spacing = "default" | "comfortable";
type Layout = "fixed" | "auto";

const LAYOUT_CLASS: Record<Layout, string> = {
  fixed: "table-fixed",
  auto: "table-auto",
};

export interface TableProps extends Omit<ComponentProps<"table">, "className"> {
  columns?: readonly ColumnWidth[];
  mobileColumns?: readonly TableMobileColumn[];
  spacing?: Spacing;
  layout?: Layout;
}

function Root({
  columns,
  mobileColumns,
  spacing = "default",
  layout = "fixed",
  children,
  ...props
}: TableProps) {
  return (
    <div className="w-full overflow-x-auto">
      <table
        data-spacing={spacing}
        className={cn("group/table w-full border-separate border-spacing-0", LAYOUT_CLASS[layout])}
        {...props}
      >
        {columns ? (
          <colgroup>
            {columns.map((width, index) => {
              const mobile = mobileColumns?.[index];
              const mobileClass = mobile ? MOBILE_COLUMN_CLASS[mobile] : undefined;
              return isLength(width) ? (
                <col
                  key={index}
                  style={{ "--col-width": width }}
                  className={cn("w-(--col-width)", mobileClass)}
                />
              ) : (
                <col key={index} className={cn(WIDTH_CLASS[width], mobileClass)} />
              );
            })}
          </colgroup>
        ) : null}
        {children}
      </table>
    </div>
  );
}

function Head(props: Omit<ComponentProps<"thead">, "className">) {
  return <thead {...props} />;
}

function Body(props: Omit<ComponentProps<"tbody">, "className">) {
  return <tbody {...props} />;
}

export interface TableRowProps extends Omit<ComponentProps<"tr">, "className"> {
  interaction?: "static" | "clickable";
  emphasis?: "default" | "dimmed";
  revealIndex?: number;
}

const REVEAL_STAGGER_MS = 35;

function Row({ interaction = "static", emphasis = "default", revealIndex, ...props }: TableRowProps) {
  const reveals = revealIndex !== undefined;
  return (
    <tr
      className={cn(
        interaction === "clickable" &&
          "cursor-pointer [&>td]:transition-[background-color,transform] [&>td]:duration-150 [&>td]:ease-out hover:[&>td]:bg-background-secondary active:[&>td]:bg-background-tertiary",
        emphasis === "dimmed" && "opacity-40",
        reveals &&
          "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-1 motion-safe:fill-mode-both motion-safe:duration-[420ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] [animation-delay:var(--reveal-delay)]",
      )}
      style={{ "--reveal-delay": `${60 + (revealIndex ?? 0) * REVEAL_STAGGER_MS}ms` }}
      {...props}
    />
  );
}

type Fit = "content" | "fill";

const FIT_CLASS: Record<Fit, string> = {
  content: "",
  fill: "w-full max-w-0",
};

export interface TableHeaderCellProps
  extends Omit<ComponentProps<"th">, "className" | "align" | "width"> {
  align?: Align;
  width?: FixedWidth;
  tone?: "default" | "subtle";
  fit?: Fit;
  mobile?: MobileVisibility;
}

const HEADER_TONE_CLASS = {
  default: "font-medium text-content-secondary",
  subtle: "font-normal text-content-tertiary",
} as const;

function HeaderCell({
  align = "left",
  width = "auto",
  tone = "default",
  fit = "content",
  mobile = "visible",
  ...props
}: TableHeaderCellProps) {
  return (
    <th
      className={cn(
        "px-2 pb-3 text-paragraph-small whitespace-nowrap group-data-[spacing=comfortable]/table:h-12 group-data-[spacing=comfortable]/table:px-4 group-data-[spacing=comfortable]/table:py-3 group-data-[spacing=comfortable]/table:align-middle",
        HEADER_TONE_CLASS[tone],
        ALIGN_CLASS[align],
        WIDTH_CLASS[width],
        FIT_CLASS[fit],
        MOBILE_CLASS[mobile],
      )}
      {...props}
    />
  );
}

export interface TableCellProps extends Omit<ComponentProps<"td">, "className" | "align"> {
  align?: Align;
  flash?: "none" | "positive" | "negative";
  fit?: Fit;
  wrap?: "normal" | "nowrap";
  mobile?: MobileVisibility;
}

function Cell({
  align = "left",
  flash = "none",
  fit = "content",
  wrap = "normal",
  mobile = "visible",
  ...props
}: TableCellProps) {
  return (
    <td
      className={cn(
        "px-2 py-3 align-middle first:rounded-l-lg last:rounded-r-lg group-data-[spacing=comfortable]/table:px-4",
        ALIGN_CLASS[align],
        FIT_CLASS[fit],
        MOBILE_CLASS[mobile],
        wrap === "nowrap" && "whitespace-nowrap",
        flash === "positive" && "motion-safe:[&_[data-flash]]:animate-flash-positive",
        flash === "negative" && "motion-safe:[&_[data-flash]]:animate-flash-negative",
      )}
      {...props}
    />
  );
}

export const Table = Object.assign(Root, { Head, Body, Row, HeaderCell, Cell });
