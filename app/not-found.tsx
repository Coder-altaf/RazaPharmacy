import Link from "next/link";
import { SearchX, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-lg rounded-3xl bg-white p-8 text-center shadow-lg sm:p-12">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-blue-50">
          <SearchX size={48} className="text-blue-600" />
        </div>

        <h1 className="mt-6 text-7xl font-extrabold text-blue-600">404</h1>

        <h2 className="mt-4 text-2xl font-bold text-gray-900">
          Page Not Found
        </h2>

        <p className="mt-3 text-sm leading-7 text-gray-500">
          Sorry! The page you are looking for does not exist or may have been
          moved.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            <Home size={18} />
            Go to Homepage
          </Link>

          <Link
            href="/products"
            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            <ArrowLeft size={18} />
            Browse Products
          </Link>
        </div>

        <p className="mt-8 text-xs text-gray-400">
          Mediheal Pharmacy - Your Health, Our Priority
        </p>
      </div>
    </main>
  );
}
