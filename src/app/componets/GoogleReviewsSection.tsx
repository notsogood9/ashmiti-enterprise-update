import React from "react";
import { business, mapUrl, reviewUrl } from "@/lib/business";

export type GbpReview = {
  author: string;
  role?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date?: string;
  quote: string;
};

/**
 * Add verified customer reviews copied verbatim from your Google Business Profile.
 * Cards render automatically in a responsive 3-column grid once entries are added.
 */
const gbpReviews: GbpReview[] = [
  {
    author: "Deepak Tulsiani",
    role: "8 reviews · Google",
    rating: 5,
    quote: "Superb service on door step , complete IT solutions, Highly recommended",
  },
  {
    author: "Ajay Vasita",
    role: "7 reviews · Google",
    rating: 5,
    quote: "The cartridge vendor’s performance has been satisfactory. Product quality, pricing, and delivery timelines are well maintained.",
  },
  {
    author: "Dilip Vankar",
    role: "2 reviews · Google",
    rating: 5,
    quote: "Excellent service in vadodara",
  },
  {
    author: "Johar Baji",
    role: "4 reviews · Google",
    rating: 5,
    quote: "Service is great and affordable !",
  },
  {
    author: "Rahul Pareek",
    role: "Local Guide · 5 reviews",
    rating: 5,
    quote: "Very prompt service",
  },
  {
    author: "Naitik Shah",
    role: "1 review · Google",
    rating: 5,
    quote: "Services is to good and always available for reparing services nd nature is to politely.",
  },
];

function GoogleLogo() {
  return (
    <svg className="h-7 w-7 shrink-0" viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

export default function GoogleReviewsSection() {
  return (
    <section
      aria-labelledby="google-reviews-heading"
      className="py-7 sm:py-14 bg-gray-50/70"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* GBP Header & Review Links */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
          <div className="flex items-start gap-2.5 sm:gap-3.5">
            <div className="pt-0.5 shrink-0">
              <GoogleLogo />
            </div>
            <div>
              <span className="inline-block text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-green-800 bg-green-50 rounded-full px-2 sm:px-2.5 py-0.5 mb-1">
                Google Business Profile · {business.locality}
              </span>
              <h2
                id="google-reviews-heading"
                className="text-base sm:text-2xl font-bold text-gray-900 leading-tight"
              >
                Verified Customer Reviews on Google
              </h2>
              <p className="hidden sm:block text-sm text-gray-600 mt-1 max-w-2xl">
                See what offices across {business.locality} and {business.region} say about our toner cartridge remanufacturing, printer rentals, and AMC support — or share your experience with us.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-row gap-2 sm:gap-2.5 shrink-0">
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-lg bg-white text-gray-800 text-[11px] sm:text-sm font-semibold shadow-xs hover:text-green-700 transition-colors text-center"
            >
              Read Reviews
            </a>
            <a
              href={reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-lg bg-green-600 text-white text-[11px] sm:text-sm font-semibold hover:bg-green-700 transition-colors shadow-xs text-center"
            >
              Write a Review
            </a>
          </div>
        </div>

        {/* Curated Real GBP Reviews Grid (2-column compact on mobile, 3-column on desktop) */}
        {gbpReviews.length > 0 && (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4">
            {gbpReviews.map((review) => (
              <article
                key={`${review.author}-${review.date ?? ""}`}
                className="rounded-lg sm:rounded-xl border border-gray-200 bg-white px-2.5 py-2.5 sm:px-4 sm:py-3.5 shadow-xs flex flex-col justify-between min-w-0"
              >
                <div>
                  <div
                    className="flex items-center gap-0.5 text-amber-500 mb-1 sm:mb-1.5"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }, (_, i) => (
                      <svg
                        key={i}
                        className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${i < review.rating ? "fill-current" : "text-gray-300 fill-current"}`}
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-[11px] sm:text-sm text-gray-700 leading-snug line-clamp-3 sm:line-clamp-none">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-2 sm:mt-3 flex items-center justify-between gap-1 text-[11px] sm:text-xs">
                  <span className="font-semibold text-gray-900 truncate">{review.author}</span>
                  {review.role && <span className="hidden sm:inline text-gray-500 shrink-0 text-[11px]">{review.role}</span>}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
