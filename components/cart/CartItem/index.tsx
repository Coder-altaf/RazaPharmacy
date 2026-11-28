"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";

export interface CartProduct {
  id: number;
  name: string;
  slug: string;
  image: string;
  price: number;
  quantity: number;
  stock: number;
}

interface CartItemProps {
  item: CartProduct;
  onQuantityChange: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
}

export default function CartItem({
  item,
  onQuantityChange,
  onRemove,
}: CartItemProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-4 sm:flex-row sm:items-center">
      {/* Product Image */}
      <Link
        href={`/products/${item.slug}`}
        className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-50"
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="96px"
          className="object-contain p-2"
        />
      </Link>

      {/* Product Details */}
      <div className="min-w-0 flex-1">
        <Link
          href={`/products/${item.slug}`}
          className="font-bold text-gray-900 transition hover:text-green-700"
        >
          {item.name}
        </Link>

        <p className="mt-1 text-sm text-gray-500">
          ₹{item.price.toFixed(2)} / item
        </p>

        <p className="mt-2 text-base font-bold text-green-700">
          ₹{(item.price * item.quantity).toFixed(2)}
        </p>
      </div>

      {/* Quantity and Remove */}
      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
        <div className="flex items-center rounded-xl border border-gray-200">
          <button
            type="button"
            disabled={item.quantity <= 1}
            onClick={() => onQuantityChange(item.id, item.quantity - 1)}
            aria-label="Decrease quantity"
            className="p-2 text-gray-600 hover:text-green-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Minus size={16} />
          </button>

          <span className="min-w-8 text-center text-sm font-semibold">
            {item.quantity}
          </span>

          <button
            type="button"
            disabled={item.quantity >= item.stock}
            onClick={() => onQuantityChange(item.id, item.quantity + 1)}
            aria-label="Increase quantity"
            className="p-2 text-gray-600 hover:text-green-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus size={16} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onRemove(item.id)}
          className="flex items-center gap-1 text-sm font-medium text-red-500 transition hover:text-red-700"
        >
          <Trash2 size={16} />
          Remove
        </button>
      </div>
    </div>
  );
}
