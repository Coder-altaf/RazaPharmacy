import type { LucideIcon } from "lucide-react";
import { Truck, ShieldCheck, Headset } from "lucide-react";

interface TrustFeature {
  id: string;
  title: string;
  desc: string;
  icon: LucideIcon;
}

const features: TrustFeature[] = [
  {
    id: "reliable-delivery",
    title: "Reliable Delivery",
    desc: "Fast, safe delivery to your doorstep",
    icon: Truck,
  },
  {
    id: "quality-products",
    title: "Quality Products",
    desc: "100% verified healthcare products",
    icon: ShieldCheck,
  },
  {
    id: "customer-support",
    title: "Customer Support",
    desc: "Dedicated care team here to help you",
    icon: Headset,
  },
];

export default function TrustSection() {
  return (
    <section
      aria-label="Why choose MediHeal"
      className="mx-auto w-full max-w-7xl px-3 py-6 sm:px-6 sm:py-8 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
        {features.map(({ id, title, desc, icon: Icon }) => (
          <div
            key={id}
            className="group flex min-w-0 items-center gap-3 rounded-xl border border-[#087E68]/15 bg-[#E9F5EF] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#087E68]/30 hover:bg-[#E1F1E9] hover:shadow-sm sm:gap-4 sm:rounded-2xl sm:p-5 lg:p-6"
          >
            {/* Icon */}
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#087E68] shadow-sm transition-transform duration-200 group-hover:scale-105 sm:h-12 sm:w-12">
              <Icon
                size={22}
                strokeWidth={2}
                aria-hidden="true"
                className="sm:h-6 sm:w-6"
              />
            </div>

            {/* Content */}
            <div className="min-w-0">
              <h3 className="text-[13px] font-bold leading-snug text-gray-900 sm:text-sm lg:text-base">
                {title}
              </h3>

              <p className="mt-1 text-[11px] leading-relaxed text-gray-600 sm:text-xs">
                {desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
