"use client";

import { useState } from "react";
import {
  ShoppingCart,
  ShieldCheck,
  Truck,
  Minus,
  Plus,
  Check,
  Heart,
} from "lucide-react";
import toast from "react-hot-toast";

import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

interface ProductDetailsProps {
  product: Product;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const { addToCart, cartItems } = useCart();

  const { addToWishlist, isInWishlist } = useWishlist();

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const alreadyInWishlist = isInWishlist(product.id);

  const isAlreadyInCart = cartItems.some((item) => item.id === product.id);

  // Wishlist Handler
  const handleWishlist = () => {
    if (isInWishlist(product.id)) {
      toast.error("Already in wishlist!");
      return;
    }

    addToWishlist(product);
    toast.success("Product added to wishlist!");
  };

  // Increase Quantity
  const increaseQuantity = () => {
    if (quantity >= product.stock) {
      toast.error("Maximum available stock reached!");
      return;
    }

    setQuantity((prev) => prev + 1);
  };

  // Decrease Quantity
  const decreaseQuantity = () => {
    if (quantity <= 1) return;

    setQuantity((prev) => prev - 1);
  };

  // Add to Cart
  const handleAddToCart = () => {
    if (product.stock <= 0) {
      toast.error("Product is out of stock!");
      return;
    }

    if (quantity > product.stock) {
      toast.error("Requested quantity is not available!");
      return;
    }

    if (isAlreadyInCart) {
      toast.error("Already added to cart!");
      return;
    }

    addToCart(product);

    setAdded(true);

    toast.success("Product added to cart!");
  };

  return (
    <div className="w-full">
      {/* Brand and Wishlist */}
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          {product.brand}
        </p>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={
            alreadyInWishlist ? "Already in wishlist" : "Add to wishlist"
          }
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border shadow-sm transition hover:scale-110 ${
            alreadyInWishlist
              ? "border-red-200 bg-red-50 text-red-500"
              : "border-gray-200 bg-white text-gray-500 hover:border-red-200 hover:text-red-500"
          }`}
        >
          <Heart
            size={21}
            className={alreadyInWishlist ? "fill-red-500 text-red-500" : ""}
          />
        </button>
      </div>

      {/* Product Name */}
      <h1 className="mb-3 text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
        {product.name}
      </h1>

      {/* Rating */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="rounded-md bg-green-100 px-2 py-1 text-sm font-semibold text-green-700">
          ★ {product.rating}
        </span>

        <span className="text-sm text-gray-500">
          ({product.reviews} Reviews)
        </span>
      </div>

      {/* Price */}
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <span className="text-3xl font-bold text-gray-900">
          ₹{product.price.toLocaleString("en-IN")}
        </span>

        {product.originalPrice > product.price && (
          <>
            <span className="text-lg text-gray-400 line-through">
              ₹{product.originalPrice.toLocaleString("en-IN")}
            </span>

            <span className="rounded-md bg-green-100 px-2 py-1 text-sm font-semibold text-green-700">
              {Math.round(
                ((product.originalPrice - product.price) /
                  product.originalPrice) *
                  100,
              )}
              % OFF
            </span>
          </>
        )}
      </div>

      {/* Description */}
      <p className="mb-6 text-sm leading-7 text-gray-600">
        {product.description}
      </p>

      {/* Stock */}
      <div className="mb-6">
        {product.stock > 0 ? (
          <span className="text-sm font-semibold text-green-600">
            <Check className="mr-1 inline-block h-4 w-4" />
            In Stock ({product.stock} available)
          </span>
        ) : (
          <span className="text-sm font-semibold text-red-600">
            Out of Stock
          </span>
        )}
      </div>

      {/* Prescription */}
      {product.prescriptionRequired && (
        <div className="mb-5 rounded-lg border border-orange-200 bg-orange-50 p-3">
          <p className="text-sm font-medium text-orange-700">
            Prescription Required for this medicine.
          </p>
        </div>
      )}

      {/* Quantity Selector */}
      <div className="mb-5">
        <p className="mb-2 text-sm font-semibold text-gray-800">
          Select Quantity
        </p>

        <div className="flex items-center gap-4">
          <div className="flex items-center overflow-hidden rounded-lg border border-gray-300">
            <button
              type="button"
              onClick={decreaseQuantity}
              disabled={quantity <= 1}
              className="p-3 text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Decrease quantity"
            >
              <Minus size={16} />
            </button>

            <span className="min-w-10 text-center font-semibold text-gray-900">
              {quantity}
            </span>

            <button
              type="button"
              onClick={increaseQuantity}
              disabled={quantity >= product.stock}
              className="p-3 text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Increase quantity"
            >
              <Plus size={16} />
            </button>
          </div>

          <span className="text-sm text-gray-500">Quantity: {quantity}</span>
        </div>
      </div>

      {/* Add to Cart Button */}
      <button
        type="button"
        onClick={handleAddToCart}
        disabled={product.stock <= 0}
        className={`flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 font-semibold text-white transition ${
          product.stock <= 0
            ? "cursor-not-allowed bg-gray-400"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {isAlreadyInCart ? (
          <>
            <Check size={20} />
            Already Added to Cart
          </>
        ) : added ? (
          <>
            <Check size={20} />
            Added to Cart
          </>
        ) : (
          <>
            <ShoppingCart size={20} />
            Add to Cart
          </>
        )}
      </button>

      {/* Benefits */}
      <div className="mt-6 grid grid-cols-1 gap-4 border-t border-gray-200 pt-5 sm:grid-cols-2">
        <div className="flex items-center gap-3">
          <Truck className="h-6 w-6 text-blue-600" />

          <div>
            <p className="text-sm font-semibold text-gray-800">Fast Delivery</p>
            <p className="text-xs text-gray-500">Delivered to your doorstep</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ShieldCheck className="h-6 w-6 text-green-600" />

          <div>
            <p className="text-sm font-semibold text-gray-800">
              Genuine Products
            </p>
            <p className="text-xs text-gray-500">Quality assured products</p>
          </div>
        </div>
      </div>
    </div>
  );
}
