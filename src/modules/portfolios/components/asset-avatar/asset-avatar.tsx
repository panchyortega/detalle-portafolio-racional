import { AssetLogo, Icon, type AssetLogoProps, type IconProps } from "@racional/ui";
import { CASH_ASSET_ID } from "@/modules/portfolios/constants/portfolios";

type AvatarSize = Exclude<NonNullable<AssetLogoProps["size"]>, "2xs" | "xs">;

const CASH_CIRCLE_CLASS: Record<AvatarSize, string> = {
  sm: "size-9",
  md: "size-10",
  lg: "size-12",
  xl: "size-16",
};

const CASH_ICON_SIZE: Record<AvatarSize, IconProps["size"]> = {
  sm: "xs",
  md: "sm",
  lg: "md",
  xl: "lg",
};

export interface AssetAvatarProps {
  assetId: string;
  src?: string;
  size: AvatarSize;
}

export function AssetAvatar({ assetId, src, size }: AssetAvatarProps) {
  if (assetId === CASH_ASSET_ID) {
    return (
      <span
        className={`flex ${CASH_CIRCLE_CLASS[size]} shrink-0 items-center justify-center rounded-full bg-background-secondary text-content-primary`}
      >
        <Icon name="coinsDoubleStack" size={CASH_ICON_SIZE[size]} />
      </span>
    );
  }
  return <AssetLogo assetId={assetId} src={src} size={size} />;
}
