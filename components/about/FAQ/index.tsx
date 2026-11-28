"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Plus,
  Minus,
  MessageCircleQuestion,
  ArrowRight,
  Headphones,
  ShieldCheck,
  Clock3,
  HeartPulse,
} from "lucide-react";
import Link from "next/link";

const faqs = [
  {
    question: "What is MediHeal Pharmacy?",
    answer:
      "MediHeal Pharmacy is an online healthcare shopping platform where customers can explore medicines, healthcare equipment, personal care and wellness products.",
  },
  {
    question: "What products can I find on MediHeal?",
    answer:
      "You can explore different categories, including medicines, healthcare equipment, personal care essentials and health and wellness products.",
  },
  {
    question: "How can I find a particular medicine or product?",
    answer:
      "You can use the search bar to find products by name or browse the available product categories to discover what you need.",
  },
  {
    question: "Do I need a prescription to order medicines?",
    answer:
      "Some medicines require a valid prescription. Please check the product requirements and provide a valid prescription wherever it is required before placing an order.",
  },
  {
    question: "How can I contact MediHeal support?",
    answer:
      "You can reach out to our team through the Contact Us page for assistance with product-related questions or shopping queries.",
  },
  {
    question: "Can I check my order details?",
    answer:
      "If order tracking is available in your account, you can log in and check the status and details of your orders.",
  },
];

const supportFeatures = [
  {
    icon: ShieldCheck,
    title: "Trusted Healthcare",
    description: "Your healthcare shopping experience matters.",
  },
  {
    icon: Clock3,
    title: "Easy Shopping",
    description: "Find your healthcare essentials conveniently.",
  },
  {
    icon: HeartPulse,
    title: "Care That Matters",
    description: "Your health and convenience come first.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="relative overflow-hidden bg-[#F5F9FC] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-emerald-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-10 max-w-2xl text-center sm:mb-12"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-blue-700 shadow-sm sm:text-xs">
            <MessageCircleQuestion className="h-4 w-4" />
            Frequently Asked Questions
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#102F35] sm:text-4xl lg:text-5xl">
            Got Questions?
            <span className="block text-[#1D63B8]">We Have Answers.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#64777D] sm:text-base">
            Everything you need to know about MediHeal Pharmacy, our products
            and your healthcare shopping experience.
          </p>
        </motion.div>

        {/* Main FAQ Layout */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:gap-9">
          {/* Left Support Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#102F35] via-[#174D68] to-[#1D63B8] p-6 text-white shadow-xl shadow-blue-900/10 sm:p-8"
          >
            {/* Decorative Circles */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-emerald-400/10 blur-2xl" />

            <div className="relative">
              {/* Icon */}
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 shadow-inner">
                <Headphones className="h-7 w-7 text-emerald-300" />
              </div>

              <span className="mt-6 inline-block rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-emerald-200">
                We Are Here To Help
              </span>

              <h3 className="mt-4 text-2xl font-extrabold leading-tight sm:text-3xl">
                Still Have
                <span className="block text-emerald-300">Questions?</span>
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-7 text-blue-100">
                Need help with products or shopping? Get in touch with our team.
                We will be happy to assist you.
              </p>

              {/* Contact Button */}
              <Link
                href="/contact"
                className="group mt-6 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#174D55] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-50 sm:w-auto"
              >
                Contact Our Team
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              {/* Support Features */}
              <div className="mt-8 space-y-4 border-t border-white/15 pt-6">
                {supportFeatures.map((feature, index) => {
                  const Icon = feature.icon;

                  return (
                    <div key={feature.title} className="flex gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
                        <Icon className="h-5 w-5" />
                      </div>

                      <div>
                        <h4 className="text-sm font-bold text-white">
                          {feature.title}
                        </h4>
                        <p className="mt-1 text-xs leading-5 text-blue-100">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Brand */}
              <div className="mt-7 rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-300">
                  MediHeal Pharmacy
                </p>
                <p className="mt-1 text-lg font-extrabold">
                  Your Health Matters.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right FAQ Accordion */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-3 sm:space-y-4"
          >
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <div
                  key={faq.question}
                  className={`group overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                    isOpen
                      ? "border-blue-200 shadow-lg shadow-blue-100/50"
                      : "border-slate-200 shadow-sm hover:border-blue-200 hover:shadow-md"
                  }`}
                >
                  {/* Question Button */}
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:gap-4 sm:px-5 sm:py-5"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold transition-all duration-300 ${
                          isOpen
                            ? "bg-blue-600 text-white"
                            : "bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span
                        className={`text-sm font-bold leading-6 transition-colors sm:text-base ${
                          isOpen ? "text-[#1D63B8]" : "text-[#102F35]"
                        }`}
                      >
                        {faq.question}
                      </span>
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                        isOpen
                          ? "rotate-180 bg-blue-600 text-white"
                          : "bg-slate-100 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-600"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {/* Answer Animation */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.3,
                          ease: "easeInOut",
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-5 sm:px-5 sm:pb-6">
                          <div className="ml-12 border-l-2 border-blue-200 pl-4 sm:ml-12">
                            <p className="text-sm leading-7 text-[#64777D]">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            {/* Bottom Help Note */}
            <div className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                <MessageCircleQuestion className="h-5 w-5" />
              </div>

              <p className="text-xs leading-6 text-slate-600 sm:text-sm">
                Didn&apos;t find your answer?
                <Link
                  href="/contact"
                  className="ml-1 font-bold text-blue-700 underline-offset-4 hover:underline"
                >
                  Talk to us.
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
