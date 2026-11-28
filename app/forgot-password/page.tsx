import Link from "next/link";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
        {/* Logo */}
        <Link
          href="/"
          className="mb-8 block text-center text-3xl font-bold text-blue-700"
        >
          Medi<span className="text-green-600">Heal</span>
        </Link>

        {/* Heading */}
        <h1 className="text-center text-2xl font-bold text-gray-900">
          Forgot Password?
        </h1>

        <p className="mb-7 mt-2 text-center text-sm text-gray-500">
          Reset your password securely
        </p>

        {/* Forgot Password Form */}
        <ForgotPasswordForm />
      </div>
    </main>
  );
}
