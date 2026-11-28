import type { Product } from "@/data/products";
import ProductCard from "../ProductCard";

interface Props {
  products: Product[];
}

export default function ProductGrid({ products }: Props) {
  if (products.length === 0) {
    return (
      <div className="col-span-full rounded-2xl bg-gray-50 py-16 text-center">
        <h3 className="text-xl font-bold text-gray-800">No Products Found</h3>
        <p className="mt-2 text-sm text-gray-500">Try changing your filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
