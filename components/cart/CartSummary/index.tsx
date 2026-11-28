import Link from "next/link";
import { ArrowRight, ShieldCheck, Truck } from "lucide-react";

interface CartSummaryProps {
  subtotal: number;
  deliveryCharge?: number;
}

export default function CartSummary({
  subtotal,
  deliveryCharge = 0,
}: CartSummaryProps) {
  const freeDeliveryLimit = 499;
  const delivery = subtotal >= freeDeliveryLimit ? 0 : deliveryCharge;
  const total = subtotal + delivery;

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-extrabold text-gray-900">Order Summary</h2>

      <div className="mt-5 space-y-4 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span className="font-semibold text-gray-900">
            ₹{subtotal.toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between text-gray-600">
          <span className="flex items-center gap-2">
            <Truck size={16} />
            Delivery Charge
          </span>

          <span className="font-semibold text-gray-900">
            {delivery === 0 ? "FREE" : `₹${delivery.toFixed(2)}`}
          </span>
        </div>

        <div className="border-t border-dashed border-gray-200 pt-4">
          <div className="flex justify-between">
            <span className="font-bold text-gray-900">Total Amount</span>
            <span className="text-xl font-extrabold text-green-700">
              ₹{total.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {subtotal < freeDeliveryLimit && subtotal > 0 && (
        <p className="mt-4 rounded-xl bg-blue-50 p-3 text-xs leading-5 text-blue-700">
          Add ₹{(freeDeliveryLimit - subtotal).toFixed(2)} more to get free
          delivery.
        </p>
      )}

      <Link
        href="/checkout"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-green-800"
      >
        Proceed to Checkout
        <ArrowRight size={18} />
      </Link>

      <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
        <ShieldCheck size={16} className="text-green-600" />
        Secure Checkout
      </div>
    </div>
  );
}
