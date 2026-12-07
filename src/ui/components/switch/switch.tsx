import type { VariantProps } from "class-variance-authority";
import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { switchRootVariants, switchThumbVariants } from "./switch.variants";

export interface SwitchProps
  extends Omit<SwitchPrimitive.Root.Props, "className">,
    VariantProps<typeof switchRootVariants> {}

export function Switch({ size, children, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root className={switchRootVariants({ size })} {...props}>
      {children}
      <SwitchPrimitive.Thumb className={switchThumbVariants({ size })} />
    </SwitchPrimitive.Root>
  );
}
