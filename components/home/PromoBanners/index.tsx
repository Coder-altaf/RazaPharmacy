// import Link from "next/link";
// import {
//   ArrowRight,
//   ShieldCheck,
//   HeartPulse,
//   Leaf,
//   Sparkles,
// } from "lucide-react";

// export default function PromoBanners() {
//   return (
//     <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
//         {/* Banner 1 - Medical Care */}
//         <div className="group relative overflow-hidden rounded-[28px] border border-emerald-100 bg-gradient-to-br from-[#f0faf5] via-[#e3f5eb] to-[#d5efe2] p-6 sm:p-8 lg:p-9 min-h-[270px] shadow-sm hover:shadow-xl hover:shadow-emerald-900/5 transition-all duration-500">
//           {/* Decorative circles */}
//           <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-200/40 blur-3xl" />
//           <div className="absolute right-16 bottom-[-100px] h-52 w-52 rounded-full bg-white/40 blur-2xl" />

//           <div className="relative z-10 flex items-center justify-between gap-3 h-full">
//             {/* Content */}
//             <div className="max-w-[65%] sm:max-w-[60%]">
//               <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-emerald-800 border border-emerald-100">
//                 <ShieldCheck size={14} />
//                 Trusted Healthcare
//               </span>

//               <h2 className="mt-4 text-2xl sm:text-3xl lg:text-[34px] font-extrabold leading-[1.15] tracking-tight text-[#123F35]">
//                 Your Health,
//                 <br />
//                 Our Priority.
//               </h2>

//               <p className="mt-3 text-xs sm:text-sm leading-relaxed text-emerald-900/70 max-w-sm">
//                 Quality medical essentials and healthcare products for your
//                 everyday needs.
//               </p>

//               <Link
//                 href="/equipment"
//                 className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#147D61] px-4 sm:px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-emerald-900/10 transition-all duration-300 hover:bg-[#0D684F] hover:-translate-y-0.5"
//               >
//                 Shop Medical Supplies
//                 <ArrowRight size={16} />
//               </Link>
//             </div>

//             {/* Medical Illustration */}
//             <div className="relative flex-shrink-0 flex items-center justify-center w-[110px] h-[130px] sm:w-[160px] sm:h-[170px]">
//               <div className="absolute inset-0 rounded-full bg-white/50 blur-sm" />

//               <div className="relative flex h-[100px] w-[100px] sm:h-[145px] sm:w-[145px] items-center justify-center rounded-[30px] bg-white/80 shadow-xl shadow-emerald-900/5 backdrop-blur-sm transition-transform duration-500 group-hover:rotate-3 group-hover:scale-105">
//                 <HeartPulse
//                   size={64}
//                   strokeWidth={1.5}
//                   className="text-[#148064] sm:w-[85px] sm:h-[85px]"
//                 />

//                 <div className="absolute -right-3 -top-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#148064] text-white shadow-md">
//                   <ShieldCheck size={20} />
//                 </div>

//                 <div className="absolute -bottom-3 -left-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md text-[#148064]">
//                   <HeartPulse size={19} />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Banner 2 - Wellness */}
//         <div className="group relative overflow-hidden rounded-[28px] border border-orange-100 bg-gradient-to-br from-[#fff8ef] via-[#fff0df] to-[#ffe5cc] p-6 sm:p-8 lg:p-9 min-h-[270px] shadow-sm hover:shadow-xl hover:shadow-orange-900/5 transition-all duration-500">
//           {/* Decorative circles */}
//           <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-orange-200/40 blur-3xl" />
//           <div className="absolute right-16 bottom-[-100px] h-52 w-52 rounded-full bg-white/50 blur-2xl" />

//           <div className="relative z-10 flex items-center justify-between gap-3 h-full">
//             {/* Content */}
//             <div className="max-w-[65%] sm:max-w-[60%]">
//               <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-orange-800 border border-orange-100">
//                 <Sparkles size={14} />
//                 Wellness & Care
//               </span>

//               <h2 className="mt-4 text-2xl sm:text-3xl lg:text-[34px] font-extrabold leading-[1.15] tracking-tight text-[#743D21]">
//                 Feel Better,
//                 <br />
//                 Live Better.
//               </h2>

//               <p className="mt-3 text-xs sm:text-sm leading-relaxed text-orange-900/70 max-w-sm">
//                 Discover wellness essentials to support a healthier and happier
//                 lifestyle.
//               </p>

//               <Link
//                 href="/offers"
//                 className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#B96A32] px-4 sm:px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-orange-900/10 transition-all duration-300 hover:bg-[#995325] hover:-translate-y-0.5"
//               >
//                 Explore Wellness
//                 <ArrowRight size={16} />
//               </Link>
//             </div>

//             {/* Wellness Illustration */}
//             <div className="relative flex-shrink-0 flex items-center justify-center w-[110px] h-[130px] sm:w-[160px] sm:h-[170px]">
//               <div className="absolute inset-0 rounded-full bg-white/50 blur-sm" />

//               <div className="relative flex h-[100px] w-[100px] sm:h-[145px] sm:w-[145px] items-center justify-center rounded-[30px] bg-white/80 shadow-xl shadow-orange-900/5 backdrop-blur-sm transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105">
//                 <Leaf
//                   size={64}
//                   strokeWidth={1.5}
//                   className="text-[#C27836] sm:w-[85px] sm:h-[85px]"
//                 />

