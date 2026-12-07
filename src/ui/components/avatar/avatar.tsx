import { useState } from "react";
import type { VariantProps } from "class-variance-authority";
import { Icon, type IconName } from "../icons/icons";
import { avatarVariants } from "./avatar.variants";
import { getInitials } from "./get-initials";

const IMAGE_SOURCE = /^(https?:|blob:|data:|\/)/;

export interface AvatarProps extends VariantProps<typeof avatarVariants> {
  src?: string;
  name?: string;
  initials?: string;
  alt?: string;
  icon?: IconName;
}

export function Avatar({
  src,
  size,
  surface,
  name,
  initials,
  alt = "",
  icon = "user",
}: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const displayInitials = initials || (name?.trim() ? getInitials(name) : undefined);

  if (src && src !== failedSrc && IMAGE_SOURCE.test(src)) {
    return (
      <span className={avatarVariants({ size, surface })}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="size-full object-cover"
          onError={() => setFailedSrc(src)}
        />
      </span>
    );
  }

  if (displayInitials) {
    return (
      <span className={avatarVariants({ size, surface })}>
        <span className="font-medium leading-none [text-box:trim-both_cap_alphabetic]">
          {displayInitials}
        </span>
      </span>
    );
  }

  return (
    <span className={avatarVariants({ size, surface })}>
      <Icon name={icon} />
    </span>
  );
}
