import type { VariantProps } from "class-variance-authority";
import { embeddedFrameVariants } from "./embedded-frame.variants";

export interface EmbeddedFrameProps
  extends VariantProps<typeof embeddedFrameVariants> {
  src: string;
  title: string;
  allow: string;
  onLoad?: () => void;
}

export function EmbeddedFrame({ src, title, allow, size, visibility, onLoad }: EmbeddedFrameProps) {
  return (
    <iframe
      src={src}
      title={title}
      allow={allow}
      onLoad={onLoad}
      className={embeddedFrameVariants({ size, visibility })}
    />
  );
}
