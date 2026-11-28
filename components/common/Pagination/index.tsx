"use client";

import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages: (number | string)[] = [];

  const startPage = Math.max(1, currentPage - siblingCount);
  const endPage = Math.min(totalPages, currentPage + siblingCount);

  pages.push(1);

  if (startPage > 2) {
    pages.push("left-dots");
  }

  for (
    let page = Math.max(2, startPage);
    page <= Math.min(totalPages - 1, endPage);
    page++
  ) {
    pages.push(page);
  }

  if (endPage < totalPages - 1) {
    pages.push("right-dots");
  }

  if (totalPages > 1) {
    pages.push(totalPages);
  }

  const buttonClass =
    "flex h-9 min-w-9 items-center justify-center rounded-lg border text-sm font-medium transition";

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Previous page"
        className={`${buttonClass} border-gray-200 text-gray-600 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <ChevronLeft size={17} />
      </button>

      {pages.map((page, index) => {
        if (typeof page !== "number") {
          return (
            <span
              key={page}
              className="flex h-9 w-8 items-center justify-center text-gray-400"
            >
              <MoreHorizontal size={18} />
            </span>
          );
        }

        const active = currentPage === page;

        return (
          <button
            key={`${page}-${index}`}
            type="button"
            aria-label={`Page ${page}`}
            aria-current={active ? "page" : undefined}
            onClick={() => onPageChange(page)}
            className={`${buttonClass} ${
              active
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-gray-200 text-gray-600 hover:border-blue-500 hover:text-blue-600"
            }`}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Next page"
        className={`${buttonClass} border-gray-200 text-gray-600 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <ChevronRight size={17} />
      </button>
    </div>
  );
}
