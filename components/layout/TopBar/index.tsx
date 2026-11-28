import { Truck, PhoneCall, ShieldCheck } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-[#075E50] text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs sm:text-sm">
        <div className="flex items-center gap-2">
          <Truck size={15} />
          <span>Free delivery on orders above ₹499</span>
        </div>

        <div className="hidden items-center gap-5 md:flex">
          <span className="flex items-center gap-1.5">
            <ShieldCheck size={15} />
            Trusted Healthcare Products
          </span>

          <span className="flex items-center gap-1.5">
            <PhoneCall size={15} />
            Customer Support
          </span>
        </div>
      </div>
    </div>
  );
}
