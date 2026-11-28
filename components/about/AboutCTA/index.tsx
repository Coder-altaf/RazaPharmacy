"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  HeartPulse,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const trustPoints = [
  "Easy Product Discovery",
  "Customer-Focused Experience",
  "Healthcare Essentials",
];

export default function AboutCTA() {
  return (
    <section className="relative overflow-hidden bg-white px-3 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#102F35] via-[#174D55] to-[#1D63B8] px-5 py-10 sm:rounded-[2rem] sm:px-8 sm:py-12 md:px-10 lg:px-14 lg:py-16 xl:px-16"
        >
          {/* Background Decoration */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10 sm:h-96 sm:w-96" />

          <div className="pointer-events-none absolute -right-10 -top-12 h-52 w-52 rounded-full border border-white/10 sm:h-64 sm:w-64" />

          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8 xl:gap-14">
            {/* Left Content */}
            <div className="relative z-10 text-center lg:text-left">
              {/* Badge */}
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.13em] text-emerald-100 backdrop-blur-sm sm:px-4 sm:text-xs">
                <Sparkles className="h-4 w-4" />
                Start Your Healthcare Journey
              </span>

              {/* Heading */}
              <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:mt-6 sm:text-4xl md:text-5xl lg:mx-0 lg:text-[clamp(2.5rem,4vw,3.7rem)]">
                Better Healthcare Shopping Starts
                <span className="mt-1 block text-emerald-300">
                  With MediHeal.
                </span>
              </h2>

              {/* Description */}
              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100 sm:mt-5 sm:text-base lg:mx-0">
                Explore healthcare essentials, discover useful products and
                enjoy a simple shopping experience with MediHeal Pharmacy.
              </p>

              {/* Trust Points */}
              <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-3 lg:justify-start">
                {trustPoints.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-left text-xs font-medium text-white/90 sm:text-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
                    {item}
                  </div>
                ))}
              </div>

              {/* Buttons */}
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <Link
                  href="/medicines"
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-[#174D55] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-50 sm:w-auto"
                >
                  <ShoppingBag className="h-5 w-5" />
                  Explore Products
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/contact"
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 sm:w-auto"
                >
                  Contact Us
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative mx-auto flex w-full max-w-[300px] items-center justify-center px-5 py-5 sm:max-w-[360px] lg:max-w-full lg:px-2 lg:py-8">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative flex aspect-square w-full max-w-[250px] items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-2xl backdrop-blur-md sm:max-w-[290px] lg:max-w-[320px] xl:max-w-[350px]"
              >
                {/* Inner Circle */}
                <div className="absolute inset-4 rounded-full border border-dashed border-white/20 sm:inset-6" />

                {/* Main Icon */}
                <div className="flex h-28 w-28 items-center justify-center rounded-[2rem] bg-white shadow-2xl sm:h-36 sm:w-36 lg:h-40 lg:w-40">
                  <HeartPulse className="h-16 w-16 text-[#1D63B8] sm:h-20 sm:w-20 lg:h-24 lg:w-24" />
                </div>

                {/* Floating Card 1 */}
                <div className="absolute -left-3 top-8 flex items-center gap-2 rounded-xl border border-white/30 bg-white p-2.5 shadow-xl sm:-left-5 sm:top-12 sm:gap-3 sm:rounded-2xl sm:p-3 lg:-left-8">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 sm:h-10 sm:w-10">
                    <ShieldCheck className="h-5 w-5 text-emerald-600" />
                  </div>

                  <div>
                    <p className="text-[11px] font-extrabold text-[#102F35] sm:text-xs">
                      Care First
                    </p>
                    <p className="text-[9px] text-slate-500 sm:text-[10px]">
                      Customer focused
                    </p>
                  </div>
                </div>

                {/* Floating Card 2 */}
                <div className="absolute -bottom-1 -right-3 flex items-center gap-2 rounded-xl border border-white/30 bg-white p-2.5 shadow-xl sm:-right-5 sm:gap-3 sm:rounded-2xl sm:p-3 lg:-right-8">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 sm:h-10 sm:w-10">
                    <ShoppingBag className="h-5 w-5 text-blue-600" />
                  </div>

                  <div>
                    <p className="text-[11px] font-extrabold text-[#102F35] sm:text-xs">
                      Shop Easily
                    </p>
                    <p className="text-[9px] text-slate-500 sm:text-[10px]">
                      Explore essentials
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
