import type { Product } from "@/data/products";
import ProductGrid from "../ProductGrid";

interface Props {
  products: Product[];
  currentProduct: Product;
}

export default function RelatedProducts({ products, currentProduct }: Props) {
  const related = products
    .filter(
      (product) =>
        product.id !== currentProduct.id &&
        product.category === currentProduct.category,
    )
    .slice(0, 4);

  if (related.length === 0) return null;

  return (
    <section className="mt-16">
      <div className="mb-7">
        <h2 className="text-2xl font-bold text-gray-900">Related Products</h2>

        <p className="mt-2 text-sm text-gray-500">
          Explore more products from this category.
        </p>
      </div>

      <ProductGrid products={related} />
    </section>
  );
}
