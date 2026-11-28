import type { ReactNode } from "react";
import { PackageOpen } from "lucide-react";
import Button from "../Button";

interface EmptyStateProps {
  icon?: ReactNode;
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export default function EmptyState({
  icon,
  title = "No Data Found",
  description = "There is nothing to display right now.",
  actionLabel,
  onAction,
  className = "",
}: EmptyStateProps) {
  return (
    <div
      className={`
        flex min-h-[280px] flex-col
        items-center justify-center
        rounded-2xl border border-dashed
        border-gray-200 bg-gray-50
        px-5 py-10 text-center
        ${className}
      `}
    >
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600">
        {icon || <PackageOpen size={32} />}
      </div>

      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
        {description}
      </p>

      {actionLabel && onAction && (
        <Button variant="primary" size="md" className="mt-5" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
