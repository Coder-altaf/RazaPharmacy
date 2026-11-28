"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  Search,
  ShoppingCart,
  ClipboardCheck,
  PackageCheck,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  HeartPulse,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Browse Products",
    description:
      "Explore our available medicines and healthcare products and find what you need.",
    icon: Search,
    color: "bg-blue-50",
    iconColor: "text-blue-600",
    lineColor: "bg-blue-500",
  },
  {
    number: "02",
    title: "Choose Products",
    description:
      "Check product details, compare available options and select the products you need.",
    icon: ShoppingCart,
    color: "bg-emerald-50",
    iconColor: "text-emerald-600",
    lineColor: "bg-emerald-500",
  },
  {
    number: "03",
    title: "Place Your Order",
    description:
      "Review your shopping cart, provide the required details and complete checkout.",
    icon: ClipboardCheck,
    color: "bg-purple-50",
    iconColor: "text-purple-600",
    lineColor: "bg-purple-500",
  },
  {
    number: "04",
    title: "Receive Your Order",
    description:
      "Get your order delivered according to the delivery details and availability.",
    icon: PackageCheck,
    color: "bg-rose-50",
    iconColor: "text-rose-600",
    lineColor: "bg-rose-500",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-[#F5F9FC] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-emerald-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-10 max-w-2xl text-center sm:mb-12"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-700 shadow-sm sm:text-xs">
            <ShoppingCart className="h-4 w-4" />
            Simple Shopping Process
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#102F35] sm:text-4xl lg:text-5xl">
            How It
            <span className="text-[#1D63B8]"> Works.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#64777D] sm:text-base">
            Getting your healthcare essentials should be simple. Follow these
            four easy steps to shop with MediHeal Pharmacy.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-5">
          {/* Desktop Connecting Line */}
          <div className="pointer-events-none absolute left-[12%] right-[12%] top-[42px] hidden border-t-2 border-dashed border-blue-200 lg:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group relative"
              >
                <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-100/50 sm:p-6">
                  {/* Top Decorative Shape */}
                  <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-slate-50 transition-transform duration-500 group-hover:scale-150" />

                  {/* Icon and Number */}
                  <div className="relative z-10 flex items-center justify-between">
                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl ${step.color} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                    >
                      <Icon className={`h-7 w-7 ${step.iconColor}`} />
                    </div>

                    <span className="text-4xl font-black tracking-tight text-slate-100 transition-colors duration-300 group-hover:text-blue-100">
                      {step.number}
                    </span>
                  </div>

                  {/* Step Content */}
                  <div className="relative z-10 mt-6 flex-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-blue-600">
                      Step {index + 1}
                    </span>

                    <h3 className="mt-2 text-lg font-extrabold leading-snug text-[#102F35] sm:text-xl">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#64777D]">
                      {step.description}
                    </p>
                  </div>

                  {/* Bottom Accent */}
                  <div className="relative z-10 mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-xs font-semibold text-slate-400">
                      MediHeal Process
                    </span>

                    <div
                      className={`h-1.5 w-10 rounded-full ${step.lineColor} transition-all duration-300 group-hover:w-16`}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative mt-8 overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-r from-[#EDF5FF] via-white to-[#EAF8F1] p-5 sm:mt-10 sm:p-7 lg:p-8"
        >
          {/* Decorative Background */}
          <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-blue-100/50 blur-2xl" />

          <div className="relative flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
            {/* CTA Text */}
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-emerald-600 shadow-sm">
                <HeartPulse className="h-6 w-6" />
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <h3 className="text-lg font-extrabold text-[#102F35] sm:text-xl">
                    Ready to Explore MediHeal?
                  </h3>

                  <Sparkles className="h-4 w-4 text-amber-500" />
                </div>

                <p className="mt-2 max-w-xl text-sm leading-6 text-[#64777D]">
                  Discover healthcare essentials through a simple and convenient
                  shopping experience.
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <Link
              href="/medicines"
              className="group inline-flex w-full shrink-0 items-center justify-center gap-3 rounded-xl bg-[#1D63B8] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#174F96] sm:w-auto"
            >
              Start Shopping
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Bottom Trust Line */}
          <div className="relative mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-blue-100 pt-5 text-xs font-semibold text-slate-500 sm:justify-start">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Easy Product Discovery
            </span>

            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Simple Shopping Process
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
