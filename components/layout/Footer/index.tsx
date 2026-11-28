import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#075E50] px-6 py-12 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
        <div>
          <h2 className="text-2xl font-bold">MediHeal</h2>
          <p className="mt-3 text-sm text-white/70">
            Your healthcare shopping destination.
          </p>
        </div>

        <div>
          <h3 className="font-bold">Quick Links</h3>
          <div className="mt-4 space-y-3 text-sm text-white/70">
            <p>
              <Link href="/medicines">Medicines</Link>
            </p>
            <p>
              <Link href="/equipment">Medical Equipment</Link>
            </p>
            <p>
              <Link href="/categories">Categories</Link>
            </p>
          </div>
        </div>

        <div>
          <h3 className="font-bold">Customer Support</h3>
          <div className="mt-4 space-y-3 text-sm text-white/70">
            <p>
              <Link href="/about">About Us</Link>
            </p>
            <p>
              <Link href="/contact">Contact Us</Link>
            </p>
            <p>
              <Link href="/faq">FAQs</Link>
            </p>
          </div>
        </div>

        <div>
          <h3 className="font-bold">Legal</h3>
          <div className="mt-4 space-y-3 text-sm text-white/70">
            <p>
              <Link href="/privacy-policy">Privacy Policy</Link>
            </p>
            <p>
              <Link href="/terms-conditions">Terms & Conditions</Link>
            </p>
            <p>
              <Link href="/return-refund">Return & Refund</Link>
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-white/20 pt-6 text-center text-xs text-white/60">
        © 2026 MediHeal. All rights reserved.
      </div>
    </footer>
  );
}
