"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ShieldCheck,
  ShoppingBag,
  Headset,
  HeartHandshake,
  CheckCircle2,
  ArrowRight,
  BadgeCheck,
  Sparkles,
  HeartPulse,
} from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Quality-Focused Products",
    description:
      "We focus on offering healthcare products with clear information and a quality-conscious shopping experience.",
    color: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    icon: ShoppingBag,
    title: "Convenient Online Shopping",
    description:
      "Explore medicines and healthcare essentials through a simple and easy-to-use shopping experience.",
    color: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    icon: Headset,
    title: "Customer-Focused Support",
    description:
      "We aim to make your journey easier by helping with product-related questions and shopping queries.",
    color: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    icon: HeartHandshake,
    title: "Responsible Healthcare",
    description:
      "We encourage informed healthcare choices and responsible medicine use with professional guidance.",
    color: "bg-rose-50",
    iconColor: "text-rose-600",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-100/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-emerald-100/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left Image Section */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto w-full max-w-lg lg:max-w-none"
        >
          {/* Main Image */}
          <div className="relative rounded-3xl border border-white bg-white p-2.5 shadow-xl shadow-slate-900/5 sm:rounded-[2rem] sm:p-3">
            <div className="relative aspect-[4/3.7] overflow-hidden rounded-2xl bg-[#E5F2EE] sm:rounded-[1.5rem]">
              <Image
                src="/images/about/pharmacist.jpg"
                alt="Pharmacist in a healthcare pharmacy environment"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#102F35]/50 via-transparent to-transparent" />

              {/* Image Label */}
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3 py-2 text-xs font-semibold text-white backdrop-blur-md">
                  <HeartPulse className="h-4 w-4 text-emerald-300" />
                  Your Health Matters
                </span>
              </div>
            </div>
          </div>

          {/* Floating Care Card */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-5 left-3 right-3 flex items-center gap-3 rounded-2xl border border-white bg-white p-3 shadow-xl sm:-bottom-6 sm:-left-5 sm:right-auto sm:max-w-[260px] sm:p-4"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50">
              <BadgeCheck className="h-7 w-7 text-emerald-600" />
            </div>

            <div>
              <p className="text-sm font-extrabold text-[#102F35] sm:text-base">
                Your Health Matters
              </p>
              <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                Care, convenience and confidence
              </p>
            </div>
          </motion.div>

          {/* Floating Icon */}
          <div className="absolute -right-2 -top-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white bg-white shadow-lg sm:-right-4 sm:-top-5 sm:h-16 sm:w-16">
            <HeartHandshake className="h-6 w-6 text-[#1D63B8] sm:h-8 sm:w-8" />
          </div>

          {/* Decorative Circle */}
          <div className="absolute -bottom-7 right-6 -z-10 h-28 w-28 rounded-full bg-emerald-100/70 blur-xl" />
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="pt-4 lg:pt-0"
        >
          {/* Section Label */}
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-700 sm:text-xs">
            <ShieldCheck className="h-4 w-4" />
            Why Choose MediHeal
          </span>

          {/* Heading */}
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#102F35] sm:text-4xl lg:text-5xl">
            Healthcare Shopping
            <span className="block text-[#1D63B8]">
              You Can Feel Confident About.
            </span>
          </h2>

          {/* Description */}
          <p className="mt-4 text-sm leading-7 text-[#64777D] sm:text-base sm:leading-8">
            We understand that healthcare shopping requires care and attention.
            That's why MediHeal Pharmacy focuses on convenience, helpful
            information and a customer-first experience.
          </p>

          {/* Reasons */}
          <div className="mt-7 grid grid-cols-1 gap-3 sm:gap-4">
            {reasons.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1,
                  }}
                  className="group flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-lg sm:gap-4 sm:p-5"
                >
                  {/* Icon */}
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.color} transition-transform duration-300 group-hover:scale-110 sm:h-12 sm:w-12`}
                  >
                    <Icon
                      className={`h-5 w-5 sm:h-6 sm:w-6 ${item.iconColor}`}
                    />
                  </div>

                  {/* Text */}
                  <div className="flex-1">
                    <h3 className="text-sm font-extrabold text-[#102F35] transition-colors group-hover:text-[#1D63B8] sm:text-base">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 text-xs leading-6 text-[#64777D] sm:text-sm sm:leading-7">
                      {item.description}
                    </p>
                  </div>

                  {/* Check Icon */}
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-500 opacity-70 transition-opacity group-hover:opacity-100" />
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Note */}
          <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#F0FAF6] p-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white">
              <Sparkles className="h-5 w-5 text-emerald-600" />
            </div>

            <p className="pt-1 text-xs leading-6 text-[#52666D] sm:text-sm">
              Our goal is to make your everyday healthcare shopping simpler and
              more convenient.
            </p>
          </div>

          {/* CTA */}
          <Link
            href="/contact"
            className="group mt-7 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#1D63B8] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#174F96] sm:w-auto"
          >
            Talk to Our Team
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
