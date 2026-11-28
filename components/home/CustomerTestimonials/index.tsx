import { Star } from "lucide-react";

interface ReviewItem {
  id: string;
  name: string;
  initials: string;
  review: string;
  note: string;
  rating: number;
}

const reviews: ReviewItem[] = [
  {
    id: "customer-1",
    name: "Customer 1",
    initials: "C1",
    review: "Easy to explore healthcare products and find useful essentials.",
    note: "Illustrative sample review",
    rating: 5,
  },
  {
    id: "customer-2",
    name: "Customer 2",
    initials: "C2",
    review: "A clean and convenient shopping experience.",
    note: "Illustrative sample review",
    rating: 5,
  },
  {
    id: "customer-3",
    name: "Customer 3",
    initials: "C3",
    review: "Simple layout and easy product navigation.",
    note: "Illustrative sample review",
    rating: 5,
  },
];

export default function CustomerTestimonials() {
  return (
    <section
      aria-labelledby="customer-feedback-heading"
      className="mx-auto w-full max-w-7xl px-3 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      {/* Section Heading */}
      <div className="text-center">
        <p className="text-[10px] font-bold tracking-[0.18em] text-[#087E68] uppercase sm:text-xs sm:tracking-widest">
          Customer Feedback
        </p>

        <h2
          id="customer-feedback-heading"
          className="mt-2 text-xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-2xl lg:text-3xl"
        >
          What Our Customers Say
        </h2>

        <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-gray-500 sm:text-sm">
          Discover what customers think about their MediHeal shopping
          experience.
        </p>
      </div>

      {/* Reviews Grid */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {reviews.map((item) => (
          <article
            key={item.id}
            className="flex min-w-0 flex-col justify-between rounded-xl border border-gray-200/90 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#087E68]/35 hover:shadow-md sm:rounded-2xl sm:p-5 lg:p-6"
          >
            <div>
              {/* Star Rating */}
              <div
                aria-label={`${item.rating} out of 5 stars`}
                className="flex items-center gap-1 text-amber-400"
              >
                {Array.from({ length: 5 }).map((_, index) => {
                  const filled = index < item.rating;

                  return (
                    <Star
                      key={index}
                      size={15}
                      aria-hidden="true"
                      className={
                        filled
                          ? "fill-amber-400 text-amber-400"
                          : "text-gray-200"
                      }
                    />
                  );
                })}
              </div>

              {/* Review Text */}
              <p className="mt-3 text-[13px] leading-relaxed text-gray-600 sm:mt-4 sm:text-sm">
                &ldquo;{item.review}&rdquo;
              </p>
            </div>

            {/* Customer Information */}
            <div className="mt-5 flex min-w-0 items-center gap-3 border-t border-gray-100 pt-3 sm:mt-6 sm:pt-4">
              <div
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E9F5EF] text-xs font-extrabold text-[#087E68] sm:h-10 sm:w-10"
              >
                {item.initials}
              </div>

              <div className="min-w-0">
                <h3 className="truncate text-xs font-bold text-gray-900 sm:text-sm">
                  {item.name}
                </h3>

                <p className="mt-0.5 text-[10px] text-gray-400 sm:text-xs">
                  {item.note}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
