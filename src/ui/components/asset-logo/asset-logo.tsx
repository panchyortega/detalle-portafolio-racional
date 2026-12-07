import { useState } from "react";
import type { VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";
import { Text, type TextProps } from "../text/text";
import {
  assetLogoImageVariants,
  assetLogoVariants,
} from "./asset-logo.variants";

type AssetLogoSize = NonNullable<VariantProps<typeof assetLogoVariants>["size"]>;

export interface AssetLogoProps {
  assetId: string;
  src?: string;
  size?: AssetLogoSize;
  state?: "ready" | "loading";
}

const FALLBACK_TEXT_SIZE: Record<AssetLogoSize, TextProps["size"]> = {
  "2xs": "xsmall",
  xs: "xsmall",
  sm: "xsmall",
  md: "small",
  lg: "small",
  xl: "medium",
};

export function AssetLogo({ assetId, src, size = "md", state = "ready" }: AssetLogoProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (state === "loading") {
    return (
      <div className={cn(assetLogoVariants({ size }), "animate-pulse bg-background-skeletons")} />
    );
  }

  if (src && src !== failedSrc) {
    return (
      <div className={cn(assetLogoVariants({ size }), "bg-white")}>
        <img
          src={src}
          alt={assetId}
          loading="lazy"
          className={assetLogoImageVariants({ size })}
          onError={() => setFailedSrc(src)}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(assetLogoVariants({ size }), "bg-background-secondary")}
    >
      <Text
        as="span"
        size={FALLBACK_TEXT_SIZE[size]}
        variant="secondary"
        weight="medium"
      >
        {assetId.slice(0, 2)}
      </Text>
    </div>
  );
}
