import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  showHome?: boolean;
}

export default function Breadcrumb({
  items,
  showHome = true,
}: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-5 flex items-center gap-2 overflow-x-auto whitespace-nowrap text-sm"
    >
      {showHome && (
        <>
          <Link
            href="/"
            className="flex shrink-0 items-center gap-1 text-gray-500 hover:text-blue-600"
          >
            <Home size={15} />
            Home
          </Link>

          {items.length > 0 && (
            <ChevronRight size={15} className="shrink-0 text-gray-400" />
          )}
        </>
      )}

      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <div
            key={`${item.label}-${index}`}
            className="flex shrink-0 items-center gap-2"
          >
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="text-gray-500 hover:text-blue-600"
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current={isLast ? "page" : undefined}
                className={
                  isLast ? "font-semibold text-blue-600" : "text-gray-500"
                }
              >
                {item.label}
              </span>
            )}

            {!isLast && <ChevronRight size={15} className="text-gray-400" />}
          </div>
        );
      })}
    </nav>
  );
}
