import type { ReactNode } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "../../lib/cn";
import { Avatar } from "../avatar/avatar";
import { formatRank } from "../rank-roller/rank-roller";
import { Text } from "../text/text";

export interface RankingListRowProps {
  rank: number;
  name: string;
  imageSrc?: string;
  avatarName?: string;
  detail?: ReactNode;
  emphasis?: "default" | "current" | "muted";
  render?: useRender.RenderProp;
}

export function RankingListRow({
  rank,
  name,
  imageSrc,
  avatarName,
  detail,
  emphasis = "default",
  render,
}: RankingListRowProps) {
  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        className: cn(
          "flex items-center gap-4 rounded-2xl px-3 py-3 transition-colors",
          emphasis === "current" && "bg-background-secondary",
          emphasis === "muted" && "opacity-60",
          render && emphasis !== "current" && "hover:bg-background-secondary",
        ),
      },
      {
        children: (
          <>
            <Avatar src={imageSrc} name={avatarName} size="lg" surface="secondary" />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <Text as="span" size="medium" weight="medium" overflow="truncate">
                {name}
              </Text>
              {detail}
            </div>
            <span
              className={cn(
                "flex h-7 shrink-0 items-center rounded-full px-3 text-paragraph-small text-content-primary tabular-nums",
                emphasis === "current" ? "bg-background-tertiary" : "bg-background-secondary",
              )}
            >
              {formatRank(rank)}
            </span>
          </>
        ),
      },
    ),
  });
}
