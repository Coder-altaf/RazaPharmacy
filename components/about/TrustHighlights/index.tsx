"use client";

import { motion } from "motion/react";
import {
  ShieldCheck,
  ShoppingBag,
  Headset,
  HeartPulse,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const highlights = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "Quality Focused",
    description:
      "We focus on offering healthcare products with clear product information and a quality-conscious shopping experience.",
    color: "bg-emerald-50",
    iconColor: "text-emerald-600",
    glow: "bg-emerald-100/60",
  },
  {
    number: "02",
    icon: ShoppingBag,
    title: "Easy Shopping",
    description:
      "Explore medicines and healthcare essentials through a simple and convenient online shopping experience.",
    color: "bg-blue-50",
    iconColor: "text-blue-600",
    glow: "bg-blue-100/60",
  },
  {
    number: "03",
    icon: Headset,
    title: "Customer Support",
    description:
      "We aim to make your shopping journey easier by helping you with your questions and product-related queries.",
    color: "bg-violet-50",
    iconColor: "text-violet-600",
    glow: "bg-violet-100/60",
  },
  {
    number: "04",
    icon: HeartPulse,
    title: "Health Comes First",
    description:
      "Your healthcare needs matter to us. We encourage responsible medicine use and following professional advice.",
    color: "bg-rose-50",
    iconColor: "text-rose-600",
    glow: "bg-rose-100/60",
  },
];

export default function TrustHighlights() {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-100/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-emerald-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-2xl text-center sm:mb-12 lg:mb-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-700 sm:text-xs">
            <Sparkles className="h-4 w-4" />
            The MediHeal Difference
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#102F35] sm:text-4xl lg:text-5xl">
            Healthcare Shopping,
            <span className="block text-[#1D63B8]">Made Better.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#64777D] sm:text-base sm:leading-8">
            We bring convenience, care and a customer-focused approach together
            to make your healthcare shopping experience simpler.
          </p>
        </motion.div>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group relative flex h-full min-h-[270px] flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-100 hover:shadow-xl sm:p-6"
              >
                {/* Background Glow */}
                <div
                  className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100 ${item.glow}`}
                />

                {/* Card Number */}
                <div className="absolute right-5 top-5 text-xs font-extrabold tracking-widest text-slate-200 transition-colors duration-300 group-hover:text-slate-300">
                  {item.number}
                </div>

                {/* Icon */}
                <div
                  className={`relative flex h-14 w-14 items-center justify-center rounded-2xl ${item.color} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                >
                  <Icon className={`h-7 w-7 ${item.iconColor}`} />
                </div>

                {/* Content */}
                <div className="relative mt-6 flex-1">
                  <h3 className="text-lg font-extrabold text-[#102F35] transition-colors duration-300 group-hover:text-[#1D63B8]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#64777D]">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Accent */}
                <div className="relative mt-6 flex items-center justify-between">
                  <div className="h-1 w-12 rounded-full bg-gradient-to-r from-[#1D63B8] to-[#2C7A67] transition-all duration-300 group-hover:w-20" />

                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-50 transition-all duration-300 group-hover:bg-blue-50">
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1D63B8]" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-8 flex flex-col items-center justify-center gap-3 rounded-2xl border border-emerald-100 bg-gradient-to-r from-[#F0FAF6] via-white to-[#F0F6FF] px-5 py-5 text-center sm:flex-row sm:gap-4 sm:px-8 sm:py-6"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
            <HeartPulse className="h-6 w-6 text-emerald-600" />
          </div>

          <p className="max-w-2xl text-sm leading-7 text-[#40575F] sm:text-left sm:text-base">
            <span className="font-extrabold text-[#102F35]">
              Your Health, Our Priority.
            </span>{" "}
            We believe healthcare shopping should feel simple, clear and
            convenient.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
