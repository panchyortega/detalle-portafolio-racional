import { useRender } from "@base-ui/react/use-render";
import { Text } from "../text/text";
import {
  BANNER_CAMPAIGN_CONTENT_MAX_WIDTH,
  BANNER_CAMPAIGN_EDGE_SCALE,
  isValidColor,
} from "./banner.constants";

export interface BannerCampaignProps {
  variant: "campaign";
  title: string;
  message?: string;
  bgImage?: string | null;
  textColor?: string | null;
  onPress?: () => void;
  render?: useRender.RenderProp;
}

const SURFACE =
  "relative flex min-h-22 w-full cursor-pointer items-center overflow-hidden rounded-2xl border border-border-secondary bg-background-secondary px-5 py-4 text-left transition-colors hover:bg-background-tertiary";

export function BannerCampaign({
  title,
  message,
  bgImage,
  textColor,
  onPress,
  render,
}: BannerCampaignProps) {
  const colored = isValidColor(textColor);

  const content = (
    <>
      {bgImage ? (
        <>
          <img
            src={bgImage}
            alt=""
            className="absolute inset-y-0 left-0 size-full origin-left [transform:scaleX(var(--edge))]"
            style={{ "--edge": BANNER_CAMPAIGN_EDGE_SCALE }}
          />
          <img
            src={bgImage}
            alt=""
            className="absolute top-1/2 right-0 h-[125%] w-auto -translate-y-1/2"
          />
        </>
      ) : null}
      <span
        className="relative flex flex-col gap-1 [max-width:var(--w)] [color:var(--c)]"
        style={{ "--w": BANNER_CAMPAIGN_CONTENT_MAX_WIDTH, "--c": colored ? textColor : "inherit" }}
      >
        <Text as="span" weight="medium" variant={colored ? "inherit" : "primary"}>
          {title}
        </Text>
        {message ? (
          <Text as="span" size="small" variant={colored ? "inherit" : "primary"}>
            {message}
          </Text>
        ) : null}
      </span>
    </>
  );

  return useRender({
    defaultTagName: "button",
    render,
    props: render
      ? { className: SURFACE, children: content }
      : { type: "button", onClick: onPress, className: SURFACE, children: content },
  });
}
