import type { ChartTooltipContent } from "@tanstack/charts/tooltip";
import type { ChartTooltipBodyRenderContext } from "@tanstack/charts/react/tooltip";
import { Text } from "@racional/ui";

function isStructured(content: ChartTooltipContent | string): content is ChartTooltipContent {
  return Object(content) === content;
}

export function ChartTooltipBody({ content }: Pick<ChartTooltipBodyRenderContext, "content">) {
  if (!isStructured(content)) {
    return (
      <Text as="span" size="xsmall" weight="medium">
        {content}
      </Text>
    );
  }
  return (
    <div className="flex min-w-44 flex-col gap-1.5">
      {content.title ? (
        <Text as="span" size="xsmall" variant="tertiary">
          {content.title}
        </Text>
      ) : null}
      {content.rows.map((row) => (
        <div key={row.label} className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-2">
            <span
              aria-hidden
              className="size-2 rounded-full bg-[var(--swatch)]"
              style={{ "--swatch": row.color ?? "transparent" }}
            />
            <Text as="span" size="xsmall" variant="secondary">
              {row.label}
            </Text>
          </span>
          <span className="tabular-nums">
            <Text as="span" size="xsmall" weight="medium">
              {row.value}
            </Text>
          </span>
        </div>
      ))}
    </div>
  );
}
