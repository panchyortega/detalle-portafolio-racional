import type { ComponentProps } from "react";

export function LightbulbIcon({ strokeWidth = 1.75, ...props }: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M12 1.96875V2.97188M3 12H2M5.5 5.47969L4.8999 4.87771M18.5 5.47969L19.1002 4.87771M22 12H21M10 13.5047H14M12 13.5047V18.5203M15.5 16.8891C17.0141 15.7965 18 14.0137 18 12C18 8.67578 15.3137 5.98112 12 5.98112C8.68629 5.98112 6 8.67578 6 12C6 14.0137 6.98593 15.7965 8.5 16.8891V18.8212C8.5 19.9448 8.5 20.5066 8.71799 20.9358C8.90973 21.3134 9.21569 21.6203 9.59202 21.8126C10.0198 22.0312 10.5799 22.0312 11.7 22.0312H12.3C13.4201 22.0312 13.9802 22.0312 14.408 21.8126C14.7843 21.6203 15.0903 21.3134 15.282 20.9358C15.5 20.5066 15.5 19.9448 15.5 18.8212V16.8891Z" />
    </svg>
  );
}
