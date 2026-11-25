import type { SVGProps } from "react";

interface ToothIconProps extends SVGProps<SVGSVGElement> {
  filled?: boolean;
}

const TOOTH_PATH =
  "M12 2c-1.7 0-2.7.7-4.1.7C5.5 2.7 3 4 3 7c0 2 .8 3.5 1.6 5.4.5 1.2.7 2.7.9 4.3.3 2.4.8 5.3 2.4 5.3 1.4 0 1.8-2.5 2.2-4.6.3-1.7.7-2.9 1.9-2.9s1.6 1.2 1.9 2.9c.4 2.1.8 4.6 2.2 4.6 1.6 0 2.1-2.9 2.4-5.3.2-1.6.4-3.1.9-4.3C20.2 10.5 21 9 21 7c0-3-2.5-4.3-4.9-4.3-1.4 0-2.4-.7-4.1-.7Z";

export function ToothIcon({ filled = false, ...props }: ToothIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth={filled ? 0 : 1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d={TOOTH_PATH} />
    </svg>
  );
}
