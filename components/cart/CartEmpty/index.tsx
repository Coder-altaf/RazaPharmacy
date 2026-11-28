import Link from "next/link";
import { ArrowRight, ShoppingCart } from "lucide-react";

export default function CartEmpty() {
  return (
    <div className="rounded-3xl border border-gray-100 bg-white px-5 py-16 text-center shadow-sm">
      <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-50">
        <ShoppingCart size={42} className="text-green-700" />
      </div>

      <h2 className="mt-6 text-2xl font-extrabold text-gray-900">
        Your Cart is Empty
      </h2>

      <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-gray-500">
        You haven't added any products to your cart yet. Explore our healthcare
        products and find what you need.
      </p>

      <Link
        href="/products"
        className="mx-auto mt-7 inline-flex items-center gap-2 rounded-xl bg-green-700 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-green-800"
      >
        Browse Products
        <ArrowRight size={18} />
      </Link>
    </div>
  );
}
