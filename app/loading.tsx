import { LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">
          <LoaderCircle size={38} className="animate-spin text-blue-600" />
        </div>

        <h2 className="mt-5 text-xl font-bold text-gray-900">
          Loading Mediheal...
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Please wait while we prepare your healthcare experience.
        </p>

        <div className="mx-auto mt-5 h-1.5 w-48 overflow-hidden rounded-full bg-gray-200">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-blue-600" />
        </div>
      </div>
    </main>
  );
}
