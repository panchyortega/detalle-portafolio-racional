import type { ReactNode } from "react";
import { Collapsible } from "../collapsible/collapsible";
import { Text } from "../text/text";
import { BannerIcon, type BannerTone } from "./banner-icon";

export interface BannerDropdownProps {
  variant: "dropdown";
  tone?: BannerTone;
  title: string;
  children: ReactNode;
}

export function BannerDropdown({ tone = "info", title, children }: BannerDropdownProps) {
  return (
    <Collapsible>
      <div className="rounded-2xl bg-background-secondary">
        <Collapsible.Trigger>
          <span className="flex flex-1 items-center gap-2 p-4 text-left">
            <BannerIcon tone={tone} />
            <Text as="span" size="medium" weight="medium">
              {title}
            </Text>
          </span>
          <span className="pr-4">
            <Collapsible.Chevron size="sm" />
          </span>
        </Collapsible.Trigger>
        <Collapsible.Content>
          <div className="px-4 pb-4">{children}</div>
        </Collapsible.Content>
      </div>
    </Collapsible>
  );
}
