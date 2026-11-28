// import Link from "next/link";
// import { ArrowRight, HeartPulse, ShieldCheck } from "lucide-react";

// export default function HeroSection() {
//   return (
//     <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
//       <div className="relative flex min-h-[380px] items-center overflow-hidden rounded-3xl bg-gradient-to-br from-[#064E42] via-[#075E50] to-[#159C79] p-7 text-white shadow-lg shadow-[#075E50]/15 sm:p-10 md:min-h-[420px] md:p-14">
//         {/* Subtle decorative background accents */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-[#159C79]/30 blur-3xl"
//         />

//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute -right-14 -bottom-16 flex h-64 w-64 items-center justify-center rounded-full border border-white/10 bg-white/[0.08] backdrop-blur-[2px] sm:h-80 sm:w-80 md:right-8 md:-bottom-10 md:h-96 md:w-96"
//         >
//           <div className="flex h-44 w-44 items-center justify-center rounded-full bg-white/[0.07] sm:h-56 sm:w-56 md:h-72 md:w-72">
//             <HeartPulse
//               className="h-20 w-20 text-white/75 sm:h-28 sm:w-28 md:h-36 md:w-36"
//               strokeWidth={1.25}
//             />
//           </div>
//         </div>

//         {/* Main Content */}
//         <div className="relative z-10 max-w-xl">
//           <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/15 px-4 py-1.5 text-[11px] font-semibold tracking-wider text-white uppercase backdrop-blur-sm">
//             <ShieldCheck className="h-3.5 w-3.5 text-[#D9F52A]" />
//             Your Healthcare Partner
//           </span>

//           <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:leading-[1.12]">
//             Better Health,
//             <span className="block text-[#E9FF66]">Better Life.</span>
//           </h1>

//           <p className="mt-4 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
//             Discover verified healthcare essentials, genuine medicines, and
//             reliable medical equipment for your everyday wellness.
//           </p>

//           <div className="mt-7 flex flex-wrap items-center gap-3">
//             <Link
//               href="/medicines"
//               className="group inline-flex items-center gap-2 rounded-full bg-[#D9F52A] px-7 py-3.5 text-sm font-bold text-[#064E42] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#e3ff38] active:translate-y-0 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
//             >
//               <span>Shop Now</span>
//               <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
//             </Link>

//             <Link
//               href="/upload-prescription"
//               className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
//             >
//               Upload Prescription
//             </Link>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
import Link from "next/link";
import {
  ArrowRight,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  BadgeCheck,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
      <style>{`
        @keyframes heroFloatSlow {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-7px);
          }
        }

        @keyframes heroFadeUp {
          0% {
            opacity: 0;
            transform: translateY(16px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-hero-float {
          animation: heroFloatSlow 4s ease-in-out infinite;
        }

        .animate-hero-fade {
          animation: heroFadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#064E42] via-[#075E50] to-[#0A9A73] p-6 text-white shadow-[0_20px_50px_-18px_rgba(6,78,66,0.45)] sm:p-10 md:min-h-[430px] lg:p-12">
        {/* Ambient Glow Accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#D9F52A]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -bottom-24 h-80 w-80 rounded-full bg-[#159C79]/35 blur-3xl"
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy & CTAs */}
          <div className="animate-hero-fade lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-1.5 text-[11px] font-bold tracking-wider text-white uppercase backdrop-blur-sm">
              <ShieldCheck className="h-3.5 w-3.5 text-[#D9F52A]" />
              <span>Pharmacist &amp; Doctor Trusted Care</span>
            </span>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl xl:text-[54px] md:leading-[1.08]">
              Better Health,
              <span className="block text-[#E9FF66]">Better Life.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              Discover verified healthcare essentials, genuine medicines, and
              reliable medical equipment for your everyday wellness — backed by
              clinical care standards.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/medicines"
                className="group inline-flex items-center gap-2 rounded-full bg-[#D9F52A] px-7 py-3.5 text-sm font-extrabold text-[#064E42] shadow-md shadow-black/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E9FF66] active:translate-y-0 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/prescription-upload"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                <span>Upload Prescription</span>
              </Link>
            </div>

            {/* Trust Micro-Stats */}
            <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-white/15 pt-5 text-xs text-white/85">
              <div className="flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 text-[#D9F52A]" />
                <span className="font-semibold">100% Genuine Stock</span>
              </div>
              <div className="flex items-center gap-2">
                <Stethoscope className="h-4 w-4 text-[#D9F52A]" />
                <span className="font-semibold">Rx Verified Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <HeartPulse className="h-4 w-4 text-[#D9F52A]" />
                <span className="font-semibold">24/7 Care Support</span>
              </div>
            </div>
          </div>

          {/* Right Doctor Spotlight Card */}
          <div className="lg:col-span-5">
            <div className="animate-hero-float group relative mx-auto max-w-sm overflow-hidden rounded-[26px] border border-white/20 bg-white/12 p-3 shadow-2xl backdrop-blur-md">
              <div className="relative h-64 w-full overflow-hidden rounded-[20px] bg-[#EAF7F3] sm:h-72">
                <img
                  src="https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSYCKYNJWeZKrNkvaII9WlYmO17ynsqerouAVxEwYKLASQgiWAwye6YATb9LA22ddYRWnHIqIB7UM9FEQw"
                  alt="Smiling doctor in white lab coat with stethoscope"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />

                {/* Top Badge */}
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#064E42]/90 px-3 py-1 text-[11px] font-bold text-white shadow-sm backdrop-blur-xs">
                  <span className="h-2 w-2 rounded-full bg-[#D9F52A]" />
                  <span>Care Advisory</span>
                </div>

                {/* Bottom Caption Overlay */}
                <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/70 bg-white/95 px-3.5 py-2.5 text-[#071C1F] shadow-md backdrop-blur-xs">
                  <p className="text-xs font-extrabold text-[#064E42]">
                    Clinical-Grade Pharmacy Standards
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-[#5C727D]">
                    Batch-verified medicines &amp; diagnostic essentials
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
