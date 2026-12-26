import React from "react";
import { ArrowUpRight } from "lucide-react";
import { business, mapUrl, reviewUrl } from "@/lib/business";
import { GoogleMapsIcon, GoogleBusinessIcon } from "./GoogleBrandIcons";

export type GbpReview = {
  author: string;
  role?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date?: string;
  quote: string;
};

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
    <svg className="h-6 w-6 shrink-0" viewBox="0 0 48 48" aria-hidden="true">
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
      className="py-12 sm:py-20 bg-[#f8f9f8]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Structured Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 pb-5 sm:pb-6 border-b border-gray-200">
          <div className="max-w-2xl">
            {/* Clickable Google Business Profile badge */}
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open Ashmiti Enterprise on Google Business Profile"
              aria-label="Open Ashmiti Enterprise Google Business Profile"
              className="group inline-flex items-center gap-2.5 rounded-full border border-gray-200 bg-white pl-2 pr-3.5 py-1.5 mb-4 hover:border-emerald-600/50 transition-colors"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-50">
                <GoogleLogo />
              </span>
              <span className="text-xs sm:text-sm font-medium text-gray-800 group-hover:text-emerald-700 transition-colors">
                Google Business Profile · {business.locality}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-gray-400 group-hover:text-emerald-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>

            <h2
              id="google-reviews-heading"
              className="font-heading font-normal text-gray-950 mb-2.5"
            >
              Verified customer reviews on Google
            </h2>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              See what offices across {business.locality} and {business.region} say about our toner cartridge remanufacturing, printer rentals, and AMC support.
            </p>
          </div>

          {/* Symbol-only Action Pair with accessible alt text & tooltips */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open Ashmiti Enterprise on Google Maps"
              aria-label="Open Ashmiti Enterprise on Google Maps"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 bg-white hover:border-gray-900 transition-colors"
            >
              <GoogleMapsIcon className="h-5 w-5 shrink-0" />
              <span className="sr-only">Open Ashmiti Enterprise on Google Maps</span>
            </a>
            <a
              href={reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Leave a review on Google Business Profile"
              aria-label="Leave a review on Google Business Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 bg-white hover:border-gray-900 transition-colors"
            >
              <GoogleBusinessIcon className="h-5 w-5 shrink-0" />
              <span className="sr-only">Leave a review on Google Business Profile</span>
            </a>
          </div>
        </div>

        {/* Structured Compact Review Grid (2 per row on mobile, 3 on desktop) */}
        {gbpReviews.length > 0 && (
          <div className="mt-5 sm:mt-6 grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
            {gbpReviews.map((review) => (
              <article
                key={`${review.author}-${review.date ?? ""}`}
                className="group relative rounded-xl border border-gray-200 bg-white px-2.5 py-2.5 sm:px-3.5 sm:py-3 flex flex-col justify-between min-w-0 transition-all duration-200 hover:border-emerald-600/60 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
              >
                <div>
                  <div
                    role="img"
                    className="flex items-center gap-0.5 text-amber-500 mb-1.5"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }, (_, i) => (
                      <svg
                        key={i}
                        className={`h-3 w-3 ${i < review.rating ? "fill-current" : "text-gray-300 fill-current"}`}
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 leading-snug">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-2 pt-2 border-t border-gray-100 flex items-center justify-between gap-2 text-[11px] sm:text-xs">
                  <div className="min-w-0 flex items-center gap-1.5">
                    <span className="font-medium text-gray-950 truncate">{review.author}</span>
                    {review.role && <span className="hidden sm:inline text-gray-500 shrink-0 text-[11px]">· {review.role}</span>}
                  </div>
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${review.author}'s review on Google`}
                    className="inline-flex items-center gap-0.5 shrink-0 font-medium text-emerald-700 group-hover:text-emerald-800 transition-colors after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-emerald-600"
                  >
                    <span>Google</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
