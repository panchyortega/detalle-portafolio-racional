import type { ReactNode } from "react";
import { Button } from "../button/button";
import { IconButton } from "../icon-button/icon-button";
import { Text } from "../text/text";
import { BANNER_CLOSE_LABEL } from "./banner.constants";
import { BannerPressable, stopThen } from "./banner-pressable";

export interface BannerProProps {
  variant: "pro";
  badgeSrc: string;
  title: string;
  message?: string;
  actionLabel?: string | null;
  onAction?: () => void;
  onPress?: () => void;
  onClose?: () => void;
  trailing?: ReactNode;
}

export function BannerPro({
  badgeSrc,
  title,
  message,
  actionLabel,
  onAction,
  onPress,
  onClose,
  trailing,
}: BannerProProps) {
  return (
    <BannerPressable surface="pro" onPress={onPress}>
      <span className="flex w-17 shrink-0 items-center justify-center bg-gradient-to-r from-background-tertiary to-background-primary">
        <img src={badgeSrc} alt="" className="size-13 object-contain" />
      </span>
      <div className="flex flex-1 flex-col gap-0.5 py-3 pr-2 pl-2.5">
        <Text weight="medium">
          {title}
        </Text>
        {message ? (
          <Text size="small" variant="secondary">
            {message}
          </Text>
        ) : null}
        {actionLabel && onAction ? (
          <div className="pt-1.5">
            <Button variant="tertiary" size="xsmall" onClick={stopThen(onAction)}>
              {actionLabel}
            </Button>
          </div>
        ) : null}
      </div>
      {trailing}
      {onClose ? (
        <span className="mt-2 mr-2">
          <IconButton
            icon="close"
            variant="plain"
            size="sm"
            iconSize="xs"
            aria-label={BANNER_CLOSE_LABEL}
            onClick={stopThen(onClose)}
          />
        </span>
      ) : null}
    </BannerPressable>
  );
}
