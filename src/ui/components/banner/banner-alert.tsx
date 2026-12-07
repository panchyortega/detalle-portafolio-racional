import { Button } from "../button/button";
import { IconButton } from "../icon-button/icon-button";
import { Text } from "../text/text";
import { BANNER_CLOSE_LABEL } from "./banner.constants";
import { BannerIcon, type BannerTone } from "./banner-icon";
import { BannerPressable, stopThen } from "./banner-pressable";

export interface BannerAlertProps {
  variant: "alert";
  tone?: BannerTone;
  title: string;
  description: string;
  actionLabel?: string | null;
  onAction?: () => void;
  onPress?: () => void;
  onClose?: () => void;
}

export function BannerAlert({
  tone = "info",
  title,
  description,
  actionLabel,
  onAction,
  onPress,
  onClose,
}: BannerAlertProps) {
  return (
    <BannerPressable surface="alert" onPress={onPress}>
      <div className="flex items-start gap-2">
        <BannerIcon tone={tone} />
        <div className="flex flex-1 flex-col gap-1">
          <Text size="small" weight="medium">
            {title}
          </Text>
          <Text size="xsmall" variant="secondary">
            {description}
          </Text>
          {actionLabel && onAction ? (
            <div className="pt-1">
              <Button variant="tertiary" size="xsmall" onClick={stopThen(onAction)}>
                {actionLabel}
              </Button>
            </div>
          ) : null}
        </div>
      </div>
      {onClose ? (
        <span className="absolute top-4 right-4">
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
