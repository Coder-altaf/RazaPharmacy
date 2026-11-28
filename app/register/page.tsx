"use client";

import Link from "next/link";
import { UserPlus, HeartPulse, Sparkles, ShieldCheck } from "lucide-react";

import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-x-hidden bg-gradient-to-br from-slate-50 via-white to-emerald-50/40 px-3 py-3 sm:px-5 sm:py-4 lg:px-8">
      {/* Background Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-emerald-200/25 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-blue-200/25 blur-3xl"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center">
        {/* Logo */}
        <Link
          href="/"
          className="group mb-3 inline-flex items-center justify-center gap-2 rounded-xl transition-transform hover:scale-[1.02]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-md shadow-emerald-600/20">
            <HeartPulse size={21} />
          </span>

          <span className="text-2xl font-extrabold tracking-tight text-blue-800">
            Raza<span className="text-emerald-600">Pharmacy</span>
          </span>
        </Link>

        {/* Register Card */}
        <section
          aria-labelledby="register-heading"
          className="w-full rounded-2xl border border-slate-200/80 bg-white/95 p-4 shadow-xl shadow-slate-900/[0.04] backdrop-blur-sm sm:p-5"
        >
          {/* Header */}
          <div className="mb-4 flex flex-col items-center text-center">
            <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-100 bg-gradient-to-b from-emerald-50 to-emerald-100/70 text-emerald-700">
              <UserPlus size={23} />
            </div>

            <div className="mb-1 inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-600">
              <Sparkles size={11} className="text-emerald-600" />
              New Member Onboarding
            </div>

            <h1
              id="register-heading"
              className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl"
            >
              Create Account
            </h1>

            <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-500">
              Join Raza Pharmacy for medicine delivery, order tracking, and everyday
              healthcare.
            </p>
          </div>

          {/* Register Form */}
          <div className="w-full">
            <RegisterForm />
          </div>

          {/* Security Footer */}
          <div className="mt-4 flex items-center justify-center gap-2 border-t border-slate-100 pt-3 text-center">
            <ShieldCheck size={15} className="shrink-0 text-emerald-600" />

            <p className="text-[11px] font-medium text-slate-500">
              Your personal details stay private and protected
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-3 w-full text-center">
          <p className="text-[11px] text-slate-400">
            © {new Date().getFullYear()} Raza Pharmacy. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}
