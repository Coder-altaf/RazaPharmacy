import type { ReactNode } from "react";

export type BadgeVariant =
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral"
  | "primary";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  size?: "sm" | "md";
  rounded?: boolean;
  className?: string;
}

const variants: Record<BadgeVariant, string> = {
  success: "bg-green-100 text-green-700",
  warning: "bg-yellow-100 text-yellow-700",
  danger: "bg-red-100 text-red-700",
  info: "bg-cyan-100 text-cyan-700",
  neutral: "bg-gray-100 text-gray-700",
  primary: "bg-blue-100 text-blue-700",
};

export default function Badge({
  children,
  variant = "neutral",
  size = "md",
  rounded = true,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center justify-center
        font-medium whitespace-nowrap
        ${variants[variant]}
        ${size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm"}
        ${rounded ? "rounded-full" : "rounded-md"}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
