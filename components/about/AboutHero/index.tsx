"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  ShieldCheck,
  HeartPulse,
  Clock,
  CheckCircle2,
} from "lucide-react";

export default function AboutHero() {
  return (
    <section className="relative flex min-h-[calc(100svh-80px)] items-center overflow-hidden bg-gradient-to-br from-[#F0F7FF] via-white to-[#EAF6F1]">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-10 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-emerald-200/30 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-6 px-4 py-5 sm:px-6 sm:py-6 lg:grid-cols-2 lg:gap-10 lg:px-8 lg:py-3">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          {/* Badge */}
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3 py-1.5 shadow-sm">
            <HeartPulse className="h-3.5 w-3.5 text-[#2C7A67]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#2C7A67] sm:text-xs">
              Your Health, Our Priority
            </span>
          </div>

          {/* Heading */}
          <h1 className="max-w-2xl text-3xl font-extrabold leading-[1.08] tracking-tight text-[#102F35] sm:text-4xl lg:text-[clamp(2.2rem,3.5vw,3.4rem)] xl:text-[3.5rem]">
            Making Healthcare
            <span className="block text-[#1D63B8]">Simple & Accessible</span>
            for Everyone.
          </h1>

          {/* Description */}
          <p className="mt-3 max-w-xl text-[13px] leading-6 text-[#52666D] sm:text-sm lg:text-[15px]">
            At MediHeal Pharmacy, we believe that accessing healthcare
            essentials should be simple, convenient, and reliable. We are
            committed to helping you find medicines and healthcare products with
            confidence.
          </p>

          {/* Trust Points */}
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-100">
                <ShieldCheck className="h-4 w-4 text-[#2C7A67]" />
              </div>

              <div>
                <p className="text-xs font-bold text-[#102F35] sm:text-sm">
                  Quality Focused
                </p>
                <p className="text-[10px] text-slate-500">
                  Healthcare essentials
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100">
                <Clock className="h-4 w-4 text-[#1D63B8]" />
              </div>

              <div>
                <p className="text-xs font-bold text-[#102F35] sm:text-sm">
                  Convenient Shopping
                </p>
                <p className="text-[10px] text-slate-500">
                  Simple online experience
                </p>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <Link
              href="/medicines"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#1D63B8] px-5 py-3 text-xs font-bold text-white shadow-lg shadow-blue-900/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#174F96] sm:text-sm"
            >
              Explore Products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D5E2E7] bg-white px-5 py-3 text-xs font-bold text-[#102F35] transition-all duration-300 hover:-translate-y-1 hover:border-[#2C7A67] hover:text-[#2C7A67] sm:text-sm"
            >
              Contact Us
            </Link>
          </div>

          {/* Bottom Note */}
          <div className="mt-4 flex items-center gap-2 text-[11px] text-[#52666D] sm:text-xs">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2C7A67]" />
            <p>Your everyday healthcare needs, with care and convenience.</p>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative mx-auto w-full max-w-[390px] lg:max-w-[440px]"
        >
          <div className="relative">
            {/* Main Image */}
            <div className="relative aspect-[4/3.5] overflow-hidden rounded-[1.75rem] border-[6px] border-white bg-[#E5F2EE] shadow-2xl shadow-slate-900/10 sm:rounded-[2rem]">
              <Image
                src="/images/about/doctor.jpg"
                alt="Healthcare professional representing MediHeal Pharmacy"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-cover"
              />
            </div>

            {/* Floating Card 1 */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-2 top-5 flex items-center gap-2 rounded-xl border border-white bg-white p-2 shadow-xl sm:-left-5 sm:p-2.5"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100">
                <ShieldCheck className="h-4 w-4 text-[#2C7A67]" />
              </div>

              <div>
                <p className="text-[11px] font-extrabold text-[#102F35] sm:text-xs">
                  Care First
                </p>
                <p className="text-[9px] text-slate-500">Your health matters</p>
              </div>
            </motion.div>

            {/* Floating Card 2 */}
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-2 bottom-5 flex items-center gap-2 rounded-xl border border-white bg-white p-2 shadow-xl sm:-right-5 sm:p-2.5"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100">
                <HeartPulse className="h-4 w-4 text-[#1D63B8]" />
              </div>

              <div>
                <p className="text-[11px] font-extrabold text-[#102F35] sm:text-xs">
                  Health Matters
                </p>
                <p className="text-[9px] text-slate-500">Every single day</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
