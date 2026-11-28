"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  HeartHandshake,
  ShieldCheck,
  Users,
  Target,
  CheckCircle2,
  Sparkles,
  HeartPulse,
} from "lucide-react";

const storyPoints = [
  "Making healthcare shopping simple and convenient.",
  "Offering medicines and healthcare essentials in one place.",
  "Helping customers make informed shopping decisions.",
];

export default function OurStory() {
  return (
    <section className="relative overflow-hidden bg-[#F5F9FC] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-emerald-100/50 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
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
                src="/images/about/pharmacy-store.jpg"
                alt="MediHeal Pharmacy store and healthcare products"
                fill
                priority={false}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#102F35]/50 via-transparent to-transparent" />

              {/* Image Bottom Label */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md">
                  <HeartPulse className="h-4 w-4 text-emerald-300" />
                  Your Health Matters
                </div>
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
            className="absolute -bottom-5 left-3 flex max-w-[220px] items-center gap-3 rounded-2xl border border-white bg-white p-3 shadow-xl sm:-bottom-6 sm:-left-5 sm:max-w-[240px] sm:p-4"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50">
              <HeartHandshake className="h-6 w-6 text-emerald-600" />
            </div>

            <div>
              <p className="text-xs font-extrabold text-[#102F35] sm:text-sm">
                Care & Convenience
              </p>
              <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                Your health matters
              </p>
            </div>
          </motion.div>

          {/* Floating Shield Icon */}
          <div className="absolute -right-2 -top-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white bg-white shadow-lg sm:-right-4 sm:-top-5 sm:h-16 sm:w-16">
            <ShieldCheck className="h-6 w-6 text-[#1D63B8] sm:h-8 sm:w-8" />
          </div>

          {/* Small Decorative Circle */}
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
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-700 shadow-sm sm:text-xs">
            <HeartHandshake className="h-4 w-4" />
            Who We Are
          </span>

          {/* Heading */}
          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#102F35] sm:text-4xl lg:text-5xl">
            A Better Way to
            <span className="block text-[#1D63B8]">Care for Your Health.</span>
          </h2>

          {/* Description */}
          <p className="mt-4 text-sm leading-7 text-[#64777D] sm:text-base sm:leading-8">
            MediHeal Pharmacy is built around a simple idea: healthcare
            essentials should be easier to discover and access. We aim to bring
            medicines, healthcare equipment and everyday wellness products
            together in one convenient online destination.
          </p>

          <p className="mt-3 text-sm leading-7 text-[#64777D] sm:text-base sm:leading-8">
            Our focus is on creating a smooth shopping experience, providing
            helpful product information and encouraging responsible healthcare
            choices.
          </p>

          {/* Story Points */}
          <div className="mt-6 space-y-3">
            {storyPoints.map((point, index) => (
              <motion.div
                key={point}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                }}
                className="flex items-start gap-3"
              >
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                </div>

                <p className="pt-1 text-sm leading-6 text-[#40575F] sm:text-base">
                  {point}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Feature Cards */}
          <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4">
            {/* Customer First */}
            <div className="group rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 transition-transform duration-300 group-hover:scale-110">
                <Users className="h-5 w-5 text-[#1D63B8]" />
              </div>

              <h3 className="mt-3 text-sm font-extrabold text-[#102F35] sm:text-base">
                Customer First
              </h3>

              <p className="mt-2 text-xs leading-6 text-slate-500 sm:text-sm">
                A shopping experience designed around customer needs.
              </p>
            </div>

            {/* Our Purpose */}
            <div className="group rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 transition-transform duration-300 group-hover:scale-110">
                <Target className="h-5 w-5 text-emerald-600" />
              </div>

              <h3 className="mt-3 text-sm font-extrabold text-[#102F35] sm:text-base">
                Our Purpose
              </h3>

              <p className="mt-2 text-xs leading-6 text-slate-500 sm:text-sm">
                Making healthcare essentials easier to access.
              </p>
            </div>
          </div>

          {/* Contact Link */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-xl bg-[#1D63B8] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#174F96]"
            >
              Get in Touch
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>

            <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Sparkles className="h-4 w-4 text-amber-500" />
              Care, Clarity & Convenience
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
