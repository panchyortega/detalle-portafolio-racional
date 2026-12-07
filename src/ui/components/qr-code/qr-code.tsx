import type { ReactNode } from "react";
import ReactQrCode from "react-qr-code";

const QR_BACKGROUND = "#FFFFFF";
const QR_FOREGROUND = "#000000";
const QR_LEVEL_PLAIN = "M";
const QR_LEVEL_WITH_OVERLAY = "H";

export interface QrCodeProps {
  value: string;
  size: number;
  title: string;
  overlay?: ReactNode;
}

export function QrCode({ value, size, title, overlay }: QrCodeProps) {
  return (
    <div className="relative inline-flex">
      <ReactQrCode
        value={value}
        size={size}
        title={title}
        bgColor={QR_BACKGROUND}
        fgColor={QR_FOREGROUND}
        level={overlay ? QR_LEVEL_WITH_OVERLAY : QR_LEVEL_PLAIN}
      />
      {overlay ? (
        <div className="absolute inset-0 flex items-center justify-center">
          {overlay}
        </div>
      ) : null}
    </div>
  );
}