//                 <div className="absolute -right-3 -top-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#E8A65B] text-white shadow-md">
//                   <Sparkles size={19} />
//                 </div>

//                 <div className="absolute -bottom-3 -left-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md text-[#C27836]">
//                   <Leaf size={19} />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Leaf,
  Sparkles,
  Stethoscope,
} from "lucide-react";

export default function PromoBanners() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2">
        {/* Banner 1 - Medical Care & Doctor Spotlight */}
        <div className="group relative min-h-[280px] overflow-hidden rounded-[28px] border border-emerald-200/70 bg-gradient-to-br from-[#F0FAF5] via-[#E3F5EB] to-[#D2EFE1] p-6 shadow-[0_8px_28px_-12px_rgba(6,78,66,0.12)] transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-900/10 sm:p-8 lg:p-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#0A9A73]/15 blur-3xl transition-transform duration-500 group-hover:scale-125"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-12 h-52 w-52 rounded-full bg-white/50 blur-2xl"
          />

          <div className="relative z-10 flex h-full items-center justify-between gap-4">
            <div className="max-w-[60%] sm:max-w-[58%]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-white/90 px-3 py-1.5 text-[10px] font-bold tracking-wider text-[#064E42] uppercase shadow-2xs sm:text-xs">
                <ShieldCheck size={14} className="text-[#0A9A73]" />
                <span>Trusted Healthcare</span>
              </span>

              <h2 className="mt-4 text-2xl font-extrabold leading-[1.15] tracking-tight text-[#064E42] sm:text-3xl lg:text-[32px]">
                Your Health,
                <br />
                Our Priority.
              </h2>

              <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#064E42]/75 sm:text-sm">
                Quality medical essentials and clinical care products for your
                everyday needs.
              </p>

              <Link
                href="/equipment"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#064E42] px-5 py-3 text-xs font-bold text-white shadow-md shadow-emerald-950/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0A9A73]"
              >
                <span>Shop Medical Supplies</span>
                <ArrowRight
                  size={15}
                  className="text-[#D9F52A] transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* Doctor Portrait Frame */}
            <div className="relative flex h-[155px] w-[125px] shrink-0 items-center justify-center sm:h-[185px] sm:w-[165px]">
              <div className="relative h-full w-full overflow-hidden rounded-[24px] border-2 border-white bg-white shadow-xl shadow-emerald-950/10 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-1">
                <img
                  src="https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSYCKYNJWeZKrNkvaII9WlYmO17ynsqerouAVxEwYKLASQgiWAwye6YATb9LA22ddYRWnHIqIB7UM9FEQw"
                  alt="Healthcare specialist in white coat"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="absolute -top-2.5 -right-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#0A9A73] text-white shadow-md">
                <Stethoscope size={17} />
              </div>
            </div>
          </div>
        </div>

        {/* Banner 2 - Wellness */}
        <div className="group relative min-h-[280px] overflow-hidden rounded-[28px] border border-orange-200/70 bg-gradient-to-br from-[#FFF8EF] via-[#FFF0DF] to-[#FFE4C7] p-6 shadow-[0_8px_28px_-12px_rgba(116,61,33,0.12)] transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-900/10 sm:p-8 lg:p-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-orange-300/25 blur-3xl transition-transform duration-500 group-hover:scale-125"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-12 h-52 w-52 rounded-full bg-white/50 blur-2xl"
          />

          <div className="relative z-10 flex h-full items-center justify-between gap-4">
            <div className="max-w-[62%] sm:max-w-[60%]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200/80 bg-white/90 px-3 py-1.5 text-[10px] font-bold tracking-wider text-orange-900 uppercase shadow-2xs sm:text-xs">
                <Sparkles size={14} className="text-[#C27836]" />
                <span>Wellness &amp; Care</span>
              </span>

              <h2 className="mt-4 text-2xl font-extrabold leading-[1.15] tracking-tight text-[#743D21] sm:text-3xl lg:text-[32px]">
                Feel Better,
                <br />
                Live Better.
              </h2>

              <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#743D21]/75 sm:text-sm">
                Discover wellness essentials to support a healthier and happier
                lifestyle.
              </p>

              <Link
                href="/offers"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#B96A32] px-5 py-3 text-xs font-bold text-white shadow-md shadow-orange-950/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#995325]"
              >
                <span>Explore Wellness</span>
                <ArrowRight
                  size={15}
                  className="text-[#FFE4C7] transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* Wellness Visual Badge */}
            <div className="relative flex h-[120px] w-[115px] shrink-0 items-center justify-center sm:h-[165px] sm:w-[155px]">
              <div className="relative flex h-28 w-28 items-center justify-center rounded-[28px] border border-white bg-white/85 shadow-xl shadow-orange-950/10 backdrop-blur-xs transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105 sm:h-36 sm:w-36">
                <Leaf
                  size={64}
                  strokeWidth={1.6}
                  className="text-[#C27836] sm:h-20 sm:w-20"
                />

                <div className="absolute -top-2.5 -right-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#E8A65B] text-white shadow-md">
                  <Sparkles size={17} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}