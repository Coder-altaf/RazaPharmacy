"use client";

import { motion } from "motion/react";
import {
  Target,
  Eye,
  HeartHandshake,
  ShieldCheck,
  ArrowUpRight,
  Sparkles,
  HeartPulse,
} from "lucide-react";

const values = [
  {
    number: "01",
    label: "OUR MISSION",
    title: "Making Healthcare Accessible",
    description:
      "Our mission is to make healthcare shopping simple and convenient by bringing medicines and healthcare essentials together in one place.",
    icon: Target,
    gradient: "from-[#1D63B8] to-[#3988D9]",
    lightBg: "bg-blue-50",
    iconColor: "text-[#1D63B8]",
    points: [
      "Simple online shopping experience",
      "Helpful product information",
      "Customer-focused service",
    ],
  },
  {
    number: "02",
    label: "OUR VISION",
    title: "A Healthier Tomorrow",
    description:
      "Our vision is to build a trusted online destination where people can conveniently explore healthcare products and make informed choices.",
    icon: Eye,
    gradient: "from-[#2C7A67] to-[#48A58C]",
    lightBg: "bg-emerald-50",
    iconColor: "text-[#2C7A67]",
    points: [
      "Better access to healthcare essentials",
      "Responsible healthcare awareness",
      "Continuous improvement and innovation",
    ],
  },
];

export default function MissionVision() {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl" />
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
            <HeartHandshake className="h-4 w-4" />
            What Drives Us
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#102F35] sm:text-4xl lg:text-5xl">
            Our Mission &<span className="text-[#1D63B8]"> Vision.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#64777D] sm:text-base">
            Every step we take is guided by our commitment to making healthcare
            shopping easier, more convenient and customer-focused.
          </p>
        </motion.div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-7">
          {values.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                className="group relative"
              >
                <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-100/50 sm:p-7 lg:p-8">
                  {/* Decorative Background */}
                  <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-slate-50 transition-transform duration-700 group-hover:scale-150" />

                  <div className="relative z-10 flex flex-1 flex-col">
                    {/* Card Top */}
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient} shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                      >
                        <Icon className="h-7 w-7 text-white" />
                      </div>

                      <span className="text-4xl font-black tracking-tight text-slate-100 transition-colors duration-300 group-hover:text-blue-100 sm:text-5xl">
                        {item.number}
                      </span>
                    </div>

                    {/* Label */}
                    <div className="mt-7">
                      <span
                        className={`inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] ${item.iconColor}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full bg-current`}
                        />
                        {item.label}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="mt-3 text-2xl font-extrabold leading-tight text-[#102F35] sm:text-3xl">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-3 text-sm leading-7 text-[#64777D] sm:text-base">
                      {item.description}
                    </p>

                    {/* Points */}
                    <div className="mt-6 space-y-3">
                      {item.points.map((point) => (
                        <div key={point} className="flex items-start gap-3">
                          <div
                            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${item.lightBg}`}
                          >
                            <ShieldCheck
                              className={`h-4 w-4 ${item.iconColor}`}
                            />
                          </div>

                          <span className="pt-1.5 text-sm font-medium leading-6 text-[#40575F]">
                            {point}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Bottom Accent */}
                    <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-5 mt-7">
                      <div
                        className={`h-1.5 w-12 rounded-full bg-gradient-to-r ${item.gradient} transition-all duration-300 group-hover:w-20`}
                      />

                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.lightBg} ${item.iconColor} transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1`}
                      >
                        <ArrowUpRight className="h-5 w-5" />
                      </div>
                    </div>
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
          className="relative mt-8 overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-r from-[#EDF5FF] via-white to-[#EAF8F1] p-6 text-center sm:mt-10 sm:p-8"
        >
          {/* Decorative Background */}
          <div className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-blue-100/50 blur-2xl" />

          <div className="relative">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-emerald-600 shadow-sm">
              <HeartPulse className="h-6 w-6" />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <h3 className="text-lg font-extrabold text-[#102F35] sm:text-xl">
                Better Access. Better Convenience.
              </h3>
              <Sparkles className="h-4 w-4 text-amber-500" />
            </div>

            <p className="mt-2 text-sm leading-7 text-[#64777D]">
              A healthier tomorrow starts with making healthcare essentials
              easier to explore and access.
            </p>

            <p className="mt-3 text-xs font-bold text-[#2C7A67]">
              This is the purpose that guides everything we do at MediHeal
              Pharmacy.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
