import { Layers } from "lucide-react";
import CategoryCard, { type Category } from "../CategoryCard";

interface CategoryGridProps {
  categories: Category[];
}

export default function CategoryGrid({ categories }: CategoryGridProps) {
  if (!categories.length) {
    return (
      <div className="rounded-3xl border border-dashed border-[#E5ECEE] bg-[#F8F9FA]/80 px-6 py-14 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF7F3] text-[#0A9A73]">
          <Layers className="h-6 w-6" />
        </div>
        <p className="mt-3 text-sm font-bold text-[#071C1F]">
          No categories available right now
        </p>
        <p className="mt-1 text-xs text-[#5C727D]">
          Categories will appear automatically once added to the catalog.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <style>{`
        @keyframes catCardFadeUp {
          0% {
            opacity: 0;
            transform: translateY(16px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes catCardShimmer {
          0% {
            transform: translateX(-130%) skewX(-18deg);
          }
          100% {
            transform: translateX(240%) skewX(-18deg);
          }
        }

        .animate-cat-card {
          animation: catCardFadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .group:hover .animate-cat-shimmer {
          animation: catCardShimmer 0.85s ease-out;
        }
      `}</style>

      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
        {categories.map((category, index) => (
          <CategoryCard key={category.id} category={category} index={index} />
        ))}
      </div>
    </div>
  );
}
