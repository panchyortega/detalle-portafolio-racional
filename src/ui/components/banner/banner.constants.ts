export const BANNER_CLOSE_LABEL = "Cerrar";

export const BANNER_CAMPAIGN_CONTENT_MAX_WIDTH = "66%";

export const BANNER_CAMPAIGN_EDGE_SCALE = 20;

const HEX_COLOR = /^#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

export function isValidColor(value: string | null | undefined): value is string {
  return typeof value === "string" && HEX_COLOR.test(value);
}
