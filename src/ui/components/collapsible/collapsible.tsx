import type { VariantProps } from "class-variance-authority";
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";
import { Icon, type IconProps } from "../icons/icons";
import { collapsibleChevronVariants } from "./collapsible.variants";

export type CollapsibleProps = Omit<
  CollapsiblePrimitive.Root.Props,
  "className"
>;

export type CollapsibleTriggerProps = Omit<
  CollapsiblePrimitive.Trigger.Props,
  "className"
>;

export type CollapsibleContentProps = Omit<
  CollapsiblePrimitive.Panel.Props,
  "className"
>;

type CollapsibleChevronDirection = NonNullable<
  VariantProps<typeof collapsibleChevronVariants>["direction"]
>;

export interface CollapsibleChevronProps {
  direction?: CollapsibleChevronDirection;
  size?: IconProps["size"];
}

const CHEVRON_ICON = {
  down: "chevronDown",
  right: "chevronRight",
} as const satisfies Record<CollapsibleChevronDirection, IconProps["name"]>;

function CollapsibleRoot(props: CollapsibleProps) {
  return <CollapsiblePrimitive.Root {...props} />;
}

function CollapsibleTrigger({ children, ...props }: CollapsibleTriggerProps) {
  return (
    <CollapsiblePrimitive.Trigger
      className="group flex w-full items-center justify-between"
      {...props}
    >
      {children}
    </CollapsiblePrimitive.Trigger>
  );
}

function CollapsibleContent({ children, ...props }: CollapsibleContentProps) {
  return (
    <CollapsiblePrimitive.Panel
      className="collapsible-content overflow-hidden"
      {...props}
    >
      {children}
    </CollapsiblePrimitive.Panel>
  );
}

function CollapsibleChevron({ direction = "down", size = "md" }: CollapsibleChevronProps) {
  return (
    <span aria-hidden className={collapsibleChevronVariants({ direction })}>
      <Icon name={CHEVRON_ICON[direction]} size={size} tone="secondary" />
    </span>
  );
}

export const Collapsible = Object.assign(CollapsibleRoot, {
  Trigger: CollapsibleTrigger,
  Content: CollapsibleContent,
  Chevron: CollapsibleChevron,
});
