"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  Pill,
  Stethoscope,
  Sparkles,
  HeartPulse,
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  ShoppingBag,
  CheckCircle2,
} from "lucide-react";

const categories = [
  {
    number: "01",
    title: "Medicines",
    subtitle: "Everyday Healthcare",
    description:
      "Explore a range of medicines and healthcare essentials with clear product information and convenient online access.",
    icon: Pill,
    href: "/medicines",
    color: "bg-blue-50",
    iconColor: "text-blue-600",
    accent: "from-blue-500 to-blue-700",
    glow: "bg-blue-100",
  },
  {
    number: "02",
    title: "Healthcare Equipment",
    subtitle: "Health Monitoring",
    description:
      "Discover useful healthcare equipment and medical devices for everyday health monitoring and care.",
    icon: Stethoscope,
    href: "/equipment",
    color: "bg-emerald-50",
    iconColor: "text-emerald-600",
    accent: "from-emerald-500 to-emerald-700",
    glow: "bg-emerald-100",
  },
  {
    number: "03",
    title: "Personal Care",
    subtitle: "Everyday Self Care",
    description:
      "Find personal care and hygiene products that support your everyday self-care routine.",
    icon: Sparkles,
    href: "/personal-care",
    color: "bg-purple-50",
    iconColor: "text-purple-600",
    accent: "from-purple-500 to-purple-700",
    glow: "bg-purple-100",
  },
  {
    number: "04",
    title: "Health & Wellness",
    subtitle: "Healthy Lifestyle",
    description:
      "Explore wellness and daily healthcare products to support a balanced and health-conscious lifestyle.",
    icon: HeartPulse,
    href: "/wellness",
    color: "bg-rose-50",
    iconColor: "text-rose-600",
    accent: "from-rose-500 to-rose-700",
    glow: "bg-rose-100",
  },
];

export default function WhatWeOffer() {
  return (
    <section className="relative overflow-hidden bg-[#F5F9FC] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-emerald-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-2xl text-center sm:mb-12 lg:mb-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-700 shadow-sm sm:text-xs">
            <HeartPulse className="h-4 w-4" />
            What We Offer
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#102F35] sm:text-4xl lg:text-5xl">
            Everything You Need for
            <span className="block text-[#1D63B8]">Everyday Healthcare.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#64777D] sm:text-base sm:leading-8">
            From medicines to healthcare equipment, explore different categories
            designed to make your healthcare shopping convenient.
          </p>
        </motion.div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {categories.map((item, index) => {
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
                className="group"
              >
                <Link
                  href={item.href}
                  aria-label={`Explore ${item.title}`}
                  className="relative flex h-full min-h-[330px] flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-100 hover:shadow-xl sm:rounded-3xl sm:p-6"
                >
                  {/* Background Glow */}
                  <div
                    className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-60 ${item.glow}`}
                  />

                  {/* Card Number */}
                  <span className="absolute right-5 top-5 text-3xl font-black tracking-tight text-slate-100 transition-colors duration-300 group-hover:text-slate-200">
                    {item.number}
                  </span>

                  {/* Icon */}
                  <div
                    className={`relative flex h-14 w-14 items-center justify-center rounded-2xl ${item.color} transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 sm:h-16 sm:w-16`}
                  >
                    <Icon
                      className={`h-7 w-7 ${item.iconColor} sm:h-8 sm:w-8`}
                    />
                  </div>

                  {/* Subtitle */}
                  <p className="relative mt-6 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#2C7A67] sm:mt-7 sm:text-[11px]">
                    {item.subtitle}
                  </p>

                  {/* Title */}
                  <h3 className="relative mt-2 text-xl font-extrabold leading-snug text-[#102F35] transition-colors duration-300 group-hover:text-[#1D63B8]">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="relative mt-3 flex-1 text-sm leading-7 text-[#64777D]">
                    {item.description}
                  </p>

                  {/* Bottom Link */}
                  <div className="relative mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                    <span className="text-xs font-extrabold text-[#1D63B8] sm:text-sm">
                      Explore Category
                    </span>

                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 transition-all duration-300 group-hover:bg-[#1D63B8] group-hover:shadow-md">
                      <ArrowUpRight className="h-4 w-4 text-[#1D63B8] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                    </div>
                  </div>

                  {/* Bottom Accent */}
                  <div
                    className={`absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r ${item.accent} transition-all duration-500 group-hover:w-full`}
                  />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Information Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-8 flex flex-col items-center justify-between gap-5 overflow-hidden rounded-2xl border border-[#DCE8F8] bg-gradient-to-r from-[#EFF6FF] via-white to-[#ECFDF5] p-5 sm:mt-10 sm:flex-row sm:p-7 lg:p-8"
        >
          {/* Left Content */}
          <div className="flex w-full items-start gap-3 sm:gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
              <ShieldCheck className="h-6 w-6 text-emerald-600" />
            </div>

            <div>
              <h3 className="text-sm font-extrabold text-[#102F35] sm:text-base">
                Choose Healthcare with Confidence
              </h3>

              <p className="mt-1 max-w-xl text-xs leading-6 text-[#64777D] sm:text-sm">
                Read product information carefully and follow professional
                advice when using medicines.
              </p>
            </div>
          </div>

          {/* Shop Button */}
          <Link
            href="/medicines"
            className="group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#1D63B8] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#174F96] sm:w-auto"
          >
            <ShoppingBag className="h-4 w-4" />
            Shop Now
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Small Trust Note */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            Convenient Online Shopping
          </span>

          <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            Clear Product Information
          </span>
        </div>
      </div>
    </section>
  );
}
