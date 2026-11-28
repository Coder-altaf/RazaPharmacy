"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import Link from "next/link";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Application Error:", error);
  }, [error]);

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-lg">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
          <AlertTriangle size={32} className="text-red-500" />
        </div>

        <h1 className="mt-6 text-2xl font-bold text-gray-900">
          Something Went Wrong!
        </h1>

        <p className="mt-3 text-sm leading-6 text-gray-500">
          Sorry, something unexpected happened. Please try again.
        </p>

        {error.digest && (
          <p className="mt-3 text-xs text-gray-400">Error ID: {error.digest}</p>
        )}

        <div className="mt-7 flex flex-col gap-3">
          <button
            onClick={() => reset()}
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <RefreshCw size={18} />
            Try Again
          </button>

          <Link
            href="/"
            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50"
          >
            <Home size={18} />
            Go to Homepage
          </Link>
        </div>
      </div>
    </main>
  );
}
