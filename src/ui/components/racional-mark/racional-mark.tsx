const MARK_BACKGROUND = "#000000";
const MARK_FOREGROUND = "#FFFFFF";

export interface RacionalMarkProps {
  size: number;
}

export function RacionalMark({ size }: RacionalMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 264 264"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="264" height="264" rx="79" fill={MARK_BACKGROUND} />
      <g transform="translate(50.16 56.85) scale(6.03268)">
        <path
          fill={MARK_FOREGROUND}
          d="M22.5916 19.7884L24.9942 22.1603V22.7764H16.1536L11.7179 12.9808V12.5496L12.3647 12.4264C14.4286 11.7487 15.8456 10.1469 15.8456 7.5286C15.8456 4.78707 14.2746 2.75403 11.4714 2.75403H10.6705V20.1273L12.7652 22.1603V22.7764H2.13793V22.1603L4.23258 20.1273V4.78707L2.13793 2.75403V2.13796H14.829C19.3264 2.13796 22.7148 4.10939 22.7148 7.65181C22.7148 11.0402 19.6344 13.0424 14.7982 13.0424H13.9665C14.829 13.1041 15.8147 13.2581 16.8005 13.6277C18.2482 14.1514 19.696 15.1371 20.8974 17.0469C21.421 17.9402 22.0063 18.8335 22.5916 19.7884Z"
        />
      </g>
    </svg>
  );
}
