"use client";

import { motion } from "motion/react";
import {
  ShieldCheck,
  HeartHandshake,
  ClipboardCheck,
  MessageCircle,
  CheckCircle2,
  HeartPulse,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const commitments = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "Quality & Care",
    description:
      "We focus on offering healthcare products with clear details and a quality-conscious shopping experience.",
    color: "bg-blue-50",
    iconColor: "text-blue-600",
    hoverColor: "group-hover:bg-blue-600",
  },
  {
    number: "02",
    icon: HeartHandshake,
    title: "Customer First",
    description:
      "We aim to understand customer needs and make every shopping interaction simple and convenient.",
    color: "bg-emerald-50",
    iconColor: "text-emerald-600",
    hoverColor: "group-hover:bg-emerald-600",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Transparency",
    description:
      "We believe in clear product information and helping customers make informed shopping decisions.",
    color: "bg-purple-50",
    iconColor: "text-purple-600",
    hoverColor: "group-hover:bg-purple-600",
  },
  {
    number: "04",
    icon: MessageCircle,
    title: "Helpful Support",
    description:
      "We strive to provide helpful assistance for product-related questions and shopping queries.",
    color: "bg-rose-50",
    iconColor: "text-rose-600",
    hoverColor: "group-hover:bg-rose-600",
  },
];

export default function OurCommitment() {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-emerald-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl" />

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
            <HeartPulse className="h-4 w-4" />
            Our Commitment
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#102F35] sm:text-4xl lg:text-5xl">
            Care That Goes
            <span className="block text-[#1D63B8]">Beyond Shopping.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#64777D] sm:text-base">
            Our commitment is to create a convenient and thoughtful healthcare
            shopping experience built around care, clarity and customer needs.
          </p>
        </motion.div>

        {/* Commitment Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-5">
          {commitments.map((item, index) => {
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
                className="group relative"
              >
                <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-100/50 sm:p-6">
                  {/* Decorative Background */}
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-slate-50 transition-transform duration-500 group-hover:scale-150" />

                  {/* Number */}
                  <div className="relative flex items-center justify-between">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.color} transition-all duration-300 group-hover:scale-110`}
                    >
                      <Icon className={`h-7 w-7 ${item.iconColor}`} />
                    </div>

                    <span className="text-4xl font-black tracking-tight text-slate-100 transition-colors duration-300 group-hover:text-blue-100">
                      {item.number}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="relative mt-6 flex-1">
                    <h3 className="text-lg font-extrabold text-[#102F35] sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#64777D]">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Accent */}
                  <div className="relative mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      MediHeal Values
                    </span>

                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.color} ${item.iconColor} transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1`}
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Bottom Gradient Line */}
                  <div
                    className={`absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#1D63B8] to-[#2C7A67] transition-all duration-500 group-hover:w-full`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Commitment Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative mt-8 overflow-hidden rounded-3xl bg-gradient-to-br from-[#102F35] via-[#174D55] to-[#1D63B8] p-6 shadow-xl shadow-blue-900/10 sm:mt-10 sm:p-8 lg:p-10"
        >
          {/* Decorative Circles */}
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-5 -top-10 h-40 w-40 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-emerald-400/10 blur-2xl" />

          <div className="relative flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            {/* Banner Content */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-emerald-200">
                <CheckCircle2 className="h-4 w-4" />

                <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
                  Our Promise
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl">
                Your Healthcare Needs Deserve Care and Attention.
              </h3>

              <p className="mt-3 text-sm leading-7 text-blue-100 sm:text-base">
                We will continue working towards a simple, transparent and
                customer-focused healthcare shopping experience.
              </p>

              <div className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-emerald-200">
                <Sparkles className="h-4 w-4" />
                Care, Clarity & Convenience
              </div>
            </div>

            {/* Banner Icon */}
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-white/10 shadow-inner backdrop-blur-sm sm:h-24 sm:w-24">
              <HeartHandshake className="h-10 w-10 text-emerald-200 sm:h-12 sm:w-12" />

              <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border-4 border-[#174D55] bg-emerald-400 text-white">
                <CheckCircle2 className="h-4 w-4" />
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
