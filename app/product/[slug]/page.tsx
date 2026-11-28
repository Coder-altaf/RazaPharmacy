import { Suspense } from "react";
import { notFound } from "next/navigation";

import { products } from "@/data/products";

import ProductGallery from "@/components/products/ProductGallery";
import ProductDetails from "@/components/products/ProductDetails";
import RelatedProducts from "@/components/products/RelatedProducts";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

// Generate static product routes
export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

// Product content component
async function ProductPageContent({ params }: Props) {
  const { slug } = await params;

  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <div className="mb-8 text-sm text-gray-500">
          <span>Home</span> / <span>Products</span> /{" "}
          <span className="font-semibold text-gray-900">
            {product.name}
          </span>
        </div>

        {/* Product Section */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <ProductGallery
            images={product.images}
            name={product.name}
          />

          <ProductDetails product={product} />
        </div>

        {/* Related Products */}
        <RelatedProducts
          products={products}
          currentProduct={product}
        />

      </div>
    </main>
  );
}

// Loading Skeleton
function ProductLoading() {
  return (
    <div className="min-h-screen animate-pulse bg-white p-6">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 h-5 w-48 rounded bg-gray-100" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="h-96 rounded-2xl bg-gray-100" />

          <div className="space-y-5">
            <div className="h-8 w-3/4 rounded bg-gray-100" />
            <div className="h-5 w-1/2 rounded bg-gray-100" />
            <div className="h-10 w-1/3 rounded bg-gray-100" />
            <div className="h-12 rounded-xl bg-gray-100" />
          </div>
        </div>

      </div>
    </div>
  );
}

// Main Product Page
export default function ProductPage({ params }: Props) {
  return (
    <Suspense fallback={<ProductLoading />}>
      <ProductPageContent params={params} />
    </Suspense>
  );
}